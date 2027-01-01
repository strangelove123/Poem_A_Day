/* The mail helper. It runs on Cloudflare, because sending needs a secret key and a web page can't keep one.
   1. Someone signs up on the site: it emails them a link.        2. They press the link: it adds them to the list, kept by Resend.
   Someone signed in with Google has a checkbox instead: Google has already checked the address, so it goes straight on or off the list.
   3. Each morning at 7 in New York: it sends the day's poem, read from mail/emails.txt on the site, to everyone on the list. Resend handles unsubscribing.
   Settings, kept in Cloudflare and never here: RESEND_KEY (from Resend) and SECRET (any long random text; it signs the links).
   Schedule, in UTC: 0,20,40 11-23 * * *     It keeps trying until the evening, so one bad moment doesn't cost a day; a poem already sent isn't sent again. */
const SITE = 'https://poetrytranslationproject.com', FROM = 'Poetry Translation Project <poem@poetrytranslationproject.com>', LIST = 'Daily poem';
const WEEK = 7 * 864e5, enc = new TextEncoder();

const api = async (env, method, path, body, extra) => {
  const r = await fetch('https://api.resend.com' + path, { method, headers: { Authorization: 'Bearer ' + env.RESEND_KEY, 'Content-Type': 'application/json', 'User-Agent': 'poem-mail', ...extra }, body: body && JSON.stringify(body) });
  const data = await r.json().catch(() => ({}));
  return { ok: r.ok, status: r.status, data };
};
const need = (r, what) => { if (!r.ok) throw new Error(what + ': ' + r.status + ' ' + (r.data.name || '')); return r.data; };

const b64 = bytes => btoa(String.fromCharCode(...new Uint8Array(bytes))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const unb64 = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
const key = env => { if (!env.SECRET || env.SECRET.length < 16) throw new Error('SECRET is missing or too short'); return crypto.subtle.importKey('raw', enc.encode(env.SECRET), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign', 'verify']); };

/* The link carries the address and a last day, signed, so nothing has to be stored until it's pressed. */
const makeToken = async (env, email, until) => { const body = b64(enc.encode(JSON.stringify([email, until]))); return body + '.' + b64(await crypto.subtle.sign('HMAC', await key(env), enc.encode(body))); };
const readToken = async (env, token) => {
  try {
    const [body, sig] = String(token).split('.');
    if (!await crypto.subtle.verify('HMAC', await key(env), unb64(sig), enc.encode(body))) return null;
    const [email, until] = JSON.parse(new TextDecoder().decode(unb64(body)));
    return Date.now() < until ? email : null;
  } catch (e) { return null; }
};

const listId = async env => {
  const all = need(await api(env, 'GET', '/segments?limit=100'), 'lists').data || [], found = all.find(s => s.name === LIST);
  return found ? found.id : need(await api(env, 'POST', '/segments', { name: LIST }), 'new list').id;
};

const sans = "'Alegreya Sans','Gill Sans',Calibri,'Segoe UI',Helvetica,Arial,sans-serif";
const letter = link => `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#fdfdfb"><tr><td align="center" style="padding:48px 20px">
<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="max-width:420px;margin:0 auto"><tr><td style="text-align:left">
<div style="margin:0 0 28px;font:25px/1.4 'EB Garamond','Palatino Linotype',Palatino,Georgia,serif;color:#1d1c1a">Receive each day’s poem in your inbox</div>
<div style="margin:0 0 40px;font:19px/1.5 ${sans}"><a href="${link}" style="color:#1d6a52;text-decoration:none;border-bottom:1px solid #b9d3c8">Yes, sign me up</a></div>
<div style="font:15px/1.5 ${sans};color:#77766f">If you didn’t ask for this, ignore it and you won’t hear from us again.</div>
</td></tr></table></td></tr></table>`;
const foot = `<div style="padding:0 20px 40px;background:#fdfdfb;text-align:center;font:14px/1.5 ${sans};color:#77766f"><a href="{{{RESEND_UNSUBSCRIBE_URL}}}" style="color:#77766f">unsubscribe</a></div>`;

const signUp = async (env, email) => {
  const day = Math.floor(Date.now() / 864e5), until = day * 864e5 + WEEK;      // the same all day, so asking twice sends one email
  const link = SITE + '/subscribed.html#' + await makeToken(env, email, until);
  const id = b64(await crypto.subtle.digest('SHA-256', enc.encode(email + day)));
  need(await api(env, 'POST', '/emails', { from: FROM, to: [email], subject: 'Confirm your daily poem', html: letter(link) }, { 'Idempotency-Key': 'confirm/' + id }), 'confirm email');
};
const confirm = async (env, email) => {
  const list = await listId(env), at = '/contacts/' + encodeURIComponent(email);
  const made = await api(env, 'POST', '/contacts', { email, unsubscribed: false, segments: [{ id: list }] });
  const back = await api(env, 'PATCH', at, { unsubscribed: false });            // someone who left and came back
  if (!back.ok) need(made, 'contact');
  need(await api(env, 'POST', at + '/segments/' + list), 'add to list');
};

/* Who is signed in, going by the pass their browser got from Google. The key is the public one from firebase-config.js. */
const reader = async pass => {
  const r = await fetch('https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=AIzaSyCizdDslcuqnbTWz1EtvF32JhEcoIRLEk4', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ idToken: String(pass) }) });
  if (r.status >= 500) throw new Error('sign-in check: ' + r.status);
  const u = r.ok && ((await r.json()).users || [])[0];
  return u && u.email && u.emailVerified ? u.email.toLowerCase() : null;
};
const isOn = async (env, email) => { const r = await api(env, 'GET', '/contacts/' + encodeURIComponent(email)); return r.status === 404 ? false : !need(r, 'contact').unsubscribed; };
const turnOff = async (env, email) => { const r = await api(env, 'PATCH', '/contacts/' + encodeURIComponent(email), { unsubscribed: true }); if (r.status !== 404) need(r, 'turn off'); };

/* Today in New York: the day's name, which poem it is, and its address on the site. */
const today = now => {
  const part = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', hourCycle: 'h23' }).formatToParts(now).map(p => [p.type, +p.value]));
  const utc = Date.UTC(part.year, part.month - 1, part.day), slug = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'][part.month - 1] + '-' + part.day + '-' + part.year;
  return { utc, hour: part.hour, name: 'poem ' + slug, link: SITE + '/#' + slug, long: new Date(utc).toLocaleDateString('en-US', { timeZone: 'UTC', weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) };
};
const poemFor = async day => {
  const r = await fetch(SITE + '/mail/emails.txt?x=' + day.utc); if (!r.ok) throw new Error('emails.txt: ' + r.status);
  const rows = (await r.text()).trim().split('\n'), { start, poems } = JSON.parse(rows[0]), n = Math.round((day.utc - Date.UTC(...start)) / 864e5);
  if (!(poems > 0) || rows.length !== poems + 1 || n < 0) throw new Error('emails.txt is incomplete');
  const m = JSON.parse(rows[1 + n % poems]);
  return { subject: m.subject, html: m.html.replace('{{DATE}}', day.long).replace('{{LINK}}', day.link) };
};
const sentAlready = async (env, day) => (need(await api(env, 'GET', '/broadcasts?limit=100'), 'past poems').data || []).find(b => b.name === day.name);
const daily = async (env, now) => {
  const day = today(now); if (day.hour < 7) return 'not 7 yet';
  if (await sentAlready(env, day)) return 'already sent';
  const m = await poemFor(day);
  need(await api(env, 'POST', '/broadcasts', { segment_id: await listId(env), from: FROM, subject: m.subject, name: day.name, html: m.html + foot, send: true }), 'daily poem');
  return 'sent ' + day.name;
};

export default {
  async fetch(req, env) {
    const head = { 'Access-Control-Allow-Origin': SITE, 'Access-Control-Allow-Headers': 'Content-Type', Vary: 'Origin' };
    const say = (status, ok, on) => new Response(JSON.stringify({ ok, on }), { status, headers: { ...head, 'Content-Type': 'application/json' } });
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: head });
    if (req.method !== 'POST' || req.headers.get('Origin') !== SITE) return say(403, false);
    try {
      const { email, token, idToken, want, check } = await req.json();
      if (check) {                                                                 // has today's poem gone out? It says only that, and what the poem is
        const day = today(Date.now()), b = await sentAlready(env, day), m = await poemFor(day);
        return new Response(JSON.stringify({ ok: true, day: day.name, poem: m.subject, sent: b ? b.status : false }), { headers: { ...head, 'Content-Type': 'application/json' } });
      }
      if (idToken) {                                                               // the checkbox: want is true, false, or left out to ask how it stands
        const who = await reader(idToken); if (!who) return say(401, false);
        if (want === true) await confirm(env, who); else if (want === false) await turnOff(env, who);
        return say(200, true, typeof want === 'boolean' ? want : await isOn(env, who));
      }
      if (token) { const who = await readToken(env, token); if (!who) return say(410, false); await confirm(env, who); return say(200, true); }
      const to = String(email || '').trim().toLowerCase();
      if (to.length > 254 || !/^[^\s@<>,;:"]+@[^\s@<>,;:"]+\.[^\s@<>,;:".]{2,}$/.test(to)) return say(400, false);
      await signUp(env, to); return say(200, true);
    } catch (e) { console.error(e.message); return say(502, false); }
  },
  async scheduled(event, env) { console.log(await daily(env, event.scheduledTime)); },
};
