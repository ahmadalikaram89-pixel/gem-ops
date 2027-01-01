/* ===== الأرض والغابة ===== */
const ground=new THREE.Mesh(new THREE.PlaneGeometry(300,300),mt(T_ground));ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;scene.add(ground);
/* أرض حقيقية: ملمس طين وعشب من Poly Haven (brown_mud_leaves_01، CC0). لحد ما يتحمّل بتضل الأرض المرسومة */
afterCore(()=>new THREE.TextureLoader().load('ground.jpg',t=>{t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(60,60);try{t.anisotropy=Math.min(8,R.capabilities.getMaxAnisotropy())}catch(e){}GMAP_F=t;if(curTh==='forest'){ground.material.map=t;ground.material.needsUpdate=true}},undefined,e=>console.warn('ground',e)));
/* الطريق للحصن: أوراق وإبر صنوبر يابسة (forest_leaves_04، CC0) */
afterCore(()=>new THREE.TextureLoader().load('path.jpg',t=>{t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(1.4,12);try{t.anisotropy=Math.min(8,R.capabilities.getMaxAnisotropy())}catch(e){}RMAP_F=t;if(curTh==='forest'){road.material.map=t;road.material.needsUpdate=true}},undefined,e=>console.warn('path',e)));
/* خشب حقيقي للصناديق (rough_wood، CC0): الملمس مع إطار وصليب الصندوق فوقه */
{const im=new Image();im.onload=()=>{const c=document.createElement('canvas'),z=512;c.width=c.height=z;const g=c.getContext('2d');g.drawImage(im,0,0,z,z);
 g.globalCompositeOperation='multiply';g.fillStyle='#c9a274';g.fillRect(0,0,z,z);
 g.strokeStyle='#7a5a38';g.lineWidth=40;g.strokeRect(20,20,z-40,z-40);g.lineWidth=36;g.beginPath();g.moveTo(40,40);g.lineTo(z-40,z-40);g.stroke();
 g.globalCompositeOperation='source-over';g.strokeStyle='rgba(30,20,10,.55)';g.lineWidth=3;g.strokeRect(40,40,z-80,z-80);g.strokeRect(2,2,z-4,z-4);
 const t=new THREE.CanvasTexture(c);try{t.anisotropy=Math.min(8,R.capabilities.getMaxAnisotropy())}catch(e){}M_wood.map=t;M_wood.needsUpdate=true};im.onerror=()=>console.warn('wood');afterCore(()=>{im.src='wood.jpg'})}
/* حجر حقيقي للسور والحصن والقاعدة (stone_brick_wall_001، CC0). منعدّل إحداثيات الصورة حسب حجم كل حيط لحتى ما يتمطّ الحجر */
let T_stone=null,suvN=0;const SUVC=new Map();
function stoneUV(){if(!T_stone)return;scene.traverse(o=>{if(!o.isMesh||o.userData.suv||(o.material!==M_fort&&o.material!==M_conc&&o.material!==M_fortF))return;o.userData.suv=1;const p=o.geometry.parameters;if(!p||p.width===undefined)return;
 const W=p.width*o.scale.x,H=p.height*o.scale.y,D=p.depth*o.scale.z,k=[W,H,D].map(v=>v.toFixed(2)).join(),TS=2.2;let g=SUVC.get(k);
 if(!g){g=o.geometry.clone();const uv=g.attributes.uv,dm=[[D,H],[D,H],[W,D],[W,D],[W,H],[W,H]];for(let f=0;f<6;f++)for(let j=0;j<4;j++){const i=f*4+j;uv.setXY(i,uv.getX(i)*dm[f][0]/TS,uv.getY(i)*dm[f][1]/TS)}uv.needsUpdate=true;SUVC.set(k,g)}
 o.geometry=g})}
afterCore(()=>new THREE.TextureLoader().load('stone.jpg',t=>{t.wrapS=t.wrapT=THREE.RepeatWrapping;try{t.anisotropy=Math.min(8,R.capabilities.getMaxAnisotropy())}catch(e){}T_stone=t;
 if(!THEMES[curTh].wall)for(const m of [M_fort,M_conc]){m.map=t;m.needsUpdate=true}stoneUV()},undefined,e=>console.warn('stone',e)));
/* صخور (rock_boulder_dry) وجذوع شجر (trident_maple_bark) حقيقية، CC0 */
let M_rock=null,M_bark=null;
function natureTex(){if(M_rock)for(const r of rocks)if(r.m.material!==M_rock)r.m.material=M_rock;
 if(M_bark)scene.traverse(o=>{if(o.isMesh&&o.geometry===trunkG&&o.material!==M_bark)o.material=M_bark})}
const ntex=(f,rx,ry,cb)=>new THREE.TextureLoader().load(f,t=>{t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);try{t.anisotropy=Math.min(8,R.capabilities.getMaxAnisotropy())}catch(e){}cb(new THREE.MeshLambertMaterial({map:t}));natureTex()},undefined,e=>console.warn(f,e));
afterCore(()=>{ntex('rock.jpg',1,1,m=>M_rock=m);ntex('bark.jpg',2,3,m=>M_bark=m)});
const road=new THREE.Mesh(new THREE.PlaneGeometry(7,60),mt(T_dirt));road.rotation.x=-Math.PI/2;road.position.set(0,.02,-2);road.receiveShadow=true;scene.add(road);
const DZ=30; /* خط الطيارة والإنزال: بعيد عن المعسكرات (±34،14) لحتى يلحق يستعمل القنّاص */
const free=(x,z,r)=>!(Math.abs(x)<14.5+r&&z<-16.5+r)&&Math.hypot(x,z-DZ)>r+4&&Math.hypot(x,z+30)>r+9&&Math.hypot(x,z+21)>r+7&&
 !cov.some(o=>o.r?Math.hypot(x-o.x,z-o.z)<o.r+r:Math.abs(x-o.x)<o.hx+r&&Math.abs(z-o.z)<o.hz+r);
function rect(x,z,w,d,low){cov.push({x,z,hx:w/2,hz:d/2,low})}
rect(0,-30,9.2,9.2);const BASE_COV=cov[cov.length-1]; /* مبنى القاعدة */
const rocks=[];
/* جدران إسمنتية عالية */
function wall(x,z,w,d){const horiz=w>d,L=horiz?w:d,n=Math.round(L/1.6),s=L/n;
 for(let i=0;i<n;i++){const o=-L/2+s*(i+.5),h=rnd(2.2,2.7);bx(horiz?s:w,h,horiz?d:s,M_conc,x+(horiz?o:0),h/2,z+(horiz?0:o),scene);
  if(i%2===0)bx(.4,.25,.4,M_conc,x+(horiz?o:0)+rnd(-.2,.2),h+.1,z+(horiz?0:o),scene).rotation.y=Math.random()*3}
 rect(x,z,w,d,false)}
/* أكياس رمل منخفضة */
const bagG=new THREE.SphereGeometry(.5,10,8);
function bags(x,z,L,vert){for(let row=0;row<3;row++){const n=Math.floor(L/.85)-(row%2);for(let i=0;i<n;i++){const o=(i-(n-1)/2)*.85;
 const m=mesh(bagG,row%2?0xa8946a:0x998660,x+(vert?0:o),.2+row*.3,z+(vert?o:0),scene);m.scale.set(1,.38,.7);if(vert)m.rotation.y=Math.PI/2}}
 rect(x,z,vert?.8:L,vert?L:.8,true)}
function woodBox(x,z){bx(1.7,1.7,1.7,M_wood,x,.85,z,scene);bx(1,1,1,M_wood,x+.15,2.2,z,scene).rotation.y=.5;rect(x,z,1.7,1.7,false)}
function container(x,z,c){bx(5.4,2.5,2.2,c,x,1.25,z,scene);for(let i=-6;i<=6;i++)[-1.13,1.13].forEach(s=>bx(.16,2.3,.08,c,x+i*.4,1.25,z+s,scene));rect(x,z,5.4,2.3,false)}
/* ===== جيب عسكري معطّل: جسم مبثوق من شكل جانبي (كبوت، قمرة، صندوق)، عجلات بإطارات وجنوط، تفاصيل ===== */
const camoTex=(()=>{const c=document.createElement('canvas'),z=256;c.width=c.height=z;const g=c.getContext('2d');g.fillStyle='#4e5636';g.fillRect(0,0,z,z);
 [['#3b4228',26],['#6a6a45',22],['#2e3020',14]].forEach(([col,n])=>{g.fillStyle=col;for(let i=0;i<n;i++){g.beginPath();const x=Math.random()*z,y=Math.random()*z;g.ellipse(x,y,12+Math.random()*26,8+Math.random()*16,Math.random()*3,0,7);g.fill()}});
 for(let i=0;i<1600;i++){g.fillStyle=`rgba(${Math.random()<.5?'255,240,200':'0,0,0'},${Math.random()*.08})`;g.fillRect(Math.random()*z,Math.random()*z,2,2)}
 g.fillStyle='rgba(110,60,25,.35)';for(let i=0;i<40;i++)g.fillRect(Math.random()*z,z*.75+Math.random()*z*.25,3+Math.random()*8,2+Math.random()*5);
 const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;return t})();
const tireTex=(()=>{const c=document.createElement('canvas');c.width=128;c.height=32;const g=c.getContext('2d');g.fillStyle='#1b1b1b';g.fillRect(0,0,128,32);g.fillStyle='#0c0c0c';for(let x=0;x<128;x+=8){g.fillRect(x,0,4,14);g.fillRect(x+4,18,4,14)}
 const t=new THREE.CanvasTexture(c);t.wrapS=THREE.RepeatWrapping;t.repeat.set(3,1);return t})();
const WRECKS=[];function wreck(x,z){const g=new THREE.Group(),_w=WRECKS.push(g),M=new THREE.MeshLambertMaterial({map:camoTex}),Md=new THREE.MeshLambertMaterial({color:0x2b2f22}),Mg=new THREE.MeshLambertMaterial({color:0x1a242a}),Mm=new THREE.MeshLambertMaterial({color:0x3a3a36});
 const add=(geo,m,px,py,pz,p)=>{const o=new THREE.Mesh(geo,m);o.position.set(px||0,py||0,pz||0);(p||g).add(o);o.castShadow=true;return o};
 /* الشكل الجانبي: صندوق خلفي، قمرة، زجاج مايل، كبوت مايل لقدام */
 const sh=new THREE.Shape();sh.moveTo(-2.25,.45);sh.lineTo(2.3,.45);sh.lineTo(2.35,1.05);sh.lineTo(2.1,1.35);sh.lineTo(.55,1.45);sh.lineTo(.2,2.15);sh.lineTo(-.85,2.2);sh.lineTo(-.95,1.45);sh.lineTo(-2.25,1.45);sh.closePath();
 const bg=new THREE.ExtrudeGeometry(sh,{depth:2,bevelEnabled:true,bevelSize:.05,bevelThickness:.05,bevelSegments:1});bg.translate(0,0,-1);
 const uv=bg.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*.22,uv.getY(i)*.22);add(bg,M);
 /* زجاج قدامي وجانبي */
 const ws=add(new THREE.BoxGeometry(.06,.58,1.7),Mg,.39,1.82,0);ws.rotation.z=-.5;
 [-1.03,1.03].forEach(sz=>add(new THREE.BoxGeometry(.85,.45,.04),Mg,-.38,1.82,sz));
 /* شبك قدامي وضوايات وصدام */
 add(new THREE.BoxGeometry(.08,.45,1.3),Md,2.37,.85,0);for(let i=-5;i<=5;i++)add(new THREE.BoxGeometry(.1,.4,.04),Mm,2.4,.85,i*.11);
 [-.78,.78].forEach(sz=>{add(new THREE.CylinderGeometry(.11,.11,.08,12),new THREE.MeshLambertMaterial({color:0xcfc9a8}),2.38,1.05,sz).rotation.z=Math.PI/2});
 add(new THREE.BoxGeometry(.22,.22,2.3),Md,2.5,.5,0);add(new THREE.BoxGeometry(.2,.2,2.2),Md,-2.35,.55,0);
 /* غطا قماش عالصندوق الخلفي (مفتوق) وإطار احتياط */
 const cv=add(new THREE.CylinderGeometry(1,1,1.25,12,1,false,0,Math.PI),new THREE.MeshLambertMaterial({color:0x5d5c41,side:THREE.DoubleSide}),-1.62,1.45,0);cv.rotation.x=Math.PI/2;cv.rotation.y=Math.PI/2;cv.scale.set(1,1,.6);
 const sp=add(new THREE.CylinderGeometry(.42,.42,.28,16),new THREE.MeshLambertMaterial({map:tireTex}),-2.42,1.05,0);sp.rotation.z=Math.PI/2;
 /* مرايات وهوائي */
 [-1.1,1.1].forEach(sz=>add(new THREE.BoxGeometry(.06,.22,.16),Md,.55,1.75,sz));add(new THREE.CylinderGeometry(.015,.015,1.6,4),Md,-1.9,2.2,.8);
 /* أربع عجلات: إطار بنقشة + جنط */
 const tg=new THREE.CylinderGeometry(.52,.52,.4,20),rg=new THREE.CylinderGeometry(.27,.27,.42,10),Mt=new THREE.MeshLambertMaterial({map:tireTex});
 [-1.45,1.45].forEach(a=>[-1.02,1.02].forEach(b=>{const t=add(tg,Mt,a,.52,b);t.rotation.x=Math.PI/2;const r=add(rg,Mm,a,.52,b*1.005);r.rotation.x=Math.PI/2}));
 /* معطّل: مايل شوي وفيه آثار رصاص */
 for(let i=0;i<9;i++){const h=add(new THREE.CircleGeometry(.05,6),new THREE.MeshBasicMaterial({color:0x111111}),rnd(-2,1.8),rnd(.7,1.35),1.06);}
 g.rotation.set(0,Math.random()<.5?0:Math.PI,.03);g.position.set(x,0,z);scene.add(g);rect(x,z,4.2,2.4,false)}
bags(0,15,4.2);bags(-9,18,3.5,true);bags(10,14,4.2);bags(-6,4,4.2);bags(7,-3,4.2);bags(-3,-12,3.5);bags(18,-15,3.5,true);bags(-17,-6,4.2);
wall(-14,10,6.4,.8);wall(15,4,.8,6.4);wall(-9,-12.5,6.4,.8);wall(10,-12,6.4,.8);wall(24,-8,6.4,.8);wall(-26,-20,.8,6.4);
/* بيت مهدّم */
wall(-24,6,8,.8);wall(-28.4,10,.8,6.4);wall(-19.8,12,.8,4.8);
woodBox(5,7);woodBox(-12,-3);woodBox(19,-23);woodBox(20,17);
container(22,8,0x7d3b2a);container(-20,-13,0x2e5568);wreck(8,23);wreck(-5,-5);
/* ===== مقر العدو المحصن: سور وأبراج وباب ===== */
const FH=3,GZ=-18,M_fort=mt(T_conc);
/* نسخة شفافة من حجر السور: بتنحط بس عالقطع يلي واقفة بين الكاميرا والمقاتل، والباقي بيضل صلب */
const M_fortF=M_fort.clone();M_fortF.transparent=true;M_fortF.opacity=.32;M_fortF.depthWrite=false;
const GHOSTM=new THREE.MeshBasicMaterial({color:0x7dffc8,transparent:true,opacity:.55,depthTest:false,depthWrite:false,skinning:true});
let FORTM=null;const _fray=new THREE.Ray(),_fv=new THREE.Vector3(),_ft=new THREE.Vector3();
function fortFade(){if(!FORTM){FORTM=[];scene.traverse(o=>{if(o.isMesh&&o.material===M_fort){o.updateMatrixWorld(true);FORTM.push({o,b:new THREE.Box3().setFromObject(o).expandByScalar(.1)})}})}
 if(M_fortF.map!==M_fort.map){M_fortF.map=M_fort.map;M_fortF.needsUpdate=true}
 const a=cam.position;_ft.set(P.position.x,P.position.y+1.1,P.position.z);const d=a.distanceTo(_ft);_fray.set(a,_ft.sub(a).normalize());
 let occ=false;for(const f of FORTM){if(f.o.material!==M_fort)f.o.material=M_fort;if(!occ&&f.o.parent&&f.o.visible&&_fray.intersectBox(f.b,_fv)&&a.distanceTo(_fv)<d-.4)occ=true}
 {const B=THB[curTh];if(!occ&&B&&B.occ)for(const bb of B.occ)if(_fray.intersectBox(bb,_fv)&&a.distanceTo(_fv)<d-.4){occ=true;break}} /* بنايات المدينة: خيال المقاتل بيبيّن من وراها */
 const S=P.userData.sol;if(S&&S.ghost)S.ghost.forEach(g=>g.visible=occ&&P.visible&&!P.userData.dying)}
const inFort=p=>Math.abs(p.x)<13&&p.z<GZ&&p.z>-43;
const FSEG=[];let FRUB=[]; /* قطع السور: الدبابة بتقدر تفتح فيها فتحات */
function fortWall(x,z,w,d){const horiz=w>d,L=horiz?w:d,n=Math.max(1,Math.round(L/2.6)),s=L/n;
 for(let i=0;i<n;i++){const o=-L/2+s*(i+.5),px=x+(horiz?o:0),pz=z+(horiz?0:o),ms=[bx(horiz?s-.04:w,FH,horiz?d:s-.04,M_fort,px,FH/2,pz,scene)];FSEG.push({ms,px,pz,s,horiz,o:null});
  [-.3,.3].forEach(k=>ms.push(bx(horiz?.5:.18,.45,horiz?.18:.5,M_fort,px+(horiz?k*s:(x<0?-.42:.42)),FH+.22,pz+(horiz?(z<-30?-.42:.42):k*s),scene)))}
 rect(x,z,w,d,false);const c=cov[cov.length-1];c.fort=1;for(const f of FSEG)if(!f.o)f.o=c;return c}
const inHole=(o,x,z)=>{const a=o.hx>o.hz?x:z;for(const h of o.holes)if(Math.abs(a-h.c)<h.w)return true;return false};
function fortBreach(p){if(typeof FV!=='undefined'&&FV.rg&&!FV.rg.open&&Math.hypot(p.x,p.z+43)<3.5){rgOpen();return true}let hit=false;for(const f of FSEG){if(f.broken||Math.hypot(p.x-f.px,p.z-f.pz)>2.4)continue;f.broken=hit=true;for(const m of f.ms)m.visible=false;(f.o.holes||(f.o.holes=[])).push({c:f.horiz?f.px:f.pz,w:f.s/2+.05});
  for(let k=0;k<7;k++){const r=bx(rnd(.4,.9),rnd(.25,.55),rnd(.4,.8),M_fort,f.px+rnd(-1.3,1.3),.2,f.pz+rnd(-1.1,1.1),scene);r.rotation.set(rnd(-.4,.4),rnd(0,3),rnd(-.4,.4));FRUB.push(r)}
  for(const e of en)if(e.wc===f.o&&e.hp>0&&Math.hypot(e.g.position.x-f.px,e.g.position.z-f.pz)<3.2){e.hp=0;e.lw=4}
  spark(f.px,1.5,f.pz,0x8d8b82,16,7,1.4,1.5);blast3d(f.px,1.4,f.pz,1.3)}
 if(hit){play('gate_smash',.9,.7);shakeT=Math.max(shakeT,.5);if(!MS.brw){MS.brw=1;toast(tl('💥 فتحت فتحة بالسور! ادخل منها','💥 You blew a hole in the wall! Go through'),3000)}}return hit}
function fortRepair(){for(const f of FSEG){f.broken=false;for(const m of f.ms)m.visible=true;if(f.o)f.o.holes=null}for(const r of FRUB)scene.remove(r);FRUB=[]}
const FW={l:fortWall(-7.75,GZ,10.5,1),r:fortWall(7.75,GZ,10.5,1),w:fortWall(-13,-30.5,1,24),e:fortWall(13,-30.5,1,24)};fortWall(0,-43,27,1);
for(const x of [-13,13])for(const z of [GZ,-43]){bx(2,4.4,2,M_fort,x,2.2,z,scene);bx(2.5,.3,2.5,0x3b4230,x,4.55,z,scene);rect(x,z,2,2,false)}
[-2.8,2.8].forEach(x=>{bx(.7,3.9,1.3,M_conc,x,1.95,GZ,scene);sph(.2,0xff5533,x,4.05,GZ,scene)});
const gate={open:false,c:{x:0,z:GZ,hx:2.5,hz:.45,low:false,fort:1,h:2.9},doors:[-1,1].map(s=>{const h=new THREE.Group();h.position.set(s*2.45,0,GZ);scene.add(h);
 bx(2.4,2.9,.28,M_wood,-s*1.22,1.45,0,h);[.55,1.5,2.45].forEach(y=>bx(2.4,.16,.36,0x33363a,-s*1.22,y,0,h));sph(.1,0xe8b923,-s*2.15,1.45,.22,h);return{h,s}})};
cov.push(gate.c);
function openGate(blown){if(gate.open)return;gate.open=true;if(state==='play')setTimeout(()=>hqSay('e_gate'),700);if(!blown)SND.gate();const i=cov.indexOf(gate.c);if(i>=0)cov.splice(i,1);
 for(const d of gate.doors){d.h.rotation.y=-d.s*1.75;d.h.visible=!blown}}
/* الباب بيتكسّر لقطع: ألواح خشب بأطوال مختلفة وقطع حديد، بتطير باتجاه الضربة وبتوقع وبتضل مرمية عالأرض */
const GWR=[];const GWG=new THREE.BoxGeometry(1,1,1);let GWM=null;
function gateWreck(dx,dz,pow){play('gate_smash',Math.max(.45,near({x:gate.c.x,y:0,z:gate.c.z})),rnd(.95,1.05));if(!GWM)GWM=[M_wood&&M_wood.isMaterial?M_wood:new THREE.MeshPhongMaterial({color:0x6b4a2a}),new THREE.MeshPhongMaterial({color:0x33363a,shininess:40})];
 const l=Math.hypot(dx,dz)||1;dx/=l;dz/=l;const add=(mat,w,h,d,x,y,z,s)=>{const m=new THREE.Mesh(GWG,mat);m.rotation.order='YXZ';m.scale.set(w,h,d);m.position.set(x,y,z);m.castShadow=true;scene.add(m);
  GWR.push({m,vx:dx*pow*rnd(.5,1.1)+s*rnd(.5,2.5)+rnd(-1,1),vz:dz*pow*rnd(.5,1.1)+rnd(-1,1),vy:rnd(2,5.5),ax:rnd(-9,9),ay:rnd(-6,6),az:rnd(-9,9),hh:Math.min(w,h,d)/2,rest:0,fx:Math.random()<.5?1:-1})};
 for(const s of [-1,1]){const hx=s*2.45;for(let i=0;i<5;i++){const x=hx-s*(i*.48+.24),cut=rnd(.7,2.2);add(GWM[0],.44,cut,.28,x,cut/2,GZ,s);add(GWM[0],.44,2.9-cut,.28,x,cut+(2.9-cut)/2,GZ,s)}
  for(const y of [.55,1.5,2.45]){const cut=rnd(.7,1.7);add(GWM[1],cut,.16,.36,hx-s*cut/2,y,GZ,s);add(GWM[1],2.4-cut,.16,.36,hx-s*(cut+(2.4-cut)/2),y,GZ,s)}}}
function gateWreckTick(dt){for(const o of GWR){const m=o.m;if(o.rest>=1)continue;
 if(!o.rest){o.vy-=20*dt;m.position.x+=o.vx*dt;m.position.y+=o.vy*dt;m.position.z+=o.vz*dt;m.rotation.x+=o.ax*dt;m.rotation.y+=o.ay*dt;m.rotation.z+=o.az*dt;
  if(m.position.y<=o.hh+.05&&o.vy<0){if(Math.abs(o.vy)>3){o.vy*=-.3;o.vx*=.55;o.vz*=.55;o.ax*=.5;o.az*=.5;m.position.y=o.hh+.05}else{o.rest=.01;const W=a=>Math.atan2(Math.sin(a),Math.cos(a));m.rotation.x=W(m.rotation.x);m.rotation.z=W(m.rotation.z);const pl=m.scale.y>m.scale.x,x=m.rotation.x;o.tx=pl?(x>=0?1:-1)*Math.PI/2:(Math.abs(x)<Math.PI/2?0:Math.sign(x)*Math.PI);o.tz=Math.abs(m.rotation.z)<Math.PI/2?0:Math.sign(m.rotation.z)*Math.PI}}}
 else{o.rest=Math.min(1,o.rest+dt*3);const k=Math.min(1,dt*10);m.position.x+=o.vx*dt*.3;m.position.z+=o.vz*dt*.3;m.rotation.x+=(o.tx-m.rotation.x)*k;m.rotation.z+=(o.tz-m.rotation.z)*k;
  const lie=m.scale.y>m.scale.x?Math.min(m.scale.z,m.scale.x)/2:Math.min(m.scale.y,m.scale.z)/2;m.position.y+=(lie+.01-m.position.y)*k}}}
function gateWreckClear(){for(const o of GWR)scene.remove(o.m);GWR.length=0}
function closeGate(){gateWreckClear();fortRepair();gate.open=false;if(!cov.includes(gate.c))cov.push(gate.c);for(const d of gate.doors){d.h.rotation.y=0;d.h.visible=true}}
/* صخور */
/* صخور طبيعية: كرة منبعجة بشكل عشوائي بدل شكل النرد */
const rockGs=[0,1,2].map(k=>{const g=new THREE.IcosahedronGeometry(1,3),pa=g.attributes.position,v=new THREE.Vector3(),seed=k*17.3,nr=[];
 const n=(x,y,z)=>Math.sin(x*2.1+seed)*Math.cos(y*2.7+seed*.5)+.5*Math.sin(z*3.3+x*1.7+seed)+.35*Math.cos(y*5.1+z*4.3)+.22*Math.sin(x*9.3+z*7.1+seed)*Math.cos(y*8.7)+.12*Math.sin(z*15.1-y*13.3+x*11.7);
 for(let i=0;i<pa.count;i++){v.fromBufferAttribute(pa,i);const d=1+.2*n(v.x,v.y,v.z);v.multiplyScalar(d);if(v.y<-.35)v.y=-.35+(v.y+.35)*.3;pa.setXYZ(i,v.x,v.y,v.z)}
 g.computeVertexNormals();
 /* الكرة مقسومة لمثلثات منفصلة فبتطلع الصخرة «مقصّصة»: منجمع نورمالات الرؤوس يلي بنفس المكان لتصير ناعمة */
 {const nm=g.attributes.normal,acc=new Map(),key=i=>Math.round(pa.getX(i)*1e4)+','+Math.round(pa.getY(i)*1e4)+','+Math.round(pa.getZ(i)*1e4);
  for(let i=0;i<pa.count;i++){const k=key(i),a=acc.get(k)||[0,0,0];a[0]+=nm.getX(i);a[1]+=nm.getY(i);a[2]+=nm.getZ(i);acc.set(k,a)}
  for(let i=0;i<pa.count;i++){const a=acc.get(key(i)),l=Math.hypot(a[0],a[1],a[2])||1;nm.setXYZ(i,a[0]/l,a[1]/l,a[2]/l)}nm.needsUpdate=true}
 return g});
const rockG=rockGs[0];
function rock(x,z,s){const m=mesh(rockGs[Math.floor(Math.random()*3)],0x75756c,x,s*.55,z,scene);m.scale.set(s*1.15,s,s);m.rotation.y=Math.random()*3;const c={x,z,r:s*1.12};cov.push(c);rocks.push({m,c,x,z,s})}
for(let i=0,n=0;n<12&&i<500;i++){const x=rnd(-40,40),z=rnd(-40,35),s=rnd(.9,1.7);if(free(x,z,s+1.2)){rock(x,z,s);n++}}
for(let i=0,n=0;n<16&&i<800;i++){const a=rnd(0,TAU),d=rnd(48,76),x=Math.sin(a)*d,z=Math.cos(a)*d,s=rnd(1,2.2);if(free(x,z,s+1.2)){rock(x,z,s);n++}}
/* أشجار */
const trees=[],leafG=new THREE.IcosahedronGeometry(1,1),pineG=new THREE.ConeGeometry(1,1,9),trunkG=new THREE.CylinderGeometry(.24,.38,1,8),greens=[0x2f5a28,0x3d6b2c,0x264a26,0x4a7331];
/* ===== شجر صنوبر: أغصان من صور إبر مرسومة بالكود (شفافة) حول الجذع، بطبقات ===== */
const needleTex=(()=>{const c=document.createElement('canvas'),z=256;c.width=c.height=z;const g=c.getContext('2d');g.lineCap='round';
 const cols=['#1f3d1c','#2a4f23','#33602a','#264720','#3d6b2f','#18331a'];
 for(let b=0;b<3;b++){const y0=z*(.3+b*.2),ang=(b-1)*.12;g.strokeStyle='#3b2a1a';g.lineWidth=3;g.beginPath();g.moveTo(4,y0);g.lineTo(z-10,y0+Math.sin(ang)*z);g.stroke();
  for(let i=0;i<260;i++){const t=Math.random(),x=4+t*(z-14),y=y0+Math.sin(ang)*t*z,L=(10+Math.random()*16)*(1-t*.45),sd=Math.random()<.5?-1:1,a=sd*(.5+Math.random()*.8)+.25;
   g.strokeStyle=cols[Math.floor(Math.random()*cols.length)];g.lineWidth=1.3+Math.random()*1.2;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*L*.6,y+Math.sin(a)*L);g.stroke()}}
 const t=new THREE.CanvasTexture(c);return t})();
const leafTex=(()=>{const c=document.createElement('canvas'),z=128;c.width=c.height=z;const g=c.getContext('2d');g.fillStyle='#24401f';g.fillRect(0,0,z,z);
 for(let i=0;i<900;i++){g.fillStyle=['#2f5a28','#1d3a1b','#3e6c30','#28492300'][i%4]||'#2f5a28';g.fillRect(Math.random()*z,Math.random()*z,2+Math.random()*3,1+Math.random()*2)}
 const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(3,3);return t})();
/* دمج كروت الأغصان بجسم واحد لكل شجرة لتخفيف الحمل */
function pineCards(h){const P=[],N=[],U=[],I=[];let base=0;const m=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler(),v=new THREE.Vector3(),nv=new THREE.Vector3(),nm=new THREE.Matrix3();
 const quad=[[0,-.5],[1,-.5],[1,.5],[0,.5]],uv=[[0,0],[1,0],[1,1],[0,1]];
 const y0=1.5,top=h+1.6,tiers=Math.round(7+h*.6);
 for(let k=0;k<tiers;k++){const f=k/(tiers-1),y=y0+(top-y0)*f,r=Math.max(.35,(1-f)*1.9+.25),n=Math.max(4,Math.round(8-f*4)),off=Math.random()*6;
  for(let j=0;j<n;j++){const ay=off+j/n*Math.PI*2+rnd(-.2,.2),droop=-.35-f*.15+rnd(-.1,.1),w=r*rnd(.9,1.15),hh=Math.max(.5,r*.75);
   for(const roll of [0,Math.PI/2]){e.set(roll,ay,droop,'YZX');q.setFromEuler(e);m.compose(v.set(0,y,0),q,new THREE.Vector3(w,hh,1));nm.getNormalMatrix(m);
    quad.forEach(([qx,qy],i)=>{v.set(qx,qy,0).applyMatrix4(m);P.push(v.x,v.y,v.z);nv.set(0,0,1).applyMatrix3(nm).normalize();N.push(nv.x,nv.y,nv.z);U.push(uv[i][0],uv[i][1])});
    I.push(base,base+1,base+2,base,base+2,base+3);base+=4}}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setIndex(I);g.computeBoundingSphere();return g}
const needleCols=[0xffffff,0xe6f0dc,0xd4e3c8,0xf0f4e0];
function tree(x,z){const g=new THREE.Group(),h=rnd(3.9,5.6),tint=needleCols[Math.floor(Math.random()*4)];
 const mat=new THREE.MeshLambertMaterial({map:needleTex,color:tint,alphaTest:.2,side:THREE.DoubleSide,transparent:true});
 const t=mesh(trunkG,0x59422a,0,(h+.4)/2,0,g);t.scale.y=h+.4;
 /* قلب غامق جوا الأغصان لحتى ما تبين الشجرة فاضية */
 const core=mesh(pineG,new THREE.MeshLambertMaterial({map:leafTex,color:0x9fb08a,transparent:true}),0,(1.5+h+1.6)/2+.2,0,g);core.scale.set(1.15,h+.4,1.15);
 const cards=new THREE.Mesh(pineCards(h),mat);g.add(cards);
 g.rotation.y=Math.random()*6.3;g.position.set(x,0,z);scene.add(g);const c={x,z,r:.55};cov.push(c);
 const tr={x,z,mat,g,c,mats:[mat,core.material]};trees.push(tr)}
for(let i=0,n=0;n<38&&i<900;i++){const x=rnd(-43,43),z=rnd(-43,43);if(Math.abs(x)>5&&free(x,z,2)){tree(x,z);n++}}
/* الحلقة البرّانية (بعد التوسيع): شجر وصخور كمان */
for(let i=0,n=0;n<46&&i<2000;i++){const a=rnd(0,TAU),d=rnd(47,77),x=Math.sin(a)*d,z=Math.cos(a)*d;if(free(x,z,2)&&trees.every(t=>Math.hypot(t.x-x,t.z-z)>4)){tree(x,z);n++}}
/* نباتات وغابة محيطة (نسخ متكررة لتخفيف الحمل) */
const dum=new THREE.Object3D();
function scatter(g,color,n,place){const m=new THREE.InstancedMesh(g,lam(color),n);for(let i=0;i<n;i++){dum.rotation.set(0,Math.random()*6.3,0);place(dum);dum.updateMatrix();m.setMatrixAt(i,dum.matrix)}m.frustumCulled=false;scene.add(m);return m}
/* ===== عشب حقيقي: خصل من أوراق مرسومة (3 كروت متصالبة) بتتمايل مع الهوا، وشجيرات من كروت أوراق بدل الكرات الملساء ===== */
const ENV_T={v:{value:0}};
const grassTex=(()=>{const c=document.createElement('canvas'),W=128,H=128;c.width=W;c.height=H;const g=c.getContext('2d');
 for(let i=0;i<34;i++){const x0=8+Math.random()*(W-16),h=H*(.45+Math.random()*.55),lean=(Math.random()-.5)*36,w=2+Math.random()*3.5,gr=g.createLinearGradient(0,H,0,H-h);
  const k=.8+Math.random()*.2;gr.addColorStop(0,'rgb('+(150*k|0)+','+(165*k|0)+','+(110*k|0)+')');gr.addColorStop(1,'rgb('+(255*k|0)+','+(255*k|0)+','+(215*k|0)+')');g.fillStyle=gr;
  g.beginPath();g.moveTo(x0-w,H);g.quadraticCurveTo(x0-w*.3+lean*.4,H-h*.55,x0+lean,H-h);g.quadraticCurveTo(x0+w*.3+lean*.4,H-h*.55,x0+w,H);g.closePath();g.fill()}
 const t=new THREE.CanvasTexture(c);return t})();
function tuftGeo(){const P=[],U=[],N=[],I=[];let b=0;for(let k=0;k<3;k++){const a=k*Math.PI/3,cx=Math.cos(a)*.5,cz=Math.sin(a)*.5;
  [[-cx,0,-cz,0,0],[cx,0,cz,1,0],[cx,1,cz,1,1],[-cx,1,-cz,0,1]].forEach(([x,y,z,u,v])=>{P.push(x,y,z);U.push(u,v);N.push(0,1,0)});I.push(b,b+1,b+2,b,b+2,b+3);b+=4}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setIndex(I);return g}
/* الهوا: الطرف الفوقاني بيتمايل، كل خصلة بطورها */
function windMat(m,amp){m.onBeforeCompile=sh=>{sh.uniforms.uT=ENV_T.v;sh.vertexShader='uniform float uT;\n'+sh.vertexShader.replace('#include <begin_vertex>',
 '#include <begin_vertex>\n#ifdef USE_INSTANCING\nfloat ph=instanceMatrix[3].x*.37+instanceMatrix[3].z*.23;\n#else\nfloat ph=0.;\n#endif\nfloat sw=(sin(uT*1.7+ph)+.45*sin(uT*3.1+ph*1.9))*'+amp.toFixed(3)+'*position.y;transformed.x+=sw;transformed.z+=sw*.6;')};return m}
/* الشجيرات: كروت أوراق بكل الاتجاهات، والنورمال لبرّا متل الكرة لحتى الضو يجي ناعم */
const bushTex=(()=>{const c=document.createElement('canvas'),z=128;c.width=c.height=z;const g=c.getContext('2d');
 for(let i=0;i<220;i++){const a=Math.random()*6.3,r=Math.sqrt(Math.random())*z*.44,x=z/2+Math.cos(a)*r,y=z/2+Math.sin(a)*r,L=5+Math.random()*8,k=.5+Math.random()*.5*(1-r/(z*.5))+.15;
  g.fillStyle='rgb('+(150*k|0)+','+(205*k|0)+','+(120*k|0)+')';g.save();g.translate(x,y);g.rotate(Math.random()*6.3);g.beginPath();g.ellipse(0,0,L,L*.45,0,0,6.3);g.fill();g.restore()}
 return new THREE.CanvasTexture(c)})();
function bushGeo(){const P=[],U=[],N=[],I=[];let b=0;const m=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler(),v=new THREE.Vector3(),sc=new THREE.Vector3();
 for(let k=0;k<16;k++){const th=Math.random()*6.3,ph=Math.acos(rnd(-.2,1)),cx=Math.sin(ph)*Math.cos(th)*.55,cy=Math.cos(ph)*.5+.45,cz=Math.sin(ph)*Math.sin(th)*.55,s=rnd(.75,1.05);
  e.set(rnd(0,3.14),rnd(0,6.28),rnd(0,3.14));q.setFromEuler(e);m.compose(v.set(cx,cy,cz),q,sc.set(s,s,s));
  [[-.5,-.5,0,0],[.5,-.5,1,0],[.5,.5,1,1],[-.5,.5,0,1]].forEach(([x,y,u,w])=>{v.set(x,y,0).applyMatrix4(m);P.push(v.x,v.y,v.z);U.push(u,w);const n=v.clone().sub(new THREE.Vector3(0,.35,0)).normalize();N.push(n.x,n.y,n.z)});
  I.push(b,b+1,b+2,b,b+2,b+3);b+=4}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setIndex(I);return g}
const GRASS=scatter(tuftGeo(),0x6f9140,4600,o=>{let x,z;do{x=rnd(-82,82);z=rnd(-82,82)}while(Math.abs(x)<3.8||x*x+z*z>82*82);o.position.set(x,0,z);const s=rnd(.45,1);o.scale.set(s*.75,s*.6,s*.75)});
const BUSH=scatter(bushGeo(),0x35602a,380,o=>{let x,z;do{x=rnd(-78,78);z=rnd(-78,78)}while(Math.abs(x)<4.5||x*x+z*z>78*78||!free(x,z,.5));const s=rnd(.55,1.15);o.position.set(x,-.08,z);o.scale.set(s,s*rnd(.7,.95),s)});
BUSH.material=windMat(new THREE.MeshLambertMaterial({color:0x6f9a55,map:bushTex,alphaTest:.5,side:THREE.DoubleSide}),.035);
{const c=new THREE.Color();for(let i=0;i<BUSH.count;i++){const k=rnd(.75,1.1);c.setRGB(k*rnd(.9,1.08),k,k*rnd(.8,1));BUSH.setColorAt(i,c)}BUSH.instanceColor.needsUpdate=true}
const edge=o=>{const a=rnd(0,TAU),d=rnd(85,128);return[Math.sin(a)*d,Math.cos(a)*d]};
const scatterT=(g,c,n,pl)=>{const m=scatter(g,c,n,pl);m.material=new THREE.MeshLambertMaterial({map:leafTex,color:c===0x244a24?0x9fb890:0xbfd0b0});return m};
/* غابة الأطراف: صور صنوبر مرسومة على كرتين متصالبين (خفيفة كتير) بدل المخاريط الملساء */
const pineImpTex=(()=>{const W=128,H=256,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');
 g.fillStyle='#4a3526';g.fillRect(W/2-4,H*.78,8,H*.22);
 const T=11;for(let k=0;k<T;k++){const f=k/(T-1),y=H*.84-f*H*.8,w=(1-f)*W*.46+6,cols=['#1b3519','#22401f','#2a4a24','#173016'];
  for(let j=0;j<40;j++){const sd=Math.random()<.5?-1:1,x0=W/2+sd*Math.random()*4,L=w*(.5+Math.random()*.55),a=sd*(.12+Math.random()*.35);
   g.strokeStyle=cols[j%4];g.lineWidth=2+Math.random()*2.5;g.beginPath();g.moveTo(x0,y-6);g.lineTo(x0+sd*L,y+L*a*sd+Math.random()*6);g.stroke()}
  g.fillStyle='rgba(120,160,90,.35)';for(let j=0;j<14;j++){const sd=Math.random()<.5?-1:1;g.fillRect(W/2+sd*Math.random()*w*.8,y-4+Math.random()*6,3,2)}}
 return new THREE.CanvasTexture(c)})();
function crossGeo(){const P=[],U=[],N=[],I=[];let b=0;for(const a of [0,Math.PI/2]){const cx=Math.cos(a)*.5,cz=Math.sin(a)*.5,nx=-Math.sin(a),nz=Math.cos(a);
  [[-cx,0,-cz,0,0],[cx,0,cz,1,0],[cx,1,cz,1,1],[-cx,1,-cz,0,1]].forEach(([x,y,z,u,v])=>{P.push(x,y,z);U.push(u,v);N.push(nx*.4,.6,nz*.4)});I.push(b,b+1,b+2,b,b+2,b+3);b+=4}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setIndex(I);return g}
const EDGE=[0,1].map(k=>{const m=scatter(crossGeo(),0x2f5a28,520,o=>{const[x,z]=edge(o),h=rnd(7,13)*(k?1.15:1);o.position.set(x,0,z);o.scale.set(h*.5,h,h*.5)});
 m.material=new THREE.MeshLambertMaterial({map:pineImpTex,color:k?0xc8d8b8:0xe6f0d8,alphaTest:.4,side:THREE.DoubleSide});
 const c=new THREE.Color();for(let i=0;i<m.count;i++){const v=rnd(.75,1.1);c.setRGB(v*rnd(.9,1.05),v,v*rnd(.85,1));m.setColorAt(i,c)}m.instanceColor.needsUpdate=true;return m});
GRASS.material=windMat(new THREE.MeshLambertMaterial({color:0x6f9140,map:grassTex,alphaTest:.45,side:THREE.DoubleSide}),.09);GRASS.userData.n=2600;
{const c=new THREE.Color();for(let i=0;i<GRASS.count;i++){const k=rnd(.78,1.12);c.setRGB(k*rnd(.92,1.05),k,k*rnd(.85,1));GRASS.setColorAt(i,c)}GRASS.instanceColor.needsUpdate=true}

/* ===== المناطق: كل مرحلة بمكان (غابة، قلعة الساحل، الجبال، المدينة، المستعمرة) ===== */
const TT={};
function ttex(k,rx,ry){const key=k+'|'+rx+'|'+ry;if(TT[key])return TT[key];const t=new THREE.TextureLoader().load('t/'+k+'.jpg');t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);try{t.anisotropy=Math.min(8,R.capabilities.getMaxAnisotropy())}catch(e){}return TT[key]=t}
let GMAP_F=null,RMAP_F=null,curTh='forest';
const THEMES={
 forest:{n:'الغابة',sky:0xa9c6d4,fog:[60,135],hemi:[0xdbeaff,0x3d4a2a,.75],sun:[0xfff0d0,.85],trees:1,grass:0x6f9140,bush:1,edge:1,amb:.45},
 coast:{n:'قلعة الساحل',sky:0xb4dbef,fog:[70,175],hemi:[0xeef7ff,0x8f7d58,.82],sun:[0xfff3dc,.95],g:['sand',75],gc:[1.65,1.58,1.45],r:['sand',1.4,12],rc:[1.2,1.08,.92],wall:'sandstone',rock:[1.15,1.05,.9],grass:0xb7a660,grassN:.3,amb:0},
 mountain:{n:'الجبال',sky:0xbccbd8,fog:[70,230],hemi:[0xe6eeff,0x4a4a40,.8],sun:[0xffffff,.82],g:['rockground',55],r:['rockground',1.4,12],wall:'rockface',trees:1,grass:0x7d8c58,grassN:.6,bush:1,edge:1,amb:.25},
 city:{n:'المدينة',sky:0xb5babf,fog:[55,170],hemi:[0xe2e6ec,0x55534e,.82],sun:[0xfff1e0,.78],g:['gravelconc',45],r:['tiles',1.4,12],rock:[.9,.9,.9],amb:0},
 tower:{n:'العمارة المهجورة',sky:0x9aa3ab,fog:[40,175],hemi:[0xe2e6ec,0x55534e,.85],sun:[0xfff1e0,.8],wall:'gravelconc',amb:0},
 colony:{n:'المستعمرة',sky:0xe3bf96,fog:[55,185],hemi:[0xffe6c8,0x7a4a2a,.82],sun:[0xffd8a6,.95],g:['mud',55],gc:[1.05,.94,.86],r:['sand',1.4,12],wall:'redwall',rock:[1.25,.85,.7],amb:0}};
const THORDER=['forest','coast','mountain','city','colony'];
/* المرحلة 100: سطح القمر (سما سودا، نجوم، الأرض بالسما، جاذبية خفيفة) */
THEMES.moon={n:LANG==='en'?'The Moon':'القمر',sky:0x03040a,fog:[110,300],hemi:[0xd6defa,0x3a3a42,.78],sun:[0xffffff,1.05],g:['moon',7],gc:[1.05,1.05,1.08],r:['moon',1.4,12],rc:[.78,.78,.82],wall:'gravelconc',rock:[.8,.8,.84],amb:0};
const themeOf=m=>m<=LV.length?(LV[m-1].th||'forest'):'moon'; /* بعد المية: المعركة عالقمر بتتعاد */
/* مكان فاضي لقطعة ديكور: مو عالطريق، مو بالمواقع، مو بالقلعة */
const okAt=(x,z,r)=>free(x,z,r)&&Math.abs(x)>4.6+r&&CAMP_SPOTS.every(([a,b])=>Math.hypot(x-a,z-b)>7.5+r)&&Math.hypot(x-14,z+5)>3;
function findAt(r,ax,az,tries){for(let i=0;i<(tries||200);i++){const x=rnd(-ax,ax),z=rnd(-az,az*.85);if(okAt(x,z,r))return[x,z]}return null}
/* دمج أجسام بجسم واحد (أخف عالموبايل) */
function mergeG(list,colors){let n=0;const L=list.map(g=>{g=g.index?g.toNonIndexed():g;n+=g.attributes.position.count;return g});
 const P=new Float32Array(n*3),N=new Float32Array(n*3),U=new Float32Array(n*2),C=colors?new Float32Array(n*3):null;let o=0;
 for(const g of L){const c=g.attributes.position.count;P.set(g.attributes.position.array,o*3);N.set(g.attributes.normal.array,o*3);if(g.attributes.uv)U.set(g.attributes.uv.array,o*2);if(C&&g.attributes.color)C.set(g.attributes.color.array,o*3);o+=c}
 const r=new THREE.BufferGeometry();r.setAttribute('position',new THREE.BufferAttribute(P,3));r.setAttribute('normal',new THREE.BufferAttribute(N,3));r.setAttribute('uv',new THREE.BufferAttribute(U,2));if(C)r.setAttribute('color',new THREE.BufferAttribute(C,3));r.computeBoundingSphere();return r}
const xf=(g,x,y,z,rx,ry,rz,sx,sy,sz)=>{const m=new THREE.Matrix4().compose(new THREE.Vector3(x||0,y||0,z||0),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx||0,ry||0,rz||0,'YXZ')),new THREE.Vector3(sx||1,sy||sx||1,sz||sx||1));g.applyMatrix4(m);return g};
/* جبال/جروف: مخاريط معرّجة، ورؤوسها ثلج إذا بدنا */
function peaks(list,texk,snow,tint,round){const gs=[];const ct=new THREE.Color(tint||0xffffff),cs=new THREE.Color(0xf4f7fb),cc=new THREE.Color();
 for(const [x,z,r,h,seg] of list){let g=new THREE.ConeGeometry(r,h,Math.max(28,(seg||0)*2),14,true);const p=g.attributes.position,ox=rnd(-.25,.25)*r,oz=rnd(-.25,.25)*r,ph=rnd(0,6);
  for(let i=0;i<p.count;i++){const y=p.getY(i),f=(y+h/2)/h,a=Math.atan2(p.getZ(i),p.getX(i)),k=1+.3*Math.sin(a*2+ph)+.18*Math.sin(a*5+ph*2+f*3)+.09*Math.sin(a*11+f*7)+rnd(-.07,.07),sh=1-.35*Math.sin(f*Math.PI)*Math.sin(a*3+ph),pr=round?Math.min(2.2,(1-Math.pow(Math.max(0,Math.min(1,f)),1.7))/Math.max(.03,1-f)):1+.25*Math.sin(f*Math.PI)*(.5+.5*Math.sin(a*4+ph)); /* الصخور الكبيرة: راس مدوّر بدل هرم */
   p.setX(i,p.getX(i)*k*sh*pr+ox*f*f);p.setZ(i,p.getZ(i)*k*sh*pr+oz*f*f);p.setY(i,y+(f>.99?rnd(-.05,0)*h:rnd(-.05,.05)*h*(1-f)))}
  g=g.toNonIndexed();g.computeVertexNormals();const q=g.attributes.position,col=new Float32Array(q.count*3);
  /* نورمالات ناعمة (بلا وجوه مقصّصة) */
  {const nm=g.attributes.normal,acc=new Map(),key=i=>Math.round(q.getX(i)*100)+','+Math.round(q.getY(i)*100)+','+Math.round(q.getZ(i)*100);
   for(let i=0;i<q.count;i++){const kk=key(i),v=acc.get(kk)||[0,0,0];v[0]+=nm.getX(i);v[1]+=nm.getY(i);v[2]+=nm.getZ(i);acc.set(kk,v)}
   for(let i=0;i<q.count;i++){const v=acc.get(key(i)),l=Math.hypot(v[0],v[1],v[2])||1;nm.setXYZ(i,v[0]/l,v[1]/l,v[2]/l)}}
  for(let i=0;i<q.count;i++){const f=(q.getY(i)+h/2)/h,s=snow&&f>.6+.08*Math.sin(q.getX(i)*.3+q.getZ(i)*.2);if(s)cs.toArray(col,i*3);else{cc.copy(ct).multiplyScalar(.72+.38*Math.min(1,f*1.3));cc.toArray(col,i*3)}}
  g.setAttribute('color',new THREE.BufferAttribute(col,3));xf(g,x,h/2-.5,z);gs.push(g)}
 const m=new THREE.Mesh(mergeG(gs,true),new THREE.MeshLambertMaterial({map:ttex(texk,5,3),vertexColors:true}));m.receiveShadow=true;return m}
const ring=(n,r0,r1,f)=>{const out=[];for(let i=0;i<n;i++){const a=i/n*Math.PI*2+rnd(-.12,.12),d=rnd(r0,r1);const p=[Math.sin(a)*d,Math.cos(a)*d];if(!f||f(p))out.push(p)}return out};
const addCov=(B,c)=>{cov.push(c);B.cv.push(c);return c};

/* صخور كبيرة صلبة بين مكان المعركة والأطراف: بتتخبّى وراها وبتلف حواليها */
function outcrops(B,n,texk,tint,bad){const g=B.g,list=[],got=[];
 for(let i=0,k=0;k<n&&i<600;i++){const a=rnd(0,TAU),d=rnd(48,76),x=Math.sin(a)*d,z=Math.cos(a)*d,r=rnd(3,6.5);
  if(bad&&bad(x,z)||CAMP_SPOTS.some(([cx,cz])=>Math.hypot(x-cx,z-cz)<r+8)||Math.hypot(x,z-DZ)<r+6||got.some(o=>Math.hypot(o.x-x,o.z-z)<o.r+r+3.5))continue;
  got.push({x,z,r});list.push([x,z,r,rnd(3.5,8),10]);k++}
 if(list.length)g.add(peaks(list,texk,false,tint,true));for(const o of got)addCov(B,{x:o.x,z:o.z,r:o.r*1.05})}
const BUILD={
forest(B){const g=B.g;outcrops(B,12,'rockface',0xb9b6aa)},
/* ---------- قلعة الساحل: بحر، نخل، رمل، قارب، منارة، جروف ---------- */
coast(B){const g=B.g;outcrops(B,10,'cliff',0xe8dcc0,(x,z)=>x>40||z>40);
 const seaT=tex(256,(c,s)=>{c.fillStyle='#2a6a88';c.fillRect(0,0,s,s);for(let i=0;i<500;i++){c.fillStyle=['#3b84a3','#246080','#4c97b3','#1f5672'][i%4];c.fillRect(Math.random()*s,Math.random()*s,8+Math.random()*30,1+Math.random()*2)}
  for(let i=0;i<160;i++){c.fillStyle='rgba(255,255,255,'+(Math.random()*.35)+')';c.fillRect(Math.random()*s,Math.random()*s,2+Math.random()*10,1)}},30,30);
 const seaM=new THREE.MeshPhongMaterial({map:seaT,color:0xcfe6ee,shininess:90,specular:0x6b8fa3,transparent:true,opacity:.95});
 const s1=new THREE.Mesh(new THREE.PlaneGeometry(220,420),seaM);s1.rotation.x=-Math.PI/2;s1.position.set(55+110,.09,0);g.add(s1);
 const s2=new THREE.Mesh(new THREE.PlaneGeometry(280,220),seaM);s2.rotation.x=-Math.PI/2;s2.position.set(55-140,.09,55+110);g.add(s2);
 const foamM=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.45,depthWrite:false});
 const f1=new THREE.Mesh(new THREE.PlaneGeometry(1.6,170),foamM);f1.rotation.x=-Math.PI/2;f1.position.set(55.3,.1,-30);g.add(f1);
 const f2=new THREE.Mesh(new THREE.PlaneGeometry(170,1.6),foamM);f2.rotation.x=-Math.PI/2;f2.position.set(-30,.1,55.3);g.add(f2);
 const wet=new THREE.Mesh(new THREE.PlaneGeometry(6,170),new THREE.MeshBasicMaterial({color:0x5a4a32,transparent:true,opacity:.22,depthWrite:false}));wet.rotation.x=-Math.PI/2;wet.position.set(52.5,.05,-30);g.add(wet);
 /* نخل: جذع منحني + سعف من صورة مرسومة */
 const frT=(()=>{const c=document.createElement('canvas');c.width=256;c.height=64;const x=c.getContext('2d');x.strokeStyle='#5b4a26';x.lineWidth=3;x.beginPath();x.moveTo(0,32);x.quadraticCurveTo(128,26,254,36);x.stroke();
  for(let i=4;i<250;i+=5){const t=i/256,L=26*(1-Math.abs(t-.45)*1.3);for(const sd of [-1,1]){x.strokeStyle=['#3f6b22','#4f7d2a','#355c1d','#5c8a33'][i%4];x.lineWidth=3;x.beginPath();x.moveTo(i,31+t*4);x.lineTo(i+10,31+t*4+sd*L);x.stroke()}}
  const t=new THREE.CanvasTexture(c);return t})();
 const tr=[],fr=[];let tx=0,ty=0;for(let i=0;i<8;i++){const r0=.2-i*.012,gg=new THREE.CylinderGeometry(r0-.012,r0,.95,7);xf(gg,tx,ty+.45,0,0,0,-.05*i);tr.push(gg);tx+=.05*i*.95;ty+=.93}
 for(let k=0;k<9;k++){const pg=new THREE.PlaneGeometry(3.3,.85);pg.translate(1.65,0,0);xf(pg,0,0,0,0,0,-.35-rnd(0,.35));xf(pg,tx,ty,0,0,k/9*Math.PI*2+rnd(-.2,.2),0);xf(pg,0,0,0,(k%2)*.4,0,0);fr.push(pg)}
 const trunkGeo=mergeG(tr),frGeo=mergeG(fr);
 const spots=[];for(let i=0;i<44;i++){const p=findAt(.5,i<20?46:50,i<20?44:70);if(p)spots.push(p)}
 for(let i=0;i<34;i++){const x=rnd(36,53),z=rnd(-70,52);if(Math.abs(z+30)>18)spots.push([x,z,1])}
 for(let i=0;i<22;i++){const x=rnd(-60,40),z=rnd(40,53);if(Math.hypot(x,z-22)>9)spots.push([x,z,1])}
 const bark=new THREE.TextureLoader().load('bark.jpg');bark.wrapS=bark.wrapT=THREE.RepeatWrapping;bark.repeat.set(1,3);
 const TI=new THREE.InstancedMesh(trunkGeo,new THREE.MeshLambertMaterial({map:bark,color:0xc9b48e}),spots.length),FI=new THREE.InstancedMesh(frGeo,new THREE.MeshLambertMaterial({map:frT,alphaTest:.35,side:THREE.DoubleSide,transparent:true}),spots.length);
 spots.forEach(([x,z,edge],i)=>{const s=rnd(.85,1.25);dum.position.set(x,0,z);dum.rotation.set(0,Math.random()*6.3,0);dum.scale.set(s,s,s);dum.updateMatrix();TI.setMatrixAt(i,dum.matrix);FI.setMatrixAt(i,dum.matrix);if(!edge&&Math.abs(x)<48&&Math.abs(z)<48)addCov(B,{x,z,r:.35})});
 TI.castShadow=FI.castShadow=true;TI.frustumCulled=FI.frustumCulled=false;g.add(TI,FI);
 /* كثبان رمل خفيفة */
 const dun=new THREE.MeshLambertMaterial({map:ttex('sand',3,3),color:new THREE.Color(1.6,1.52,1.4)});
 for(let i=0;i<24;i++){const p=findAt(3,i<14?44:50,i<14?44:72,60);if(!p)continue;const m=mesh(geo('dune',()=>new THREE.SphereGeometry(1,16,8,0,Math.PI*2,0,Math.PI/2)),dun,p[0],-.02,p[1],g);m.scale.set(rnd(2.5,4.5),rnd(.35,.6),rnd(2,3.5));m.rotation.y=Math.random()*3;m.castShadow=false}
 /* قارب على الشط */
 {const bt=new THREE.Group();bt.position.set(50,0,30);bt.rotation.y=.5;g.add(bt);const hull=new THREE.Shape();hull.moveTo(-1.1,0);hull.lineTo(1.1,0);hull.lineTo(1.4,.9);hull.lineTo(-1.4,.9);
  const hg=new THREE.ExtrudeGeometry(hull,{depth:5,bevelEnabled:false});hg.translate(0,0,-2.5);const h=mesh(hg,0x2f5d7a,0,.05,0,bt);bt.rotation.z=.12;
  bx(2.6,.08,4.8,0x8a6a44,0,.92,0,bt);bx(.08,.08,1,0x8a6a44,0,.9,2.6,bt);cyl(.05,.05,2.5,0x4a3a2a,0,2.1,-.5,bt);addCov(B,{x:50,z:30,hx:1.4,hz:2.6,low:true})}
 /* منارة على صخرة جوا البحر */
 {const lh=new THREE.Group();lh.position.set(78,0,-40);g.add(lh);const rm=mesh(rockGs[1],0x8a8270,0,1,0,lh);rm.scale.set(6,3,6);
  for(let i=0;i<5;i++)cyl(1.5-i*.16,1.6-i*.16,2.6,i%2?0xb3261e:0xf1ede4,0,3.5+i*2.6,0,lh,14);
  cyl(.9,.9,1.4,0x333333,0,17.2,0,lh,12);mesh(new THREE.SphereGeometry(.55,10,8),new THREE.MeshBasicMaterial({color:0xfff2b0}),0,17.2,0,lh);cyl(.1,1.2,1.2,0xb3261e,0,18.5,0,lh,12)}
 /* جروف بحرية ورا القلعة وعالجانب */
 g.add(peaks([...ring(16,112,140,p=>p[1]<-20||p[0]<-40),[-98,-100,24,13],[-40,-122,28,15],[30,-124,26,12],[-116,-25,22,10]].map(p=>p.length>2?p:[p[0],p[1],rnd(16,26),rnd(7,14),9]),'cliff',false,0xe8dcc0));
 /* صخور الشط */
 for(let i=0;i<10;i++){const z=rnd(-80,50);const m=mesh(rockGs[i%3],0x8a8270,rnd(53,58),.2,z,g);const s=rnd(.8,1.8);m.scale.set(s*1.3,s*.7,s);m.rotation.y=Math.random()*3;if(M_rock)m.material=M_rock}
 /* صوت موج البحر (مولّد) */
 B.t=0;B.up=dt=>{seaT.offset.x+=dt*.008;seaT.offset.y=Math.sin(B.t+=dt*.4)*.01;foamM.opacity=.35+Math.sin(B.t*2.2)*.15;
  if(AC&&!B.snd&&typeof noiseBuf!=='undefined'&&noiseBuf){const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g1=AC.createGain(),g2=AC.createGain(),o=AC.createOscillator(),og=AC.createGain();
   s.buffer=noiseBuf;s.loop=true;f.type='lowpass';f.frequency.value=520;g1.gain.value=.05;o.frequency.value=.12;og.gain.value=.035;o.connect(og);og.connect(g1.gain);s.connect(f);f.connect(g1);g1.connect(g2);g2.connect(master);s.start();o.start();g2.gain.value=curTh==='coast'?1:0;B.snd=g2}}},

/* ---------- الجبال: قمم تلجية حوالين، صخور كبيرة، بقع تلج ---------- */
mountain(B){const g=B.g;outcrops(B,16,'rockface',0xd8d4c8);
 g.add(peaks(ring(18,150,205).map(([x,z])=>[x,z,rnd(32,55),rnd(45,85),11]),'rockface',true));
 g.add(peaks(ring(16,104,128).map(([x,z])=>[x,z,rnd(12,20),rnd(14,26),9]),'rockface',false,0xd8d4c8));
 const big=M_rock||new THREE.MeshLambertMaterial({map:ttex('rockface',1,1)});
 for(let i=0;i<15;i++){const s=rnd(2.2,3.6),p=findAt(s+1,i<9?42:70,i<9?40:68,120);if(!p)continue;const m=mesh(rockGs[i%3],big,p[0],s*.45,p[1],g);m.scale.set(s*1.2,s,s*1.05);m.rotation.y=Math.random()*3;addCov(B,{x:p[0],z:p[1],r:s*1.1})}
 const snowM=new THREE.MeshLambertMaterial({color:0xf3f6fa,transparent:true,opacity:.9,depthWrite:false});
 for(let i=0;i<46;i++){const x=rnd(-78,78),z=rnd(-78,78);if(Math.abs(x)<5||x*x+z*z>78*78)continue;const m=new THREE.Mesh(geo('snowp',()=>new THREE.CircleGeometry(1,12)),snowM);m.rotation.x=-Math.PI/2;m.position.set(x,.04,z);m.scale.set(rnd(1,3),rnd(.7,2),1);g.add(m)}},

/* ---------- المدينة: بنايات بشبابيك حوالين، أنقاض، سيارات محروقة، حواجز وأعمدة ضو ---------- */
city(B){const g=B.g;
 const facade=(base,win)=>tex(256,(c,s)=>{c.fillStyle=base;c.fillRect(0,0,s,s);for(let i=0;i<500;i++){c.fillStyle='rgba(0,0,0,'+Math.random()*.08+')';c.fillRect(Math.random()*s,Math.random()*s,3,3)}
  for(let fy=0;fy<4;fy++){c.fillStyle='rgba(0,0,0,.18)';c.fillRect(0,fy*64+60,s,4);for(let wx=0;wx<4;wx++){const r=Math.random();c.fillStyle=r<.12?'#0c0c0c':r<.2?'#d9c27a':win;c.fillRect(wx*64+14,fy*64+14,36,38);c.fillStyle='rgba(255,255,255,.12)';c.fillRect(wx*64+14,fy*64+14,36,4);c.fillStyle='rgba(0,0,0,.35)';c.fillRect(wx*64+31,fy*64+14,2,38)}}});
 const mats=[facade('#9a9286','#2c3a44'),facade('#b5a58c','#34444f'),facade('#7d7f84','#1f2a33'),facade('#a46e55','#2a3640')].map(t=>new THREE.MeshLambertMaterial({map:t}));
 const roofM=lam(0x4a4a48);
 const box=(w,h,d)=>{const gg=new THREE.BoxGeometry(w,h,d),uv=gg.attributes.uv,dm=[[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]];for(let f=0;f<6;f++)for(let j=0;j<4;j++){const i=f*4+j;uv.setXY(i,uv.getX(i)*Math.max(1,Math.round(dm[f][0]/8)),uv.getY(i)*Math.max(1,Math.round(dm[f][1]/12)))}return gg};
 const per=[[],[],[],[]],roofs=[];
 for(let x=-140;x<=140;x+=14)for(let z=-140;z<=140;z+=14){const rr=Math.hypot(x,z),near=rr<96;if(rr<52)continue;
  /* البنايات القريبة صلبة وواطية شوي، وبيناتها شوارع لتتنقّل وتتخبّى */
  if(near&&(Math.abs(x)<8||CAMP_SPOTS.some(([cx,cz])=>Math.hypot(x-cx,z-cz)<13)||Math.random()<.22))continue;if(!near&&Math.random()<.15)continue;
  const w=rnd(8,10.5),d=rnd(8,10.5),h=near?3.6*Math.round(rnd(1,2.4)):12*Math.round(rnd(1,3.6)),ox=near?0:rnd(-1,1),oz=near?0:rnd(-1,1);
  const k=Math.floor(Math.random()*4),gg=box(w,h,d);gg.translate(x+ox,h/2,z+oz);per[k].push(gg);if(near){addCov(B,{x:x+ox,z:z+oz,hx:w/2,hz:d/2});(B.occ=B.occ||[]).push(new THREE.Box3(new THREE.Vector3(x-w/2,0,z-d/2),new THREE.Vector3(x+w/2,h,z+d/2)))}const rg=new THREE.BoxGeometry(w+.4,.5,d+.4);rg.translate(x,h+.25,z);roofs.push(rg)}
 per.forEach((l,k)=>{if(l.length){const m=new THREE.Mesh(mergeG(l),mats[k]);m.receiveShadow=true;g.add(m)}});g.add(new THREE.Mesh(mergeG(roofs),roofM));
 /* بنايات مهدّمة جوا (تتخبى فيها) */
 const ruinM=mats[0];
 for(let i=0;i<16;i++){const p=findAt(4.5,i<5?40:70,i<5?38:68,300);if(!p)continue;const [x,z]=p,w=rnd(6,8),d=rnd(5,7),rg=new THREE.Group();rg.position.set(x,0,z);g.add(rg);
  const walls=[[0,-d/2,w,.5],[-w/2,0,.5,d],[w/2,.6,.5,d-1.2]];walls.forEach(([a,b,ww,dd2],j)=>{const h=rnd(2.6,5.5);const m=new THREE.Mesh(box(ww,h,dd2),ruinM);m.position.set(a,h/2,b);m.castShadow=m.receiveShadow=true;rg.add(m);
   addCov(B,{x:x+a,z:z+b,hx:ww/2,hz:dd2/2,low:false})});
  for(let k=0;k<6;k++){const m=bx(rnd(.5,1.2),rnd(.3,.7),rnd(.5,1.2),0x8f8a80,rnd(-w/2,w/2),.25,rnd(-d/2,d/2),rg);m.rotation.set(rnd(0,.5),rnd(0,3),rnd(0,.5))}}
 /* سيارات محروقة */
 for(let i=0;i<18;i++){const p=findAt(2.4,i<7?44:72,i<7?42:70,300);if(!p)continue;const cg=new THREE.Group();cg.position.set(p[0],0,p[1]);cg.rotation.y=Math.random()*6.3;g.add(cg);
  bx(1.8,.75,4.2,0x3b2b22,0,.6,0,cg);bx(1.6,.6,2.1,0x2a211b,0,1.25,-.2,cg);bx(1.62,.45,1.9,0x0d0d0d,0,1.27,-.2,cg);
  [[-.85,1.35],[.85,1.35],[-.85,-1.35],[.85,-1.35]].forEach(([a,b])=>cyl(.36,.36,.25,0x141414,a,.36,b,cg,10).rotation.z=Math.PI/2);
  const r=Math.hypot(.9,2.1);addCov(B,{x:p[0],z:p[1],r:1.5,low:true})}
 /* حواجز إسمنت */
 for(let i=0;i<22;i++){const p=findAt(1.3,i<12?44:70,i<12?42:68,100);if(!p)continue;const a=Math.random()<.5?0:Math.PI/2;const m=bx(.55,.85,2.2,0xb9b5aa,p[0],.42,p[1],g);m.rotation.y=a;addCov(B,{x:p[0],z:p[1],hx:a?1.1:.3,hz:a?.3:1.1,low:true})}
 /* أعمدة ضو عطرف الطريق وخطوط الطريق */
 for(let z=-12;z<=28;z+=10)for(const sx of [-1,1]){const lp=new THREE.Group();lp.position.set(sx*4.4,0,z);g.add(lp);cyl(.07,.09,5,0x3a3d40,0,2.5,0,lp,8);bx(1.1,.08,.08,0x3a3d40,-sx*.5,4.95,0,lp);bx(.4,.12,.25,0x2a2a2a,-sx*1,4.9,0,lp)}
 const lineM=new THREE.MeshBasicMaterial({color:0xe8e2c8});for(let z=-14;z<=28;z+=3){const m=new THREE.Mesh(geo('dash',()=>new THREE.PlaneGeometry(.15,1.4)),lineM);m.rotation.x=-Math.PI/2;m.position.set(0,.035,z);g.add(m)}},

/* ---------- المستعمرة: قباب، وحدات سكن، ألواح شمسية، خزانات، برج اتصالات، هضاب حمرا ---------- */
colony(B){const g=B.g;outcrops(B,12,'redwall',0xe0a27a);
 const white=new THREE.MeshPhongMaterial({color:0xe9e4da,shininess:40}),stripe=lam(0xc0562a),dark=lam(0x2b2e33),steel=new THREE.MeshPhongMaterial({color:0x9aa1a8,shininess:60});
 g.add(peaks(ring(18,110,160).map(([x,z])=>[x,z,rnd(14,26),rnd(10,24),8]),'redwall',false,0xe0a27a));
 /* قباب */
 for(let i=0;i<13;i++){const r=rnd(2.6,4),p=findAt(r+1,i<5?40:70,i<5?38:68,300);if(!p)continue;const dg=new THREE.Group();dg.position.set(p[0],0,p[1]);g.add(dg);
  mesh(geo('dome',()=>new THREE.SphereGeometry(1,22,12,0,Math.PI*2,0,Math.PI/2)),white,0,0,0,dg).scale.setScalar(r);
  {const rg=mesh(geo('dring',()=>new THREE.TorusGeometry(1,.035,6,30)),stripe,0,r*.35,0,dg);rg.scale.set(r*.94,r*.94,r);rg.rotation.x=Math.PI/2}
  const ang=Math.random()*6.3;const door=bx(1.2,1.9,1.4,white,Math.sin(ang)*r*.95,.95,Math.cos(ang)*r*.95,dg);door.rotation.y=ang;bx(.8,1.5,.05,dark,Math.sin(ang)*(r*.95+.7),.8,Math.cos(ang)*(r*.95+.7),dg).rotation.y=ang;
  addCov(B,{x:p[0],z:p[1],r:r})}
 /* وحدات سكن أسطوانية */
 for(let i=0;i<7;i++){const p=findAt(4.5,i<4?40:68,i<4?38:66,300);if(!p)continue;const vert=Math.random()<.5,mg=new THREE.Group();mg.position.set(p[0],0,p[1]);if(vert)mg.rotation.y=Math.PI/2;g.add(mg);
  const c=cyl(1.3,1.3,7.5,white,0,1.75,0,mg,16);c.rotation.x=Math.PI/2;[-3.75,3.75].forEach(z=>cyl(1.32,1.32,.3,stripe,0,1.75,z,mg,16).rotation.x=Math.PI/2);
  [-2.5,0,2.5].forEach(z=>{bx(.3,.6,.3,steel,-.9,.3,z,mg);bx(.3,.6,.3,steel,.9,.3,z,mg);bx(.05,.4,.7,dark,1.31,2,z,mg)});
  addCov(B,{x:p[0],z:p[1],hx:vert?3.8:1.35,hz:vert?1.35:3.8,low:false})}
 /* ألواح شمسية */
 for(let i=0;i<7;i++){const p=findAt(3,i<4?42:70,i<4?40:68,300);if(!p)continue;const sg=new THREE.Group();sg.position.set(p[0],0,p[1]);sg.rotation.y=rnd(-.3,.3);g.add(sg);
  for(let k=-1;k<=1;k++){cyl(.06,.06,1,steel,k*2.3,.5,0,sg,6);const pn=bx(2.2,.06,1.4,0x1d2c4a,k*2.3,1.05,0,sg);pn.rotation.x=-.5;bx(2.22,.02,.02,steel,k*2.3,1.08,0,sg).rotation.x=-.5}
  addCov(B,{x:p[0],z:p[1],hx:3.5,hz:.8,low:true})}
 /* خزانات مي */
 for(let i=0;i<5;i++){const p=findAt(2,i<3?42:70,i<3?40:68,300);if(!p)continue;cyl(1.2,1.2,3.2,steel,p[0],1.6,p[1],g,16);cyl(1.25,1.25,.15,stripe,p[0],2.6,p[1],g,16);addCov(B,{x:p[0],z:p[1],r:1.25})}
 /* برج اتصالات مع صحن */
 {const p=findAt(1.5,38,36,120)||[30,24];const tg=new THREE.Group();tg.position.set(p[0],0,p[1]);g.add(tg);
  [[-.6,-.6],[.6,-.6],[-.6,.6],[.6,.6]].forEach(([a,b])=>{const l=cyl(.05,.05,12,steel,a*.6,6,b*.6,tg,6);l.rotation.z=a*.05;l.rotation.x=-b*.05});
  for(let y=1;y<12;y+=1.5)bx(.9,.05,.9,steel,0,y,0,tg);
  const dish=mesh(geo('dish',()=>new THREE.SphereGeometry(1.3,16,8,0,Math.PI*2,0,Math.PI/3.2)),white,0,12.5,0,tg);dish.rotation.x=-1.9;mesh(new THREE.SphereGeometry(.18,8,6),new THREE.MeshBasicMaterial({color:0xff3322}),0,13.4,0,tg);
  addCov(B,{x:p[0],z:p[1],r:.7})}}
};
const THB={};
function skyCol(v){const th=THEMES[curTh],w=!v&&WX?WXS[WX]:null;hemi.color.set(v?0x7a45ff:w&&w.hemi||th.hemi[0]);hemi.groundColor.set(v?0x14062e:w&&w.gnd||th.hemi[1]);hemi.intensity=v?.55:th.hemi[2]*(w?w.hk:1);sun.color.set(w&&w.sunC||th.sun[0]);sun.intensity=v?.08:th.sun[1]*(w?w.sk:1);
 const sk=v?0x1c0b3a:w?w.sky:th.sky,fg=w?w.fog:th.fog;scene.background.set(sk);scene.fog.color.set(sk);scene.fog.near=fg[0];scene.fog.far=fg[1]}
function applyTheme(k){const th=THEMES[k]||THEMES.forest;curTh=k;
 for(const t of trees){if(!th.trees){if(t.g.visible){t.g.visible=false;t.thHid=1;const i=cov.indexOf(t.c);if(i>=0)cov.splice(i,1)}}else if(t.thHid){t.thHid=0;t.g.visible=true;if(!cov.includes(t.c))cov.push(t.c)}}
 GRASS.visible=!!th.grass;if(th.grass){GRASS.material.color.setHex(th.grass);GRASS.count=Math.round(GRASS.userData.n*(th.grassN||1))}
 BUSH.visible=!!th.bush;EDGE.forEach(m=>m.visible=!!th.edge);
 for(const key in THB){const B=THB[key],on=key===k;if(B.snd)B.snd.gain.value=on?1:0;if(B.g.visible!==on){B.g.visible=on;for(const c of B.cv){const i=cov.indexOf(c);if(on&&i<0)cov.push(c);if(!on&&i>=0)cov.splice(i,1)}}}
 if(!THB[k]&&BUILD[k]){const B={g:new THREE.Group(),cv:[],up:null};scene.add(B.g);THB[k]=B;BUILD[k](B);stoneUV()}
 const gm=ground.material;gm.map=th.g?ttex(th.g[0],th.g[1],th.g[1]):(GMAP_F||T_ground);gm.color.setRGB(...(th.gc||[1,1,1]));gm.needsUpdate=true;
 road.material.map=th.r?ttex(...th.r):(RMAP_F||T_dirt);road.material.color.setRGB(...(th.rc||[1,1,1]));road.material.needsUpdate=true;
 const wm=th.wall?ttex(th.wall,1,1):T_stone;if(wm)for(const m of [M_fort,M_conc]){m.map=wm;m.needsUpdate=true}
 if(M_rock)M_rock.color.setRGB(...(th.rock||[1,1,1]));
 WRECKS.forEach(w=>w.visible=k!=='moon'); /* ما في سيارات محروقة عالقمر */
 try{const L=k==='moon';bmP[2].color.setHex(L?0x56d8ff:0xfff1c0);bmE[2].color.setHex(L?0x7dff5a:0xffa070);bmP[2].opacity=bmE[2].opacity=L?.95:.55;BRASS.visible=COPPER.visible=!L}catch(e){} /* ليزر عالقمر: بس خيط الضو */
 skyCol(false);if(window.FORG)FORG.gain.value=th.amb}
function themeTick(dt){const B=THB[curTh];if(B&&B.up)B.up(dt)}

