/* ===== المشهد ===== */
const scene=new THREE.Scene();scene.background=new THREE.Color(0xa9c6d4);scene.fog=new THREE.Fog(0xa9c6d4,60,135);
const cam=new THREE.PerspectiveCamera(55,1,.1,300);
const R=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
/* ألوان سينمائية (ظلال مايلة للأزرق وضو دافي): تدريج ألوان جوّا الشيدر (ما في مرور إضافي، فما بتتقل عالموبايل): إشباع أكتر، منحنى تباين ناعم، وكتف ناعم للأضواء القوية لحتى النار والانفجارات ما تحترق أبيض */
THREE.ShaderChunk.tonemapping_pars_fragment=THREE.ShaderChunk.tonemapping_pars_fragment.replace('vec3 CustomToneMapping( vec3 color ) { return color; }',
 'vec3 CustomToneMapping( vec3 color ) { vec3 c=color*toneMappingExposure; float l=dot(c,vec3(.2126,.7152,.0722)); c=max(mix(vec3(l),c,1.24),0.); vec3 o=max(c-.78,0.); c=min(c,.78)+o/(1.+o*1.6); c=clamp(c,0.,1.); c=mix(c,c*c*(3.-2.*c),.3); float L2=dot(c,vec3(.2126,.7152,.0722)); c+=vec3(-.028,.004,.042)*(1.-smoothstep(0.,.5,L2))+vec3(.04,.012,-.035)*smoothstep(.45,1.,L2); c*=vec3(1.015,1.,.975); return clamp(c,0.,1.); }');
if(localStorage.getItem('mk_grade')!=='0'){R.toneMapping=THREE.CustomToneMapping;R.toneMappingExposure=1.05;const v=document.createElement('div');v.id='vig';document.body.appendChild(v)}$('wrap').appendChild(R.domElement);
/* دقة متكيّفة: منبلش بدقة معقولة، وإذا الفريمات بطيئة منخفّض الدقة، وإذا في مجال منرجّعها.
   على الموبايل الدقة ×3 بتكلّف 9 أضعاف البكسلات وما بينفرق كتير على شاشة صغيرة، فسقفها 1.5 */
const COARSE=matchMedia('(pointer:coarse)').matches,Q={max:Math.min(devicePixelRatio||1,COARSE?1.5:2),min:.75,pr:0,ft:16.7,t:0,prev:0,up:0,ok:0,locked:false,shadowOff:false,slow:0};
Q.pr=Q.cap=Q.max;R.setPixelRatio(Q.pr);
/* إعداد الجودة من الإعدادات: تلقائية (متكيّفة) أو منخفضة للموبايلات الضعيفة أو عالية */
let QM=localStorage.getItem('mk_q')||'auto';
/* متوسط زمن الفريم كل ثانيتين */
function shOff(){Q.shadowOff=true;sun.castShadow=false;R.shadowMap.enabled=false;scene.traverse(o=>{const m=o.material;if(m)(Array.isArray(m)?m:[m]).forEach(x=>x.needsUpdate=true)})}
function quality(ms){if(ms>250||document.hidden)return;Q.t+=ms;Q.n=(Q.n||0)+1;if(Q.t<2000)return;Q.ft=Q.t/Q.n;Q.t=Q.n=0;
 /* إذا نزّلنا الدقة وما تحسن شي، يعني الجهاز مقفول على 30 فريم أو البطء مش من الرسم: منرجّعها ومنوقف */
 if(Q.prev){const was=Q.prev;Q.prev=0;if(Q.ft>was.ft*.92){Q.locked=true;setPR(was.pr);return}}
 /* الدقة مقفولة لأنو تنزيلها ما فاد (البطء من المعالج مش من الشاشة)، بس اللعبة لسّا بطيئة: الظلال بتكلّف رسمة تانية لكل شي، فمنطفيها */
 if(Q.locked&&QM==='auto'&&!Q.shadowOff){if(Q.ft>30){if(++Q.slow>=2)shOff()}else Q.slow=0}
 if(Q.ft>21&&!Q.locked){Q.ok=0;
  /* إذا رفعنا الدقة وبطّأت، هاد سقف هالجهاز */
  if(Q.up){Q.cap=Q.pr-.25;Q.up=0}
  if(Q.pr>Q.min){Q.prev={ft:Q.ft,pr:Q.pr};setPR(Math.max(Q.min,Q.pr-.25))}
  else if(!Q.shadowOff&&Q.ft>28)shOff()}
 else{Q.up=0;if(Q.ft<18&&Q.pr<Q.cap&&++Q.ok>=3){Q.ok=0;Q.up=1;setPR(Math.min(Q.cap,Q.pr+.25))}}}
function setPR(v){Q.pr=v;R.setPixelRatio(v);R.setSize(innerWidth,innerHeight)}
function rs(){R.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()}
addEventListener('resize',rs);addEventListener('orientationchange',()=>setTimeout(rs,350));rs();
const hemi=new THREE.HemisphereLight(0xdbeaff,0x3d4a2a,.75);scene.add(hemi);
const sun=new THREE.DirectionalLight(0xfff0d0,.85);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);
/* عالموبايل منحدّث خريطة الظل كل فريمين: الظل بيتأخر فريم واحد بس ما بينلاحظ */
R.shadowMap.autoUpdate=false;let FR=0;
Object.assign(sun.shadow.camera,{left:-28,right:28,top:28,bottom:-28,near:1,far:90});sun.shadow.bias=-.001;scene.add(sun,sun.target);
function setShadow(on){if(R.shadowMap.enabled===on)return;sun.castShadow=on;R.shadowMap.enabled=on;R.shadowMap.needsUpdate=true;scene.traverse(o=>{const m=o.material;if(m)(Array.isArray(m)?m:[m]).forEach(x=>x.needsUpdate=true)})}
/* منخفضة: دقة أقل وبلا ظلال وشظايا أقل. عالية: أعلى دقة والظل دايماً. تلقائية: اللعبة بتقرّر حسب سرعة الجهاز */
function applyQ(){Q.prev=0;Q.up=0;Q.ok=0;
 if(QM==='low'){Q.locked=true;Q.shadowOff=true;setShadow(false);setPR(Math.min(devicePixelRatio||1,COARSE?.85:1))}
 else if(QM==='high'){Q.locked=true;Q.shadowOff=false;setShadow(true);Q.cap=Q.max;setPR(Q.max)}
 else{Q.locked=false;Q.shadowOff=false;setShadow(true);Q.cap=Q.max;setPR(Q.max)}}
if(QM!=='auto')applyQ();

function tex(size,paint,rx,ry){const c=document.createElement('canvas');c.width=c.height=size;paint(c.getContext('2d'),size);
 const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx||1,ry||1);return t}
function speckle(g,s,base,cols,n,a,b){g.fillStyle=base;g.fillRect(0,0,s,s);for(let i=0;i<n;i++){g.fillStyle=cols[i%cols.length];g.beginPath();g.ellipse(Math.random()*s,Math.random()*s,rnd(a,b),rnd(a,b),Math.random()*3,0,7);g.fill()}}
const T_ground=tex(512,(g,s)=>speckle(g,s,'#4c6233',['#5d7a3b','#3d522a','#6b7f45','#5a4c30','#445c2e'],2600,1,9),14,14);
const T_dirt=tex(256,(g,s)=>speckle(g,s,'#7a6440',['#8a744c','#655234','#94805a','#58482e'],900,1,6),3,16);
const T_conc=tex(256,(g,s)=>{speckle(g,s,'#8d8b82',['#9a988f','#7b796f','#a5a298','#6d6c63'],900,1,5);g.strokeStyle='#3f3e38';g.lineWidth=2;for(let i=0;i<5;i++){g.beginPath();let x=Math.random()*s,y=Math.random()*s;g.moveTo(x,y);for(let j=0;j<5;j++){x+=rnd(-22,22);y+=rnd(4,22);g.lineTo(x,y)}g.stroke()}});
const T_wood=tex(128,(g,s)=>{g.fillStyle='#8a6436';g.fillRect(0,0,s,s);for(let i=0;i<90;i++){g.fillStyle=i%2?'#70502a':'#9c7644';g.fillRect(Math.random()*s,0,rnd(1,3),s)}g.strokeStyle='#4a331a';g.lineWidth=9;g.strokeRect(4,4,s-8,s-8);g.beginPath();g.moveTo(8,8);g.lineTo(s-8,s-8);g.stroke()});
const camo=(a,cols)=>tex(128,(g,s)=>speckle(g,s,a,cols,90,4,15));
const T_ally=camo('#566b3a',['#2f3d22','#7d8552','#5a4a2e']),T_foe=camo('#9a7c55',['#6e4f35','#b89a6e','#4e3b2b']);

const phong=(c,sh,sp)=>new THREE.MeshPhongMaterial({color:c,shininess:sh,specular:sp});
const M_steel=phong(0x6d757d,80,0x99a4ae),M_black=phong(0x1c1f22,40,0x555c63),M_grip=phong(0x3b2a1b,15,0x221a12),M_olive=phong(0x55612f,20,0x333a1c),M_gold=phong(0xe3b21f,90,0xfff0b0);
const MC={};const lam=c=>MC[c]||(MC[c]=new THREE.MeshLambertMaterial({color:c}));
const mt=t=>new THREE.MeshLambertMaterial({map:t});
const M_conc=mt(T_conc),M_wood=mt(T_wood),M_ally=mt(T_ally),M_foe=mt(T_foe);
const GC={};const geo=(k,f)=>GC[k]||(GC[k]=f());
function mesh(g,m,x,y,z,par){const o=new THREE.Mesh(g,typeof m==='number'?lam(m):m);o.position.set(x||0,y||0,z||0);o.castShadow=true;o.receiveShadow=true;if(par)par.add(o);return o}
const bx=(w,h,d,m,x,y,z,p)=>mesh(geo('b'+[w,h,d],()=>new THREE.BoxGeometry(w,h,d)),m,x,y,z,p);
const cyl=(a,b,h,m,x,y,z,p,s)=>mesh(geo('c'+[a,b,h,s],()=>new THREE.CylinderGeometry(a,b,h,s||10)),m,x,y,z,p);
const sph=(r,m,x,y,z,p)=>mesh(geo('s'+r,()=>new THREE.SphereGeometry(r,12,10)),m,x,y,z,p);

/* ===== المقاتلون: ستايل مضلّع (Low-poly) حسب الصور المرجعية ===== */
const FL={};const fm=c=>FL[c]||(FL[c]=new THREE.MeshPhongMaterial({color:c,flatShading:true,shininess:6,specular:0x111111}));
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
const ball=(r,c,x,y,z,p,d)=>mesh(geo('i'+[r,d||1],()=>new THREE.IcosahedronGeometry(r,d||1)),fm(c),x,y,z,p);
const fb3=(w,h,d,c,x,y,z,p)=>bx(w,h,d,fm(c),x,y,z,p);
const fc=(a,b,h,c,x,y,z,p,s)=>cyl(a,b,h,fm(c),x,y,z,p,s||8);
function limb(a,b,r1,r2,c,par){const v=new THREE.Vector3().subVectors(b,a),len=v.length(),o=mesh(geo('l'+[r1,r2,len],()=>new THREE.CylinderGeometry(r2,r1,len,7)),fm(c),0,0,0,par);o.position.copy(a).addScaledVector(v,.5);o.quaternion.setFromUnitVectors(V(0,1,0),v.normalize())}
/* الأسلحة: 0 مسدس، 1 بندقية (M4 للمقاتل، AK للعدو)، 2 قاذف RPG */
/* ===== أسلحة حقيقية (Quaternius، رخصة CC0) بدل المكعبات. لحد ما يتحمّل كل ملف منضل عالمكعبات =====
   كل موديل بالملف طوله عـX والسبطانة لـ+X. منقلبه لـ+Z، ومنحط آخره (الأخمص) ومحور سبطانته بنقطة ثابتة لكل خانة،
   وبطول محدد، لحتى تضل مسكة الإيدين وضو الطلقة بمحلّهن. gf = وين المسكتين (نسبة من الطول، من الخلف) */
const GSLOT={0:{x:.2,y:.66,z:.6},1:{x:.11,y:.54,z:-.1}};
const GLEN=.62; /* البنادق الطويلة بحجم حقيقي نسبةً لإيد المقاتل، لحتى الإيد القدّامية توصل لمقدّمة البندقية */
const GSPEC={m4:{f:'m4',slot:1,L:1.68,gf:[.34,.63]},ak:{f:'rifle',slot:1,L:1.68,gf:[.29,.64]},awp:{f:'sniper',slot:1,L:2.0,gf:[.3,.58]},
 sawn:{f:'shotgun',slot:1,L:1.3,gf:[.15,.66]},rev:{f:'revolver',slot:0,L:.5,gf:[.12,.17]},
 smg:{f:'smg',slot:1,L:1.25,gf:[.64,.83]},sg:{f:'pump',slot:1,L:1.7,gf:[.3,.58]},snp:{f:'sniper2',slot:1,L:2.0,gf:[.33,.6]}};
const GUNM={};
function loadGuns(){for(const k in GSPEC){const sp=GSPEC[k];fetch('guns/'+sp.f+'.glb').then(r=>{if(!r.ok)throw r.status;return r.arrayBuffer()}).then(buf=>new THREE.GLTFLoader().parse(buf,'',gl=>{const m=gl.scene;
  m.traverse(o=>{if(o.isMesh){const c=o.material.color.clone().convertLinearToSRGB();o.material=new THREE.MeshPhongMaterial({color:c,shininess:35,specular:0x2a2a2a});o.castShadow=true}});
  /* الطول ومحور السبطانة من نقاط الموديل نفسه: المحور = نص النقاط القريبة من فم السبطانة */
  m.updateMatrixWorld(true);const v=new THREE.Vector3(),P3=[];m.traverse(o=>{if(o.isMesh){const a=o.geometry.attributes.position;for(let i=0;i<a.count;i++)P3.push(v.fromBufferAttribute(a,i).applyMatrix4(o.matrixWorld).clone())}});
  let x0=1e9,x1=-1e9;for(const q of P3){x0=Math.min(x0,q.x);x1=Math.max(x1,q.x)}const mz=P3.filter(q=>q.x>x1-(x1-x0)*.06);
  let y0=1e9,y1=-1e9,z0=1e9,z1=-1e9;for(const q of mz){y0=Math.min(y0,q.y);y1=Math.max(y1,q.y);z0=Math.min(z0,q.z);z1=Math.max(z1,q.z)}
  const S=sp.L*(sp.slot===1?GLEN:1)/(x1-x0),ay=(y0+y1)/2,az=(z0+z1)/2,a=GSLOT[sp.slot],w=new THREE.Group();
  m.rotation.y=-Math.PI/2;m.scale.setScalar(S);m.position.set(a.x+az*S,a.y-ay*S,a.z-x0*S);w.add(m);GUNM[k]=w;swapGuns()},e=>console.warn('gun',k,e))).catch(e=>console.warn('gun',k,e))}}
/* أي موديل لكل خانة: اللاعب M4، الأعداء AK، المقتحم شوتغن، القنّاص قنّاصة، والمسدس للكل Revolver */
const gunKey=(g,i)=>i===0?'rev':i===1?(g===P?(W[wi].m||'m4'):g.userData.kind==='rush'?'sawn':g.userData.kind==='snip'?'awp':'ak'):null;
function fitGuns(g){const u=g&&g.userData;if(!u||!u.guns)return;for(const i of [0,1]){const k=gunKey(g,i),M=k&&GUNM[k],q=u.guns[i];if(!M||q.userData.real===k+(g===P&&k==='m4'&&GV.eq.g1?'G':''))continue;
  q.userData.real=k+(g===P&&k==='m4'&&GV.eq.g1?'G':'');q.userData.gf=GSPEC[k].gf;for(const c of [...q.children])q.remove(c);q.add(M.clone());if(g===P&&k==='m4'&&GV.eq.g1)q.traverse(o=>{if(o.isMesh){o.material=o.material.clone();o.material.color&&o.material.color.setHex(0xe8b923);if(o.material.emissive)o.material.emissive.setHex(0x3a2800)}}); /* الـ M4 الذهبية */
  if(u.sol)u.sol.grip[i]=gripOf(u,q,i)}}
function swapGuns(){for(const g of [P,...en.map(e=>e.g),...dead.map(d=>d.g)])fitGuns(g)}
function weapon(i,foe){const q=new THREE.Group(),K0=0x222426,K1=0x34373b,WOOD=0x8a4f25,OL=0x5b6236,OL2=0x474d2b;
 const tube=(a,b,len,c,x,y,z,s)=>{const o=fc(a,b,len,c,x,y,z,q,s);o.rotation.x=Math.PI/2;return o};
 if(i===0){const x=.2,y=.66,z=.74;fb3(.095,.11,.38,K1,x,y,z+.1,q);fb3(.085,.06,.32,K0,x,y-.08,z+.1,q);fb3(.085,.23,.12,K0,x,y-.15,z-.02,q).rotation.x=.25;tube(.025,.025,.06,K0,x,y,z+.31);fb3(.02,.035,.03,K0,x,y+.07,z+.26,q);fb3(.07,.035,.03,K0,x,y+.07,z-.06,q)}
 if(i===1&&!foe){const x=.11,y=.53;
  fb3(.12,.14,.5,K1,x,y,.5,q);fb3(.13,.13,.36,K0,x,y,.93,q);[.82,.92,1.02].forEach(z=>fb3(.15,.03,.04,K1,x,y+.05,z,q));
  tube(.028,.028,.4,K1,x,y+.01,1.31);tube(.045,.045,.1,K0,x,y+.01,1.53);fb3(.025,.15,.05,K0,x,y+.11,1.22,q).rotation.x=.2;
  fb3(.05,.04,.34,K0,x,y+.15,.5,q);[.36,.64].forEach(z=>fb3(.05,.08,.05,K0,x,y+.11,z,q));
  fb3(.07,.18,.12,K0,x,y-.15,.62,q).rotation.x=-.12;fb3(.07,.14,.11,K0,x,y-.28,.66,q).rotation.x=-.35;fb3(.07,.19,.09,K0,x,y-.14,.34,q).rotation.x=.35;
  tube(.04,.04,.28,K1,x,y,.13);fb3(.09,.17,.2,K0,x,y-.03,.0,q)}
 if(i===1&&foe){const x=.11,y=.53;
  fb3(.12,.13,.46,K1,x,y,.52,q);fb3(.11,.06,.34,K0,x,y+.09,.5,q);fb3(.13,.11,.34,WOOD,x,y-.01,.92,q);tube(.035,.035,.3,WOOD,x,y+.08,.9);
  tube(.024,.024,.44,K1,x,y+.02,1.3);tube(.018,.018,.34,K0,x,y+.09,1.2);fb3(.03,.15,.04,K0,x,y+.09,1.44,q);
  [[-.12,.64,.12],[-.25,.69,.36],[-.35,.78,.62]].forEach(a=>fb3(.075,.17,.14,K0,x,y+a[0],a[1],q).rotation.x=-a[2]);
  fb3(.07,.19,.09,WOOD,x,y-.14,.34,q).rotation.x=.35;fb3(.09,.13,.34,WOOD,x,y-.03,.13,q).rotation.x=-.16;fb3(.095,.18,.08,WOOD,x,y-.07,-.05,q).rotation.x=-.16}
 if(i===2){const x=.43,y=.8,MET=0x3f4a2c,DRAB=0x5b6236,BLK=0x1c1d1f,BRASS=0xc9a227,WD=0x8a5a2b,WD2=0x6a421d;
  /* RPG-7: أنبوب معدني زيتي، واقيين خشب بالنص، فتحة خلفية مفتوحة لبرّا، صاروخ PG-7 بالقدّام، مقبض زناد ومقبض قدّامي، ومنظار عالجنب */
  tube(.055,.055,1.0,MET,x,y,-.05);                                   /* الأنبوب */
  tube(.078,.078,.17,WD,x,y,.02);tube(.078,.078,.17,WD,x,y,.24);       /* واقيين الخشب */
  [-.07,.13,.33].forEach(z=>tube(.082,.082,.025,WD2,x,y,z));
  tube(.058,.07,.1,BLK,x,y,-.58);tube(.07,.115,.2,BLK,x,y,-.73);       /* الفتحة الخلفية (بوق) */
  tube(.118,.118,.02,BLK,x,y,-.835);
  tube(.03,.03,.16,BLK,x,y,.53);                                      /* رقبة الصاروخ */
  tube(.088,.07,.07,DRAB,x,y,.645);tube(.088,.088,.2,DRAB,x,y,.78);   /* جسم الرأس */
  tube(.09,.09,.02,BRASS,x,y,.7);
  tube(.026,.088,.3,DRAB,x,y,1.03);tube(.016,.022,.09,BLK,x,y,1.22);  /* المخروط والصاعق */
  fb3(.05,.2,.08,BLK,x,y-.14,-.33,q).rotation.x=.18;                  /* مقبض الزناد */
  {const t=mesh(geo('rpgtg',()=>new THREE.TorusGeometry(.045,.008,5,10)),fm(BLK),x,y-.085,-.27,q);t.rotation.y=Math.PI/2}
  fb3(.04,.03,.05,BLK,x,y-.07,-.33,q);
  fb3(.05,.19,.07,BLK,x,y-.135,.4,q).rotation.x=-.1;                  /* المقبض القدّامي */
  fb3(.05,.09,.16,BLK,x-.085,y+.06,-.02,q);tube(.026,.03,.2,BLK,x-.085,y+.13,-.02);   /* المنظار عالجنب */
  tube(.03,.03,.02,0x223a55,x-.085,y+.13,.085);
  fb3(.012,.05,.012,BLK,x,y+.085,.4,q);fb3(.03,.035,.012,BLK,x,y+.08,-.2,q)}       /* نقاط التصويب */
 return q}
function man(foe,wtype){
 const g=new THREE.Group(),body=new THREE.Group();g.add(body);
 const dark=Math.random()<.5;
 const C=foe?{shirt:dark?0x38302c:0x58422f,pants:dark?0x403730:0x4d3c2e,vest:0x23211f,pouch:wtype===2||!dark?0x302d29:0x5e5136,strap:0x2a2622,skin:0xb87c55,glove:0x252423}
            :{shirt:0x242227,pants:0x3b4031,pocket:0x323729,vest:0x242227,pouch:0x242227,strap:0x171518,skin:0xd89c73,glove:0xd89c73};
 const boot=foe?0x242321:0x4a3826,boot2=foe?0x161514:0x2a1f15,sole=0x151413,fore=foe?C.skin:C.shirt;
 /* الرجلين: فخذ مستدق، ركبة صغيرة، ربلة بتدق لتحت، والبنطلون داخل برقبة البوط */
 const legs=[-.21,.21].map((x,i)=>{const s=i?1:-1,hip=new THREE.Group();hip.position.set(x,.95,0);body.add(hip);
  limb(V(0,.04,0),V(0,-.47,0),.165,.118,C.pants,hip);fb3(.07,.17,.16,C.pocket||C.pants,s*.15,-.22,.01,hip);
  const knee=new THREE.Group();knee.position.y=-.48;hip.add(knee);
  ball(.118,C.pants,0,0,0,knee);if(!foe)ball(.1,0x1b1d1f,0,0,.075,knee,0).scale.set(1.05,1.15,.6);
  limb(V(0,0,.01),V(0,-.13,0),.112,.124,C.pants,knee);limb(V(0,-.13,0),V(0,-.2,0),.124,.108,C.pants,knee);
  fc(.112,.106,.2,boot,0,-.27,0,knee,9);fc(.119,.119,.035,boot2,0,-.175,0,knee,9);
  const ankle=new THREE.Group();ankle.position.y=-.37;knee.add(ankle);
  fc(.105,.11,.1,boot,0,.005,-.005,ankle,9);fb3(.19,.085,.22,boot,0,-.035,.06,ankle);
  ball(.1,boot,0,-.045,.165,ankle).scale.set(.98,.55,1.05);fb3(.07,.015,.17,boot2,0,.012,.1,ankle).rotation.x=-.42;
  fb3(.215,.035,.4,sole,0,-.082,.075,ankle);fb3(.2,.025,.11,sole,0,-.06,-.07,ankle);return{hip,knee,ankle}});
 /* حافظة المسدس على الفخذ */
 if(foe){fb3(.1,.24,.16,0x222220,.19,-.26,.03,legs[1].hip);fc(.155,.155,.05,0x222220,0,-.2,0,legs[1].hip)}
 const up=new THREE.Group();up.position.y=.95;body.add(up);
 fc(.31,.3,.22,C.pants,0,-.01,0,up).scale.z=.75;fc(.33,.33,.1,C.strap,0,.1,0,up).scale.z=.76;fb3(.13,.085,.04,foe?0x6a6a60:0xf0bd2a,0,.1,.26,up);
 fc(.41,.31,.62,C.shirt,0,.45,0,up).scale.z=.68;
 if(foe){
 fb3(.58,.4,.52,C.vest,0,.4,0,up);
 [-.2,0,.2].forEach(x=>{fb3(.17,.2,.11,C.pouch,x,.31,.3,up);fb3(.175,.06,.125,C.strap,x,.42,.305,up)});
 [-.2,.2].forEach(x=>{fb3(.11,.3,.07,C.vest,x,.68,.25,up).rotation.x=-.22;fb3(.11,.07,.4,C.vest,x,.79,0,up)});
 fb3(.28,.11,.05,C.pouch,0,.55,.285,up);if(!foe)fb3(.09,.2,.09,0x232422,.27,.62,.24,up);
 fb3(.46,.5,.22,C.pouch,0,.45,-.36,up);fb3(.36,.2,.08,C.strap,0,.34,-.49,up);[-.31,.31].forEach(x=>fb3(.13,.24,.2,C.pouch,x,.28,-.3,up));
 }else{
 /* جاكيت جلد مفتوح على تيشيرت أبيض، ياقة وسحّاب وجيوب وسلسال دهب */
 fb3(.2,.56,.1,0xe9e6df,0,.47,.225,up).rotation.x=.11;
 [-1,1].forEach(s=>{fb3(.025,.56,.03,0xb9bec4,s*.112,.47,.275,up).rotation.x=.11;
  fb3(.1,.27,.035,0x343138,s*.17,.62,.285,up).rotation.set(-.05,0,-s*.42);fb3(.15,.07,.2,0x343138,s*.16,.79,.07,up).rotation.z=-s*.25;
  fb3(.14,.022,.03,0xb9bec4,s*.2,.3,.225,up).rotation.z=s*.35;fb3(.2,.06,.4,0x343138,s*.27,.75,-.02,up).rotation.z=-s*.28});
 for(let i=-4;i<=4;i++)ball(.022,0xf0bd2a,i*.021,.54+Math.abs(i)*.04,.31+Math.abs(i)*.002,up,0);ball(.075,0xf0bd2a,0,.47,.31,up,0).scale.z=.45;
 fc(.335,.33,.07,0x171518,0,.17,0,up).scale.z=.76}
 /* الرأس: كبير ومضلّع */
 fc(.11,.12,.14,foe?C.skin:0x1e1f22,0,.8,0,up);
 const face=(y,z)=>{[-.095,.095].forEach(x=>{const s=Math.sign(x);fb3(.085,.05,.02,0xf3eee6,x,y,z,up);fb3(.042,.048,.02,0x2a170c,x-s*.008,y,z+.008,up);fb3(.13,.032,.035,0x1d130d,x,y+.055,z+.008,up).rotation.z=s*.24})};
 if(foe){ball(.285,0x201e1d,0,1.07,-.01,up);fb3(.36,.13,.07,C.skin,0,1.09,.245,up);face(1.083,.283);
  fc(.03,.045,.09,0x2a2725,0,1.0,.27,up,5);fc(.22,.36,.2,0x2b2826,0,.8,.02,up,7);fc(.001,.17,.24,0x2b2826,0,.69,.24,up,4).rotation.set(Math.PI,0,0);
  fc(.275,.296,.1,0xa93a32,0,1.21,-.01,up,10);ball(.065,0x932f29,.2,1.19,-.22,up,0);[[.24,-.1],[.17,-.35]].forEach((a,i)=>fb3(.075,.27,.025,i?0x932f29:0xa93a32,a[0],1.04,-.28,up).rotation.z=a[1]+.25)}
 else{/* لثام: قماش أسود ملفوف على الراس والوجه، وفتحة للعيون بس */
  const MK=0x1e1f22,MK2=0x2c2e33;
  ball(.265,MK,0,1.05,0,up);fb3(.3,.16,.22,MK,0,.94,.1,up);fc(.025,.05,.1,MK,0,1.0,.27,up,5);
  fb3(.29,.095,.07,C.skin,0,1.07,.245,up);face(1.07,.283);
  /* طيات القماش: لفة فوق العيون، لفة عالتم، وعقدة لورا بطرفين نازلين */
  fc(.272,.272,.055,MK2,0,1.135,0,up,10);const low=fc(.262,.262,.06,MK2,0,.975,.02,up,10);low.rotation.x=.12;
  fb3(.3,.04,.05,MK2,0,.9,.205,up).rotation.x=-.2;
  ball(.075,MK2,0,1.08,-.27,up,0);[-1,1].forEach(s=>fb3(.085,.28,.025,MK2,s*.05,.93,-.285,up).rotation.z=s*.18)}
 /* الذراعان: ثلاث وضعيات حسب السلاح */
 const arms=new THREE.Group();arms.position.set(0,.68,.1);up.add(arms);const ag=new THREE.Group();ag.position.set(0,-.68,-.1);arms.add(ag);
 /* مقاتلنا يحمل السلاح بيده اليمنى: نعكس الذراعين والسلاح والأدوات */
 const hand=foe?1:-1;ag.scale.x=hand;
 const grp=par=>{const q=new THREE.Group();(par||ag).add(q);return q},hold=[grp(),grp(),grp()];
 const arm1=(s,e,h,par)=>{const m=e.clone().lerp(h,.28);ball(.16,C.shirt,s.x,s.y,s.z,par);limb(s,e,.14,.115,C.shirt,par);ball(.12,C.shirt,e.x,e.y,e.z,par);limb(e,m,.125,.115,C.shirt,par);limb(m,h,.095,foe?.07:.085,fore,par);limb(m.clone().lerp(h,.72),h,foe?.09:.075,foe?.09:.075,C.glove,par);ball(.1,C.glove,h.x,h.y,h.z,par)};
 arm1(V(.4,.68,0),V(.46,.36,.06),V(.15,.43,.36),hold[0]);arm1(V(-.4,.68,0),V(-.34,.36,.36),V(.05,.46,.82),hold[0]);
 arm1(V(.4,.68,0),V(.34,.52,.36),V(.2,.55,.71),hold[1]);arm1(V(-.4,.68,0),V(-.54,.34,0),V(-.54,.03,.08),hold[1]);
 arm1(V(.4,.68,0),V(.56,.38,.24),V(.43,.6,.45),hold[2]);arm1(V(-.4,.68,0),V(-.2,.4,.48),V(.37,.62,.7),hold[2]);
 const gun=grp(),guns=[0,1,2].map(i=>{const q=weapon(i,foe);gun.add(q);return q});
 const flash=new THREE.Mesh(geo('fl',()=>new THREE.SphereGeometry(.16,6,6)),new THREE.MeshBasicMaterial({color:0xffd35a}));flash.scale.z=2;flash.visible=false;ag.add(flash);
 g.userData={body,arms,up,ag,gun,guns,hold,w:-1,legs,flash,hand,ph:0,cr:0,ft:0,run:0,f:1,lat:0,last:null,step:false};arm(g,wtype===undefined?1:wtype);return g}
/* تبديل السلاح ووضعية الذراعين */
function arm(g,i){const u=g.userData;if(u.w===i)return;u.w=i;u.guns.forEach((q,k)=>q.visible=k===i);const h=[1,0,2][i];u.hold.forEach((q,k)=>q.visible=k===h);const f=[[.2,.66,1.17],[.11,.54,1.66],[.43,.8,1.5]][i];u.flash.position.set(f[0],f[1],f[2]);if(u.sol){u.flash.position.z-=.3;u.flash.position.y+=.05}if(u.gfo&&u.gfo[i])u.flash.position.add(u.gfo[i])}
/* حركة الركض: مرحلة ارتكاز (القدم على الأرض) ثم مرحلة أرجحة (القدم ترتفع للخلف وتتقدم) */
const mix=(a,b,t)=>a+(b-a)*t,TAU=Math.PI*2;
function gait(ph,r){const p=((ph%TAU)+TAU)%TAU,cut=Math.PI*.75,stance=p<cut;
 const flex=(.22+.58*r)*Math.cos(p)+.18*r;
 const knee=.12+.18*r+(stance?.35*r*Math.sin(p/cut*Math.PI):(.7+1.25*r)*Math.pow(Math.max(0,Math.sin((p-cut)/(TAU-cut)*Math.PI)),1.3));
 const hip=-flex,ankle=stance?-(hip+knee)*.85+Math.pow(p/cut,3)*.45*r:-(hip+knee)*.3+.15;
 return{hip,knee,ankle,stance,low:.95-.48*Math.cos(hip)-.47*Math.cos(hip+knee)}}
function anim(g,dt,crouch){const u=g.userData,p=g.position,l=u.last||(u.last={x:p.x,z:p.z});
 /* السرعة تُحسب من الحركة الفعلية، فلا يركض المقاتل في مكانه أمام الجدار */
 const dx=p.x-l.x,dz=p.z-l.z;l.x=p.x;l.z=p.z;let dist=Math.hypot(dx,dz);if(dist>1||(g===P&&typeof gliderOn==='function'&&(gliderOn()||boatOn())))dist=0; /* بالطيارة الشراعية أو بالزورق: مش عم يركض */
 const speed=dt>0?dist/dt:0,moving=speed>.4,k=Math.min(1,dt*10);
 u.run+=((moving?Math.min(1,speed/6.5):0)-u.run)*k;u.cr+=(((crouch||u.st===1)&&!moving&&u.st!==2?1:0)-u.cr)*Math.min(1,dt*12);
 /* وضعيات: st=1 جلوس، st=2 انبطاح، والقفز من ارتفاع الجسم */
 u.cw=(u.cw||0)+((u.st===1&&moving?1:0)-(u.cw||0))*Math.min(1,dt*10);u.pr=(u.pr||0)+((u.st===2||u.swim?1:0)-(u.pr||0))*Math.min(1,dt*7);u.air=(u.air||0)+((p.y>.05&&g===P&&!(typeof gliderOn==='function'&&(gliderOn()||boatOn()))?1:0)-(u.air||0))*Math.min(1,dt*14);u.hang=g===P&&typeof gliderOn==='function'&&gliderOn();
 /* f = مقدار الحركة للأمام، lat = مقدارها للجانب، بالنسبة لاتجاه الجسم */
 let f=1,lat=0;if(moving){const rel=Math.atan2(dx,dz)-g.rotation.y;f=Math.cos(rel);lat=Math.sin(rel);u.mrel=Math.atan2(lat,f)}
 u.spd=(u.spd||0)+(speed-(u.spd||0))*k; /* السرعة الحقيقية واتجاه المشي بالنسبة للجسم: للإجرين */
 u.f+=(f-u.f)*k;u.lat+=(lat-u.lat)*k;f=u.f;lat=u.lat;const side=Math.min(1,Math.abs(lat)),dir=f<-.3?-1:1,sag=Math.max(.12,Math.abs(f));
 const before=Math.floor(u.ph/Math.PI);if(moving)u.ph+=dir*dist*TAU/(1.7+2.1*u.run*(1-.55*side));u.step=moving&&Math.floor(u.ph/Math.PI)!==before;
 const r=u.run,w=Math.min(1,r*4),c=u.cr;let low=9,air=0;
 u.legs.forEach((leg,i)=>{const ph=u.ph+i*Math.PI,q=gait(ph,r),out=i?1:-1,
  cw=u.cw,pr=u.pr,ar=u.air,
  hip=mix(mix(q.hip*w*sag,i?-.1:-1.45,c)-.6*cw-.75*ar,q.hip*.3*w,pr),knee=mix(mix(q.knee*w*(1-.45*side),i?1.75:1.5,c)+1.0*cw+1.3*ar,q.knee*.35*w+.1,pr),ankle=mix(mix(q.ankle*w*sag,i?.2:-.05,c)-.4*cw-.5*ar,.5,pr),
  /* خطوة جانبية: تتباعد القدمان وتتقاربان دون أن تتقاطعا */
  spread=out*side*w*(1-c)*(.15-.16*Math.cos(ph)*Math.sign(lat)*out)+out*.09*(1-w)*(1-c); /* وقفة عريضة عند الثبات */
  leg.hip.rotation.x=hip;leg.hip.rotation.z=spread;leg.knee.rotation.x=knee;leg.ankle.rotation.x=ankle;leg.ankle.rotation.z=-spread;
  /* أخفض نقطة في الحذاء تحدد ارتفاع الجسم فوق الأرض */
  const t=hip+knee+ankle;low=Math.min(low,.95-Math.cos(spread)*(.48*Math.cos(hip)+.37*Math.cos(hip+knee))-.1*Math.cos(t)-Math.max(.27*Math.sin(t),-.11*Math.sin(t)))});
 air=Math.max(0,Math.sin(2*(u.ph-Math.PI*.75)))*.09*r*r*(1-side);
 u.body.position.y=mix(mix(u.sol?0:-low+air,-.45,c), /* حركات Mixamo فيها نزلة الحوض: النطّة القديمة بتعمل متل الأرنب */u.swim?-.05:u.sol?PRN.y:.3,u.pr);u.body.rotation.x=u.pr*Math.PI/2;u.body.position.z=-1.0*u.pr;
 u.up.rotation.x=mix(c*.28+r*.22*f+.3*u.cw,-.2,u.pr);u.up.rotation.y=Math.sin(u.ph)*.08*r*(1-side);u.up.rotation.z=-lat*r*.08;
 /* وضعية الخيّال عالحصان: الفخاد مفتوحة عجنبين الحصان والساقين نازلين */
 if(u.ride){u.legs.forEach((leg,i)=>{const out=i?1:-1;leg.hip.rotation.x=-1.05;leg.hip.rotation.z=out*.62;leg.knee.rotation.x=1.25;leg.ankle.rotation.x=-.2;leg.ankle.rotation.z=-out*.35});u.body.position.y=0;u.body.rotation.x=0;u.up.rotation.x=.12}
 /* رفع البندقية عند الاقتراب من حاجز حتى لا تخترقه */
 const sx=Math.sin(g.rotation.y),sz=Math.cos(g.rotation.y),tight=!(p.y>1)&&[.75,1.05,1.4,1.65].some(m=>cov.some(o=>!o.low&&inside(o,p.x+sx*m,p.z+sz*m,.05)));
 u.arms.rotation.x+=((u.st===2?(u.sol?PRN.arm:-1.05):tight?-1.35:0)-u.arms.rotation.x)*Math.min(1,dt*14);
 /* البندقية مائلة أمام الصدر أثناء الراحة، وموجهة للأمام أثناء إطلاق النار */
 u.hot=u.ft>0?1:Math.max(0,(u.hot||0)-dt);const ease=u.w===1&&!u.hot&&!tight&&u.gun.visible,q=Math.min(1,dt*(ease?6:30));
 u.arms.rotation.y+=((ease?-.6*u.hand:0)-u.arms.rotation.y)*q; /* الفوهة لجوّا (قدام الصدر) مش لبرّا، لتوصلها الإيد القدامية */{const pz=u.st===2&&u.sol?PRN.az:ease?.3:.1;u.arms.position.z+=(pz-u.arms.position.z)*q}
 u.ft-=dt;u.flash.visible=u.ft>0}
const P=man(false,0);P.position.set(0,0,22);scene.add(P);

