const fs=require('node:fs');
const names=['library','clock','canal','festival','human-0','human-1','human-2','human-3','platform-library','platform-clock','platform-canal','platform-festival','door-closed','door-open'];
const art=Object.fromEntries(names.map(n=>[n,'data:image/webp;base64,'+fs.readFileSync('quiz/art/'+n+'.webp').toString('base64')]));
fs.mkdirSync('www',{recursive:true});
const html=fs.readFileSync('index.html','utf8'),end=html.lastIndexOf('</body>');
if(end<0)throw Error('Missing body close');
const scripts=['window.__Q3Art='+JSON.stringify(art)+';',...['questions','adventure','launcher'].map(n=>fs.readFileSync('quiz/'+n+'.js','utf8'))];
if(scripts.some(s=>/<\/script/i.test(s)))throw Error('Unexpected script close');
fs.writeFileSync('www/index.html',html.slice(0,end)+scripts.map((s,i)=>'<script id="q3-v2-'+i+'">'+s+'</script>').join('')+html.slice(end));
