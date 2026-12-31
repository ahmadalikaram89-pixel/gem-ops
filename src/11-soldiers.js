/* ===== جنود واقعيين (Soldier.glb من أمثلة three.js) للمقاتل وللأعداء، مع حركات Mixamo من anims.json ===== */
let SRC=null;const CLIPS={},DEATHS=[],FOEMAT=new Map();
/* ===== مقاتل خاص لكل مرحلة (شخصيات Mixamo من المستخدم)، بينفتح مع مرحلته ===== */
const CHARS=[null,'c06','c35','ely','uriel','aj','pmm','surv','c19','c14','robot','guard','granny']; /* 11 حارس القلعة، 12 الجدّة الرياضية (Mixamo) · null = الجندي الأصلي (نفس شكل الأعداء بس بلا لون أحمر) */let CCL=null;
/* المراحل 11-13: جسم مقاتل من عنا وراس حيوان مصمّم بالكود (بلا ملفات من برّا) */
const BEAST={11:{k:'bear',c:2,fur:0x4b3020,muz:0xa77f58},12:{k:'wolf',c:6,r:.9,up:.1,fur:0x6f7178,muz:0xd8d2c6},13:{k:'lion',c:1,fur:0xc99440,muz:0xedd3a0,mane:0x7b4517}};
const CHPOOL=[0,1,2,3,4,5,6,7,8,9,11,12] /* بالدور؛ 10 = الروبوت للمرحلة 100 بس */,chOf=m=>beastOf(m)?beastOf(m).c:m>=100?10:CHPOOL[(m-1)%CHPOOL.length],MENUCH=9 /* شاشة البداية: الفأر البرتقالي (اختيار المالك، نفس صورة الكرت) */,wantChar=()=>state==='menu'?menuCh():chOf(mission),beastKey=()=>state==='menu'?'':beastOf(mission)?beastOf(mission).k+(GV.eq.g2?'G':''):'';
/* مقاتل الشاشة الرئيسية = مقاتل المرحلة يلي واصل إلها (بمراحل الحيوانات: الفأر) */
const menuCh=()=>{const m=Math.max(1,Math.min(CUR||1,99));return BEAST[m]?MENUCH:chOf(m)};
/* مخزن الشخصيات: منحمّل شخصية المرحلة الجاية من بكّير (وقت شاشة الفوز والبحث)، ومنعيد المحاولة إذا فشل التحميل */
const CHC={},CHL={};const curCh=()=>CHC[wantChar()]||null;
function loadChar(i,tries){if(!CHARS[i]||CHC[i]||CHL[i])return;CHL[i]=1;tries=tries||0;
 const fail=e=>{console.warn('char',CHARS[i],e);if(tries<4)setTimeout(()=>{CHL[i]=0;loadChar(i,tries+1)},1500*(tries+1));else CHL[i]=2};
 fetch('chars/'+CHARS[i]+'.glb').then(r=>{if(!r.ok)throw r.status;return r.arrayBuffer()}).then(buf=>new THREE.GLTFLoader().parse(buf,'',gl=>{const m=gl.scene;
  m.traverse(o=>{if(o.isMesh){const ms=Array.isArray(o.material)?o.material:[o.material];ms.forEach(t=>{if(t.map){t.map.encoding=THREE.LinearEncoding;t.map.needsUpdate=true}t.metalness=0;t.roughness=.85})}});
  m.updateMatrixWorld(true);const bb=new THREE.Box3().setFromObject(m);CHC[i]={scene:m,scale:2.2/(bb.max.y-bb.min.y),i};CHL[i]=0;
  /* منخلّي بالذاكرة بس الحالية والجاية */
  const keep=[wantChar(),chOf(mission+1)];for(const k in CHC)if(!keep.includes(+k)&&+k!==i)delete CHC[k]},fail)).catch(fail)}
/* نقل حركات الجندي لشخصية تانية.
   عظام الشخصيات معمولة بمحاور غير محاور الجندي (مثلاً الفخذ عند الجندي مدوّر 180° حول X وعندهم حول Z)،
   فإذا نسخنا الدوران كما هو بتلتف العظمة حول حالها: الفخذ بيبرم والخصر بينعصر.
   الحل: منحسب شو عمل الدوران بالنسبة للعالم عند الجندي، ومنطبّق نفس الشي على الشخصية بمحاورها هي:
   At = Wt(أب)⁻¹ · F · Ws(أب) · As · Ls⁻¹ · Ws(أب)⁻¹ · F⁻¹ · Wt(عظمة)
   W = الدوران بالعالم بوضعية الراحة، L = الدوران المحلي بالراحة، F = فرق الاتجاه بين الجسمين حول Y */
function restW(root){root.updateMatrixWorld(true);const inv=new THREE.Matrix4().copy(root.matrixWorld).invert(),R={},v=new THREE.Vector3(),sc=new THREE.Vector3();
 root.traverse(o=>{if(o===root||!o.name)return;const M=new THREE.Matrix4().multiplyMatrices(inv,o.matrixWorld),PM=o.parent===root?new THREE.Matrix4():new THREE.Matrix4().multiplyMatrices(inv,o.parent.matrixWorld);
  const w=new THREE.Quaternion(),pw=new THREE.Quaternion();M.decompose(v,w,sc);PM.decompose(v,pw,sc);R[o.name]={w,pw,l:o.quaternion.clone(),M,PM}});return R}
function charFor(ch,m){if(ch.cl)return ch.cl;
 const S=restW(SRC.scene),T=restW(m),pos=(R,n)=>R[n]?new THREE.Vector3().setFromMatrixPosition(R[n].M):null,HIP='mixamorigHips';
 const a=pos(S,'mixamorigRightUpLeg').sub(pos(S,'mixamorigLeftUpLeg')),b=pos(T,'mixamorigRightUpLeg').sub(pos(T,'mixamorigLeftUpLeg'));
 const F=new THREE.Quaternion().setFromAxisAngle(V(0,1,0),Math.atan2(a.z,a.x)-Math.atan2(b.z,b.x)),Fi=F.clone().invert();
 const k=pos(T,HIP).y/pos(S,HIP).y,TPi=T[HIP]?new THREE.Matrix4().copy(T[HIP].PM).invert():null;
 const pre={},post={},ax={};
 for(const n in T){const s=S[n],t=T[n];if(!s)continue;
  /* الورك (أصل الهيكل) ما بياخد F: لازم الشخصية تدير وجهها متل الجندي بالضبط، والعظام تحته بتلحقه */
  pre[n]=n===HIP?t.pw.clone().invert().multiply(s.pw):t.pw.clone().invert().multiply(F).multiply(s.pw);
  post[n]=s.l.clone().invert().multiply(s.pw.clone().invert()).multiply(Fi).multiply(t.w);
  ax[n]=post[n].clone().invert()}
 const q=new THREE.Quaternion(),p=new THREE.Vector3();
 const tr=t=>{const pb=THREE.PropertyBinding.parseTrackName(t.name),n=pb.nodeName;if(!pre[n])return null;
  if(pb.propertyName==='quaternion'){const v=t.values.slice();for(let i=0;i<v.length;i+=4){q.fromArray(v,i).premultiply(pre[n]).multiply(post[n]);q.toArray(v,i)}return new THREE.QuaternionKeyframeTrack(t.name,t.times,v)}
  /* موضع الورك بس: من محاور الجندي للعالم، منكبّره على طول الشخصية، ومنرجّعه لمحاور الشخصية */
  if(pb.propertyName==='position'&&n===HIP&&TPi){const v=t.values.slice();for(let i=0;i<v.length;i+=3){p.fromArray(v,i).applyMatrix4(S[HIP].PM).multiplyScalar(k).applyMatrix4(TPi);p.toArray(v,i)}return new THREE.VectorKeyframeTrack(t.name,t.times,v)}
  return null};
 const f=c=>new THREE.AnimationClip(c.name,c.duration,c.tracks.map(tr).filter(Boolean));
 const ex={};for(const k in CLIPS)ex[k]=f(CLIPS[k]);return ch.cl={base:SRC.anims.map(f),extra:ex,ax,f}}
function unreal(g){const u=g.userData;if(!u.sol)return;if(u.sol.m.parent)u.sol.m.parent.remove(u.sol.m);u.sol.mx.stopAllAction();u.sol=null}
/* رقم نسخة الحركات: لازم يزيد مع كل تعديل على anims.json، لأن الجوال بيخزّنه يوم كامل */
const ANIMS_V=4;
/* إذا فشل تحميل الموديل (شبكة ضعيفة) منرجع نجرّب، وإلا بيضل المقاتل بالشكل البسيط القديم */
function loadSoldier(tries){tries=tries||0;const retry=e=>{console.warn('soldier',e);if(tries<5)setTimeout(()=>loadSoldier(tries+1),2500*(tries+1))};fetch('soldier.glb').then(r=>{if(!r.ok)throw new Error('model '+r.status);return r.arrayBuffer()}).then(buf=>{
 new THREE.GLTFLoader().parse(buf,'',gl=>{const m=gl.scene;
  m.traverse(o=>{if(o.isMesh){const ms=Array.isArray(o.material)?o.material:[o.material];ms.forEach(t=>{if(t.map){t.map.encoding=THREE.LinearEncoding;t.map.needsUpdate=true}t.metalness=0;t.roughness=.85;t.needsUpdate=true})}});
  m.updateMatrixWorld(true);const bb=new THREE.Box3().setFromObject(m);
  const go=()=>{SRC={scene:m,anims:gl.animations,scale:2.2/(bb.max.y-bb.min.y)}};
  fetch('anims.json?v='+ANIMS_V).then(r=>r.ok?r.json():{}).then(js=>{for(const k in js){CLIPS[k]=THREE.AnimationClip.parse(js[k]);CLIPS[k].uuid=THREE.MathUtils.generateUUID(); /* بعض الحركات منسوخة بنفس الـuuid (الركض من المشي، Dying من Death)، والمكسر بيعتبرهن نفس الحركة: الإجرين كانوا يوقفوا بالمشي البطيء */if(js[k].root)CLIPS[k].root=js[k].root;if(/^(Death|Dying)/.test(k))DEATHS.push(k)}}).catch(e=>console.warn('anims',e)).finally(go)},retry)}).catch(retry)}
/* لون مختلف للأعداء لحتى ينعرفوا */
function foeMat(t,col){col=curTh==='moon'?({[TINT.rush]:0x3f8f55,[TINT.snip]:0x9be07a}[col]||0x7cd86a):col||0xb07468;if(Array.isArray(t))return t.map(x=>foeMat(x,col));let m=FOEMAT.get(t);if(!m)FOEMAT.set(t,m={});if(!m[col]){const c=t.clone();c.color.setHex(col);m[col]=c}return m[col]}
/* صندوق السلاح بإحداثياته هو، لنعرف وين مسكة الإيدين */
function localBox(q){q.updateMatrixWorld(true);const inv=new THREE.Matrix4().copy(q.matrixWorld).invert(),bb=new THREE.Box3(),tmp=new THREE.Box3(),M=new THREE.Matrix4();
 q.traverse(o=>{if(o.isMesh){if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();tmp.copy(o.geometry.boundingBox).applyMatrix4(M.multiplyMatrices(inv,o.matrixWorld));bb.union(tmp)}});return bb}
/* مسكة الإيدين عالسلاح: من صندوقه (الخلفية عالمقبض، والقدامية تحت السبطانة) */
function gripOf(u,q,i){const bb=localBox(q),len=bb.max.z-bb.min.z,cx=(bb.min.x+bb.max.x)/2,cy=bb.min.y+(bb.max.y-bb.min.y)*.45,gf=q.userData.gf||(i===0?[.3,.36]:[.22,.62]);
 const hh=bb.max.y-bb.min.y; /* البنادق: الكف بتلف القبضة ورا الزناد وتحته شوي، والإصبع بس عالزناد */
 return[i===0?new THREE.Vector3(cx,cy,bb.min.z+len*gf[0]):new THREE.Vector3(cx,cy-hh*.12,bb.min.z+len*(gf[0]-.06)),i===0?new THREE.Vector3(cx+.06*u.hand*-1,cy-.03,bb.min.z+len*gf[1]):new THREE.Vector3(cx,cy-.02,bb.min.z+len*gf[1])]}
/* الإكسسوارات بتنحط بجسم المقاتل (body)، وبتلحق عظمة الراس والضهر كل فريم، وحجمها من قياس راسه وكتافه */
const _wa=new THREE.Vector3(),_wb=new THREE.Vector3();
const wearKey=()=>JSON.stringify(WR.eq);
function wearMat(c){return new THREE.MeshPhongMaterial({color:c,flatShading:true,shininess:20,specular:0x222222})}
function buildWear(u,S){const g=new THREE.Group(),head=new THREE.Group(),torso=new THREE.Group();g.add(head,torso);u.body.add(g);
 const B=n=>S.m.getObjectByName('mixamorig'+n),hd=B('Head'),top=B('HeadTop_End'),la=B('LeftArm'),ra=B('RightArm'),sp=B('Spine2')||B('Spine1');
 S.m.updateMatrixWorld(true);const hh=hd&&top?hd.getWorldPosition(_wa).distanceTo(top.getWorldPosition(_wb)):.26,sw=la&&ra?la.getWorldPosition(_wa).distanceTo(ra.getWorldPosition(_wb)):.42;
 const M=(geo,c,x,y,z,par)=>{const o=new THREE.Mesh(geo,wearMat(c));o.position.set(x,y,z);o.castShadow=true;(par||head).add(o);return o},r=hh*.62;
 for(const w of wearOn()){
  if(w.id==='h1'){const o=M(new THREE.SphereGeometry(r,12,8,0,Math.PI*2,0,Math.PI*.55),0x4f5b32,0,hh*.08,0);o.scale.set(1.05,.9,1.12);M(new THREE.TorusGeometry(r*1.02,r*.07,4,16),0x3c4526,0,hh*.08,0).rotation.x=Math.PI/2}
  if(w.id==='h2'){M(new THREE.SphereGeometry(r*.95,12,8,0,Math.PI*2,0,Math.PI*.5),0x9c2f2a,0,hh*.12,0).scale.set(1,.75,1.05);M(new THREE.BoxGeometry(r*1.3,r*.08,r*.9),0x9c2f2a,0,hh*.13,r*.95)}
  if(w.id==='h3'){const o=M(new THREE.SphereGeometry(r*.95,12,8),0x6b1d2b,r*.1,hh*.32,0);o.scale.set(1.08,.3,1.05);o.rotation.z=-.25}
  if(w.id==='e1'){const z=r*.86,y=-hh*.08;[-1,1].forEach(k=>M(new THREE.BoxGeometry(r*.5,r*.26,r*.06),0x111111,k*r*.33,y,z));M(new THREE.BoxGeometry(r*1.4,r*.05,r*.05),0x222222,0,y+r*.08,z)}
  if(w.id==='b1'){M(new THREE.BoxGeometry(sw*.55,sw*.7,sw*.28),0x5a5a3a,0,-sw*.12,-sw*.36,torso);M(new THREE.BoxGeometry(sw*.57,sw*.18,sw*.3),0x46462c,0,sw*.2,-sw*.36,torso)}
  if(w.id==='v1'){const o=M(new THREE.CylinderGeometry(sw*.38,sw*.36,sw*.72,8,1,true),0x3d4630,0,-sw*.18,0,torso);o.scale.z=.72;o.material.side=THREE.DoubleSide}}
 /* لون اللبس: بيضرب بألوان المقاتل (أخف من اللون الصافي لحتى ما يضيع الموديل) */
 const ot=WARD.find(w=>w.id===WR.eq.outfit)||WARD[0],tc=new THREE.Color(ot.tint||0xffffff);
 S.m.traverse(o=>{if(!o.isMesh||o.material===GHOSTM||o.userData.ghost||o.userData.bst)return;(Array.isArray(o.material)?o.material:[o.material]).forEach(mt=>{if(!mt.color)return;
  if(!mt.userData.c0)mt.userData.c0=mt.color.clone();mt.color.copy(mt.userData.c0).lerp(mt.userData.c0.clone().multiply(tc),.8);if(mt.emissive)mt.emissive.setHex(ot.glow||0)})});
 if(S.beast)head.scale.setScalar(1.3); /* فوق راس الحيوان (أكبر من راس الإنسان) */
 return {g,head,torso,sol:S,key:wearKey(),hh,hd,top,sp}}
function wearUpdate(u){const S=u.sol;if(!S)return;let W=u.wear;
 if(!W||W.sol!==S||W.key!==wearKey()){if(W&&W.g.parent)W.g.parent.remove(W.g);W=u.wear=buildWear(u,S)}
 W.g.visible=!u.dying;if(!W.hd)return;
 W.hd.getWorldPosition(_wa);if(W.top)W.top.getWorldPosition(_wb);else _wb.copy(_wa).y+=W.hh;_wa.add(_wb).multiplyScalar(.5);u.body.worldToLocal(_wa);W.head.position.copy(_wa);
 if(W.sp){W.sp.getWorldPosition(_wa);u.body.worldToLocal(_wa);W.torso.position.copy(_wa)}}
/* راس حيوان low-poly بيغطّي راس المقاتل، ملزوق بعظمة الراس فبيلحق الحركة، وكفوف عالإيدين */
function buildBeast(u,m,cf){const B=n=>m.getObjectByName('mixamorig'+n),hd=B('Head'),top=B('HeadTop_End');if(!hd)return null;m.updateMatrixWorld(true);
 const a=hd.getWorldPosition(new THREE.Vector3()),b=top?top.getWorldPosition(new THREE.Vector3()):a.clone().add(V(0,.3,0)),hh=a.distanceTo(b),r=hh*(cf.r||.8);
 const G=new THREE.Group(),fur=wearMat(cf.fur),muz=wearMat(cf.muz),blk=wearMat(0x151515),
  M=(geo,mt,x,y,z,sx,sy,sz)=>{const o=new THREE.Mesh(geo,mt);o.position.set(x,y,z);if(sx)o.scale.set(sx,sy,sz);o.castShadow=true;o.userData.bst=1;G.add(o);return o},S=(k,w,h)=>new THREE.SphereGeometry(k,w||10,h||8);
 M(S(r,12,10),fur,0,0,0,1,.95,1);
 [-1,1].forEach(k=>M(S(r*.1,6,5),blk,k*r*.36,r*.16,r*.86)); /* العيون */
 if(cf.k==='bear'){[-1,1].forEach(k=>{M(S(r*.3,8,6),fur,k*r*.66,r*.72,-r*.05,1,1,.6);M(S(r*.17,8,6),muz,k*r*.66,r*.72,r*.06,1,1,.4)});
  M(S(r*.46),muz,0,-r*.28,r*.78,1,.78,1);M(S(r*.15,8,6),blk,0,-r*.14,r*1.2,1.2,.85,1)}
 if(cf.k==='wolf'){[-1,1].forEach(k=>{const e=M(new THREE.ConeGeometry(r*.28,r*.75,4),fur,k*r*.48,r*.92,-r*.08);e.rotation.z=-k*.28;const i=M(new THREE.ConeGeometry(r*.15,r*.45,4),muz,k*r*.47,r*.86,r*.02);i.rotation.z=-k*.28});
  const sn=M(new THREE.CylinderGeometry(r*.2,r*.4,r*.95,8),fur,0,-r*.22,r*.98);sn.rotation.x=Math.PI/2;const jw=M(new THREE.CylinderGeometry(r*.16,r*.34,r*.8,8),muz,0,-r*.42,r*.9);jw.rotation.x=Math.PI/2;
  M(S(r*.13,8,6),blk,0,-r*.13,r*1.46,1.2,.9,1);[-1,1].forEach(k=>M(new THREE.ConeGeometry(r*.3,r*.6,5),muz,k*r*.78,-r*.35,r*.1).rotation.z=k*2.1)}
 if(cf.k==='lion'){const mn=wearMat(cf.mane);M(S(r*1.5,12,10),mn,0,-r*.05,-r*.32,1,1,.62);
  for(let i=0;i<12;i++){const t=i/12*Math.PI*2,c=M(new THREE.ConeGeometry(r*.3,r*.7,5),mn,Math.cos(t)*r*1.45,Math.sin(t)*r*1.4-r*.05,-r*.3);c.rotation.z=t-Math.PI/2}
  [-1,1].forEach(k=>{M(S(r*.2,8,6),fur,k*r*.64,r*.74,0,1,1,.6);M(S(r*.27),muz,k*r*.19,-r*.34,r*.8,1,.85,1)});M(S(r*.17,8,6),wearMat(0x5a2e22),0,-r*.12,r*1.08,1.3,.8,1);M(S(r*.16),muz,0,-r*.6,r*.66)}
 /* لزق الراس بعظمة الراس: الموضع بنص الراس، والاتجاه متل وجه المقاتل وقت وضعية الراحة */
 const c=a.clone().add(b).multiplyScalar(.5);c.y+=hh*(cf.up||-.04);hd.add(G);G.position.copy(hd.worldToLocal(c));
 const ws=new THREE.Vector3();hd.getWorldScale(ws);G.scale.setScalar(1/ws.x);G.userData.hd=hd;G.visible=false; /* الاتجاه بيتحدد بأول فريم متحرّك (beastFace) */
 /* كفوف: كرة بلون الفرو على كل إيد */
 for(const s of ['Left','Right']){const h=B(s+'Hand'),md=B(s+'HandMiddle1');if(!h||!md)continue;const hp=h.getWorldPosition(new THREE.Vector3()),mp=md.getWorldPosition(new THREE.Vector3()),L=hp.distanceTo(mp);
  const pw=new THREE.Mesh(S(L*.95,8,6),fur);pw.userData.bst=1;pw.castShadow=true;h.add(pw);pw.position.copy(h.worldToLocal(hp.lerp(mp,.75)));h.getWorldScale(ws);pw.scale.setScalar(.8/ws.x)}
 return G}
/* بعد أول تحديث للحركة: وجه الحيوان لقدّام متل جسم المقاتل (وضعية الراحة بالملف ممكن تكون مقلوبة) */
function beastFace(u,G){const hd=G.userData.hd,qb=new THREE.Quaternion(),qd=new THREE.Quaternion();u.body.updateMatrixWorld(true);hd.getWorldQuaternion(qb);u.body.getWorldQuaternion(qd);
 G.quaternion.copy(qb.invert().multiply(qd));G.userData.ok=1;G.visible=true}
/* مكان السلاح على جسم المقاتل نفسه: كعب البندقية عالكتف، والقاذف فوق الكتف. منحسبه مرة لكل سلاح ومقاتل (وضعية واقفة)، والإيدين بيلحقوه بالـ IK */
/* وقفة التصويب (من حركة Mixamo): الإيد اليمين عالزناد حد الكتف، الشمال لقدّام، والراس عالنيشان. بتنحط فوق حركة المشي للجسم الفوقاني بس */
function aimPose(m,clip){if(!clip)return null;const L=[];for(const t of clip.tracks){const pb=THREE.PropertyBinding.parseTrackName(t.name),b=m.getObjectByName(pb.nodeName);if(b&&pb.propertyName==='quaternion'&&/Shoulder|Arm|Hand/.test(pb.nodeName))L.push([b,new THREE.Quaternion().fromArray(t.values,t.values.length-4)])}return L.length?L:null}
const aimOK=(g,u,anyW)=>{const q=u.guns&&u.guns[u.w];return (anyW||u.w>=1)&&q&&q.visible&&u.hand<0&&!u.climb&&!u.ride&&!u.hang&&!u.swim&&!u.st&&!u.dying&&(u.pr||0)<.1&&!(g===P&&typeof held==='object'&&Object.values(held).some(o=>o.visible))};
/* أول مرة: منلف الضهر لحتى خط الإيدين (من الزناد للقدّامية) يطلّع لقدّام بالضبط متل السلاح */
function aimCal(g,S){const A=S.aim,b=S.b,sp=b.sp0||b.sp1;if(!A||A.cal||!sp||!b.lh||!b.rh)return;if(!A.find(([o])=>o===sp)){A.cal=1;return}const sv=A.map(([o])=>o.quaternion.clone());
 for(const [o,q] of A)o.quaternion.copy(q);g.updateMatrixWorld(true);const r=g.worldToLocal(b.rh.getWorldPosition(new THREE.Vector3())),l=g.worldToLocal(b.lh.getWorldPosition(new THREE.Vector3()));
 const ang=Math.atan2(l.x-r.x,l.z-r.z);A.forEach(([o],i)=>o.quaternion.copy(sv[i]));g.updateMatrixWorld(true);
 const e=A.find(([o])=>o===sp);if(e){const pw=sp.parent.getWorldQuaternion(new THREE.Quaternion()),gw=g.getWorldQuaternion(new THREE.Quaternion());
  const ax=new THREE.Vector3(0,1,0).applyQuaternion(gw).applyQuaternion(pw.clone().invert());e[1].premultiply(new THREE.Quaternion().setFromAxisAngle(ax,-ang))}A.cal=1}
function aimBlend(g,S,u,dt){if(!S.aim)return;const w=aimOK(g,u)?1:0;u.aw=(u.aw||0)+(w-(u.aw||0))*Math.min(1,dt*8);if(u.aw<.01)return;if(!S.aim.cal){g.updateMatrixWorld(true);aimCal(g,S)}
 for(const [o,q] of S.aim)o.quaternion.slerp(q,u.aw)}
/* منزيح السلاح نفسه (مش الحامل، لأنو الحامل بيرجع لمكانه كل فريم) بفرق بالعالم */
function gunNudge(u,q,dw){const par=q.parent;par.updateMatrixWorld(true);const a=par.worldToLocal(q.getWorldPosition(_v1).add(dw)).sub(q.position);q.position.add(a);if(u.flash&&u.flash.parent===par)u.flash.position.add(a);q.updateMatrixWorld(true)}
function gunFit(g,S,u){const i=u.w,q=u.guns[i],sb=u.hand<0?S.b.ra:S.b.la;if(!q||i<0||!sb||!q.visible)return;const k=(q.userData.real||'p')+i+S.ch;u.gfk=u.gfk||[];u.gfo=u.gfo||[];if(u.gfk[i]===k)return;
 if(u.climb||u.st||(u.cr||0)>.1||(u.pr||0)>.1||u.dying)return;
 if(u.gfo[i]){q.position.sub(u.gfo[i]);u.flash.position.sub(u.gfo[i]);u.gfo[i]=null}
 u.gfk[i]=k;
 if(i===0){const b=S.b;if(!b.la||!b.ra||!b.rf||!b.rh)return; /* المسدس: قدّام نص الصدر بمستوى الكتاف، والإيدين ممدودين عليه (مسكة بإيدين) */
  const A=u.arms,rx=A.rotation.x,ry=A.rotation.y,gx=u.gun.rotation.x;A.rotation.set(0,0,0);u.gun.rotation.x=0;g.updateMatrixWorld(true);const W=o=>o.getWorldPosition(new THREE.Vector3());
  const l=W(b.la),r=W(b.ra),al=r.distanceTo(W(b.rf))+W(b.rf).distanceTo(W(b.rh)),fw=new THREE.Vector3(0,0,1).transformDirection(q.matrixWorld).setY(0).normalize(); /* لقدّام = اتجاه السبطانة */
  const des=l.add(r).multiplyScalar(.5).addScaledVector(fw,al*.74);des.y-=al*.14;u.ag.worldToLocal(des);
  const st=q.localToWorld(S.grip[0][0].clone());u.ag.worldToLocal(st);
  const d=des.sub(st);q.position.add(d);u.flash.position.add(d);u.gfo[i]=d;A.rotation.set(rx,ry,0);u.gun.rotation.x=gx;g.updateMatrixWorld(true);return}
 const A=u.arms,rx=A.rotation.x,ry=A.rotation.y,gx=u.gun.rotation.x;A.rotation.set(0,0,0);u.gun.rotation.x=0;g.updateMatrixWorld(true);
 const sh=sb.getWorldPosition(new THREE.Vector3());u.ag.worldToLocal(sh);const bb=localBox(q),cx=(bb.min.x+bb.max.x)/2,cy=(bb.min.y+bb.max.y)/2,L=bb.max.z-bb.min.z;
 const st=i===1?new THREE.Vector3(cx,bb.min.y+(bb.max.y-bb.min.y)*.55,bb.min.z+L*.03):new THREE.Vector3(cx,cy,bb.min.z+L*.42);
 q.localToWorld(st);u.ag.worldToLocal(st);const sg=Math.sign(sh.x)||1;
 let des=i===1?new THREE.Vector3(sh.x-sg*.07,sh.y-.07,sh.z-.25) /* الأخمص مسنود عالكتف، مش قدّامه */:new THREE.Vector3(sh.x+sg*.07,sh.y+.16,sh.z-.02);
 if(i===1&&S.aim&&u.hand<0&&S.b.rh){aimCal(g,S);const sv=S.aim.map(([o])=>o.quaternion.clone());for(const [o,q] of S.aim)o.quaternion.copy(q);g.updateMatrixWorld(true); /* المقبض بكف الإيد اليمين متل وقفة التصويب */
  const h=S.b.rh,mid=h.getObjectByName(h.name+'Middle1'),hp=h.getWorldPosition(new THREE.Vector3());if(mid)hp.lerp(mid.getWorldPosition(new THREE.Vector3()),.6);
  u.ag.worldToLocal(hp);const gr=q.localToWorld(S.grip[i][0].clone());u.ag.worldToLocal(gr);des=hp;st.copy(gr);
  S.aim.forEach(([o],k)=>o.quaternion.copy(sv[k]));g.updateMatrixWorld(true)}
 const d=des.sub(st);q.position.add(d);u.flash.position.add(d);u.gfo[i]=d;
 A.rotation.set(rx,ry,0);u.gun.rotation.x=gx;g.updateMatrixWorld(true)}
function realify(g){const u=g.userData;if(u.sol||!SRC)return;const foe=g!==P,ch=!foe?curCh():null,src=ch||SRC;
 const m=THREE.SkeletonUtils.clone(src.scene);m.scale.setScalar(src.scale);m.rotation.y=Math.PI;
 m.traverse(o=>{if(o.isMesh){o.frustumCulled=false;o.castShadow=!foe;if(foe)o.material=foeMat(o.material,u.tint);else o.material=Array.isArray(o.material)?o.material.map(x=>x.clone()):o.material.clone()}});
 const keep=new Set();u.gun.traverse(o=>keep.add(o));keep.add(u.flash);if(!foe&&typeof held==='object')for(const n in held)held[n].traverse(o=>keep.add(o)); /* أدوات البحث والفاس لازم يضلّوا يبيّنوا بإيد المقاتل */
 g.traverse(o=>{if(o.isMesh&&!keep.has(o))o.visible=false});u.body.add(m); /* الجندي جوا جسم الشخصية، فبيلحق الجلوس والانبطاح والقفز */
 if(!u.gunShift){u.gunShift=1;if(u.gunBase){u.gun.position.copy(u.gunBase);u.gunBase.z-=.3;u.gunBase.y+=.05}u.gun.position.z-=.3;u.gun.position.y+=.05;u.flash.position.z-=.3;u.flash.position.y+=.05}
 const cc=ch?charFor(ch,m):null,mx=new THREE.AnimationMixer(m),A={};(cc?cc.base:SRC.anims).forEach(c=>A[c.name]=mx.clipAction(c));
 for(const k in CLIPS){const a=mx.clipAction(cc?cc.extra[k]:CLIPS[k]);if(DEATHS.includes(k)||k==='ClimbTop'||k==='ClimbDown'){a.setLoop(THREE.LoopOnce);a.clampWhenFinished=true}A[k]=a}
 ['Idle','Walk','Run','RWalk','RRun'].forEach(n=>{if(!A[n])return;A[n].play();A[n].time=Math.random()*A[n].getClip().duration;A[n].setEffectiveWeight(n==='Idle'?1:0)});
 const bone=n=>m.getObjectByName('mixamorig'+n),b={ra:bone('RightArm'),rf:bone('RightForeArm'),rh:bone('RightHand'),la:bone('LeftArm'),lf:bone('LeftForeArm'),lh:bone('LeftHand'),sp:bone('Spine2'),sp1:bone('Spine1'),sp0:bone('Spine'),hp:bone('Hips'),nk:bone('Neck'),hd:bone('Head'),lul:bone('LeftUpLeg'),ll:bone('LeftLeg'),lft:bone('LeftFoot'),rul:bone('RightUpLeg'),rl:bone('RightLeg'),rft:bone('RightFoot')};
 const rest=new Map();for(const k of ['lul','ll','lft','rul','rl','rft'])if(b[k])rest.set(b[k],b[k].quaternion.clone());
 const grip=u.guns.map((q,i)=>gripOf(u,q,i));
 u.sol={m,mx,A,b,rest,grip,D:null,dead:false,df:0,ch:ch?ch.i:-1,ax:cc?cc.ax:null,bk:foe?'':beastKey()};
 u.sol.aim=aimPose(m,cc?cc.extra.Aim:CLIPS.Aim);
 if(!foe&&beastOf(mission)){g.updateMatrixWorld(true);u.sol.beast=buildBeast(u,m,beastOf(mission))}
 /* ظل شفاف للاعب بيبين من ورا الحيطان، بدل ما الحيط يختفي */
 if(!foe){const gh=[];m.traverse(o=>{if(o.isSkinnedMesh&&!o.userData.ghost){const c=o.clone();c.material=GHOSTM;c.renderOrder=999;c.frustumCulled=false;c.castShadow=false;c.receiveShadow=false;c.visible=false;c.userData.ghost=1;gh.push([o,c])}});gh.forEach(([o,c])=>o.parent.add(c));u.sol.ghost=gh.map(a=>a[1])}}
const _q=new THREE.Quaternion(),_q2=new THREE.Quaternion(),_v1=new THREE.Vector3(),_v2=new THREE.Vector3(),_A=new THREE.Vector3(),_B=new THREE.Vector3(),_C=new THREE.Vector3(),_E=new THREE.Vector3(),_T=new THREE.Vector3(),_Pl=new THREE.Vector3(),_G=new THREE.Vector3();
/* لفّ عظمة بحيث يصير اتجاهها (من موقعها لموقع ابنها) نحو نقطة معينة */
function aimBone(b,from,to,dst){_v1.subVectors(to,from).normalize();_v2.subVectors(dst,from).normalize();_q.setFromUnitVectors(_v1,_v2);
 b.getWorldQuaternion(_q2);_q2.premultiply(_q);b.parent.getWorldQuaternion(_q);_q.invert();b.quaternion.copy(_q.multiply(_q2));b.updateMatrixWorld(true)}
/* IK بعظمتين: الكتف والكوع، لتوصل الإيد لمسكة السلاح */
function ik2(a,b,c,T,pole){a.getWorldPosition(_A);b.getWorldPosition(_B);c.getWorldPosition(_C);
 const l1=_A.distanceTo(_B),l2=_B.distanceTo(_C);_v1.subVectors(T,_A);let d=_v1.length();const n=_v1.normalize().clone();d=Math.min(Math.max(d,Math.abs(l1-l2)+1e-3),l1+l2-1e-3);
 const x=(l1*l1-l2*l2+d*d)/(2*d),y=Math.sqrt(Math.max(0,l1*l1-x*x));_v2.subVectors(pole,_A);_v2.addScaledVector(n,-_v2.dot(n)).normalize();
 _E.copy(_A).addScaledVector(n,x).addScaledVector(_v2,y);_T.copy(_A).addScaledVector(n,d);
 aimBone(a,_A,_B,_E);b.getWorldPosition(_B);c.getWorldPosition(_C);aimBone(b,_B,_C,_T)}
const WALKREF=2,RUNREF=4.8,UPV=new THREE.Vector3(0,1,0),LEGAX=new THREE.Vector3(1,0,0),_LX=new THREE.Vector3(),LEGAZ=new THREE.Vector3(0,0,1),_LZ=new THREE.Vector3(),PRN={az:-.25,y:.12,arm:-1.45,sp:-.3,sp2:-.25,nk:-.5,hd:-.4,spread:.25,kh:.6,knee:1,ft:0} /* وضعية الانبطاح: جسم لاصق بالأرض، صدر وراس مرفوعين، السلاح قدّام الكتف، إجرين مفتوحين وركبة مطوية */,SG={hip:-1,knee:1,foot:-1,spine:1};
function addRot(b,ax,a){if(!b||!a)return;_q.setFromAxisAngle(ax,a);b.quaternion.multiply(_q)}
/* حركة موت عشوائية من ملفات Mixamo */
function pickDeath(g){const S=g.userData.sol;if(!S||!DEATHS.length)return false;S.D=S.A[DEATHS[Math.floor(Math.random()*DEATHS.length)]];return true}
function solOne(g,dt){const u=g.userData,S=u.sol;if(!S||!g.parent)return;if(u.endS&&g===P){S.mx.update(dt);return} /* مشهد النهاية */const r=u.run||0,wR=Math.min(1,Math.max(0,(r-.55)*2.2)),wW=Math.min(1,r*3)*(1-wR),wI=Math.max(0,1-wW-wR),D=S.D;
 if(u.dying&&D){if(!S.dead){S.dead=true;S.df=0;D.reset();D.setEffectiveWeight(0);D.play()}S.df=Math.min(1,S.df+dt*7);
  D.setEffectiveWeight(S.df);if(S.A.RWalk)S.A.RWalk.setEffectiveWeight(0);if(S.A.RRun)S.A.RRun.setEffectiveWeight(0);if(S.A.Climb)S.A.Climb.setEffectiveWeight(0);if(S.A.ClimbTop)S.A.ClimbTop.setEffectiveWeight(0);if(S.A.ClimbDown)S.A.ClimbDown.setEffectiveWeight(0);S.A.Idle.setEffectiveWeight(wI*(1-S.df));S.A.Walk.setEffectiveWeight(wW*(1-S.df));S.A.Run.setEffectiveWeight(wR*(1-S.df));S.mx.update(dt);return}
 if(S.dead){S.dead=false;if(D)D.stop();S.D=null}
 let cl=0;if(S.A.Climb){const c=u.climb,k=Math.min(1,dt*12),an=c&&c.mode==='anim',wu=c?(an?(c.ph==='up'?1:0):(c.t/c.dur<.74?1:0)):0,wt=an&&c.ph==='top'?1:0,wd=an&&(c.ph==='turn'||c.ph==='down')?1:0;
  S.cu=(S.cu||0)+(wu-(S.cu||0))*k;S.ctp=(S.ctp||0)+(wt-(S.ctp||0))*(wt?1:k);S.cdn=(S.cdn||0)+(wd-(S.cdn||0))*k;S.A.Climb.setEffectiveWeight(S.cu);if(S.A.ClimbTop)S.A.ClimbTop.setEffectiveWeight(S.ctp);if(S.A.ClimbDown)S.A.ClimbDown.setEffectiveWeight(S.cdn);cl=S.cw=Math.min(1,S.cu+S.ctp+S.cdn)}
 /* الإجرين: سرعة خطواتها قد سرعة المشي الحقيقية (ما بتزحط)، ولما يمشي لورا وهو عم يصوّب لقدّام، الخطوات بتمشي بالعكس */
 {const rel=u.mrel||0,back=Math.abs(rel)>1.92,sg=back?-1:1,sp=u.spd||0;
  S.A.Walk.timeScale=sg*Math.min(2.2,Math.max(.5,sp/WALKREF));S.A.Run.timeScale=sg*Math.min(1.6,Math.max(.6,sp/RUNREF));
  const want=(wW+wR)>.05?(back?Math.atan2(Math.sin(rel-Math.PI),Math.cos(rel-Math.PI)):Math.max(-1.45,Math.min(1.45,rel))):0;
  u.lyaw=(u.lyaw||0)+(want-(u.lyaw||0))*Math.min(1,dt*10)}
 /* حامل سلاح (بارودة أو مسدس): مشية وركضة Mixamo بدل العاديين */
 {const rf=S.A.RWalk&&S.A.RRun&&aimOK(g,u,1)?1:0; /* المسدس كمان: ركضة Mixamo (ثابتة عالأرض) بدل الركضة القديمة المنطّطة */u.rfw=(u.rfw||0)+(rf-(u.rfw||0))*Math.min(1,dt*8);const k=u.rfw;
  if(S.A.RWalk){S.A.RWalk.setEffectiveWeight(wW*(1-cl)*k);S.A.RWalk.timeScale=S.A.Walk.timeScale*S.A.RWalk.getClip().duration/S.A.Walk.getClip().duration}
  if(S.A.RRun){S.A.RRun.setEffectiveWeight(wR*(1-cl)*k);S.A.RRun.timeScale=S.A.Run.timeScale*S.A.RRun.getClip().duration/S.A.Run.getClip().duration}
  S.A.Idle.setEffectiveWeight(wI*(1-cl));S.A.Walk.setEffectiveWeight(wW*(1-cl)*(1-k));S.A.Run.setEffectiveWeight(wR*(1-cl)*(1-k))}
 S.mx.update(u.dying?0:dt);
 if(!g.visible||u.dying)return;
 /* المشي والركض: الحوض بينزل نزلة ثابتة وناعمة لحتى تلمس الإجرين الأرض (بلا نطّ) */
 {const B=S.b,mv=(wW+wR)*(1-cl)*(1-(u.pr||0));if(B.hp&&B.lft&&B.rft&&!u.ride&&!u.hang&&!u.swim&&!u.climb){g.updateMatrixWorld(true);
  const sc=g.scale.y||1,fy=(Math.min(B.lft.getWorldPosition(_v1).y,B.rft.getWorldPosition(_v2).y)-g.position.y)/sc;
  if(mv<.05&&wI>.9)S.f0=S.f0==null?fy:S.f0+(fy-S.f0)*.1;
  S.pd=(S.pd||0)+(Math.max(0,Math.min(.3,fy-(S.f0??.1)))*mv-(S.pd||0))*Math.min(1,dt*2.5);
  if(S.pd>.005){const par=B.hp.parent;B.hp.getWorldPosition(_v1);_v1.y-=S.pd*sc;B.hp.position.copy(par.worldToLocal(_v1));B.hp.updateMatrixWorld(true)}}}
 /* الأعداء البعاد: بلا IK لتخفيف الحمل */
 if(g!==P&&dd(g.position,P.position)>(SCOPE?38*SZW[wi]:38))return;
 aimBlend(g,S,u,dt); /* بالسكوب منشوفهن من قريب: لازم الإيدين على السلاح */
 /* الحوض والإجرين بيلفّوا لجهة المشي، والصدر بيرجع يلف لجهة التصويب (موزّع عالضهر) */
 {const ly=(u.lyaw||0)*(1-cl)*(1-(u.pr||0))*(u.ride?0:1),B=S.b;if(Math.abs(ly)>.01&&B.hp&&B.sp0){rotW(B.hp,UPV,ly);rotW(B.sp0,UPV,-ly*.45);if(B.sp1)rotW(B.sp1,UPV,-ly*.3);if(B.sp)rotW(B.sp,UPV,-ly*.25)}}
 /* وضعيات من الكود فوق حركة المشي: جلوس، مشي محني، قفز، انبطاح */
 {const B=S.b,cr=u.cr||0,cw=u.cw||0,pr=u.pr||0,ar=u.air||0,ac=ar*(1-(S.cw||0));let hipA=(1.5*cr+.7*cw+1.0*ac)*(1-pr),kneeA=(2.2*cr+1.15*cw+1.6*ac)*(1-pr);if(u.ride){hipA=window.RH??.5;kneeA=window.RK??.7}if(u.hang){hipA=-.12;kneeA=.38} /* معلّق: الإجرين مدلّيين لورا شوي */
  if(pr>0&&!u.swim)S.rest.forEach((q,b)=>b.quaternion.slerp(q,pr*.92));
  const X=o=>{const c=S.ax&&o&&S.ax[o.name];return c?_LX.copy(LEGAX).applyQuaternion(c):LEGAX}, /* محور الجندي بمحاور هالشخصية */
   Z=o=>{const c=S.ax&&o&&S.ax[o.name];return c?_LZ.copy(LEGAZ).applyQuaternion(c):LEGAZ};
  if(u.hitT>0){u.hitT-=dt;const k=Math.sin(u.hitT/.2*Math.PI)*-.3;addRot(B.sp1,X(B.sp1),k);addRot(B.sp,X(B.sp),k*.6);addRot(B.hd,X(B.hd),k*.6)}
  for(const [a,b,c] of [[B.lul,B.ll,B.lft],[B.rul,B.rl,B.rft]]){addRot(a,X(a),SG.hip*hipA);addRot(b,X(b),SG.knee*kneeA);addRot(c,X(c),SG.foot*(kneeA-hipA)*.8)}
  if(u.ride){const sp=window.RS??-.55;addRot(B.lul,Z(B.lul),sp);addRot(B.rul,Z(B.rul),-sp)} /* عالحصان: الفخاد مفتوحة */
  if(pr>0){addRot(B.sp1,X(B.sp1),PRN.sp*pr);addRot(B.sp,X(B.sp),PRN.sp2*pr);addRot(B.nk,X(B.nk),PRN.nk*pr);addRot(B.hd,X(B.hd),PRN.hd*pr);
   /* الإجرين مفتوحين شوي، واليمين ركبتها مطوية لبرّا متل المنبطح الحقيقي */
   if(!u.swim){addRot(B.lul,Z(B.lul),PRN.spread*pr);addRot(B.rul,Z(B.rul),-PRN.spread*1.4*pr);addRot(B.rul,X(B.rul),SG.hip*PRN.kh*pr);addRot(B.rl,X(B.rl),SG.knee*PRN.knee*pr);addRot(B.lft,X(B.lft),PRN.ft*pr);addRot(B.rft,X(B.rft),PRN.ft*pr)}}}
 g.updateMatrixWorld(true);if(g===P){if(S.beast&&!S.beast.userData.ok)beastFace(u,S.beast);wearUpdate(u)}
 gunFit(g,S,u);
 if(g===P&&u.climb&&u.climb.mode!=='anim'&&u.climb.t/u.climb.dur<.86&&!((S.cw||0)>.5)){const b=S.b;[[b.la,b.lf,b.lh,1,0],[b.ra,b.rf,b.rh,-1,1]].forEach(([s,e,h,side,i])=>{if(!s)return;
   s.getWorldPosition(_Pl);_Pl.add(g.localToWorld(_v1.set(side*.5,-.6,-.5)).sub(g.position));ik2(s,e,h,u.climb.hands[i].clone(),_Pl.clone())});return}
 if(g===P&&u.hang&&GLD&&GLD.m){const b=S.b;if(u.gun)u.gun.visible=false;GLD.m.updateMatrixWorld(true);
  [[b.la,b.lf,b.lh,1],[b.ra,b.rf,b.rh,-1]].forEach(([sh,el,h,side])=>{if(!sh||!h)return;const T=GLD.m.localToWorld(new THREE.Vector3(side*.34,-.44,.5));
   sh.getWorldPosition(_Pl);_Pl.add(g.localToWorld(_v1.set(side*.6,-.2,-.35)).sub(g.position));ik2(sh,el,h,T,_Pl.clone())});return}
 /* أدوات البحث (معول، فاس، قنبلة، مفتاح…): الأداة بتنحط بكف الإيد الحقيقية، ووقت الضربة الدراع كلها بترفع معها */
 if(g===P&&typeof held==='object'){let t=null,tn;for(const n in held)if(held[n].visible){t=held[n];tn=n;break}
  if(t&&TGRIP[tn]){const b=S.b,R=u.hand<0?[b.ra,b.rf,b.rh,-1]:[b.la,b.lf,b.lh,1],[sh,,h,side]=R;if(!sh||!h)return;
   if(t.parent!==g){g.add(t);t.scale.setScalar(TGRIP[tn][2]||1)}
   let sw=(u.arms?u.arms.rotation.x:0)*1.25,ta=TGRIP[tn][1]+sw;
   if(state==='hunt'&&H&&H.swing>0&&(tn==='pick'||tn==='axe')){const ph=1-H.swing/.35,K=[0,.35,.65,1],AR=[0,-2.3,-.6,0],TA=[.55,-.5,2.3,.55],i=ph<K[1]?0:ph<K[2]?1:2,x=(ph-K[i])/(K[i+1]-K[i]),e=x*x*(3-2*x); /* ضربة: رفع فوق الراس، نزلة لقدّام عالأرض، ورجعة */
    sw=AR[i]+(AR[i+1]-AR[i])*e;ta=TA[i]+(TA[i+1]-TA[i])*e-.7}
   _v1.set(1,0,0).applyQuaternion(g.quaternion);if(sw)rotW(sh,_v1,sw);
   grasp(g,S,h,t,0,side);h.updateMatrixWorld(true);
   const mid=h.getObjectByName(h.name+'Middle1');h.getWorldPosition(_hp);if(mid)_hp.lerp(mid.getWorldPosition(_mp),.75);
   t.quaternion.setFromAxisAngle(_v2.set(1,0,0),ta);const G=TGRIP[tn][0];
   t.position.copy(g.worldToLocal(_hp)).sub(_v2.set(G[0],G[1],G[2]).multiplyScalar(t.scale.x).applyQuaternion(t.quaternion));t.updateMatrixWorld(true);return}}
 const q=u.guns[u.w],gp=S.grip[u.w],b=S.b;if(!q||!gp||!q.visible)return;
 /* بوقفة التصويب: البارودة بتلحق كف الإيد اليمين (مش العكس)، والإيد الشمال بتمسك مقدّمتها */
 if(u.w===0&&b.la&&b.ra&&b.rf&&b.rh&&q.parent&&!u.climb&&!u.st&&(u.pr||0)<.1){ /* المسدس بإيدين: قدّام نص الصدر بمستوى الكتاف، بيلحق الجسم بكل فريم */
  g.updateMatrixWorld(true);b.la.getWorldPosition(_hp);b.ra.getWorldPosition(_mp);const al=S.alr||(S.alr=_mp.distanceTo(b.rf.getWorldPosition(_v1))+_v1.distanceTo(b.rh.getWorldPosition(_v2)));
  _hp.add(_mp).multiplyScalar(.5).addScaledVector(_v1.set(0,0,1).transformDirection(q.matrixWorld),al*.58);_hp.y-=al*.14;
  gunNudge(u,q,_hp.sub(q.localToWorld(_v2.copy(gp[0]))))}
 if((u.aw||0)>.02&&u.hand<0&&b.ra&&b.la&&q.parent){ /* وقفة التصويب: أخمص البارودة مسنود بجيبة الكتف اليمين، والإيدين بيمسكوها من مطرحها */
  if(!q.userData.butt){const bb=localBox(q);q.userData.butt=new THREE.Vector3((bb.min.x+bb.max.x)/2,bb.min.y+(bb.max.y-bb.min.y)*.62,bb.min.z)}
  g.updateMatrixWorld(true);b.ra.getWorldPosition(_hp);b.la.getWorldPosition(_mp);_hp.lerp(_mp,.22);_hp.y-=.05;
  gunNudge(u,q,_hp.sub(q.localToWorld(_v2.copy(q.userData.butt))).multiplyScalar(u.aw))}
 /* الإيد الخلفية على المقبض حسب الجهة اللي فيها السلاح */
 const rear=u.hand<0?[b.ra,b.rf,b.rh,-1]:[b.la,b.lf,b.lh,1],front=u.hand<0?[b.la,b.lf,b.lh,1]:[b.ra,b.rf,b.rh,-1];
 [[0,rear],[1,front]].forEach(([k,[s,e,h,side]])=>{if(!s)return;const T=q.localToWorld(_G.copy(gp[k]));
  s.getWorldPosition(_Pl);if(k===1)reach(S,s,e,h,T,q.localToWorld(_v2.copy(gp[0])));_Pl.add(g.localToWorld(_v1.set(side*.45,-.7,-.3)).sub(g.position));const pole=_Pl.clone();ik2(s,e,h,T.clone(),pole);
  if(g===P||dd(g.position,P.position)<(SCOPE?16*SZW[wi]:16)){grasp(g,S,h,q,k,side);
   /* الكف (مش المعصم) لازم تكون على السلاح: منقيس وين صارت نص الكف ومنزيح المعصم بالفرق */
   const mid=h.getObjectByName(h.name+'Middle1');if(mid){h.updateMatrixWorld(true);h.getWorldPosition(_hp).lerp(mid.getWorldPosition(_mp),.6);const dl=_G.copy(T).sub(_hp);
    if(dl.lengthSq()>1e-4){h.getWorldPosition(_hp).add(dl);ik2(s,e,h,_hp.clone(),pole);grasp(g,S,h,q,k,side)}}}})}
/* إذا المسكة القدامية أبعد من طول الإيد، منقرّبها عالسبطانة باتجاه المقبض لحتى ما تنمط الإيد عالفاضي */
function reach(S,s,e,h,T,T0){if(!S.al)S.al=s.getWorldPosition(_A).distanceTo(e.getWorldPosition(_B))+_B.distanceTo(h.getWorldPosition(_C));const R=S.al*.94;
 s.getWorldPosition(_A);if(_A.distanceTo(T)<=R)return;_v1.subVectors(T0,T);const a=_v1.lengthSq(),_d=_v2.subVectors(T,_A),bq=2*_d.dot(_v1),c=_d.lengthSq()-R*R,D=bq*bq-4*a*c;
 const t=D<0?.85:Math.min(.85,Math.max(0,(-bq-Math.sqrt(D))/(2*a)));T.addScaledVector(_v1,t)}
/* الكف والأصابع: الأصابع بتلف حوالين السلاح، والإبهام لقدّام */
const _gx=new THREE.Vector3(),_gy=new THREE.Vector3(),_gz=new THREE.Vector3(),_in=new THREE.Vector3(),_fd=new THREE.Vector3(),_hp=new THREE.Vector3(),_mp=new THREE.Vector3(),_tp2=new THREE.Vector3(),_pn=new THREE.Vector3(),_gq=new THREE.Quaternion();
function rotW(b,ax,a){_q.setFromAxisAngle(ax,a);b.getWorldQuaternion(_q2);_q2.premultiply(_q);b.parent.getWorldQuaternion(_q);_q.invert();b.quaternion.copy(_q.multiply(_q2));b.updateMatrixWorld(true)}
function grasp(g,S,h,q,k,side){const nm=h.name,F=n=>h.getObjectByName(nm+n),mid=F('Middle1'),th=F('Thumb1');if(!mid||!th)return;
 q.getWorldQuaternion(_gq);_gx.set(1,0,0).applyQuaternion(_gq);_gy.set(0,1,0).applyQuaternion(_gq);_gz.set(0,0,1).applyQuaternion(_gq);
 h.getWorldPosition(_hp);(S.b.sp||g).getWorldPosition(_in);_in.sub(_hp);_in.addScaledVector(_gz,-_in.dot(_gz)).normalize(); /* لجوّا: من السلاح لصدر المقاتل */
 if(k===0)_fd.copy(_in).addScaledVector(_gy,-.35).addScaledVector(_gz,.25).normalize(); /* الخلفية: الأصابع بتلف المقبض لجوّا */
 else _fd.copy(_in).multiplyScalar(-.7).addScaledVector(_gy,.75).normalize(); /* القدامية: الكف تحت السبطانة والأصابع طالعة من برّا */
 aimBone(h,_hp,mid.getWorldPosition(_mp),_mp.copy(_hp).add(_fd));
 /* لفّة حوالين محور الأصابع لحتى الإبهام يطلّع لقدّام */
 th.getWorldPosition(_tp2).sub(_hp);_tp2.addScaledVector(_fd,-_tp2.dot(_fd));_v1.copy(_gz).addScaledVector(_fd,-_gz.dot(_fd));
 if(_tp2.lengthSq()>1e-8&&_v1.lengthSq()>1e-8){_tp2.normalize();_v1.normalize();const an=Math.atan2(_pn.crossVectors(_tp2,_v1).dot(_fd),_tp2.dot(_v1));rotW(h,_fd,an)}
 /* ثني الأصابع باتجاه الكف (الإيد اليمين عكس الشمال) */
 mid.getWorldPosition(_mp);th.getWorldPosition(_tp2);_fd.subVectors(_mp,_hp).normalize();_tp2.sub(_hp);_pn.crossVectors(_fd,_tp2).normalize().multiplyScalar(side<0?-1:1);
 for(const f of ['Index','Middle','Ring','Pinky'])for(let j=1;j<=3;j++){const b=F(f+j),c=F(f+(j+1));if(!b||!c)continue;b.getWorldPosition(_A);c.getWorldPosition(_B);_v1.subVectors(_B,_A).normalize();
  _v2.crossVectors(_v1,_pn);if(_v2.lengthSq()<1e-8)continue;rotW(b,_v2.normalize(),[.9,1.1,.7][j-1])}
 const t2=F('Thumb2'),t3=F('Thumb3');if(t2&&t3){t2.getWorldPosition(_A);t3.getWorldPosition(_B);_v1.subVectors(_B,_A).normalize();_v2.crossVectors(_v1,_pn);if(_v2.lengthSq()>1e-8)rotW(t2,_v2.normalize(),.4)}}
loadChar(menuCh()); /* منبلّش نحمّل مقاتل شاشة البداية فوراً مع فتح الصفحة */
const _real=new Set();
function solUpd(dt){if(!SRC)return;{const u=P.userData,c=curCh(),want=c?c.i:-1;if(u.sol&&!u.dying&&(u.sol.ch!==want||u.sol.bk!==beastKey()))unreal(P);if(!c)loadChar(wantChar())}realify(P);for(const e of en)realify(e.g);for(const g of FRIENDS)realify(g);
 _real.clear();_real.add(P);for(const e of en)_real.add(e.g);for(const g of FRIENDS)_real.add(g);for(const e of dead)_real.add(e.g);
 /* الحركات للبعاد: العدو البعيد ما بيبيّن تفاصيل حركته، فمنحدّثه كل 2 أو 3 فريمات (بنفس الوقت الكلي). بيوفّر شغل المعالج عالموبايلات */
 const pp=P.position;for(const g of _real){const u=g.userData;if(g===P||u.dying||!u.sol){u.adt=0;solOne(g,dt);continue}
  const d=Math.hypot(g.position.x-pp.x,g.position.z-pp.z),k=d>45?3:d>24?2:1;u.adt=(u.adt||0)+dt;if(u.lodI==null)u.lodI=Math.floor(Math.random()*6);
  if(k===1||(FR+u.lodI)%k===0){solOne(g,Math.min(u.adt,.2));u.adt=0}}}
/* القطع الصغيرة كتير (براغي، حجار، دواير عالأرض) ظلها ما بيبين بس بتكلّف رسمة زيادة بممر الظل */
const _ps=new THREE.Vector3();
function pruneShadows(){scene.traverse(o=>{if(!o.isMesh||o.userData.sp||o.isSkinnedMesh)return;o.userData.sp=1;if(!o.castShadow)return;const g=o.geometry;
 if(g.type==='CircleGeometry'||g.type==='PlaneGeometry'){o.castShadow=false;return}
 if(!g.boundingSphere)g.computeBoundingSphere();o.getWorldScale(_ps);if(g.boundingSphere.radius*Math.max(_ps.x,_ps.y,_ps.z)<.3)o.castShadow=false})}
function effects(dt){solUpd(dt);expUpdate(dt);if(++suvN%45===0){stoneUV();natureTex();pruneShadows()}
 for(let i=fxs.length-1;i>=0;i--){const q=fxs[i],p=q.m.position;q.t-=dt;q.vy-=9*dt;p.x+=q.vx*dt;p.y=Math.max(.05,p.y+q.vy*dt);p.z+=q.vz*dt;if(q.t<=0){scene.remove(q.m);fxs.splice(i,1)}}
 deathUpdate(dt);
 const cs=Math.cos(camYaw),sn=Math.sin(camYaw);
 {const cx=cam.position.x,cz=cam.position.z,px=P.position.x,pz=P.position.z,vx=px-cx,vz=pz-cz,L2=vx*vx+vz*vz||1,k=Math.min(1,dt*6);
 /* الشجرة بتشف بس إذا كانت فعلاً مسكّرة عالمقاتل (عالخط بين الكاميرا وبينه)، وما بتختفي: بتضل أغصانها مبينة */
 for(const t of trees){if(!t.g.visible)continue;let u=((t.x-cx)*vx+(t.z-cz)*vz)/L2;const ex=cx+vx*u-t.x,ez=cz+vz*u-t.z,hide=uv||(u>(camNear?-.05:.15)&&u<.97&&ex*ex+ez*ez<(camNear?2.9*2.9:2.2*2.2)); /* الكاميرا القريبة: حتى الشجرة يلي لازقة بالكاميرا بتشف، وأكتر */
  const to=hide?(camNear?.22:.5):1;t.fa=t.fa===undefined?1:t.fa+(to-t.fa)*k;if(Math.abs(t.fa-to)<.01)t.fa=to;for(const mm of t.mats||[t.mat]){mm.opacity=t.fa;mm.depthWrite=t.fa>.99}}}
 fortFade();
 sun.position.set(P.position.x+16,32,P.position.z+10);sun.target.position.set(P.position.x,0,P.position.z);
}
