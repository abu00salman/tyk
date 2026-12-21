const fs=require('node:fs');
fs.mkdirSync('www',{recursive:true});
const html=fs.readFileSync('index.html','utf8');
if(!html.includes('</body>')) throw Error('Missing body close');
fs.writeFileSync('www/index.html',html.replace('</body>','<script src="quiz-plus.js" defer></script></body>'));
fs.copyFileSync('quiz/plus.js','www/quiz-plus.js');
