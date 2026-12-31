/* ===== مرحلة العمارة المهجورة: 12 طابق. كل طابق بينبنى لما توصله (الفيزيا كلها على ارتفاع 0)، والمدينة برّا الشبابيك بتنزل لتحت كل ما تطلع ===== */
const TWZ=600,TWF=12,TWH=3.4,TWX=16,TWD=12;
let TW=null,TWCP=0; /* TWCP: نقطة حفظ {m,f} إذا متت وعدت نفس المرحلة */
const isTower=()=>mission<=LV.length&&!!LV[mission-1].tower;
const M_tfloor=new THREE.MeshLambertMaterial({map:T_conc,color:0x9a958b}),M_troof=new THREE.MeshLambertMaterial({color:0x55524d});
const M_go=new THREE.MeshBasicMaterial({color:0x3dff7a}),M_stop=new THREE.MeshBasicMaterial({color:0xff3b30});
const winTex=tex(128,(g,s)=>{g.fillStyle='#5b5e62';g.fillRect(0,0,s,s);for(let y=0;y<2;y++)for(let x=0;x<4;x++){g.fillStyle=['#1a1c1f','#2d3a44','#3d4c57','#23272b'][Math.floor(Math.random()*4)];g.fillRect(x*32+6,y*64+10,20,40)}},1,1);
const padTex=tex(128,(g,s)=>{g.fillStyle='#3b3d40';g.fillRect(0,0,s,s);g.strokeStyle='#e8c21a';g.lineWidth=7;g.beginPath();g.arc(64,64,54,0,7);g.stroke();g.fillStyle='#f2f2f2';g.fillRect(38,30,13,68);g.fillRect(77,30,13,68);g.fillRect(38,57,52,13)},1,1);
const FADE=document.createElement('div');FADE.style.cssText='position:fixed;inset:0;background:#000;opacity:0;pointer-events:none;z-index:6';document.body.appendChild(FADE);
/* المدينة تحت: أرض وطرقات وأبنية حوالين العمارة */
BUILD.tower=B=>{const g=B.g;g.position.z=TWZ;
 const gr=new THREE.Mesh(new THREE.PlaneGeometry(520,520),new THREE.MeshLambertMaterial({color:0x5f5c55}));gr.rotation.x=-Math.PI/2;g.add(gr);
 for(const [w,d,x,z] of [[520,10,0,22],[520,10,0,-34],[10,520,-30,0],[10,520,30,0]]){const r=new THREE.Mesh(new THREE.PlaneGeometry(w,d),new THREE.MeshLambertMaterial({color:0x2e2e30}));r.rotation.x=-Math.PI/2;r.position.set(x,.06,z);g.add(r)}
 const t=winTex.clone();t.needsUpdate=true;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(2,5);
 const n=110,m=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),new THREE.MeshLambertMaterial({map:t}),n),c=new THREE.Color();let k=0;
 for(let i=0;i<400&&k<n;i++){const a=Math.random()*TAU,r=rnd(36,150),x=Math.sin(a)*r,z=Math.cos(a)*r;if([22,-34].some(q=>Math.abs(z-q)<11)||[-30,30].some(q=>Math.abs(x-q)<11))continue;
  const w=rnd(8,16),d=rnd(8,16),h=rnd(10,62);dum.position.set(x,h/2,z);dum.rotation.set(0,0,0);dum.scale.set(w,h,d);dum.updateMatrix();m.setMatrixAt(k,dum.matrix);c.setHSL(.08,rnd(.02,.12),rnd(.42,.72));m.setColorAt(k,c);k++}
 m.count=k;m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true;g.add(m)};
function twClear(){if(!TW)return;for(const o of TW.objs)scene.remove(o);for(const c of TW.cv){const i=cov.indexOf(c);if(i>=0)cov.splice(i,1)}TW.objs=[];TW.cv=[];FORTM=null}
const twEntry=f=>f===1?{x:0,z:9}:{x:((f-1)%2?1:-1)*12,z:-6.1};
function buildFloor(f){twClear();const t=TW,G=new THREE.Group();G.position.z=TWZ;scene.add(G);t.objs.push(G);t.f=f;t.open=false;t.gem=null;MS.floor=Math.max(MS.floor||0,f-1);
 const R=(s=>()=>((s=Math.imul(s,1103515245)+12345>>>0)/4294967296))(f*7919+13),rr=(a,b)=>a+(b-a)*R(),roof=f===TWF,ent=twEntry(f);t.ex=roof?0:(f%2?1:-1)*12;
 const C=(x,z,hx,hz,low,h)=>{const c={x,z:z+TWZ,hx,hz,low:!!low};if(h)c.h=h;cov.push(c);t.cv.push(c);return c},
  hit=(x,z,pad)=>t.cv.some(o=>inside(o,x,z+TWZ,pad));
 bx(33,.3,25,roof?M_troof:M_tfloor,0,-.15,0,G);
 /* الحيطان برّا: سميكة لحتى ما ينطلع منها ولا تنتسلق */
 C(0,-TWD-.3,TWX+1,.7);C(0,TWD+.3,TWX+1,.7);C(-TWX-.3,0,.7,TWD+1);C(TWX+.3,0,.7,TWD+1);
 const ph=roof?.9:1.1;bx(32.8,ph,.4,M_fort,0,ph/2,-TWD+.2,G);bx(32.8,ph,.4,M_fort,0,ph/2,TWD-.2,G);bx(.4,ph,24.4,M_fort,-TWX+.2,ph/2,0,G);bx(.4,ph,24.4,M_fort,TWX-.2,ph/2,0,G);
 if(!roof){for(let x=-TWX+.4;x<=TWX;x+=4){bx(.8,TWH,.8,M_fort,x,TWH/2,-TWD+.4,G);bx(.8,TWH,.8,M_fort,x,TWH/2,TWD-.4,G)}
  for(let z=-TWD+4.4;z<TWD-1;z+=4){bx(.8,TWH,.8,M_fort,-TWX+.4,TWH/2,z,G);bx(.8,TWH,.8,M_fort,TWX-.4,TWH/2,z,G)}
  bx(32.8,.6,.4,M_fort,0,TWH-.3,-TWD+.2,G);bx(.4,.6,24.4,M_fort,-TWX+.2,TWH-.3,0,G);bx(.4,.6,24.4,M_fort,TWX-.2,TWH-.3,0,G)}
 /* واجهة الطوابق اللي تحتك، والمدينة بتنزل لتحت */
 if(f>1){const h=(f-1)*TWH,tx=winTex.clone();tx.needsUpdate=true;tx.wrapS=tx.wrapT=THREE.RepeatWrapping;tx.repeat.set(8,f-1);
  const fa=new THREE.Mesh(new THREE.BoxGeometry(33.4,h,25.4),new THREE.MeshLambertMaterial({map:tx}));fa.position.y=-h/2-.31;G.add(fa)}
 if(THB.tower)THB.tower.g.position.y=-(f-1)*TWH-.35;
 if(!roof){
  for(const x of [-8,0,8])for(const z of [-3.5,3.5]){bx(.9,TWH,.9,M_fort,x,TWH/2,z,G);C(x,z,.45,.45)}
  /* حيط طولاني بنصّه بوابين، وحيط عرضاني ببوابة */
  const vx=(R()<.5?-1:1)*rr(3.6,6.2),gaps=new Set();while(gaps.size<2)gaps.add(Math.floor(R()*12));const low=Math.floor(R()*12);
  for(let i=0;i<12;i++){const z=-11+i*2;if(gaps.has(i)||Math.abs(z+3.5)<1.2&&false)continue;if(i===low){bx(.7,.6,1.8,0x6b665e,vx,.3,z,G);C(vx,z,.35,.9,true);continue}bx(.4,2.4,2,M_fort,vx,1.2,z,G);C(vx,z,.2,1,false,2.4)}
  const hz=(R()<.5?-1:1)*rr(.6,1.8),sd=-Math.sign(vx),x0=vx+sd*1,x1=sd*15.6,ng=Math.floor(R()*4);
  for(let i=0,x=x0;sd>0?x<x1:x>x1;i++,x+=sd*2){if(i===ng||Math.abs(x)%8<1.2||Math.abs(Math.abs(x)-8)<1.2)continue;bx(2,2.4,.4,M_fort,x,1.2,hz,G);C(x,hz,1,.2,false,2.4)}
  /* الدرج لفوق */
  const ex=t.ex,sg=Math.sign(ex);for(let i=0;i<7;i++){const h=(i+1)*.48;bx(3.2,h,.66,0x77736b,ex,h/2,-7.3-i*.66,G)}
  bx(.3,2.4,4.8,M_fort,ex-sg*1.8,1.2,-9.2,G);C(ex-sg*1.8,-9.2,.15,2.4,false,2.4);
  t.arrow=new THREE.Mesh(new THREE.ConeGeometry(.45,.9,4),M_stop);t.arrow.rotation.x=Math.PI;t.arrow.position.set(ex,3,-8.6);G.add(t.arrow)}
 else{t.arrow=null;const pad=new THREE.Mesh(new THREE.PlaneGeometry(7,7),new THREE.MeshLambertMaterial({map:padTex}));pad.rotation.x=-Math.PI/2;pad.position.set(0,.02,-4);G.add(pad);t.pad={x:0,z:-4};
  for(const [x,z] of [[-10,-7],[10,4],[-9,6]]){bx(2.2,1.2,1.6,0x9a9c9e,x,.6,z,G);bx(1.2,.1,1.2,0x55595c,x,1.25,z,G);C(x,z,1.1,.8,true)}
  for(const [x,z] of [[11,-8],[-12.5,0]]){cyl(1.3,1.3,3,0x6d6a63,x,1.5,z,G,12);cyl(1.35,1.35,.2,0x4a4844,x,3.05,z,G,12);const c={x,z:z+TWZ,r:1.35};cov.push(c);t.cv.push(c)}
  cyl(.08,.08,7,0x333333,6,3.5,9,G,6);bx(.8,.3,.3,0xa82822,6,6.6,9,G)}
 /* مدخل الدرج من تحت: فتحة سودا ودرابزين */
 if(f>1){const sg=Math.sign(ent.x),hole=new THREE.Mesh(new THREE.PlaneGeometry(3.2,3.6),new THREE.MeshBasicMaterial({color:0x0d0d0d}));hole.rotation.x=-Math.PI/2;hole.position.set(ent.x,.02,-9.3);G.add(hole);
  bx(3.4,.9,.12,0x3a3a3a,ent.x,.45,-7.45,G);C(ent.x,-7.45,1.7,.12,true);bx(.12,.9,3.8,0x3a3a3a,ent.x-sg*1.7,.45,-9.3,G);C(ent.x-sg*1.7,-9.3,.12,1.9,true)}
 /* أغراض مهدّمة: مكاتب وركام وخزاين وبراميل */
 if(!roof){const N=7+Math.floor(R()*4);for(let i=0,k=0;i<N&&k<300;k++){const x=rr(-14,14),z=rr(-10.5,10.5),ty=Math.floor(R()*5);
   if(Math.hypot(x-ent.x,z-ent.z)<3.2||Math.abs(x-t.ex)<3.2&&z<-5||hit(x,z,1.5))continue;i++;
   if(ty===0){bx(1.6,.78,.8,M_wood,x,.39,z,G);C(x,z,.8,.4,true)}
   else if(ty===1){for(let j=0;j<6;j++)bx(rr(.4,.9),rr(.25,.5),rr(.4,.9),0x6f6a62,x+rr(-.5,.5),rr(.15,.35),z+rr(-.5,.5),G).rotation.y=rr(0,3);C(x,z,.75,.75,true)}
   else if(ty===2){bx(.6,1.7,.5,0x56606a,x,.85,z,G);C(x,z,.3,.25)}
   else if(ty===3){cyl(.42,.42,1,0x7a3b22,x,.5,z,G,10);const c={x,z:z+TWZ,r:.45,low:true};cov.push(c);t.cv.push(c)}
   else{bx(2,.75,.9,0x5a3d3d,x,.38,z,G);bx(2,.5,.25,0x4a3232,x,.95,z-.33,G);C(x,z,1,.45,true)}}}
 G.traverse(o=>{if(o.isMesh){o.castShadow=o.receiveShadow=true}});FORTM=null;
 /* الأعداء */
 const n=roof?5:Math.min(7,3+Math.floor(f/2.5));
 const putE=e=>{for(let k=0;k<200;k++){const x=rnd(-14,14),z=rnd(-10.5,10.5);if(Math.hypot(x-ent.x,z-ent.z)<9||cov.some(o=>inside(o,x,z+TWZ,.8)))continue;e.g.position.set(x,0,z+TWZ);return}e.g.position.set(-ent.x*.5||8,0,TWZ)};
 for(let i=0;i<n;i++){spawnEnemy(roof?'field':i===0&&f>=3?'rush':i===1&&f%4===0?'snip':'field');putE(en[en.length-1])}
 if(roof){spawnEnemy('field');const e=en[en.length-1];e.boss=true;e.hp=50+10*ML();e.g.scale.setScalar(1.35);putE(e)}
 total=en.length;
 if(f>1)toast(roof?'🏙️ السطح! اقضِ على الزعيم والحراس':'🏢 الطابق '+f+' من '+TWF)}
function startTower(){TW={f:0,objs:[],cv:[],open:false,fade:0,gem:null,heli:null,ht:0,done:false};const f0=TWCP&&TWCP.m===mission?TWCP.f:1;
 buildFloor(f0);const a=twEntry(f0);P.position.set(a.x,0,a.z+TWZ);P.rotation.y=Math.PI;P.visible=true;jumped=true;state='play';fx=0;fz=-1;
 toast(f0>1?'💾 رجعت من نقطة الحفظ: الطابق '+f0:'🏢 العمارة المهجورة: نظّف كل طابق وروح عالدرج لحتى السطح')}
function towerUpdate(dt){const t=TW,p=P.position,lz=p.z-TWZ,roof=t.f===TWF,clr=!en.length;
 if(t.arrow){t.arrow.position.y=3+Math.sin(performance.now()/250)*.25;t.arrow.material=clr?M_go:M_stop}
 sty('bf','width',((t.f-1)+(clr?1:0))/TWF*100+'%');
 if(!roof){txt('on',clr?'🪜 الطابق '+t.f+'/'+TWF+' نظيف: روح عالدرج':'🏢 الطابق '+t.f+'/'+TWF+' · ⚔️ نظّف الطابق: '+en.length);
  if(clr&&!t.open){t.open=true;MS.floor=Math.max(MS.floor||0,t.f);SND.pick();toast('✅ نظّفت الطابق! الدرج انفتح 🪜')}
  if(t.open&&!t.fade&&Math.abs(p.x-t.ex)<2.2&&lz<-6.5){t.fade=.001;SND.step()}}
 else{txt('on',clr?'💎 جيب الجوهرة عالهليبورت 🚁':'☠️ السطح · اقضِ على الزعيم والحراس: '+en.length);
  if(clr&&!t.gem){t.gem=gemModel();t.gem.position.set(t.pad.x,.9,t.pad.z+TWZ);scene.add(t.gem);t.objs.push(t.gem);toast('💎 الزعيم سقط! جيب الجوهرة عالهليبورت')}
  if(t.gem&&t.gem.visible){t.gem.rotation.y+=dt*2;if(Math.hypot(p.x-t.pad.x,lz-t.pad.z)<1.7){t.gem.visible=false;MS.floor=TWF;SND.pick();state='won';t.heli=makeHeli();scene.add(t.heli);t.objs.push(t.heli);t.ht=0;toast('🚁 الهليكوبتر جاية تشيلك!')}}}
 if(t.fade){const a=t.fade;t.fade+=dt;FADE.style.opacity=String(a<.35?a/.35:Math.max(0,1-(a-.35)/.35));
  if(a<.35&&t.fade>=.35){const nf=t.f+1;buildFloor(nf);const e=twEntry(nf);p.set(e.x,0,e.z+TWZ);P.rotation.y=Math.PI;
   if(nf===5||nf===9){TWCP={m:mission,f:nf};save();setTimeout(()=>toast('💾 نقطة حفظ: الطابق '+nf),1200)}}
  if(t.fade>=.7){t.fade=0;FADE.style.opacity='0'}}}
/* هليكوبتر AH-1W Cobra (Arion Digital، CC BY 4.0): منحمّلها بس من المرحلة 13، والمراوح منفصلة لتلف */
let HELIM=null,HELIW=0,HELIT=0,HELIL=0;
function loadHeli(){if(HELIM||HELIL)return;HELIL=1;fetch('vehicles/cobra.glb').then(r=>{if(!r.ok)throw r.status;return r.arrayBuffer()}).then(buf=>new THREE.GLTFLoader().parse(buf,'',gl=>{const m=gl.scene;glbLambert(m);m.updateMatrixWorld(true);
  const piv=(re,name)=>{const ms=[];m.traverse(o=>{if(o.isMesh&&re.test(o.name||o.parent&&o.parent.name))ms.push(o)});if(!ms.length)return;const bb=new THREE.Box3();ms.forEach(o=>bb.expandByObject(o));
   const p=new THREE.Group();p.name=name;bb.getCenter(p.position);m.add(p);m.updateMatrixWorld(true);ms.forEach(o=>p.attach(o))};
  piv(/KEEP_(RotA|Rot_)/,'ROT');piv(/KEEP_HT/,'TROT');
  const w=new THREE.Group(),inner=new THREE.Group();w.add(inner);inner.add(m);inner.rotation.y=Math.PI/2; /* المقدمة على +x متل الموديل القديم */
  w.updateMatrixWorld(true);let bb=new THREE.Box3().setFromObject(w);const k=11/bb.getSize(new THREE.Vector3()).x;inner.scale.setScalar(k);
  w.updateMatrixWorld(true);bb=new THREE.Box3().setFromObject(w);const c=bb.getCenter(new THREE.Vector3());inner.position.set(-c.x,-1.25-bb.min.y,-c.z);
  w.traverse(o=>{if(o.isMesh)o.castShadow=true});HELIM=w;
  if(HELI&&!HELI.dead){const o=HELI.m,n=makeHeli();n.position.copy(o.position);n.rotation.copy(o.rotation);scene.remove(o);scene.add(n);HELI.m=n}
  if(HELIW&&!HELI&&(state==='play'||state==='brief'))spawnHeli();HELIW=0},e=>heliFail(e))).catch(e=>heliFail(e))}
function heliFail(e){console.warn('heli',e);HELIL=0;if(++HELIT<5)setTimeout(loadHeli,2000*HELIT)} /* إذا فشل التحميل منرجع نجرّب */
function spinHeli(g,dt){if(g.userData.ro)g.userData.ro.rotation.y+=dt*30;if(g.userData.tr)g.userData.tr.rotation.x+=dt*55}
function makeHeli(){if(HELIM){const g=HELIM.clone();g.userData={ro:g.getObjectByName('ROT'),tr:g.getObjectByName('TROT')};g.rotation.y=Math.PI/2;g.position.set(0,24,TWZ-40);return g}
 const g=new THREE.Group(),O=0x3f4a2f;bx(3.4,1.5,1.6,O,0,0,0,g);bx(1.3,1,1.5,0x9fc4d8,1.9,.1,0,g);cyl(.25,.12,4,O,-3.4,.3,0,g,8).rotation.z=Math.PI/2;bx(.2,1.2,.6,O,-5.2,.8,0,g);
 [-.8,.8].forEach(z=>{bx(3.6,.1,.12,0x222222,0,-1.15,z,g);[-1,1].forEach(x=>bx(.1,.5,.1,0x222222,x,-.9,z,g))});
 const ro=new THREE.Group();ro.position.y=1;bx(8,.06,.35,0x1c1c1c,0,0,0,ro);bx(.35,.06,8,0x1c1c1c,0,0,0,ro);g.add(ro);g.userData.ro=ro;g.rotation.y=Math.PI/2;g.position.set(0,24,TWZ-40);return g}
function towerWin(dt){const t=TW;if(!t.heli||t.done)return;t.ht+=dt;const h=t.heli,e=Math.min(1,t.ht/3);spinHeli(h,dt);
 h.position.set(t.pad.x,24-(24-2.1)*(1-(1-e)*(1-e)),TWZ+t.pad.z-40*(1-e));
 if(t.ht>3.6){t.done=true;H={time:MS.t,marks:[],found:true};win()}}
/* ===== الجيب العسكري (المرحلة 15 وبعدها): بتركبه، بتوجّه الجويستيك للمكان اللي بدك تروح عليه، بتدعس الأعداء وبتطخ وإنت سايق ===== */
let CAR=null;
function jeepModel(){const g=new THREE.Group(),Mb=new THREE.MeshLambertMaterial({map:camoTex}),Md=lam(0x2b2f22),Mk=lam(0x161616),Mt=new THREE.MeshLambertMaterial({map:tireTex}),body=new THREE.Group();g.add(body);
 const B=(w,h,d,m,x,y,z,p)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=true;(p||body).add(o);return o};
 B(1.9,.55,3.7,Mb,0,.75,0);B(1.85,.3,1.3,Mb,0,1.15,1.15);B(1.95,.12,.2,Md,0,.62,1.95);B(1.95,.12,.2,Md,0,.62,-1.9);
 [-.55,.55].forEach(x=>B(.45,.12,.08,lam(0xffe9a8),x,.95,1.86));
 B(1.7,.5,.06,lam(0x1a242a),0,1.35,.45).rotation.x=-.35;B(1.8,.06,.06,Md,0,1.6,.38);
 [-.9,.9].forEach(x=>{B(.07,1,.07,Mk,x,1.45,-.35);B(.07,1,.07,Mk,x,1.45,-1.3)});B(1.87,.07,.07,Mk,0,1.95,-.35);B(1.87,.07,.07,Mk,0,1.95,-1.3);B(.07,.07,1,Mk,-.9,1.95,-.82);B(.07,.07,1,Mk,.9,1.95,-.82);
 B(.62,.5,.62,Md,.45,1.15,-.25);B(.62,.5,.62,Md,-.45,1.15,-.25); /* كراسي */
 const sp=new THREE.Mesh(new THREE.CylinderGeometry(.42,.42,.28,14),Mt);sp.rotation.x=Math.PI/2;sp.position.set(0,.95,-2.0);body.add(sp);
 /* رشاش عالقوس */
 B(.12,.12,1.1,Mk,0,2.12,-.3);B(.25,.22,.4,Mk,0,2.08,-.85);B(.08,.4,.08,Mk,0,1.98,-.75);
 const wh=[];for(const [x,z] of [[-.98,1.2],[.98,1.2],[-.98,-1.2],[.98,-1.2]]){const w=new THREE.Group();w.position.set(x,.42,z);g.add(w);const t=new THREE.Mesh(new THREE.CylinderGeometry(.42,.42,.32,14),Mt);t.rotation.z=Math.PI/2;t.castShadow=true;w.add(t);
  const hb=new THREE.Mesh(new THREE.CylinderGeometry(.18,.18,.34,8),Md);hb.rotation.z=Math.PI/2;w.add(hb);wh.push(w)}
 g.userData={body,wh};return g}
/* الشاحنة الواقعية (URAL-4320، zhe_kan، CC BY 4.0): منحمّلها مرة وحدة، وبتاخد مكان الجيب لما توصل */
let TRUCK=null,TRUCKL=0;const TRUCK_FLIP=0;
function loadTruck(){if(TRUCK||TRUCKL)return;TRUCKL=1;fetch('vehicles/ural.glb').then(r=>{if(!r.ok)throw r.status;return r.arrayBuffer()}).then(buf=>new THREE.GLTFLoader().parse(buf,'',gl=>{const m=gl.scene;
  m.traverse(o=>{if(!o.isMesh)return;o.geometry.computeVertexNormals();const a=o.material,map=a.map;if(map){map.encoding=THREE.LinearEncoding}
   o.material=new THREE.MeshLambertMaterial({map:map||null,color:a.color?a.color.clone():0xffffff,transparent:a.transparent,opacity:a.opacity,alphaTest:a.alphaTest||0,side:a.side});o.castShadow=true;o.receiveShadow=false});
  m.updateMatrixWorld(true);let bb=new THREE.Box3().setFromObject(m),sz=bb.getSize(new THREE.Vector3());
  const wrap=new THREE.Group(),inner=new THREE.Group();wrap.add(inner);inner.add(m);if(sz.x>sz.z)inner.rotation.y=Math.PI/2;inner.rotation.y+=TRUCK_FLIP;
  wrap.updateMatrixWorld(true);bb=new THREE.Box3().setFromObject(wrap);sz=bb.getSize(new THREE.Vector3());const k=6.6/sz.z;inner.scale.setScalar(k);
  wrap.updateMatrixWorld(true);bb=new THREE.Box3().setFromObject(wrap);const c=bb.getCenter(new THREE.Vector3());inner.position.set(-c.x,-bb.min.y,-c.z);
  TRUCK=wrap;if(CAR&&!CAR.truck)carSkin()},e=>{console.warn('truck',e);TRUCKL=0})).catch(e=>{console.warn('truck',e);TRUCKL=0})}
/* بدّل شكل الجيب بالشاحنة مع الحفاظ على مكانه واتجاهه */
function carSkin(){if(!CAR||!TRUCK)return;const o=CAR.m,t=TRUCK.clone();t.position.copy(o.position);t.rotation.y=o.rotation.y;t.userData={body:t.children[0],wh:[],truck:1};scene.remove(o);scene.add(t);CAR.m=t;CAR.truck=true}
function spawnCar(){loadTruck();const m=jeepModel();let x=0,z=26;for(let i=0;i<60;i++){const a=rnd(-14,14),b=rnd(20,30);if(free(a,b,2.4)&&!cov.some(o=>inside(o,a,b,2))){x=a;z=b;break}}
 m.position.set(x,0,z);m.rotation.y=Math.PI;scene.add(m);CAR={m,on:false,v:0,h:Math.PI,hp:160,st:0,rev:0};carSkin()}
function carClear(){if(CAR){scene.remove(CAR.m);if(CAR.on)engineStop()}CAR=null;sty('carB','display','none')}
const nearCar=()=>CAR&&!CAR.dead&&dd(P.position,CAR.m.position)<(CAR.truck?4.6:3.4)&&P.position.y<.1&&!P.userData.climb;
/* سهم بيدلّك عالشاحنة لحد ما تركبها أول مرة: فوقها إذا مبيّنة، وعطرف الشاشة إذا برّاها */
const VPT=document.createElement('div');VPT.id='vpt';document.body.appendChild(VPT);const VPV=new THREE.Vector3();
function vptTick(){const c=CAR,show=state==='play'&&c&&!c.dead&&!c.on&&!c.used&&!vehNow();if(!show){if(VPT.style.display!=='none')VPT.style.display='none';return}
 VPV.set(c.m.position.x,3.6+Math.sin(performance.now()/220)*.25,c.m.position.z).project(cam);const W_=innerWidth,H_=innerHeight,beh=VPV.z>1;let x=VPV.x,y=VPV.y;if(beh){x=-x;y=-y}
 const inside=!beh&&Math.abs(x)<.88&&Math.abs(y)<.82;VPT.style.display='flex';
 if(inside){VPT.className='in';VPT.innerHTML='<b>🚚</b><i>▼</i>';VPT.style.transform='translate('+((x+1)/2*W_)+'px,'+((1-y)/2*H_)+'px) translate(-50%,-100%)'}
 else{const k=Math.max(Math.abs(x)/.86,Math.abs(y)/.78),ex=x/k,ey=y/k,ang=Math.atan2(-ey,ex);VPT.className='out';
  VPT.innerHTML='<b>🚚</b><i style="transform:rotate('+ang+'rad)">➜</i>';VPT.style.transform='translate('+((ex+1)/2*W_)+'px,'+((1-ey)/2*H_)+'px) translate(-50%,-50%)'}}
function carUI(){vptTick();const on=state==='play'&&CAR&&!CAR.dead&&(CAR.on||nearCar());sty('carB','display',on?'block':'none');if(on)txt('carB',CAR.on?'🚶 انزل':'🚙 اركب')}
function carIn(){if(state!=='play'||!nearCar()||CAR.on)return;CAR.on=true;CAR.used=1;P.userData.st=1;setScope(false);engineStart('truck');engineVol(.08);SND.step();
 if(!carIn.hint){carIn.hint=1;if(tipOK('carIn.hint'))toast('🕹️ ⬆️ بنزين · ⬇️ فرامل ورجوع · ⬅️➡️ دركسيون · ادعس الأعداء 💥')}}
function carOut(quiet){if(!CAR||!CAR.on)return;CAR.on=false;engineStop();const c=CAR.m.position,h=CAR.h;
 for(const [ox,oz] of [[1.9,0],[-1.9,0],[0,-3],[0,3],[2.6,2],[-2.6,-2]]){const x=c.x+Math.cos(h)*ox+Math.sin(h)*oz,z=c.z-Math.sin(h)*ox+Math.cos(h)*oz;if(!cov.some(o=>inside(o,x,z,BODY))){P.position.set(x,0,z);break}}
 P.position.y=0;pjv=0;P.userData.st=0;P.visible=true;if(!quiet)SND.step();hud()}
$('mapB').addEventListener('pointerdown',e=>{e.preventDefault();startOpen()});
$('chopB').addEventListener('pointerdown',e=>{e.preventDefault();startChop()});$('fireB').addEventListener('pointerdown',e=>{e.preventDefault();lightFire()});
$('carB').addEventListener('pointerdown',e=>{e.preventDefault();CAR&&CAR.on?carOut():carIn()});
const _cp={x:0,y:0,z:0};
/* ===== قيادة يدوية كاملة: ⬆️ بنزين · ⬇️ فرامل وبعدين ورا · ⬅️➡️ دركسيون (بالنسبة للمركبة مش للكاميرا). الكاميرا بترجع لورا المركبة لحالها إلا إذا عم تسحبها ===== */
let CAMDT=0;function chase(h,dt,k){if(performance.now()-CAMDT<1600)return;const w=h-Math.PI,d=Math.atan2(Math.sin(w-camYaw),Math.cos(w-camYaw));camYaw+=d*Math.min(1,dt*(k||2.2))}
function manDrive(c,dt,mx,mz,o){const thr=-mz,str=Math.abs(mx)>.1?Math.sign(mx)*Math.min(1,Math.abs(mx)*1.35):0;let tv=0,r=o.coast;
 if(o.skid){if(thr<-.12&&c.v>7){if(!c.sk){c.sk=1;play('brake',.6*Math.min(1,c.v/14),rnd(.92,1.06))}}else if(c.v<3||thr>-.05)c.sk=0} /* صريخ فرامل لما توقف فجأة */
 if(thr>.12){tv=o.max*Math.min(1,thr);r=c.v<-.3?o.brk:o.acc}else if(thr<-.12){if(c.v>.5){tv=0;r=o.brk}else{tv=-o.rev*Math.min(1,-thr);r=o.acc}}
 c.v+=clamp(tv-c.v,-r*dt,r*dt);const k=o.inPlace?1:Math.max(o.min||0,clamp(Math.abs(c.v)/3,0,1));c.h-=str*o.turn*dt*k*(!o.inPlace&&c.v<-.2?-1:1);return thr}
const ALTB={u:0,d:0};function altIn(){return (ALTB.u||K.e?1:0)-(ALTB.d||K.q?1:0)}
const ALTC=document.createElement('div');ALTC.id='altC';ALTC.innerHTML='<button id="altU"><b>▲</b><small></small></button><button id="altD"><b>▼</b><small></small></button>';document.body.appendChild(ALTC);
for(const [id,k] of [['altU','u'],['altD','d']]){const b=$(id),on=v=>e=>{e.preventDefault();e.stopPropagation();ALTB[k]=v;b.classList.toggle('on',!!v)};b.addEventListener('pointerdown',on(1));b.addEventListener('pointerup',on(0));b.addEventListener('pointercancel',on(0));b.addEventListener('pointerleave',on(0))}
function altUI(){const hl=heliOn()&&!HELI.land,j=jetOn(),on=state==='play'&&(hl||j);ALTC.style.display=on?'flex':'none';if(!on){ALTB.u=ALTB.d=0;return}
 const t=j?[tl('أسرع','Faster'),tl('أبطأ','Slower')]:[tl('طلوع','Up'),tl('نزول','Down')];const sm=ALTC.querySelectorAll('small');if(sm[0].textContent!==t[0]){sm[0].textContent=t[0];sm[1].textContent=t[1];ALTC.querySelectorAll('b')[0].textContent=j?'⏩':'▲';ALTC.querySelectorAll('b')[1].textContent=j?'⏪':'▼'}}
/* اقتحام باب القاعدة بالشاحنة (أو الدبابة): إذا ضربته بسرعة بينكسر وبتطير درفاته، وإذا كنت بطيء بتخبط وبس */
function ramGate(c,np,fr,minV){if(!gate||gate.open||!cov.includes(gate.c))return;const fx=np.x+Math.sin(c.h)*Math.sign(c.v||1)*fr,fz=np.z+Math.cos(c.h)*Math.sign(c.v||1)*fr,g=gate.c;
 if(Math.abs(fx-g.x)>g.hx+.6||Math.abs(fz-g.z)>g.hz+.9)return;const v=Math.abs(c.v),need=minV||7;
 if(v>=need){openGate(true);gateWreck(Math.sin(c.h)*Math.sign(c.v),Math.cos(c.h)*Math.sign(c.v),Math.min(12,v*.8));if(breach){scene.remove(breach.m);breach=null}breachUI();MS.ram=1;
  for(const d of gate.doors){const w=d.h.getWorldPosition(new THREE.Vector3());spark(w.x,1.4,w.z,0x6b4a2a,14,7,1.5,1.4);spark(w.x,1,w.z,0x8a8a8a,8,6,1.2,1.1)}
  play('impact',.9,.6);SND.boom();shakeT=Math.max(shakeT||0,.45);buzz(120);c.v*=.55;c.hp-=minV?0:15;toast(tl('🚚💥 كسرت باب القاعدة! اقتحم','🚚💥 You smashed the gate! Storm in'))}
 else if(!(ramGate.t>performance.now())){ramGate.t=performance.now()+4000;play('impact',.6,.8);shakeT=Math.max(shakeT||0,.15);toast(tl('🚚 أسرع أكتر لتكسر الباب!','🚚 Hit it faster to break the gate!'))}}
function carDrive(dt,mx,mz){const c=CAR,m=c.m,cc=Math.cos(camYaw),sn=Math.sin(camYaw),wx=mx*cc+mz*sn,wz=mz*cc-mx*sn,l=Math.min(1,Math.hypot(wx,wz));
 manDrive(c,dt,mx,mz,{max:16,rev:6,acc:8,brk:22,coast:3.5,turn:c.truck?2.6:3.1,min:.4,skid:1});chase(c.h,dt);
 const ox=m.position.x,oz=m.position.z;_cp.x=ox+Math.sin(c.h)*c.v*dt;_cp.y=0;_cp.z=oz+Math.cos(c.h)*c.v*dt;ramGate(c,_cp,c.truck?3:2.2);push(_cp,c.truck?1.5:1.45);
 if(c.truck)for(const k of [2.4,-2.4]){const sx=Math.sin(c.h)*k,sz=Math.cos(c.h)*k,q={x:_cp.x+sx,y:0,z:_cp.z+sz};push(q,1.4);_cp.x=q.x-sx;_cp.z=q.z-sz} /* الشاحنة طويلة: منفحص قدّامها ووراها كمان */
 const moved=Math.hypot(_cp.x-ox,_cp.z-oz),want=Math.abs(c.v)*dt;
 if(want>.02&&moved<want*.45){c.st+=dt;c.v*=.85}else c.st=0;
 m.position.x=_cp.x;m.position.z=_cp.z;m.rotation.y=c.h;
 const U=m.userData;U.wh.forEach(w=>w.rotation.x+=c.v*dt/.42);
 U.body.rotation.x=clamp(-(c.v-(c.pv||0))/dt*.004,-.06,.06);U.body.position.y=Math.sin(performance.now()/70)*.012*Math.min(1,Math.abs(c.v)/6);c.pv=c.v;
 engineVol(.07+Math.min(.22,Math.abs(c.v)*.014),.78+Math.min(.55,Math.abs(c.v)*.034));
 /* المقاتل قاعد ورا الشوفير، وبيطخ وبيلف لحالو */
 P.visible=!c.truck; /* جوّا الكابينة ما بيبيّن */
 if(c.truck)P.position.set(m.position.x+Math.sin(c.h)*2,.9,m.position.z+Math.cos(c.h)*2); /* بالكابينة قدّام */
 else P.position.set(m.position.x-Math.sin(c.h)*.35,.62,m.position.z-Math.cos(c.h)*.35);
 /* الدعس */
 if(Math.abs(c.v)>4.5)for(const e of en){if(e.hp>0&&!e.wc&&e.g.position.y<.5&&dd(e.g.position,m.position)<(c.truck?2.9:2)){e.hp=0;e.lw=null;MS.run=(MS.run||0)+1;c.v*=.8;SND.flesh(1);spark(e.g.position.x,1,e.g.position.z,0x8a1c14,14,4,.5);shakeT=Math.max(shakeT,.2);
   const r=reqRows(mission)[0];if(goal(mission).t.includes('🚙')&&!r[0])toast('💥 '+Math.min(r[2],r[3])+'/'+r[3]+' · '+goal(mission).t)}}
 /* الألغام بتضرب الجيب */
 for(let i=mines.length-1;i>=0;i--){const q=mines[i];if(Math.hypot(m.position.x-q.x,m.position.z-q.z)<1.7){boomAt(q.x,.4,q.z,true);c.hp-=55;c.v*=.3;scene.remove(q.g);mines.splice(i,1);toast('💣 الشاحنة داست على لغم!')}}
 if(c.hp<=0){c.dead=true;boomAt(m.position.x,1,m.position.z,true);carOut(true);hp-=25*armM();SND.hurt();scene.remove(m);toast('🔥 الشاحنة انفجرت! −25');hud()}}

/* ===== الحصان 🐎 (فصول الغابة والجبال، من المرحلة 21): Horse · MAXDESIGN-3D · CC BY 4.0 (sketchfab).
   بتركبه وبتركض أسرع من المشي بكتير، وبتطخ وانت راكب. الملف فيه كليب واحد 9.4 ثانية، منقصّ منه: وقوف، خبب (حلقة 0.77 ث)، وشبّة لما يدوس لغم.
   جسم الحصان بالملف الأصلي كان مكبّر 1000 مرة ومعكوس، وانصلّح قبل ما ينحط هون */
let HORSEM=null,HORSEL=0,HRS=null,HCLIP=null,COUR=null;
function loadHorse(cb){if(HORSEM){cb&&cb();return}if(HORSEL)return;HORSEL=1;fetch('vehicles/horse.glb').then(r=>{if(!r.ok)throw r.status;return r.arrayBuffer()}).then(buf=>new THREE.GLTFLoader().parse(buf,'',gl=>{const m=gl.scene;glbLambert(m);
  m.traverse(o=>{if(o.isMesh){o.castShadow=true;o.frustumCulled=false;if(o.isSkinnedMesh){o.material.skinning=true;o.material.needsUpdate=true}if(o.material.transparent){o.material.depthWrite=false;o.material.side=THREE.DoubleSide}}});
  const g=new THREE.Group(),inner=new THREE.Group();inner.add(m);inner.rotation.y=-Math.PI/2;inner.scale.setScalar(.0078);g.add(inner);
  const clip=gl.animations[0],sub=(n,a,b)=>THREE.AnimationUtils.subclip(clip,n,Math.round(a*30),Math.round(b*30),30),mix=new THREE.AnimationMixer(m);
  const A={idle:mix.clipAction(sub('idle',1.2,3.8)),run:mix.clipAction(sub('run',8.10,8.87)),rear:mix.clipAction(sub('rear',4.1,4.5))};HCLIP={run:A.run.getClip(),idle:A.idle.getClip()};
  A.idle.setLoop(THREE.LoopPingPong);A.rear.setLoop(THREE.LoopOnce);A.rear.clampWhenFinished=true;A.idle.play();A.run.play();A.run.setEffectiveWeight(0);
  /* القياسات: الحوافر عالأرض، وعضمة الضهر يلي بنقعد عليها */
  mix.update(0);g.updateMatrixWorld(true);const body=[];m.traverse(o=>{if(o.isSkinnedMesh)body.push(o)});const v=new THREE.Vector3();let y0=1e9,y1=-1e9,z0=1e9,z1=-1e9;
  for(const o of body){const pa=o.geometry.attributes.position;for(let i=0;i<pa.count;i+=3){v.fromBufferAttribute(pa,i);o.boneTransform(i,v);v.applyMatrix4(o.matrixWorld);y0=Math.min(y0,v.y);y1=Math.max(y1,v.y);z0=Math.min(z0,v.z);z1=Math.max(z1,v.z)}}
  inner.position.y=-y0;g.updateMatrixWorld(true);const zc=(z0+z1)/2-.15,want=new THREE.Vector3(0,(y1-y0)*.72,zc);let bone=null,bd=1e9;
  m.traverse(o=>{if(o.isBone){const w=o.getWorldPosition(new THREE.Vector3());const d=w.distanceTo(want);if(d<bd){bd=d;bone=o}}});
  const sad=new THREE.Group();bx(.56,.1,.7,0x5b3420,0,0,0,sad);bx(.62,.05,.76,0x8a1c14,0,-.07,0,sad);g.add(sad);
  g.userData={inner,mix,A,bone,sad,zc,h0:(y1-y0)*.72};HORSEM=g;cb&&cb()},e=>{console.warn('horse',e);HORSEL=0})).catch(e=>{console.warn('horse',e);HORSEL=0})}
/* الحركة حسب السرعة: وقوف ↔ خبب، والخبب بيسرع مع الحصان. والسرج والخيّال لاحقين عضمة الضهر */
const _hb=new THREE.Vector3();
function horseAnim(g,dt,v){const U=g.userData,run=Math.min(1,Math.abs(v)/2.5);U.A.run.setEffectiveWeight(run);U.A.idle.setEffectiveWeight(1-run);U.A.run.timeScale=.7+Math.min(1.4,Math.abs(v)/13*1.4);
 U.mix.update(dt);g.updateMatrixWorld(true);U.bone.getWorldPosition(_hb);g.worldToLocal(_hb);U.sad.position.set(0,_hb.y+.12,_hb.z);U.sad.rotation.x=0;return _hb}
function horseRear(g){const A=g.userData.A;A.rear.reset().setEffectiveWeight(1).play();A.rear.crossFadeFrom(A.idle,.15,false);setTimeout(()=>{A.idle.reset().play();A.idle.crossFadeFrom(A.rear,.4,false)},900)}
const horseOn=()=>!!(HRS&&HRS.on);
function spawnHorse(){loadHorse(()=>{if(!vehOK('horse',21)||HRS)return;const m=HORSEM;let x=8,z=24;for(let i=0;i<80;i++){const a=rnd(-22,22),b=rnd(16,32);if(free(a,b,2)&&!cov.some(o=>inside(o,a,b,1.8))&&!(CAR&&dd(CAR.m.position,{x:a,z:b})<6)&&!(HELI&&dd(HELI.m.position,{x:a,z:b})<7)){x=a;z=b;break}}
 m.position.set(x,0,z);m.rotation.y=Math.PI;scene.add(m);HRS={m,on:false,v:0,h:Math.PI,ph:0,st:0};horseAnim(m,0,0)})}
function horseClear(){courClear();raceClear();if(HRS)scene.remove(HRS.m);HRS=null;sty('horseB','display','none')}
const nearHorse=()=>HRS&&!HRS.on&&dd(P.position,HRS.m.position)<2.8&&P.position.y<.1&&!P.userData.climb&&!vehNow()&&!P.userData.swim;
/* ===== مهمة الخيل: رسول العدو 🏇 =====
   بمراحل الحصان، بعد 25 ثانية بيطلع رسول للعدو راكب حصان وبيهرب بلفّة كبيرة حوالين الخريطة لبرّا.
   الحقو بالحصان (أسرع منه) واقتلو قبل ما يهرب: 400 💵 و 5 🪙. فوقو سهم أحمر لتعرف وينو */
function courStart(){if(COUR||!HRS||!HORSEM||!HCLIP||MS.cour||state!=='play')return;MS.cour=1;
 const src=HORSEM.userData.inner.children[0],m=THREE.SkeletonUtils.clone(src),g=new THREE.Group(),inner=new THREE.Group();inner.add(m);inner.rotation.y=-Math.PI/2;inner.scale.copy(HORSEM.userData.inner.scale);inner.position.y=HORSEM.userData.inner.position.y;g.add(inner);
 m.traverse(o=>{if(o.isMesh){o.frustumCulled=false;o.castShadow=true;o.material=o.material.clone();o.material.color.multiplyScalar(.42)}});const mix=new THREE.AnimationMixer(m),run=mix.clipAction(HCLIP.run);run.play();
 const sad=new THREE.Group();bx(.56,.1,.7,0x2a2a2a,0,0,0,sad);bx(.62,.05,.76,0x111111,0,-.07,0,sad);g.add(sad);
 /* الطريق: من جنب القلعة، لفّة بنص قطر 42، وبعدين لبرّا الخريطة */
 const a0=rnd(0,6.28),dir=Math.random()<.5?1:-1,way=[];for(let i=0;i<=7;i++){const a=a0+dir*i*.85,r=i<7?rnd(36,44):70;way.push({x:Math.sin(a)*r,z:Math.cos(a)*r})}
 g.position.set(way[0].x,0,way[0].z);scene.add(g);
 const arrow=new THREE.Mesh(new THREE.ConeGeometry(.35,.7,4),new THREE.MeshBasicMaterial({color:0xff2a1a}));arrow.rotation.x=Math.PI;arrow.position.y=3.4;g.add(arrow);
 spawnEnemy('field');const e=en[en.length-1];e.courier=1;e.hp=6;e.spot=1;e.g.userData.ride=1;e.g.userData.st=1;
 COUR={g,mix,run,sad,arrow,e,way,wi:1,v:8,t:0};play('neigh',.6);
 toast(tl('🏇 رسول العدو هربان بالأخبار! الحقو بالحصان واقتلو قبل ما يطلع من الخريطة','🏇 An enemy courier is fleeing with the news! Chase him on the horse and take him down before he escapes'),5500)}
const _cb=new THREE.Vector3();
function courTick(e,dt){const c=COUR;if(!c||c.e!==e)return;const g=c.g,w=c.way[c.wi],vx=w.x-g.position.x,vz=w.z-g.position.z,l=Math.hypot(vx,vz);c.t+=dt;
 if(l<3){c.wi++;if(c.wi>=c.way.length){toast(tl('🏇 الرسول هرب! المرة الجاي أسرع','🏇 The courier escaped! Be faster next time'),3500);courClear(true);return}}
 const h=Math.atan2(vx,vz);g.rotation.y=h;g.position.x+=vx/l*c.v*dt;g.position.z+=vz/l*c.v*dt;
 c.run.timeScale=1.5;c.mix.update(dt);g.updateMatrixWorld(true);
 /* عضمة الضهر بالنسخة: نفس اسم العضمة بالأصل */
 if(!c.bone){const nm=HORSEM.userData.bone.name;g.traverse(o=>{if(o.isBone&&o.name===nm)c.bone=o})}
 if(c.bone){c.bone.getWorldPosition(_cb);g.worldToLocal(_cb);c.sad.position.set(0,_cb.y+.12,_cb.z)}
 const sn=Math.sin(h),cs=Math.cos(h),z=c.bone?_cb.z+.1:0,y=c.bone?_cb.y-.72:1;e.g.position.set(g.position.x+sn*z,y,g.position.z+cs*z);e.g.rotation.y=h;c.arrow.position.y=3.4+Math.sin(c.t*5)*.2;c.arrow.rotation.y+=dt*3;
 anim(e.g,dt,false)}
function courDie(e){if(!COUR||COUR.e!==e)return;e.g.userData.ride=0;cash+=400;gold+=5;MS.courK=1;play('record',.7);toast(tl('🏇 وقّعت الرسول! +400 💵 +5 🪙','🏇 Courier down! +400 💵 +5 🪙'),3500);
 const c=COUR;c.e=null;c.arrow.visible=false;c.run.timeScale=1;c.flee=6}
function courClear(esc){const c=COUR;if(!c)return;scene.remove(c.g);c.g.traverse(o=>{if(o.isMesh)o.material.dispose()});if(esc&&c.e){const i=en.indexOf(c.e);if(i>=0){scene.remove(c.e.g);en.splice(i,1)}}COUR=null}
/* الحصان بلا خيّال بيكمّل ركض كم ثانية وبيختفي */
function courIdle(dt){const c=COUR;if(!c)return;if(!c.e){c.flee-=dt;const g=c.g;g.position.x+=Math.sin(g.rotation.y)*7*dt;g.position.z+=Math.cos(g.rotation.y)*7*dt;c.mix.update(dt);if(c.flee<=0)courClear();return}
 if(c.e.hp<=0)return}
/* ===== سباق الحصان 🏁: أول ما تركب، بتطلع 6 بوابات أعلام. مرّ فيهن بالترتيب خلال 45 ثانية: 250 💵 و 3 🪙 ===== */
let RACE=null;
function raceStart(){if(RACE||MS.race||!HRS)return;MS.race=1;const g=[];let x=HRS.m.position.x,z=HRS.m.position.z,a=Math.atan2(-x,-z);
 for(let i=0;i<6;i++){let ok=null;for(let k=0;k<40&&!ok;k++){const b=a+rnd(-1.1,1.1),r=rnd(15,22),X=x+Math.sin(b)*r,Z=z+Math.cos(b)*r;if(Math.abs(X)<52&&Math.abs(Z)<52&&free(X,Z,2.5)&&!inFort({x:X,z:Z})){ok={x:X,z:Z,a:b}}}
  if(!ok)break;x=ok.x;z=ok.z;a=ok.a;g.push(ok)}
 if(g.length<4)return;RACE={g:g.map((q,i)=>{const m=new THREE.Group(),c=i===g.length-1?0xffd23a:0x3ad16b;cyl(.08,.08,3.2,0xeeeeee,-1.8,1.6,0,m);cyl(.08,.08,3.2,0xeeeeee,1.8,1.6,0,m);
  const ban=bx(3.7,.5,.06,c,0,3,0,m);ban.material=new THREE.MeshBasicMaterial({color:c});m.position.set(q.x,0,q.z);m.rotation.y=q.a+Math.PI/2;m.visible=i<2;m.scale.setScalar(i?0.8:1);scene.add(m);return{m,x:q.x,z:q.z}}),i:0,t:45,tt:0};
 toast(tl('🏁 سباق! مرّ بين الأعلام الخضر بالترتيب خلال 45 ثانية','🏁 Race! Ride through the green flags in order within 45 seconds'),4000)}
function raceTick(dt){const R=RACE;if(!R)return;R.t-=dt;const q=R.g[R.i];
 if(dd(P.position,q)<3.2&&horseOn()){scene.remove(q.m);R.i++;tone(880,1320,.12,.2,'sine');if(R.i>=R.g.length){cash+=250;gold+=3;MS.raceW=1;play('record',.7);toast(tl('🏁 خلصت السباق! +250 💵 +3 🪙','🏁 Race complete! +250 💵 +3 🪙'),3500);raceClear();return}
  R.g[R.i].m.visible=true;R.g[R.i].m.scale.setScalar(1);if(R.g[R.i+1])R.g[R.i+1].m.visible=true}
 if(R.t<=0){toast(tl('🏁 خلص وقت السباق','🏁 Race time is up'),2500);raceClear();return}
 if((R.tt-=dt)<=0){R.tt=.5;if(!(MS.t<4))toast('🏁 '+R.i+'/'+R.g.length+' · ⏱ '+Math.ceil(R.t),700)}}
function raceClear(){if(!RACE)return;for(const q of RACE.g)scene.remove(q.m);RACE=null}
function horseUI(){const on=state==='play'&&HRS&&(HRS.on||nearHorse());sty('horseB','display',on?'block':'none');if(on)txt('horseB',HRS.on?tl('🚶 انزل','🚶 Get off'):tl('🐎 اركب الحصان','🐎 Ride the horse'))}
function neigh(){if(play('neigh',.5*Math.max(.3,HRS?near(HRS.m.position):1),rnd(.95,1.05)))return;tone(520,820,.18,.05,'sawtooth');setTimeout(()=>tone(820,430,.35,.045,'sawtooth'),170)}
/* وقع الحوافر: لفّة صوت حقيقية، سرعتها وعلوّها مع سرعة الحصان */
let HOOF=null;function hoofTick(v){const on=!!(AC&&SFX.hooves&&HRS&&HRS.on&&Math.abs(v)>1.2&&state==='play');if(on&&!HOOF){const s=AC.createBufferSource(),g=AC.createGain();s.buffer=SFX.hooves;s.loop=true;g.gain.value=0;s.connect(g);g.connect(master);s.start();HOOF={s,g}}
 if(!HOOF)return;const k=on?Math.min(1,Math.abs(v)/13):0;HOOF.g.gain.setTargetAtTime(on?.25+.35*k:0,AC.currentTime,.08);HOOF.s.playbackRate.value=.75+.6*k;if(!on&&HOOF.off==null)HOOF.off=setTimeout(()=>{if(HOOF){try{HOOF.s.stop()}catch(e){}HOOF=null}},400);else if(on&&HOOF.off!=null){clearTimeout(HOOF.off);HOOF.off=null}}
function horseIn(){if(state!=='play'||!nearHorse())return;raceStart();HRS.on=true;P.userData.st=1;P.userData.ride=1;setScope(false);neigh();
 if(!horseIn.hint){horseIn.hint=1;if(tipOK('horseIn.hint'))toast(tl('🐎 ⬆️ ركض · ⬇️ وقوف ورجوع · ⬅️➡️ لف · فيك تطخ وانت راكب','🐎 ⬆️ gallop · ⬇️ stop & back up · ⬅️➡️ turn · you can shoot while riding'),5000)}}
function horseOut(quiet){if(HOOF)hoofTick(0);if(!HRS||!HRS.on)return;HRS.on=false;HRS.v=0;P.userData.ride=0;const c=HRS.m.position,h=HRS.h;
 for(const [ox,oz] of [[1.4,0],[-1.4,0],[0,-2.2],[0,2.2]]){const x=c.x+Math.cos(h)*ox+Math.sin(h)*oz,z=c.z-Math.sin(h)*ox+Math.cos(h)*oz;if(!cov.some(o=>inside(o,x,z,BODY))){P.position.set(x,0,z);break}}
 P.position.y=0;pjv=0;P.userData.st=0;if(!quiet)SND.step();hud()}
function horseIdle(dt){if(HOOF&&(!HRS||!HRS.on))hoofTick(0);if(!HRS||HRS.on)return;HRS.v*=Math.max(0,1-dt*3);horseAnim(HRS.m,dt,HRS.v)}
function horseDrive(dt,mx,mz){const c=HRS,m=c.m,cc=Math.cos(camYaw),sn=Math.sin(camYaw),wx=mx*cc+mz*sn,wz=mz*cc-mx*sn,l=Math.min(1,Math.hypot(wx,wz));
 manDrive(c,dt,mx,mz,{max:13,rev:3,acc:9,brk:20,coast:6,turn:3.8,min:.85});chase(c.h,dt);
 const ox=m.position.x,oz=m.position.z;_cp.x=ox+Math.sin(c.h)*c.v*dt;_cp.y=0;_cp.z=oz+Math.cos(c.h)*c.v*dt;push(_cp,.75);
 for(const k of [1.1,-1.1]){const sx=Math.sin(c.h)*k,sz=Math.cos(c.h)*k,q={x:_cp.x+sx,y:0,z:_cp.z+sz};push(q,.6);_cp.x=q.x-sx;_cp.z=q.z-sz}
 const moved=Math.hypot(_cp.x-ox,_cp.z-oz);if(c.v*dt>.02&&moved<c.v*dt*.4)c.v*=.8;
 m.position.x=_cp.x;m.position.z=_cp.z;m.rotation.y=c.h;
 const oph=c.ph;c.ph+=dt*Math.abs(c.v);const hb=horseAnim(m,dt,c.v);
 hoofTick(c.v);if(!SFX.hooves&&Math.floor(oph/1.6)!==Math.floor(c.ph/1.6)&&Math.abs(c.v)>2){const v=near(m.position);tone(260,180,.04,.05*Math.max(.3,v),'square');setTimeout(()=>tone(230,160,.04,.04*Math.max(.3,v),'square'),70)}
 {const cs=Math.cos(c.h),sn=Math.sin(c.h);P.position.set(m.position.x+sn*(hb.z+.1),hb.y-(window.RY||.72),m.position.z+cs*(hb.z+.1))}if(shotT>.4)turn(P,c.h,8,dt);
 /* لغم تحت الحصان: بيوقعك */
 for(let i=mines.length-1;i>=0;i--){const q=mines[i];if(Math.hypot(m.position.x-q.x,m.position.z-q.z)<1.4){boomAt(q.x,.4,q.z,true);scene.remove(q.g);mines.splice(i,1);horseOut(true);horseRear(m);hp-=20*armM();SND.hurt();neigh();toast(tl('💣 الحصان داس على لغم ووقّعك! −20','💣 The horse hit a mine and threw you off! −20'));hud();break}}}
$('horseB').addEventListener('pointerdown',e=>{e.preventDefault();horseOn()?horseOut():horseIn()});
/* ===== الطيارة الشراعية (المرحلة 31 وبعدها): برج إطلاق قرب البداية، تيارات هوا صاعدة بترفعك، وقنابل صامتة بتسقطها عالعدو ===== */
let GLD=null,GLDA=null;const THM=[],GBOMB=[];
function gliderOn(){return !!(GLD&&GLD.on)}
function gliderModel(){const g=new THREE.Group(),w=new THREE.Group();g.add(w);
 const tri=(a,b,c,col)=>{const ge=new THREE.BufferGeometry();ge.setAttribute('position',new THREE.Float32BufferAttribute([...a,...b,...c],3));ge.computeVertexNormals();const ms=new THREE.Mesh(ge,new THREE.MeshLambertMaterial({color:col,side:THREE.DoubleSide}));ms.castShadow=true;w.add(ms)};
 const N=[0,.15,2.1],L=[-4.6,-.05,-1.1],R=[4.6,-.05,-1.1],C=[0,.3,-.7],LM=[-2.3,.06,.5],RM=[2.3,.06,.5];
 tri(N,LM,C,0xff7a1a);tri(LM,L,C,0xfff2d8);tri(N,C,RM,0xff7a1a);tri(RM,C,R,0xfff2d8);
 const tube=(x1,y1,z1,x2,y2,z2,r)=>{const a=new THREE.Vector3(x1,y1,z1),b=new THREE.Vector3(x2,y2,z2),l=a.distanceTo(b),c=new THREE.Mesh(new THREE.CylinderGeometry(r||.035,r||.035,l,6),M_steel);c.position.copy(a).add(b).multiplyScalar(.5);c.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),b.clone().sub(a).normalize());w.add(c)};
 tube(0,.2,2.1,0,.3,-.9,.05);tube(-4.6,-.05,-1.1,4.6,-.05,-1.1,.03);tube(0,.25,.2,-.62,-.42,.5);tube(0,.25,.2,.62,-.42,.5);tube(-.66,-.42,.5,.66,-.42,.5,.04); /* مقبض التحكم: قدّام راس الطيّار، إيديه معلّقين فيه */
 tube(0,.25,.2,0,-.75,-.2,.02);tube(0,.25,.2,-4.6,-.05,-1.1,.012);tube(0,.25,.2,4.6,-.05,-1.1,.012);
 return g}
function launchTower(){const g=new THREE.Group(),wd=new THREE.MeshLambertMaterial({color:0x7a5534}),H=10;
 [[-1.4,-1.4],[1.4,-1.4],[-1.4,1.4],[1.4,1.4]].forEach(([x,z])=>bx(.25,H,.25,wd,x,H/2,z,g));
 for(let y=2;y<H;y+=2.6){bx(3.1,.14,.14,wd,0,y,-1.4,g);bx(3.1,.14,.14,wd,0,y,1.4,g);bx(.14,.14,3.1,wd,-1.4,y,0,g);bx(.14,.14,3.1,wd,1.4,y,0,g)}
 bx(3.4,.25,3.4,wd,0,H,0,g);const rp=new THREE.Mesh(new THREE.BoxGeometry(2.2,.18,5),wd);rp.position.set(0,H-.8,3.9);rp.rotation.x=.32;rp.castShadow=true;g.add(rp);
 for(let y=.4;y<H;y+=.5)bx(1,.08,.08,wd,0,y,-1.55,g);[-.5,.5].forEach(x=>bx(.08,H,.08,wd,x,H/2,-1.55,g));
 bx(.06,3,.06,M_steel,1.4,H+1.5,1.4,g);const fl=new THREE.Mesh(new THREE.ConeGeometry(.35,1.1,4),new THREE.MeshLambertMaterial({color:0xff7a1a}));fl.rotation.z=Math.PI/2;fl.position.set(1.9,H+2.6,1.4);g.add(fl);
 return g}
function thermal(x,z,r){const g=new THREE.Group(),mt=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.55,depthWrite:false,fog:false}),pg=new THREE.PlaneGeometry(.22,.22),ps=[];
 for(let i=0;i<50;i++){const s=new THREE.Mesh(pg,mt);s.userData={a:Math.random()*6.28,rr:Math.random()*r*.8,y:Math.random()*40,sp:rnd(3,6)};g.add(s);ps.push(s)}
 const ring=new THREE.Mesh(new THREE.RingGeometry(r-.35,r,40),new THREE.MeshBasicMaterial({color:0xfff0a8,transparent:true,opacity:.35,depthWrite:false,side:THREE.DoubleSide}));ring.rotation.x=-Math.PI/2;ring.position.y=.08;g.add(ring);
 g.position.set(x,0,z);scene.add(g);THM.push({x,z,r,g,ps})}
function spawnGlider(){if(GLD)return;let x=-18,z=32;for(let i=0;i<150;i++){const a=rnd(-30,30),b=rnd(22,38);if(Math.hypot(a-OPSX.x,b-OPSX.z)>13&&free(a,b,4)&&!cov.some(o=>inside(o,a,b,3.6))&&!(CAR&&dd(CAR.m.position,{x:a,z:b})<8)&&!(HELI&&dd(HELI.m.position,{x:a,z:b})<9)&&!(JET&&dd(JET.m.position,{x:a,z:b})<11)&&!(TANK&&dd(TANK.m.position,{x:a,z:b})<8)&&!(HRS&&dd(HRS.m.position,{x:a,z:b})<5)){x=a;z=b;break}}
 const bp=base?base.position:{x:0,z:-30},h=Math.atan2(bp.x-x,bp.z-z),tw=launchTower();tw.position.set(x,0,z);tw.rotation.y=h;scene.add(tw);
 const m=gliderModel();scene.add(m);GLD={m,tw,on:false,h,v:0,alt:0,tr:0,cd:0,home:{x,z,h}};gliderHome();
 /* تيارات الهوا: وحدة قدّام البرج، والباقي بأماكن مختلفة بالخريطة */
 const fx=Math.sin(h),fz=Math.cos(h);thermal(x+fx*24,z+fz*24,12);
 for(let k=0;k<2;k++){let tx=0,tz=0;for(let i=0;i<40;i++){const a=Math.random()*6.28,r=rnd(28,52);tx=Math.sin(a)*r;tz=Math.cos(a)*r;if(!THM.some(t=>Math.hypot(t.x-tx,t.z-tz)<24))break}thermal(tx,tz,11)}
 if(!GLDA){GLDA=new THREE.Mesh(new THREE.RingGeometry(2,2.4,32),new THREE.MeshBasicMaterial({color:0xff3b2f,transparent:true,opacity:.7,depthWrite:false,side:THREE.DoubleSide}));GLDA.rotation.x=-Math.PI/2}scene.add(GLDA);GLDA.visible=false}
function gliderHome(){const g=GLD;if(!g)return;const H=g.home,fx=Math.sin(H.h),fz=Math.cos(H.h);g.h=H.h;g.v=0;g.tr=0;g.m.position.set(H.x+fx*.4,12.3,H.z+fz*.4);g.m.rotation.set(0,H.h,0);g.m.visible=true}
function gliderClear(){if(GLD){scene.remove(GLD.m);scene.remove(GLD.tw)}GLD=null;THM.forEach(t=>scene.remove(t.g));THM.length=0;GBOMB.forEach(b=>scene.remove(b.m));GBOMB.length=0;if(GLDA){scene.remove(GLDA);GLDA.visible=false}sty('gldB','display','none')}
const nearGlider=()=>GLD&&!GLD.on&&dd(P.position,GLD.home)<4.2&&P.position.y<.1&&!P.userData.climb&&!vehNow()&&!P.userData.swim;
function gliderUI(){const on=state==='play'&&GLD&&(GLD.on||nearGlider());sty('gldB','display',on?'block':'none');if(on)txt('gldB',GLD.on?tl('🪂 اترك الطيارة','🪂 Let go'):tl('🪁 طير بالطيارة الشراعية','🪁 Fly the hang glider'))}
function gliderIn(){if(state!=='play'||!nearGlider())return;const g=GLD,H=g.home;g.on=true;g.v=12;g.alt=12.3;g.tr=0;g.h=H.h;g.cd=.5;g.lt=0;P.userData.st=0;setScope(false);P.visible=true;pjv=0;camYaw=H.h-Math.PI;
 if(!gliderIn.hint){gliderIn.hint=1;if(tipOK('gliderIn.hint'))toast(tl('🪁 ⬅️➡️ لف · ⬆️ غطس (سرعة ونزول) · ⬇️ ارفع المقدمة · 🌪️ الهوا الأبيض بيرفعك · زر النار بيسقط قنبلة عالدايرة الحمرا · العدو ما بينتبهلك من فوق','🪁 ⬅️➡️ turn · ⬆️ dive (speed, lose height) · ⬇️ pull up · 🌪️ white rising air lifts you · fire drops a bomb on the red ring · enemies don\'t notice you up high'),6500)}}
function gliderOut(quiet,chute){const g=GLD;if(!g||!g.on)return;g.on=false;if(GLDA)GLDA.visible=false;
 if(chute&&P.position.y>3){state='fall';vfall=0;SND.chute()}else{P.position.y=0;pjv=0;push(P.position,BODY);if(!quiet)SND.land()}
 P.rotation.x=P.rotation.z=0;if(P.userData.gun)P.userData.gun.visible=state!=='hunt';gliderHome();hud()}
function gliderFly(dt,mx,mz){const g=GLD,m=g.m,p=clamp(-mz,-1,1),b=Math.abs(mx)>.08?clamp(mx,-1,1):0;
 let tr=-b*2.1;const r=Math.hypot(m.position.x,m.position.z);if(r>MAPR+4){const want=Math.atan2(-m.position.x,-m.position.z),d=Math.atan2(Math.sin(want-g.h),Math.cos(want-g.h));tr=clamp(d*2,-1,1)*1.4}
 g.tr+=(tr-g.tr)*Math.min(1,dt*4);g.h+=g.tr*dt;chase(g.h,dt,2.4);
 const vt=13+p*(p>0?9:6);g.v+=(vt-g.v)*Math.min(1,dt*(p>0?1.3:.9));
 let vy=-1.25-Math.max(0,p)*4.5-Math.abs(g.tr)*.25+Math.max(0,-p)*Math.max(0,g.v-7)*.5;g.lift=0;
 for(const t of THM){const d=Math.hypot(m.position.x-t.x,m.position.z-t.z);if(d<t.r){const k=1-(d/t.r)*(d/t.r);vy+=7.5*k;g.lift=Math.max(g.lift,k)}}
 g.alt=Math.min(42,g.alt+vy*dt);m.position.x+=Math.sin(g.h)*g.v*dt;m.position.z+=Math.cos(g.h)*g.v*dt;m.position.y=g.alt;
 m.rotation.set(0,g.h,0);m.rotateZ(g.tr*.32);m.rotateX(p*.18);
 const fy=g.alt-2.05;P.position.set(m.position.x,Math.max(0,fy),m.position.z);P.rotation.y=g.h;
 if(g.lift>.2&&!g.lt){g.lt=1;if(tipOK('gldLift'))toast(tl('🌪️ هوا صاعد! لف جوّاته لتعلى','🌪️ Rising air! Circle inside it to climb'),2500)}
 /* اصطدام بحيط أو بناية: بتتكسر الطيارة وبتوقع */
 for(const o of cov){if(o.low)continue;if(fy<(o.h||5)+.3&&inside(o,m.position.x,m.position.z,.6)){boomAt(m.position.x,Math.max(.5,fy+1),m.position.z,false);hp-=12*armM();SND.hurt();toast(tl('💥 خبطت بالطيارة الشراعية! −12','💥 You crashed the glider! −12'));gliderOut(true);return}}
 if(fy<=0){const hard=g.v>17;if(hard){hp-=8*armM();SND.hurt();toast(tl('🪁 هبوط قاسي! −8 · المرة الجاية ارفع المقدمة ⬇️ قبل الأرض','🪁 Hard landing! −8 · pull up ⬇️ before the ground next time'),3000)}else toast(tl('🪁 هبطت بأمان · الطيارة رجعت عالبرج','🪁 Safe landing · the glider is back on the tower'),2200);gliderOut(hard);return}
 /* القنبلة: بتنزل قدّام شوي؛ الدايرة الحمرا بتورجيك وين رح تضرب */
 const ft=Math.sqrt(2*Math.max(.5,fy+1.2)/20),ax=m.position.x+Math.sin(g.h)*g.v*ft,az=m.position.z+Math.cos(g.h)*g.v*ft;
 if(GLDA){GLDA.visible=fy>3;GLDA.position.set(ax,.1,az);GLDA.material.opacity=g.cd<=0?.8:.3}
 g.cd-=dt;if((fb||K[' '])&&g.cd<=0&&fy>3){g.cd=1.3;const bm=new THREE.Mesh(new THREE.SphereGeometry(.2,8,6),new THREE.MeshPhongMaterial({color:0x2e3328}));bm.scale.z=1.7;bm.position.set(m.position.x,fy+1.2,m.position.z);scene.add(bm);
  GBOMB.push({m:bm,vx:Math.sin(g.h)*g.v,vz:Math.cos(g.h)*g.v,vy:0});tone(700,260,.35,.05,'sine')}}
function gliderTick(dt){for(let i=GBOMB.length-1;i>=0;i--){const b=GBOMB[i],q=b.m.position;b.vy-=20*dt;q.x+=b.vx*dt;q.z+=b.vz*dt;q.y+=b.vy*dt;b.m.lookAt(q.x+b.vx,q.y+b.vy,q.z+b.vz);
  let hit=q.y<=.3;if(!hit)for(const o of cov)if(!o.low&&q.y<(o.h||5)&&inside(o,q.x,q.z,0)){hit=true;break}
  if(hit){scene.remove(b.m);GBOMB.splice(i,1);const p={x:q.x,y:Math.max(.5,q.y),z:q.z};airBlast(p,true,{hb:1});tkArea(p.x,p.z,2.6)}}
 for(const t of THM)for(const s of t.ps){const u=s.userData;u.y+=u.sp*dt;u.a+=dt*1.2;if(u.y>40)u.y=0;s.position.set(Math.sin(u.a)*u.rr,u.y,Math.cos(u.a)*u.rr);s.quaternion.copy(cam.quaternion)}}
{const b=document.createElement('button');b.id='gldB';b.style.display='none';document.body.appendChild(b);b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();if(!GLD)return;gliderOn()?gliderOut(false,true):gliderIn()})}
/* ===== الهليكوبتر (المرحلة 17 وبعدها): بتركبها، بتطير فوق الخريطة، بتطخ من الجو، وبتنزل وين ما بدك قرب مواقع العدو ===== */
let HELI=null;const HELI_ALT=13;
function spawnHeli(){if(!HELIM){HELIW=1;loadHeli();return} /* ما منحط الهليكوبتر المربّعة: منستنّى موديل الكوبرا الحقيقي */
 let x=-12,z=28;for(let i=0;i<120;i++){const a=rnd(-26,26),b=rnd(16,34);if(free(a,b,4.5)&&!cov.some(o=>inside(o,a,b,4))&&!(CAR&&dd(CAR.m.position,{x:a,z:b})<8)){x=a;z=b;break}}
 const m=makeHeli();m.position.set(x,1.25,z);m.rotation.set(0,Math.PI-Math.PI/2,0);scene.add(m);HELI={m,on:false,alt:0,h:Math.PI,v:0,hp:220,land:0,dead:false}}
function heliClear(){HELIW=0;if(HELI){scene.remove(HELI.m);if(HELI.on){engineStop();if(LOCKM)LOCKM.visible=false}}HELI=null;sty('heliB','display','none')}
const heliOn=()=>!!(HELI&&HELI.on);
const nearHeli=()=>HELI&&!HELI.dead&&!HELI.on&&dd(P.position,HELI.m.position)<4.5&&P.position.y<.1&&!P.userData.climb&&!(CAR&&CAR.on)&&!P.userData.swim;
function heliUI(){const on=state==='play'&&HELI&&!HELI.dead&&(HELI.on||nearHeli());sty('heliB','display',on?'block':'none');if(on)txt('heliB',HELI.on?(HELI.land?'⏬ عم تنزل...':'🛬 انزل هون'):'🚁 اركب الهليكوبتر')}
function heliIn(){if(!nearHeli())return;const h=HELI;h.on=true;h.land=0;h.altT=HELI_ALT;P.userData.st=0;setScope(false);P.visible=false;engineStart('heli');engineVol(.12);
 if(!heliIn.hint){heliIn.hint=1;if(tipOK('heliIn.hint'))toast('🚁 الجويستيك: ⬆️ لقدّام ⬇️ لورا ⬅️➡️ لف · ⬆️⬇️ الارتفاع بالزرّين · زر النار بيطخ عالأعداء تحت · «انزل هون» لتنزل')}}
{const b=document.createElement('button');b.id='trnB';b.style.display='none';document.body.appendChild(b);b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();const T=TRN;if(!T||state!=='play')return;
 if(T.drive){T.drive=0;engineStop()}else{T.drive=1;T.plant=0;engineStart('train');toast(tl('🚆 إنت السائق! ⬇️ اسحب الجويستيك لتحت للفرامل، ⬆️ لقدّام للسرعة','🚆 You are driving! Pull the joystick ⬇️ to brake, ⬆️ to speed up'),4000)}})}
$('heliB').addEventListener('pointerdown',e=>{e.preventDefault();if(!HELI||HELI.dead)return;if(HELI.on){if(!HELI.land&&HELI.alt>0)HELI.land=1}else heliIn()});
function heliOut(quiet){const h=HELI;if(!h||!h.on)return;h.on=false;if(LOCKM)LOCKM.visible=false;h.land=0;engineStop();const c=h.m.position;P.visible=true;
 for(const [ox,oz] of [[3.2,0],[-3.2,0],[0,3.2],[0,-3.2],[4.5,4.5],[-4.5,-4.5]]){const x=c.x+ox,z=c.z+oz;if(!cov.some(o=>inside(o,x,z,BODY))){P.position.set(x,0,z);break}}
 P.position.y=0;pjv=0;if(!quiet)SND.land();hud()}
function heliFly(dt,mx,mz){const h=HELI,m=h.m,cc=Math.cos(camYaw),sn=Math.sin(camYaw),wx=mx*cc+mz*sn,wz=mz*cc-mx*sn,l=Math.min(1,Math.hypot(wx,wz));
 if(h.land){h.v*=Math.max(0,1-dt*3);h.alt=Math.max(0,h.alt-dt*6);
  if(h.alt<=0){const q={x:m.position.x,y:0,z:m.position.z};push(q,2.4);m.position.x=q.x;m.position.z=q.z;heliOut()}}
 else{if(h.altT==null)h.altT=HELI_ALT;h.altT=clamp(h.altT+altIn()*dt*7,4,32);h.alt+=clamp(h.altT-h.alt,-dt*6,dt*6); /* الارتفاع بزرّين طلوع/نزول */
  if(h.alt>2.5){manDrive(h,dt,mx,mz,{max:15,rev:6,acc:9,brk:14,coast:4,turn:1.9,inPlace:true});chase(h.h,dt,1.8)}else h.v*=Math.max(0,1-dt*1.8)}
 m.position.x+=Math.sin(h.h)*h.v*dt;m.position.z+=Math.cos(h.h)*h.v*dt;{const r=Math.hypot(m.position.x,m.position.z),R=MAPR+10;if(r>R){m.position.x*=R/r;m.position.z*=R/r}}
 m.position.y=h.alt+1.25;m.rotation.set(0,h.h-Math.PI/2,-clamp(h.v/15,-.5,1)*.16); /* بتميل لقدّام وهي ماشية */
 spinHeli(m,dt);engineVol(.1+h.v*.012,.92+Math.abs(h.v)*.012+Math.abs(h.alt-(h.altT||h.alt))*.01);P.position.set(m.position.x,h.alt+.3,m.position.z);
 /* صواريخ الهليكوبتر: بتقفل عالهدف (حتى مقر العدو ورا السور) وبتطلق صاروخين كل شوي */
 h.rc=(h.rc||0)-dt;{const t=!h.land&&h.alt>2.5?heliTarget():null;lockMark(t&&t.o?t:null,dt);
  if(t&&(fb||K[' '])&&h.rc<=0){h.rc=1;h.wing=-(h.wing||1);play('missile',.6,rnd(1.02,1.12));
   [h.wing,-h.wing].forEach((w,k)=>setTimeout(()=>{if(!heliOn())return;const sx=Math.cos(h.h)*w*1.3,sz=-Math.sin(h.h)*w*1.3,f={x:m.position.x+Math.sin(h.h)*1.8+sx,y:m.position.y-.6,z:m.position.z+Math.cos(h.h)*1.8+sz};
    fireMissile(f,t,true);const q=MIS[MIS.length-1];q.hb=1;q.v=55;q.d=new THREE.Vector3(Math.sin(h.h),-.15,Math.cos(h.h)).normalize()},k*120))}}
 if(h.hp<=0&&!h.dead){h.dead=true;boomAt(m.position.x,m.position.y,m.position.z,true);heliOut(true);hp-=30*armM();SND.hurt();scene.remove(m);toast('🔥 الهليكوبتر انضربت ووقعت! −30');hud()}}
/* ===== المرحلة 18 وبعدها: طيارة F-14 (Muhamad Mirza Arrafi) بتركبها وبتطلق صواريخ، وهليكوبترات عدو سودا (DevPoly3D)، كلهن CC BY 4.0 ===== */
let JETM=null,EHM=null,JET=null,UFOM=null;const EH=[],MIS=[];
function loadVeh(url,cb){fetch(url).then(r=>{if(!r.ok)throw r.status;return r.arrayBuffer()}).then(buf=>new THREE.GLTFLoader().parse(buf,'',gl=>{const m=gl.scene;glbLambert(m);m.updateMatrixWorld(true);cb(m)},e=>console.warn(url,e))).catch(e=>console.warn(url,e))}
function fitVeh(m,len,rotY,axis){const w=new THREE.Group(),inner=new THREE.Group();w.add(inner);inner.add(m);inner.rotation.y=rotY;w.updateMatrixWorld(true);let bb=new THREE.Box3().setFromObject(w);
 inner.scale.setScalar(len/bb.getSize(new THREE.Vector3())[axis||'x']);w.updateMatrixWorld(true);bb=new THREE.Box3().setFromObject(w);const c=bb.getCenter(new THREE.Vector3());inner.position.set(-c.x,-bb.min.y,-c.z);w.traverse(o=>{if(o.isMesh)o.castShadow=true});return w}
function loadAir(){if(curTh==='moon'&&!UFOM&&!loadAir.u){loadAir.u=1;loadVeh('vehicles/ufo.glb',m=>{UFOM=fitVeh(m,9,0,'x');UFOM.traverse(o=>{if(o.isMesh)o.material.emissive&&o.material.emissive.setHex(0x0c2a10)});
  if(curTh==='moon')EH.forEach(h=>{if(h.hp>0&&!h.m.userData.ufo){const n=ehModel();n.position.copy(h.m.position);n.rotation.copy(h.m.rotation);scene.remove(h.m);scene.add(n);h.m=n;h.glb=1}})})}
 if(!JETM&&!loadAir.j){loadAir.j=1;loadVeh('vehicles/f14.glb',m=>{JETM=fitVeh(m,14,Math.PI);if(state!=='menu'&&vehOK('jet',18)&&!JET)spawnJet()})} /* مقدمة الطيارة على -x، منلفّها لتصير على +x */
 if(!EHM&&!loadAir.h){loadAir.h=1;loadVeh('vehicles/cobra2.glb',m=>{const ms=[];m.traverse(o=>{if(o.isMesh&&/KEEP_/.test(o.name))ms.push(o)});if(ms.length){const bb=new THREE.Box3();ms.forEach(o=>bb.expandByObject(o));const p=new THREE.Group();p.name='ROT';bb.getCenter(p.position);m.add(p);m.updateMatrixWorld(true);ms.forEach(o=>p.attach(o))}
  EHM=fitVeh(m,10,Math.PI/2,'x');EH.forEach(h=>{if(!h.glb&&h.hp>0){const n=ehModel();n.position.copy(h.m.position);n.rotation.copy(h.m.rotation);scene.remove(h.m);scene.add(n);h.m=n;h.glb=1}})})}}
const jetOn=()=>!!(JET&&JET.on);
function spawnJet(){if(!JETM)return;let x=20,z=30;for(let i=0;i<150;i++){const a=rnd(-34,34),b=rnd(14,40);if(free(a,b,8)&&!cov.some(o=>inside(o,a,b,7))&&!(CAR&&dd(CAR.m.position,{x:a,z:b})<10)&&!(HELI&&dd(HELI.m.position,{x:a,z:b})<11)){x=a;z=b;break}}
 const m=JETM.clone();m.position.set(x,0,z);m.rotation.set(0,0,0);scene.add(m);JET={m,on:false,h:Math.PI/2,v:0,alt:0,cd:0,hp:160,away:0,home:{x,z}}}
function jetClear(){if(LOCKM)LOCKM.visible=false;if(JET){scene.remove(JET.m);if(JET.on){engineStop();P.visible=true}}JET=null;sty('jetB','display','none');MIS.forEach(q=>scene.remove(q.m));MIS.length=0;EH.forEach(h=>scene.remove(h.m));EH.length=0}
const nearJet=()=>JET&&!JET.on&&!JET.away&&dd(P.position,JET.m.position)<7&&P.position.y<.1&&!P.userData.climb&&!(CAR&&CAR.on)&&!heliOn()&&!P.userData.swim;
function jetUI(){const on=state==='play'&&JET&&(JET.on||nearJet());sty('jetB','display',on?'block':'none');if(on)txt('jetB',JET.on?'🪂 اقفز بالمظلة':'✈️ اركب الـ F-14')}
$('jetB').addEventListener('pointerdown',e=>{e.preventDefault();if(!JET)return;if(JET.on)jetEject();else jetIn()});
function jetIn(){if(!nearJet())return;JET.on=true;JET.v=0;JET.alt=0;JET.up=0;JET.spT=30;JET.h=JET.m.rotation.y+Math.PI/2;P.userData.st=0;setScope(false);P.visible=false;engineStart('jet');engineVol(.2);
 if(!jetIn.hint){jetIn.hint=1;if(tipOK('jetIn.hint'))toast('✈️ الجويستيك: ⬆️ طلوع ⬇️ نزول ⬅️➡️ لف · ⏩⏪ السرعة · زر النار بيطلق صواريخ عالأهداف · «اقفز» بتنزل بالمظلة')}}
function jetEject(){const J=JET;if(!J||!J.on)return;J.on=false;if(LOCKM)LOCKM.visible=false;J.away=6;engineStop();const r=Math.hypot(J.m.position.x,J.m.position.z),R=MAPR-12,k=r>R?R/r:1;
 P.position.set(J.m.position.x*k,Math.max(14,J.alt),J.m.position.z*k);P.visible=true;P.rotation.y=J.h;state='fall';vfall=0;SND.chute();sty('jetB','display','none');hud()}
function jetGround(){const J=JET;if(!J||!J.on)return;J.on=false;if(LOCKM)LOCKM.visible=false;engineStop();const r=Math.hypot(J.m.position.x,J.m.position.z),R=MAPR-12,k=r>R?R/r:1;P.position.set(J.m.position.x*k,0,J.m.position.z*k);push(P.position,BODY);P.visible=true;
 J.m.position.set(J.home.x,0,J.home.z);J.m.rotation.set(0,0,0);J.alt=J.v=0}
/* إشارة القفل: مربّع أحمر حوالين الهدف اللي رح تروح عليه الصواريخ */
let LOCKM=null;
function lockMark(t,dt){if(!LOCKM){const g=new THREE.Group(),mt=new THREE.MeshBasicMaterial({color:0xff3b2f,transparent:true,opacity:.95,depthTest:false,depthWrite:false,fog:false});
  for(let i=0;i<4;i++){const a=new THREE.Group();a.rotation.z=i*Math.PI/2;g.add(a);const b1=new THREE.Mesh(new THREE.PlaneGeometry(.9,.18),mt);b1.position.set(1.05,1.4,0);a.add(b1);const b2=new THREE.Mesh(new THREE.PlaneGeometry(.18,.9),mt);b2.position.set(1.4,1.05,0);a.add(b2)}
  const dot=new THREE.Mesh(new THREE.RingGeometry(.22,.34,20),mt);g.add(dot);g.renderOrder=999;g.traverse(o=>o.renderOrder=999);g.visible=false;scene.add(g);LOCKM=g}
 const g=LOCKM;if(!t||!jetOn()&&!heliOn()){g.visible=false;g.userData.o=null;return}const o=t.o,x=o.m?o.m.position.x:o.g?o.g.position.x:t.x,y=o.m?o.m.position.y:o.g?o.g.position.y+1:t.y,z=o.m?o.m.position.z:o.g?o.g.position.z:t.z;
 if(g.userData.o!==o){g.userData.o=o;g.userData.k=0;if(state==='play')tone(1500,1500,.05,.05,'square')}g.userData.k=Math.min(1,(g.userData.k||0)+dt*3);
 g.visible=true;g.position.set(x,y,z);g.quaternion.copy(cam.quaternion);const d=cam.position.distanceTo(g.position);g.scale.setScalar(Math.max(1,d*.028)*(1.6-.6*g.userData.k))}
const heliFwd=q=>{const p=HELI.m.position,dx=q.x-p.x,dz=q.z-p.z,d=Math.hypot(dx,dz)||1;return (dx*Math.sin(HELI.h)+dz*Math.cos(HELI.h))/d>.5};
const heliGun=()=>{const p=HELI.m.position;return{x:p.x+Math.sin(HELI.h)*3.4,y:p.y-1.6,z:p.z+Math.cos(HELI.h)*3.4}}; /* رشاش تحت مقدّمة الهليكوبتر */
function heliTarget(){const H=HELI,p=H.m.position,fx=Math.sin(H.h),fz=Math.cos(H.h);let best=null,bs=1e9;
 const cand=(x,y,z,o,w)=>{const dx=x-p.x,dz=z-p.z,d=Math.hypot(dx,dz);if(d>70||d<3)return;const fw=(dx*fx+dz*fz)/d;if(fw<.45)return;const sc=d*Math.pow(2.2-fw,2)*w;if(sc<bs){bs=sc;best={x,y,z,o}}};
 EH.forEach(h=>{if(h.hp>0)cand(h.m.position.x,h.m.position.y,h.m.position.z,h,.8)});camps.forEach(c=>{if(!c.down)cand(c.x,1,c.z,c,.6)});turrets.forEach(t=>{if(!t.down)cand(t.x,t.y,t.z,t,.8)});en.forEach(e=>{if(e.hp>0)cand(e.g.position.x,e.g.position.y+1,e.g.position.z,e,1.1)});
 if(base&&base.hp>0)cand(base.position.x,2,base.position.z,BASET,.55);
 return best||{x:p.x+fx*40,y:0,z:p.z+fz*40}}
const BASET={m:null,g:null};
function jetTarget(){const J=JET,p=J.m.position,fx=Math.sin(J.h),fz=Math.cos(J.h);let best=null,bs=1e9;
 const cand=(x,y,z,o,w)=>{const dx=x-p.x,dz=z-p.z,d=Math.hypot(dx,dz);if(d>140||d<5)return;const fw=(dx*fx+dz*fz)/d;if(fw<.25)return;const sc=d*Math.pow(2.2-fw,2)*w;if(sc<bs){bs=sc;best={x,y,z,o}}};
 EH.forEach(h=>{if(h.hp>0)cand(h.m.position.x,h.m.position.y,h.m.position.z,h,.8)});camps.forEach(c=>{if(!c.down)cand(c.x,1,c.z,c,.55)});turrets.forEach(t=>{if(!t.down)cand(t.x,t.y,t.z,t,.9)});en.forEach(e=>{if(e.hp>0)cand(e.g.position.x,e.g.position.y+1,e.g.position.z,e,1.1)});
 return best||{x:p.x+fx*90,y:Math.max(0,p.y-12),z:p.z+fz*90}}
function fireMissile(from,tg,team){const m=new THREE.Group();cyl(.12,.12,1.3,0xdddddd,0,0,0,m).rotation.x=Math.PI/2;cyl(.001,.12,.35,0xaa2222,0,0,.8,m).rotation.x=Math.PI/2;m.position.set(from.x,from.y,from.z);scene.add(m);
 MIS.push({m,tg,team,t:team?5:3.5,v:team?78:40,d:null});SND.shot(2,.6)}
function missileTick(dt){for(let i=MIS.length-1;i>=0;i--){const q=MIS[i],p=q.m.position,o=q.tg.o;q.t-=dt;
 const tx=o&&o.m?o.m.position.x:o&&o.g?o.g.position.x:q.tg.x,ty=o&&o.m?o.m.position.y:o&&o.g?o.g.position.y+1:q.tg.y,tz=o&&o.m?o.m.position.z:o&&o.g?o.g.position.z:q.tg.z;
 const dx=tx-p.x,dy=ty-p.y,dz=tz-p.z,d=Math.hypot(dx,dy,dz)||1;
 if(q.team&&q.d){/* صاروخ موجّه: بيلف تدريجياً لجهة الهدف (ما بيقفز فجأة) */const k=Math.min(1,dt*(q.t<4.6?7:2.5));q.d.x+=(dx/d-q.d.x)*k;q.d.y+=(dy/d-q.d.y)*k;q.d.z+=(dz/d-q.d.z)*k;q.d.normalize();q.v=Math.min(110,q.v+dt*40)}
 const dir=q.team&&q.d?q.d:{x:dx/d,y:dy/d,z:dz/d},st=Math.min(d,q.v*dt);p.x+=dir.x*st;p.y+=dir.y*st;p.z+=dir.z*st;q.m.lookAt(p.x+dir.x,p.y+dir.y,p.z+dir.z);
 if(Math.random()<.7)spark(p.x,p.y,p.z,0xcccccc,1,.5,.5);
 if(q.tk&&p.y<FH+.5&&dd(p,q.o0)>3){let o=null;for(let k=1;k<=6&&!o;k++){const f=k/6,x=p.x-dir.x*st*(1-f),z=p.z-dir.z*st*(1-f);o=cov.find(c=>!c.low&&inside(c,x,z,.1));if(o){p.x=x;p.z=z}}if(o){scene.remove(q.m);MIS.splice(i,1);
  if(o===gate.c&&!gate.open){openGate(true);gateWreck(dir.x,dir.z,11);MS.ram=1;if(breach){scene.remove(breach.m);breach=null}breachUI();toast(tl('💥 القذيفة كسرت باب القاعدة! اقتحم','💥 The shell smashed the gate! Storm in'),3000)}else if(o.fort)fortBreach(p);else tkSmash(o);
  tkArea(p.x,p.z,2.6);airBlast(p,true);continue}}
 if(d<(q.team?2.2:1.2)||q.t<=0||p.y<=.2){scene.remove(q.m);MIS.splice(i,1);if(q.tk)tkArea(p.x,p.z,2.6);airBlast(p,q.team,q)}}}
function airBlast(p,team,q){boomAt(p.x,Math.max(.6,p.y),p.z,true);if(!team){if(jetOn()&&Math.hypot(p.x-JET.m.position.x,p.z-JET.m.position.z)<5&&Math.abs(p.y-JET.m.position.y)<5)JET.hp-=35;else if(!jetOn()&&dd(P.position,p)<3&&p.y<4){hp-=14*armM();SND.hurt()}return}
 if(p.y<5)nxBlast(p.x,p.z,6,40*dmgM());for(const e of en)if(e.hp>0&&dd(e.g.position,p)<6&&p.y<5){e.hp-=40*dmgM();e.lw=4;e.ld=dd(P.position,e.g.position)}
 for(const c of camps)if(!c.down&&dd(c,p)<6.5&&p.y<5)c.hp-=110;if(base.hp>0&&Math.abs(p.x-base.position.x)<6&&Math.abs(p.z-base.position.z)<6&&p.y<6){base.hp-=q&&q.hb?110:q&&q.air?15:60;if(q&&q.hb&&base.hp<=0&&!MS.hbase){MS.hbase=1;toast(tl('🚁💥 دمّرت مقر العدو من الجو!','🚁💥 You destroyed the enemy HQ from the air!'),3000)}}for(const t of turrets)if(!t.down&&dd(t,p)<5)t.hp-=80;
 for(const h of EH)if(h.hp>0&&Math.hypot(p.x-h.m.position.x,p.z-h.m.position.z)<6&&Math.abs(p.y-h.m.position.y)<6)h.hp-=60;
 for(const r of RIBS)if(r.hp>0&&dd(r.m.position,p)<5)r.hp-=45;if(SHIP&&!SHIP.down&&inShip(p.x,p.z,3))SHIP.hp-=50;
 if(!jetOn()&&dd(P.position,p)<2.5&&p.y<3){hp-=12*armM();SND.hurt()}}
function jetFly(dt,mx,mz){const J=JET,m=J.m,cc=Math.cos(camYaw),sn=Math.sin(camYaw),wx=mx*cc+mz*sn,wz=mz*cc-mx*sn,l=Math.min(1,Math.hypot(wx,wz));
 if(J.spT==null)J.spT=30;J.spT=clamp(J.spT+altIn()*dt*12,16,45);const hard=J.up&&Math.abs(mx)>.55,vt=hard?Math.min(J.spT,24):J.spT; /* بالدورة الحادة بتخفّف سرعتها لحالها لتلف بمساحة أصغر */
 J.v+=clamp(vt-J.v,-dt*(hard?14:8),dt*(J.v<10?9:6));let turnR=0,pit=0;
 if(!J.up){if(J.v>13){J.alt+=dt*9;pit=.5;if(J.alt>=12)J.up=1}} /* الإقلاع لحالو، بعدين التحكم كلّه إلك */
 else{pit=Math.abs(mz)>.12?-mz:0;J.alt=clamp(J.alt+pit*dt*12,8,70)}
 const r=Math.hypot(m.position.x,m.position.z);if(r>MAPR+55){const want=Math.atan2(-m.position.x,-m.position.z),d=Math.atan2(Math.sin(want-J.h),Math.cos(want-J.h));turnR=clamp(d*2,-1,1)*1.25}
 else if(J.alt>4&&Math.abs(mx)>.08){const k=Math.sign(mx)*Math.pow(Math.min(1,Math.abs(mx)),.8);turnR=-k*2.4}J.tr=(J.tr||0)+(turnR-(J.tr||0))*Math.min(1,dt*6);turnR=J.tr;J.h+=turnR*dt;if(J.up)chase(J.h,dt,3.2)
 m.position.x+=Math.sin(J.h)*J.v*dt;m.position.z+=Math.cos(J.h)*J.v*dt;m.position.y=J.alt;m.rotation.set(0,J.h-Math.PI/2,0);m.rotateX(-turnR*.42);m.rotateZ(pit*.25);
 engineVol(.14+J.v*.006,.8+J.v*.009);P.position.set(m.position.x,J.alt+.3,m.position.z);
 J.cd-=dt;const t=jetTarget();lockMark(t.o?t:null,dt);
 if((fb||K[' '])&&J.cd<=0&&J.alt>6){J.cd=.6;J.wing=-(J.wing||1);play('missile',.7,rnd(.93,1.08)); /* صاروخين موجّهين من الجناحين */
  [J.wing,-J.wing].forEach((w,k)=>setTimeout(()=>{if(!jetOn())return;const sx=Math.cos(J.h)*w*2.6,sz=-Math.sin(J.h)*w*2.6,f={x:m.position.x+Math.sin(J.h)*3+sx,y:J.alt-.8,z:m.position.z+Math.cos(J.h)*3+sz};
   fireMissile(f,t,true);const q=MIS[MIS.length-1];q.d=new THREE.Vector3(Math.sin(J.h),-.08,Math.cos(J.h)).normalize()},k*110))}
 if(J.hp<=0){toast('🔥 الطيارة انضربت! اقفز…');J.hp=160;jetEject();hp-=25*armM();SND.hurt();boomAt(m.position.x,m.position.y,m.position.z,true)}}
function jetTick(dt){const J=JET;if(!J||J.on)return;if(J.away>0){J.away-=dt;const m=J.m;m.visible=J.away>0;m.position.x+=Math.sin(J.h)*30*dt;m.position.z+=Math.cos(J.h)*30*dt;m.position.y+=dt*4;m.rotation.set(0,J.h-Math.PI/2,0);
 if(J.away<=0){J.away=-14}}else if(J.away<0){J.away+=dt;if(J.away>=0){J.away=0;const m=J.m;m.visible=true;m.position.set(J.home.x,0,J.home.z);m.rotation.set(0,0,0);J.alt=J.v=0;J.hp=160;toast('✈️ طيارة F-14 جديدة رجعت عالأرض')}}}
/* الهليكوبترات العدوة: بتلف حواليك وبتطخ رشاش وصواريخ؛ فيك تسقطها بالرصاص من الأرض أو بصواريخ الطيارة */
function ehModel(){if(curTh==='moon'&&UFOM){const g=UFOM.clone();g.userData={ro:g.children[0],ufo:1};return g}if(EHM){const g=EHM.clone();g.userData={ro:g.getObjectByName('ROT')};return g}const g=makeHeli();g.traverse(o=>{if(o.isMesh)o.material=new THREE.MeshLambertMaterial({color:0x1d232c})});return g}
function spawnEH(n){for(let i=0;i<n;i++){const a=i*Math.PI+rnd(-.5,.5),m=ehModel();m.position.set(Math.sin(a)*60,14,Math.cos(a)*60);scene.add(m);EH.push({m,hp:140,a,cd:rnd(2,4),mc:rnd(6,9),glb:!!EHM,fall:0,vy:0})}}
function ehTick(dt){for(let i=EH.length-1;i>=0;i--){const h=EH[i],m=h.m;
 if(h.hp<=0){if(!h.fall){h.fall=1;MS.ehk=(MS.ehk||0)+1;cash+=100;toast(m.userData.ufo?'🛸 أسقطت صحن طاير! +100 💵':'🚁 أسقطت هليكوبتر عدو! +100 💵');boomAt(m.position.x,m.position.y,m.position.z,true)}
  h.vy-=12*dt;m.position.y+=h.vy*dt;m.rotation.y+=dt*5;if(Math.random()<.6)spark(m.position.x,m.position.y+1,m.position.z,0x333333,2,1,.8);if(m.position.y<=.5){boomAt(m.position.x,.8,m.position.z,true);scene.remove(m);EH.splice(i,1)}continue}
 if(m.userData.ro)m.userData.ro.rotation.y+=dt*(m.userData.ufo?2.5:28);
 const pp=jetOn()?JET.m.position:P.position;h.a+=dt*.22;const R=jetOn()?30:24,tx=pp.x+Math.sin(h.a)*R,tz=pp.z+Math.cos(h.a)*R,ty=jetOn()?Math.max(12,JET.alt-2):13;
 const dx=tx-m.position.x,dz=tz-m.position.z,d=Math.hypot(dx,dz)||1,sp=Math.min(d,(jetOn()?20:10)*dt);m.position.x+=dx/d*sp;m.position.z+=dz/d*sp;m.position.y+=(ty-m.position.y)*Math.min(1,dt);
 const face=Math.atan2(pp.x-m.position.x,pp.z-m.position.z);m.rotation.set(0,face-Math.PI/2,0);m.rotateZ(-.12);
 if(state!=='play'&&state!=='fall'&&state!=='drop')continue;const dist=Math.hypot(pp.x-m.position.x,pp.z-m.position.z);
 h.cd-=dt;if(h.cd<=0&&dist<48){h.cd=jetOn()?rnd(1.4,2.2):rnd(2.2,3.4);if(jetOn()){if(Math.random()<.35)fireMissile({x:m.position.x,y:m.position.y-1,z:m.position.z},{x:pp.x,y:pp.y,z:pp.z,o:JET},false)}
  else for(let k=0;k<3;k++)setTimeout(()=>{if(h.hp<=0||state!=='play')return;const q=m.position,ax=P.position.x-q.x,az=P.position.z-q.z,l=Math.hypot(ax,az)||1;shoot({x:q.x,y:q.y-1.4,z:q.z},ax/l,az/l,false,1,.05,null,-(q.y-.4)/l*34);bul[bul.length-1].pd=4;bul[bul.length-1].t=2},k*120)}
 h.mc-=dt;if(h.mc<=0&&!jetOn()&&dist<45&&state==='play'){h.mc=rnd(10,14);fireMissile({x:m.position.x,y:m.position.y-1,z:m.position.z},{x:P.position.x,y:.5,z:P.position.z},false);toast('⚠️ صاروخ جاي عليك! تحرّك')}}}
const nearEH=()=>{let b=null,bd=34;for(const h of EH){if(h.hp<=0)continue;const d=dd(h.m.position,P.position);if(d<bd){bd=d;b=h}}return b};
/* ===== المرحلة 19 وبعدها: دبابة T-72 (Muhamad Mirza Arrafi، CC BY 4.0): بطيئة وقوية، مدفع بيهد الأبراج والمخازن، والرصاص ما بيأثّر فيها كتير ===== */
let TANKM=null,TANK=null;const tankOn=()=>!!(TANK&&TANK.on);
function loadTank(){if(TANKM||loadTank.l)return;loadTank.l=1;loadVeh('vehicles/t72.glb',m=>{TANKM=fitVeh(m,8.5,Math.PI,'z');if(state!=='menu'&&vehOK('tank',19)&&!TANK)spawnTank()})} /* مقدمة الدبابة على -z، منلفّها لتصير +z */
function spawnTank(){if(!TANKM)return;let x=-20,z=30;for(let i=0;i<150;i++){const a=rnd(-30,30),b=rnd(14,38);if(free(a,b,5)&&!cov.some(o=>inside(o,a,b,4.5))&&!(CAR&&dd(CAR.m.position,{x:a,z:b})<8)&&!(HELI&&dd(HELI.m.position,{x:a,z:b})<9)&&!(JET&&dd(JET.m.position,{x:a,z:b})<11)){x=a;z=b;break}}
 const m=TANKM.clone();m.position.set(x,0,z);m.rotation.y=Math.PI;scene.add(m);TANK={m,on:false,h:Math.PI,v:0,hp:420,cd:0,st:0,rev:0,dead:false}}
function tankClear(){if(TANK){scene.remove(TANK.m);if(TANK.on){engineStop();P.visible=true}}TANK=null;sty('tankB','display','none')}
const nearTank=()=>TANK&&!TANK.dead&&!TANK.on&&dd(P.position,TANK.m.position)<5.5&&P.position.y<.1&&!P.userData.climb&&!(CAR&&CAR.on)&&!heliOn()&&!jetOn()&&!P.userData.swim;
function tankUI(){const on=state==='play'&&TANK&&!TANK.dead&&(TANK.on||nearTank());sty('tankB','display',on?'block':'none');if(on)txt('tankB',TANK.on?'🚶 انزل من الدبابة':'🛡️ اركب الدبابة')}
$('tankB').addEventListener('pointerdown',e=>{e.preventDefault();if(!TANK||TANK.dead)return;if(TANK.on)tankOut();else tankIn()});
function tankIn(){if(!nearTank())return;TANK.on=true;P.userData.st=0;setScope(false);P.visible=false;engineStart('tank');engineVol(.18);
 if(!tankIn.hint){tankIn.hint=1;if(tipOK('tankIn.hint'))toast('🛡️ ⬆️ لقدّام · ⬇️ لورا · ⬅️➡️ بتلف بمحلها · زر النار = قذيفة مدفع (كل 2 ثانية) · بتهد الأبراج والمخازن')}}
function tankOut(quiet){const T=TANK;if(!T||!T.on)return;T.on=false;engineStop();const c=T.m.position,h=T.h;
 for(const [ox,oz] of [[3,0],[-3,0],[0,-5.5],[0,5.5],[3.5,3],[-3.5,-3]]){const x=c.x+Math.cos(h)*ox+Math.sin(h)*oz,z=c.z-Math.sin(h)*ox+Math.cos(h)*oz;if(!cov.some(o=>inside(o,x,z,BODY))){P.position.set(x,0,z);break}}
 P.position.y=0;pjv=0;P.visible=true;if(!quiet)SND.step();hud()}
function tankTarget(){const T=TANK,p=T.m.position,fx=Math.sin(T.h),fz=Math.cos(T.h);let best=null,bs=1e9;
 const cand=(x,y,z,o,w)=>{const dx=x-p.x,dz=z-p.z,d=Math.hypot(dx,dz);if(d>48||d<2)return;const fw=(dx*fx+dz*fz)/d;if(fw<.55)return;const sc=d*(1+(1-fw)*4)*w;if(sc<bs){bs=sc;best={x,y,z,o}}};
 turrets.forEach(t=>{if(!t.down)cand(t.x,t.y,t.z,t,.6)});camps.forEach(c=>{if(!c.down)cand(c.x,1,c.z,c,.7)});en.forEach(e=>{if(e.hp>0)cand(e.g.position.x,e.g.position.y+1,e.g.position.z,e,1)});
 if(base.hp>0)cand(base.position.x,1.5,base.position.z,null,gate.open?.8:1.1);if(!gate.open)cand(gate.c.x,1.4,gate.c.z,null,.75);EH.forEach(h=>{if(h.hp>0)cand(h.m.position.x,h.m.position.y,h.m.position.z,h,1.2)});
 return best||{x:p.x+fx*35,y:1,z:p.z+fz*35}}
function tankDrive(dt,mx,mz){const T=TANK,m=T.m,cc=Math.cos(camYaw),sn=Math.sin(camYaw),wx=mx*cc+mz*sn,wz=mz*cc-mx*sn,l=Math.min(1,Math.hypot(wx,wz));
 manDrive(T,dt,mx,mz,{max:8,rev:4,acc:5,brk:10,coast:5,turn:2.2,inPlace:true});chase(T.h,dt,1.6); /* الدبابة بتلف بمحلها */
 const ox=m.position.x,oz=m.position.z;_cp.x=ox+Math.sin(T.h)*T.v*dt;_cp.y=0;_cp.z=oz+Math.cos(T.h)*T.v*dt;ramGate(T,_cp,3.4,5);tkPlow(T,_cp);push(_cp,2);
 for(const k of [3,-3]){const sx=Math.sin(T.h)*k,sz=Math.cos(T.h)*k,q={x:_cp.x+sx,y:0,z:_cp.z+sz};push(q,1.8);_cp.x=q.x-sx;_cp.z=q.z-sz}
 const moved=Math.hypot(_cp.x-ox,_cp.z-oz),want=Math.abs(T.v)*dt;if(want>.02&&moved<want*.4){T.st+=dt;T.v*=.9}else T.st=0;
 m.position.x=_cp.x;m.position.z=_cp.z;m.rotation.y=T.h;m.position.y=Math.abs(T.v)>.5?Math.sin(performance.now()/55)*.025:0;
 engineVol(.12+Math.abs(T.v)*.02,.82+Math.abs(T.v)*.05);P.position.set(m.position.x,1.6,m.position.z);
 if(Math.abs(T.v)>2)for(const e of en){if(e.hp>0&&!e.wc&&e.g.position.y<.5&&dd(e.g.position,m.position)<3.2){e.hp=0;e.lw=null;SND.flesh(1);spark(e.g.position.x,1,e.g.position.z,0x8a1c14,14,4,.5)}}
 for(let i=mines.length-1;i>=0;i--){const q=mines[i];if(Math.hypot(m.position.x-q.x,m.position.z-q.z)<2.6){boomAt(q.x,.4,q.z,true);T.hp-=40;scene.remove(q.g);mines.splice(i,1);toast('💣 الدبابة داست على لغم!')}}
 T.cd-=dt;if((fb||K[' '])&&T.cd<=0){T.cd=2;play('cannon',.95,rnd(.94,1.04));const t=tankTarget(),fx=Math.sin(T.h),fz=Math.cos(T.h);T.h+=0;
  const mp={x:m.position.x+fx*5.2,y:2.2,z:m.position.z+fz*5.2};boomAt(mp.x,mp.y,mp.z,false);shakeT=Math.max(shakeT,.35);fireMissile(mp,t,true);MIS[MIS.length-1].v=75;MIS[MIS.length-1].tk=1;MIS[MIS.length-1].o0={x:mp.x,z:mp.z};MIS[MIS.length-1].m.scale.setScalar(.8)}
 if(T.hp<=0){T.dead=true;boomAt(m.position.x,1.5,m.position.z,true);tankOut(true);hp-=30*armM();SND.hurt();m.traverse(o=>{if(o.isMesh){o.material=o.material.clone();o.material.color.setHex(0x222222)}});toast('🔥 الدبابة انضربت وخربت! −30');hud()}}
/* ===== المرحلة 20: معركة البحر — زورق سريع (wallstreetgoat)، زوارق عدو RIB (PVE-visp)، بارجة (-X-ScornGames)، طيارة PBY (manilov.ap)؛ كلهن CC BY 4.0 ===== */
let SEAM={},BOAT=null,SHIP=null;const RIBS=[];const boatOn=()=>!!(BOAT&&BOAT.on);
const SHIPX=86,SHIPZ=-12,inShip=(x,z,r)=>Math.abs(x-SHIPX)<3.6+(r||0)&&Math.abs(z-SHIPZ)<17+(r||0);
const seaOK=p=>seaAt(p)&&p.x<95&&p.z<95&&!inShip(p.x,p.z,1);
function loadSea(){if(loadSea.l)return;loadSea.l=1;const done=()=>{if(state!=='menu'&&lvl().naval&&mission<=LV.length)seaSpawn()};
 loadVeh('vehicles/speedboat.glb',m=>{SEAM.boat=fitVeh(m,7,0,'z');done()});loadVeh('vehicles/rib.glb',m=>{SEAM.rib=fitVeh(m,8,Math.PI/2,'z');done()});
 loadVeh('vehicles/warship.glb',m=>{SEAM.ship=fitVeh(m,36,Math.PI/2,'z');done()});loadVeh('vehicles/pby.glb',m=>{SEAM.pby=fitVeh(m,24,0,'x');done()})}
function seaSpawn(){
 if(!BOAT&&SEAM.boat){const m=SEAM.boat.clone();m.position.set(59,-.35,30);scene.add(m);BOAT={m,on:false,h:Math.PI/2,v:0,hp:200,dead:false};m.rotation.y=BOAT.h}
 if(!SHIP&&SEAM.ship){const m=SEAM.ship.clone();m.position.set(SHIPX,-2.2,SHIPZ);scene.add(m);SHIP={m,hp:300,max:300,cd:5,down:false,t:0,q:4}}
 if(!RIBS.length&&SEAM.rib&&!seaSpawn.r){seaSpawn.r=1;[[75,-50],[75,40],[20,75]].forEach(([x,z],i)=>{const m=SEAM.rib.clone();m.position.set(x,-.45,z);scene.add(m);const tg=new THREE.Mesh(INTEL,new THREE.MeshBasicMaterial({color:0xff3b30,fog:false})),ws=m.scale.x||1;tg.scale.setScalar(6/ws);tg.position.y=6/ws;m.add(tg);RIBS.push({m,hp:45,wp:i*2,cd:rnd(1,3),h:0,sink:0,tg})})}
 if(SEAM.pby&&!seaSpawn.p){seaSpawn.p=1;const m=SEAM.pby.clone();m.position.set(76,-.6,-48);m.rotation.y=.9;scene.add(m);RIBS.deco=m}}
function seaClear(){if(BOAT){scene.remove(BOAT.m);if(BOAT.on){engineStop();P.visible=true}}BOAT=null;if(SHIP)scene.remove(SHIP.m);SHIP=null;RIBS.forEach(r=>scene.remove(r.m));if(RIBS.deco)scene.remove(RIBS.deco);RIBS.deco=null;RIBS.length=0;seaSpawn.r=seaSpawn.p=0;sty('boatB','display','none')}
const nearBoat=()=>BOAT&&!BOAT.dead&&!BOAT.on&&dd(P.position,BOAT.m.position)<6.5&&!P.userData.climb&&!(CAR&&CAR.on)&&!heliOn()&&!jetOn()&&!tankOn();
function boatUI(){const on=state==='play'&&BOAT&&!BOAT.dead&&(BOAT.on||nearBoat());sty('boatB','display',on?'block':'none');if(on)txt('boatB',BOAT.on?'🚶 انزل من الزورق':'🚤 اركب الزورق')}
$('boatB').addEventListener('pointerdown',e=>{e.preventDefault();if(!BOAT||BOAT.dead)return;if(BOAT.on)boatOut();else boatIn()});
function boatIn(){if(!nearBoat())return;BOAT.on=true;P.userData.st=1;P.userData.swim=false;P.userData.gun.visible=true;setScope(false);engineStart('boat');engineVol(.12);
 if(!boatIn.hint){boatIn.hint=1;if(tipOK('boatIn.hint'))toast('🚤 ⬆️ بنزين · ⬇️ فرامل ورجوع · ⬅️➡️ دركسيون · فيك تطخ وإنت سايق · دمّر زوارق العدو والبارجة')}}
function boatOut(quiet){const B=BOAT;if(!B||!B.on)return;B.on=false;B.v=0;engineStop();P.userData.st=0;const c=B.m.position;let best=null,bd=1e9;
 for(let a=0;a<6.28;a+=.4)for(const r of [3,5,8]){const q={x:c.x+Math.sin(a)*r,z:c.z+Math.cos(a)*r};if(!seaAt(q)&&!cov.some(o=>inside(o,q.x,q.z,BODY))){const d=r;if(d<bd){bd=d;best=q}}}
 if(best)P.position.set(best.x,0,best.z);else P.position.set(c.x-2,0,c.z);P.position.y=0;pjv=0;if(!quiet)SND.step();hud()}
function boatDrive(dt,mx,mz){const B=BOAT,m=B.m,cc=Math.cos(camYaw),sn=Math.sin(camYaw),wx=mx*cc+mz*sn,wz=mz*cc-mx*sn,l=Math.min(1,Math.hypot(wx,wz));
 manDrive(B,dt,mx,mz,{max:17,rev:4,acc:6,brk:10,coast:2.5,turn:1.9,min:.3});chase(B.h,dt,1.8);
 const q={x:m.position.x+Math.sin(B.h)*B.v*dt,z:m.position.z+Math.cos(B.h)*B.v*dt};if(seaOK(q)){m.position.x=q.x;m.position.z=q.z}else B.v*=-.3;
 const t=performance.now()/1000;m.position.y=-.35+Math.sin(t*2.2)*.06;m.rotation.set(-Math.min(.12,B.v*.008),B.h,Math.sin(t*1.7)*.04);
 if(B.v>3&&Math.random()<.6){const bx=m.position.x-Math.sin(B.h)*3.3,bz=m.position.z-Math.cos(B.h)*3.3;spark(bx,.15,bz,0xe8f6ff,3,2,.5,.7)}
 engineVol(.08+Math.abs(B.v)*.012,.78+Math.abs(B.v)*.03);P.position.set(m.position.x-Math.sin(B.h)*.6,.25+m.position.y+.35,m.position.z-Math.cos(B.h)*.6);P.userData.st=1;
 for(const r of RIBS)if(r.hp>0&&dd(r.m.position,m.position)<5&&B.v>8){r.hp-=20;B.v*=-.4;B.hp-=15;boomAt((r.m.position.x+m.position.x)/2,.6,(r.m.position.z+m.position.z)/2,false)}
 if(B.hp<=0){B.dead=true;boomAt(m.position.x,.8,m.position.z,true);boatOut(true);hp-=20*armM();SND.hurt();scene.remove(m);toast('🔥 الزورق انفجر! −20 · كمّل سباحة');hud()}}
const RIBWP=[[78,-58],[78,-25],[78,15],[78,55],[60,76],[20,76],[-20,76],[-55,76]];
function seaTick(dt){const t=performance.now()/1000,pp=P.position;
 if(BOAT&&!BOAT.on&&!BOAT.dead){BOAT.m.position.y=-.35+Math.sin(t*2)*.05}
 if(RIBS.deco)RIBS.deco.position.y=-.6+Math.sin(t*1.3)*.08;
 for(let i=RIBS.length-1;i>=0;i--){const r=RIBS[i],m=r.m;
  if(r.hp<=0){if(!r.sink){r.sink=1;if(r.tg)r.tg.visible=false;MS.ribk=(MS.ribk||0)+1;cash+=60;boomAt(m.position.x,.8,m.position.z,true);toast('🚤 غرّقت زورق عدو! +60 💵')}m.position.y-=dt*.8;m.rotation.z+=dt*.3;if(m.position.y<-4){scene.remove(m);RIBS.splice(i,1)}continue}
  const dP=dd(m.position,pp),chase=dP<38&&state==='play';let tx,tz;
  if(chase){const a=Math.atan2(m.position.x-pp.x,m.position.z-pp.z)+dt*.4;tx=pp.x+Math.sin(a)*13;tz=pp.z+Math.cos(a)*13}else{/* الطريق رايح جاي عالبحر (مش لفّة): من آخر نقطة ما في بحر لأول نقطة، فكانت الزوارق تنزلق لبرّا الخريطة */
   if(!r.dir)r.dir=1;if(Math.hypot(m.position.x,m.position.z)>104||m.position.x<-62){let bi=0,bd=1e9;RIBWP.forEach((w,k)=>{const d=Math.hypot(w[0]-m.position.x,w[1]-m.position.z);if(d<bd){bd=d;bi=k}});r.wp=bi}
   r.wp=clamp(r.wp,0,RIBWP.length-1);const w=RIBWP[r.wp];tx=w[0];tz=w[1];if(Math.hypot(tx-m.position.x,tz-m.position.z)<4){if(r.wp+r.dir<0||r.wp+r.dir>=RIBWP.length)r.dir=-r.dir;r.wp+=r.dir}}
  const want=Math.atan2(tx-m.position.x,tz-m.position.z),d=Math.atan2(Math.sin(want-r.h),Math.cos(want-r.h));r.h+=clamp(d,-1,1)*1.6*dt;
  const q={x:m.position.x+Math.sin(r.h)*10*dt,z:m.position.z+Math.cos(r.h)*10*dt};if(seaOK(q)&&Math.hypot(q.x,q.z)<106&&q.x>-64&&!(BOAT&&dd(q,BOAT.m.position)<4)){m.position.x=q.x;m.position.z=q.z}else r.h+=dt*2;
  m.position.y=-.45+Math.sin(t*2+i)*.06;m.rotation.set(0,r.h,Math.sin(t*1.6+i)*.05);if(Math.random()<.4)spark(m.position.x-Math.sin(r.h)*3.5,.15,m.position.z-Math.cos(r.h)*3.5,0xe8f6ff,2,1.5,.4,.7);
  r.cd-=dt;if(r.cd<=0&&dP<34&&state==='play'){r.cd=rnd(1.8,2.8);for(let k=0;k<3;k++)setTimeout(()=>{if(r.hp<=0||state!=='play')return;const ax=P.position.x-m.position.x,az=P.position.z-m.position.z,l=Math.hypot(ax,az)||1;shoot({x:m.position.x,y:0,z:m.position.z},ax/l,az/l,false,1,.07,null,0);bul[bul.length-1].pd=3;bul[bul.length-1].t=1.4},k*130)}}
 if(SHIP&&!SHIP.down){const S=SHIP;S.m.position.y=-2.2+Math.sin(t*.8)*.1;S.m.rotation.z=Math.sin(t*.6)*.015;
  if(S.hp<=0){S.down=true;MS.ship=1;cash+=200;toast('🚢 البارجة غرقت! +200 💵');for(let k=0;k<5;k++)setTimeout(()=>boomAt(SHIPX+rnd(-2,2),3,SHIPZ+rnd(-14,14),true),k*350)}
  else{const q=Math.ceil(S.hp/S.max*4);if(q<S.q){S.q=q;toast('🚢 البارجة: '+Math.round(S.hp/S.max*100)+'%')}
   S.cd-=dt;const dS=Math.hypot(pp.x-SHIPX,pp.z-SHIPZ);if(S.cd<=0&&dS<85&&state==='play'){S.cd=rnd(3.5,5);fireMissile({x:SHIPX-2.5,y:5,z:SHIPZ+rnd(-10,10)},{x:pp.x+rnd(-2.5,2.5),y:.3,z:pp.z+rnd(-2.5,2.5)},false);MIS[MIS.length-1].v=34;if(!seaTick.w){seaTick.w=1;toast('⚠️ البارجة عم تقصفك! ضل تتحرّك')}}}}
 else if(SHIP&&SHIP.down&&SHIP.m.position.y>-9){SHIP.m.position.y-=dt*.7;SHIP.m.rotation.z+=dt*.02}}
