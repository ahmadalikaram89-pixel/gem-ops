/* ===== الطائرة والمظلة ===== */
/* ===== طائرة نقل عسكرية (على طراز C-130): جسم انسيابي، جناح علوي مستدق، 4 محركات بمراوح، ذيل مرفوع ===== */
const planeTex=(()=>{const c=document.createElement('canvas'),W=512,H=256;c.width=W;c.height=H;const g=c.getContext('2d');
 g.fillStyle='#6b746a';g.fillRect(0,0,W,H);for(let i=0;i<2500;i++){g.fillStyle=`rgba(${Math.random()<.5?'255,255,255':'0,0,0'},${Math.random()*.05})`;g.fillRect(Math.random()*W,Math.random()*H,3,2)}
 g.strokeStyle='rgba(30,35,30,.45)';g.lineWidth=1.2;for(let x=0;x<W;x+=32){g.beginPath();g.moveTo(x,0);g.lineTo(x,H);g.stroke()}for(let y=0;y<H;y+=42){g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke()}
 g.fillStyle='rgba(20,25,20,.5)';for(let x=4;x<W;x+=8)for(let y=21;y<H;y+=42)g.fillRect(x,y,1.5,1.5);
 const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;return t})();
/* طيارة الإنزال الحقيقية C-17 (Muhamad Mirza Arrafi، CC BY 4.0). إذا لسا ما حمّلت، منرسم الطيارة القديمة */
let C17=null,C17L=0;
function glbLambert(m){m.traverse(o=>{if(!o.isMesh)return;if(!o.geometry.attributes.normal)o.geometry.computeVertexNormals();const a=o.material,map=a.map;if(map)map.encoding=THREE.LinearEncoding;
 o.material=new THREE.MeshLambertMaterial({map:map||null,color:a.color?a.color.clone():0xffffff,transparent:a.transparent,opacity:a.opacity,alphaTest:a.alphaTest||0,side:a.side});o.castShadow=true})}
function loadC17(){if(C17||C17L)return;C17L=1;fetch('vehicles/c17.glb').then(r=>{if(!r.ok)throw r.status;return r.arrayBuffer()}).then(buf=>new THREE.GLTFLoader().parse(buf,'',gl=>{const m=gl.scene;glbLambert(m);
  const w=new THREE.Group(),inner=new THREE.Group();w.add(inner);inner.add(m);w.updateMatrixWorld(true);let bb=new THREE.Box3().setFromObject(w);const k=28/bb.getSize(new THREE.Vector3()).x;inner.scale.setScalar(k);
  w.updateMatrixWorld(true);bb=new THREE.Box3().setFromObject(w);const c=bb.getCenter(new THREE.Vector3());inner.position.set(-c.x,-c.y,-c.z);C17=w},e=>{console.warn('c17',e);C17L=0})).catch(e=>{console.warn('c17',e);C17L=0})}
function makePlane(){if(C17){const g=C17.clone();g.userData={props:[]};return g}
 const g=new THREE.Group();g.userData.props=[];
 const M=new THREE.MeshLambertMaterial({map:planeTex}),Md=new THREE.MeshLambertMaterial({color:0x3f4740}),Mg=new THREE.MeshLambertMaterial({color:0x0e1a22}),Mb=new THREE.MeshLambertMaterial({color:0x161616});
 const add=(geo,m,x,y,z,p)=>{const o=new THREE.Mesh(geo,m);o.position.set(x||0,y||0,z||0);(p||g).add(o);return o};
 /* الجسم: منحنى دوراني من الذيل للأنف، والذيل مرفوع لفوق */
 const prof=[[0,-13.4],[.3,-13.2],[.75,-11.5],[1.25,-9.5],[1.75,-7],[2,-4.5],[2.05,0],[2.05,5.5],[1.95,7.4],[1.7,8.7],[1.25,9.8],[.7,10.5],[.25,10.85],[0,10.95]].map(q=>new THREE.Vector2(q[0],q[1]));
 const fg=new THREE.LatheGeometry(prof,24),fp=fg.attributes.position;
 for(let i=0;i<fp.count;i++){const y=fp.getY(i);let x=fp.getX(i);if(y<-4)x-=(-4-y)*.17;if(y>7.5)x-=(y-7.5)*.06;fp.setX(i,x)}
 fg.computeVertexNormals();const fus=add(fg,M);fus.rotation.z=-Math.PI/2;fus.scale.set(1,1,1);
 /* زجاج قمرة القيادة وشبابيك الجنب */
 [-.95,-.32,.32,.95].forEach((z,i)=>{const w=add(new THREE.BoxGeometry(.75,.42,.5),Mg,8.95,1.32,z);w.rotation.z=-.55;w.rotation.y=z*.25});
 for(let x=-5;x<=5;x+=1.6)[-2.02,2.02].forEach(z=>{const w=add(new THREE.CircleGeometry(.2,10),Mg,x,.7,z);w.rotation.y=z>0?0:Math.PI});
 add(new THREE.BoxGeometry(1.4,1.9,.05),Md,6.2,-.1,2.04);  /* باب الجنب */
 /* بطن ومكان العجلات */
 [-1,1].forEach(sd=>{const sp=add(new THREE.BoxGeometry(6.5,1.1,.9),M,.2,-1.45,sd*1.85);sp.rotation.x=sd*.18});
 /* الجناح: شكل مستدق مبثوق */
 const ws=new THREE.Shape();ws.moveTo(2.2,0);ws.lineTo(1.5,14.5);ws.lineTo(-.6,14.5);ws.lineTo(-2,0);ws.lineTo(-.6,-14.5);ws.lineTo(1.5,-14.5);ws.closePath();
 const wg=new THREE.ExtrudeGeometry(ws,{depth:.32,bevelEnabled:true,bevelSize:.08,bevelThickness:.08,bevelSegments:1});const wing=add(wg,M,1.2,1.95,0);wing.rotation.x=-Math.PI/2;
 /* أربع محركات بمراوح */
 [-9.6,-5,5,9.6].forEach(z=>{const ng=new THREE.LatheGeometry([[0,-1.8],[.45,-1.6],[.62,-.6],[.6,1.4],[.42,2.2],[0,2.4]].map(q=>new THREE.Vector2(q[0],q[1])),14);
  const n=add(ng,Md,2.3,1.75,z);n.rotation.z=-Math.PI/2;
  const p=new THREE.Group();p.position.set(4.75,1.75,z);g.add(p);add(new THREE.ConeGeometry(.3,.6,12),Mb,.2,0,0,p).rotation.z=-Math.PI/2;
  for(let i=0;i<4;i++){const a=new THREE.Group();a.rotation.x=i*Math.PI/2;p.add(a);const bl=add(new THREE.BoxGeometry(.06,1.95,.28),Mb,0,1,0,a);bl.rotation.y=.35}
  const disc=add(new THREE.CircleGeometry(2,24),new THREE.MeshBasicMaterial({color:0x222222,transparent:true,opacity:.12,side:THREE.DoubleSide,depthWrite:false}),.05,0,0,p);disc.rotation.y=Math.PI/2;
  g.userData.props.push(p)});
 /* الذيل العمودي والأفقي */
 const fs=new THREE.Shape();fs.moveTo(-1,0);fs.lineTo(3.4,0);fs.lineTo(1.2,6);fs.lineTo(-.6,6);fs.closePath();
 const fin=add(new THREE.ExtrudeGeometry(fs,{depth:.28,bevelEnabled:false}),M,-13.6,1.9,-.14);
 add(new THREE.BoxGeometry(1.8,.6,.32),new THREE.MeshLambertMaterial({color:0x9a2f24}),-13.1,7.4,0).rotation.z=.33;
 const hs=new THREE.Shape();hs.moveTo(1.4,0);hs.lineTo(.4,5.4);hs.lineTo(-1,5.4);hs.lineTo(-1.6,0);hs.lineTo(-1,-5.4);hs.lineTo(.4,-5.4);hs.closePath();
 const hz=add(new THREE.ExtrudeGeometry(hs,{depth:.2,bevelEnabled:false}),M,-12.2,2.05,0);hz.rotation.x=-Math.PI/2;
 /* هوائي وضو أحمر */
 add(new THREE.BoxGeometry(.06,.7,.06),Mb,3,2.4,0);add(new THREE.SphereGeometry(.12,8,6),new THREE.MeshBasicMaterial({color:0xff3322}),-1,-1.95,0);
 return g}
function makeChute(){const g=new THREE.Group(),n=10;
 for(let i=0;i<n;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(2.3,3,6,i*Math.PI*2/n,Math.PI*2/n,0,Math.PI*.42),new THREE.MeshLambertMaterial({color:GV.eq.g3?new THREE.Color().setHSL(i/n,.85,.55):i%2?0x59683c:0x7c8555,side:THREE.DoubleSide}));m.position.y=3.3;m.scale.y=.8;g.add(m)}
 const pts=[];for(let i=0;i<n;i++){const a=i*Math.PI*2/n;pts.push(new THREE.Vector3(Math.cos(a)*2.23,3.75,Math.sin(a)*2.23),new THREE.Vector3(0,1.6,0))}
 g.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(pts),new THREE.LineBasicMaterial({color:0x222222})));return g}

/* ===== التصادم والسواتر ===== */
const BODY=.65;
function push(p,r){for(let k=0;k<2;k++)for(const o of cov){if(o.low&&p.y>.55)continue; /* فوق الساتر المنخفض وقت القفز */
  if(o.r){const dx=p.x-o.x,dz=p.z-o.z,d=Math.hypot(dx,dz),m=o.r+r;if(d<m&&d>0){p.x=o.x+dx/d*m;p.z=o.z+dz/d*m}}
  else{if(o.holes&&inHole(o,p.x,p.z))continue;const dx=p.x-o.x,dz=p.z-o.z,ox=o.hx+r-Math.abs(dx),oz=o.hz+r-Math.abs(dz);if(ox>0&&oz>0){if(ox<oz)p.x+=dx<0?-ox:ox;else p.z+=dz<0?-oz:oz}}}
 if(TW||TRN)return; /* بالعمارة الحيطان هي الحدود */
 {const r=Math.hypot(p.x,p.z);if(r>MAPR){p.x*=MAPR/r;p.z*=MAPR/r}if(curTh==='coast'){if(PIER&&(onPier(p)||p!==P.position&&p.x>PIER.x0-4&&p.z>PIER.z0-4&&p.z<PIER.z1+4)){if(p!==P.position){p.x=clamp(p.x,PIER.x0+.6,PIER.x1-.6);p.z=clamp(p.z,PIER.z0+.6,PIER.z1-.6)}}else if(p===P.position&&SWIMOK()){p.x=Math.min(p.x,96);p.z=Math.min(p.z,96)}else{p.x=Math.min(p.x,52);p.z=Math.min(p.z,52)}}}} /* الخريطة دايرة نص قطرها 80م، وبالساحل البحر حد */
const MAPR=80;
const inside=(o,x,z,pad)=>o.r?Math.hypot(x-o.x,z-o.z)<o.r+pad:Math.abs(x-o.x)<o.hx+pad&&Math.abs(z-o.z)<o.hz+pad&&!(o.holes&&inHole(o,x,z));
const nextTo=p=>cov.filter(o=>inside(o,p.x,p.z,1.25));
/* هل الطلقة بتوصل؟ الساتر المنخفض بيوقفها إلا إذا كان حدّ المطلق (بيطخ من فوقه) */
let LCT=0;
function lowClear(a,b,over){const d=dd(a,b),n=Math.ceil(d/.4);for(let i=1;i<n;i++){const x=a.x+(b.x-a.x)*i/n,z=a.z+(b.z-a.z)*i/n;
 if(cov.some(o=>o.low&&!(o.pk>AIT)&&!over.includes(o)&&inside(o,x,z,.05)))return false}return true}
/* هل يوجد ساتر عالٍ بين نقطتين؟ */
function sight(a,b,skip){const d=dd(a,b),n=Math.ceil(d/.4);for(let i=1;i<n;i++){const x=a.x+(b.x-a.x)*i/n,z=a.z+(b.z-a.z)*i/n;if(cov.some(o=>o!==skip&&!o.low&&inside(o,x,z,.05)))return false}return true}

/* ===== الرصاص والأعداء والغنائم ===== */
/* مقاطع دورانية من موديل الطلقة (bullet1.0.fbx): [ارتفاع، نص قطر] بوحدات الموديل */
const BUL_HEAD=[[244,0],[244,10.3],[247.5,12.1],[249.5,13.2],[262.5,17.4],[268,18.4],[272,18.7],[304,18.7],[312,18],[329,15.3],[350,11.2],[367,7.3],[370,5.9],[372.5,3.2],[373.2,0]],
 BUL_CASE=[[0,0],[0,26.6],[1.5,27.2],[19,27.2],[21,22],[29,22],[30.5,27.1],[100,26.1],[202,24.8],[221.5,19.4],[264.5,19.4],[265,16.7],[250,16.7]];
function latheOf(pr,s,y0,seg){return new THREE.LatheGeometry(pr.map(([y,r])=>new THREE.Vector2(Math.max(r*s,.00005),(y-y0)*s)),seg)}
/* الرصاصة: جسم نحاسي (أسطوانة + راس مدبّب) وخيط ضو رفيع وخفيف وراها (أثر الطلقة)، بدل عود النار الأحمر. جسم وحدة بمادتين */
const bg=(()=>{const P=[],N=[],G=[];const add=(g,m)=>{g=g.toNonIndexed();const s=P.length/3;P.push(...g.attributes.position.array);N.push(...g.attributes.normal.array);G.push([s,P.length/3-s,m])};
  /* شكل الرصاصة من موديل bullet1.0.fbx يلي بعته صاحب اللعبة: أخدنا مقطعه الدوراني (boat-tail spitzer) وعملناه Lathe خفيف بدل 9 آلاف مثلث */
 const lg=latheOf(BUL_HEAD,.0013,308.5,10);lg.rotateX(Math.PI/2);add(lg,1);
 const tr=new THREE.CylinderGeometry(.007,.0015,1.6,5,1,true);tr.rotateX(Math.PI/2);tr.translate(0,0,-.85);add(tr,2);
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));for(const [s,c,m] of G)g.addGroup(s,c,m);return g})();
const BRASS=new THREE.MeshPhongMaterial({color:0xc9962e,emissive:0x4a3208,specular:0xfff0b0,shininess:70}),COPPER=new THREE.MeshPhongMaterial({color:0xa4532a,emissive:0x2a1004,specular:0xffc090,shininess:80});
const trM=c=>new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:.55,blending:THREE.AdditiveBlending,depthWrite:false});
const bmP=[BRASS,COPPER,trM(0xfff1c0)],bmE=[BRASS,COPPER,trM(0xffa070)];
/* ===== وميض الفوّهة + فشك فاضي: مخزون ثابت (ما في إنشاء بكل طلقة)، ومن غير أضواء حقيقية لحتى ما تتقل ===== */
const MZT=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'rgba(255,255,235,1)');r.addColorStop(.25,'rgba(255,215,120,.95)');r.addColorStop(.6,'rgba(255,130,30,.35)');r.addColorStop(1,'rgba(255,90,0,0)');g.fillStyle=r;g.fillRect(0,0,64,64);
 return new THREE.CanvasTexture(c)})(); /* ومضة مدوّرة ناعمة بس (شلنا الأشعة لأنها كانت تبيّن متل نجوم مضوية) */
const MZ=[],MZN=10;for(let i=0;i<MZN;i++){const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:MZT,blending:THREE.AdditiveBlending,depthWrite:false,transparent:true}));sp.visible=false;sp.renderOrder=6;scene.add(sp);MZ.push({sp,t:0})}let MZI=0;
const CSG=latheOf(BUL_CASE,.00055,132,8),CSM=new THREE.MeshPhongMaterial({color:0xd4a030,specular:0xffe7a0,shininess:60,side:THREE.DoubleSide}),CS=[];for(let i=0;i<14;i++){const m=new THREE.Mesh(CSG,CSM);m.visible=false;scene.add(m);CS.push({m,t:0,vx:0,vy:0,vz:0})}let CSI=0;
function muzzle(x,y,z,a,team,big){if(!MZ_ON){muzzleCase(x,y,z,a,team);return}const o=MZ[MZI++%MZN];o.sp.position.set(x+Math.sin(a)*.95,y,z+Math.cos(a)*.95);const k=(big?.5:.32)*rnd(.8,1.1);o.sp.scale.set(k,k,k);o.sp.material.rotation=Math.random()*6.28;o.sp.material.opacity=1;o.sp.visible=true;o.t=.06;
 muzzleCase(x,y,z,a,team)}
/* صاحب اللعبة ما بدّه الومضة الصفرا عند الفوّهة (كانت تبيّن متل أضواء عالشاشة)، فبس الفشكة بتنط */
const MZ_ON=false;
function muzzleCase(x,y,z,a,team){
 if(team){const c=CS[CSI++%CS.length],sd=a-Math.PI/2;c.m.position.set(x+Math.sin(a)*.3,y-.1,z+Math.cos(a)*.3);c.vx=Math.sin(sd)*rnd(1.6,2.6);c.vz=Math.cos(sd)*rnd(1.6,2.6);c.vy=rnd(2,3);c.t=.9;c.m.visible=true}}
/* ===== غبار وآثار دواليب: غبار تحت إجرين المقاتل وهو راكض، ورا الشاحنة والدبابة والحصان، وتحت الهليكوبتر قريب من الأرض، وآثار دواليب بتضل عالأرض. مخزون ثابت ===== */
const DSTT=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');for(let i=0;i<7;i++){const x=20+Math.random()*24,y=20+Math.random()*24,r=g.createRadialGradient(x,y,0,x,y,22);r.addColorStop(0,'rgba(255,255,255,.55)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,64,64)}return new THREE.CanvasTexture(c)})();
const DST=[];for(let i=0;i<56;i++){const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:DSTT,transparent:true,depthWrite:false,opacity:0}));sp.visible=false;scene.add(sp);DST.push({sp,t:0,L:1,s0:1,s1:2,vx:0,vy:0,vz:0,a:.5})}let DSI=0;
const DCOL={forest:0x9a8a66,coast:0xe0cfa0,mountain:0xa49e92,city:0xaaa69e,colony:0xc09470,moon:0xc4c4c8,tower:0xa0a0a0};
function puff(x,y,z,s0,s1,L,a,vx,vz,vy){const o=DST[DSI++%DST.length];o.sp.position.set(x,y,z);o.sp.material.color.setHex(DCOL[curTh]||0xa89878);o.sp.material.rotation=Math.random()*6.28;o.t=L;o.L=L;o.s0=s0;o.s1=s1;o.a=a;o.vx=vx||0;o.vz=vz||0;o.vy=vy==null?.5:vy;o.sp.visible=true}
const TRKG=new THREE.PlaneGeometry(.32,.55);TRKG.rotateX(-Math.PI/2);const TRKM=new THREE.MeshBasicMaterial({color:0x2a2218,transparent:true,opacity:.4,depthWrite:false});
const TRK=[];for(let i=0;i<160;i++){const m=new THREE.Mesh(TRKG,TRKM);m.visible=false;m.renderOrder=1;scene.add(m);TRK.push(m)}let TKI=0;
function track(x,z,h,w){const m=TRK[TKI++%TRK.length];m.position.set(x,.035,z);m.rotation.y=h;m.scale.x=w||1;m.visible=true}
const DSL={p:null,c:null,t:null,h:null,ht:0};
function dustClear(){for(const o of DST){o.t=0;o.sp.visible=false}for(const m of TRK)m.visible=false;DSL.p=DSL.c=DSL.t=DSL.h=null}
function dustTick(dt){for(const o of DST)if(o.t>0){o.t-=dt;const k=1-o.t/o.L,s=o.s0+(o.s1-o.s0)*Math.sqrt(k);o.sp.scale.set(s,s,s);o.sp.position.x+=o.vx*dt;o.sp.position.z+=o.vz*dt;o.sp.position.y+=o.vy*dt;o.vx*=1-dt*2;o.vz*=1-dt*2;
  o.sp.material.opacity=o.a*(k<.15?k/.15:1-(k-.15)/.85);if(o.t<=0)o.sp.visible=false}
 if(state!=='play'||curTh==='tower'||(typeof isTrain==='function'&&isTrain()))return;const far=(a,b,d)=>!a||Math.hypot(a.x-b.x,a.z-b.z)>d;
 /* المقاتل ماشي عالأرض */
 if(!vehNow()&&P.visible&&P.position.y<.15&&!P.userData.swim&&!P.userData.climb){const p=P.position;if(far(DSL.p,p,6))DSL.p={x:p.x,z:p.z};else if(far(DSL.p,p,(P.userData.st||0)?1.6:1.05)){const st=P.userData.st||0;if(!st)puff(p.x,.25,p.z,.45,1.5,.8,.62,(DSL.p.x-p.x)*.8,(DSL.p.z-p.z)*.8,.35);DSL.p={x:p.x,z:p.z}}}else DSL.p=null;
 /* الشاحنة والدبابة: آثار + غبار */
 for(const [V,on,key,wo,back,w] of [[CAR,CAR&&CAR.on,'c',.85,2.2,1],[TANK,typeof tankOn==='function'&&tankOn(),'t',1.25,2.8,1.5]]){if(!on||!V){DSL[key]=null;continue}const p=V.m.position,h=V.h,sx=Math.cos(h),sz=-Math.sin(h),bx=-Math.sin(h)*back,bz=-Math.cos(h)*back;
  if(far(DSL[key],p,8))DSL[key]={x:p.x,z:p.z};else if(far(DSL[key],p,.5)){for(const k of [wo,-wo])track(p.x+bx+sx*k,p.z+bz+sz*k,h,w);DSL[key]={x:p.x,z:p.z};
   if(Math.abs(V.v)>3.5&&curTh!=='city')for(const k of [wo,-wo])puff(p.x+bx*1.1+sx*k,.4,p.z+bz*1.1+sz*k,.7,2.6+Math.abs(V.v)*.08,1.1,.42,-Math.sin(h)*V.v*.15+rnd(-.4,.4),-Math.cos(h)*V.v*.15+rnd(-.4,.4),.6)}}
 /* الحصان */
 if(typeof horseOn==='function'&&horseOn()&&HRS){const p=HRS.m.position;if(far(DSL.h,p,8))DSL.h={x:p.x,z:p.z};else if(far(DSL.h,p,1.3)){if(Math.abs(HRS.v)>4)puff(p.x-Math.sin(HRS.h)*.9,.3,p.z-Math.cos(HRS.h)*.9,.5,1.7,.8,.45,rnd(-.3,.3),rnd(-.3,.3),.4);DSL.h={x:p.x,z:p.z}}}else DSL.h=null;
 /* الهليكوبتر قريبة من الأرض: الهوا بيطيّر غبار حواليها */
 if(typeof heliOn==='function'&&heliOn()&&HELI&&HELI.alt>.4&&HELI.alt<8){DSL.ht-=dt;if(DSL.ht<=0){DSL.ht=.05;const a=Math.random()*6.28,r=rnd(1.5,3),p=HELI.m.position,k=1-HELI.alt/8;puff(p.x+Math.cos(a)*r,.3,p.z+Math.sin(a)*r,.8,3.2,1,.5*k,Math.cos(a)*7*k,Math.sin(a)*7*k,.3)}}}
let SHLT=0;function gunFxTick(dt){dustTick(dt);if(GWR.length)gateWreckTick(dt);for(const o of MZ)if(o.t>0){o.t-=dt;o.sp.material.opacity=Math.max(0,o.t/.06);if(o.t<=0)o.sp.visible=false}
 for(const c of CS)if(c.t>0){c.t-=dt;const p=c.m.position;if(p.y>.03){c.vy-=18*dt;p.x+=c.vx*dt;p.y=Math.max(.03,p.y+c.vy*dt);p.z+=c.vz*dt;c.m.rotation.x+=dt*18;c.m.rotation.z+=dt*11;if(p.y<=.03){c.vy=0;c.vx*=.2;c.vz*=.2;if(performance.now()-SHLT>220){SHLT=performance.now();play('shells',.16,rnd(.85,1.25))}c.m.rotation.set(Math.PI/2,0,Math.random()*6)}}if(c.t<=0)c.m.visible=false}}
const SPM={};function spark(x,y,z,color,n,sp,life,size){if(QM==='low')n=Math.ceil(n/2);const m=SPM[color]||(SPM[color]=new THREE.MeshBasicMaterial({color}));for(let i=0;i<n;i++){const o=new THREE.Mesh(geo('p',()=>new THREE.BoxGeometry(.12,.12,.12)),m);o.position.set(x,y,z);o.scale.setScalar(size||1);scene.add(o);fxs.push({m:o,vx:rnd(-sp,sp),vy:rnd(0,sp),vz:rnd(-sp,sp),t:rnd(life*.5,life)})}}
/* ===== انفجارات حقيقية: كرة نار مضيئة بتكبر وبتطفى، دخان أسود بيطلع ويتوسّع، موجة ضغط عالأرض، شرارات، وأثر حريق ===== */
const fireTex=(()=>{const c=document.createElement('canvas'),z=128;c.width=c.height=z;const g=c.getContext('2d');
 for(let i=0;i<7;i++){const x=64+rnd(-18,18),y=64+rnd(-18,18),r=rnd(30,46),gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,'rgba(255,250,215,.95)');gr.addColorStop(.3,'rgba(255,205,95,.85)');gr.addColorStop(.6,'rgba(255,110,25,.5)');gr.addColorStop(1,'rgba(150,30,0,0)');g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,7);g.fill()}
 return new THREE.CanvasTexture(c)})();
const smokeTex=(()=>{const c=document.createElement('canvas'),z=128;c.width=c.height=z;const g=c.getContext('2d');
 for(let i=0;i<14;i++){const x=64+rnd(-26,26),y=64+rnd(-26,26),r=rnd(18,34),gr=g.createRadialGradient(x,y,0,x,y,r),v=Math.round(rnd(150,235));gr.addColorStop(0,'rgba('+v+','+v+','+v+',.55)');gr.addColorStop(1,'rgba('+v+','+v+','+v+',0)');g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,7);g.fill()}
 return new THREE.CanvasTexture(c)})();
const ringTex=(()=>{const c=document.createElement('canvas'),z=128;c.width=c.height=z;const g=c.getContext('2d'),gr=g.createRadialGradient(64,64,30,64,64,64);gr.addColorStop(0,'rgba(255,220,160,0)');gr.addColorStop(.75,'rgba(255,230,190,.8)');gr.addColorStop(1,'rgba(255,200,120,0)');g.fillStyle=gr;g.fillRect(0,0,z,z);return new THREE.CanvasTexture(c)})();
const scorchTex=(()=>{const c=document.createElement('canvas'),z=128;c.width=c.height=z;const g=c.getContext('2d');for(let i=0;i<10;i++){const x=64+rnd(-14,14),y=64+rnd(-14,14),r=rnd(24,50),gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,'rgba(18,14,10,.5)');gr.addColorStop(1,'rgba(18,14,10,0)');g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,7);g.fill()}return new THREE.CanvasTexture(c)})();
const EXP=[],flatG=new THREE.PlaneGeometry(1,1);flatG.rotateX(-Math.PI/2);
function sprite(map,add,x,y,z,col){const o=new THREE.Sprite(new THREE.SpriteMaterial({map,color:col||0xffffff,transparent:true,depthWrite:false,blending:add?THREE.AdditiveBlending:THREE.NormalBlending,opacity:0}));o.material.rotation=rnd(0,6.3);o.position.set(x,y,z);o.scale.setScalar(.01);scene.add(o);return o}
function flat(map,add,x,z,y){const o=new THREE.Mesh(flatG,new THREE.MeshBasicMaterial({map,transparent:true,depthWrite:false,blending:add?THREE.AdditiveBlending:THREE.NormalBlending,opacity:0}));o.position.set(x,y,z);o.rotation.y=rnd(0,6.3);o.scale.setScalar(.01);scene.add(o);return o}
function blast3d(x,y,z,s){s=s||1;const gy=y<2.6;
 EXP.push({o:sprite(fireTex,1,x,y+.3*s,z,0xfff4d0),k:'flash',t:0,life:.16,s0:1.5*s,s1:7*s});
 for(let i=0;i<8;i++)EXP.push({o:sprite(fireTex,1,x+rnd(-.7,.7)*s,y+rnd(-.1,.9)*s,z+rnd(-.7,.7)*s),k:'fire',t:-rnd(0,.08),life:rnd(.45,.8),s0:rnd(.8,1.5)*s,s1:rnd(3,4.6)*s,vy:rnd(.6,2.2),vx:rnd(-1,1),vz:rnd(-1,1)});
 for(let i=0;i<10;i++){const v=rnd(.22,.4);EXP.push({o:sprite(smokeTex,0,x+rnd(-.8,.8)*s,y+rnd(0,1)*s,z+rnd(-.8,.8)*s,new THREE.Color(v,v*.96,v*.92)),k:'smoke',t:-rnd(.05,.35),life:rnd(2.2,3.6),s0:rnd(1.4,2.2)*s,s1:rnd(5,7.5)*s,vy:rnd(.9,2),vx:rnd(-.6,.6),vz:rnd(-.6,.6),a:rnd(.7,.95)})}
 if(gy){EXP.push({o:flat(ringTex,1,x,z,.12),k:'ring',t:0,life:.38,s0:1*s,s1:11*s});EXP.push({o:flat(scorchTex,0,x,z,.03+Math.random()*.02),k:'scorch',t:0,life:12,s0:3.6*s,s1:3.6*s})}
 spark(x,y,z,0xffc860,14,9*s,.55,.35);spark(x,y,z,0x2a2622,Math.round(8*s),7*s,1.3,.7)}
/* دخان ونار صغار (حريق بعد الانهيار) */
function puff(x,y,z,s){s=s||1;EXP.push({o:sprite(fireTex,1,x,y,z),k:'fire',t:0,life:rnd(.35,.6),s0:.6*s,s1:2.2*s,vy:rnd(.8,1.8),vx:0,vz:0});
 const v=rnd(.2,.35);EXP.push({o:sprite(smokeTex,0,x,y+.4*s,z,new THREE.Color(v,v,v)),k:'smoke',t:-.1,life:rnd(1.6,2.4),s0:1.2*s,s1:4*s,vy:rnd(1,1.8),vx:rnd(-.3,.3),vz:rnd(-.3,.3),a:.75})}
function expUpdate(dt){for(let i=EXP.length-1;i>=0;i--){const e=EXP[i],o=e.o;e.t+=dt;if(e.t<0)continue;const k=e.t/e.life;
 if(k>=1){scene.remove(o);o.material.dispose();EXP.splice(i,1);continue}
 const ease=1-(1-k)*(1-k),sc=e.s0+(e.s1-e.s0)*(e.k==='smoke'?1-(1-k)*(1-k)*(1-k):ease);o.scale.set(sc,sc,sc);const m=o.material;
 if(e.k==='flash')m.opacity=1-k;
 else if(e.k==='fire'){m.opacity=k<.12?k/.12:1-(k-.12)/.88;m.color.setRGB(1,1-k*.45,1-k*.85);o.position.y+=e.vy*dt;o.position.x+=e.vx*dt;o.position.z+=e.vz*dt;m.rotation+=dt*.6}
 else if(e.k==='smoke'){m.opacity=(k<.12?k/.12:1-(k-.12)/.88)*e.a;o.position.y+=e.vy*dt*(1-k*.7);o.position.x+=e.vx*dt;o.position.z+=e.vz*dt;m.rotation+=dt*.25}
 else if(e.k==='ring')m.opacity=(1-k)*.9;
 else if(e.k==='scorch')m.opacity=k<.02?k/.02*.85:k>.75?(1-k)/.25*.85:.85}}
function blocked(b,x,z){for(const o of cov){if(o===b.skip||!inside(o,x,z,.05))continue;
  if(o.low&&b.vy&&b.m.position.y>1.8)continue;
  if(b.vy&&b.m.position.y>FH+.15&&o!==BASE_COV)continue; /* رصاص الأبراج ولها بيمر فوق السور */ /* الرصاص من السور وإليه يمر فوق الساتر المنخفض */
  if(o.low){if(b.team&&o.pk>AIT)continue;if(b.over.includes(o))continue;if(!b.team&&!covered&&b.exposed.includes(o))continue}
  return true}return false}
function shoot(from,x,z,team,d,sp,skip,vy){const a=Math.atan2(x,z)+(Math.random()-.5)*sp*2,s=Math.sin(a),c=Math.cos(a),m=new THREE.Mesh(bg,team?bmP:bmE);
 /* الرصاصة تبدأ من جسم المطلق حتى لا تخترق جداراً ملاصقاً له */
 m.position.set(from.x,(from.y>1?from.y:0)+1.35,from.z);m.rotation.order='YXZ';m.rotation.y=a;if(vy)m.rotation.x=Math.atan2(-vy,34);if(d>1)m.scale.set(1.7,1.7,1.3);scene.add(m);muzzle(from.x,m.position.y,from.z,a,team,d>1);
 bul.push({m,vx:s*34,vz:c*34,t:1.1,team,d,skip,vy:vy||0,over:nextTo(from),exposed:team?[]:nextTo(P.position)})}
/* مواقع الحراس فوق السور */
const POSTS=[[-6.5,GZ,'l'],[6.5,GZ,'r'],[-13,-24,'w'],[13,-24,'e']];
/* أنواع الأعداء الجديدة بالساحة: مقتحم (رمادي غامق، سريع، رشقة من قريب) وقنّاص (أخضر، ثابت وبعيد، بيأشّر بليزر أحمر قبل ما يطخ) */
const TINT={rush:0x4a4a52,snip:0x5f7a45};let SNIPHINT=0,RUSHHINT=0;
const fieldKind=i=>mission===3&&i>=1&&i<=2?'rush':mission===6&&i<=2?'snip':mission>=2&&i===0?'snip':mission>=2&&i===1?'rush':mission>=4&&i===2?'rush':'field';
/* بعد المرحلة 40 الأعداء بيضلّو يقوّو شوي شوي (كانوا يوقفو، واللاعب بيقوى بالقدرات والترقيات): k لكل مرحلة، لحد المرحلة 100 */
function LATE(k){return 1+k*Math.max(0,Math.min(60,mission-40))}
function spawnEnemy(kind,slot){const rr=Math.random(),w=kind==='rush'||kind==='snip'?1:kind==='guard'?(rr<.75?1:0):rr<.3?0:rr<.82?1:2,g=man(true,w);g.userData.kind=kind;const e={g,w,kind:kind||'yard',hp:(3+Math.floor(ML()/2))*LATE(.01)*NGM(),cd:rnd(.8,2.4),side:Math.random()<.5?1:-1,stuck:0};
 if(kind==='guard'){const q=POSTS[slot];g.position.set(q[0],FH,q[1]);e.wc=FW[q[2]]}
 else if(kind==='field'||kind==='rush'){let x,z,i=0;do{x=rnd(-30,30);z=rnd(-12,2)}while(!free(x,z,.8)&&++i<80);g.position.set(x,0,z)}
 else if(kind==='snip'){let x,z,i=0;do{x=(Math.random()<.5?-1:1)*rnd(16,32);z=rnd(-15,-4)}while(!free(x,z,.8)&&++i<120);g.position.set(x,0,z)}
 else{const k=slot||0;g.position.set((k%2?1:-1)*(3+(k>>1)%4*2.2)+rnd(-.4,.4),0,-21.8-(k>>3)*1.6)}
 if(TINT[kind]){g.userData.tint=TINT[kind];if(kind==='rush')e.hp=Math.max(2,Math.round(e.hp*.7))}
 scene.add(g);en.push(e);fitGuns(g)}
/* أكياس الدم */
const meds=[],M_blood=phong(0xb3121c,70,0x883333),M_white=new THREE.MeshBasicMaterial({color:0xffffff});
function medBag(x,z){const m=new THREE.Group();bx(.5,.66,.2,M_blood,0,0,0,m);bx(.38,.1,.18,M_blood,0,-.37,0,m);bx(.2,.07,.08,0xd8d8d8,0,.37,0,m);
 [.115,-.115].forEach(z=>{bx(.3,.1,.02,M_white,0,0,z,m);bx(.1,.3,.02,M_white,0,0,z,m)});cyl(.025,.025,.3,0xc8d4da,.12,-.55,0,m);m.scale.setScalar(1.15);m.position.set(x,.8,z);scene.add(m);meds.push({m})}
function medUpdate(dt){for(let i=meds.length-1;i>=0;i--){const c=meds[i];c.m.rotation.y+=dt*2.2;if(hp<MAXHP()&&dd(c.m.position,P.position)<1.6){hp=Math.min(MAXHP(),hp+35);toast('🩸 كيس دم: +35 صحة');SND.pick();scene.remove(c.m);meds.splice(i,1)}}}
/* الاختراق: تفجير الباب أو إلهاء الحراس */
let breach=null,total=8;
const GP={x:0,z:GZ};
function gateBomb(){if(state!=='play'||gate.open||breach||dd(P.position,{x:0,z:GZ+1})>4.5)return;
 const m=new THREE.Group();bx(.7,.5,.3,M_olive,0,.3,0,m);bx(.72,.08,.32,M_black,0,.3,0,m);const f=new THREE.Mesh(new THREE.SphereGeometry(.1,8,6),new THREE.MeshBasicMaterial({color:0xff3322}));f.position.y=.65;m.add(f);
 m.position.set(clamp(P.position.x,-1.8,1.8),0,GZ+.75);scene.add(m);breach={type:'bomb',m,f,t:3,tick:0};toast('💣 ابتعد عن الباب!');breachUI()}
function lure(){if(state!=='play'||gate.open||breach||dd(P.position,GP)>28||inFort(P.position))return;
 const m=new THREE.Group();bx(.6,.4,.35,M_black,0,.22,0,m);cyl(.025,.025,.9,M_steel,.2,.85,0,m);const f=new THREE.Mesh(new THREE.SphereGeometry(.12,8,6),new THREE.MeshBasicMaterial({color:0x44ff66}));f.position.set(.2,1.33,0);m.add(f);
 m.position.set(P.position.x,0,P.position.z);scene.add(m);breach={type:'lure',m,f,t:2.5,tick:0,active:false};toast('📻 ابتعد واختبئ! الطُّعم رح يشتغل');breachUI()}
function breachUpdate(dt){const b=breach;if(!b)return;b.t-=dt;b.tick-=dt;b.f.visible=Math.floor(b.t*8)%2===0;
 if(b.tick<=0){b.type==='bomb'?SND.tick():SND.beep(b.active?1100:600);b.tick=b.type==='bomb'?Math.max(.12,b.t*.2):.35}
 if(b.t>0)return;
 if(b.type==='bomb'){const p=b.m.position;SND.boom();blast3d(0,1.2,GZ,1.4);spark(0,1,GZ,0x6a4a28,12,8,1.4,1.6);
  if(dd(p,P.position)<4.5){hp=Math.max(1,hp-30);SND.hurt();toast('💥 كنت قريب كتير! −30 صحة')}else toast('💥 انفتح الباب، اقتحم!');
  openGate(true);gateWreck(0,-1,9);scene.remove(b.m);breach=null}
 else if(!b.active){b.active=true;b.t=10;openGate(false);toast('📻 الأعداء طالعين من السور!')}
 else{scene.remove(b.m);breach=null;toast('⚠️ انتبهوا للخدعة!')}}
function breachUI(){const on=state==='play'&&!gate.open&&!breach,bomb=on&&dd(P.position,{x:0,z:GZ+1})<=4.5,lu=on&&dd(P.position,GP)<=28&&!inFort(P.position);
 sty('gbomb','display',bomb?'block':'none');sty('lure','display',lu?'block':'none');sty('breach','display',bomb||lu?'flex':'none')}
function onKill(e){if(e.boss)MS.boss=1;if(e.lw==null)return;const w=W[e.lw];MS.k[e.lw]=(MS.k[e.lw]||0)+1;
 if(e.kind==='rush'&&w.pel)MS.rush++;if(w.zoom){if(e.kind==='snip'&&e.ld>25)MS.snipFar++;if(!e.spot)MS.stealth++}
 const r=reqRows(mission)[0];if(!r[0]&&r[3]>1&&r[2]>0)toast('🎯 '+r[2]+'/'+r[3]+' · '+goal(mission).t)}
/* ===== تكتيك الأعداء: سواتر، التفاف، وقنّاص بيغيّر مكانه ===== */
let AIT=0,COVHINT=0,SNMHINT=0,PSHOT=-9,ALT=-9,NADT=-9,PSTILL={x:0,z:0,t:0};
/* ===== توازن الصعوبة =====
   ضرر طلقة العدو بيطلع شوي شوي مع المراحل (3.6 بالأولى، 7 من حوالي المرحلة 27). وإذا متت أكتر من مرة بنفس المرحلة منخفّف 12% كل مرة (لحد 36%) */
let ARMR=0,LHURT=-9,RHP=0,DTH={};try{DTH=JSON.parse(localStorage.getItem('mk_dth')||'{}')}catch(e){}
const NGM=()=>1+.2*Math.min(5,NGP); /* لعبة جديدة+: كل دورة الأعداء أقوى 20% */
const EDM=()=>1-Math.min(.36,Math.max(0,((DTH[mission]||0)-1))*.12),EDMG=()=>(3.5+Math.min(3.5,ML()*.13)+3*(LATE(.0167)-1))*EDM()*(mission===2?.85:mission===3?.78:1)*NGM() /* المرحلتين 2 و3: كانوا قفزة صعبة بعد الأولى (فحص بلاعب آلي) */;
/* الدرع 🦺: بيمتص 70% من الطلقة لحد ما يخلص (50 نقطة) */
function pHit(v){if(ARMR>0){const a=Math.min(ARMR,v*.7);ARMR-=a;v-=a;play('armor',.5,rnd(.9,1.15));if(ARMR<=0)toast(tl('🦺 الدرع انكسر!','🦺 Armor broken!'),1500)}hp-=v}
const VESTS=[];
function vest(x,z){const m=new THREE.Group();bx(.62,.72,.26,0x3c4a3a,0,0,0,m);bx(.44,.42,.06,0x55606a,0,.06,.15,m);bx(.44,.42,.06,0x55606a,0,.06,-.15,m);bx(.2,.18,.27,0x2b342a,.22,.36,0,m);bx(.2,.18,.27,0x2b342a,-.22,.36,0,m);
 m.position.set(x,.85,z);scene.add(m);VESTS.push(m)}
function vestTick(dt){for(let i=VESTS.length-1;i>=0;i--){const m=VESTS[i];m.rotation.y+=dt*2;m.position.y=.85+Math.sin(AIT*3)*.08;if(dd(m.position,P.position)<1.6&&ARMR<50){ARMR=50;play('armor',.8);toast(tl('🦺 درع واقي: بيمتص الطلقات لحد ما ينكسر','🦺 Body armor: absorbs bullets until it breaks'));scene.remove(m);VESTS.splice(i,1)}}
 /* الصحة بترجع لحالها لـ 60% إذا ما انصبت 6 ثواني */
 if(hp<RHP-.01)LHURT=AIT;if(state==="play"&&hp>0&&AIT-LHURT>6&&hp<MAXHP()*.6)hp=Math.min(MAXHP()*.6,hp+dt*4);RHP=hp}
function vestClear(){for(const m of VESTS)scene.remove(m);VESTS.length=0;ARMR=0}
/* الدورية بس بالمراحل العادية (من 4)، مش بالبرج/القطار/الطور الأخير */
const PATROL=()=>mission>=4&&!TW&&!TRN&&!(PH&&(PH.st==='ext'||PH.st==='mid'));
function patrol(e,dt){const p=e.g.position;if(!e.home)e.home={x:p.x,z:p.z};
 if(!e.pw||(e.pwt-=dt)<=-rnd(1,3)){let x=p.x,z=p.z;for(let i=0;i<10;i++){x=e.home.x+rnd(-7,7);z=e.home.z+rnd(-7,7);if(spotOK(x,z,.6))break}e.pw={x,z};e.pwt=6}
 const vx=e.pw.x-p.x,vz=e.pw.z-p.z,l=Math.hypot(vx,vz);
 if(l>.4&&e.pwt>0){const ox=p.x,oz=p.z;p.x+=vx/l*1.3*dt;p.z+=vz/l*1.3*dt;push(p,BODY);if(Math.hypot(p.x-ox,p.z-oz)<.005)e.pwt=0;turn(e.g,Math.atan2(vx,vz),4,dt)}else e.pwt=Math.min(e.pwt,0);
 anim(e.g,dt,false);return true}
/* «هاي هوّ!»: صوت واحد كل كم ثانية، وكل يلي حواليه بـ 26 متر بيعرفوا وين انت */
function foeAlert(e){const p=e.g.position;if(e.kind==='guard'&&!gate.open)return;
 if(state==='play'&&!e.yell){e.yell=1;if(e.kind==='rush'||!shout('spot',p))foeVox(e.kind==='rush'?'foe_charge':'foe_alert',p,.8)}
 if(AIT-ALT>4&&state==='play'){ALT=AIT;play('alert',.75*Math.max(.35,near(p)),rnd(.92,1.08));dmgNum(p.x,2.5,p.z,'❗','k')}
 for(const q of en)if(q!==e&&!q.spot&&q.hp>0&&dd(q.g.position,p)<26)q.spot=1}
/* لما تضل متخبّي بنفس المحل كم ثانية، عدو قريب بيرميلك قنبلة (من المرحلة 6). بتبيّن دايرة حمرا وعندك ثانية ونص تهرب */
function foeNade(e,dt,d){if(mission<6||TW||TRN||(e.boss&&e.cb)||e.wc||state!=='play'||vehNow())return false;
 if(AIT-NADT<9||d<7||d>17||(e.nd||0)>AIT||PSTILL.t<3.5||sight(e.g.position,P.position))return false;
 NADT=AIT;e.nd=AIT+16;const p=e.g.position,t={x:P.position.x+rnd(-1.2,1.2),z:P.position.z+rnd(-1.2,1.2)};
 const g=new THREE.Group(),b=new THREE.Mesh(new THREE.SphereGeometry(.15,10,8),new THREE.MeshPhongMaterial({color:0x3d3d33}));b.scale.y=1.2;g.add(b);const L=new THREE.Mesh(new THREE.SphereGeometry(.04,6,4),new THREE.MeshBasicMaterial({color:0xff2a1a}));L.position.y=.22;g.add(L);
 const y0=p.y+1.7;g.position.set(p.x,y0,p.z);scene.add(g);
 const ring=new THREE.Mesh(new THREE.RingGeometry(GR_R*.8-.3,GR_R*.8,40),new THREE.MeshBasicMaterial({color:0xff2a1a,transparent:true,opacity:.6,depthWrite:false,side:THREE.DoubleSide}));ring.rotation.x=-Math.PI/2;ring.position.set(t.x,.07,t.z);scene.add(ring);
 GRN.list.push({g,L,ring,foe:1,x0:p.x,z0:p.z,y0,x1:t.x,z1:t.z,T:.6+d*.035,h:2.4+d*.14,t:0,fuse:-1});turn(e.g,Math.atan2(t.x-p.x,t.z-p.z),99,1);e.g.userData.ft=.1;e.cd=1.5;
 if(!localStorage.getItem('mk_fnade')){localStorage.setItem('mk_fnade','1');toast(tl('💣 العدو رمالك قنبلة! اهرب من الدايرة الحمرا','💣 Enemy grenade! Run out of the red circle'),4500)}else toast(tl('💣 قنبلة!','💣 Grenade!'),1500);
 return true}
const spotOK=(x,z,r)=>Math.abs(x)<58&&Math.abs(z)<58&&!seaAt({x,z})&&!cov.some(o=>o.r?Math.hypot(x-o.x,z-o.z)<o.r+r:Math.abs(x-o.x)<o.hx+r&&Math.abs(z-o.z)<o.hz+r);
/* بيدوّر على كيس رمل قريب، وبيوقف وراه من الجهة البعيدة عنك */
function pickCover(e){const p=e.g.position,Q=P.position,fin=inFort(p);let best=null,bs=1e9;
 for(const o of cov){if(!o.low||o.fort||o.pk===-1)continue;const dx=o.x-Q.x,dz=o.z-Q.z,dp=Math.hypot(dx,dz);if(dp<4.5||dp>19)continue;if(Math.hypot(o.x-p.x,o.z-p.z)>10)continue;
  const ux=dx/dp,uz=dz/dp,ext=o.r!=null?o.r:Math.abs(ux)*o.hx+Math.abs(uz)*o.hz,x=o.x+ux*(ext+.7),z=o.z+uz*(ext+.7);
  if(inFort({x,z})!==fin||!spotOK(x,z,.45))continue;let sc=Math.hypot(x-p.x,z-p.z);for(const q of en)if(q!==e&&q.cs&&Math.hypot(q.cs.x-x,q.cs.z-z)<1.4)sc+=9;
  if(sc<bs){bs=sc;best={x,z,o}}}
 if(best){e.cs={x:best.x,z:best.z};e.cvo=best.o}else{e.cs=null;e.cvo=null}}
/* القنّاص بعد ما يطخ أو ينصاب بيركض لمكان جديد قريب */
function snipMove(e){const p=e.g.position;let pick=null;
 for(let i=0;i<16;i++){const a=Math.random()*6.283,r=rnd(5,9),x=p.x+Math.sin(a)*r,z=p.z+Math.cos(a)*r;if(!spotOK(x,z,.8)||inFort({x,z})||dd({x,z},P.position)<12)continue;pick={x,z};if(sight(pick,P.position))break}
 if(pick){e.mv=pick;e.mt=4;e.aim=0;laser(e,false);if(!SNMHINT&&dd(p,P.position)<45){SNMHINT=1;if(tipOK('SNMHINT'))toast(tl('🎯 القنّاص عم يغيّر مكانه!','🎯 The sniper is relocating!'))}}}
function enemyAI(dt){AIT+=dt;vestTick(dt);{const q=P.position;if(Math.hypot(q.x-PSTILL.x,q.z-PSTILL.z)>2.5){PSTILL.x=q.x;PSTILL.z=q.z;PSTILL.t=0}else PSTILL.t+=dt}const lr0=breach&&breach.active?breach.m.position:null;
 if(HRS&&!MS.cour&&MS.t>25&&mission>=21)courStart();courIdle(dt);raceTick(dt);
 for(const e of en){if(e.courier){courTick(e,dt);continue}if(e.hvt&&OPS&&OPS.hv&&OPS.hv.run&&!OPS.done&&!OPS.fail&&e.hp>0){opHvtRun(e,dt);continue}const p=e.g.position,dx=P.position.x-p.x,dz=P.position.z-p.z,d=Math.hypot(dx,dz)||1;e.cd-=dt;if(e.stun>0){e.stun-=dt;if(!e.fly)anim(e.g,dt,false);continue}const fl=lr0?null:fireLure(e),lr=lr0||(fl&&fl.p);if(fl&&!e.lured&&Math.hypot(fl.p.x-p.x,fl.p.z-p.z)<(e.kind==='guard'?40:3.6)){e.lured=1;fl.f.n++;MS.lured=(MS.lured||0)+1}
  if(!e.spot&&!(gliderOn()&&P.position.y>6)&&d<(e.kind==='snip'?(WX==='night'||WX==='fog'?22:40):SEER())&&sight(p,P.position,e.wc)){e.spot=1;foeAlert(e)} /* اكتشف مكانك: بيصرّخ وبيخبّر رفقاته */
  /* بيسمع طخّك إذا كنت قريب، وبيحس فيك إذا لزقت فيه */
  if(!e.spot&&(d<4.5||(AIT-PSHOT<.25&&d<(lr0?14:HEARR())))){e.spot=1;foeAlert(e)}
  /* العدو يلي ما حدا خبّره عنك: بيعمل دورية حوالين مكانه بدل ما يعرف وين انت */
  if(!e.spot&&PATROL()&&(e.kind==='field'||e.kind==='rush')&&!lr&&!e.fly){if(patrol(e,dt))continue}
  if(e.spot&&e.kind!=='guard'&&e.kind!=='snip'&&foeNade(e,dt,d))continue;
  const fire=(sp,ac)=>{shoot(p,dx,dz,false,1,ac||.1,e.wc,e.wc?(1.35-p.y-1.35)/d*34:0);if(e.w===2)bul[bul.length-1].m.scale.set(3,3,1.2);e.cd=sp+Math.random();e.g.userData.ft=.06;SND.shot(e.w,near(p)*.6)};
  if(e.kind==='guard'){const q=lr||P.position;turn(e.g,Math.atan2(q.x-p.x,q.z-p.z),8,dt);if(!lr&&d<19&&e.cd<=0&&sight(p,P.position,e.wc))fire(2.2);anim(e.g,dt,false);continue}
  /* حامية المقر تنتظر خلف الباب المغلق */
  if(e.boss&&!e.queen&&!TW&&!TRN&&e.bs!=='snip'&&(e.spot||gate.open)){bossAI(e,dt,d,dx,dz);continue}
  if(e.kind==='yard'&&!gate.open){if(inFort(P.position)&&sight(p,P.position)&&d<20&&e.cd<=0)fire(1.4);turn(e.g,0,6,dt);anim(e.g,dt,false);continue}
  /* القنّاص: ما بيتحرك. إذا شافك بيأشّر بليزر أحمر ثانية وشوي، وإذا ضليت مكشوف بيطخ طلقة قوية. الساتر بيلغي التصويب */
  if(e.kind==='snip'){if(e.lh!=null&&e.hp<e.lh&&!e.mv&&e.hp>0)snipMove(e);e.lh=e.hp;
   if(e.mv){const vx=e.mv.x-p.x,vz=e.mv.z-p.z,l=Math.hypot(vx,vz),ox=p.x,oz=p.z;e.mt-=dt;if(l<.3||e.mt<=0)e.mv=null;else{p.x+=vx/l*3.6*dt;p.z+=vz/l*3.6*dt;push(p,BODY);if(Math.hypot(p.x-ox,p.z-oz)<.01)e.mt-=dt*4;turn(e.g,Math.atan2(vx,vz),10,dt);anim(e.g,dt,false);continue}}
   const see=sight(p,P.position),aim=see&&d<40&&state==='play'&&!P.userData.dying;turn(e.g,Math.atan2(dx,dz),6,dt);
   if(aim&&e.cd<=0){e.aim=(e.aim||0)+dt;if(!SNIPHINT){SNIPHINT=1;if(tipOK('SNIPHINT'))toast('🎯 قنّاص! لما تشوف الليزر الأحمر اختبئ ورا ساتر')}}else e.aim=0;
   laser(e,e.aim>0);
   if(e.aim>=(e.bs==='snip'?.75:1.15)){shoot(p,dx,dz,false,1,.012,null,0);const b=bul[bul.length-1];b.pd=e.bs==='snip'?30:24;b.m.scale.set(1.5,1.5,2.4);e.aim=0;e.cd=e.bs==='snip'?rnd(.7,1.1):rnd(2.2,3.2);e.g.userData.ft=.08;SND.shot(1,near(p)*.95);laser(e,false);if(Math.random()<.6)e.snm=rnd(.4,.9)}
   if(e.snm>0&&(e.snm-=dt)<=0)snipMove(e);
   anim(e.g,dt,true);continue}
  const see=sight(p,P.position),fooled=!!lr&&!(d<7&&see),t=fooled?lr:P.position,cross=gate.open&&inFort(p)!==inFort(t),rush=e.kind==='rush';
  if(see&&!fooled&&!e.cm&&(d<8||(vehNow()&&d<30))&&shout('coming',p))e.cm=1;
  if(rush&&see&&d<22&&!RUSHHINT){RUSHHINT=1;if(tipOK('RUSHHINT'))toast('⚡ مقتحم جاي عليك ركض!')}
  let gx=t.x,gz=t.z;
  if(cross){const out=inFort(p),lined=Math.abs(p.x)<1.5&&Math.abs(p.z-GZ)<3.6;gx=0;gz=GZ+(out===lined?3.4:-3.2)}
  /* تكتيك: بيلتف عليك من الجنب، وإذا اشتبك بيختبي ورا ساتر وبيطلع يطخ، وإذا ما في ساتر بيتحرك عالجنب */
  const tac=!fooled&&!rush&&!cross&&!TW&&!TRN&&p.y<.5&&!e.boss&&!e.shd;let hold=false,crouch=false,strafe=false;if(e.hp0==null){e.hp0=e.hp;e.fk=Math.random()<.55?(Math.random()<.5?1:-1):0}
  if(tac&&see&&d<20){e.ct=(e.ct||0)-dt;if(e.ct<=0){e.ct=rnd(.7,1.1);pickCover(e)}
   if(e.cs){if(Math.hypot(e.cs.x-p.x,e.cs.z-p.z)>.35){gx=e.cs.x;gz=e.cs.z;e.ph='go'}else{hold=true;if(e.ph!=='hide'&&e.ph!=='peek'){e.ph='hide';e.pt=rnd(.5,1);if(!e.cvs){e.cvs=1;shout('cover',p)}}
     if((e.pt-=dt)<=0){if(e.ph==='hide'){e.ph='peek';e.pt=rnd(1.5,2.2);e.cd=Math.min(e.cd,rnd(.2,.4))}else{e.ph='hide';e.pt=rnd(.6,1.1)*(e.hp<e.hp0*.5?1.5:1)}}
     crouch=e.ph==='hide';if(e.ph==='peek')e.cvo.pk=AIT+.2;if(!COVHINT&&d<16){COVHINT=1;if(tipOK('COVHINT'))toast(tl('🧱 العدو عم يتخبّى ورا السواتر · اطخه لما يطلع، أو لفّ عليه','🧱 Enemies hide behind cover · shoot when they pop up, or flank them'))}}}
   else{e.ph=null;strafe=true}}
  else{e.ph=null;e.cs=null;if(tac&&e.fk&&d>11){const ux=dx/d,uz=dz/d;gx=t.x-uz*e.fk*Math.min(9,d*.55);gz=t.z+ux*e.fk*Math.min(9,d*.55)}}
  const mx=gx-p.x,mz=gz-p.z,md=Math.hypot(mx,mz)||1;
  if(strafe&&d<=8.5&&see){const ux=dx/d,uz=dz/d,s=1.6+Math.min(ML(),28)*.05,ox=p.x,oz=p.z,rad=d<5?-.6:d>7.5?.4:0;p.x+=(-uz*e.side+ux*rad)*s*dt;p.z+=(ux*e.side+uz*rad)*s*dt;push(p,BODY);
   if(Math.hypot(p.x-ox,p.z-oz)<s*dt*.4||(e.sw=(e.sw||rnd(1.5,3))-dt)<=0){e.side*=-1;e.sw=rnd(1.5,3)}}
  else if(!hold&&(e.ph==='go'||(fooled?cross||md>2.5:d>(rush?2.2:8)||!see))){const s=(2.2+Math.min(ML(),28)*.15)*(fooled?1.25:1)*(rush?1.75:1),ox=p.x,oz=p.z;let vx=mx/md,vz=mz/md;
   if(e.stuck>0){e.stuck-=dt;const a=vx;vx=-vz*e.side+a*.2;vz=a*e.side+vz*.2}
   p.x+=vx*s*dt;p.z+=vz*s*dt;push(p,BODY);
   if(e.stuck<=0&&Math.hypot(p.x-ox,p.z-oz)<s*dt*.55){e.stuck=rnd(.8,1.8);e.side*=-1}}
  const mvx=p.x-e.g.userData.last?.x,mvz=p.z-e.g.userData.last?.z;
  turn(e.g,(fooled||!(see&&d<20))&&Math.hypot(mvx,mvz)>.005?Math.atan2(mvx,mvz):Math.atan2(dx,dz),12,dt);
  if(rush){if(!fooled&&see&&d<9&&e.cd<=0){for(let k=0;k<3;k++)shoot(p,dx,dz,false,1,.2,e.wc,0);e.cd=1.1+Math.random()*.5;e.g.userData.ft=.06;SND.shot(0,near(p)*.7)}}
  else if(!fooled&&see&&d<20&&e.cd<=0&&!crouch)fire(e.ph==='go'?1.7:e.ph==='peek'?.75:1.4,e.ph==='peek'?.045:d>11?.07:.1);
  anim(e.g,dt,crouch)}}
/* الزعيم: بيلاحقك، بيتحرك عالجنب لما يقرّب، بيطخ رشقات، ولما تنزل صحته للنص بيعصّب (أسرع ورشقات أطول) */
function bossAI(e,dt,d,dx,dz){const p=e.g.position,pp=P.position,see=sight(p,pp),rage=e.hp<(e.hp0||e.hp)*.5,inF=inFort(p),pin=inFort(pp);
 if(rage&&!e.rg){e.rg=1;toast(tl('😡 الزعيم عصّب!','😡 The boss is enraged!'),2200);play('foe_charge',.9)}
 let gx=pp.x,gz=pp.z;const cross=inF!==pin;
 if(cross){if(!gate.open){gx=0;gz=GZ-3.4}else{const lined=Math.abs(p.x)<1.5&&Math.abs(p.z-GZ)<3.6;gx=0;gz=GZ+(inF===lined?3.4:-3.2)}}
 const sp=(rage?3.9:3)*(1+Math.min(ML(),28)*.012),close=see&&!cross&&d<10,ox=p.x,oz=p.z;
 if(close){e.sst=(e.sst||rnd(1,2.2))-dt;if(e.sst<=0){e.sst=rnd(1,2.2);e.side*=-1}const ux=dx/d,uz=dz/d,rad=d<5?-.7:d>8?.5:0;p.x+=(-uz*e.side+ux*rad)*sp*.85*dt;p.z+=(ux*e.side+uz*rad)*sp*.85*dt}
 else{const mx=gx-p.x,mz=gz-p.z,md=Math.hypot(mx,mz)||1;if(md>(cross?.2:1.5)){let vx=mx/md,vz=mz/md;if(e.stuck>0){e.stuck-=dt;const a=vx;vx=-vz*e.side+a*.2;vz=a*e.side+vz*.2}p.x+=vx*sp*dt;p.z+=vz*sp*dt}}
 push(p,BODY);if(!close&&e.stuck<=0&&Math.hypot(p.x-ox,p.z-oz)<sp*dt*.5){e.stuck=rnd(.8,1.6);e.side*=-1}
 const mvx=p.x-(e.g.userData.last?e.g.userData.last.x:p.x),mvz=p.z-(e.g.userData.last?e.g.userData.last.z:p.z);
 turn(e.g,see||Math.hypot(mvx,mvz)<.005?Math.atan2(dx,dz):Math.atan2(mvx,mvz),12,dt);
 if(!e.bn&&see&&d<34&&e.cd<=0&&state==='play'){e.bn=rage?9:6;e.bft=0}
 if(e.bn>0){e.bft-=dt;if(e.bft<=0){shoot(p,dx,dz,false,1,d>14?.05:.08,e.wc,0);bul[bul.length-1].m.scale.set(2.2,2.2,1.4);e.bft=rage?.08:.1;e.bn--;e.g.userData.ft=.06;SND.shot(2,near(p)*.85);if(!e.bn)e.cd=(rage?.35:.6)+Math.random()*.3}}
 anim(e.g,dt,false)}
/* ليزر القنّاص: شريط أحمر رفيع من سلاحه لصدر المقاتل، بيقوى كل ما قرّبت الطلقة */
const LASER_G=new THREE.BoxGeometry(.035,.035,1);
function laser(e,on){if(!on){if(e.laser)e.laser.visible=false;return}
 if(!e.laser){e.laser=new THREE.Mesh(LASER_G,new THREE.MeshBasicMaterial({color:0xff2a1a,transparent:true,opacity:.6,depthWrite:false}));e.laser.renderOrder=5;scene.add(e.laser)}
 const a=e.g.position,b=P.position,ax=a.x,ay=a.y+1.05,az=a.z,bx=b.x,by=b.y+1.1,bz=b.z,L=Math.hypot(bx-ax,by-ay,bz-az);
 e.laser.visible=true;e.laser.position.set((ax+bx)/2,(ay+by)/2,(az+bz)/2);e.laser.scale.z=L;e.laser.lookAt(bx,by,bz);
 const k=Math.min(1,(e.aim||0)/1.15);e.laser.material.opacity=.3+.6*k*(k>.75&&Math.floor(performance.now()/40)%2?0.5:1)}
const faceT=(bg,fg,txt)=>tex(128,(c,s)=>{c.fillStyle=bg;c.fillRect(0,0,s,s);c.strokeStyle=c.fillStyle=fg;c.lineWidth=7;c.beginPath();c.arc(64,64,47,0,7);c.stroke();c.font='bold 66px serif';c.textAlign='center';c.textBaseline='middle';c.fillText(txt,64,68)});
const M_coin=mt(faceT('#e8b923','#8f6608','★')),M_note=mt(faceT('#79b86f','#1f5a2a','$'));
function drop(p,k){const m=new THREE.Group();if(k){cyl(.3,.3,.08,M_gold,0,0,0,m,20).rotation.x=Math.PI/2;[.045,-.045].forEach(z=>{const f=mesh(geo('cf',()=>new THREE.CircleGeometry(.28,20)),M_coin,0,0,z,m);if(z<0)f.rotation.y=Math.PI})}
 else{[0,.09,.18].forEach((y,i)=>bx(.62,.07,.34,0x4c9a52,0,y-.1,0,m).rotation.y=i*.12);bx(.6,.012,.32,M_note,0,.123,0,m).rotation.y=.24;bx(.12,.29,.37,0xe9e2c8,0,-.01,0,m).rotation.y=.12}
 m.position.set(p.x,.5,p.z);scene.add(m);coins.push({m,k})}

