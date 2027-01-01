/* ===== المراحل: كل مرحلة مقاتل جديد، مواقع أكتر برّا القلعة، وخطر أكبر ===== */
const LV=[
 {f:'جندي الإنزال',camps:0,tur:0,mines:0,boss:0,start:0,news:'اخترق القلعة ودمّر القاعدة'},
 {f:'المتسلل',camps:1,tur:1,mines:0,boss:0,start:1,news:'🏕️ موقع عدو برّا القلعة فيه مخزن ذخيرة\n🗼 برج رشاش فوق السور\n🔫 بتبدأ بالرشاش'},
 {f:'المقاتل الملثّم',camps:2,tur:1,mines:6,boss:0,start:1,news:'🏕️ موقعين برّا القلعة\n💣 ألغام مدفونة بالأرض (انتبه للضو الأحمر)'},
 {f:'الكوماندوز',camps:3,tur:2,mines:9,boss:0,start:2,news:'🏕️ تلت مواقع\n🗼 برجين رشاش\n💣 ألغام أكتر\n🚀 بتبدأ بالقاذف'},
 {f:'قائد النخبة',camps:4,tur:4,mines:12,boss:1,start:2,news:'🏕️ أربع مواقع\n🗼 رشاش عكل برج\n☠️ زعيم مدرّع جوا القلعة'},
 {f:'حارس الساحل',th:'coast',camps:2,tur:2,mines:8,boss:0,start:1,news:'🏖️ قلعة على شط البحر\n🌴 نخل وكثبان رمل\n🏕️ موقعين و🗼 برجين'},
 {f:'صياد الجبال',th:'mountain',camps:3,tur:2,mines:10,boss:0,start:2,news:'⛰️ بين الجبال التلجية\n🪨 صخور كبيرة تتخبى وراها\n🏕️ تلت مواقع'},
 {f:'مقاتل الشوارع',th:'city',camps:3,tur:4,mines:10,boss:1,start:2,news:'🏙️ حرب شوارع بالمدينة\n🏚️ بنايات مهدّمة وسيارات محروقة\n☠️ زعيم مدرّع'},
 {f:'قائد المستعمرة',th:'colony',camps:4,tur:4,mines:14,boss:1,start:2,news:'🏜️ مستعمرة بالصحرا\n🛰️ قباب ووحدات سكن وبرج اتصالات\n🏕️ أربع مواقع و☠️ زعيم'},
 /* مراحل الحيوانات: المقاتل حيوان واقف على إجرين */
 {f:'القط المقاتل',th:'forest',camps:4,tur:4,mines:14,boss:1,start:2,news:'🐱 بلّشت مراحل الحيوانات!\n🌲 رجعة عالغابة بس أصعب\n🏕️ أربع مواقع و☠️ زعيم'},
 {f:'الدب المحارب',th:'mountain',camps:4,tur:4,mines:16,boss:1,start:2,news:'🐻 الدب نازل عالجبال\n💣 ألغام أكتر\n☠️ زعيم مدرّع'},
 {f:'الذئب الرمادي',th:'city',camps:4,tur:4,mines:16,boss:1,start:2,news:'🐺 الذئب بيصطاد بالمدينة\n🗼 أبراج بكل زاوية\n☠️ زعيم مدرّع'},
 {f:'ملك الأسود',th:'colony',camps:4,tur:4,mines:18,boss:1,start:2,news:'🦁 المرحلة الملكية بالصحرا\n💣 أكتر ألغام\n☠️ الزعيم الأخير'},
 {f:'صيّاد الأبراج',th:'tower',tower:1,camps:0,tur:0,mines:0,boss:0,start:2,news:'🏢 عمارة مهجورة من 12 طابق\n🪜 نظّف كل طابق لتنفتح الدرج\n☠️ الزعيم والجوهرة عالسطح\n💾 نقاط حفظ بالطابق 5 و 9'},
 /* المراحل 15+: قدرات جديدة (سيارة، ...)، وكل قدرة بتضل بالمراحل اللي بعدها */
 {f:'سائق الشاحنة',th:'colony',camps:4,tur:4,mines:16,boss:1,start:2,news:'🚚 قدرة جديدة: شاحنة عسكرية!\n🕹️ ⬆️ بنزين · ⬇️ فرامل ورجوع · ⬅️➡️ دركسيون\n💥 ادعس الأعداء، والشاحنة بتحميك من نص الطلقات\n💣 انتبه: الألغام بتضرب الشاحنة\n🚪 اضرب باب القاعدة بسرعة لتكسره وتقتحم'},
 {f:'الغطّاس',th:'coast',camps:3,tur:3,mines:12,boss:1,start:2,pier:1,news:'🏊 قدرة جديدة: السباحة!\n🌊 فوت عالبحر واسبح، بس ما فيك تطخ وإنت بالمي\n🛳️ رصيف عدو بالبحر شرق القلعة، فيه مخزن ذخيرة'},
 {f:'طيّار الهليكوبتر',th:'mountain',camps:4,tur:4,mines:14,boss:1,start:2,far:1,news:'🚁 قدرة جديدة: هليكوبتر!\n🗺️ طير فوق الخريطة وانزل قرب مواقع العدو\n🏕️ أربع مخازن ذخيرة بعيدة بأطراف الخريطة'},
 {f:'صقر الجو',th:'city',camps:4,tur:4,mines:10,boss:1,start:2,far:1,ehel:2,news:'✈️ قدرة جديدة: طيارة F-14!\n🚀 بتطير بسرعة وبتطلق صواريخ عالأهداف\n🚁 هليكوبترات عدو سودا بتلاحقك · 🪂 بتقفز بالمظلة وين ما بدك'},
 {f:'قائد الدبابة',th:'colony',camps:4,tur:4,mines:14,boss:1,start:2,news:'🛡️ قدرة جديدة: دبابة T-72!\n💥 مدفعها بيهد الأبراج والمخازن بضربة أو تنتين\n🔫 رصاص العدو ما بيأثّر فيها كتير، بس انتبه من الألغام'},
 {f:'قبطان البحر',th:'coast',camps:2,tur:2,mines:6,boss:1,start:2,naval:1,news:'🚤 قدرة جديدة: زورق سريع!\n🌊 سوق بالبحر وطخ وإنت سايق\n🚢 تلات زوارق عدو وبارجة حربية بتقصفك من البحر'}];
/* ===== مولّد المراحل 21–100: 8 فصول جديدة، كل فصل 10 مراحل؛ المهمة والمركبات والصعوبة بتتغيّر من مرحلة لمرحلة، وآخر مرحلة بكل فصل زعيم ===== */
const tl=(a,e)=>LANG==='en'?e:a;
const CHAP={3:['الصحرا الحمرا','The Red Desert','colony'],4:['غابة الظلال','The Shadow Forest','forest'],5:['قمم التلج','The Snow Peaks','mountain'],6:['المدينة الكبيرة','The Big City','city'],
 7:['جزر النار','The Fire Islands','coast'],8:['القاعدة السرية','The Secret Base','colony'],9:['العاصفة','The Storm','mountain'],10:['المعركة الأخيرة','The Final Battle','city']};
const chapOf=m=>Math.floor((m-1)/10)+1;
(function(){const RK=[['عريف','Corporal'],['رقيب','Sergeant'],['ملازم','Lieutenant'],['نقيب','Captain'],['رائد','Major'],['مقدّم','Lt. Colonel'],['عقيد','Colonel'],['عميد','Brigadier'],['لواء','General'],['زعيم','Warlord']];
 const TH=['forest','coast','mountain','city','colony'],TY=['depots','rescue','kills','defend','boss','heli','sabotage','convoy','nohit','final'];
 const VS=['car','heli','tank','jet','car tank','heli','tank','car heli','jet','heli jet'],VS2=['glider','heli','tank','glider jet','car','glider','tank heli','car glider','jet','glider heli'],VE={horse:'🐎',car:'🚙',heli:'🚁',jet:'✈️',tank:'🛡️',boat:'🚤',glider:'🪁'};
 const kills=()=>Object.values(MS.k).reduce((a,b)=>a+b,0);
 for(let m=21;m<=100;m++){const c=chapOf(m),i=(m-1)%10,d=(m-21)/79,C=CHAP[c];
  const th=i%2===0||i===9?C[2]:TH[(m*2+c)%5];let ty=TY[i];if(i===0&&c%2)ty='towers';if(i===2&&c%2===0)ty='speed';if(th==='coast'&&(i===3||i===7))ty='naval';if(i===6&&(c===3||c===8))ty='train';if(c>=5&&i===2)ty='stealth';if(c>=5&&i===5)ty='hvt'; /* من المرحلة 41: مهمات جديدة بدل «اقتل 15» و«أسقط الهليكوبترات» */
  let veh=(m>=31?VS2:VS)[(i+c)%10];if(m===31)veh='glider'; /* كل مرحلة وسيلة أو تنتين بس */
  if(ty==='naval')veh='boat '+veh.split(' ')[0];if(ty==='train')veh='';else if((th==='forest'||th==='mountain')&&!veh.includes(' '))veh+=' horse';
  const L={f:m===100?tl('بطل الأبطال','Hero of Heroes'):tl(RK[i][0]+' '+C[0],RK[i][1]+' of '+C[1]),th,camps:Math.min(4,2+(m+c)%3),tur:Math.min(4,2+Math.floor(d*2)+(i%2)),mines:8+Math.floor(d*12),
   boss:['boss','nohit','final'].includes(ty)||i%3===0?1:0,start:2,extra:2+Math.floor(d*8)+(i===9?4:0),veh,gen:1};if(ty==='train')Object.assign(L,{train:1,camps:0,tur:0,mines:0,boss:0,extra:0,far:0});
  if(ty==='heli')L.ehel=2;if(ty==='final'){L.ehel=m===100?4:3;if(m<100)L.cboss=1}if(ty==='naval'){L.naval=1;L.camps=2}if(['rescue','defend','sabotage','convoy','stealth','hvt'].includes(ty))L.op=ty;if(ty==='depots'&&i>=5)L.far=1;
  let g;const K=15+Math.floor(d*20),T=Math.max(4,7-Math.floor(d*3));
  if(ty==='depots')g={t:tl('دمّر كل مخازن الذخيرة 🏕️','Destroy every ammo depot 🏕️'),n:()=>Math.max(1,camps.length),v:()=>camps.filter(c=>c.down).length};
  else if(ty==='towers')g={t:tl('دمّر كل الأبراج والمخازن 🛡️','Destroy every tower and depot 🛡️'),n:()=>Math.max(1,turrets.length+camps.length),v:()=>turrets.filter(t=>t.down).length+camps.filter(c=>c.down).length};
  else if(ty==='kills')g={t:tl('اقتل '+K+' عدو 🎯','Kill '+K+' enemies 🎯'),n:K,v:kills};
  else if(ty==='speed')g={t:tl('خلّص المرحلة بأقل من '+T+' دقايق ⏱️','Finish the level in under '+T+' minutes ⏱️'),n:1,v:()=>MS.won&&MS.t<T*60?1:0};
  else if(ty==='boss')g={t:tl('اقتل الزعيم المدرّع ☠️','Kill the armored boss ☠️'),n:1,v:()=>MS.boss};
  else if(ty==='nohit')g={t:tl('اقتل الزعيم بدون ما تنزل صحتك تحت النص','Kill the boss without dropping below half health'),n:1,v:()=>MS.boss&&MS.minHp>=.5?1:0};
  else if(ty==='rescue')g={t:tl('حرّر الرهائن التلاتة ورجّعهم لنقطة الإنزال 🧑‍🤝‍🧑','Free the 3 hostages and bring them to the drop zone 🧑‍🤝‍🧑'),n:3,v:()=>MS.resc||0};
  else if(ty==='defend')g={t:tl('دافع عن محطة الاتصال لحد ما يخلص الهجوم 📡','Defend the radio station until the attack ends 📡'),n:1,v:()=>MS.defd||0};
  else if(ty==='sabotage')g={t:tl('فخّخ الأهداف التلاتة واهرب قبل الانفجار 💣','Rig the 3 targets and get away before they blow 💣'),n:3,v:()=>MS.sabo||0};
  else if(ty==='convoy')g={t:tl('رافق شاحنة الإمدادات لحد ما توصل بأمان 🚚','Escort the supply truck until it arrives safely 🚚'),n:1,v:()=>MS.conv||0};
  else if(ty==='stealth')g={t:tl('تسلّل واسرق ملفين سرّيين بلا ما يشوفك حراسهن 🥷','Sneak in and steal 2 secret files without their guards seeing you 🥷'),n:2,v:()=>Math.min(2,MS.stl||0)};
  else if(ty==='hvt')g={t:tl('اقتل القائد الهربان قبل ما يوصل لسيارتو 🎖️','Kill the fleeing commander before he reaches his car 🎖️'),n:1,v:()=>MS.hvt||0};
  else if(ty==='heli')g={t:tl('أسقط هليكوبترات العدو 🚁','Shoot down the enemy helicopters 🚁'),n:2,v:()=>Math.min(2,MS.ehk||0)};
  else if(ty==='train')g={t:tl('وقّف قطار العدو قبل ما يوصل الجسر 🚆🌉','Stop the enemy train before it reaches the bridge 🚆🌉'),n:1,v:()=>MS.train?1:0,lim:c===3?240:210};
  else if(ty==='naval')g={t:tl('غرّق زوارق العدو التلاتة والبارجة 🚢','Sink the three enemy boats and the battleship 🚢'),n:4,v:()=>Math.min(3,MS.ribk||0)+(MS.ship?1:0)};
  else {const h=L.ehel;g={t:tl('زعيم القيادة: اقتل الزعيم وأسقط '+h+' هليكوبترات ☠️🚁','Chapter boss: kill the boss and down '+h+' helicopters ☠️🚁'),n:1+h,v:()=>(MS.boss?1:0)+Math.min(h,MS.ehk||0)}}
  const vs=veh.split(' ').map(k=>VE[k]).join(' ');
  L.news=(i===0?tl('📖 الجبهة '+c+': '+C[0]+'\n','📖 Chapter '+c+': '+C[1]+'\n'):'')+'🎯 '+g.t+'\n'+(vs?tl('🚘 المركبات: ','🚘 Vehicles: ')+vs:tl('🚆 قطار عدو ماشي بالصحرا: نطّ عليه ووقّفه','🚆 An enemy train crossing the desert: board it and stop it'))+(L.ehel?tl('\n🚁 هليكوبترات عدو بالجو','\n🚁 Enemy helicopters overhead'):'')+(L.boss?tl('\n☠️ زعيم مدرّع','\n☠️ Armored boss'):'')+(m===100?tl('\n👑 المرحلة الأخيرة!','\n👑 The final level!'):'');
  if(m===31)L.news+=tl('\n🪁 قدرة جديدة: طيارة شراعية! اطلع عالبرج وطير بصمت، الهوا الأبيض بيرفعك، وسقّط قنابل عالعدو','\n🪁 New: a hang glider! Launch from the tower and fly silently, white rising air lifts you, drop bombs on the enemy');
  if(L.cboss)L.news+=tl('\n💀 زعيم القيادة: قنابل، تعزيزات، وبيعصّب لما يتصاوب','\n💀 Chapter boss: grenades, reinforcements, and rage when wounded');
  LV.push(L);GOALS[m-1]=g}})();
/* الصعوبة: لحد المرحلة 20 متل ما هي، وبعدها بتطلع أبطأ (ما بيصير العدو أسرع من البرق بالمرحلة 100) */
Object.assign(LV[99],{f:tl('الروبوت الذهبي','The Golden Robot'),th:'moon',camps:3,tur:4,mines:8,boss:1,start:2,extra:8,veh:'',ehel:3,queen:1,far:0,naval:0,
 news:tl('🌕 المرحلة الأخيرة: على القمر!\n🤖 إنت روبوت ذهبي ضد غزو فضائي\n🪶 جاذبية خفيفة: نطّتك أعلى بكتير\n🛸 صحون طايرة بتطخ ليزر\n👑 ملكة الفضائيين بتستناك','🌕 The final level: on the Moon!\n🤖 You are a golden robot against an alien invasion\n🪶 Low gravity: you jump much higher\n🛸 Flying saucers shoot lasers\n👑 The Alien Queen awaits')});
GOALS[99]={t:tl('اقتل ملكة الفضائيين وأسقط الصحون الطايرة التلاتة 👑🛸','Kill the Alien Queen and down the three flying saucers 👑🛸'),n:4,v:()=>(MS.boss?1:0)+Math.min(3,MS.ehk||0)};
const ML=()=>mission<=20?mission:20+(mission-20)*.35;
const vehOK=(k,min)=>!isTower()&&!isTrain()&&mission>=min&&(!lvl().gen||(lvl().veh||'').split(' ').includes(k));
const lvl=m=>{m=m||mission;const L=LV[Math.min(m,LV.length)-1];return L.tower&&m>LV.length?LV[LV.length-2]:L};
const CAMP_SPOTS=[[-34,-32],[32,-30],[-38,12],[34,14]],TOWERS=[[-13,GZ],[13,GZ],[-13,-43],[13,-43]];
let camps=[],turrets=[],mines=[];
const M_red=new THREE.MeshBasicMaterial({color:0xff2a1a});
/* مخابئ تموين بالأطراف البعيدة: أكياس رمل، كيس دم وصندوق ذهب، مكافأة لمين بيستكشف */
let caches=[];
function buildCache(){let x=0,z=0,ok=false;for(let i=0;i<200&&!ok;i++){const a=rnd(0,TAU),d=rnd(56,70);x=Math.sin(a)*d;z=Math.cos(a)*d;ok=free(x,z,4)&&!cov.some(o=>inside(o,x,z,3.5))&&!(curTh==='coast'&&(x>44||z>44))&&caches.every(c=>Math.hypot(c.x-x,c.z-z)>30)}
 if(!ok)return null;const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=Math.atan2(-x,-z);scene.add(g);const cv=[],ry=g.rotation.y,cs=Math.cos(ry),sn=Math.sin(ry);
 for(const [ox,oz,vert] of [[0,-2.4,0],[-2.4,0,1],[2.4,0,1]]){for(let row=0;row<3;row++){const n=4-(row%2);for(let i=0;i<n;i++){const o=(i-(n-1)/2)*.85,m=mesh(bagG,row%2?0xa8946a:0x998660,ox+(vert?0:o),.2+row*.3,oz+(vert?o:0),g);m.scale.set(1,.38,.7);if(vert)m.rotation.y=Math.PI/2}}
  const wx=x+ox*cs+oz*sn,wz=z-ox*sn+oz*cs,w=vert?.8:3.4,d=vert?3.4:.8,rot=Math.abs(sn)>.7;const c={x:wx,z:wz,hx:(rot?d:w)/2,hz:(rot?w:d)/2,low:true};cov.push(c);cv.push(c)}
 cyl(.05,.05,3.2,0x333333,1.6,1.6,1.6,g,6);bx(.9,.55,.04,0xd8c25a,2.06,2.9,1.6,g);
 medBag(x+.6,z+.6);const m=new THREE.Group();bx(1.05,.5,.6,M_olive,0,.34,0,m);bx(1.1,.12,.65,M_olive,0,.65,0,m);[-.35,.35].forEach(a=>bx(.08,.66,.68,M_black,a,.39,0,m));m.position.set(x-.7,0,z-.3);scene.add(m);crates.push({m});
 return {g,cv,x,z}}
function clearLevel(){opsClear();phClear();vestClear();clearHouse();layoutClear();fireClear();bossClear();meleeClear();sty('mapB','display','none');for(const c of caches){scene.remove(c.g);for(const o of c.cv){const i=cov.indexOf(o);if(i>=0)cov.splice(i,1)}}caches=[];for(const c of camps){scene.remove(c.g);for(const o of c.cv){const i=cov.indexOf(o);if(i>=0)cov.splice(i,1)}for(const o of c.hid){o.v.visible=true;if(!cov.includes(o.c))cov.push(o.c)}}
 for(const t of turrets)scene.remove(t.g);for(const m of mines)scene.remove(m.g);camps=[];turrets=[];mines=[]}
/* موقع عدو: مخزن ذخيرة (الهدف) جوا حلقة أكياس رمل، مع علم وحراس */
/* ===== السباحة (المرحلة 16 وبعدها، بالساحل): بتفوت عالبحر وبتسبح ببطء، ما فيك تطخ، والعدو بيصيبك أقل. رصيف عدو بالبحر ورا القلعة ===== */
let PIER=null;
const SWIMOK=()=>mission>=16&&!isTower()&&!isTrain()&&curTh==='coast';
const onPier=p=>!!PIER&&p.x>PIER.x0&&p.x<PIER.x1&&p.z>PIER.z0&&p.z<PIER.z1;
const seaAt=p=>curTh==='coast'&&(p.x>55.5||p.z>55.5)&&!onPier(p);
function buildPier(){const x0=60,x1=72,z0=-38,z1=-24,cx=(x0+x1)/2,cz=(z0+z1)/2;PIER={x0,x1,z0,z1};
 const c=buildCamp(cx,cz+1.5);c.pier=true;const g=c.g;
 bx(x1-x0,.4,z1-z0,M_wood,0,-.06,-1.5,g); /* السطح الخشبي، فوق المي بشوي */
 for(const [a,b] of [[x0+.4,z0+.4],[x1-.4,z0+.4],[x0+.4,z1-.4],[x1-.4,z1-.4],[cx,z0+.4],[cx,z1-.4]])cyl(.25,.25,2.4,0x5a3d22,a-cx,-.8,b-cz-1.5,g,8);
 for(const [a,b,w,d] of [[0,z0-cz-1.5+.1,x1-x0,.15],[0,z1-cz-1.5-.1,x1-x0,.15]])bx(w,.5,d,0x5a3d22,a,.3,b,g);
 /* قارب جنب الرصيف */bx(2.2,.8,5.5,0x3a4a3a,x1-cx+2.2,.1,-1.5,g);bx(1.6,.6,1.6,0x2b2f22,x1-cx+2.2,.75,-.2,g);
 return c}
function swimTick(dt){const u=P.userData,sw=SWIMOK()&&!gliderOn()&&seaAt(P.position)&&(state==='play'||state==='hunt')&&!(CAR&&CAR.on)&&!boatOn();
 if(sw!==!!u.swim){u.swim=sw;if(sw){u.st=0;setScope(false);if(!swimTick.hint){swimTick.hint=1;if(tipOK('swimTick.hint'))toast('🏊 عم تسبح: أبطأ، وما فيك تطخ')}}else if(state==='play')u.gun.visible=true;hud()}
 if(sw){if(state==='play')u.gun.visible=false;u.st=0;if((swimTick.t=(swimTick.t||0)-dt)<=0){swimTick.t=.28;const pp=P.position,mv=Math.hypot(pp.x-(swimTick.x||0),pp.z-(swimTick.z||0))>.05;swimTick.x=pp.x;swimTick.z=pp.z;if(mv){spark(pp.x,.15,pp.z,0xe8f6ff,5,1.6,.45,.7);if(Math.random()<.5)SND.step()}}}}
function buildCamp(x,z){const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);const cv=[],hid=[];
 /* شيل الشجر والصخور اللي جوا الموقع (وبترجع لما تنتهي المرحلة) */
 for(const o of [...trees.map(t=>({v:t.g,c:t.c,x:t.x,z:t.z})),...rocks.map(r=>({v:r.m,c:r.c,x:r.x,z:r.z}))])if(Math.hypot(o.x-x,o.z-z)<5.6&&o.v.visible){o.v.visible=false;const i=cov.indexOf(o.c);if(i>=0)cov.splice(i,1);hid.push(o)}
 const dep=new THREE.Group();g.add(dep);
 bx(1.1,.7,1.1,M_wood,-.45,.35,-.4,dep);bx(1.1,.7,1.1,M_wood,.55,.35,-.35,dep);bx(1,.7,1,M_wood,.05,1.05,-.38,dep).rotation.y=.3;
 [[-.7,.6],[-.15,.75],[.45,.65]].forEach(([a,b2],i)=>{cyl(.3,.3,.95,i===1?0x8a2a1e:M_olive,a,.48,b2,dep,12);cyl(.31,.31,.05,M_black,a,.96,b2,dep,12)});
 const tarp=bx(2.4,.06,1.6,0x4e5232,.05,1.45,-.35,dep);tarp.rotation.z=.08;
 cyl(.04,.04,3.4,0x333333,1.25,1.7,.9,g);bx(.9,.55,.03,0x9a2318,1.7,3.1,.9,g);
 const away=Math.atan2(-x,-z);
 for(let a=0;a<Math.PI*2;a+=.3){let da=Math.abs(((a-away+Math.PI*3)%(Math.PI*2))-Math.PI);if(da<.45)continue;
  const bxp=Math.sin(a)*4.2,bzp=Math.cos(a)*4.2;for(let r=0;r<2;r++){const m=mesh(bagG,r?0xa8946a:0x998660,bxp,.2+r*.3,bzp,g);m.scale.set(1,.38,.7);m.rotation.y=a+Math.PI/2}
  const o={x:x+bxp,z:z+bzp,r:.62,low:true};cov.push(o);cv.push(o)}
 const dc={x,z:z-.35,hx:1.1,hz:.95,low:false};cov.push(dc);cv.push(dc);
 const hpv=30+10*ML();return{g,dep,x,z,hp:hpv,max:hpv,cv,dc,hid,down:false,bt:0}}
/* رشاش فوق برج السور: بيدور ويطلق عليك إذا شافك */
function buildTurret(i){const [x,z]=TOWERS[i],g=new THREE.Group();g.position.set(x,4.7,z);scene.add(g);
 cyl(.55,.65,.4,M_black,0,.2,0,g,12);const head=new THREE.Group();head.position.y=.6;g.add(head);
 bx(.7,.45,.9,M_olive,0,0,0,head);bx(.9,.6,.08,M_steel,0,.05,.45,head);[-.12,.12].forEach(a=>cyl(.05,.05,1.1,M_black,a,0,.95,head,8).rotation.x=Math.PI/2);
 const tc=cov.find(o=>o.x===x&&o.z===z&&o.hx===1);const hpv=15+3*ML();return{g,head,x,z,y:4.7,hp:hpv,max:hpv,cd:rnd(1,2.5),tc,down:false}}
function buildMine(){let x,z,i=0;do{x=rnd(-28,28);z=rnd(-14,28)}while((!free(x,z,1)||Math.hypot(x,z-22)<9)&&++i<80);
 const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);cyl(.34,.38,.08,0x3a3d2c,0,.04,0,g,14);cyl(.12,.12,.06,M_black,0,.1,0,g,10);
 const l=mesh(geo('ml',()=>new THREE.SphereGeometry(.05,6,4)),M_red,0,.15,0,g);return{g,x,z,l,t:Math.random()*2}}
/* ===== مهمة جانبية: خريطة العدو ببيت. بتفوت، بتفتح الصندوق، بتاخد الخريطة، بتطلع قبل ما ينفجر البيت ===== */
const sideOn=m=>m>=6&&m%3===0&&m<100&&!(m<=LV.length&&(LV[m-1].tower||LV[m-1].train||LV[m-1].naval||LV[m-1].queen));
let HOUSE=null;
const HCOL={forest:[0x7a5434,0x3b2a1c,0x5b3b22],coast:[0xe6e0d2,0x2f5d8a,0xb8743c],mountain:[0x8d887c,0x4a3d33,0x5c5148],city:[0x9c968c,0x5a5048,0x6d6a66],colony:[0xc49a62,0x7a4e2c,0x9a6a3c],moon:[0xb8c0cc,0x30455a,0x6d7a8a]};
const SCROLLT=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');g.fillStyle='rgba(12,16,22,.78)';g.beginPath();g.arc(64,64,60,0,6.3);g.fill();g.strokeStyle='#e8b923';g.lineWidth=6;g.stroke();
 g.font='68px serif';g.textAlign='center';g.textBaseline='middle';g.fillText('📜',64,70);return new THREE.CanvasTexture(c)})();
function buildHouse(){const nat=new Set([...trees.map(t=>t.c),...rocks.map(r=>r.c)]);
 const C=[[-52,-6],[52,-4],[-46,40],[44,42],[-30,56],[-58,18],[56,16],[-40,-52],[40,-52]].sort(()=>Math.random()-.5);
 for(let r=34;r<=66;r+=8)for(let a=0;a<24;a++)C.push([Math.round(Math.sin(a/24*6.283)*r),Math.round(Math.cos(a/24*6.283)*r)]); /* إذا المطارح الأساسية مليانة (المدينة) منفتّش بحلقة أوسع */let X,Z;
 for(const c of C){let [x,z]=c;if(curTh==='coast'){x=Math.min(x,44);z=Math.min(z,44)}
  if(camps.some(k=>Math.hypot(k.g.position.x-x,k.g.position.z-z)<14)||turrets.some(t=>Math.hypot(t.g.position.x-x,t.g.position.z-z)<10))continue;
  if(Math.hypot(x,z-22)<16||Math.hypot(x,z+30)<24||Math.abs(x)<20&&z<-12)continue;
  if(cov.some(o=>!nat.has(o)&&(o.r?Math.hypot(x-o.x,z-o.z)<o.r+6:Math.abs(x-o.x)<o.hx+6&&Math.abs(z-o.z)<o.hz+6)))continue;X=x;Z=z;break}
 if(X==null)return;
 /* الباب لجهة نص الخريطة */
 const th=Math.abs(X)>Math.abs(Z)?(X>0?-Math.PI/2:Math.PI/2):(Z>0?Math.PI:0),cs=Math.cos(th),sn=Math.sin(th);
 const W2=3.5,D2=3,HT=3,T=.3,col=HCOL[curTh]||HCOL.city;
 const g=new THREE.Group();g.position.set(X,0,Z);g.rotation.y=th;scene.add(g);
 const wm=new THREE.MeshLambertMaterial({color:col[0],transparent:true,opacity:1}),rm=new THREE.MeshLambertMaterial({color:col[2],transparent:true,opacity:1});
 const walls=new THREE.Group();g.add(walls);const cv=[],hid=[];
 const W=(w,d,x,z,box)=>{bx(w,HT,d,wm,x,HT/2,z,walls);if(box!==false){const wx=X+x*cs+z*sn,wz=Z-x*sn+z*cs,sw=Math.abs(sn)>.5;const o={x:wx,z:wz,hx:(sw?d:w)/2,hz:(sw?w:d)/2};cov.push(o);cv.push(o)}};
 W(W2*2,T,0,-D2);W(T,D2*2,-W2,0);W(T,D2*2,W2,0);W(W2-.9,T,-(W2+.9)/2,D2);W(W2-.9,T,(W2+.9)/2,D2);
 bx(1.8,.55,T,wm,0,HT-.27,D2,walls);/* فوق الباب */
 const win=lam(0x1a1f24);[-W2,W2].forEach(x=>bx(T+.06,.7,1.1,win,x,1.8,0,walls));bx(1.1,.7,T+.06,win,-1.8,1.8,-D2,walls);
 bx(W2*2-.2,.04,D2*2-.2,lam(col[1]),0,.02,0,g).receiveShadow=true;
 const roof=new THREE.Group();g.add(roof);bx(W2*2+.6,.26,D2*2+.6,rm,0,HT+.13,0,roof);bx(W2*2+.6,.4,.18,rm,0,HT+.45,D2+.21,roof);bx(W2*2+.6,.4,.18,rm,0,HT+.45,-D2-.21,roof);
 /* جوّا: طاولة وتخت وصندوق */
 const wood=lam(0x6b4a2e);bx(1.3,.08,.75,wood,2.1,.75,-2.1,g);[[-.55,-.3],[.55,-.3],[-.55,.3],[.55,.3]].forEach(([a,b2])=>bx(.07,.72,.07,wood,2.1+a,.36,-2.1+b2,g));
 bx(.3,.22,.3,lam(0xe8b923),2.3,.9,-2.1,g);bx(.9,.4,1.9,lam(0x4e5232),-2.6,.2,-1.5,g);
 const ch=chestModel(0,0);g.add(ch.g);ch.g.position.set(0,0,-2.2);
 const L2W=(x,z)=>({x:X+x*cs+z*sn,z:Z-x*sn+z*cs});
 for(const [x,z,hx,hz] of [[0,-2.2,.75,.5],[2.1,-2.1,.65,.38],[-2.6,-1.5,.45,.95]]){const p=L2W(x,z),sw=Math.abs(sn)>.5,o={x:p.x,z:p.z,hx:sw?hz:hx,hz:sw?hx:hz,low:true};cov.push(o);cv.push(o)}
 for(const o of [...trees.map(t=>({v:t.g,c:t.c,x:t.x,z:t.z})),...rocks.map(r=>({v:r.m,c:r.c,x:r.x,z:r.z}))])if(Math.hypot(o.x-X,o.z-Z)<7&&o.v.visible){o.v.visible=false;const i=cov.indexOf(o.c);if(i>=0)cov.splice(i,1);hid.push(o)}
 for(const m of mines)if(Math.hypot(m.g.position.x-X,m.g.position.z-Z)<6.5)m.g.position.x+=X>0?-9:9;
 const mk=new THREE.Sprite(new THREE.SpriteMaterial({map:SCROLLT,transparent:true}));mk.scale.set(1.3,1.3,1);mk.position.set(X,HT+2.4,Z);mk.renderOrder=998;scene.add(mk);
 HOUSE={g,walls,roof,wm,rm,cv,hid,ch,mk,X,Z,cs,sn,W2,D2,chest:L2W(0,-1.2),door:L2W(0,D2+1.2),open:0,got:false,fuse:0,done:false,t:0,lastHp:0,beat:0};
 /* حراس: تنين جوّا وواحد عالباب */
 for(const [x,z] of [[-1.6,.6],[1.6,.2],[1.4,D2+1.6]]){spawnEnemy('field');const e=en[en.length-1],p=L2W(x,z);e.g.position.set(p.x,0,p.z)}}
function clearHouse(){const h=HOUSE;if(!h)return;scene.remove(h.g,h.mk);if(h.rub)scene.remove(h.rub);for(const o of h.cv){const i=cov.indexOf(o);if(i>=0)cov.splice(i,1)}for(const o of h.hid){o.v.visible=true;if(!cov.includes(o.c))cov.push(o.c)}HOUSE=null}
const inHouse=(p,m)=>{const h=HOUSE,dx=p.x-h.X,dz=p.z-h.Z,lx=dx*h.cs-dz*h.sn,lz=dx*h.sn+dz*h.cs;return Math.abs(lx)<h.W2+(m||0)&&Math.abs(lz)<h.D2+(m||0)};
const MINEMK=new THREE.RingGeometry(.75,.95,24),INTEL=geo('intel',()=>new THREE.CylinderGeometry(.2,0,.42,8)),INTELM=new THREE.MeshBasicMaterial({color:0xff3b30,transparent:true,opacity:.92,depthTest:false,depthWrite:false,fog:false});
function houseTick(dt){const h=HOUSE;if(!h){txt('side','');return}h.t+=dt;
 const veh=CAR&&CAR.on||heliOn()||jetOn()||tankOn()||boatOn();
 /* لما تكون جوّا: السقف بيختفي والحيطان بتصير شفافة لتشوف حالك */
 const ins=!h.done&&inHouse(P.position,.6),tg=ins?.28:1;h.wm.opacity+=(tg-h.wm.opacity)*Math.min(1,dt*8);h.wm.depthWrite=h.wm.opacity>.9;h.roof.visible=!ins;
 if(!h.got){h.mk.position.y=3+2.4+Math.sin(h.t*2.4)*.18;h.mk.visible=Math.hypot(P.position.x-h.X,P.position.z-h.Z)>8;
  const near=state==='play'&&!veh&&dd(P.position,h.chest)<1.9;
  if(h.open>0){if(!near||hp<h.lastHp-.01){h.open=0;toast(tl('📜 انقطع فتح الصندوق','📜 Opening interrupted'))}else{h.open+=dt;if(h.open>=2)takeMap()}}
  h.lastHp=hp;sty('mapB','display',near?'block':'none');if(near)txt('mapB',h.open>0?'📜 '+tl('عم تفتح… ','Opening… ')+Math.round(h.open/2*100)+'%':'📜 '+tl('افتح الصندوق','Open the chest'));
  if(near&&K.f&&h.open<=0)startOpen();
  txt('side',state==='play'?'📜 '+tl('جانبية: خود الخريطة من البيت وفجّره','Side: take the map from the house, then blow it up'):'')}
 else sty('mapB','display','none');
 if(h.got&&!h.done){h.ch.lid.rotation.x=Math.max(-1.9,h.ch.lid.rotation.x-dt*4);
  const k=Math.ceil(h.fuse);h.fuse-=dt;if(Math.ceil(h.fuse)!==k&&h.fuse>0)SND.beep(h.fuse<2?1300:900);
  txt('side','💣 '+(inHouse(P.position,1)?tl('اطلع من البيت! ','Get out of the house! '):tl('البيت رح ينفجر: ','House blows in: '))+Math.max(0,Math.ceil(h.fuse)));
  if(h.fuse<=0)houseBoom()}
 if(h.done){if(h.smoke>0){h.smoke-=dt;if(Math.random()<dt*6)puff(h.X+rnd(-3,3),rnd(.5,2.5),h.Z+rnd(-3,3),rnd(1,1.6))}txt('side',state==='play'?'📜 ✅ '+tl('الخريطة معك: الأعداء والألغام مكشوفين 🔻','Map secured: enemies and mines revealed 🔻'):'')}
 /* الخريطة: الأعداء بيبيّنوا من ورا الحيطان، والألغام عليها دواير حمرا */
 if(MS.intel){const k=1+.15*Math.sin(performance.now()/180);for(const e of en)if(e.hp>0){if(!e.tag){e.tag=mesh(INTEL,INTELM,0,2.9,0,e.g);e.tag.castShadow=false;e.tag.renderOrder=998}e.tag.scale.setScalar(1.7*k)}
  if(!MS.mineMk){MS.mineMk=1;for(const m of mines){const r=new THREE.Mesh(MINEMK,INTELM);r.rotation.x=-Math.PI/2;r.position.y=.12;r.renderOrder=998;m.g.add(r)}}}}
function startOpen(){const h=HOUSE;if(!h||h.got||h.open>0)return;h.open=.001;h.lastHp=hp;SND.pick()}
function takeMap(){const h=HOUSE;h.got=true;h.open=0;h.fuse=6;h.mk.visible=false;MS.side=1;MS.intel=true;const g=25+mission*2;gold+=g;SND.gem();hud();
 toast('📜 '+tl('أخدت الخريطة! الأعداء والألغام مكشوفين 🔻 +','Map taken! Enemies and mines revealed 🔻 +')+g+' 🪙 · 💣 '+tl('اطلع بسرعة!','Get out fast!'));save()}
function houseBoom(){const h=HOUSE;h.done=true;h.smoke=6;boomAt(h.X,1.5,h.Z,true);shakeT=.9;
 for(let i=0;i<5;i++)setTimeout(()=>{if(HOUSE===h)blast3d(h.X+rnd(-3,3),rnd(.8,2.4),h.Z+rnd(-2.5,2.5),1.1)},i*130);
 if(inHouse(P.position,1.2)&&!(CAR&&CAR.on||tankOn())){hp-=45*armM();SND.hurt();toast(tl('💥 كنت جوّا البيت!','💥 You were still inside!'))}
 for(const e of en)if(e.hp>0&&Math.hypot(e.g.position.x-h.X,e.g.position.z-h.Z)<6.5){e.hp=0}
 h.g.remove(h.walls,h.roof);for(const o of h.cv){const i=cov.indexOf(o);if(i>=0)cov.splice(i,1)}h.cv=[];
 const rub=new THREE.Group();rub.position.set(h.X,0,h.Z);const m=lam(HCOL[curTh]?HCOL[curTh][0]:0x9c968c);
 for(let i=0;i<26;i++){const p=bx(rnd(.5,1.4),rnd(.25,.7),rnd(.5,1.4),i%5?m:lam(0x2a2622),rnd(-3.6,3.6),rnd(.1,.45),rnd(-3,3),rub);p.rotation.set(rnd(-.5,.5),rnd(0,3),rnd(-.5,.5))}
 for(const [x,z] of [[-3.5,-3],[3.5,-3],[-3.5,3]]){const p=bx(.35,rnd(.8,1.6),.35,m,x,.5,z,rub);p.rotation.z=rnd(-.3,.3)}
 scene.add(rub);h.rub=rub;h.ch.g.visible=false}
function setupLevel(){clearLevel();fxClear();if(window.ECHOG)ECHOG.gain.value=echoAmt();WX=null;applyTheme(themeOf(mission));WX=pickWX();skyCol(false);const L=lvl();
 if(!isTower()&&!isTrain())for(let i=0;i<2;i++){const c=buildCache();if(c)caches.push(c)}
 const FAR_SPOTS=[[-62,-40],[60,-44],[-64,32],[62,36]];
 const CSP=campSpots(L);for(let i=0;i<L.camps;i++){let [x,z]=(L.far&&!genOn()&&mission<=LV.length?FAR_SPOTS:CSP)[i];if(curTh==='coast'){x=Math.min(x,47);z=Math.min(z,47)}/* عالساحل البحر بعد 55: لا تحط مخزن بالمي */const c=buildCamp(x,z);camps.push(c);
  for(let k=0;k<2;k++){spawnEnemy('field');const e=en[en.length-1];const a=rnd(0,6.3),r=rnd(1.8,3.2);e.g.position.set(x+Math.sin(a)*r,0,z+Math.cos(a)*r)}}
 buildLayout();
 for(let i=0;i<L.tur;i++)turrets.push(buildTurret(i));
 PIER=null;if(L.pier&&mission<=LV.length){const c=buildPier();camps.push(c);for(let k=0;k<2;k++){spawnEnemy('field');const e=en[en.length-1];e.g.position.set(rnd(PIER.x0+2,PIER.x1-2),0,rnd(PIER.z0+2,PIER.z1-4))}}
 for(let i=0;i<L.mines;i++)mines.push(buildMine());
 if(L.boss){spawnEnemy('yard',0);const e=en[en.length-1];e.boss=true;e.hp=50+10*ML();e.g.scale.setScalar(1.35);e.g.position.set(0,0,-24);if(L.queen)makeQueen(e);if(L.cboss)bossMake(e);e.hp0=e.hp}
 if(L.extra)for(let i=0;i<L.extra;i++)spawnEnemy('field');
 if(mission>LV.length){const extra=Math.min(10,mission-LV.length);for(let i=0;i<extra*2;i++)spawnEnemy('field')}
 if(sideOn(mission))buildHouse();opsSetup()}
/* ===== مهمات خاصة بالمراحل 21–100: إنقاذ رهائن، دفاع عن محطة اتصال، تخريب وهروب، مرافقة قافلة ===== */
let OPS=null;const FRIENDS=[],OPSX={x:0,z:34}; /* نقطة الإخلاء = منطقة الإنزال */
const OPSM=c=>new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:.95,depthTest:false,depthWrite:false,fog:false});
function opBeam(col,r){const g=new THREE.Group(),m=new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.3,depthWrite:false,side:THREE.DoubleSide,fog:false});
 const b=new THREE.Mesh(geo('opbeam',()=>new THREE.CylinderGeometry(.55,.55,60,12,1,true)),m);b.position.y=30;g.add(b);
 if(r){const ring=new THREE.Mesh(new THREE.RingGeometry(r-.45,r,40),m);ring.rotation.x=-Math.PI/2;ring.position.y=.15;g.add(ring)}scene.add(g);OPS.mk.push(g);return g}
function opMark(col,par,y){const m=new THREE.Mesh(INTEL,OPSM(col));m.position.y=y;m.scale.setScalar(2.2);m.renderOrder=998;par.add(m);return m}
function opCov(o){cov.push(o);OPS.cov.push(o);return o}
const opLim=()=>curTh==='coast'?44:66;
function opNear(x,z,r){const L=opLim();x=clamp(x,-66,L);z=clamp(z,-66,L);for(let i=0;i<80;i++){const a=x+(i?rnd(-1,1)*i*.4:0),b=z+(i?rnd(-1,1)*i*.4:0);if(Math.abs(a)<=66&&Math.abs(b)<=66&&a<=L&&b<=L&&free(a,b,r))return[a,b]}return[x,z]}
function opSpots(C,r,n,gap){const out=[],L=opLim();C=C.slice().sort(()=>Math.random()-.5);
 const try1=(x,z)=>{for(let i=0;i<40;i++){const a=clamp(x+(i?rnd(-7,7):0),-66,L),b=clamp(z+(i?rnd(-7,7):0),-66,L);if(free(a,b,r)&&Math.hypot(a-OPSX.x,b-OPSX.z)>24&&out.every(q=>Math.hypot(q[0]-a,q[1]-b)>gap)){out.push([a,b]);return}}};
 for(const [x,z] of C){if(out.length>=n)break;try1(x,z)}
 for(let k=0;k<60&&out.length<n;k++){const a=rnd(0,6.3),rr=rnd(30,60);try1(Math.sin(a)*rr,Math.cos(a)*rr)}return out}
function opFoe(x,z,kind){spawnEnemy(kind||'field');const e=en[en.length-1];e.g.position.set(x,0,z);e.spot=1;e.op=1;return e}
function opGuard(x,z,n){for(let k=0;k<n;k++){spawnEnemy('field');const e=en[en.length-1];let a=x,b=z;for(let i=0;i<30;i++){const t=rnd(0,6.3),rr=rnd(3,6);a=x+Math.sin(t)*rr;b=z+Math.cos(t)*rr;if(free(a,b,.8))break}e.g.position.set(a,0,b)}}
function opEdge(cx,cz,r0,r1){const L=opLim();for(let i=0;i<50;i++){const a=rnd(0,6.3),r=rnd(r0,r1),x=cx+Math.sin(a)*r,z=cz+Math.cos(a)*r;if(Math.abs(x)<=68&&Math.abs(z)<=68&&x<=L+2&&z<=L+2&&free(x,z,.8))return[x,z]}return null}
/* اللاعب راكب شي؟ (الرهائن بيطلعوا معه إذا المركبة قريبة وعالأرض) */
function opVeh(){if(CAR&&CAR.on)return{p:CAR.m.position,low:true};if(heliOn())return{p:HELI.m.position,low:(HELI.alt||0)<2.5};if(tankOn())return{p:TANK.m.position,low:true};if(horseOn())return{p:HRS.m.position,low:true};if(jetOn())return{p:JET.m.position,low:false};return null}
function opsSetup(){opsClear();const L=lvl(),k=L.op;if(!k||isTower()||isTrain()||mission>LV.length)return;
 OPS={k,d:clamp((mission-21)/79,0,1),cov:[],mk:[],g:new THREE.Group(),done:false,fail:false};scene.add(OPS.g);
 ({rescue:opRescue,defend:opDefend,sabotage:opSab,convoy:opConvoy,stealth:opStl,hvt:opHvt})[k]()}
function opsClear(){if(OPS){scene.remove(OPS.g);for(const m of OPS.mk)scene.remove(m);for(const o of OPS.cov){const i=cov.indexOf(o);if(i>=0)cov.splice(i,1)}
 for(const g of FRIENDS)scene.remove(g);if(OPS.tk)scene.remove(OPS.tk.m)}OPS=null;FRIENDS.length=0;txt('ops','')}
const opsReady=()=>!OPS||OPS.done||OPS.fail;
function opEnd(ok,msg){if(ok)OPS.done=true;else OPS.fail=true;for(const m of OPS.mk)m.visible=false;toast(msg,4200);if(ok){SND.gem();setTimeout(()=>hqSay('e_win',false),600)}else play('lose',.5)}
function opsTick(dt){if(!OPS||state!=='play')return;
 if(!OPS.done&&!OPS.fail){const f={rescue:opRescueTick,defend:opDefTick,sabotage:opSabTick,convoy:opConvTick,stealth:opStlTick,hvt:opHvtTick}[OPS.k];f(dt)}
 else if(OPS.k==='convoy'||OPS.k==='rescue'||OPS.k==='hvt'){const f={rescue:opRescueTick,convoy:opConvTick,hvt:opHvtTick}[OPS.k];f(dt)}
 if(baseDown&&!en.length&&!leftCamps()&&!opsReady())txt('on','🎯 '+tl('باقي: ','Still to do: ')+goal(mission).t)}
/* رصاص العدو بيصيب الرهائن والشاحنة */
function opBul(p){if(!OPS||OPS.done||OPS.fail)return false;
 if(OPS.hs&&p.y<2.2)for(const h of OPS.hs)if((h.st==='follow'||h.st==='tied')&&dd(p,h.g.position)<.45&&Math.random()<.6){h.hp-=1;spark(p.x,1.2,p.z,0x8a1c14,5,2,.35);return true}
 const t=OPS.tk;if(t&&p.y<3.2&&dd(p,t.m.position)<2.3){t.hp-=.6;SND.wall(near(p));spark(p.x,p.y,p.z,0xffcc66,4,2,.25);return true}return false}

/* ---- 🧑‍🤝‍🧑 إنقاذ الرهائن: بتفك قيدهن، بيلحقوك (أو بيركبوا معك)، وبتوصّلهن لنقطة الإنزال ---- */
function opRescue(){OPS.hs=[];OPS.trail=[];OPS.saved=0;OPS.lost=0;const sp=[];
 for(const c of camps.slice(0,3))for(let i=0;i<30;i++){const a=rnd(0,6.3),x=c.x+Math.sin(a)*2.9,z=c.z+Math.cos(a)*2.9;if(free(x,z,.6)){sp.push([x,z]);break}}
 if(sp.length<3)for(const q of opSpots([[-50,-6],[50,-8],[-46,40],[46,40],[-56,14],[56,14],[-36,-50],[36,-50]],1.5,3-sp.length,16)){sp.push(q);opGuard(q[0],q[1],2)}
 for(const [x,z] of sp.slice(0,3)){const g=man(true,0);g.userData.kind='hostage';g.userData.tint=0xe88a3a;g.position.set(x,0,z);g.rotation.y=rnd(0,6.3);g.userData.gun.visible=false;for(const q of g.userData.guns||[])q.visible=false;scene.add(g);FRIENDS.push(g);
  const h={g,st:'tied',hp:12,un:0,mk:opMark(0xffc21a,OPS.g,2.7)};g.userData.oh=h;OPS.hs.push(h)}
 OPS.ex=opBeam(0x39e07a,5.5);OPS.ex.position.set(OPSX.x,0,OPSX.z)}
function opRescueTick(dt){const hs=OPS.hs,pp=P.position,veh=opVeh(),tr=OPS.trail,l=tr[0],live=!OPS.done&&!OPS.fail;let msg='',k=0;
 if(!l||Math.hypot(l.x-pp.x,l.z-pp.z)>.7){tr.unshift({x:pp.x,z:pp.z});if(tr.length>40)tr.pop()}
 for(const h of hs){const g=h.g,p=g.position;
  h.mk.position.set(p.x,(h.st==='tied'?2.7+Math.sin(performance.now()/250)*.15:2.5),p.z);if(h.st==='ride')h.mk.visible=false;else if(h.st==='follow')h.mk.visible=true;
  if(h.st==='safe')continue;if(h.st==='dead'){anim(g,dt,false);continue}
  if(h.hp<=0){h.st='dead';g.visible=true;g.userData.dying=true;pickDeath(g);h.mk.visible=false;OPS.lost++;SND.hurt();toast(tl('💀 انقتل رهينة!','💀 A hostage was killed!'));continue}
  if(h.st==='tied'){h.mk.rotation.y+=dt*3;const d=Math.hypot(pp.x-p.x,pp.z-p.z);
   if(d<2.5&&!veh){h.un+=dt;msg='🔓 '+tl('عم تفك القيد… ','Untying… ')+Math.round(Math.min(1,h.un/1.2)*100)+'%';
    if(h.un>=1.2){h.st='follow';h.mk.material=OPSM(0x39e07a);h.mk.scale.setScalar(1.3);SND.pick();toast(tl('🔓 حرّرت رهينة! هلّق بيلحقك. رجّعه لنقطة الإنزال 🟢','🔓 Hostage freed! They follow you now. Bring them to the drop zone 🟢'),3500)}}
   else h.un=Math.max(0,h.un-dt);anim(g,dt,true);continue}
  if(veh&&veh.low&&h.st==='follow'&&Math.hypot(veh.p.x-p.x,veh.p.z-p.z)<7){h.st='ride';g.visible=false}
  if(h.st==='ride'){if(veh){p.set(veh.p.x,0,veh.p.z)}else{h.st='follow';g.visible=true;p.set(pp.x+rnd(-1.5,1.5),0,pp.z+rnd(-1.5,1.5));push(p,.4)}}
  if(h.st==='follow'){const tg=tr[Math.min(tr.length-1,3+k*3)]||pp,dx=tg.x-p.x,dz=tg.z-p.z,d=Math.hypot(dx,dz),far=Math.hypot(pp.x-p.x,pp.z-p.z);k++;
   if(far<45&&d>.6){const v=Math.min(6.6,d*2.4);p.x+=dx/d*v*dt;p.z+=dz/d*v*dt;push(p,.4);turn(g,Math.atan2(dx,dz),10,dt)}anim(g,dt,far>=45)}
  const q=h.st==='ride'?veh.p:p;
  if(live&&(h.st!=='ride'||veh.low)&&Math.hypot(q.x-OPSX.x,q.z-OPSX.z)<6.5){h.st='safe';g.visible=false;h.mk.visible=false;OPS.saved++;MS.resc=OPS.saved;SND.pick();toast(tl('🟢 رهينة بأمان! ','🟢 Hostage safe! ')+OPS.saved+'/3')}}
 if(!live)return;
 if(!hs.some(h=>h.st!=='safe'&&h.st!=='dead')){if(OPS.saved>=hs.length)opEnd(true,tl('🧑‍🤝‍🧑 كل الرهائن بأمان! المهمة نجحت ✅','🧑‍🤝‍🧑 All hostages are safe! Mission complete ✅'));else opEnd(false,tl('💀 ما قدرت تنقذ كل الرهائن. المهمة فشلت','💀 Not every hostage made it. Mission failed'))}
 const go=hs.some(h=>h.st==='follow'||h.st==='ride');
 txt('ops',OPS.done?'🧑‍🤝‍🧑 ✅':OPS.fail?'🧑‍🤝‍🧑 ✗':msg||('🧑‍🤝‍🧑 '+tl('رهائن بأمان ','Hostages safe ')+OPS.saved+'/3'+(OPS.lost?' · 💀'+OPS.lost:'')+(go?' · 🟢 '+tl('نقطة الإنزال ','drop zone ')+Math.round(Math.hypot(pp.x-OPSX.x,pp.z-OPSX.z))+tl('م','m'):' · 🟡 '+tl('حرّرهن','free them'))))}

/* ---- 📡 الدفاع عن محطة الاتصال: لما توصل بيبلّش الهجوم، وبتصمد لحد ما يخلص الوقت ---- */
function opDefend(){const [x,z]=opSpots([[-44,4],[44,4],[-40,36],[40,36],[-50,-22],[50,-22]],6,1,0)[0]||opNear(-40,30,5),g=new THREE.Group();g.position.set(x,0,z);OPS.g.add(g);
 bx(4.6,.22,4.6,M_conc,0,.11,0,g);bx(2.6,2.2,2.2,M_olive,0,1.32,0,g);bx(3,.2,2.6,0x3b4226,0,2.52,0,g);bx(1,.5,.06,0x15242e,0,1.6,1.11,g);bx(.7,1.5,.06,0x23261c,-.7,.97,1.11,g);
 cyl(.07,.11,9,M_steel,1.4,4.6,-.7,g,6);for(let i=0;i<4;i++)cyl(.02,.02,6,M_black,1.4+(i%2?.9:-.9)*.6,3.2,-.7+(i>1?.9:-.9)*.6,g,4).rotation.set(i>1?.15:-.15,0,i%2?-.15:.15);
 const dish=cyl(.85,.15,.28,0xd6d9dc,-.6,3.2,-.4,g,16);dish.rotation.x=-1;dish.rotation.z=.5;
 OPS.lt=sph(.16,new THREE.MeshBasicMaterial({color:0xff3030}),1.4,9.2,-.7,g);
 opCov({x,z,hx:1.4,hz:1.2});
 for(let i=0;i<8;i++){if(i===0)continue;const a=i/8*6.283,r=5.4,sx=Math.sin(a)*r,sz=Math.cos(a)*r,s=new THREE.Group();s.position.set(sx,0,sz);s.rotation.y=a+Math.PI/2;g.add(s);
  for(let row=0;row<3;row++)for(let j=0;j<4-(row%2);j++){const m=mesh(bagG,row%2?0xa8946a:0x998660,(j-(3-(row%2))/2)*.85,.2+row*.3,0,s);m.scale.set(1,.38,.7)}
  for(const o of [-.85,.85])opCov({x:x+sx+Math.cos(a)*o,z:z+sz-Math.sin(a)*o,r:.75,low:true})}
 OPS.st={x,z,g,hp:100,on:false,T:Math.round(60+40*OPS.d),sp:1.5,cap:Math.round(5+3*OPS.d),wt:0};opBeam(0x39e07a,6.5).position.set(x,0,z)}
function opDefTick(dt){const s=OPS.st,pp=P.position,d=Math.hypot(pp.x-s.x,pp.z-s.z);OPS.lt.visible=((performance.now()/300)|0)%2===0;
 if(!s.on){txt('ops','📡 '+tl('روح عالمحطة ودافع عنها ','Reach the radio station and defend it ')+s.T+tl('ث','s')+' · '+Math.round(d)+tl('م','m'));
  if(d<8){s.on=true;s.left=s.T;toast(tl('📡 العدو جاي عالمحطة! اصمد ','📡 Enemies are coming for the station! Hold for ')+s.T+tl(' ثانية',' s'),3800);play('alert',.8)}return}
 s.left-=dt;s.sp-=dt;s.wt-=dt;const wave=en.filter(e=>e.op&&e.hp>0);
 if(s.sp<=0&&wave.length<s.cap){s.sp=Math.max(3.2,6.5-3*OPS.d);const n=OPS.d>.5?3:2;for(let i=0;i<n;i++){const q=opEdge(s.x,s.z,36,54);if(q)opFoe(q[0],q[1],Math.random()<.45?'rush':'field')}}
 let n=0;for(const e of wave)if(Math.hypot(e.g.position.x-s.x,e.g.position.z-s.z)<7.5)n++;const away=d>20;s.hp-=(n*2.2+(away?3:0))*dt;
 if((n||away)&&s.wt<=0){s.wt=5;toast(away?tl('⚠️ ارجع عالمحطة! عم تنضرب','⚠️ Get back to the station! It is taking damage'):tl('⚠️ العدو وصل عالمحطة!','⚠️ Enemies reached the station!'),2200)}
 if(s.hp<=0){boomAt(s.x,1.5,s.z,true);s.g.scale.y=.4;s.g.traverse(o=>{if(o.isMesh)o.material=lam(0x262626)});opEnd(false,tl('💥 العدو دمّر المحطة. المهمة فشلت','💥 The enemy destroyed the station. Mission failed'));txt('ops','📡 ✗');return}
 if(s.left<=0){MS.defd=1;opEnd(true,tl('📡 صمدت! المحطة بأمان. المهمة نجحت ✅','📡 You held out! The station is safe. Mission complete ✅'));txt('ops','📡 ✅');return}
 txt('ops','📡 '+tl('اصمد ','Hold ')+Math.ceil(s.left)+tl('ث','s')+' · '+tl('المحطة ','station ')+'❤️'+Math.ceil(s.hp)+'%'+(away?' · ⚠️ '+tl('ارجع!','go back!'):''))}

/* ---- 💣 تخريب وهروب: بتزرع متفجرة بكل هدف، وبعد آخر وحدة عندك ثواني لتبعد ---- */
function opModel(k,g){if(k==='radar'){bx(2,1.2,2,M_olive,0,.6,0,g);cyl(.14,.14,1.8,M_steel,0,2.1,0,g,8);const d=cyl(1.4,.25,.35,0xcfd2d4,0,3.2,0,g,18);d.rotation.x=-.9;cyl(.03,.03,1.1,M_black,0,3.5,.45,g,4).rotation.x=-.9}
 else if(k==='fuel'){for(const x of [-.9,.9]){cyl(.8,.8,3.4,0xa7ae9c,x,.95,0,g,16).rotation.x=Math.PI/2;cyl(.81,.81,.25,0xb8352a,x,.95,0,g,16).rotation.x=Math.PI/2;bx(.2,.5,2.6,M_black,x,.25,0,g)}cyl(.08,.08,2,M_steel,0,1.6,0,g,6).rotation.z=Math.PI/2}
 else{bx(3,.35,1.6,M_olive,0,.45,0,g);for(const z of [-.4,.4]){cyl(.17,.17,2.6,0xd9dadb,0,.85,z,g,10).rotation.z=Math.PI/2;cyl(0,.17,.5,0xb8352a,1.55,.85,z,g,10).rotation.z=-Math.PI/2}bx(1,1,1,M_wood,-.9,.5,1.4,g);bx(1,1,1,M_wood,.4,.5,1.5,g)}}
function opSab(){OPS.tg=[];OPS.cd=-1;opSpots([[-52,-8],[52,-6],[-44,-48],[44,-48],[-58,24],[58,22],[-26,-58],[26,-58],[-30,44],[30,44]],3.4,3,22).forEach(([x,z],i)=>{
  const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=rnd(0,6.3);OPS.g.add(g);opModel(['radar','fuel','missile'][i%3],g);opCov({x,z,r:1.9});
  const mk=opBeam(0xff9a2a,3.4);mk.position.set(x,0,z);opGuard(x,z,2);OPS.tg.push({x,z,g,mk,pl:0,set:false})})}
function opSabTick(dt){const pp=P.position,veh=opVeh(),T=OPS.tg;let msg='';
 if(OPS.cd<0){for(const t of T){if(t.set)continue;if(Math.hypot(pp.x-t.x,pp.z-t.z)<3.4&&!veh){t.pl+=dt;msg='💣 '+tl('عم تزرع المتفجرة… ','Planting the charge… ')+Math.round(Math.min(1,t.pl/1.6)*100)+'%';
    if(t.pl>=1.6){t.set=true;SND.pick();tone(1200,1200,.06,.12,'square');const c=new THREE.Group();c.position.set(0,1.3,0);t.g.add(c);bx(.55,.32,.22,0x2b2b2b,0,0,0,c);bx(.56,.06,.23,0xc9a24a,0,.1,0,c);t.led=sph(.06,new THREE.MeshBasicMaterial({color:0xff2020}),.2,.18,.1,c);
     t.mk.children[0].material.color.setHex(0xff3030);const n=T.filter(q=>q.set).length;if(n<T.length)toast('💣 '+tl('متفجرة ','Charge ')+n+'/'+T.length+tl(' جاهزة',' set'))}}else t.pl=Math.max(0,t.pl-dt*.5)}
  const n=T.filter(t=>t.set).length;
  if(n>=T.length){OPS.cd=Math.round(35-8*OPS.d);play('alert',.9);toast(tl('🏃 كل المتفجرات جاهزة! اهرب وابعد 30م عن كل الأهداف','🏃 All charges set! Run, get 30 m from every target'),4200)}
  else{const nx=Math.min(...T.filter(t=>!t.set).map(t=>Math.hypot(pp.x-t.x,pp.z-t.z)));txt('ops',msg||('💣 '+tl('متفجرات ','Charges ')+n+'/'+T.length+' · '+tl('أقرب هدف ','nearest target ')+Math.round(nx)+tl('م','m')))}return}
 if(OPS.cd>0){const c0=Math.ceil(OPS.cd);OPS.cd-=dt;if(Math.ceil(OPS.cd)!==c0)tone(OPS.cd<10?1100:800,OPS.cd<10?1100:800,.07,OPS.cd<10?.14:.07,'square');
  for(const t of T)if(t.led)t.led.visible=((performance.now()/(OPS.cd<10?110:320))|0)%2===0;
  const near=Math.min(...T.map(t=>Math.hypot(pp.x-t.x,pp.z-t.z)));
  txt('ops','🏃 '+tl('اهرب! ','Run! ')+Math.ceil(Math.max(0,OPS.cd))+tl('ث','s')+' · '+(near<30?'⚠️ '+tl('بعدك ','only ')+Math.round(near)+tl('م (لازم 30)','m away (need 30)'):'✅ '+tl('بعيد كفاية','far enough')));
  if(OPS.cd<=0){OPS.cd=0;OPS.bt=0;OPS.bi=0}return}
 OPS.bt-=dt;if(OPS.bt<=0&&OPS.bi<T.length){const t=T[OPS.bi++];OPS.bt=.5;boomAt(t.x,1.5,t.z,true);blast3d(t.x+rnd(-1,1),2.5,t.z+rnd(-1,1),1.6);if(t.led)t.led.visible=false;t.mk.visible=false;
  t.g.scale.y=.35;t.g.traverse(o=>{if(o.isMesh)o.material=lam(0x222222)});const d=Math.hypot(pp.x-t.x,pp.z-t.z);if(d<30){hp-=MAXHP()*1.3*(1-d/30)*armM();SND.hurt();shakeT=.9}else shakeT=Math.max(shakeT,.35);
  for(const e of en)if(e.hp>0&&Math.hypot(e.g.position.x-t.x,e.g.position.z-t.z)<10)e.hp=0}
 if(OPS.bi>=T.length&&OPS.bt<=0&&hp>0){MS.sabo=T.length;opEnd(true,tl('💥 الأهداف التلاتة طاروا! المهمة نجحت ✅','💥 All three targets destroyed! Mission complete ✅'));txt('ops','💣 ✅')}}

/* ---- 🚚 مرافقة قافلة: الشاحنة بتمشي بس إذا كنت قريب منها، وعالطريق كمائن ---- */
function opPath(S,E){const C=2.5,o=-68,N=Math.round(136/C)+1,L=opLim(),id=(i,j)=>i*N+j,cx=i=>o+i*C,ok=new Uint8Array(N*N);
 for(let i=0;i<N;i++)for(let j=0;j<N;j++){const x=cx(i),z=cx(j);ok[id(i,j)]=x<=L+1&&z<=L+1&&free(x,z,2.2)?1:0}
 const gi=v=>clamp(Math.round((v-o)/C),0,N-1),si=gi(S[0]),sj=gi(S[1]),ei=gi(E[0]),ej=gi(E[1]);ok[id(si,sj)]=ok[id(ei,ej)]=1;
 const g=new Float32Array(N*N).fill(1e9),from=new Int32Array(N*N).fill(-1),done=new Uint8Array(N*N),open=[id(si,sj)];g[open[0]]=0;
 while(open.length){let bi=0,bf=1e9;for(let k=0;k<open.length;k++){const n=open[k],f=g[n]+Math.hypot((n/N|0)-ei,n%N-ej);if(f<bf){bf=f;bi=k}}
  const n=open[bi];open[bi]=open[open.length-1];open.pop();if(done[n])continue;done[n]=1;const i=n/N|0,j=n%N;if(i===ei&&j===ej)break;
  for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){if(!a&&!b)continue;const ii=i+a,jj=j+b;if(ii<0||jj<0||ii>=N||jj>=N)continue;const m=id(ii,jj);if(!ok[m]||done[m])continue;
   if(a&&b&&(!ok[id(i+a,j)]||!ok[id(i,j+b)]))continue;const ng=g[n]+(a&&b?1.414:1);if(ng<g[m]){g[m]=ng;from[m]=n;open.push(m)}}}
 let n=id(ei,ej);if(from[n]<0)return null;const pts=[];while(n>=0){pts.unshift([cx(n/N|0),cx(n%N)]);n=from[n]}pts[0]=S;pts[pts.length-1]=E;
 const los=(a,b)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]),k=Math.ceil(l);for(let s=1;s<k;s++)if(!free(a[0]+(b[0]-a[0])*s/k,a[1]+(b[1]-a[1])*s/k,2))return false;return true};
 const out=[pts[0]];let i=0;while(i<pts.length-1){let j=pts.length-1;while(j>i+1&&!los(pts[i],pts[j]))j--;out.push(pts[j]);i=j}return out}
function opConvoy(){const s=Math.random()<.5?1:-1,S=opNear(-62*s,46,2.8),E=opNear(60*s,-36,2.8),path=opPath(S,E)||[S,E];
 loadTruck();const m=TRUCK?TRUCK.clone():jeepModel(),h=Math.atan2(path[1][0]-S[0],path[1][1]-S[1]);m.position.set(S[0],0,S[1]);m.rotation.y=h;scene.add(m);
 OPS.tk={m,hp:100,path,wi:1,v:0,h,truck:!!TRUCK,cv:opCov({x:S[0],z:S[1],r:1.8}),wt:0};OPS.tm=opMark(0x39e07a,OPS.g,0);
 opBeam(0x39e07a,5).position.set(E[0],0,E[1]);
 let tot=0;for(let i=1;i<path.length;i++)tot+=Math.hypot(path[i][0]-path[i-1][0],path[i][1]-path[i-1][1]);
 OPS.amb=[.3,.55,.8].map(f=>{let need=f*tot;for(let i=1;i<path.length;i++){const a=path[i-1],b=path[i],l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(need<=l){const t=need/l;return{x:a[0]+(b[0]-a[0])*t,z:a[1]+(b[1]-a[1])*t,on:false}}need-=l}return{x:E[0],z:E[1],on:false}})}
function opConvTick(dt){const t=OPS.tk,pp=P.position;
 if(!t.truck&&TRUCK){const n=TRUCK.clone();n.position.copy(t.m.position);n.rotation.y=t.m.rotation.y;scene.remove(t.m);scene.add(n);t.m=n;t.truck=true}
 const p=t.m.position;OPS.tm.position.set(p.x,5.4+Math.sin(performance.now()/250)*.2,p.z);if(OPS.done||OPS.fail){OPS.tm.visible=false;return}
 const d=Math.hypot(pp.x-p.x,pp.z-p.z),wp=t.path[t.wi];t.wt-=dt;
 for(const a of OPS.amb)if(!a.on&&Math.hypot(p.x-a.x,p.z-a.z)<34){a.on=true;const n=2+Math.round(2*OPS.d);for(let i=0;i<n;i++){const q=opEdge(a.x,a.z,12,20);if(q)opFoe(q[0],q[1],i%3===2?'rush':'field')}play('alert',.8);toast(tl('⚠️ كمين! احمِ الشاحنة','⚠️ Ambush! Protect the truck'),2600)}
 const go=d<24;t.v+=((go?5.2:0)-t.v)*Math.min(1,dt*(go?1.2:3));
 if(wp){const dx=wp[0]-p.x,dz=wp[1]-p.z,l=Math.hypot(dx,dz);if(l<1.6)t.wi++;else{const a=Math.atan2(dx,dz),da=Math.atan2(Math.sin(a-t.h),Math.cos(a-t.h));t.h+=da*Math.min(1,dt*2.5);const st=t.v*dt*Math.max(.2,Math.cos(da));p.x+=Math.sin(t.h)*st;p.z+=Math.cos(t.h)*st}}
 t.m.rotation.y=t.h;t.cv.x=p.x;t.cv.z=p.z;
 for(let i=mines.length-1;i>=0;i--){const q=mines[i];if(Math.hypot(q.x-p.x,q.z-p.z)<1.9){boomAt(q.x,.3,q.z,false);scene.remove(q.g);mines.splice(i,1);t.hp-=30;toast(tl('💥 الشاحنة داست عَلغم!','💥 The truck hit a mine!'),2200)}}
 let n=0;for(const e of en)if(e.hp>0&&e.spot&&!e.wc&&Math.hypot(e.g.position.x-p.x,e.g.position.z-p.z)<16)n++;t.hp-=n*1.1*dt;
 if(n&&t.wt<=0){t.wt=6;toast(tl('⚠️ الشاحنة عم تنضرب!','⚠️ The truck is under fire!'),2000)}
 if(t.hp<=0){boomAt(p.x,1.5,p.z,true);t.m.traverse(o=>{if(o.isMesh)o.material=lam(0x1d1d1d)});opEnd(false,tl('💥 الشاحنة انفجرت. المهمة فشلت','💥 The truck was destroyed. Mission failed'));txt('ops','🚚 ✗');return}
 if(!t.path[t.wi]){MS.conv=1;opEnd(true,tl('🚚 الشاحنة وصلت بأمان! المهمة نجحت ✅','🚚 The truck made it safely! Mission complete ✅'));txt('ops','🚚 ✅');return}
 let rem=Math.hypot(wp[0]-p.x,wp[1]-p.z);for(let i=t.wi+1;i<t.path.length;i++)rem+=Math.hypot(t.path[i][0]-t.path[i-1][0],t.path[i][1]-t.path[i-1][1]);
 txt('ops','🚚 '+tl('الشاحنة ','Truck ')+'❤️'+Math.ceil(t.hp)+'% · '+Math.round(rem)+tl('م للوصول','m to go')+(go?'':' · ⏸️ '+tl('ناطرتك، قرّب منها','waiting, get closer')))}
/* ---- 🥷 تسلّل: 3 ملفات سرّية بأطراف الخريطة، كل واحد عليه حراس. إذا حدا من حراسه شافك (أو سمع طخ قريب) بيحرقوا الملف. بدك ملفين عالأقل ----
   الطرق: اقترب من ورا وسقّطهن بصمت 🔪، أو قنّاصة من بعيد، أو بالطيارة الشراعية، أو ما تقرّب من الحراس أبداً */
function opStl(){OPS.fs=[];opSpots([[-52,-8],[52,-6],[-44,-48],[44,-48],[-58,24],[58,22],[-26,-58],[26,-58],[-30,44],[30,44]],2.6,3,24).forEach(([x,z])=>{
  const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=rnd(0,6.3);OPS.g.add(g);
  bx(1.5,.08,.85,M_wood,0,.82,0,g);for(const a of [-.65,.65])for(const b of [-.33,.33])bx(.08,.82,.08,M_wood,a,.41,b,g);
  const f=new THREE.Group();f.position.set(0,.88,0);g.add(f);bx(.42,.05,.32,0xc9a24a,0,0,0,f);bx(.2,.02,.12,0xb8352a,.05,.035,0,f);bx(.36,.6,.36,0x3c4048,-.45,.3,0,g).position.y=1.16;
  opCov({x,z,r:.9,low:true});const mk=opBeam(0x9a6bff,2.6);mk.position.set(x,0,z);
  const n0=en.length;opGuard(x,z,2+Math.round(OPS.d));const gs=en.slice(n0);for(const e of gs){e.spot=0;e.op=1}
  OPS.fs.push({x,z,g,f,mk,gs,t:0,st:'open'})});
 toast(tl('🥷 مهمة تسلّل: خود الملفات السرّية بلا ما يشوفك حراسها. سقّطهن من ورا بصمت أو من بعيد بالقنّاصة','🥷 Stealth op: grab the secret files without their guards seeing you. Take them down quietly from behind or snipe from afar'),5500)}
function opStlTick(dt){const pp=P.position,veh=opVeh();let msg='';
 for(const f of OPS.fs){if(f.st!=='open')continue;
  if(f.gs.some(e=>e.hp>0&&e.spot)){f.st='burn';f.f.visible=false;f.mk.visible=false;for(let i=0;i<3;i++)setTimeout(()=>spark(f.x,1.1,f.z,0xff7a1a,10,2.2,.6),i*250);play('alert',.7);
   toast(tl('🔥 الحراس كشفوك وحرقوا الملف!','🔥 The guards spotted you and burned the file!'),3200);continue}
  if(Math.hypot(pp.x-f.x,pp.z-f.z)<2.4&&!veh){f.t+=dt;msg='🥷 '+tl('عم تاخد الملف… ','Taking the file… ')+Math.round(Math.min(1,f.t/1.4)*100)+'%';
   if(f.t>=1.4){f.st='got';f.f.visible=false;f.mk.visible=false;SND.pick();MS.stl=OPS.fs.filter(q=>q.st==='got').length;toast('🥷 '+tl('أخدت ملف ','File taken ')+MS.stl+'/'+OPS.fs.length,2200)}}
  else f.t=Math.max(0,f.t-dt*.5)}
 const got=OPS.fs.filter(f=>f.st==='got').length,open=OPS.fs.filter(f=>f.st==='open'),lost=OPS.fs.length-got-open.length;
 if(got>=2||got+open.length<2){const ok=got>=2;opEnd(ok,ok?tl('🥷 سرقت الملفات بلا ما يحسّوا! المهمة نجحت ✅','🥷 You stole the files unseen! Mission complete ✅'):tl('🔥 انحرقوا كتير ملفات. المهمة فشلت','🔥 Too many files were burned. Mission failed'));txt('ops',ok?'🥷 ✅':'🥷 ✗');return}
 const nx=Math.min(...open.map(f=>Math.hypot(pp.x-f.x,pp.z-f.z)));
 txt('ops',msg||('🥷 '+tl('ملفات ','Files ')+got+'/'+OPS.fs.length+(lost?' · 🔥'+lost:'')+' · '+tl('أقرب ملف ','nearest ')+Math.round(nx)+tl('م','m')+' · 👁️ '+tl('ما يشوفك حراسه','stay unseen')))}

/* ---- 🎖️ قائد هربان: قائد العدو مع حراسه. أول ما يحسّ فيك بيركض لسيارة الهروب، وإذا وصلها بيهرب. اقتله قبل ----*/
function opHvt(){const [x,z]=opSpots([[-50,-30],[50,-30],[-54,6],[54,6],[-40,-52],[40,-52]],1.5,1,0)[0]||opNear(-48,-20,1.5);
 let ux=x-OPSX.x,uz=z-OPSX.z;const l=Math.hypot(ux,uz)||1;ux/=l;uz/=l;
 /* سيارة الهروب: 32م عالأقل منو، بعيدة عن نقطة الإنزال، وفي طريق إلها (عالأطراف في شجر وصخر بيسدّ الطريق) */
 let E=null,path=null;for(let i=0;i<18&&!E;i++){const a=Math.atan2(ux,uz)+(i%2?1:-1)*Math.ceil(i/2)*.35,r=i<10?44:38,q=opNear(clamp(x+Math.sin(a)*r,-56,56),clamp(z+Math.cos(a)*r,-56,opLim()-6),3);
  const dq=Math.hypot(q[0]-x,q[1]-z);if(dq>32&&dq<52&&Math.hypot(q[0]-OPSX.x,q[1]-OPSX.z)>30){const pa=opPath([x,z],q);if(pa){let L=0;for(let k=1;k<pa.length;k++)L+=Math.hypot(pa[k][0]-pa[k-1][0],pa[k][1]-pa[k-1][1]);if(L<70){E=q;path=pa}}}}
 E=E||opNear(-x*.2,-52,3);
 spawnEnemy('field');const e=en[en.length-1];e.g.position.set(x,0,z);e.spot=0;e.op=1;e.hp*=3;e.hm=e.hp;e.hvt=1;
 const cap=new THREE.Group();bx(.36,.1,.36,0x7a1f1f,0,0,0,cap);bx(.1,.06,.04,0xffc21a,0,.04,.18,cap);cap.position.y=1.86;e.g.add(cap);
 const n0=en.length;opGuard(x,z,3);for(const q of en.slice(n0)){q.spot=0;q.op=1}
 const car=jeepModel();car.position.set(E[0],0,E[1]);car.rotation.y=Math.atan2(x-E[0],z-E[1]);OPS.g.add(car);
 OPS.hv={e,E,car,run:false,path0:path,path:null,wi:1,mk:opMark(0xff3030,OPS.g,0),t:0};const b=opBeam(0xff3030,4);b.position.set(E[0],0,E[1]);OPS.hv.b=b}
function opHvtRun(e,dt){const h=OPS.hv,p=e.g.position,w=h.path[h.wi];if(!w){opHvtGone();return}
 const dx=w[0]-p.x,dz=w[1]-p.z,l=Math.hypot(dx,dz);if(l<1.4){h.wi++;return}
 /* إذا علق بشي (أكياس رمل، برج…) بيلفّ عالجنب شوي */
 h.sk=(h.sk||0)+dt;if(h.sk>.8){const m=Math.hypot(p.x-(h.lx||0),p.z-(h.lz||0));if(m<.8)h.side=.9;h.lx=p.x;h.lz=p.z;h.sk=0}
 let mx=dx/l,mz=dz/l;if(h.side>0){h.side-=dt;const s=h.sd||(h.sd=Math.random()<.5?1:-1);mx=mx*.3-dz/l*s;mz=mz*.3+dx/l*s;const n=Math.hypot(mx,mz);mx/=n;mz/=n}
 const v=5.3;p.x+=mx*v*dt;p.z+=mz*v*dt;push(p,.4);turn(e.g,Math.atan2(mx,mz),10,dt);anim(e.g,dt,false)}
function opHvtGone(){const h=OPS.hv,e=h.e,i=en.indexOf(e);if(i>=0){scene.remove(e.g);en.splice(i,1)}
 h.gone=1;h.mk.visible=false;h.car.userData.go=1;tone(300,200,.3,.12,'sawtooth');opEnd(false,tl('🎖️ القائد ركب السيارة وهرب! المهمة فشلت','🎖️ The commander reached the car and escaped! Mission failed'));txt('ops','🎖️ ✗')}
function opHvtTick(dt){const h=OPS.hv,e=h.e,pp=P.position;h.t+=dt;
 if(h.car.userData.go){const c=h.car;c.position.x+=Math.sin(c.rotation.y)*14*dt;c.position.z+=Math.cos(c.rotation.y)*14*dt;if(Math.abs(c.position.x)>90||Math.abs(c.position.z)>90)c.visible=false}
 if(OPS.done||OPS.fail)return;
 if(e.hp<=0||en.indexOf(e)<0){h.mk.visible=false;MS.hvt=1;cash+=500;gold+=6;opEnd(true,tl('🎖️ وقّعت القائد! +500 💵 +6 🪙 · المهمة نجحت ✅','🎖️ Commander down! +500 💵 +6 🪙 · Mission complete ✅'));txt('ops','🎖️ ✅');return}
 const p=e.g.position,d=Math.hypot(pp.x-p.x,pp.z-p.z);h.mk.position.set(p.x,2.9+Math.sin(h.t*5)*.2,p.z);h.mk.rotation.y+=dt*3;
 if(!h.run&&(e.spot||d<22||e.hp<e.hm)){h.run=true;h.path=opPath([p.x,p.z],h.E)||h.path0||[[p.x,p.z],h.E];h.wi=1;e.spot=1;for(const q of en)if(q.op&&q!==e&&dd(q.g.position,p)<14)q.spot=1;
  play('alert',.9);tone(700,900,.2,.12,'square');toast(tl('🎖️ القائد عم يهرب لسيارته! الحقو واقتلو قبل ما يوصل','🎖️ The commander is running for his car! Catch him before he gets there'),4000)}
 const left=h.run?Math.hypot(h.E[0]-p.x,h.E[1]-p.z):0;
 txt('ops','🎖️ '+(h.run?tl('القائد هربان! بعدو ','Commander fleeing! ')+Math.round(left)+tl('م عن سيارتو',' m from his car')+' · '+tl('إنت ','you ')+Math.round(d)+tl('م','m'):tl('اقتل القائد 🎖️ · ','Kill the commander 🎖️ · ')+Math.round(d)+tl('م · إذا حسّ فيك بيهرب',' m · he runs if he notices you')))}
function boomAt(x,y,z,big){SND.boom();if(state!=='menu'&&Math.hypot(x-P.position.x,z-P.position.z)<(big?22:12))buzz(big?[60,40,90]:50);shakeT=Math.max(shakeT||0,big?.5:.3);blast3d(x,y,z,big?1.25:.85)}
let shakeT=0;
/* ===== زعيم القيادة (المراحل 30، 40 … 90): شريط صحة، دخلة، قنابل بتبيّن دايرتها عالأرض قبل ما تنفجر، تعزيزات، وغضب لما تنزل صحته ===== */
let BGR=[],BOSSI=0;const BRM=new THREE.MeshBasicMaterial({color:0xff2a1a,transparent:true,opacity:.5,depthWrite:false,side:THREE.DoubleSide});
function bossMake(e){e.cb=1;e.hp=Math.round(e.hp*1.4);e.g.scale.setScalar(1.6);e.bt=4;e.ph=0;e.rage=0;
 const r=new THREE.Mesh(new THREE.RingGeometry(.55,.75,28),BRM.clone());r.rotation.x=-Math.PI/2;r.position.y=.06;r.material.opacity=.7;e.g.add(r);e.aura=r}
function bossName(e){return e.cb?lvl().f:lvl().queen?tl('ملكة الفضائيين','The Alien Queen'):tl('الزعيم المدرّع','The armored boss')}
function bossClear(){for(const b of BGR){scene.remove(b.m);scene.remove(b.r)}BGR=[];BOSSI=0;sty('bossb','display','none');sty('bossin','display','none')}
function bossIntro(e){BOSSI=1;const el=$('bossin');el.querySelector('small').textContent=tl('☠️ زعيم القيادة','☠️ CHAPTER BOSS');el.querySelector('b').textContent=bossName(e);
 el.querySelector('em').textContent=bsEm(e)||tl('انتبه للدواير الحمرا عالأرض: قنابل جايتك','Watch the red circles on the ground: grenades incoming');
 el.style.display='none';void el.offsetWidth;el.style.display='flex';setTimeout(()=>{if(BOSSI)el.style.display='none'},3500);
 tone(70,45,1.4,.55,'sawtooth');tone(105,70,1.4,.3,'square',.05);noise(1,.25,300,'lowpass');buzz([80,60,120])}
function bossThrow(e,n){const p=P.position,o=e.g.position;
 for(let i=0;i<n;i++){const a=Math.random()*6.283,r=i?rnd(1.5,3.6):rnd(0,1),x=p.x+Math.sin(a)*r,z=p.z+Math.cos(a)*r;
  const m=sph(.22,lam(0x3a4a2a),o.x,2.4,o.z);scene.add(m);const ring=new THREE.Mesh(geo('bring',()=>new THREE.RingGeometry(2.6,3,32)),BRM.clone());ring.rotation.x=-Math.PI/2;ring.position.set(x,.07,z);scene.add(ring);
  BGR.push({m,r:ring,x0:o.x,z0:o.z,x,z,t:-i*.18,T:1.35})}
 tone(300,120,.25,.25,'triangle')}
function bossTick(dt){const b=en.find(e=>e.boss&&e.hp>0),bar=$('bossb');
 for(let i=BGR.length-1;i>=0;i--){const g=BGR[i];g.t+=dt;const k=Math.max(0,Math.min(1,g.t/g.T));g.m.position.set(g.x0+(g.x-g.x0)*k,2.4*(1-k)+Math.sin(k*Math.PI)*5+.2*k,g.z0+(g.z-g.z0)*k);
  g.r.material.opacity=.25+.45*Math.abs(Math.sin(g.t*9));g.r.scale.setScalar(1.15-.15*k);
  if(g.t>=g.T){scene.remove(g.m);scene.remove(g.r);BGR.splice(i,1);boomAt(g.x,.4,g.z);spark(g.x,.4,g.z,0x6a5a40,10,4,.6,1.4);
   const d=Math.hypot(P.position.x-g.x,P.position.z-g.z);if(state==='play'&&d<3&&P.position.y<2.5&&!(INV>0)){const v=Math.round(28*(1-d/4.5)*armM()*(tankOn()?.3:CAR&&CAR.on?.5:1));hp-=v;SND.hurt();hurtDir(g.x-P.position.x,g.z-P.position.z);toast('💥 '+tl('قنبلة الزعيم! −','Boss grenade! −')+v)}}}
 const show=b&&state==='play'&&(b.cb||b.hp<b.hp0||Math.hypot(b.g.position.x-P.position.x,b.g.position.z-P.position.z)<45);
 bar.style.display=show?'block':'none';if(!b){if(BOSSI===1&&state==='play'&&lvl().cboss&&MS.boss){BOSSI=2;const g=20+Math.round(mission/2);gold+=g;toast('🏆 '+tl('هزمت زعيم القيادة! +','Chapter boss defeated! +')+g+' 🪙');buzz([60,40,60,40,150]);hud();save()}return}
 if(show){txt2(bar.querySelector('.bn'),'☠️ '+bossName(b));bar.querySelector('i>i').style.width=Math.max(0,b.hp/b.hp0*100)+'%';bar.classList.toggle('rage',!!b.rage)}
 if(!b.cb||state!=='play')return;if(!BOSSI&&jumped&&P.position.y<1)bossIntro(b);
 b.aura.material.opacity=.45+.3*Math.sin(performance.now()/180);const f=b.hp/b.hp0;
 if(b.ph<1&&f<=.66||b.ph<2&&f<=.33){b.ph++;for(let i=0;i<3;i++){spawnEnemy('rush');const e=en[en.length-1];e.g.position.set(b.g.position.x+rnd(-4,4),0,b.g.position.z+rnd(2,5))}
  toast('📢 '+tl('الزعيم طلب تعزيزات!','The boss called reinforcements!'));tone(500,500,.18,.2,'square');tone(500,500,.18,.2,'square',.3)}
 if(!b.rage&&f<=.33){b.rage=1;b.aura.material.color.set(0xff0000);toast('😡 '+tl('الزعيم عصّب: صار يطخ ويقصف أسرع','The boss is enraged: faster fire and grenades'));tone(60,40,1,.5,'sawtooth')}
 if(b.rage)b.cd-=dt*.6;
 const d=Math.hypot(b.g.position.x-P.position.x,b.g.position.z-P.position.z);if(d<40&&P.position.y<4){b.bt-=dt;if(b.bt<=0){b.bt=b.rage?rnd(4.2,5.2):rnd(6.5,8.5);bossThrow(b,b.rage?5:3)}}}
/* ===== القتال القريب: زر بيطلع لما يكون في عدو قريب. من ورا ظهره (أو إذا ما انتبهلك) بتسقطه بصمت.
   القبضة: الضربة التالتة رمية. العصاية بتدوّخ. السيف: التالتة دايرية، وبالكبسة المطوّلة بتصدّ الرصاص من قدّامك ===== */
const MCB={t:9,k:0,sw:0,tg:null,done:1,td:0,blk:0,hand:0,idle:0,spin:0};let BLKE=1,MHINT=0,MTHR=0;
const vehNow=()=>!!(CAR&&CAR.on)||gliderOn()||horseOn()||tankOn()||heliOn()||jetOn()||(typeof boatOn==='function'&&boatOn());
function meleeTarget(){const w=MW[MEL.eq],p=P.position;let best=null,bd=w.r+.3;
 for(const e of en){if(e.hp<=0||e.wc||e.fly)continue;const q=e.g.position;if(Math.abs(q.y-p.y)>1.3)continue;const d=Math.hypot(q.x-p.x,q.z-p.z);if(d<bd){bd=d;best=e}}return best}
function behind(e){const q=e.g.position,d=Math.hypot(P.position.x-q.x,P.position.z-q.z)||1,ry=e.g.rotation.y;return(Math.sin(ry)*(P.position.x-q.x)+Math.cos(ry)*(P.position.z-q.z))/d<-.25}
const canTD=e=>!e.boss&&!e.queen&&(behind(e)||!e.spot);
function meleeHand(on){const u=P.userData;if(on===MCB.hand)return;MCB.hand=on;if(on){u.gun.visible=false;u.hold.forEach((q,k)=>q.visible=k===0);u.w=-1;for(const n of ['stick','sword'])if(held[n])held[n].visible=MEL.eq===n}
 else{for(const n of ['stick','sword'])if(held[n])held[n].visible=false;u.arms.rotation.x=0;u.gun.visible=true;arm(P,W[wi].slot)}}
function meleeOK(){return state==='play'&&!vehNow()&&!P.userData.climb&&!P.userData.swim&&!CHOP&&P.position.y<2.5}
function meleePress(){if(!meleeOK())return;const tg=meleeTarget();if(tg){meleeHit(tg);return}if(MEL.eq==='sword'){MCB.blk=1;meleeHand(true)}}
function meleeRelease(){if(MCB.blk){MCB.blk=0;MCB.idle=0}}
function meleeHit(tg){const w=MW[MEL.eq];if(MCB.sw>0||MCB.t<w.cd)return;MCB.k=MCB.t>.95?1:MCB.k%3+1;MCB.t=0;MCB.tg=tg;MCB.done=0;MCB.td=canTD(tg)?1:0;MCB.spin=MEL.eq==='sword'&&MCB.k===3&&!MCB.td;
 MCB.sw=MCB.spin?.36:MCB.td?.42:.3;const q=tg.g.position,p=P.position;P.rotation.y=Math.atan2(q.x-p.x,q.z-p.z);meleeHand(true);
 const d=Math.hypot(q.x-p.x,q.z-p.z),k=Math.min(.35,Math.max(0,d-1.1)),nx=p.x+Math.sin(P.rotation.y)*k,nz=p.z+Math.cos(P.rotation.y)*k;if(free(nx,nz,.4)){p.x=nx;p.z=nz}
 noise(.13,.22,MEL.eq==='fist'?1200:2200,'bandpass');if(MCB.td){tg.stun=Math.max(tg.stun||0,.6)}}
function meleeImpact(){const w=MW[MEL.eq],dmg=w.d*(1+ML()*.08)*dmgM(),p=P.position,list=[];
 if(MCB.spin){for(const e of en)if(e.hp>0&&!e.wc&&!e.fly&&Math.abs(e.g.position.y-p.y)<1.3&&Math.hypot(e.g.position.x-p.x,e.g.position.z-p.z)<3.3)list.push(e)}
 else if(MCB.tg&&MCB.tg.hp>0&&Math.hypot(MCB.tg.g.position.x-p.x,MCB.tg.g.position.z-p.z)<w.r+.7)list.push(MCB.tg);
 if(!list.length){tone(260,180,.06,.08,'triangle');return}
 for(const e of list){const q=e.g.position,dx=q.x-p.x,dz=q.z-p.z,d=Math.hypot(dx,dz)||1;
  if(MCB.td&&e===MCB.tg){e.hp=0;MS.td=(MS.td||0)+1;dayAdd('td',1);tone(180,60,.18,.35,'sine');noise(.1,.3,500,'lowpass');spark(q.x,1.2,q.z,0x8a1c14,8,2,.4);
   if(!MS.tdT){MS.tdT=1;toast(tl('🤫 إسقاط صامت! الباقيين ما انتبهوا','🤫 Silent takedown! The others did not notice'))}}
  else{const k3=MCB.k===3,m=k3?2:1;e.hp-=dmg*m;e.fl=.08;foeFlash(e,true);e.spot=1;SND.flesh(1);SND.hitm();spark(q.x,1.3,q.z,MEL.eq==='sword'?0xd8e4ee:0x8a1c14,6,2.5,.35);
   if(e.hp>0)dmgNum(q.x,2.1,q.z,Math.round(dmg*m*10),k3?'c':'');shakeT=Math.max(shakeT||0,k3?.25:.12);
   const heavy=e.boss||e.queen;
   if(!heavy&&MEL.eq==='fist'&&k3&&e.hp>0){let L=3.4,x1,z1;do{x1=q.x+dx/d*L;z1=q.z+dz/d*L;L-=.5}while(L>.8&&!free(x1,z1,.5));e.fly={t:0,T:.55,x0:q.x,z0:q.z,x1,z1};e.stun=1.7;
    if(!MTHR){MTHR=1;toast(tl('🤼 رمية!','🤼 Throw!'))}}
   else if(!heavy){const L=k3?1.4:.45,x1=q.x+dx/d*L,z1=q.z+dz/d*L;if(free(x1,z1,.5)){q.x=x1;q.z=z1}e.stun=Math.max(e.stun||0,MEL.eq==='stick'?(k3?1.6:.7):k3?.8:.3)}}
  if(e.hp<=0){MS.k.m=(MS.k.m||0)+1;e.lw=null;SND.kill()}}
 buzz(MCB.k===3?35:20)}
function meleeBlock(b,p){if(b.team||!MCB.blk||MEL.eq!=='sword'||BLKE<.2||dd(p,P.position)>.95)return false;
 if(b.vx*Math.sin(P.rotation.y)+b.vz*Math.cos(P.rotation.y)>=0)return false;BLKE-=.2;tone(2600,1500,.07,.2,'triangle');spark(p.x,1.3,p.z,0xfff2a0,6,3,.25);MS.blk=(MS.blk||0)+1;
 if(BLKE<.2)toast(tl('😮‍💨 تعبت من الصد، استنّى شوي','😮‍💨 Too tired to block, wait a moment'));return true}
/* ===== القنبلة اليدوية: 3 بكل مرحلة (من المرحلة 2). بتنرمى عأقرب عدو قدّامك (أو 13 متر لقدّام)، بتطير بقوس، وبتنفجر بعد نص ثانية من ما توقع ===== */
const GRN={n:3,max:3,cd:0,list:[]},GRN_LV=2,GR_R=4.4;
function grenOK(){return state==='play'&&mission>=GRN_LV&&!vehNow()&&!P.userData.climb&&!P.userData.swim&&!CHOP&&!SCOPE}
function grenTarget(){const p=P.position;let best=null,bd=24;for(const e of en){if(e.hp<=0||e.wc)continue;const q=e.g.position,d=Math.hypot(q.x-p.x,q.z-p.z);if(d<bd&&d>2.5&&sight(p,q)){bd=d;best=e}}
 if(best)return{x:best.g.position.x,z:best.g.position.z};const ry=P.rotation.y;let d=13;while(d>3&&!free(p.x+Math.sin(ry)*d,p.z+Math.cos(ry)*d,.3))d-=1;return{x:p.x+Math.sin(ry)*d,z:p.z+Math.cos(ry)*d}}
function grenThrow(tt){if(!grenOK()||GRN.n<=0||GRN.cd>0)return;const t=tt||grenTarget(),p=P.position,dx=t.x-p.x,dz=t.z-p.z,d=Math.hypot(dx,dz);
 P.rotation.y=Math.atan2(dx,dz);GRN.n--;GRN.cd=1;play('pin',.55);setTimeout(()=>play('p_throw',.65,rnd(.95,1.08)),130);setTimeout(()=>{const q=en.find(q=>q.hp>0&&dd(q.g.position,t)<8);if(q)shout('run',q.g.position)},550);const g=new THREE.Group();const b=new THREE.Mesh(new THREE.SphereGeometry(.15,10,8),new THREE.MeshPhongMaterial({color:0x4f6a30,shininess:20}));b.scale.y=1.2;g.add(b);
 const c=new THREE.Mesh(new THREE.CylinderGeometry(.06,.06,.08,8),new THREE.MeshPhongMaterial({color:0x9aa3ab}));c.position.y=.2;g.add(c);const L=new THREE.Mesh(new THREE.SphereGeometry(.035,6,4),new THREE.MeshBasicMaterial({color:0xff3322}));L.position.y=.26;g.add(L);
 const y0=p.y+1.7;g.position.set(p.x+Math.sin(P.rotation.y)*.4,y0,p.z+Math.cos(P.rotation.y)*.4);scene.add(g);
 const ring=new THREE.Mesh(new THREE.RingGeometry(GR_R-.25,GR_R,40),new THREE.MeshBasicMaterial({color:0xffb020,transparent:true,opacity:.5,depthWrite:false,side:THREE.DoubleSide}));ring.rotation.x=-Math.PI/2;ring.position.set(t.x,.06,t.z);scene.add(ring);
 GRN.list.push({g,L,ring,x0:g.position.x,z0:g.position.z,y0,x1:t.x,z1:t.z,T:.55+d*.035,h:2+d*.14,t:0,fuse:-1});noise(.12,.25,900,'bandpass');tone(900,500,.08,.06,'triangle')}
function grenBoom(o){const x=o.x1,z=o.z1;boomAt(x,.5,z,true);spark(x,.4,z,0x6a5a48,14,4,.6,1.6);if(!o.foe)MS.gr=(MS.gr||0)+1;
 for(const e of en){if(e.hp<=0||e.wc)continue;const q=e.g.position,d=Math.hypot(q.x-x,q.z-z);if(d>GR_R)continue;const f=1-d/GR_R*.6,dm=9*f*dmgM()*(e.boss?.6:1);e.hp-=dm;e.spot=1;e.fl=.1;foeFlash(e,true);e.lw=null;e.ld=dd(P.position,q);dmgNum(q.x,2.1,q.z,Math.round(dm*10),'c');if(e.hp<=0&&!o.foe)MS.k.g=(MS.k.g||0)+1}
 nxBlast(x,z,GR_R,9*dmgM());for(const c of camps)if(!c.down&&Math.hypot(c.x-x,c.z-z)<GR_R*.8)c.hp-=c.hp;
 if(base&&base.hp>0&&Math.abs(x-base.position.x)<6&&Math.abs(z-base.position.z)<6)base.hp-=Math.max(4,base.hp*.25);
 for(let mi=mines.length-1;mi>=0;mi--){const m=mines[mi];if(Math.hypot(m.x-x,m.z-z)<GR_R){boomAt(m.x,.3,m.z,false);scene.remove(m.g);mines.splice(mi,1)}}
 const pd=Math.hypot(P.position.x-x,P.position.z-z);if(pd<GR_R*.8&&INV<=0&&!tankOn()){{const v=(o.foe?40*EDM():26)*(1-pd/(GR_R*.8))*armM();if(o.foe)pHit(v);else hp-=v}SND.hurt();if(o.foe)hurtDir(P.position.x-x,P.position.z-z)}}
function grenTick(dt){GRN.cd=Math.max(0,GRN.cd-dt);if(GAIM){if(grenOK())gaimDraw();else gaimEnd(false)}for(let i=GRN.list.length-1;i>=0;i--){const o=GRN.list[i];
  if(o.fuse<0){o.t+=dt;const k=Math.min(1,o.t/o.T);o.g.position.set(o.x0+(o.x1-o.x0)*k,o.y0*(1-k)+.15*k+Math.sin(k*Math.PI)*o.h,o.z0+(o.z1-o.z0)*k);o.g.rotation.x+=dt*12;o.g.rotation.z+=dt*7;if(k>=1){o.fuse=o.foe?1:.55;o.g.rotation.set(0,0,Math.PI/2);noise(.06,.12,2600,'bandpass')}}
  else{o.fuse-=dt;o.L.visible=Math.floor(o.fuse*14)%2===0;o.ring.material.opacity=.35+.3*Math.sin(o.fuse*30);if(o.fuse<=0){grenBoom(o);scene.remove(o.g);scene.remove(o.ring);GRN.list.splice(i,1)}}}
 const b=$('grenB'),on=grenOK();b.style.display=on?'flex':'none';if(on){if(!GRN.hint&&!localStorage.getItem('mk_ghint')&&MS.t>13){GRN.hint=1;localStorage.setItem('mk_ghint','1');toast(tl('💣 جديد: قنابل يدوية! اكبس الزر واسحب لتختار مكان الرمي، أو كبسة سريعة عأقرب عدو. معك 3 بكل مرحلة','💣 New: hand grenades! Press and drag the button to pick the spot, or tap to hit the nearest enemy. 3 per level'),6500)}txt('grenN',GRN.n);b.classList.toggle('none',GRN.n<=0);b.classList.toggle('cd',GRN.n>0&&GRN.cd>0);
  const now=performance.now();if(!(now<b._pt)){b._pt=now+700;const w=$('swap').getBoundingClientRect();if(w.width){b.style.right=Math.round(innerWidth-w.left+12)+'px';b.style.bottom=Math.round(innerHeight-w.bottom+(w.height-b.offsetHeight)/2)+'px'}}}}
function grenClear(){dustClear();if(typeof GAIM!=='undefined'&&GAIM)gaimEnd(false);for(const o of GRN.list){scene.remove(o.g);scene.remove(o.ring)}GRN.list.length=0;GRN.n=GRN.max;GRN.cd=0}
/* التصويب بالسحب: كبسة وسحب = دايرة عالأرض + خط الطيران، بتشيل إصبعك بيرمي عليها. كبسة سريعة = أقرب عدو. ترجع عالزر وتشيل = إلغاء */
let GAIM=null;const GA_K=.035,GA_MAX=20;
function gaimMake(){const g=new THREE.Group(),M=(c,o)=>new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:o,depthWrite:false,side:THREE.DoubleSide});
 const ring=new THREE.Mesh(new THREE.RingGeometry(GR_R-.18,GR_R,48),M(0xff5a2a,.85));ring.rotation.x=-Math.PI/2;const disc=new THREE.Mesh(new THREE.CircleGeometry(GR_R-.18,48),M(0xff5a2a,.16));disc.rotation.x=-Math.PI/2;
 const dot=new THREE.Mesh(new THREE.CircleGeometry(.28,20),M(0xffffff,.9));dot.rotation.x=-Math.PI/2;dot.position.y=.01;const ring2=new THREE.Group();ring2.add(ring,disc,dot);ring2.renderOrder=5;
 const dots=[];for(let i=0;i<16;i++){const d=new THREE.Mesh(new THREE.SphereGeometry(.09,6,4),M(0xffffff,.85));g.add(d);dots.push(d)}g.add(ring2);scene.add(g);return{g,ring:ring2,dots}}
function gaimDraw(){const a=GAIM,p=P.position;let dx=a.x-p.x,dz=a.z-p.z,d=Math.hypot(dx,dz);
 if(d>GA_MAX){a.x=p.x+dx/d*GA_MAX;a.z=p.z+dz/d*GA_MAX;dx=a.x-p.x;dz=a.z-p.z;d=GA_MAX}
 a.v.ring.position.set(a.x,.07,a.z);const y0=p.y+1.7,h=2+d*.14;a.v.dots.forEach((o,i)=>{const t=(i+1)/(a.v.dots.length+1);o.position.set(p.x+dx*t,y0*(1-t)+h*4*t*(1-t)+.1,p.z+dz*t)});
 a.v.ring.children[0].material.color.setHex(a.cancel?0x888888:0xff5a2a);a.v.dots.forEach(o=>o.visible=!a.cancel)}
function gaimEnd(throwIt){const a=GAIM;if(!a)return;GAIM=null;scene.remove(a.v.g);$('grenB').classList.remove('aim');if(throwIt)grenThrow(a.moved?{x:a.x,z:a.z}:null)}
$('grenB').addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();if(GRN.n<=0){toast(tl('💣 خلصت القنابل، بترجع 3 بالمرحلة الجاية','💣 Out of grenades: 3 more next level'));return}
 if(!grenOK()||GRN.cd>0||GAIM)return;try{e.target.closest('button').setPointerCapture(e.pointerId)}catch(_){}
 const t=grenTarget();GAIM={id:e.pointerId,sx:e.clientX,sy:e.clientY,bx:t.x,bz:t.z,x:t.x,z:t.z,moved:0,cancel:0,v:gaimMake()};$('grenB').classList.add('aim');gaimDraw()});
$('grenB').addEventListener('pointermove',e=>{const a=GAIM;if(!a||e.pointerId!==a.id)return;e.preventDefault();const dx=e.clientX-a.sx,dy=e.clientY-a.sy;if(Math.hypot(dx,dy)>10)a.moved=1;
 const fx=-Math.sin(camYaw),fz=-Math.cos(camYaw),rx=Math.cos(camYaw),rz=-Math.sin(camYaw);a.x=a.bx+(rx*dx-fx*dy)*GA_K;a.z=a.bz+(rz*dx-fz*dy)*GA_K;
 const r=$('grenB').getBoundingClientRect();a.cancel=a.moved&&e.clientX>r.left-6&&e.clientX<r.right+6&&e.clientY>r.top-6&&e.clientY<r.bottom+6;gaimDraw()});
$('grenB').addEventListener('pointerup',e=>{const a=GAIM;if(!a||e.pointerId!==a.id)return;e.preventDefault();e.stopPropagation();gaimEnd(!a.cancel);if(a.cancel)toast(tl('↩️ لغيت الرمية','↩️ Throw cancelled'),1200)});
$('grenB').addEventListener('pointercancel',()=>gaimEnd(false));
addEventListener('keydown',e=>{if(!e.repeat&&e.key.toLowerCase()==='g')grenThrow()});
/* ===== إعادة المرحلة والرجوع للشاشة الرئيسية بنص اللعب (كبستين للتأكيد، لحتى ما تنكبس بالغلط) ===== */
const playing=()=>state==='play'||state==='fall'||state==='drop';
function leaveLevel(){carOut(true);horseOut(true);gliderOut(true);sty('horseB','display','none');heliOut(true);jetGround();tankOut(true);boatOut(true);sty('heliB','display','none');sty('carB','display','none');if(plane)engineStop();setScope(false);
 fb=false;covered=false;for(const k in K)K[k]=false;meleeClear();sty('rstHint','display','none');$('gearP').classList.remove('open');state='menu';sty('grenB','display','none');sty('tmr','display','none');$('toast').style.opacity=0;try{CG.call('game','gameplayStop')}catch(e){}}
function restartLevel(){leaveLevel();startMission()}
function goHome(){leaveLevel();save();intro()}
function askTwice(id,msg,fn){const b=$(id);if(b.classList.contains('ask')){clearTimeout(b._t);b.classList.remove('ask');fn();return}
 for(const o of ['rstB','homeB']){$(o).classList.remove('ask');clearTimeout($(o)._t)}b.classList.add('ask');toast(msg,3000);b._t=setTimeout(()=>b.classList.remove('ask'),3000)}
$('rstB').onclick=e=>{e.stopPropagation();if(playing())askTwice('rstB',tl('🔄 اكبس مرة تانية لتعيد المرحلة من أولها','🔄 Tap again to restart the level'),restartLevel)};
$('homeB').onclick=e=>{e.stopPropagation();if(playing())askTwice('homeB',tl('🏠 اكبس مرة تانية لترجع للشاشة الرئيسية (تقدّم المرحلة بيروح)','🏠 Tap again to go to the home screen (level progress is lost)'),goHome)};
$('rstHint').onclick=e=>{e.stopPropagation();restartLevel()};
/* إذا الشرط صار مستحيل (ما ضل أعداء كفاية، خلص الوقت، أو انصبت بشرط الصحة) منقول للاعب ومنعطيه زر يعيد */
function goalDead(){const g=goal(mission);if(!g||reqOk(mission)||MS.won)return'';const need=typeof g.n==='function'?g.n():g.n,have=Math.min(need,g.v());
 if(g.lim&&MS.t>g.lim)return tl('⌛ خلص الوقت ومش رح يتحقق الشرط','⌛ Time is up: the objective can no longer be met');
 if(/صحتك/.test(g.t)&&MS.minHp<.5)return tl('❤️ صحتك نزلت تحت النص، الشرط راح','❤️ Your health dropped below half: the objective is lost');
 if(/^اقتل \d/.test(g.t)&&need-have>en.filter(e=>e.hp>0).length)return tl('🎯 ما ضل أعداء كفاية لتحقيق الشرط','🎯 Not enough enemies left to meet the objective');return''}
function rstTick(){const on=playing();sty('rstB','display',on?'block':'none');sty('homeB','display',on?'block':'none');const h=$('rstHint');
 if(state!=='play'){if(h.style.display!=='none')h.style.display='none';return}const now=performance.now();if(now<h._pt)return;h._pt=now+1000;const why=goalDead();
 if(why){const t=why+' · '+tl('🔄 أعد المرحلة','🔄 Restart level');if(h.textContent!==t)h.textContent=t;if(h.style.display==='none'){h.style.display='block';buzz&&buzz(40)}}else if(h.style.display!=='none')h.style.display='none'}


/* ===== مرحلة القطار (27 و77): قطار عدو ماشي بالصحرا. بتبلّش عآخر عربة، بتقاتل عربة عربة لقدّام، بتقتل السائق،
   بتزرع عبوة بالقاطرة قبل ما يوصل الجسر. القطار واقف بالمكان والأرض هي اللي بتمشي تحته */
const TRZ=-600,GY=-4.2;let TRN=null,TRM=null,TRL=0;
/* القطار: DRB 01.10 Steam Locomotive (low poly) · Götz von Berlichingen · CC BY 4.0. القتال عالسطوح.
   المقاطع من ورا لقدّام (z محلي): عربة العفش، عربة ركاب، عربة المطعم، عربة ركاب، الفحم (التندر)، والقاطرة */
const TRSEG=[[40,19.4],[19.4,-6.55],[-6.55,-34.55],[-34.55,-60.45],[-60.45,-68.9]],TRLOCO=[-68.9,-85.5];
const isTrain=()=>!!lvl().train;
function loadTrain(){if(TRM||TRL)return;TRL=1;fetch('vehicles/train.glb').then(r=>{if(!r.ok)throw r.status;return r.arrayBuffer()}).then(buf=>new THREE.GLTFLoader().parse(buf,'',gl=>{const m=gl.scene;glbLambert(m);m.updateMatrixWorld(true);
  /* كل العربات بنفس علوّ السطح (عربة الركاب)، والدواليب بتضل عالسكة */
  const H=231.64+165.06;m.traverse(o=>{if(['Tender','Mitropa','Baggage'].includes(o.name)){const bb=new THREE.Box3().setFromObject(o),k=H/(bb.max.y+165.06);o.scale.y*=k;o.position.y+=-165.06*(1-k)}});
  /* السطوح كانت فاتحة كتير من فوق: منغمّق العربات شوي */
  m.traverse(o=>{if(['Wagon1','Wagon2','Mitropa','Baggage','Tender'].includes(o.name))o.traverse(q=>{if(q.isMesh){q.material=q.material.clone();q.material.color.setRGB(.62,.6,.58)}})});
  const w=new THREE.Group();m.rotation.y=Math.PI;m.scale.setScalar(.01);m.position.set(0,-2.3164,-76.75);w.add(m);w.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});TRM=w;
  if(TRN&&!TRN.model)trainModel(TRN)},e=>{console.warn('train',e);TRL=0})).catch(e=>{console.warn('train',e);TRL=0})}
function trainModel(T){if(!TRM)return;T.model=TRM.clone();T.G.add(T.model);if(T.fb){T.G.remove(T.fb);T.fb=null}}
function trClear(){if(!TRN)return;for(const o of TRN.objs)scene.remove(o);for(const c of TRN.cv){const i=cov.indexOf(c);if(i>=0)cov.splice(i,1)}TRN=null;sty("trnB","display","none")}
function startTrain(){trClear();loadTrain();for(const e of en){scene.remove(e.g);if(e.laser)scene.remove(e.laser)}en.length=0;
 const T={objs:[],cv:[],v:16,t:0,plant:0,done:false,wt:0,props:[],clk:0};TRN=T;
 const G=new THREE.Group();G.position.z=TRZ;scene.add(G);T.objs.push(G);T.G=G;
 const C=(x,z,hx,hz,low)=>{const c={x,z:z+TRZ,hx,hz,low:!!low};cov.push(c);T.cv.push(c);return c};
 /* الأرض: رمل بيمشي، سكة، خشب السكة، أعمدة تلغراف، صبّار وصخور */
 const gt=new THREE.TextureLoader().load('t/sand.jpg');gt.wrapS=gt.wrapT=THREE.RepeatWrapping;gt.repeat.set(30,60);T.gt=gt;
 const gr=new THREE.Mesh(new THREE.PlaneGeometry(300,600),new THREE.MeshLambertMaterial({map:gt,color:0xe8c9a0}));gr.rotation.x=-Math.PI/2;gr.position.y=GY;gr.receiveShadow=true;G.add(gr);
 const bed=new THREE.Mesh(new THREE.PlaneGeometry(4.2,600),new THREE.MeshLambertMaterial({color:0x6b5d4f}));bed.rotation.x=-Math.PI/2;bed.position.y=GY+.04;G.add(bed);
 [-.75,.75].forEach(x=>bx(.1,.14,600,0x8d8f93,x,-4.04,0,G));
 const SL=new THREE.Group();G.add(SL);T.sl=SL;{const n=400,m=new THREE.InstancedMesh(new THREE.BoxGeometry(2.6,.12,.26),lam(0x4a3426),n);for(let i=0;i<n;i++){dum.position.set(0,GY+.1,-160+i*.8);dum.rotation.set(0,0,0);dum.scale.set(1,1,1);dum.updateMatrix();m.setMatrixAt(i,dum.matrix)}m.instanceMatrix.needsUpdate=true;SL.add(m)}
 const prop=(o,x,z)=>{o.position.set(x,GY,z);G.add(o);T.props.push(o);return o};
 for(let z=-160;z<160;z+=32){const g=new THREE.Group();cyl(.12,.15,8,0x5b4636,0,4,0,g);bx(1.8,.12,.12,0x5b4636,0,7.4,0,g);prop(g,-6,z)}
 for(let i=0;i<46;i++){const side=i%2?1:-1,x=side*rnd(8,90),z=rnd(-160,160),g=new THREE.Group();
  if(Math.random()<.45){cyl(.28,.32,rnd(1.6,3),0x4f7a3a,0,1,0,g);if(Math.random()<.7){const a=cyl(.18,.2,1,0x4f7a3a,.45,1.4,0,g);a.rotation.z=-.6}}
  else{const r=new THREE.Mesh(new THREE.DodecahedronGeometry(rnd(.6,2.4)),lam(0x9a6a4a));r.scale.y=.6;r.position.y=.3;g.add(r)}prop(g,x,z)}
 for(let i=0;i<10;i++){const side=i%2?1:-1,h=rnd(14,34);bx(rnd(30,70),h,rnd(30,60),0xb5734e,side*rnd(130,150),h/2+GY,-260+i*55,G)} /* جبال بعيدة ما بتتحرك */
 /* القطار نفسه: الموديل، ولحتى يتحمّل صناديق بسيطة بمكانه */
 if(TRM)trainModel(T);else{const fb=new THREE.Group();for(const [a,b] of TRSEG)bx(3.05,3.9,a-b-.3,0x5a2a22,0,-1.95,(a+b)/2,fb);bx(3,3.4,TRLOCO[0]-TRLOCO[1],0x1e1e22,0,-2.4,(TRLOCO[0]+TRLOCO[1])/2,fb);G.add(fb);T.fb=fb}
 /* حدود السطح: حيطان مخفية عالجنبين، ضهر آخر عربة، والقاطرة قدّام */
 for(const sd of [-1,1])C(sd*1.85,(40+TRLOCO[0])/2,.15,(40-TRLOCO[0])/2);C(0,40.15,1.85,.15);C(0,(TRLOCO[0]+TRLOCO[1])/2-.2,1.7,(TRLOCO[0]-TRLOCO[1])/2);
 /* سواتر عالسطوح: صناديق ذخيرة وأكياس رمل حاطّهن العدو، ودايماً في ممرّ عالجنب التاني */
 const cr=(x,z,s)=>{bx(s,s,s,0x8a6a3a,x,s/2,z,G);bx(s+.04,.12,s+.04,0x5b4428,x,s*.75,z,G);C(x,z,s/2,s/2)};
 const bag=(x,z,w)=>{bx(w,.8,.6,0xa8946a,x,.4,z,G);C(x,z,w/2,.3,true)};
 TRSEG.forEach(([a,b],k)=>{let i=0;for(let z=a-(k?3:7);z>b+2.5;z-=6.5,i++){const sd=(i+k)%2?1:-1;if(k===4)break;(i%3===1?bag(sd*.9,z,1.2):cr(sd*.95,z,.9))}});
 T.wag=TRSEG.map(([a,b])=>(a+b)/2);
 T.chim={x:0,y:1,z:-83.6+TRZ};T.cab={x:0,z:TRLOCO[0]+1.7+TRZ};
 T.ring=new THREE.Mesh(new THREE.RingGeometry(1.38,1.6,40),new THREE.MeshBasicMaterial({color:0xff5544,transparent:true,opacity:.55,depthWrite:false,side:THREE.DoubleSide}));T.ring.rotation.x=-Math.PI/2;T.ring.position.set(0,.07,T.cab.z);scene.add(T.ring);T.objs.push(T.ring);
 G.traverse(o=>{if(o.isMesh&&o!==gr&&o!==bed)o.castShadow=true});
 /* الأعداء: كل ما تقدّم أكتر، وعالفحم قدّام القاطرة السائق (زعيم مدرّع) */
 const hard=mission>50,put=(e,k)=>{const [a,b]=TRSEG[k];for(let q=0;q<200;q++){const x=rnd(-1,1),z=rnd(b+1.5,a-1.5);if(cov.some(o=>inside(o,x,z+TRZ,.7)))continue;e.g.position.set(x,0,z+TRZ);return}e.g.position.set(0,0,(a+b)/2+TRZ)};
 const plan=[[1,'field'],[1,'field'],[1,'rush'],[2,'field'],[2,'snip'],[2,'field'],[2,'rush'],[3,'field'],[3,'field'],[3,'snip'],[3,'rush'],[4,'field']];if(hard)plan.push([2,'field'],[3,'field']);else{plan.splice(2,1);plan.splice(9,1)}
 for(const [k,kind] of plan){spawnEnemy(kind);put(en[en.length-1],k)}
 spawnEnemy('field');{const e=en[en.length-1];e.boss=true;e.hp=40+8*ML();e.g.scale.setScalar(1.3);e.g.position.set(.5,0,T.cab.z+1.2);T.boss=e}
 total=en.length;medBag(-.6,T.wag[2]+TRZ+3);
 P.position.set(0,0,37+TRZ);P.rotation.y=Math.PI;P.visible=true;jumped=true;fx=0;fz=-1;state='play';
 setTimeout(()=>{if(TRN===T&&state==='play')toast(tl('🚆 نطّيت عسطح القطار! قاتل لقدّام لحتى القاطرة، اقتل السائق وازرع العبوة قبل الجسر 🌉','🚆 You landed on the train roof! Fight forward to the engine, kill the driver and plant the charge before the bridge 🌉'),8000)},600)}
function trainScroll(dt){const T=TRN;T.t+=dt;const d=T.v*dt;T.gt.offset.y+=d/10;T.sl.position.z=(T.sl.position.z+d)%.8;
 for(const o of T.props){o.position.z+=d;if(o.position.z>160)o.position.z-=320}
 T.clk-=dt;if(T.clk<=0&&T.v>2){T.clk=.62*16/T.v;tone(70,50,.05,.06,'square');setTimeout(()=>tone(70,50,.05,.05,'square'),110)}
 if(Math.random()<dt*7)puff(T.chim.x+rnd(-.2,.2),T.chim.y,T.chim.z+rnd(0,.6),rnd(.9,1.5))}
function trainUpdate(dt){const T=TRN;if(!T)return;trainScroll(dt);if(state!=='play'){sty('trnB','display','none');return}const p=P.position,g=goal(mission),left=Math.max(0,(g.lim||240)-MS.t);
 const bossOn=T.boss&&T.boss.hp>0&&en.includes(T.boss),d=Math.hypot(p.x-T.cab.x,p.z-T.cab.z),near=d<1.6;
 T.ring.material.color.setHex(bossOn?0xff5544:0x55ff55);T.ring.material.opacity=.4+.3*Math.abs(Math.sin(T.t*4));
 const lz=p.z-TRZ;let wk=TRSEG.findIndex(([a,b])=>lz<=a&&lz>b)+1;if(wk<1)wk=TRSEG.length;
 /* قيادة القطار: بعد ما تقتل السائق، بتمسك القاطرة وبتوقّفه بالفرامل */
 sty('trnB','display',(near||T.drive)&&!bossOn?'block':'none');txt('trnB',T.drive?tl('🚶 اترك القيادة','🚶 Leave the controls'):tl('🚆 سوق القطار','🚆 Drive the train'));
 if(T.drive){if(bossOn){T.drive=0}else{const thr=-(jy+((K.s||K.arrowdown)?1:0)-((K.w||K.arrowup)?1:0));T.v=clamp(T.v+(Math.abs(thr)>.12?thr:0)*dt*(thr<0?6:4),0,30);engineVol(.06+T.v*.004,.7+T.v*.016);
  txt('on','🚆 '+Math.round(T.v*3.6)+' '+tl('كم/س · ⬇️ فرامل · وقّفه قبل الجسر','km/h · ⬇️ brake · stop it before the bridge')+' 🌉');sty('bf','width',(1-T.v/16)*100+'%');
  if(T.v<=.05){T.done=true;T.stop=1;T.drive=0;engineStop();sty('trnB','display','none');MS.train=1;state='won';T.wt=0;SND.pick();toast(tl('🛑 وقّفت القطار قبل الجسر!','🛑 You stopped the train before the bridge!'))}}
  if(left<=0&&!T.done){T.drive=0;engineStop()}else return}
 if(near&&!bossOn){T.plant+=dt;if(T.plant>=3){T.done=true;MS.train=1;state='won';T.wt=0;SND.pick();toast(tl('💣 العبوة انزرعت! نطّ!','💣 Charge planted! Jump!'))}}else T.plant=Math.max(0,T.plant-dt);
 txt('on',near&&bossOn?'☠️ '+tl('اقتل السائق أوّل','Kill the driver first'):T.plant>0?'💣 '+tl('عم تزرع العبوة… ','Planting the charge… ')+Math.round(T.plant/3*100)+'%':'🚆 '+tl('العربة ','Car ')+wk+'/'+TRSEG.length+' · '+(bossOn?'☠️ '+tl('السائق بالقاطرة','Driver in the engine'):'💣 '+tl('ازرع العبوة بالدولاب الأخضر','Plant the charge in the green ring'))+' · ⚔️ '+en.length);
 sty('bf','width',(T.plant>0?T.plant/3:(wk-1)/(TRSEG.length-1))*100+'%');
 if(left<=0&&!T.done){state='over';fb=false;SND.lose();T.v=16;show(tl('🌉 القطار قطع الجسر','🌉 The train crossed the bridge'),tl('ما لحقت توقّفه. المرة الجاية اركض أسرع لقدّام، والقنابل بتفتحلك الطريق 💣','You did not stop it in time. Next time push forward faster; grenades clear the way 💣'),tl('إعادة المحاولة','Retry'),startMission);save();CG.call('game','gameplayStop')}}
function trainWin(dt){const T=TRN;if(!T)return;T.wt+=dt;trainScroll(dt);T.v=Math.max(0,T.v-dt*5);
 if(T.wt<.5){P.position.x+=dt*9;P.position.y=Math.sin(T.wt/.5*Math.PI)*1.6}else if(T.wt<1.2){P.position.x=Math.min(P.position.x+dt*6,4.6);P.position.y=Math.max(GY,P.position.y-dt*12)}
 if(!T.stop&&!T.b1&&T.wt>1.1){T.b1=1;for(const e of en.slice())if(Math.abs(e.g.position.z-T.cab.z)<14)e.hp=0;boomAt(0,1,T.cab.z-6,true);SND.boom()}
 if(!T.stop&&!T.b2&&T.wt>1.7){T.b2=1;boomAt(0,1.5,T.cab.z-12,true);boomAt(0,.5,T.cab.z-2,true)}
 if(T.wt>3.4&&!T.fin){T.fin=1;H={time:MS.t,marks:[],found:true};win()}}
/* ===== مراحل متعددة الأطوار: بعد تدمير القاعدة طور بالنص (اختراق حواسيب أو دفاع عن نقطة)، بعدين الجوهرة، وبالآخر الهروب للهليكوبتر =====
   PH.st: '' (الطور الأول العادي) → 'mid' → 'midClr' (اقضِ على الباقيين) → 'done' (الجوهرة) → 'ext' (الهروب) */
const PH={mid:null,ext:false,st:'',list:[],t:0,k:0,wave:0,g:null};
function phOf(m){const g=goal(m);if(isTower()||isTrain()||m<3||(g&&g.lim))return{mid:null,ext:false};return{mid:m%2?'defend':'hack',ext:m>=4}}
function phPlan(){phClear();PH.m=mission;const o=phOf(mission);PH.mid=o.mid;PH.ext=o.ext}
function phClear(){for(const o of PH.list)scene.remove(o);PH.list.length=0;if(PH.g)scene.remove(PH.g);PH.g=null;PH.mid=null;PH.ext=false;PH.st='';PH.t=0;PH.k=0;PH.wave=0;PH.pts=null;PH.alarm=0;PH.m=0}
const phExtra=()=>{const o=phOf(mission);return(o.mid==='defend'?70:o.mid==='hack'?50:0)+(o.ext?35:0)}; /* وقت زيادة لشروط الوقت (نجمة 3 دقايق) */
function phAdd(o){scene.add(o);PH.list.push(o);return o}
function phRing(x,z,r,col){const m=new THREE.Mesh(new THREE.RingGeometry(r-.22,r,48),new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.55,depthWrite:false,side:THREE.DoubleSide}));m.rotation.x=-Math.PI/2;m.position.set(x,.07,z);return phAdd(m)}
function phSpot(test,tries){for(let i=0;i<(tries||300);i++){const x=rnd(-12,12),z=rnd(-41,GZ-2);if(test(x,z))return[x,z]}return null}
/* الموجات: عدو بيجي من برّا السور وراكض عليك */
function phWave(n){for(let i=0;i<n;i++){if(en.filter(e=>e.hp>0).length>=7)break;spawnEnemy(Math.random()<.45?'rush':'field');const e=en[en.length-1];e.spot=1;e.cd=rnd(1.2,2.6)}}
function phMid(){PH.st='mid';PH.t=0;PH.k=0;PH.wave=4;state='brief';fb=false;
 if(PH.mid==='hack'){PH.pts=[];for(let i=0;i<3;i++){const sp=phSpot((x,z)=>!cov.some(o=>inside(o,x,z,1.3))&&inFort({x,z})&&PH.pts.every(q=>Math.hypot(q.x-x,q.z-z)>7));if(!sp)continue;const [x,z]=sp,g=new THREE.Group();
   bx(1,.7,.6,0x5b4632,0,.35,0,g);bx(.5,.04,.36,0x222a30,0,.72,.05,g);const sc=new THREE.Mesh(new THREE.PlaneGeometry(.48,.32),new THREE.MeshBasicMaterial({color:0x22ff88}));sc.position.set(0,.9,-.12);sc.rotation.x=-.25;g.add(sc);bx(.5,.34,.03,0x222a30,0,.9,-.14,g);
   g.position.set(x,0,z);g.rotation.y=rnd(0,6.3);phAdd(g);const ring=phRing(x,z,1.7,0x22ff88);PH.pts.push({x,z,g,sc,ring,p:0,done:false})}
  show(tl('💻 الطور 2: اخترق الحواسيب','💻 Phase 2: Hack the laptops'),tl('القاعدة طاحت، بس في 3 حواسيب فيها خطط العدو جوّا القلعة.\nوقّف جنب كل واحد لحتى يخلص التحميل (الدولاب الأخضر).\n⚠️ أول ما تبلّش، الإنذار بيضرب وبتوصل تعزيزات!','The base is down, but 3 laptops inside the fort hold enemy plans.\nStand next to each one until the download finishes (green ring).\n⚠️ The moment you start, the alarm sounds and reinforcements arrive!'),tl('يلّا','Go'),()=>{state='play';hide()})}
 else{const x=0,z=-30,g=new THREE.Group();cyl(.06,.06,5,0x8a8f96,0,2.5,0,g);const fl=new THREE.Mesh(new THREE.PlaneGeometry(1.4,.9),new THREE.MeshPhongMaterial({color:0x2f7de1,side:THREE.DoubleSide}));fl.position.set(.72,4.4,0);g.add(fl);g.userData.fl=fl;
  g.position.set(x,0,z);phAdd(g);PH.pts=[{x,z,ring:phRing(x,z,6,0x4aa8ff)}];PH.need=60;
  show(tl('🚩 الطور 2: احمِ النقطة','🚩 Phase 2: Hold the point'),tl('ركّز العلم الأزرق مكان القاعدة، والعدو جايب تعزيزات ليرجّعها.\nضلّ جوّا الدولاب الأزرق دقيقة كاملة (العدّاد بيمشي بس وانت جوّا).\nخلّي ضهرك للحيط وجهّز القنابل 💣','You planted the blue flag where the base stood, and the enemy is sending reinforcements to take it back.\nStay inside the blue ring for a full minute (the timer only runs while you are inside).\nKeep your back to a wall and get your grenades ready 💣'),tl('يلّا','Go'),()=>{state='play';hide()})}
 SND.pick()}
function phExtract(){PH.st='ext';PH.t=0;PH.k=0;state='play';H.time=MS.t;if(H.gem){H.gem.visible=false}
 let lz=null;for(let r=0;r<40&&!lz;r+=2)for(let k=0;k<12&&!lz;k++){const a=k*Math.PI/6,x=Math.sin(a)*r,z=24+Math.cos(a)*r;let ok=true;for(let q=0;q<=5&&ok;q+=1.5)for(let j=0;j<8;j++){const b=j*Math.PI/4;if(!free(x+Math.sin(b)*q,z+Math.cos(b)*q,.4)){ok=false;break}}if(ok)lz=[x,z]}
 if(!lz)lz=[0,24];PH.pts=[{x:lz[0],z:lz[1],ring:phRing(lz[0],lz[1],5,0x55ff55)}];
 const h=new THREE.Group(),M=0x3c4a2c;const body=new THREE.Mesh(new THREE.SphereGeometry(1.3,14,10),phong(M,30));body.scale.set(1,.85,1.9);h.add(body);bx(.35,.35,3.4,M,0,.35,-2.9,h);bx(.08,1,.6,M,0,.9,-4.5,h);
 cyl(.08,.08,.5,0x222222,0,1.35,0,h);const rot=new THREE.Group();bx(9,.05,.35,0x222222,0,0,0,rot);bx(.35,.05,9,0x222222,0,0,0,rot);rot.position.y=1.6;h.add(rot);h.userData.rot=rot;
 const gl=new THREE.Mesh(new THREE.SphereGeometry(.9,12,8),new THREE.MeshPhongMaterial({color:0x9fd8ff,transparent:true,opacity:.6}));gl.position.set(0,.25,1.3);gl.scale.set(1,.7,1);h.add(gl);
 bx(.1,.1,3,0x222222,-.9,-1.05,0,h);bx(.1,.1,3,0x222222,.9,-1.05,0,h);h.position.set(lz[0],34,lz[1]-40);PH.g=h;scene.add(h);
 phWave(3);for(const e of en)e.spot=1;toolUI();state='brief';fb=false;show(tl('🚁 الطور الأخير: اهرب!','🚁 Final phase: Get out!'),tl('معك الجوهرة 💎 والعدو عرف! الهليكوبتر جايي ياخدك.\nاركض للدخان الأخضر وضلّ جوّا الدولاب لحتى تنزل الهليكوبتر.','You have the gem 💎 and the enemy knows! The helicopter is coming for you.\nRun to the green smoke and stay inside the ring until the helicopter lands.'),tl('اركض!','Run!'),()=>{state='play';hide();toolUI()})}
function phTick(dt){if(!PH.st||PH.st==='done'||state!=='play')return;PH.t+=dt;MS.tp=(MS.tp||0)+dt;const p=P.position,alive=en.filter(e=>e.hp>0).length;
 if(PH.st==='mid'&&PH.mid==='hack'){let n=0,near=null;for(const q of PH.pts){if(q.done){n++;continue}const d=Math.hypot(p.x-q.x,p.z-q.z);if(d<1.7){near=q;q.p=Math.min(1,q.p+dt/3.5);
    if(!PH.alarm){PH.alarm=1;PH.wave=1;toast(tl('🚨 الإنذار ضرب! تعزيزات جايّة','🚨 Alarm! Reinforcements incoming'),3000);tone(880,660,.25,.12,'square')}
    if(q.p>=1){q.done=true;q.sc.material.color.setHex(0x2a6cff);q.ring.material.color.setHex(0x2a6cff);SND.pick();n++;toast(tl('💾 تم تحميل الخطط '+n+'/3','💾 Plans downloaded '+n+'/3'))}}
   q.ring.material.opacity=q===near?.55+.35*Math.sin(PH.t*10):.45;q.sc.material.color.setHex(q.done?0x2a6cff:Math.floor(PH.t*3)%2?0x22ff88:0x119955)}
  if(PH.alarm){PH.wave-=dt;if(PH.wave<=0){PH.wave=11;phWave(2)}}const tot=PH.pts.length;
  txt('on',near&&!near.done?'💻 '+tl('عم يحمّل… ','Downloading… ')+Math.round(near.p*100)+'%':'💻 '+tl('اخترق الحواسيب: ','Hack the laptops: ')+n+'/'+tot);sty('bf','width',(near&&!near.done?near.p:n/tot)*100+'%');
  if(n>=tot){PH.st='midClr';toast(tl('✅ الخطط معك! اقضِ على الباقيين','✅ You have the plans! Finish off the rest'))}}
 else if(PH.st==='mid'){const q=PH.pts[0],ins=Math.hypot(p.x-q.x,p.z-q.z)<6;if(ins)PH.k+=dt;PH.wave-=dt;if(PH.wave<=0){PH.wave=7.5;phWave(PH.k>40?3:2)}
  q.ring.material.opacity=ins?.6:.3+.3*Math.abs(Math.sin(PH.t*4));const fl=PH.list[0]&&PH.list[0].userData.fl;if(fl)fl.rotation.y=Math.sin(PH.t*3)*.3;const r=Math.max(0,PH.need-PH.k);
  txt('on',(ins?'🚩 '+tl('صامد! ','Holding! '):'⚠️ '+tl('ارجع للدولاب الأزرق! ','Get back in the blue ring! '))+Math.floor(r/60)+':'+String(Math.ceil(r)%60).padStart(2,'0'));sty('bf','width',PH.k/PH.need*100+'%');
  if(PH.k>=PH.need){PH.st='midClr';SND.pick();toast(tl('🚩 صمدت! اقضِ على الباقيين','🚩 You held it! Finish off the rest'))}}
 else if(PH.st==='midClr'){txt('on','⚔️ '+tl('اقضِ على الأعداء المتبقين: ','Finish the remaining enemies: ')+alive);if(!alive){PH.st='done';for(const o of PH.list)scene.remove(o);PH.list.length=0}}
 else if(PH.st==='ext'){const q=PH.pts[0],d=Math.hypot(p.x-q.x,p.z-q.z),ins=d<5,h=PH.g;if(Math.random()<dt*9)puff(q.x+rnd(-.6,.6),.4,q.z+rnd(-.6,.6),rnd(1,1.8));
  if(h){h.userData.rot.rotation.y+=dt*28;const ty=PH.k>0?Math.max(1.4,34-PH.k*12):30,tz=q.z-(PH.k>0?0:8);h.position.y+=(ty-h.position.y)*Math.min(1,dt*1.6);h.position.z+=(tz-h.position.z)*Math.min(1,dt*.8);h.position.x+=(q.x-h.position.x)*Math.min(1,dt*.8)}
  PH.wave-=dt;if(PH.wave<=0){PH.wave=9;phWave(2)}if(ins)PH.k+=dt;else PH.k=Math.max(0,PH.k-dt*.5);
  txt('on',ins?'🚁 '+tl('الهليكوبتر نازلة… ضلّ هون ','Helicopter landing… stay here ')+Math.max(0,Math.ceil(4-PH.k)):'🚁 '+tl('اركض للدخان الأخضر: ','Run to the green smoke: ')+Math.round(d)+tl(' م',' m'));sty('bf','width',Math.min(1,PH.k/4)*100+'%');
  if(PH.k>=4){PH.st='done';for(const e of en)e.cd=99;SND.chute();state='won';win()}}}
function meleeClear(){grenClear();MCB.sw=0;MCB.blk=0;MCB.t=9;MCB.tg=null;if(MCB.hand)meleeHand(false);BLKE=1}
function meleeBuy(k){const w=MW[k];if(!w)return;if(!MEL.own.includes(k)){if(w.lv&&TOP<w.lv||gold<w.c)return;gold-=w.c;MEL.own.push(k);toast(tl('🛒 اشتريت ','🛒 Bought ')+tl(w.n[0],w.n[1]))}MEL.eq=k;SND.pick();save();hud();renderShop()}
function meleeTick(dt){MCB.t+=dt;if(!MCB.blk)BLKE=Math.min(1,BLKE+dt*.15);const u=P.userData,b=$('meleeB');if(MCB.hand){u.gun.visible=false;for(const n of ['stick','sword'])if(held[n])held[n].visible=MEL.eq===n}
 for(const e of en)if(e.fly){const f=e.fly;f.t+=dt;const k=Math.min(1,f.t/f.T),q=e.g.position;q.x=f.x0+(f.x1-f.x0)*k;q.z=f.z0+(f.z1-f.z0)*k;q.y=Math.sin(k*Math.PI)*1.4;e.g.rotation.x=-k*1.4;
  if(k>=1){q.y=0;e.g.rotation.x=0;e.fly=null;noise(.15,.35,400,'lowpass');spark(q.x,.2,q.z,0xb8a888,10,2.5,.5,1.4);e.hp-=MW.fist.d*(1+ML()*.08)*dmgM()*.8;if(e.hp<=0){MS.k.m=(MS.k.m||0)+1;e.lw=null;SND.kill()}}}
 const ok=meleeOK(),tg=ok?meleeTarget():null,blkOK=ok&&MEL.eq==='sword'&&en.some(e=>e.hp>0&&e.spot&&dd(e.g.position,P.position)<30);
 if(!ok&&(MCB.blk||MCB.sw>0)){MCB.blk=0;MCB.sw=0}
 const show=ok&&(tg||blkOK||MCB.blk);b.style.display=show?'flex':'none';
 if(show){const td=tg&&canTD(tg),ic=td?'skull':MCB.blk||!tg&&blkOK?'shield':MW[MEL.eq].ic;b.classList.toggle('td',!!td);b.classList.toggle('blk',!!MCB.blk);
  const us=b.querySelector('use');if(us.getAttribute('href')!=='#i-'+ic)us.setAttribute('href','#i-'+ic);txt('meleeL',td?tl('إسقاط','Takedown'):!tg?tl('صدّ','Block'):'');
  if(!MHINT&&tg&&!localStorage.getItem('mk_mhint')){MHINT=1;localStorage.setItem('mk_mhint','1');toast(tl('👊 عدو قريب! اكبس زر الضربة (أو F)، ومن ورا ظهره بتسقطه بصمت','👊 Enemy close! Tap the strike button (or F); from behind you take them down silently'))}}
 if(MCB.blk){const e=en.filter(e=>e.hp>0&&e.spot&&dd(e.g.position,P.position)<35&&sight(e.g.position,P.position,e.wc)).sort((a,c)=>dd(a.g.position,P.position)-dd(c.g.position,P.position))[0];if(e)P.rotation.y=Math.atan2(e.g.position.x-P.position.x,e.g.position.z-P.position.z);u.arms.rotation.x=-.85;meleeHand(true);return}
 if(MCB.sw>0){const T=MCB.spin?.36:MCB.td?.42:.3;MCB.sw-=dt;const p=Math.min(1,1-MCB.sw/T);
  if(MEL.eq==='fist'&&!MCB.td)u.arms.rotation.x=-.6*Math.sin(p*Math.PI);
  else u.arms.rotation.x=p<.45?-1.35*Math.sin(p/.45*Math.PI/2):-1.35+1.6*Math.sin((p-.45)/.55*Math.PI/2);
  if(MCB.spin)P.rotation.y+=dt*Math.PI*2/.36;
  if(!MCB.done&&p>=(MCB.spin?.5:.45)){MCB.done=1;meleeImpact()}
  if(MCB.sw<=0){MCB.sw=0;MCB.idle=0;u.arms.rotation.x=0}return}
 if(MCB.hand){MCB.idle+=dt;if(MCB.idle>.6||firingNow())meleeHand(false)}}
const firingNow=()=>!!(fb||K[' ']);
addEventListener('keydown',e=>{if(e.repeat)return;if(e.key.toLowerCase()==='f')meleePress()});addEventListener('keyup',e=>{if(e.key.toLowerCase()==='f')meleeRelease()});
function txt2(el,s){if(el._s!==s){el._s=s;el.textContent=s}}
/* ===== الحطب والنار: اقطع شجر، ولّع نار، والأعداء بيروحوا يتفقّدوها (إلهاء). مهمة جانبية بمراحل الشجر ===== */
let WOOD=0,CHOP=null,FIRES=[],CHOPPED=[],FIREHINT=0;const WOODMAX=4,FIRECOST=2;
const fireSide=m=>m>=4&&m<100&&!sideOn(m)&&!!(THEMES[themeOf(m)]||{}).trees&&!(m<=LV.length&&(LV[m-1].tower||LV[m-1].train||LV[m-1].naval||LV[m-1].queen));
const FLOGM=new THREE.SpriteMaterial({map:fireTex,color:0xffb060,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:.85});
function fireLure(e){let best=null,bd=1e9;for(const f of FIRES){if(f.t<=0)continue;const d=Math.hypot(f.x-e.g.position.x,f.z-e.g.position.z);if(d<(e.kind==='guard'?40:34)&&d<bd){bd=d;best=f}}
 if(!best)return null;if(!best.ps)best.ps={x:best.x,z:best.z};const a=(en.indexOf(e)*2.399)%6.283;return {f:best,p:{x:best.x+Math.sin(a)*2.2,z:best.z+Math.cos(a)*2.2,y:0}}}
function nearTree(){if(state!=='play'||P.userData.swim||P.position.y>.3)return null;let b=null,bd=2.3;for(const t of trees){if(!t.g.visible||t.fall)continue;const d=Math.hypot(t.x-P.position.x,t.z-P.position.z);if(d<bd){bd=d;b=t}}return b}
function axeHand(on){const u=P.userData;if(!held.axe)return;u.gun.visible=!on;held.axe.visible=on;if(on){u.hold.forEach((q,k)=>q.visible=k===0);u.w=-1}else{u.arms.rotation.x=0;arm(P,W[wi].slot)}}
function startChop(){const t=nearTree();if(!t||CHOP||WOOD>=WOODMAX)return;CHOP={t,tm:0,k:0,sw:0,hp0:hp,p0:{x:P.position.x,z:P.position.z}};P.rotation.y=Math.atan2(t.x-P.position.x,t.z-P.position.z);axeHand(true)}
function lightFire(){if(state!=='play'||WOOD<FIRECOST||P.userData.swim||P.position.y>.3)return;const x=P.position.x+fx*1.6,z=P.position.z+fz*1.6;
 if(!free(x,z,.4)&&!inFort({x,z})){toast(tl('🔥 ما في مكان للنار هون','🔥 No room for a fire here'));return}
 WOOD-=FIRECOST;const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);
 for(let i=0;i<4;i++){const l=cyl(.09,.11,1.1,0x5a3a1e,0,.14,0,g);l.rotation.z=Math.PI/2-.35;l.rotation.y=i*Math.PI/2;l.position.set(Math.sin(i*Math.PI/2)*.25,.18,Math.cos(i*Math.PI/2)*.25)}
 for(let i=0;i<7;i++){const a=i/7*6.283;const r=bx(.22,.16,.2,0x6d6a64,Math.sin(a)*.62,.08,Math.cos(a)*.62,g);r.rotation.y=a}
 const glow=new THREE.Sprite(FLOGM);glow.position.y=.7;glow.scale.setScalar(1.6);g.add(glow);
 FIRES.push({x,z,g,glow,t:25,pf:0,cr:0,n:0});SND.chop();toast(tl('🔥 ولّعت النار · الأعداء القريبين رح يجوا يتفقّدوها','🔥 Fire lit · nearby enemies will come to check it out'));if(navigator.vibrate)buzz(30);hud()}
function fireClear(){for(const f of FIRES)scene.remove(f.g);FIRES=[];if(CHOP)axeHand(false);CHOP=null;WOOD=0;for(const t of CHOPPED){t.fall=0;t.g.rotation.z=0;t.g.visible=true;if(!cov.includes(t.c))cov.push(t.c)}CHOPPED=[];sty('chopB','display','none');sty('fireB','display','none')}
function fireTick(dt){const play=state==='play';
 /* القطع: تلات ضربات بالفاس، وإذا تحرّكت أو انصبت بينقطع */
 if(CHOP){const c=CHOP;if(!play||Math.hypot(P.position.x-c.p0.x,P.position.z-c.p0.z)>1.3||hp<c.hp0-.5){CHOP=null;axeHand(false);if(play)toast(tl('🪓 انقطع القطع','🪓 Chopping interrupted'))}
  else{c.tm+=dt;P.rotation.y=Math.atan2(c.t.x-P.position.x,c.t.z-P.position.z);
   /* ضربة الفاس: الإيدين بيرتفعوا وبينزلوا عالجذع، والصوت والشظايا لحظة الضربة */
   const ph=(c.tm%.55)/.55;P.userData.arms.rotation.x=ph<.55?-1.25*Math.sin(ph/.55*Math.PI/2):-1.25*Math.cos((ph-.55)/.45*Math.PI/2)*(1-(ph-.55)/.45*.15);
   if(c.tm>=c.k*.55+.42){c.k++;SND.chop();spark(c.t.x,1.1,c.t.z,0xc9a06a,7,2.5,.4);if(navigator.vibrate)buzz(12)}
   if(c.tm>=1.6){const t=c.t;t.fall=1;t.ft=0;CHOPPED.push(t);CHOP=null;axeHand(false);WOOD++;SND.fall();toast('🪵 +1 '+tl('حطب','wood')+' ('+WOOD+'/'+WOODMAX+')'+(WOOD>=FIRECOST?' · '+tl('فيك تولّع نار 🔥','you can light a fire 🔥'):''))}}}
 for(const t of CHOPPED)if(t.fall===1){t.ft+=dt;t.g.rotation.z=Math.min(1,t.ft*t.ft*.9)*1.5;if(t.ft>1.3){t.fall=2;t.g.visible=false;const i=cov.indexOf(t.c);if(i>=0)cov.splice(i,1);spark(t.x,.3,t.z,0x6a5a3a,14,3,.7)}}
 for(let i=FIRES.length-1;i>=0;i--){const f=FIRES[i];f.t-=dt;
  if(f.t<=0){f.glow.scale.multiplyScalar(Math.max(0,1-dt*1.5));if(f.t<-2.5){scene.remove(f.g);FIRES.splice(i,1)}continue}
  f.glow.scale.setScalar(1.5+Math.sin(AIT*17+i)*.15+Math.random()*.15);f.pf-=dt;if(f.pf<=0){f.pf=.13;puff(f.x+rnd(-.2,.2),.45,f.z+rnd(-.2,.2),.55)}
  f.cr-=dt;if(f.cr<=0){f.cr=rnd(.12,.35);const v=near(f);if(v>.05)noise(.04,.09*v,rnd(1800,3200),'bandpass')}}
 /* الأزرار */
 const veh=CAR&&CAR.on||horseOn()||heliOn()||jetOn()||tankOn()||boatOn(),t=play&&!veh?nearTree():null,mapOn=$('mapB').style.display==='block';
 sty('chopB','display',t&&!mapOn&&(WOOD<WOODMAX||CHOP)?'block':'none');if(t)txt('chopB','🪓 '+tl('اقطع','Chop'));
 const canF=play&&!veh&&WOOD>=FIRECOST&&!CHOP;sty('fireB','display',canF?'block':'none');if(canF)txt('fireB','🔥 '+tl('ولّع نار','Light fire')+' (🪵'+WOOD+')');
 if(play&&!veh&&t&&!FIREHINT&&!WOOD){FIREHINT=1;if(tipOK('FIREHINT'))toast(tl('🪓 فيك تقطع الشجر لتجمع حطب، وتولّع نار تلهي فيها الأعداء','🪓 Chop trees for wood, then light a fire to distract enemies'))}
 if(play&&K.g&&t&&!CHOP)startChop();if(play&&K.h&&canF){K.h=false;lightFire()}
 /* المهمة الجانبية */
 if(fireSide(mission)&&!HOUSE){const n=Math.min(3,MS.lured||0);if(!MS.side&&n>=3){MS.side=1;const g=20+mission*2;gold+=g;SND.gem();hud();toast(tl('✅ المهمة الجانبية: لهّيت 3 أعداء بالنار · +'+g+' ذهب','✅ Side mission: 3 enemies distracted by fire · +'+g+' gold'))}
  txt('side',play?(MS.side?'✅ ':'🔥 ')+tl('جانبية: اقطع حطب وولّع نار، ولهّي 3 أعداء','Side: chop wood, light a fire, distract 3 enemies')+' · '+n+'/3':'')}}

/* ===== لوحة المراحل: نجومك بكل مرحلة، وفيك ترجع تلعب أي مرحلة مفتوحة ===== */
const THI={forest:'🌲',coast:'🏖️',mountain:'⛰️',city:'🏙️',colony:'🏜️',moon:'🌕',tower:'🏢'};
const CHN={1:['العمليات الأولى','First Operations'],2:['فرقة الحيوانات','The Beast Squad']};
function openLevels(){const b=$('lmb');let h='<div class="lhint">🎁 '+tl('⭐⭐⭐ بكل مراحل الجبهة = بتنفتحلك 5 مراحل لقدّام','⭐⭐⭐ on every level of a chapter = 5 more levels unlocked')+'</div>',tot=0;
 for(let c=1;c<=10;c++){let got=0,row='';
  for(let m=(c-1)*10+1;m<=c*10;m++){const st=STARS[m]||0,L=LV[m-1],open=m<=TOP,boss=m%10===0||(L.boss&&!L.gen&&m<=20&&m>=5&&m%5===0);got+=st;
   row+='<button class="lt'+(open?'':' lock')+(m===CUR?' cur':'')+(boss?' boss':'')+(st===3?' full':'')+'" data-m="'+m+'"'+(open?'':' disabled')+'><i>'+(open?THI[L.tower?'tower':themeOf(m)]||'':'🔒')+'</i>'+m+'<span class="ls">'+'★'.repeat(st)+'☆'.repeat(3-st)+'</span>'+(open&&lvLocked(m)?'<b class="lad">🎬</b>':'')+'</button>'}
  tot+=got;const nm=CHN[c]||CHAP[c];h+='<div class="lch"><span>'+tl('الجبهة ','Chapter ')+c+' · '+tl(nm[0],nm[1])+'</span><small>★ '+got+'/30 '+(CB.includes(c)?'· 🔓+5 ✅':'· 🎁 +5')+'</small></div><div class="lgr">'+row+'</div>'}
 b.innerHTML=h;$('lmh').querySelector('h2').textContent=tl('⭐ المراحل','⭐ Levels');$('lmh').querySelector('.tot').textContent='★ '+tot+'/300';
 $('lmap').classList.add('open');const cur=b.querySelector('.lt.cur')||b.querySelector('.lt:not(.lock):last-of-type');if(cur)b.scrollTop=Math.max(0,cur.offsetTop-b.clientHeight/2)}
function closeLevels(){$('lmap').classList.remove('open')}

/* ===== تنويع المراحل المولّدة (21–99): ترتيب ساحة المعركة، أماكن المخازن، والطقس. كله ثابت لكل مرحلة (بذرة من رقمها) ===== */
const srand=seed=>()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const genOn=()=>{const L=lvl();return !!L.gen&&mission<100&&!isTower()&&!isTrain()&&!L.naval};
let LAYOUT=null,WX=null;
const WXS={
 dusk:{n:['🌅 غروب','🌅 Sunset'],sky:0xe9a47a,hemi:0xffc9a2,hk:.95,sunC:0xffa866,sk:.85,fog:[60,150]},
 fog:{n:['🌫️ ضباب كثيف','🌫️ Thick fog'],sky:0xb9c0c6,hk:1.05,sk:.45,fog:[18,85]},
 night:{n:['🌙 ليل','🌙 Night'],sky:0x24334f,hemi:0xa8bdea,gnd:0x262f45,hk:.66,sunC:0xb8ccff,sk:.5,fog:[40,125]},
 storm:{n:['⛈️ عاصفة','⛈️ Storm'],sky:0x5d6670,hemi:0xaab4c0,hk:.8,sk:.35,fog:[25,100]}};
/* ===== الطقس بيغيّر اللعب =====
   🌙 ليل: ضو فلاش مع المقاتل، والعدو ما بيشوفك إلا من 11 متر (بس بيسمع الطخ). صوت صراصير
   🌫️ ضباب: العدو بيشوفك من 14 متر · ⛈️ عاصفة: مطر وبرق ورعد، وصوت المطر بيغطّي على طخّك (بيسمعوه من 16 متر بدل 28) */
const SEER=()=>WX==='night'?11:WX==='fog'?14:WX==='storm'?16:20,HEARR=()=>WX==='storm'?16:28;
/* ضو الفلاش: بقعة ضو عالأرض قدّام المقاتل (أخف من ضو حقيقي عالموبايل) */
const TORCH=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:tex(128,(c,s)=>{const g=c.createRadialGradient(s/2,s/2,0,s/2,s/2,s/2);g.addColorStop(0,'rgba(255,240,200,.95)');g.addColorStop(.45,'rgba(255,230,180,.55)');g.addColorStop(1,'rgba(255,220,160,0)');c.fillStyle=g;c.fillRect(0,0,s,s)}),transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));
TORCH.rotation.x=-Math.PI/2;TORCH.renderOrder=3;TORCH.visible=false;scene.add(TORCH);
let RAINM=null,WXS_=null,BOLT=8,BOLTF=0;
function wxSnd(k){if(!AC||!master)return;const want=k&&SFX[k]?k:null;if(WXS_&&WXS_.k===want)return;if(WXS_){const o=WXS_;o.g.gain.setTargetAtTime(0,AC.currentTime,.4);setTimeout(()=>{try{o.s.stop()}catch(e){}},1500);WXS_=null}
 if(!want)return;const s_=AC.createBufferSource(),g=AC.createGain();s_.buffer=SFX[want];s_.loop=true;g.gain.value=0;g.gain.setTargetAtTime(want==='rain'?.55:.4,AC.currentTime,.6);s_.connect(g);g.connect(master);s_.start();WXS_={k:want,s:s_,g}}
function wxTick(dt){fxTick(dt);const live=state!=='menu'&&!!WX,night=live&&WX==='night',storm=live&&WX==='storm';
 /* الفلاش: لقدّام المقاتل، أو لقدّام الحصان/السيارة */
 TORCH.visible=night&&P.visible;if(night){const p=P.position,a=P.rotation.y;TORCH.position.set(p.x+Math.sin(a)*5.2,(p.y>.3?p.y:0)+.06,p.z+Math.cos(a)*5.2);TORCH.rotation.z=a;TORCH.scale.set(6.5,11,1)}
 if(state==='play'&&live&&!wxTick.h){wxTick.h=1;const k='mk_wxh_'+WX;if(!localStorage.getItem(k)&&(night||storm||WX==='fog')){localStorage.setItem(k,'1');toast(night?tl('🌙 ليل: العدو ما بيشوفك إلا من قريب. استغل العتمة وطخ بحذر، الطخ بيفضحك','🌙 Night: enemies only see you up close. Use the dark, but gunfire gives you away'):storm?tl('⛈️ عاصفة: صوت المطر بيغطّي على طخّك','⛈️ Storm: the rain covers the sound of your shots'):tl('🌫️ ضباب: العدو ما بيشوفك من بعيد','🌫️ Fog: enemies cannot see you from far away'),5000)}}
 if(state!=='play')wxTick.h=0;
 wxSnd(live&&(state==='play'||state==='hunt'||state==='fall'||state==='drop')?(storm?'rain':night?'night':null):null);
 if(window.FORG)FORG.gain.value=(THEMES[curTh]||{}).amb*(night||storm?.25:1);
 /* المطر: خطوط نازلة حوالين الكاميرا */
 if(storm&&!RAINM){const N=QM==='low'?350:700,pos=new Float32Array(N*6);for(let i=0;i<N;i++){const x=rnd(-25,25),y=rnd(0,22),z=rnd(-25,25);pos.set([x,y,z,x+.05,y-.7,z],i*6)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));RAINM=new THREE.LineSegments(g,new THREE.LineBasicMaterial({color:0xaab8c8,transparent:true,opacity:.55,depthWrite:false}));RAINM.frustumCulled=false;scene.add(RAINM)}
 if(RAINM){RAINM.visible=storm;if(storm){const a=RAINM.geometry.attributes.position,v=a.array,c=cam.position;for(let i=0;i<v.length;i+=6){v[i+1]-=dt*24;v[i+4]-=dt*24;if(v[i+4]<0){const x=c.x+rnd(-25,25),z=c.z+rnd(-25,25),y=rnd(14,24);v[i]=x;v[i+1]=y;v[i+2]=z;v[i+3]=x+.05;v[i+4]=y-.7;v[i+5]=z}}a.needsUpdate=true}}
 /* البرق: ومضة بيضا، والرعد بعدها بشوي */
 if(storm){BOLT-=dt;if(BOLT<=0){BOLT=rnd(9,20);BOLTF=.22;setTimeout(()=>play('thunder',.7,rnd(.85,1.1)),rnd(300,1400))}}
 if(BOLTF>0){BOLTF-=dt;const k=BOLTF>.15||(BOLTF<.09&&BOLTF>.04)?1:0;hemi.intensity=THEMES[curTh].hemi[2]*WXS.storm.hk*(1+k*1.6)}}
function pickWX(){if(!genOn())return null;const r=srand(mission*7717)(),c=chapOf(mission);
 if(c===9)return r<.7?'storm':'fog';if(curTh==='moon')return null;
 return r<.4?null:r<.58?'dusk':r<.74?'fog':r<.9?'night':'storm'}
function layoutClear(){if(!LAYOUT)return;scene.remove(LAYOUT.g);for(const o of LAYOUT.cv){const i=cov.indexOf(o);if(i>=0)cov.splice(i,1)}LAYOUT=null}
function buildLayout(){layoutClear();if(!genOn())return;const R_=srand(mission*104729),r=(a,b)=>a+R_()*(b-a),g=new THREE.Group();scene.add(g);const cv=[];LAYOUT={g,cv};
 const add=o=>{cov.push(o);cv.push(o)},city=curTh==='city'||curTh==='colony';
 const ok=(x,z,rad)=>free(x,z,rad)&&!seaAt({x,z})&&!(curTh==='coast'&&(x>46||z>46))&&!(Math.abs(x)<4.5&&z>GZ)&&camps.every(c=>Math.hypot(c.x-x,c.z-z)>9)&&cv.every(o=>Math.hypot(o.x-x,o.z-z)>rad+2.5);
 const bagLine=(x,z,L,vert)=>{for(let row=0;row<3;row++){const n=Math.max(2,Math.floor(L/.85)-(row%2));for(let i=0;i<n;i++){const o=(i-(n-1)/2)*.85;const m=mesh(bagG,row%2?0xa8946a:0x998660,x+(vert?0:o),.2+row*.3,z+(vert?o:0),g);m.scale.set(1,.38,.7);if(vert)m.rotation.y=Math.PI/2}}
  add({x,z,hx:vert?.4:L/2,hz:vert?L/2:.4,low:true})};
 const barrier=(x,z,n,vert)=>{for(let i=0;i<n;i++){const o=(i-(n-1)/2)*1.45,px=x+(vert?0:o),pz=z+(vert?o:0);bx(vert?.5:1.35,.85,vert?1.35:.5,M_conc,px,.42,pz,g);bx(vert?.3:1.3,.12,vert?1.3:.3,0xc9a227,px,.78,pz,g)}
  add({x,z,hx:vert?.3:n*.72,hz:vert?n*.72:.3,low:true})};
 const crates=(x,z)=>{const k=R_()<.5;bx(1.5,1.5,1.5,M_wood,x,.75,z,g);if(k){bx(1.5,1.5,1.5,M_wood,x+1.55,.75,z,g);bx(1,1,1,M_wood,x+.8,2,z,g).rotation.y=.4}else bx(1,1,1,M_wood,x+.1,2,z,g).rotation.y=.6;add({x:x+(k?.78:0),z,hx:k?1.55:.78,hz:.78,low:false})};
 const box=(x,z,vert)=>{const c=[0x3d6b8a,0x8a3d32,0x4f6b3a,0x9a7a34][Math.floor(R_()*4)];const m=bx(5.4,2.5,2.2,c,x,1.25,z,g);if(vert)m.rotation.y=Math.PI/2;add({x,z,hx:vert?1.15:2.7,hz:vert?2.7:1.15,low:false})};
 const n=7+Math.floor(R_()*4)+Math.min(4,Math.floor((mission-20)/20));let placed=0;
 for(let t=0;t<220&&placed<n;t++){const side=R_(),x=side<.75?r(-44,44):(R_()<.5?-1:1)*r(19,44),z=side<.75?r(-10,44):r(-44,-12),v=R_()<.5,k=R_();
  if(k<.3){if(!ok(x,z,2.6))continue;bagLine(x,z,r(3,4.6),v)}
  else if(k<.45){if(!ok(x,z,3.2))continue;const d=1.6;bagLine(x,z-d,3.4,false);bagLine(x-d,z+.1,2.4,true);bagLine(x+d,z+.1,2.4,true)}
  else if(k<.68){if(!ok(x,z,3))continue;barrier(x,z,2+Math.floor(R_()*3),v)}
  else if(k<.86||!city){if(!ok(x,z,2.4))continue;crates(x,z)}
  else{if(!ok(x,z,3.6))continue;box(x,z,v)}
  placed++}
 g.traverse(o=>{if(o.isMesh){o.castShadow=o.receiveShadow=true}})}
function campSpots(L){const base=L.far?[[-62,-40],[60,-44],[-64,32],[62,36]]:CAMP_SPOTS;if(!genOn())return base;
 const R_=srand(mission*31337),flip=R_()<.5,sw=R_()<.5;let sp=base.map(([x,z])=>[flip?-x:x,z]);if(sw)sp=[sp[2],sp[3],sp[0],sp[1]];
 const nat=new Set([...trees.map(t=>t.c),...rocks.map(r=>r.c)]),clear=(x,z)=>!seaAt({x,z})&&!cov.some(o=>!nat.has(o)&&inside(o,x,z,5));
 return sp.every(q=>clear(q[0],q[1]))?sp:base}

/* ===== التعليم: بيشتغل أول مرة بالمرحلة 1 (أو من زر 🎓). كل خطوة بتختفي لحالها لما تعملها ===== */
let TU={on:false};
const TSTEPS=[
 {ph:0,el:'jump',t:['اضغط «إنزال» لتقفز من الطيارة','Tap “Jump” to jump out of the plane'],done:()=>state!=='drop'||jumped},
 {ph:1,el:'jump',t:['افتح المظلة! اضغط هون قبل ما توصل للأرض','Open your parachute! Tap here before you hit the ground'],done:()=>state!=='fall'},
 {ph:2,el:'joy',dk:['تحرّك بـ W A S D أو الأسهم','Move with W A S D or the arrow keys'],t:['حرّك المقاتل: حط إصبعك هون واسحب','Move: put your thumb here and drag'],start:()=>TU.p0={x:P.position.x,z:P.position.z},done:()=>Math.hypot(P.position.x-TU.p0.x,P.position.z-TU.p0.z)>4},
 {ph:2,el:'fire',dk:['كبسة يسار عالعدو لتطخ عليه (أو Space لأقرب عدو)','Left-click an enemy to shoot it (or Space for the nearest one)'],t:['اضغط مطوّل لتطخ · التصويب أوتوماتيكي عأقرب عدو','Hold to shoot · aiming is automatic'],when:()=>en.some(e=>e.hp>0&&dd(e.g.position,P.position)<22),start:()=>{TU.k0=KILLS;TU.ft=0},done:()=>KILLS>TU.k0||TU.ft>1.5}, /* بتخلص بقتلة أو بثانية ونص طخ (كانت تعلق إذا ما في عدو بالمدى) */
 {ph:2,el:'stance',dk:['C جلوس · Z انبطاح: بيصعّبوا عالعدو يصيبك','C to crouch · Z to go prone: harder for enemies to hit you'],t:['جلوس وانبطاح: بيصعّبوا عالعدو يصيبك · وخلّيك ورا أكياس الرمل لتتخبّى','Crouch or go prone to be harder to hit · stay behind sandbags for cover'],start:()=>TU.s0=P.userData.st||0,done:()=>(P.userData.st||0)!==TU.s0,dur:7},
 {ph:2,el:()=>$('gbomb').style.display==='block'?'gbomb':'lure',t:['باب القاعدة: قرّب لعندو لتفجّره 💣، أو من هون شغّل الطُّعم 📻 لتلهي الحراس','The base gate: walk up to it to blow it 💣, or use the lure 📻 from here to distract the guards'],when:()=>$('breach').style.display==='flex',done:()=>gate.open||!!breach},
 {ph:3,el:'tools',t:['اقرا التلميح فوق (كبسة عليه بتفتحه كامل)، واختار الأداة المناسبة من هون','Read the clue at the top (tap it to open it fully), then pick the right tool here'],dur:7},
 {ph:3,el:'fire',dk:['كبسة يسار أو Space لتستعمل الأداة بمكانك','Left-click or Space to use the tool where you stand'],t:['استعمل الأداة بهالزر بالمكان اللي بتشك فيه','Use the tool with this button where you think the gem is'],dur:6}];
function tutStart(){TU={on:true,i:0,st:0,t:0}}
function tutEnd(skip){TU.on=false;try{localStorage.setItem('mk_tut','1')}catch(e){}sty('tring','display','none');sty('tbub','display','none');if(!skip)toast(tl('🎓 خلص التعليم · بالتوفيق يا بطل!','🎓 Training complete · good luck, soldier!'))}
function tutTick(dt){if(!TU.on)return;const ring=$('tring'),bub=$('tbub');
 const ph=state==='drop'?(jumped?1:0):state==='fall'?1:state==='play'?2:state==='brief'||state==='hunt'?3:-1,off=()=>{ring.style.display=bub.style.display='none'};
 let s=TSTEPS[TU.i];if(!s)return tutEnd();
 if(ph>s.ph){TU.i++;TU.st=0;return}
 if(ph<s.ph||$('ov').style.display==='flex'||(!TU.st&&s.when&&!s.when()))return off();
 if(!TU.st){TU.st=1;TU.t=0;if(s.start)s.start()}TU.t+=dt;if(fb)TU.ft=(TU.ft||0)+dt;
 /* إذا خطوة لاحقة بنفس المرحلة صار وقتها (مثلاً وصلت لباب القاعدة) والخطوة الحالية طوّلت، منروح عليها لحتى ما تفوت */
 if(TU.t>6)for(let k=TU.i+1;k<TSTEPS.length&&TSTEPS[k].ph===s.ph;k++)if(TSTEPS[k].when&&TSTEPS[k].when()){TU.i=k;TU.st=0;return off()}
 if((s.done&&s.done())||(s.dur&&TU.t>s.dur)){TU.i++;TU.st=0;SND.beep(1200);return off()}
 const el=$(typeof s.el==='function'?s.el():s.el);if(!el)return off();let r=el.getBoundingClientRect();const tx=DESK&&s.dk?s.dk:s.t;
 if(r.width<2){if(!(DESK&&s.dk))return off();ring.style.display='none';r={left:innerWidth/2,width:0,top:innerHeight-40,bottom:innerHeight-40}}else{
 ring.style.display='block';ring.style.left=(r.left-8)+'px';ring.style.top=(r.top-8)+'px';ring.style.width=(r.width+16-6)+'px';ring.style.height=(r.height+16-6)+'px'}
 if(bub.style.display!=='block'||bub._i!==TU.i){bub._i=TU.i;bub.querySelector('b').textContent=tl('تعليم','TRAINING')+' · '+(TU.i+1)+'/'+TSTEPS.length;bub.querySelector('span').textContent=tl(tx[0],tx[1]);$('tskip').textContent=tl('تخطّي التعليم','Skip training');bub.style.display='block'}
 const bw=bub.offsetWidth,bh=bub.offsetHeight,cx=Math.min(innerWidth-bw/2-8,Math.max(bw/2+8,r.left+r.width/2)),above=r.top-bh-20>60;
 bub.style.left=(cx-bw/2)+'px';bub.style.top=(above?r.top-bh-20:Math.min(innerHeight-bh-8,r.bottom+20))+'px'}

/* اهتزاز التلفون (أندرويد؛ الآيفون ما بيدعمه بالمتصفح). بينطفى من ⚙️ */
function buzz(p){if(!VIB||muted||!navigator.vibrate)return;try{navigator.vibrate(p)}catch(e){}}
/* وميض أبيض عالعدو لما ينصاب: بنبدّل مواده لحظة بنسخة بيضا مشتركة */
const FLM=new WeakMap();
function flashMat(t){if(Array.isArray(t))return t.map(flashMat);let m=FLM.get(t);if(!m){m=t.clone();if(m.color)m.color.setHex(0xffffff);if(m.emissive)m.emissive.setHex(0xaaaaaa);if(m.map&&m.emissive)m.emissiveMap=m.map;FLM.set(t,m)}return m}
