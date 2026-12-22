const fs=require('node:fs');
fs.mkdirSync('www',{recursive:true});
const html=fs.readFileSync('index.html','utf8');
const plus=fs.readFileSync('quiz/plus.js','utf8');
const adventure=fs.readFileSync('quiz/adventure.js','utf8');
const end=html.lastIndexOf('</body>');
if(end<0) throw Error('Missing body close');
if(/<\/script/i.test(plus+adventure)) throw Error('Unexpected script closing sequence');
fs.writeFileSync('www/index.html',html.slice(0,end)+'<script id="quiz-plus-inline">'+plus+'</script><script id="adventure-inline">'+adventure+'</script>'+html.slice(end));
