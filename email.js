/* The daily email: one poem in its own language, and a link to translate it. No English, so there's a reason to press the link.
   Everything is styled in place and laid out as a table, because mail apps ignore most of what a web page can do.
   Latin isn't marked as Latin, because then EB Garamond draws every u as v. */
const emailFor = (p, date, link) => {
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const serif = p.cjk ? "'Songti SC','Hiragino Mincho ProN','Yu Mincho','Noto Serif CJK SC',Georgia,serif" : "'EB Garamond','Palatino Linotype',Palatino,Georgia,serif";
  const sans = "'Alegreya Sans','Gill Sans',Calibri,'Segoe UI',Helvetica,Arial,sans-serif", lang = { zh: 'zh', lzh: 'zh' }[p.lang] || p.lang;
  const line = l => l.map(w => w[0]).join(p.join ?? ' ');
  const long = date.toLocaleDateString('en-US', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  return {
    subject: p.by + ', from ' + p.tongue,
    html: `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#fdfdfb"><tr><td align="center" style="padding:36px 22px 40px">
<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="max-width:520px;margin:0 auto"><tr><td style="text-align:left">
<div style="margin:0 0 44px;font:16px/1.5 ${sans};color:#77766f">${long}</div>
<div${lang === 'la' ? '' : ` lang="${lang}"`} style="margin:0 0 40px">
${p.lines.map(l => `<div style="margin:0 0 ${p.cjk ? 12 : 8}px;padding-left:22px;text-indent:-22px;font:${p.cjk ? '32px/1.5' : '25px/1.45'} ${serif};${p.cjk ? 'letter-spacing:.14em;' : ''}color:#1d1c1a">${esc(line(l))}</div>`).join('\n')}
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
<title>Poetry Translation Project</title><link>${site}</link><description>A poem to translate each day</description>
<item><title>${esc(m.subject)}</title><link>${link}</link><guid isPermaLink="false">${link}</guid>
<pubDate>${new Date(Date.UTC(...ymd, 5)).toUTCString()}</pubDate>
<description>${esc(m.subject)}</description>
<content:encoded><![CDATA[${m.html.replace(/\n/g, '')}]]></content:encoded></item>
</channel></rss>
`;
};
if (typeof module !== 'undefined') module.exports = { emailFor, feedFor };
