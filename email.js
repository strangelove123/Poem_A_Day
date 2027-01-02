/* The daily email: the handwritten title (a picture, mail/title.png, since mail apps don't draw SVG), one poem in its own language, and a link to translate it. No English, so there's a reason to press the link.
   Everything is styled in place and laid out as a table, because mail apps ignore most of what a web page can do.
   Latin isn't marked as Latin, because then EB Garamond draws every u as v. */
/* How wide each letter is, as a share of the type size, in the widest font a mail app is likely to use; any letter not here counts as .55.
   An email can't measure the screen, so the size of each poem is worked out beforehand: as large as 25px, or smaller so that its longest line stays whole on a phone. */
const WIDE = { 0.25: ' ,.', 0.3: 'ijlιı;:’', 0.35: 'ft᾽¡!-', 0.4: 'rIΙ', 0.45: 'csгзст', 0.5: 'aexzJавехьэεζςτ?¿', 0.6: 'dhnpuFLPTлнръГЗРТβγηλσχΓΡΤþ', 0.65: 'BEYZипцБВЕУαθμΒΕΖ', 0.7: 'CRVXСХЭЯπφΔΚΞΣΧ', 0.75: 'DGKмфыДКЛФЧψωΑΛΥΦæ', 0.8: 'AOQUжюАОПЦΗΘΟΠ', 0.85: 'wHNИНΝΨΩœ', 0.9: 'mшщ', 0.95: 'MМΜ', 1: 'WЖ…—', 1.1: 'ШЩЮ' }, wide = {};
for (const w in WIDE) for (const c of WIDE[w]) wide[c] = +w;
const sizeFor = lines => { const em = Math.max(...lines.map(t => [...t.normalize('NFD').replace(/\p{M}/gu, '')].reduce((n, c) => n + (wide[c] || .55), 0))); return Math.min(25, Math.floor(316 / em * 2) / 2); };
const emailFor = (p, date, link) => {
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const serif = p.cjk ? "'Songti SC','Hiragino Mincho ProN','Yu Mincho','Noto Serif CJK SC',Georgia,serif" : "'EB Garamond','Palatino Linotype',Palatino,Georgia,serif";
  const sans = "'Alegreya Sans','Gill Sans',Calibri,'Segoe UI',Helvetica,Arial,sans-serif", lang = { zh: 'zh', lzh: 'zh' }[p.lang] || p.lang;
  const line = l => l.map(w => w[0]).join(p.join ?? ' '), size = p.cjk ? 32 : sizeFor(p.lines.map(line));
  const long = date.toLocaleDateString('en-US', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  return {
    subject: p.by + ', from ' + p.tongue,
    html: `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#fdfdfb"><tr><td align="center" style="padding:36px 16px 40px">
<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="max-width:520px;margin:0 auto"><tr><td style="text-align:left">
<div style="margin:0 0 30px;font:20px/38px ${serif}"><a href="https://poetrytranslationproject.com/" style="color:#1d1c1a;text-decoration:none"><img src="https://poetrytranslationproject.com/mail/title.png" width="200" height="38" alt="Language At Its Dawn" style="display:block;border:0"></a></div>
<div style="margin:0 0 44px;font:16px/1.5 ${sans};color:#77766f">${long}</div>
<div${lang === 'la' ? '' : ` lang="${lang}"`} style="margin:0 0 40px">
${p.lines.map(l => `<div style="margin:0 0 ${p.cjk ? 12 : 8}px;padding-left:22px;text-indent:-22px;font:${size}px/${p.cjk ? 1.5 : 1.45} ${serif};${p.cjk ? 'letter-spacing:.14em;' : ''}color:#1d1c1a">${esc(line(l))}</div>`).join('\n')}
</div>
<div style="margin:0 0 40px;font:16px/1.5 ${sans};color:#77766f">${esc(p.by)}, ${esc(p.tongue)}</div>
<div style="margin:0;font:19px/1.5 ${sans}"><a href="${link}" style="color:#1d6a52;text-decoration:none;border-bottom:1px solid #b9d3c8">Translate it</a></div>
</td></tr></table></td></tr></table>`,
  };
};

/* The feed Buttondown sends from. It holds one poem, the one for the date given, so nothing about later days gets out.
   start is the first day, as [year, month - 1, day]; ymd is the day wanted, the same way. */
const feedFor = (poems, start, ymd) => {
  const site = 'https://poetrytranslationproject.com/', date = new Date(...ymd);
  const day = Math.round((Date.UTC(...ymd) - Date.UTC(...start)) / 864e5); if (day < 0) throw new Error('before the first poem');
  const months = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
  const link = site + '#' + months[ymd[1]] + '-' + ymd[2] + '-' + ymd[0], m = emailFor(poems[day % poems.length], date, link);
  const esc = s => s.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]);
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:content="http://purl.org/rss/1.0/modules/content/"><channel>
<title>Language At Its Dawn</title><link>${site}</link><description>A poem to translate each day</description>
<item><title>${esc(m.subject)}</title><link>${link}</link><guid isPermaLink="false">${link}</guid>
<pubDate>${new Date(Date.UTC(...ymd, 5)).toUTCString()}</pubDate>
<description>${esc(m.subject)}</description>
<content:encoded><![CDATA[${m.html.replace(/\n/g, '')}]]></content:encoded></item>
</channel></rss>
`;
};
if (typeof module !== 'undefined') module.exports = { emailFor, feedFor };
