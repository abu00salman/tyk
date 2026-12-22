const fs = require('node:fs');

const artNames = [
  'world-forest',
  'world-gears',
  'world-frost',
  'world-palace',
  'explorer-tariq',
  'explorer-layla',
  'gate-locked',
  'gate-open',
  'chest-closed',
  'golden-key'
];

const art = Object.fromEntries(
  artNames.map(n => [n, 'data:image/webp;base64,' + fs.readFileSync('quiz/art/' + n + '.webp').toString('base64')])
);

fs.mkdirSync('www', { recursive: true });
const html = fs.readFileSync('index.html', 'utf8');
const end = html.lastIndexOf('</body>');
if (end < 0) throw new Error('Missing </body> tag in index.html');

const modules = ['questions', 'audio', 'adventure', 'launcher'];
const scripts = [
  'window.__Q3Art=' + JSON.stringify(art) + ';',
  ...modules.map(n => fs.readFileSync('quiz/' + n + '.js', 'utf8'))
];

if (scripts.some(s => /<\/script/i.test(s))) {
  throw new Error('Unexpected </script> inside injected module');
}

const injected = scripts.map((s, i) => `<script id="tyk-v3-${i}">${s}</script>`).join('');
fs.writeFileSync('www/index.html', html.slice(0, end) + injected + html.slice(end));
console.log('Built www/index.html cleanly (' + Math.round(fs.statSync('www/index.html').size / 1024) + ' KB)');
