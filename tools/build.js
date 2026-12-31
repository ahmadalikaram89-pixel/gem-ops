// يجمع ملفات src/ (بالترتيب حسب الرقم) بملف واحد js/game.js.
// اللعبة سكربت كلاسيكي واحد: الدوال بتنرفع (hoisting) لكل الملف، فلازم يضلّوا بملف واحد بالمتصفح.
// استعمال: node tools/build.js        (يكتب js/game.js)
//          node tools/build.js --check (بيفشل إذا js/game.js مش محدّث)
const fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..'),dir=path.join(root,'src');
const files=fs.readdirSync(dir).filter(f=>/^\d\d-.*\.js$/.test(f)).sort();
const out=files.map(f=>fs.readFileSync(path.join(dir,f),'utf8')).join('');
const dst=path.join(root,'js','game.js');
if(process.argv.includes('--check')){const cur=fs.existsSync(dst)?fs.readFileSync(dst,'utf8'):'';if(cur!==out){console.error('js/game.js is out of date: run node tools/build.js');process.exit(1)}console.log('js/game.js is up to date ('+files.length+' files)');}
else{fs.writeFileSync(dst,out);console.log('js/game.js built from '+files.length+' files, '+out.length+' chars');}
