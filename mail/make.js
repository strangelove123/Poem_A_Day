/* Writes every poem's email, one per line, for the mail helper to pick from. Run it again whenever poems.js or email.js changes:
   jsc poems.js email.js mail/make.js > mail/emails.txt      (jsc comes with every Mac, inside JavaScriptCore.framework)
   Each line also carries the poem's own text, for showing it beside the winning translation two days later. The first line is the first day; {{DATE}} and {{LINK}} are filled in on the morning it's sent. */
print(JSON.stringify({ start: JSON.parse(readFile('index.html').match(/const START = (\[[^\]]+\])/)[1]), poems: POEMS.length }));
for (const p of POEMS) { const m = emailFor(p, { toLocaleDateString: () => '{{DATE}}' }, '{{LINK}}'); print(JSON.stringify({ subject: m.subject, html: m.html.replace(/\n/g, ''), key: p.key, lang: p.lang, lines: p.lines.map(l => l.map(w => w[0]).join(p.join ?? ' ')) })); }
