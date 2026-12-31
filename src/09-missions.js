/* ===== المهمات ===== */
/* ===== المرحلة 100: القمر ===== */
const EARTH_DIR=new THREE.Vector3(-.5,.34,-.8).normalize();
function earthTex(){const c=document.createElement('canvas'),W=512,H=256;c.width=W;c.height=H;const g=c.getContext('2d');
 const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#1d4f9a');gr.addColorStop(.5,'#1e63b8');gr.addColorStop(1,'#1d4f9a');g.fillStyle=gr;g.fillRect(0,0,W,H);
 let s=11;const R=()=>(s=Math.imul(s,1103515245)+12345>>>0)/4294967296;
 const blob=(x,y,r,col)=>{g.fillStyle=col;for(let i=0;i<26;i++){const a=R()*6.28,d=R()*r;g.beginPath();g.ellipse((x+Math.cos(a)*d+W)%W,y+Math.sin(a)*d*.7,r*(.25+R()*.35),r*(.18+R()*.3),R()*3,0,6.28);g.fill()}};
 [[90,80,40],[120,150,34],[250,70,46],[270,150,30],[300,110,26],[400,90,50],[430,170,26],[470,60,22]].forEach(([x,y,r],i)=>{blob(x,y,r,i%3?'#3f7a35':'#5c8a3a');blob(x+8,y+4,r*.5,i%2?'#8a7a4a':'#6f8f3e')});
 g.fillStyle='#f4f8ff';g.fillRect(0,0,W,14);g.fillRect(0,H-16,W,16);
 for(let i=0;i<90;i++){g.fillStyle='rgba(255,255,255,'+(.25+R()*.45)+')';g.beginPath();g.ellipse(R()*W,20+R()*(H-40),10+R()*34,2+R()*5,R()*.6-.3,0,6.28);g.fill()}
 return new THREE.CanvasTexture(c)}
BUILD.moon=B=>{const g=B.g;outcrops(B,10,'rockground',0xa8a8ae);
 const n=1500,pos=new Float32Array(n*3);for(let i=0;i<n;i++){const y=.04+Math.random()*.96,a=Math.random()*6.283,r=Math.sqrt(1-y*y);pos[i*3]=Math.cos(a)*r*260;pos[i*3+1]=y*260;pos[i*3+2]=Math.sin(a)*r*260}
 const sg=new THREE.BufferGeometry();sg.setAttribute('position',new THREE.BufferAttribute(pos,3));g.add(new THREE.Points(sg,new THREE.PointsMaterial({color:0xffffff,size:1.7,sizeAttenuation:false,fog:false})));
 const E=new THREE.Group();E.position.copy(EARTH_DIR).multiplyScalar(240);g.add(E);
 const earth=new THREE.Mesh(new THREE.SphereGeometry(26,40,24),new THREE.MeshLambertMaterial({map:earthTex(),fog:false,emissive:0x0a1430}));earth.rotation.z=.4;E.add(earth);
 E.add(new THREE.Mesh(new THREE.SphereGeometry(28.5,40,24),new THREE.MeshBasicMaterial({color:0x5aa8ff,transparent:true,opacity:.18,side:THREE.BackSide,fog:false,depthWrite:false})));
 const cm=new THREE.MeshLambertMaterial({map:ttex('moon',1,1),color:0xb4b4ba}),cd=new THREE.MeshBasicMaterial({color:0x000000,transparent:true,opacity:.28,depthWrite:false});
 for(let i=0;i<16;i++){const p=findAt(4,68,68);if(!p)continue;const r=rnd(1.6,4.2),ring=new THREE.Mesh(new THREE.TorusGeometry(r,r*.22,6,22),cm);ring.rotation.x=Math.PI/2;ring.scale.z=.45;ring.position.set(p[0],.05,p[1]);g.add(ring);
  const d=new THREE.Mesh(new THREE.CircleGeometry(r*.95,20),cd);d.rotation.x=-Math.PI/2;d.position.set(p[0],.04,p[1]);g.add(d)}
 loadVeh('vehicles/ufo.glb',m=>{const w=fitVeh(m,48,0,'x');w.position.set(0,58,-110);g.add(w);B.ms=w;
  const beam=new THREE.Mesh(new THREE.CylinderGeometry(3,14,58,24,1,true),new THREE.MeshBasicMaterial({color:0x7dff5a,transparent:true,opacity:.1,side:THREE.DoubleSide,depthWrite:false}));beam.position.set(0,29,-110);g.add(beam)});
 loadVeh('vehicles/scitower.glb',m=>{const t=fitVeh(m,34,0,'y');[[-92,-78,.4],[94,-82,-.5],[-98,46,2.2],[96,50,-2.4],[-30,-104,0],[34,-106,.8]].forEach(([x,z,r])=>{const c=t.clone();c.position.set(x,0,z);c.rotation.y=r;g.add(c)})});
 B.up=dt=>{earth.rotation.y+=dt*.03;if(B.ms)B.ms.rotation.y+=dt*.12}};
/* ملكة الفضائيين: تمثال طاير بمحل الزعيم، بتطلق حلقات ليزر */
let QUEENM=null;function loadQueen(cb){if(QUEENM)return cb();(loadQueen.q=loadQueen.q||[]).push(cb);if(loadQueen.l)return;loadQueen.l=1;
 loadVeh('vehicles/queen.glb',m=>{QUEENM=fitVeh(m,3.1,0,'y');QUEENM.traverse(o=>{if(o.isMesh)o.userData.q=1});loadQueen.q.forEach(f=>f());loadQueen.q=[]})}
function makeQueen(e){e.queen=1;e.hp=Math.round(e.hp*1.4);e.qcd=6;e.qt=0;loadQueen(()=>{if(!en.includes(e))return;const q=QUEENM.clone();q.position.y=.9;e.g.add(q);
 const halo=new THREE.Mesh(new THREE.TorusGeometry(1.1,.06,6,32),new THREE.MeshBasicMaterial({color:0x7dff5a,transparent:true,opacity:.75}));halo.rotation.x=Math.PI/2;halo.position.y=.15;halo.userData.q=1;q.add(halo);e.qm=q;e.qh=halo})}
function queenTick(dt){for(const e of en){if(!e.queen||!e.qm)continue;e.qt+=dt;e.g.traverse(o=>{if(o.isMesh&&o.visible&&!o.userData.q)o.visible=false});
 e.qm.position.y=.9+Math.sin(e.qt*2)*.25;e.qh.rotation.z+=dt*2;e.qh.scale.setScalar(1+Math.sin(e.qt*5)*.08);const p=e.g.position;
 if(e.hp<=0){if(!e.qd){e.qd=1;boomAt(p.x,2,p.z,true);spark(p.x,2.5,p.z,0x7dff5a,40,8,1.2,.4);toast(tl('👑 ملكة الفضائيين انهزمت!','👑 The Alien Queen is defeated!'))}continue}
 if(state!=='play')continue;e.qcd-=dt;if(e.qcd<=0&&dd(p,P.position)<45){e.qcd=rnd(5.5,7.5);spark(p.x,2.2,p.z,0x7dff5a,20,5,.6,.3);
  if(!queenTick.w){queenTick.w=1;toast(tl('👑 الملكة بتطلق حلقة ليزر! ابعد أو اقفز','👑 The Queen fires a laser ring! Move away or jump'))}
  for(let k=0;k<12;k++){const a=k/12*Math.PI*2+e.qt;shoot({x:p.x,y:1.4,z:p.z},Math.sin(a),Math.cos(a),false,1,0);const b=bul[bul.length-1];b.pd=5;b.t=2.4}}}}
/* ===== مشهد النهاية: الروبوت بيقعد على كرسي، رجل على رجل، بيتطلّع عالأرض وبيضحك ===== */
let ENDC=null,END=null;
function loadEnd(){if(ENDC||loadEnd.l)return;loadEnd.l=1;fetch('end.json?v=1').then(r=>{if(!r.ok)throw r.status;return r.json()}).then(js=>{ENDC={};for(const k in js)ENDC[k]=THREE.AnimationClip.parse(js[k])}).catch(e=>{console.warn('end',e);loadEnd.l=0})}
function makeChair(){const g=new THREE.Group(),Md=new THREE.MeshLambertMaterial({color:0x26303c}),Mg=new THREE.MeshLambertMaterial({color:0xd9a73a,emissive:0x2a1a00}),Mb=new THREE.MeshBasicMaterial({color:0x3ab8ff});
 const a=(geo,m,x,y,z)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=true;g.add(o);return o};
 a(new THREE.CylinderGeometry(.42,.48,.05,24),Md,0,.025,0);a(new THREE.CylinderGeometry(.07,.16,.4,12),Mg,0,.22,0);a(new THREE.BoxGeometry(.72,.1,.66),Md,0,.45,0);
 const bk=a(new THREE.BoxGeometry(.72,.6,.1),Md,0,.78,-.34);bk.rotation.x=-.15;[-.4,.4].forEach(x=>{a(new THREE.BoxGeometry(.08,.08,.58),Mg,x,.7,0);a(new THREE.BoxGeometry(.06,.22,.06),Mg,x,.58,.2)});
 a(new THREE.BoxGeometry(.74,.025,.025),Mb,0,.51,.33);const st=a(new THREE.BoxGeometry(.05,.45,.02),Mb,0,.8,-.28);st.rotation.x=-.15;a(new THREE.BoxGeometry(.74,.06,.12),Mg,0,1.08,-.39);return g}
function endScene(){state='ending';setScope(false);const u=P.userData;carOut(true);heliOut(true);jetGround();tankOut(true);boatOut(true);
 for(const id of ['heliB','carB','jetB','tankB','boatB'])sty(id,'display','none');document.body.classList.add('cine');
 en.forEach(e=>e.g.visible=false);EH.forEach(h=>h.m.visible=false);
 const face=Math.atan2(EARTH_DIR.x,EARTH_DIR.z);P.position.y=0;pjv=0;P.rotation.set(0,face,0);u.st=0;u.run=0;u.cr=u.cw=u.pr=u.air=0;u.climb=null;
 const ch=makeChair();ch.position.set(P.position.x-Math.sin(face)*.22,0,P.position.z-Math.cos(face)*.22);ch.rotation.y=face;scene.add(ch);END={t:0,ch,face,fl:endFlag(face)};
 (u.guns||[]).forEach(q=>q&&(q.visible=false));u.gun.visible=false;u.flash.visible=false;if(u.wear)u.wear.g.visible=false;
 const S=u.sol;if(S&&ENDC){const C=S.ch>=0&&CHC[S.ch]&&CHC[S.ch].cl,cv=c=>C?C.f(c):c;for(const k in S.A)S.A[k].setEffectiveWeight(0);
  END.a1=S.mx.clipAction(cv(ENDC.SitDown));END.a1.setLoop(THREE.LoopOnce);END.a1.clampWhenFinished=true;END.a2=S.mx.clipAction(cv(ENDC.SitLaughX));END.a1.reset().setEffectiveWeight(1).play();u.endS=1}
 SND.win()}
function endTick(dt){const E=END;E.t+=dt;const t=E.t,p=P.position,f=E.face,fx=Math.sin(f),fz=Math.cos(f);themeTick(dt);anim(P,dt,false);endFlagTick(E,dt);
 if(E.a2&&!E.l&&t>2.0){E.l=1;E.a2.reset().setEffectiveWeight(1).play();E.a1.crossFadeTo(E.a2,.8,false)}
 if(t<6.5)orbit(p.x,p.y+.9,p.z,3.5-t*.1,.14,f+.8-t*.17);
 else{const k=Math.min(1,(t-6.5)/3),e=k*k*(3-2*k),bd=2.2+1.2*e,cy=2.1+.5*e;cam.position.set(p.x-fx*bd+fz*.5,cy,p.z-fz*bd-fx*.5); /* من ورا وفوق: الروبوت تحت والأرض بالسما */
  cam.lookAt(p.x+fx*20,cy-2.2*(1-e)+.6*e,p.z+fz*20)}
 if(t>12.5&&!E.shown){E.shown=1;document.body.classList.remove('cine');
  const out=()=>{if(E.a1)E.a1.stop();if(E.a2)E.a2.stop();P.userData.endS=0;scene.remove(E.ch);if(E.fl)scene.remove(E.fl.g);state='menu'};
  show(tl('🏆 انتصرت على الغزو الفضائي!','🏆 You defeated the alien invasion!'),endStats(),tl('🏠 القائمة الرئيسية','🏠 Main menu'),()=>{out();intro()});
  const ng=$('ngbtn');if(ng)ng.addEventListener('pointerdown',ev=>{ev.preventDefault();ev.stopPropagation();out();ngStart()})}}
/* علم القمر: بيطلع من الأرض جنب الكرسي وبيرفرف */
function endFlag(face){const g=new THREE.Group(),c=document.createElement('canvas');c.width=128;c.height=80;const x=c.getContext('2d');
 x.fillStyle='#14204a';x.fillRect(0,0,128,80);x.fillStyle='#ffc23a';x.fillRect(0,0,128,10);x.fillRect(0,70,128,10);x.beginPath();x.arc(64,40,19,0,6.283);x.fill();x.fillStyle='#14204a';x.beginPath();x.arc(73,34,16,0,6.283);x.fill();
 const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;const geo=new THREE.PlaneGeometry(1.3,.8,14,6);geo.translate(.65,0,0);
 const cl=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({map:t,side:THREE.DoubleSide}));cl.position.y=2.1;g.add(cl);
 const pole=new THREE.Mesh(new THREE.CylinderGeometry(.035,.035,2.6,8),new THREE.MeshLambertMaterial({color:0xd8dde4}));pole.position.y=1.3;g.add(pole);
 const tip=new THREE.Mesh(new THREE.SphereGeometry(.07,10,8),new THREE.MeshLambertMaterial({color:0xffc23a}));tip.position.y=2.62;g.add(tip);
 const ya=face+.8-1.1+Math.PI+.45; /* ورا الروبوت من جهة الكاميرا (بنص لفّتها) لحتى يبيّن بالصورة */g.position.set(P.position.x+Math.sin(ya)*2.8,0,P.position.z+Math.cos(ya)*2.8);g.rotation.y=ya+Math.PI;g.scale.set(.85,.01,.85);scene.add(g);
 return {g,cl,b:Float32Array.from(geo.attributes.position.array)}}
function endFlagTick(E,dt){const F=E.fl;if(!F)return;const t=E.t,k=Math.min(1,t/1.2);F.g.scale.y=.85*(.01+.99*(1-Math.pow(1-k,3)));
 const a=F.cl.geometry.attributes.position,b=F.b;for(let i=0;i<a.count;i++){const x=b[i*3];a.array[i*3+2]=Math.sin(x*4-t*5)*.09*x}a.needsUpdate=true;F.cl.geometry.computeVertexNormals()}
/* شاشة النهاية: إحصائياتك كلها، وزر لعبة جديدة+ */
function endStats(){let st=0;for(let m=1;m<=LV.length;m++)st+=STARS[m]||0;const fm=n=>Math.round(n).toLocaleString('en-US');
 const row=(i,a,v)=>'<div class="esr"><i>'+i+'</i><span>'+a+'</span><b dir="ltr">'+v+'</b></div>';
 return '<div class="estat"><p>'+tl('🤖 الروبوت الذهبي خلّص المهمة الأخيرة، والأرض بأمان… وهو قاعد يتفرّج عليها ويضحك 😂','🤖 The Golden Robot finished the final mission. Earth is safe… and he sits there watching it, laughing 😂')+'</p>'+
  row('⭐',tl('النجوم','Stars'),st+' / '+LV.length*3)+row('💀',tl('الأعداء يلي قتلتهن','Enemies defeated'),fm(KILLS))+row('💵',tl('المصاري يلي جمعتها','Money earned'),fm(EARN))+
  row('🗼',tl('طوابق البرج','Tower floors'),twLayers()+' / '+TW_N)+(NGP>0?row('💎',tl('لعبة جديدة+','New Game+'),NGP):'')+
  '<p>'+tl('شكراً إنك لعبت هروب للقمر 🌕❤️','Thanks for playing Moon Escape 🌕❤️')+'</p>'+
  '<button id="ngbtn">💎 '+tl('لعبة جديدة+ '+(NGP+1),'New Game+ '+(NGP+1))+'<small>'+tl('من المرحلة 1 · الأعداء أقوى · بتضل أسلحتك وقدراتك ومصاريك · طوابق البرج بتصير ألماس','From level 1 · stronger enemies · keep your weapons, perks and money · tower floors turn to diamond')+'</small></button></div>'}
function ngStart(){NGP++;TOP=1;CUR=1;mission=1;UNL=false;save();state='menu';intro();toast('💎 '+tl('لعبة جديدة+ '+NGP+' بلّشت! الأعداء أقوى '+Math.round(Math.min(5,NGP)*20)+'%','New Game+ '+NGP+' started! Enemies are '+Math.round(Math.min(5,NGP)*20)+'% stronger'),4000)}
/* تنظيف ذاكرة كرت الشاشة: كل شي انشال من المشهد مع بداية المرحلة منحرّر هيكله العظمي (تكستشر العظام)
   والأشكال اللي ما عاد حدا عم يستعملها. بلا هيك الذاكرة بتكبر مع كل مرحلة وبيتقل الموبايل */
function gpuSweep(before){const on=new Set(),live=new Set();scene.traverse(o=>{on.add(o);if(o.geometry)live.add(o.geometry)});
 for(const o of before){if(on.has(o))continue;if(o.isSkinnedMesh&&o.skeleton&&o.skeleton.boneTexture)o.skeleton.dispose();if(o.geometry&&!live.has(o.geometry)&&!o.geometry.userData.keep)o.geometry.dispose()}}
function startMission(live){if(live!==true)fadeIn();if(DESK){let kk=0;try{kk=localStorage.getItem('mk_keys')}catch(e){}if(!kk){try{localStorage.setItem('mk_keys','1')}catch(e){}setTimeout(()=>keysShow(10000),600)}}if(CINE)cineEnd();menuMoon(false);if(mission===99)try{spaceLoad()}catch(e){}if(mission===1&&!TU.on){let d=0;try{d=localStorage.getItem('mk_tut')}catch(e){}if(!d)tutStart()}const _gs=[];scene.traverse(o=>_gs.push(o));try{startMission0()}finally{gpuSweep(_gs)}}
function startMission0(){
 CG.call('game','gameplayStart');P.userData.dying=false;P.visible=true;if(P.userData.climb){P.userData.climb=null;P.userData.gun.visible=true}P.rotation.order='XYZ';
 en.forEach(e=>{if(e.laser)scene.remove(e.laser)});[...en.map(e=>e.g),...dead.filter(e=>e.g!==P).map(e=>e.g),...[bul,coins,crates,fxs,meds].flatMap(a=>a.map(o=>o.m))].forEach(o=>scene.remove(o));
 en.length=dead.length=bul.length=coins.length=crates.length=fxs.length=meds.length=0;if(breach){scene.remove(breach.m);breach=null}if(base)scene.remove(base);if(plane){scene.remove(plane);plane=null;engineStop()}if(chute)scene.remove(chute);if(hole){scene.remove(hole.m);hole=null}smashReset();evClear();trvClear();nxClear();clearSky();P.rotation.x=P.rotation.z=0;
 resetHunt();closeGate();twClear();TW=null;trClear();carClear();horseClear();gliderClear();heliClear();jetClear();tankClear();seaClear();if(!isTower())TWCP=0;
 base=new THREE.Group();
 bx(9,4,9,M_conc,0,2,0,base);bx(10,.5,10,0x5a3028,0,4.25,0,base);bx(2,2.6,.2,0x1d1d1d,0,1.3,4.55,base);
 [-2.8,2.8].forEach(x=>bx(1.4,.6,.2,0x15242e,x,2.4,4.55,base));
 bx(2.2,7,2.2,M_conc,3,3.5,3,base);bx(3,1.2,3,0x4a5236,3,7.6,3,base);bx(3.4,.25,3.4,0x333a26,3,8.4,3,base);
 cyl(.07,.07,5,0x222222,-3.5,7,-3,base);bx(1.8,1,.06,0xa82822,-2.6,9,-3,base);
 base.position.set(0,0,-30);base.hp=base.max=60+30*ML();scene.add(base);
 hp=MAXHP();wi=0;setScope(false);MS={k:{},rush:0,snipFar:0,stealth:0,boss:0,t:0,minHp:1,won:false,side:0};cd=0;shotT=9;covered=false;P.userData.st=0;P.userData.gun.visible=true;pjv=0;P.position.set(0,24,DZ);P.rotation.y=Math.PI;P.visible=false;fx=0;fz=-1;state='drop';T=0;spawnT=2;crateT=6;
 jumped=false;camYaw=CAM0.yaw;camPitch=CAM0.pitch;camDist=CAM0.dist;camSet=false;
 chute=null;if(!isTower()&&!isTrain()){plane=makePlane();plane.position.set(-48,55,DZ);scene.add(plane);engineStart();$('jump').textContent='🪂 إنزال'}
 /* عدد محدد لكل مرحلة: 8 ثم +3، منهم 4 حراس على السور */
 if(!isTower()&&!isTrain()){total=Math.min(14,8+2*(mission-1)); /* سقف لعدد الأعداء جوا القلعة لحتى ما يتقل عالموبايل */{const rest=total-4,out=Math.floor(rest/2);for(let i=0;i<4;i++)spawnEnemy('guard',i);for(let i=0;i<out;i++)spawnEnemy(fieldKind(i));for(let i=0;i<rest-out;i++)spawnEnemy('yard',i)}
 medBag(14,-5)} /* كيس دم واحد بس بالخريطة */
 P.userData.endS=0;document.body.classList.remove('cine','inmenu');if(mission>=100)loadEnd();setupLevel();if(mission>=5&&!isTower()&&!isTrain()){let x=-14,z=-3,i=0;do{x=rnd(-20,20);z=rnd(-8,6)}while(!free(x,z,.8)&&++i<60);vest(x,z)} /* درع واحد بالخريطة */if(mission>=13)loadHeli();if(vehOK('car',15))spawnCar();if(vehOK('horse',21))spawnHorse();if(vehOK('glider',31))spawnGlider();if(vehOK('heli',17))spawnHeli();if(vehOK('tank',19)){loadTank();spawnTank()}if(lvl().naval&&mission<=LV.length){loadSea();seaSpawn()}if(!isTower()&&!isTrain()&&(vehOK('jet',18)||lvl().ehel)){loadAir();if(vehOK('jet',18))spawnJet();if(lvl().ehel)spawnEH(lvl().ehel)}{const o=OWN(),nw=o.find(i=>W[i].lv===mission);wi=nw!==undefined?nw:o[o.length-1];fitGuns(P)}loadChar(wantChar());save();
 nxSetup();if(mission>=22){loadTruck();if(themeOf(mission)==='coast'&&!SEAM.boat&&!loadSea.l&&!evStart.b){evStart.b=1;loadVeh('vehicles/speedboat.glb',m=>{if(!SEAM.boat)SEAM.boat=fitVeh(m,7,0,'z')})}}
 hqStop();setTimeout(()=>{if(state==='play'||state==='fall'||state==='drop'||state==='evin'){const nw=W.find(w=>w.lv===mission);if(nw&&mission>1)toast('🔫 سلاح جديد: '+nw.n+(nw.zoom?' (زر 🔭 للسكوب)':''),4500);if(typeof TU!=='undefined'&&TU.on)toast('🎯 '+goal(mission).t,5500);else hqBrief()}},mission===1?2600:1400);
 $('on').textContent='المهمة '+mission+': '+NAMES[(mission-1)%3];$('bf').style.width='100%';hide();hud();if(isTower())startTower();else if(isTrain())startTrain();else toast(mission===1?'✈️ اضغط «إنزال» لتقفز':'المرحلة '+mission+(WX?' · '+tl(WXS[WX].n[0],WXS[WX].n[1]):'')+(window.NODROP?'':' · ✈️ اضغط «إنزال»'))
}
/* بطاقة الفوز: أرقام بمربعات، شرط المرحلة بشريط تقدّم، وسطر للمرحلة الجاية */
/* النجوم التلاتة: الفوز، المهمة الجانبية (أو السرعة بالمراحل اللي ما فيها بيت)، والصحة فوق النص */
function starRows(){const sd=sideOn(mission),sf=!sd&&fireSide(mission);return[[1,tl('خلّصت المهمة','Mission done')],[sd||sf?MS.side:MS.t<180+phExtra()?1:0,sd?tl('📜 خريطة العدو','📜 Enemy map'):sf?tl('🔥 لهّيت 3 أعداء بالنار','🔥 Distracted 3 enemies with fire'):(m=>tl('⏱️ بأقل من '+m+' دقايق','⏱️ Under '+m+' minutes'))(Math.round((180+phExtra())/60))],[MS.minHp>=.5?1:0,tl('❤️ صحتك ما نزلت عن النص','❤️ Health stayed above half')]]}
/* ===== لوحة الأرقام القياسية (محلية على هالجهاز؛ الأونلاين لما يجي حساب Supabase) ===== */
let REC;try{REC=JSON.parse(localStorage.getItem('mk_rec')||'null')}catch(e){}REC=REC||{t:{},k:{},wins:0,maxK:0,maxKm:0};
function recSave(){try{localStorage.setItem('mk_rec',JSON.stringify(REC))}catch(e){}}
/* بيرجع شو الأرقام اللي انكسرت بهالفوز */
function recWin(t){const out=[],m=mission,kc=MS.kc||0;REC.wins++;
 if(REC.t[m]!=null&&t<REC.t[m])out.push(tl('⏱️ أسرع وقت للمرحلة ','⏱️ Fastest time on level ')+m+': '+t+tl('ث','s')+' ('+tl('كان ','was ')+REC.t[m]+')');
 if(REC.t[m]==null||t<REC.t[m])REC.t[m]=t;
 if(REC.k[m]!=null&&kc>REC.k[m])out.push(tl('💀 أكتر قتلى بالمرحلة ','💀 Most kills on level ')+m+': '+kc);
 if(REC.k[m]==null||kc>REC.k[m])REC.k[m]=kc;
 if(kc>REC.maxK&&REC.wins>1)out.push(tl('🔥 أعلى قتلى بمرحلة وحدة: ','🔥 Most kills in one level: ')+kc);
 if(kc>REC.maxK){REC.maxK=kc;REC.maxKm=m}
 recSave();return out}
function recHTML(){const ts=Object.entries(REC.t).map(([m,t])=>[+m,t]).sort((a,b)=>b[0]-a[0]).slice(0,12),st=Object.values(STARS).reduce((a,b)=>a+b,0),lg=loginDays().L;
 const tile=(v,k)=>'<div><b>'+v+'</b><small>'+k+'</small></div>';
 return '<div dir="'+(LANG==='en'?'ltr':'rtl')+'"><div class="rw rec">'+tile(Math.max(0,...Object.keys(STARS).map(Number).filter(m=>STARS[m]>0)),tl('أعلى مرحلة','Top level'))+tile(st+'★',tl('النجوم','Stars'))+tile(KILLS,tl('القتلى','Kills'))+tile(REC.maxK,tl('أكتر قتلى بمرحلة','Best kills/level'))+tile(REC.wins,tl('انتصارات','Wins'))+tile((lg.n||0)+'🔥',tl('أيام ورا بعض','Login streak'))+'</div>'
  +(ts.length?'<div class="rtab"><div class="rh"><span>'+tl('المرحلة','Level')+'</span><span>⏱️ '+tl('أسرع وقت','Best time')+'</span><span>💀 '+tl('أكتر قتلى','Most kills')+'</span><span>★</span></div>'+ts.map(([m,t])=>'<div><span>'+m+'</span><span>'+Math.floor(t/60)+':'+String(t%60).padStart(2,'0')+'</span><span>'+(REC.k[m]||0)+'</span><span>'+'★'.repeat(STARS[m]||0)+'</span></div>').join('')+'</div>':'<p>'+tl('خلّص مرحلة لتبلّش أرقامك','Finish a level to start your records')+'</p>')
  +'<p class="rnote">'+tl('🌍 لوحة العالم (أونلاين) جاية قريباً','🌍 Online world board coming soon')+'</p></div>'}
function winHTML(c,g,t,up){const sr=starRows(),ns=sr.filter(r=>r[0]).length;STARS[mission]=Math.max(STARS[mission]||0,ns);
 const cbn=chapBonus().map(([ch,a,b])=>'<div class="newrec">🎁 '+tl('الجبهة '+ch+' كاملة ⭐30/30','Chapter '+ch+' complete ⭐30/30')+'<small>🔓 '+tl('انفتحت المراحل '+a+'–'+b,'Unlocked levels '+a+'–'+b)+'</small></div>').join('');if(cbn)setTimeout(()=>{if(!play('record',.9))SND.win()},1600);
 const stars='<div class="stars">'+sr.map(r=>'<i class="'+(r[0]?'on':'')+'">★</i>').join('')+'</div>'+(ns<3?'<div class="srow">'+sr.filter(r=>!r[0]).map(r=>'<span>✗ '+r[1]+'</span>').join('')+'</div>':'');const rq=reqRows(mission).filter(r=>!r[0]).map(([o,x,h,w])=>'<div class="rq'+(o?' ok':'')+'"><span>'+(o?'✅ ':'🎯 ')+x.replace(/^🎯 /,'')+'</span>'+(w>1?'<i class="pb"><i style="width:'+Math.min(100,h/w*100)+'%"></i></i><em>'+Math.min(h,w)+'/'+w+'</em>':'')+'</div>').join('');
 const L=lvl(mission+1),nx=up?'<div class="nx">🔓 '+tl('المرحلة ','Level ')+(mission+1)+': <b>'+L.f+'</b></div>':'<div class="nx lock">🔒 '+tl('كمّل الشرط لتنفتح المرحلة الجاية','Complete the objective to unlock the next level')+'</div>';
 const tile=(v,k)=>'<div><b'+(/^\+?\d+$/.test(v)?' data-cu="'+v+'"':'')+'>'+v+'</b><small>'+k+'</small></div>';
 return stars+cbn+(window._RB&&_RB.length?'<div class="newrec">🏆 '+tl('رقم قياسي جديد!','New record!')+'<small>'+_RB.join('<br>')+'</small></div>':'')+'<div class="rw">'+tile('+'+c,ico('cash'))+tile('+'+g,ico('coin'))+tile(gems,ico('gem'))+tile(t+tl('ث','s'),'⏱️')+'</div>'+rq+nx}
/* أصوات النجوم + عدّاد الأرقام بشاشة الفوز */
function winFx(){const on=[...document.querySelectorAll('#op .stars i')].map(i=>i.classList.contains('on'));on.forEach((o,i)=>{if(o)setTimeout(()=>{if(state!=='menu')tone(660+i*220,990+i*260,.16,.09,'triangle')},520+i*300)});
 for(const b of document.querySelectorAll('#op [data-cu]')){const s=b.dataset.cu,plus=s[0]==='+',n=+s.replace('+',''),t0=performance.now()+1150;b.textContent=(plus?'+':'')+0;
  const st=()=>{const k=clamp((performance.now()-t0)/700,0,1),e=1-Math.pow(1-k,3);b.textContent=(plus?'+':'')+Math.round(n*e);if(k<1&&b.isConnected)requestAnimationFrame(st)};requestAnimationFrame(st)}}
function win(){MS.won=true;hqStop();setTimeout(()=>hqSay('e_win',false),1400);const RB=window._RB=recWin(Math.round(H.time));if(RB.length)setTimeout(()=>{if(!play('record',.9))SND.win()},900);if(DTH[mission]){delete DTH[mission];try{localStorage.setItem('mk_dth',JSON.stringify(DTH))}catch(e){}}const c=150*mission,g=3*mission,t=Math.round(H.time),bonus=Math.max(5,30-Math.floor(t/6));{const ns=starRows().filter(r=>r[0]).length;dayAdd('win',1);dayAdd('star3',ns===3?1:0);dayAdd('fast',MS.t<120+phExtra()?1:0);dayAdd('hp',MS.minHp>=.5?1:0)}cash+=Math.round(c*pkM('cash',.15));gold+=g+bonus;gems++;hud();const up=UNL=reqOk(mission);if(up&&NGP>0)NGD[mission]=NGP;if(up)TOP=Math.max(TOP,mission+1);loadChar(up?chOf(mission+1):wantChar());if(up)TWCP=0;SND.win();setUV(false);toolUI();
 if(mission>=100&&ENDC){save();CG.call('game','gameplayStop');endScene();return}
 show('✅ '+tl('تمت المهمة ','Mission complete ')+mission,winHTML(c,g+bonus,t,up),up?'تابع للمرحلة التالية 🕳️':'عيد المرحلة 🔁',()=>twAfterWin(openPortal));winFx();save();offerShop(false);offerDouble(c,g+bonus);CG.call('game','gameplayStop');CG.call('game','happytime')}
/* ===== الانتقال بين المراحل: حفرة ثم سقوط من السماء وفتح المظلة ===== */
let hole=null,sky=[],vfall=0,windT=0;
const intoHole=()=>{if(!hole||!UNL||P.userData.climb||dd(P.position,hole.m.position)>=1.5)return false;setScope(false);state='dive';T=0;SND.chute();return true};
function holeSpot(){const p=P.position;for(let r=5;r<30;r+=1)for(let k=0;k<16;k++){const a=k*Math.PI/8+Math.PI,x=p.x+Math.sin(a)*r,z=p.z+Math.cos(a)*r;
  if(Math.abs(x)>38||Math.abs(z)>38||inFort({x,z})!==inFort(p))continue;const q={x,y:0,z};push(q,2);if(Math.hypot(q.x-x,q.z-z)<.01)return{x,z}}return{x:0,z:12}}
/* live = الشرط كمل بنص المعركة: الحفرة بتطلع والقتال بيكمّل */
function openPortal(live){if(isTower()&&live===true)return; /* العمارة: الهليكوبتر بتاخدك بعد شاشة الفوز، ما في حفرة */
 if(isTrain()){sty('trnB','display','none');if(live===true)return;hide();if(TRN&&TRN.drive){TRN.drive=0;try{engineStop()}catch(e){}}if(!UNL){startMission();return}if(TRN&&trNextOK()){trRide();return}mission++;UNL=false;state='adwait';CG.ad('midgame',()=>startMission());return} /* القطار بعيد عن الخريطة: ما في حفرة، بتنتقل دغري للمرحلة الجاية */
 if(evacOK()&&!(TW&&TW.heli)){if(live!==true){hide();state='portal'}if(EV){toast(tl('🟢 المركبة لسّا ناطرتك عند الدخان الأخضر','🟢 Your ride is still waiting at the green smoke'));return}evStart();$('on').textContent=tl('🟢 روح عالدخان الأخضر للمرحلة الجاية','🟢 Head to the green smoke for the next level');$('bf').style.width='0%';return}
 if(TW&&TW.heli&&live!==true){hide();if(!UNL){startMission();return}state='hfly';T=0;P.visible=false;try{engineStart()}catch(e){}toast(tl('🚁 ركبت الهليكوبتر... يلّا عالمرحلة الجاية','🚁 You boarded the helicopter... on to the next level'));return} /* العمارة: الهليكوبتر بتاخدك، ما في حفرة */
 if(live!==true){hide();state='portal'}if(hole){toolUI();toast('🕳️ الحفرة لسّا ناطرتك');return}const q=holeSpot(),m=new THREE.Group(),flat=(r,h,c,y,o)=>{const k=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,24),new THREE.MeshBasicMaterial({color:c,transparent:o<1,opacity:o,depthWrite:o>=1}));k.position.y=y;m.add(k);return k};
 flat(1.6,.04,0x3a2a18,.03,1);flat(1.35,.04,0x060409,.06,1);const glow=flat(.75,.02,0x6b3fd0,.09,.7),beam=flat(1.05,7,0xa98bff,3.5,.16);
 for(let i=0;i<14;i++){const a=i*Math.PI/7;bx(rnd(.35,.6),rnd(.2,.4),rnd(.35,.55),0x6e6a60,Math.sin(a)*1.6,.12,Math.cos(a)*1.6,m).rotation.y=a+rnd(-.4,.4)}
 m.position.set(q.x,0,q.z);scene.add(m);hole={m,glow,beam,t:0};
 $('on').textContent='🕳️ ارمِ حالك بالحفرة للمرحلة التالية';$('bf').style.width='0%';toolUI();toast('🕳️ ظهرت حفرة قريبة منك')}
function clearSky(){sky.forEach(o=>scene.remove(o));sky.length=0}
function startFall(){P.visible=true;P.position.set(rnd(-18,18),58,DZ);vfall=4;windT=0;state='fall';toast('🪂 افتح المظلة قبل ما توصل للأرض!');
 const M=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.5,depthWrite:false});
 for(let i=0;i<26;i++){const c=new THREE.Mesh(new THREE.SphereGeometry(rnd(.8,2.2),8,6),M),a=rnd(0,6.28),r=rnd(5,16);c.position.set(P.position.x+Math.sin(a)*r,rnd(14,52),22+Math.cos(a)*r*.7-5);c.scale.y=.45;scene.add(c);sky.push(c)}
 $('jump').textContent='🪂 افتح المظلة';toast('🕳️ عم تسقط! افتح المظلة')}
function openChute(){if(state!=='fall')return;if(P.position.y<1.5){toast('⚠️ متأخر! ما في وقت للمظلة');return}state='drop';jumped=true;T=0;$('jump').style.display='none';$('jump').classList.remove('warn');P.rotation.x=P.rotation.z=0;
 chute=makeChute();chute.position.copy(P.position);scene.add(chute);SND.chute()}
function lose(){DTH[mission]=(DTH[mission]||0)+1;try{localStorage.setItem('mk_dth',JSON.stringify(DTH))}catch(e){}if(DTH[mission]===2)setTimeout(()=>toast(tl('🫡 خففنا الصعوبة شوي بهالمرحلة','🫡 We made this level a bit easier'),3500),3800);carOut(true);horseOut(true);heliOut(true);jetGround();tankOut(true);boatOut(true);sty('heliB','display','none');sty('carB','display','none');state='over';fb=false;covered=false;{const u=P.userData;u.climb=null;u.st=0;u.pr=u.cw=0;u.body.rotation.x=0;u.body.position.z=0}kill(P,true);SND.lose();setTimeout(()=>{if(state==='over'){show('❌ فشلت المهمة','سقط المقاتل. قوّي حالك من المتجر وجرّب مرة تانية.','إعادة المحاولة',startMission);save();offerShop(false);offerRevive();CG.call('game','gameplayStop')}},P.userData.sol&&P.userData.sol.D?Math.min(3300,P.userData.sol.D.getClip().duration*800):1400)}

