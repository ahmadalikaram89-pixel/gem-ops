/* ===== برج الانطلاق: كل مرحلة بتربحها (1–99) = طابق بالبرج. المقاتل بيركّب ألواح الطابق بإيده، ولونها حسب النجوم (حجر ★، فضة ★★، دهب ★★★).
   البرج مدوّر ومتدرّج (3 أقسام بتضيق لفوق)، بشبابيك، أعمدة، شرفات كل 11 طابق، وفوقه منصة انطلاق المركبة الفضائية.
   القمر بعيد كتير بالسما. لما تخلّص المرحلة 99: المقاتل بيطلع بمصعد المنصة، بيركب المركبة، وبتنطلق برحلة طويلة للقمر (المرحلة 100).
   بيطلع بعد شاشة الفوز إذا انضاف طابق أو صار أحسن، ومن زر 🗼 بالشاشة الرئيسية ===== */
var TWS=null;
let TWV={};try{TWV=JSON.parse(localStorage.getItem('mk_tw')||'{}')||{}}catch(e){TWV={}}
const TW_N=99,TW_H=.5,TW_B=.9,TW_K=12,TW_COL=[0x000000,0x9a958a,0xd5dde6,0xffc23a,0x8ff3ff];
const twC=m=>(STARS[m]||0)>0&&NGD[m]?4:(STARS[m]||0); /* لون الطابق: نجوم المرحلة، أو ألماس إذا ربحتها بلعبة جديدة+ */
const twR=L=>[4.3,3.6,2.95][Math.min(2,Math.floor(L/33))]-(L%33)/33*.35; /* نص قطر الطابق: بيضيق شوي، وكل 33 طابق درجة */
const twY=L=>TW_B+L*TW_H;
function twLayers(){let n=0;for(let m=1;m<=TW_N;m++)if((STARS[m]||0)>0)n++;return n}
function twBuild(){const sc=new THREE.Scene();sc.background=new THREE.Color(0x0b1430);
 const c=new THREE.PerspectiveCamera(50,innerWidth/innerHeight,.1,3000);
 sc.add(new THREE.HemisphereLight(0xcfe0ff,0x2a2f3a,.85));const d=new THREE.DirectionalLight(0xfff2d8,.95);d.position.set(30,60,20);sc.add(d);
 {const N=1400,pos=new Float32Array(N*3);for(let i=0;i<N;i++){const u=Math.random()*1.1-.1,a=Math.random()*6.283,r=Math.sqrt(1-u*u)*1500;pos.set([Math.sin(a)*r,u*1500,Math.cos(a)*r],i*3)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));sc.add(new THREE.Points(g,new THREE.PointsMaterial({color:0xffffff,size:1.4,sizeAttenuation:false,fog:false})))}
 /* الأرض، الساحة، والقاعدة الدرجات */
 const gr=new THREE.Mesh(new THREE.CircleGeometry(60,48),new THREE.MeshLambertMaterial({color:0x3f5a2c}));gr.rotation.x=-Math.PI/2;sc.add(gr);
 const pz=new THREE.Mesh(new THREE.CircleGeometry(10,48),new THREE.MeshLambertMaterial({color:0x8f8a80}));pz.rotation.x=-Math.PI/2;pz.position.y=.01;sc.add(pz);
 const stm=new THREE.MeshLambertMaterial({color:0xb7b0a2});[[6.6,.15],[5.9,.45],[5.2,.75]].forEach(([r,y])=>{const o=new THREE.Mesh(new THREE.CylinderGeometry(r,r+.15,.3,36),stm);o.position.y=y;sc.add(o)});
 for(let k=0;k<8;k++){const a=k*Math.PI/4+Math.PI/8,x=Math.sin(a)*8.5,z=Math.cos(a)*8.5,l=new THREE.Mesh(new THREE.CylinderGeometry(.08,.1,2.4,6),new THREE.MeshLambertMaterial({color:0x2c3138}));l.position.set(x,1.2,z);sc.add(l);
  const b=new THREE.Mesh(new THREE.SphereGeometry(.22,10,8),new THREE.MeshBasicMaterial({color:0xffe6a8}));b.position.set(x,2.5,z);sc.add(b)}
 /* الطوابق: ألواح (لونها حسب النجوم) + شبابيك + أعمدة + أرضية لكل طابق */
 const B=new THREE.BoxGeometry(1,1,1),n=TW_N*TW_K;
 const solid=new THREE.InstancedMesh(B,new THREE.MeshLambertMaterial({color:0xffffff}),n),win=new THREE.InstancedMesh(B,new THREE.MeshBasicMaterial({color:0x7fd0ff}),n),
  pil=new THREE.InstancedMesh(B,new THREE.MeshLambertMaterial({color:0x3b4250}),TW_N*4),slab=new THREE.InstancedMesh(new THREE.CylinderGeometry(1,1,1,36),new THREE.MeshLambertMaterial({color:0x5a606b}),TW_N+1);
 const m4=new THREE.Matrix4(),q=new THREE.Quaternion(),v=new THREE.Vector3(),sv=new THREE.Vector3(),col=new THREE.Color(),Y=new THREE.Vector3(0,1,0);let si=0,wi=0,pi=0,li=0;const slot={};let hi=-1;
 for(let L=0;L<TW_N;L++){const st=twC(L+1);if(st<=0)continue;hi=Math.max(hi,L);const R=twR(L),y=twY(L)+TW_H/2,w=2*Math.PI*R/TW_K;
  for(let k=0;k<TW_K;k++){const a=k*Math.PI*2/TW_K;q.setFromAxisAngle(Y,a);
   m4.compose(v.set(Math.sin(a)*R,y,Math.cos(a)*R),q,sv.set(w*1.02,TW_H*.94,.34));solid.setMatrixAt(si,m4);col.setHex(TW_COL[st]).multiplyScalar(.92+((L*7+k*3)%5)*.025);solid.setColorAt(si,col);
   m4.compose(v.set(Math.sin(a)*(R+.18),y+.02,Math.cos(a)*(R+.18)),q,sv.set(w*.58,TW_H*.42,.04));win.setMatrixAt(wi,m4);
   slot[L*TW_K+k]=[si++,wi++]}
  for(let k=0;k<4;k++){const a=k*Math.PI/2+Math.PI/4;q.setFromAxisAngle(Y,a);m4.compose(v.set(Math.sin(a)*(R+.16),y,Math.cos(a)*(R+.16)),q,sv.set(.42,TW_H,.42));pil.setMatrixAt(pi++,m4)}
  m4.compose(v.set(0,twY(L)+.03,0),q.identity(),sv.set(R+.08,.06,R+.08));slab.setMatrixAt(li++,m4)}
 if(hi>=0){const R=twR(hi);m4.compose(v.set(0,twY(hi+1)+.04,0),q.identity(),sv.set(R+.12,.08,R+.12));slab.setMatrixAt(li++,m4)}
 solid.count=si;win.count=wi;pil.count=pi;slab.count=li;for(const o of [solid,win,pil,slab]){o.instanceMatrix.needsUpdate=true;sc.add(o)}if(solid.instanceColor)solid.instanceColor.needsUpdate=true;
 /* شرفات بيضا كل 11 طابق، وحافة دهبية عند كل درجة */
 const wh=new THREE.MeshLambertMaterial({color:0xe9edf2}),gd=new THREE.MeshLambertMaterial({color:0xd8a531});
 for(let L=10;L<=hi;L+=11){const t=new THREE.Mesh(new THREE.TorusGeometry(twR(L)+.5,.09,6,48),wh);t.rotation.x=Math.PI/2;t.position.y=twY(L+1);sc.add(t);
  const f=new THREE.Mesh(new THREE.CylinderGeometry(twR(L)+.55,twR(L)+.2,.12,36),wh);f.position.y=twY(L+1)-.02;sc.add(f)}
 for(const L of [33,66])if(hi>=L-1){const o=new THREE.Mesh(new THREE.CylinderGeometry(twR(L-1)+.3,twR(L-1)+.3,.18,36),gd);o.position.y=twY(L);sc.add(o)}
 /* الباقي لحد المنصة: هيكل شفاف خفيف (حلقات كل 11 طابق) */
 const gm=new THREE.MeshBasicMaterial({color:0x9fe3ff,transparent:true,opacity:.07,depthWrite:false,side:THREE.DoubleSide}),lm=new THREE.LineBasicMaterial({color:0x9fe3ff,transparent:true,opacity:.35});
 for(let L=hi+1;L<TW_N;){const e=Math.min(TW_N,(Math.floor(L/33)+1)*33),h=(e-L)*TW_H,o=new THREE.Mesh(new THREE.CylinderGeometry(twR(e-1),twR(L),h,TW_K,1,true),gm);o.position.y=twY(L)+h/2;sc.add(o);L=e}
 for(let L=hi+1;L<=TW_N;L++)if(L%11===0||L===TW_N){const r=twR(Math.min(L,TW_N-1)),pts=[];for(let k=0;k<=TW_K;k++){const a=k*Math.PI*2/TW_K;pts.push(new THREE.Vector3(Math.sin(a)*r,twY(L),Math.cos(a)*r))}sc.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),lm))}
 /* منصة الانطلاق فوق آخر طابق: مخطط شفاف لحد ما يكمل البرج */
 const padY=twY(TW_N),pad=twPad(twLayers()>=TW_N||!!TWL);pad.position.y=padY;sc.add(pad);
 /* القمر: بعيد كتير بالسما، دايماً ورا البرج من جهة الكاميرا */
 const mm=new THREE.MeshBasicMaterial({color:0xf2efe6,fog:false});const moon=new THREE.Mesh(new THREE.SphereGeometry(20,40,30),mm);sc.add(moon);
 new THREE.TextureLoader().load('space/moon.webp',t=>{t.encoding=THREE.sRGBEncoding;mm.map=t;mm.needsUpdate=true});
 const halo=new THREE.Mesh(new THREE.SphereGeometry(25,24,16),new THREE.MeshBasicMaterial({color:0xfff6d8,transparent:true,opacity:.08,depthWrite:false,fog:false}));sc.add(halo);
 return {sc,c,solid,win,slot,hi,padY,moon,halo,pad}}
/* منصة الانطلاق: سطح مثمّن عريض فوق البرج على دعامات، حلقة تحذير صفرا وسودا، فتحة اللهب تحت المركبة، 4 أعمدة إنارة،
   درابزين عالأطراف، وبرج خدمة شبكي بمصعد وذراعين واصلين للمركبة */
function twPad(done){const g=new THREE.Group(),con=new THREE.MeshLambertMaterial({color:0x7d838c}),dk=new THREE.MeshLambertMaterial({color:0x2c3138}),yl=new THREE.MeshLambertMaterial({color:0xf0b52a}),
 st=new THREE.MeshLambertMaterial({color:0xb8bec6}),rd=new THREE.MeshBasicMaterial({color:0xff3322});
 const add=(ge,mt,x,y,z,p)=>{const o=new THREE.Mesh(ge,mt);o.position.set(x,y,z);(p||g).add(o);return o};
 /* الدعامات المايلة من جوانب البرج لطرف السطح */
 for(let k=0;k<8;k++){const a=k*Math.PI/4+Math.PI/8,b=add(new THREE.CylinderGeometry(.12,.12,4.2,6),dk,Math.sin(a)*3.6,-1.4,Math.cos(a)*3.6);b.rotation.set(Math.cos(a)*.75,0,-Math.sin(a)*.75)}
 add(new THREE.CylinderGeometry(6,5.6,.7,8),con,0,.35,0).rotation.y=Math.PI/8;
 /* حلقة التحذير: قطع صفرا وسودا */
 for(let k=0;k<24;k++){const a=k/24*6.283,q=add(new THREE.BoxGeometry(1.45,.06,.5),k%2?dk:yl,Math.sin(a)*5.2,.73,Math.cos(a)*5.2);q.rotation.y=a}
 add(new THREE.CylinderGeometry(2.1,2.1,.08,32),dk,0,.74,0);add(new THREE.CylinderGeometry(2.3,2.3,.05,32),yl,0,.72,0);
 /* درابزين */
 for(let k=0;k<16;k++){const a=k/16*6.283;add(new THREE.CylinderGeometry(.05,.05,.9,5),st,Math.sin(a)*5.75,1.15,Math.cos(a)*5.75)}
 const rail=add(new THREE.TorusGeometry(5.75,.05,4,40),st,0,1.6,0);rail.rotation.x=Math.PI/2;
 /* أعمدة الإنارة بالزوايا مع ضو أحمر بيرمش */
 const lights=[];for(let k=0;k<4;k++){const a=k*Math.PI/2+Math.PI/4,x=Math.sin(a)*4.9,z=Math.cos(a)*4.9;add(new THREE.CylinderGeometry(.1,.14,4.5,6),dk,x,2.95,z);add(new THREE.BoxGeometry(.6,.3,.3),st,x,5.25,z).rotation.y=a;lights.push(add(new THREE.SphereGeometry(.13,8,6),rd,x,5.5,z))}
 /* برج الخدمة الشبكي */
 const TX=4.2,TH=10.5,tw=new THREE.Group();tw.position.set(TX,.7,0);g.add(tw);
 for(const [x,z] of [[-.6,-.6],[.6,-.6],[.6,.6],[-.6,.6]])add(new THREE.BoxGeometry(.14,TH,.14),dk,x,TH/2,z,tw);
 for(let i=0;i<9;i++){const y=.6+i*1.2;for(const r of [0,1,2,3]){const q=add(new THREE.BoxGeometry(1.3,.07,.07),i%2?yl:dk,0,y,0,tw);q.rotation.y=r*Math.PI/2;q.translateZ(.6)}
  const x1=add(new THREE.BoxGeometry(.06,1.65,.06),dk,0,y+.6,-.6,tw);x1.rotation.z=.78;const x2=add(new THREE.BoxGeometry(.06,1.65,.06),dk,0,y+.6,.6,tw);x2.rotation.z=-.78}
 add(new THREE.BoxGeometry(1.5,.15,1.5),dk,0,TH,0,tw);
 const lift=add(new THREE.BoxGeometry(1,.12,1),yl,0,.1,0,tw); /* المصعد */
 const arms=[];for(const y of [4.1,7.6]){const a=new THREE.Group();a.position.set(TX-.6,.7+y,0);g.add(a);add(new THREE.BoxGeometry(2.3,.14,.7),st,-1.15,0,0,a);add(new THREE.BoxGeometry(2.3,.5,.05),dk,-1.15,.3,.35,a);arms.push(a)}
 const s=shipModel();s.scale.setScalar(1.15);s.position.y=.74;g.add(s);
 g.userData={ship:s,lift,arms,lights,TX,deck:.74};
 if(!done){const gm=new THREE.MeshBasicMaterial({color:0x9fe3ff,transparent:true,opacity:.26,depthWrite:false});g.traverse(o=>{if(o.isMesh&&o.material.blending!==THREE.AdditiveBlending)o.material=gm})}
 return g}
var TWL=null; /* إطلاق المركبة (بعد المرحلة 99) */
/* fresh: رقم المرحلة يلي انبنى طابقها هلق (أو null للمشاهدة بس) */
function twShow(done,fresh,launch){if(TWS)return;TWL=launch?{}:null;const L=twLayers();
 const T=twBuild();T.launch=!!launch;T.done=done;T.t=0;T.fresh=fresh&&fresh<=TW_N?fresh-1:-1;T.put=0;T.cubes=[];
 if(T.fresh>=0){/* الطابق الجديد: منخبّي ألواحه وبيركّبهن المقاتل وحدة وحدة */
  const Z=new THREE.Matrix4().makeScale(0,0,0);
  for(let k=0;k<TW_K;k++){const s=T.slot[T.fresh*TW_K+k];if(!s)continue;const mp=new THREE.Matrix4(),mw=new THREE.Matrix4();T.solid.getMatrixAt(s[0],mp);T.win.getMatrixAt(s[1],mw);T.cubes.push({s,mp,mw});T.solid.setMatrixAt(s[0],Z);T.win.setMatrixAt(s[1],Z)}
  T.solid.instanceMatrix.needsUpdate=T.win.instanceMatrix.needsUpdate=true;
  T.hand=new THREE.Mesh(new THREE.BoxGeometry(.8,.4,.3),new THREE.MeshLambertMaterial({color:TW_COL[twC(fresh)||1]}));T.sc.add(T.hand);T.hand.visible=false}
 /* المقاتل: منستعيره من المشهد ومنرجّعه بالآخر */
 const hi=T.hi;
 T.mid=T.fresh>=0&&T.fresh<hi; /* طابق بنص البرج (عدت مرحلة قديمة): المقاتل فوق، والطابق بيلمع وبيتبدّل لونه */
 T.fl=T.mid||T.fresh<0?Math.max(0,hi):T.fresh;T.top=T.fresh>=0&&!T.mid?twY(T.fresh)+.06:twY(hi+1)+.08;
 T.pp={par:P.parent,pos:P.position.clone(),ry:P.rotation.y,vis:P.visible};if(P.parent)P.parent.remove(P);T.sc.add(P);P.visible=true;P.position.set(0,T.top,0);P.rotation.y=0;
 if(P.userData)P.userData.run=0;
 TWS=T;document.body.classList.add('inmenu','twon');$('ov').style.display='none';
 const o=document.createElement('div');o.id='twov';const left=TW_N-L;
 o.innerHTML='<h3>'+(T.fresh>=0?tl('🧱 طابق جديد بالبرج!','🧱 A new floor on the tower!'):tl('🗼 برج الانطلاق للقمر','🗼 Your launch tower to the Moon'))+'</h3><p>'+tl('البرج: ','Tower: ')+'<b>'+L+'</b> / '+TW_N+(left>0?tl(' · باقيلك '+left+' طابق لمنصة المركبة',' · '+left+' floors to the rocket pad'):tl(' · منصة المركبة جاهزة! يلّا عالقمر 🌕',' · The rocket pad is ready! Off to the Moon 🌕'))+'</p>'+
  '<div class="twk"><span><i style="background:#9a958a"></i>★</span><span><i style="background:#d5dde6"></i>★★</span><span><i style="background:#ffc23a"></i>★★★</span>'+(NGP>0?'<span><i style="background:#8ff3ff"></i>💎</span>':'')+'</div><small>'+tl('كبسة عالشاشة للمتابعة','Tap to continue')+'</small>';
 document.body.appendChild(o);o.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();if(TWS&&TWS.t>.6)twEnd()});
 if(T.launch){o.classList.add('launch');o.innerHTML='<h3>'+tl('منصة الانطلاق جاهزة! 🌕','The launch pad is ready! 🌕')+'</h3><b class="cd"></b><small>'+tl('كبسة للتخطّي','Tap to skip')+'</small>';setTimeout(()=>{if(TWS===T)o.classList.add('on')},300)}
 else if(T.fresh>=0)setTimeout(()=>{if(TWS===T)o.classList.add('on')},T.cubes.length*160+2600);else o.classList.add('on');
 twTick(0)}
function twPut(T,q,s){const a=s==null?q.mp:q.mp.clone().multiply(new THREE.Matrix4().makeScale(s,s,s)),b=s==null?q.mw:q.mw.clone().multiply(new THREE.Matrix4().makeScale(s,s,s));
 T.solid.setMatrixAt(q.s[0],a);T.win.setMatrixAt(q.s[1],b);T.solid.instanceMatrix.needsUpdate=T.win.instanceMatrix.needsUpdate=true}
function twEnd(){const T=TWS;if(!T)return;
 for(const q of T.cubes)twPut(T,q); /* إذا تخطّاه بالنص: منكمّل الطابق دغري */
 if(T.fresh>=0){TWV[T.fresh+1]=twC(T.fresh+1);try{localStorage.setItem('mk_tw',JSON.stringify(TWV))}catch(e){}}
 TWL=null;T.sc.remove(P);const pp=T.pp;P.position.copy(pp.pos);P.rotation.y=pp.ry;P.visible=pp.vis;if(pp.par)pp.par.add(P);
 TWS=null;document.body.classList.remove('twon');if(state!=='menu')document.body.classList.remove('inmenu');const o=$('twov');if(o)o.remove();
 T.sc.traverse(o=>{if(o.geometry&&o!==P&&!P.getObjectById(o.id))o.geometry.dispose()});if(T.done)T.done()}
function twTick(dt){const T=TWS;if(!T)return;T.t+=dt;const c=T.c,t=T.t,fy=T.mid?twY(T.fresh):T.top,topY=fy+1.2;
 c.aspect=innerWidth/innerHeight;c.updateProjectionMatrix();
 const rise=Math.min(1,t/2.4),e=rise*rise*(3-2*rise),a=.6+t*.22;
 let y=2+(topY+1-2)*e,r=twR(T.mid?T.fresh:T.fl)+7,look=y-.6;
 const nC=T.cubes.length,tB=2.4,DT=.16,tEnd=tB+nC*DT;
 if(T.fresh>=0&&t>tB&&T.put<nC){/* المقاتل بيرفع لوح، وبيلفّ لمحلّه، وبيركّبه */
  const k=Math.min(nC-1,Math.floor((t-tB)/DT)),f=((t-tB)%DT)/DT;
  while(T.put<k){twPut(T,T.cubes[T.put++]);try{SND.pick()}catch(_){}}
  const q=T.cubes[k],to=new THREE.Vector3().setFromMatrixPosition(q.mp);if(!T.mid)P.rotation.y=Math.atan2(to.x,to.z);
  if(T.mid){twPut(T,q,Math.max(.01,f));if(f>.9&&k===nC-1){twPut(T,q);T.put=nC;try{SND.gem()}catch(_){}}}
  else{T.hand.visible=true;const h0=new THREE.Vector3(Math.sin(P.rotation.y)*.35,T.top+1.25,Math.cos(P.rotation.y)*.35);T.hand.position.lerpVectors(h0,to,f);T.hand.position.y+=Math.sin(f*Math.PI)*.35;T.hand.rotation.y=P.rotation.y;
   if(f>.9&&k===nC-1){twPut(T,q);T.put=nC;T.hand.visible=false;try{SND.pick();SND.gem()}catch(_){}}}}
 if(T.launch&&(T.fresh<0||t>tEnd+.3)){twLaunchTick(T,dt,c);twMoon(T);return}
 /* بالآخر الكاميرا بترجع لورا: البرج كلّه والمنصة، والقمر بعيد بالسما */
 const tOut=T.fresh>=0?tEnd+.4:1.2;if(t>tOut){const o=Math.min(1,(t-tOut)/2.6),eo=o*o*(3-2*o),H=T.padY+12;r+=eo*(H*1.85-r);y+=eo*(H*.55-y);look+=eo*(H*.45-look)}
 c.position.set(Math.sin(a)*r,y,Math.cos(a)*r);c.lookAt(0,look,0);twMoon(T);
 if(T.fresh>=0&&t>tOut+6)twEnd();else if(T.fresh<0&&t>40)twEnd()}
/* القمر بيضل بعيد ورا البرج (من جهة الكاميرا)، عالي بالسما */
function twMoon(T){const c=T.c.position,a=Math.atan2(c.x,c.z)+.13;T.moon.position.set(-Math.sin(a)*1000,T.padY+330,-Math.cos(a)*1000);T.halo.position.copy(T.moon.position);T.moon.rotation.y+=.0005}
/* بعد شاشة الفوز: إذا انضاف طابق أو صار لونه أحسن، منفرجيه قبل الحفرة */
function twAfterWin(f){const s=twC(mission);
 /* المرحلة 99: البرج كمل، المقاتل بيركب المركبة من فوقه وبتطير عالقمر */
 if(mission===TW_N&&UNL&&evacOK()){const go=()=>twShow(()=>twToSpace(),s>(TWV[mission]||0)?mission:null,true);try{pkShow(go)}catch(e){go()}return} /* بطاقة القدرة قبل مشهد الإطلاق */
if(mission<=TW_N&&s>(TWV[mission]||0)&&!isTrain())twShow(()=>f(),mission);else f()}
/* الإطلاق: المصعد بيطلّع المقاتل لذراع المركبة، بيمشي عليها وبيفوت، عدّ تنازلي، والمركبة بتطلع */
function twLaunchTick(T,dt,c){const L=TWL;if(!L)return;L.t=(L.t||0)+dt;const t=L.t,U=T.pad.userData,S=U.ship,D=T.padY+U.deck,cd=$('twov')&&$('twov').querySelector('.cd');
 if(!L.init){L.init=1;T.pad.scale.setScalar(.01);P.visible=true;P.position.set(U.TX,D,1.2);P.rotation.y=-Math.PI/2;if(P.userData)P.userData.run=0;T.hand&&(T.hand.visible=false);try{SND.gem()}catch(_){}}
 /* المنصة بتركب فوق البرج */
 const ps=Math.min(1,t/.8);T.pad.scale.setScalar(.01+.99*(1-Math.pow(1-ps,3)));
 for(const l of U.lights)l.visible=((t*2)|0)%2===0;
 const u=P.userData||{};
 if(t<1)P.position.set(U.TX,D+.1,0);
 else if(t<2.8){const k=(t-1)/1.8,e=k*k*(3-2*k);U.lift.position.y=.1+e*7.6;P.position.set(U.TX,D+.1+e*7.6,0);u.run=0}
 else if(t<4.2){const k=(t-2.8)/1.4;P.position.set(U.TX-.4-k*2.2,D+.1+7.6+.07,0);P.rotation.y=-Math.PI/2;u.run=.3}
 else{if(!L.inS){L.inS=1;u.run=0;try{SND.pick()}catch(_){}}P.visible=false}
 /* العدّ التنازلي، وبعدين الانطلاق */
 const n=t<4.6?'':t<5.6?'3':t<6.6?'2':t<7.6?'1':tl('انطلاق!','Liftoff!');if(cd&&cd.textContent!==n){cd.textContent=n;if(n)try{tone(n.length>2?880:520,n.length>2?1200:520,.18,.2,'square')}catch(_){}}
 if(t>4.6&&t<7.6)shipFlame(S,.15+.1*Math.sin(t*20));
 if(t>=7.6){const k=t-7.6;if(!L.go){L.go=1;try{play('missile',.9,.7);SND.boom()}catch(_){}}for(const a of U.arms)a.rotation.y=Math.min(1.2,k*1.5);shipFlame(S,1);
  S.position.y=U.deck+Math.pow(k,2.2)*3.2;S.rotation.y+=dt*.3;
  if(Math.random()<dt*40){const pf=new THREE.Mesh(new THREE.SphereGeometry(rnd(.5,1.1),6,5),new THREE.MeshBasicMaterial({color:0xdddddd,transparent:true,opacity:.7,depthWrite:false}));pf.position.set(rnd(-1.5,1.5),U.deck+.4,rnd(-1.5,1.5));pf.userData.v=rnd(2,4);T.pad.add(pf);(L.pf=L.pf||[]).push(pf)}}
 for(const pf of L.pf||[]){const a=Math.atan2(pf.position.x,pf.position.z);pf.position.x+=Math.sin(a)*pf.userData.v*dt;pf.position.z+=Math.cos(a)*pf.userData.v*dt;pf.scale.multiplyScalar(1+dt*.9);pf.material.opacity=Math.max(0,pf.material.opacity-dt*.25)}
 /* الكاميرا: لقطة للمنصة، وبعدين بتلحق المركبة لفوق باتجاه القمر */
 const sy=T.padY+S.position.y,a=.9+t*.08,r=t<7.6?27-Math.min(5,t*.7):22+Math.min(14,(t-7.6)*3);
 c.position.set(Math.sin(a)*r,t<7.6?T.padY+6+Math.min(3,t*.4):Math.max(T.padY+9,sy-8),Math.cos(a)*r);c.lookAt(0,t<7.6?T.padY+4.5:sy+4+Math.min(20,(t-7.6)*3),0);
 if(t>11.5&&!L.out){L.out=1;const f=document.createElement('div');f.id='twfade';document.body.appendChild(f);requestAnimationFrame(()=>f.classList.add('on'));setTimeout(()=>{if(TWS===T)twEnd()},900)}
 if(t>14)twEnd()}
/* بعد مشهد الإطلاق: منكمّل بالرحلة بين الكواكب للقمر (نفس رحلة المركبة الموجودة)، والمركبة طالعة من مكان المقاتل */
function twToSpace(){hide();const f=$('twfade');try{evStart();const E=EV;if(!E||E.k!=='ship'){openPortal();return}E.m.position.set(P.position.x,0,P.position.z);evBoard();E.pk=2;sty('perk','display','none');toast(tl('الوجهة: القمر 🌕','Destination: the Moon 🌕'),3000)}catch(e){console.warn(e);openPortal()}
 if(f){f.classList.remove('on');setTimeout(()=>f.remove(),900)}}
