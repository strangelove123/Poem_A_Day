/* Writes every poem's email, one per line, for the mail helper to pick from. Run it again whenever poems.js or email.js changes:
   jsc poems.js email.js mail/make.js > mail/emails.txt      (jsc comes with every Mac, inside JavaScriptCore.framework)
   Each line also carries the poem's own text, for showing it beside the winning translation two days later. The first line is the first day; {{DATE}} and {{LINK}} are filled in on the morning it's sent. */
/* What to call a poem in "yesterday's Catullus": the poet's last name, except where that isn't how the poet is known. Add to FULL or KNOWN when a new poet needs it. */
const FULL = ['San Juan de la Cruz'], KNOWN = { 'Dante Alighieri': 'Dante' };
const called = p => { const by = p.by.replace(/ *\(.*?\)/g, '').trim(); return by === 'Anonymous' ? p.tongue + ' poem' : KNOWN[by] || (p.lang === 'lzh' || FULL.includes(by) ? by : by.split(' ').pop()); };
print(JSON.stringify({ start: JSON.parse(readFile('index.html').match(/const START = (\[[^\]]+\])/)[1]), poems: POEMS.length }));
for (const p of POEMS) { const m = emailFor(p, { toLocaleDateString: () => '{{DATE}}' }, '{{LINK}}'); print(JSON.stringify({ subject: m.subject, html: m.html.replace(/\n/g, ''), key: p.key, called: called(p), lang: p.lang, lines: p.lines.map(l => l.map(w => w[0]).join(p.join ?? ' ')) })); }
