/* Writes feed.xml with today's poem, by the clock in New York. GitHub runs this every morning: see .github/workflows/daily-feed.yml */
const fs = require('fs'), { feedFor } = require('./email.js');
const poems = new Function(fs.readFileSync('poems.js', 'utf8') + ';return POEMS')();
const start = JSON.parse(fs.readFileSync('index.html', 'utf8').match(/const START = (\[[^\]]+\])/)[1]);   // the first day, kept in one place
const [y, m, d] = new Date().toLocaleDateString('sv-SE', { timeZone: 'America/New_York' }).split('-').map(Number);
fs.writeFileSync('feed.xml', feedFor(poems, start, [y, m - 1, d]));
console.log('feed.xml is ready for', y, m, d);
