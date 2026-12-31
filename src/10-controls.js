/* ===== التحكم ===== */
addEventListener('keydown',e=>{K[e.key.toLowerCase()]=true;if(e.key===' ')e.preventDefault()});addEventListener('keyup',e=>{K[e.key.toLowerCase()]=false});
addEventListener('blur',()=>{for(const k in K)K[k]=false;fb=false});
document.addEventListener('visibilitychange',()=>{if(AC)document.hidden?AC.suspend():AC.resume();
 /* موسيقى المقدمة: لما تسكّر الشاشة أو تطلع من اللعبة بتوقف، وإلا بتضل بشاشة القفل وكبستها بتفتح برنامج تاني */
 try{if(document.hidden)bgAudio(true);else bgAudio(false)}catch(e){}});
/* الآيفون بيخلّي المشغّل بشاشة القفل حتى لو الموسيقى موقّفة: منفرّغ ملف الموسيقى ومنسكّر جلسة الصوت لحتى يختفي المشغّل كلّياً */
function bgAudio(off){if(off){if(!IMUS.paused)IMUS._bg=1;IMUS.pause();if(IMUS.getAttribute('src')){IMUS.removeAttribute('src');IMUS.load()}
  try{if(navigator.mediaSession){navigator.mediaSession.metadata=null;navigator.mediaSession.playbackState='none'}}catch(e){}try{if(navigator.audioSession)navigator.audioSession.type='auto'}catch(e){}return}
 try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}if(!IMUS.getAttribute('src')){IMUS.src='sfx/intro.mp3?v=3';IMUS.preload='none'}
 if(IMUS._bg){IMUS._bg=0;if(state==='menu'&&!muted)introMusic(true)}}
addEventListener('pagehide',()=>{try{bgAudio(true);if(AC)AC.suspend()}catch(e){}});
addEventListener('blur',()=>{if(document.hidden)try{bgAudio(true)}catch(e){}});
let jx=0,jy=0,jid=null;const joy=$('joy');
joy.addEventListener('pointerdown',e=>{jid=e.pointerId;joy.setPointerCapture(jid);jm(e)});
joy.addEventListener('pointermove',e=>{if(e.pointerId===jid)jm(e)});
function jm(e){const r=joy.getBoundingClientRect(),k=r.width?r.width/130:1;let dx=(e.clientX-r.left)/k-65,dy=(e.clientY-r.top)/k-65;const l=Math.hypot(dx,dy),m=55;if(l>m){dx*=m/l;dy*=m/l}
 jx=dx/m;jy=dy/m;$('kn').style.transform='translate('+dx+'px,'+dy+'px)'}
const je=e=>{if(e.pointerId===jid){jid=null;jx=jy=0;$('kn').style.transform=''}};joy.addEventListener('pointerup',je);joy.addEventListener('pointercancel',je);
const f=$('fire');f.addEventListener('pointerdown',e=>{fb=true;f.setPointerCapture(e.pointerId)});f.addEventListener('pointerup',()=>fb=false);f.addEventListener('pointercancel',()=>fb=false);
addEventListener('contextmenu',e=>e.preventDefault());
/* وضعيات المقاتل: قفز، جلوس، انبطاح */
function setSt(n){if(state!=='play'||P.userData.swim)return;const u=P.userData;u.st=u.st===n?0:n;if(P.position.y>.05)u.st=0;SND.step();toast(['وقوف',ico('crouch')+' جلوس: أبطأ وأصعب تنصاب',ico('prone')+' انبطاح: زحف بطيء وأصعب كتير تنصاب'][u.st]);hud()}
/* ===== تسلّق الجدران: قرّب من جدار عالي ووجهك عليه واضغط «قفز».
   الجدران العادية ثانية، والسور ثانيتين وانت مكشوف للحراس (طريق تالت للاقتحام غير الباب والإلهاء) ===== */
const CLIMB_T=1.5,CLIMB_FORT=2.6,CLIMB_RISE=.784; /* سرعة طلوع حركة Mixamo بالمتر/ثانية */
/* حركتين من Mixamo: «Climbing Up Wall» للطلوع، و«Climbing To Top» للطلعة فوق الحافة.
   حركة الحافة فيها مسار الورك (قديش بيطلع وقديش بيتقدم)، فاللعبة بتمشي المقاتل عليه بالضبط.
   منستعمل قطعتها من 0.4 لـ 3.3 ثانية (قبلها تحضير وبعدها وقفة).
   الجدار العادي أسرع، والسور أبطأ ومكشوف أكتر */
const CT0=.4,CT1=3.3,CL_SPD={wall:{up:1.8,top:2.3,turn:.35,down:2},fort:{up:1.8,top:2.2,turn:.38,down:2}};
/* النزلة: بيلفّ وجهه عالجدار وبيتدلّى من الحافة (الإيدين عالحافة = القدمين أوطى منها بـ 2 متر)،
   وبعدين «Climbing Down Wall» من النقطة يلي بتناسب هالعلو لحدّ ما يوقف عالأرض */
const HANG=2.03;
function rootAt(R,t){let i=1;while(i<R.length-1&&R[i][0]<t)i++;const a=R[i-1],b=R[i],e=Math.min(1,Math.max(0,(t-a[0])/((b[0]-a[0])||1)));return[a[1]+(b[1]-a[1])*e,a[2]+(b[2]-a[2])*e]}
function climbSpot(){if(state!=='play'||P.userData.swim||P.userData.climb||P.position.y>.01||P.userData.st===2)return null;
 const p=P.position,fx0=Math.sin(P.rotation.y),fz0=Math.cos(P.rotation.y);let best=null,bd=.8;
 for(const o of cov){if(o.low||o.r||o===BASE_COV||Math.min(o.hx,o.hz)*2>1.3)continue;const ax=o.hx<o.hz, /* بنقطع الجدار عرضياً */
  sd=(ax?Math.sign(p.x-o.x):Math.sign(p.z-o.z))||1,gap=ax?Math.abs(p.x-o.x)-o.hx:Math.abs(p.z-o.z)-o.hz,lat=ax?Math.abs(p.z-o.z)-o.hz:Math.abs(p.x-o.x)-o.hx;
  if(gap>bd||gap<-.05||lat>-.3)continue;if((ax?-sd*fx0:-sd*fz0)<.45)continue; /* لازم يكون وجهه عالجدار */
  bd=gap;best={o,ax,sd}}
 return best}
function startClimb(c){const o=c.o,u=P.userData,p=P.position,fort=!!o.fort,h=o.h||(fort?FH:2.6),th=c.ax?o.hx:o.hz,mid=c.ax?o.x:o.z;
 P.rotation.y=c.ax?Math.atan2(-c.sd,0):Math.atan2(0,-c.sd);
 const a=mid+c.sd*(th+.5),b=mid-c.sd*(th+BODY+.15),edge=mid+c.sd*th,lx=Math.cos(P.rotation.y),lz=-Math.sin(P.rotation.y),L=c.ax?p.z:p.x;
 /* مكان الإيدين عحافة الجدار: الشمال (+x المحلي) واليمين */
 const hand=k=>c.ax?new THREE.Vector3(edge+lx*k*.27,h+.03,L+lz*k*.27):new THREE.Vector3(L+lx*k*.27,h+.03,edge+lz*k*.27);
 u.climb={t:0,dur:fort?CLIMB_FORT:CLIMB_T,h,ax:c.ax,a,b,step:0,hands:[hand(1),hand(-1)]};
 const S=u.sol,R=CLIPS.ClimbTop&&CLIPS.ClimbTop.root;
 if(S&&S.A.Climb&&S.A.ClimbTop&&R){const sp=CL_SPD[fort?'fort':'wall'],r0=rootAt(R,CT0),r1=rootAt(R,CT1),dy=r1[0]-r0[0],df=r1[1]-r0[1],pre=Math.max(0,h-dy);
  Object.assign(u.climb,{mode:'anim',ph:pre>0?'up':'top',mid,th,pre,sy:(h-pre)/dy,sf:Math.abs(mid-a)/df,dir:-c.sd,r0,R,sp,tt:CT0,dt0:0});
  S.A.Climb.reset();S.A.Climb.play();S.A.Climb.setEffectiveWeight(0);S.A.Climb.timeScale=sp.up;
  S.A.ClimbTop.stop();if(pre<=0){S.A.ClimbTop.reset();S.A.ClimbTop.time=CT0;S.A.ClimbTop.timeScale=sp.top;S.A.ClimbTop.play()}}
 u.st=0;u.gun.visible=false;u.flash.visible=false;pjv=0;covered=false;SND.step();hud()}
function climbUpdate(dt){const u=P.userData,c=u.climb,p=P.position;if(c.mode==='anim')return climbAnim(dt);c.t+=dt;const k=Math.min(1,c.t/c.dur),set=v=>{if(c.ax)p.x=v;else p.z=v};
 if(k<.72){const e=k/.72;set(c.a);p.y=c.h*e*e*(3-2*e);if((c.step-=dt)<=0){SND.step();c.step=c.dur*.18}}      /* طلوع: إيد ورا إيد */
 else if(k<.88){const e=(k-.72)/.16;set(c.a+(c.b-c.a)*e);p.y=c.h+.18*Math.sin(Math.PI*e)}                   /* فوق الحافة */
 else{const e=(k-.88)/.12;set(c.b);p.y=c.h*(1-e*e)}                                                          /* نزلة عالجهة التانية */
 if(k>=1){p.y=0;u.climb=null;u.gun.visible=true;push(p,BODY);SND.land();hud()}}
let climbHint=false;function climbUI(){const on=!!climbSpot(),el=$('bJump').querySelector('small');if(el&&el.textContent!==(on?'تسلّق':'قفز'))el.textContent=on?'تسلّق':'قفز';
 if(on&&!climbHint){climbHint=true;toast('🧗 اضغط «تسلّق» لتطلع عالجدار')}}
/* رفع السلاح حوالين المسكة الخلفية (مش حوالين أوله)، لحتى ما ينزل الأخمص بالأرض */
const _tq=new THREE.Quaternion(),_tp=new THREE.Vector3(),_tr=new THREE.Vector3(),_tx=new THREE.Vector3(1,0,0),_tx2=new THREE.Vector3();
function tuckGun(u){const g=u.gun;if(!u.gunBase)u.gunBase=g.position.clone();const q=u.guns[u.w],gp=u.sol&&u.sol.grip[u.w];
 _tp.set(0,0,0);if(q){_tp.copy(q.position);if(gp)_tp.add(_tr.copy(gp[0]).applyQuaternion(q.quaternion))}
 const a=-(u.tuck||0)*([.95,.95,0][u.w]||0); /* القاذف طويل وعالكتف: ما منرفعه، بس منقرّبه لجسمه */g.rotation.x=a;_tq.setFromAxisAngle(_tx,a);g.position.copy(u.gunBase).add(_tp).sub(_tr.copy(_tp).applyQuaternion(_tq));/* وبيقرّبه لجسمه (لورا بالعالم، مش بإطار الجسم يلي بيميل وقت الجلوس)، والقاذف بيرفعه شوي */
 const t=u.tuck||0;if(t>.001&&g.parent){g.parent.updateMatrixWorld();
  /* الأب معكوس (scale -1)، فمنحوّل الإزاحة نقطتين بنقطتين بدل الدوران */
  g.parent.getWorldPosition(_tp);_tr.copy(_tp).add(_tx2.set(-Math.sin(P.rotation.y)*.38*t,(u.w===2?.42:0)*t,-Math.cos(P.rotation.y)*.38*t));
  g.parent.worldToLocal(_tp);g.parent.worldToLocal(_tr);g.position.add(_tr.sub(_tp))}}
function climbAnim(dt){const u=P.userData,c=u.climb,p=P.position,S=u.sol,set=v=>{if(c.ax)p.x=v;else p.z=v};c.t+=dt;
 if(c.ph==='up'){set(c.a);p.y=Math.min(c.pre,p.y+CLIMB_RISE*c.sp.up*dt);if((c.step-=dt)<=0){SND.step();c.step=.32/c.sp.up}
  if(p.y>=c.pre){c.ph='top';if(S){S.A.ClimbTop.reset();S.A.ClimbTop.time=CT0;S.A.ClimbTop.timeScale=c.sp.top;S.A.ClimbTop.play()}}}
 else if(c.ph==='top'){c.tt=Math.min(CT1,c.tt+dt*c.sp.top);const r=rootAt(c.R,c.tt);p.y=c.pre+(r[0]-c.r0[0])*c.sy;set(c.a+c.dir*(r[1]-c.r0[1])*c.sf);
  if((c.step-=dt)<=0){SND.step();c.step=.5/c.sp.top}
  if(c.tt>=CT1){c.top=c.ax?p.x:p.z;const D=CLIPS.ClimbDown&&CLIPS.ClimbDown.root;
   if(S&&S.A.ClimbDown&&D){const end=D[D.length-1][1],y0=Math.max(0,c.h-HANG);
    /* الحركة كاملة من أولها، وطلعتها منضغطة لتناسب علو التدلّي لهالجدار */
    Object.assign(c,{ph:'turn',dt0:0,D,dend:end,dsc:y0/((D[0][1]-end)||1),dt1:0,y0,r0y:P.rotation.y,hang:c.mid+c.dir*(c.th+.55)});
    S.A.ClimbDown.reset();S.A.ClimbDown.time=c.dt1;S.A.ClimbDown.timeScale=0;S.A.ClimbDown.play()}
   else{c.ph='drop';c.dt0=0}}}
 else if(c.ph==='turn'){c.dt0+=dt;const e=Math.min(1,c.dt0/c.sp.turn),s=e*e*(3-2*e);P.rotation.y=c.r0y+Math.PI*s;
  set(c.top+(c.hang-c.top)*s);p.y=c.h+(c.y0-c.h)*e*e;
  if(e>=1){c.ph='down';c.dd=c.dt1;if(S)S.A.ClimbDown.timeScale=c.sp.down;SND.step()}}
 else if(c.ph==='down'){c.dd=Math.min(c.D[c.D.length-1][0],c.dd+dt*c.sp.down);const r=rootAt(c.D,c.dd);p.y=Math.max(0,Math.min(c.y0,(r[0]-c.dend)*c.dsc));set(c.hang);
  if((c.step-=dt)<=0){SND.step();c.step=.4/c.sp.down}
  if(c.dd>=c.D[c.D.length-1][0]){p.y=0;u.climb=null;u.gun.visible=true;if(S){S.A.ClimbTop.stop();S.A.ClimbDown.stop()}push(p,BODY);SND.land();hud()}}
 else{c.dt0+=dt;const e=Math.min(1,c.dt0/.38);set(c.top+(c.b-c.top)*Math.min(1,e*1.6));p.y=c.h*(1-e*e);
  if(e>=1){p.y=0;u.climb=null;u.gun.visible=true;if(S){S.A.ClimbTop.stop()}push(p,BODY);SND.land();hud()}}}
function hop(){if(state!=='play'||P.userData.swim)return;const u=P.userData;if(u.st===2){u.st=0;hud();return}if(P.position.y>.01||u.climb)return;{const c=climbSpot();if(c){startClimb(c);return}}u.st=0;pjv=8.2;SND.step();play('p_jump',.5,rnd(.94,1.08));hud()}
$('bJump').addEventListener('pointerdown',e=>{e.preventDefault();hop()});$('bCr').addEventListener('pointerdown',e=>{e.preventDefault();setSt(1)});$('bPr').addEventListener('pointerdown',e=>{e.preventDefault();setSt(2)});
$('scope').addEventListener('pointerdown',e=>{e.preventDefault();setScope(!SCOPE)});
addEventListener('keydown',e=>{if(e.repeat)return;const k=e.key.toLowerCase();if(k==='e')setScope(!SCOPE);if(k==='j')hop();else if(k==='c')setSt(1);else if(k==='z')setSt(2)});
function swapW(){if(state!=='play'||OWN().length<2)return;wi=nextW();fitGuns(P);if(!W[wi].zoom)setScope(false);cd=Math.min(cd,.15);SND.reload();toast(ico(W[wi].ic)+' '+W[wi].n);hud()}
/* ===== السكوب: بس مع القنّاصات. الكاميرا بتصير بعين المقاتل وبتقرّب عالهدف، وفي دايرة سودا وإشارة تصويب ===== */
let SCOPE=false,SC_T=null,SY=0,SPt=0,LTAP=0,LTX=0,LTY=0;
function setScope(v){const was=SCOPE;SCOPE=!!(v&&state==='play'&&W[wi].zoom);if(SCOPE&&!was){const t=SC_T,h=P.position;if(t){SY=Math.atan2(t.x-h.x,t.z-h.z);SPt=Math.atan2((t.y||0)+1.2-h.y-1.62,Math.max(1,dd(t,h)))}else{SY=Math.atan2(fx,fz);SPt=0}}$('scope').classList.toggle('on',SCOPE);sty('scopeov','display',SCOPE?'block':'none');
 if(SCOPE&&!SZW[wi])SZW[wi]=W[wi].zoom;cam.fov=SCOPE?55/SZW[wi]:55;cam.updateProjectionMatrix();if(SCOPE){SND.reload();txt('szl','×'+SZW[wi].toFixed(1));if(!setScope.hint){setScope.hint=1;if(tipOK('setScope.hint2'))toast('👆 اسحب عالشاشة لتصوّب · اضغط مرتين لتكبّر')}}}
/* زوم السكوب بالقرصة (وبعجلة الماوس): من ×1.5 لضعف زوم السلاح، وبينحفظ لكل سلاح */
/* ضغطتين عالشاشة: بتفتح السكوب، وإذا مفتوح بتكبّر درجة (وبعد الآخر بترجع للأول) */
function dtap(){if(state!=='play'||!W[wi].zoom)return;if(!SCOPE){setScope(1);return}const b=W[wi].zoom,c=SZW[wi]||b,L=[b,b*1.5,b*2.2],n=L.find(z=>z>c+.05)||b;scopeZoom(n/c)}
const SZW={};function scopeZoom(f){if(!SCOPE)return;const w=W[wi],z=clamp((SZW[wi]||w.zoom)*f,1.5,w.zoom*2.2);SZW[wi]=z;cam.fov=55/z;cam.updateProjectionMatrix();txt('szl','×'+z.toFixed(1))}
function scopeCam(){const h=P.position,sx=Math.sin(SY),sz=Math.cos(SY),c=Math.cos(SPt);
 cam.position.set(h.x+sx*.45,h.y+1.62,h.z+sz*.45);cam.lookAt(cam.position.x+sx*c*30,cam.position.y+Math.sin(SPt)*30,cam.position.z+sz*c*30)}
$('swap').addEventListener('pointerdown',e=>{e.preventDefault();swapW()});addEventListener('keydown',e=>{if(!e.repeat&&e.key.toLowerCase()==='q')swapW()});
$('jump').onclick=jump;$('gbomb').onclick=gateBomb;$('lure').onclick=lure;addEventListener('keydown',e=>{const k=e.key.toLowerCase();if(k==='b')gateBomb();if(k==='l')lure()});addEventListener('keydown',e=>{if(e.key===' '||e.key==='Enter')jump()});
const view=$('wrap'),pts=new Map();let pinch=0;
/* ===== الكمبيوتر: كبسة يسار = إطلاق عالعدو يلي تحت الماوس، كبسة يمين واسحب = الكاميرا ===== */
const MA={on:false,x:0,y:0};addEventListener('mousemove',e=>{MA.x=e.clientX;MA.y=e.clientY},{passive:true});
function mouseTarget(range){if(!MA.on||SCOPE)return null;let best=null,bs=150;const v=new THREE.Vector3();
 for(const e of en){if(e.hp<=0)continue;const d=dd(e.g.position,P.position);if(d>range)continue;v.copy(e.g.position);v.y+=1.1;v.project(cam);if(v.z>1)continue;
  const sx=(v.x+1)/2*innerWidth,sy=(1-v.y)/2*innerHeight,m=Math.hypot(sx-MA.x,sy-MA.y);if(m<bs&&(heliOn()||sight(P.position,e.g.position,e.wc))){bs=m;best=e}}return best}
const mUp=e=>{if(e.pointerType==='mouse'&&e.button===0&&MA.on){MA.on=false;fb=false}};
view.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'){setDesk(true);if(e.button===0){MA.on=true;MA.x=e.clientX;MA.y=e.clientY;fb=true;view.setPointerCapture(e.pointerId);return}}else if(e.pointerType==='touch')setDesk(false);/* أول إصبع بينزل = ما في ولا إصبع تاني عالشاشة: منمسح أي إصبع عالق (الجوال أحياناً ما بيبعت رفع الإصبع)، وإلا السحب بينحسب قرصة وما بتلف الكاميرا */if(e.isPrimary)pts.clear();{const t=performance.now();if(!pts.size&&t-LTAP<320&&Math.hypot(e.clientX-LTX,e.clientY-LTY)<45){LTAP=0;dtap()}else{LTAP=t;LTX=e.clientX;LTY=e.clientY}}pts.set(e.pointerId,[e.clientX,e.clientY]);view.setPointerCapture(e.pointerId);pinch=0});
view.addEventListener('pointermove',e=>{const p=pts.get(e.pointerId);if(!p)return;const dx=e.clientX-p[0],dy=e.clientY-p[1];p[0]=e.clientX;p[1]=e.clientY;
 if(pts.size===1&&SCOPE){const k=.0045/(SZW[wi]||1);SY-=dx*k;SPt=clamp(SPt-dy*k,-.6,.6)}else if(pts.size===1){CAMDT=performance.now();camYaw-=dx*.006;camPitch=clamp(camPitch+dy*.004,.1,1.35)}
 else{const [a,b]=[...pts.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinch&&d){if(SCOPE)scopeZoom(d/pinch);else camDist=clamp(camDist*pinch/d,11,30)}pinch=d}});
view.addEventListener('wheel',e=>{e.preventDefault();if(SCOPE)scopeZoom(e.deltaY<0?1.12:1/1.12);else camDist=clamp(camDist*(e.deltaY<0?.92:1.08),11,30)},{passive:false});
const ve=e=>{mUp(e);pts.delete(e.pointerId);pinch=0};for(const n of ['pointerup','pointercancel','lostpointercapture'])view.addEventListener(n,ve);
addEventListener('blur',()=>{pts.clear();MA.on=false});
for(const b of $('tools').children)b.addEventListener('pointerdown',e=>{e.preventDefault();setTool(b.dataset.t)});
addEventListener('keydown',e=>{const i='123456'.indexOf(e.key);if(i>=0&&e.key.length===1)setTool(Object.keys(TOOLS)[i])});

/* ===== التحديث ===== */
function turn(g,a,rate,dt){const d=Math.atan2(Math.sin(a-g.rotation.y),Math.cos(a-g.rotation.y));g.rotation.y+=d*Math.min(1,dt*rate)}
/* الكاميرا: تدور حول الهدف، السحب يغير الزاوية والقرص بإصبعين يغير البعد */
const CAM0={yaw:0,pitch:.82,dist:21.2};let camYaw=CAM0.yaw,camPitch=CAM0.pitch,camDist=CAM0.dist;
/* كاميرا قريبة ورا الكتف (زر 🎥): بتنحفظ، وبتبلّش أول ما المقاتل يوصل للأرض (الطيارة والمظلة بيضلّوا بالكاميرا البعيدة) */
const CAMN={dist:11,pitch:.38};let camNear=(()=>{try{return localStorage.getItem('mk_cam')==='n'}catch(e){return false}})(),camSet=false;
function camMode(){const n=camNear?CAMN:CAM0;camDist=n.dist;camPitch=n.pitch;camSet=true;const b=$('camB');if(b)b.classList.toggle('on',camNear)}
$('camB').addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();camNear=!camNear;try{localStorage.setItem('mk_cam',camNear?'n':'f')}catch(_){}
 if(state==='play')camMode();else $('camB').classList.toggle('on',camNear);toast(camNear?tl('🎥 كاميرا قريبة ورا الكتف','🎥 Close camera behind the shoulder'):tl('🎥 كاميرا بعيدة من فوق','🎥 Far camera from above'),1400)});
$('camB').classList.toggle('on',camNear);
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function orbit(x,y,z,d,pitch,yaw,lift){const h=Math.cos(pitch)*d;cam.position.set(x+Math.sin(yaw)*h,y+Math.sin(pitch)*d,z+Math.cos(yaw)*h);if(lift){const f=lift*d*.5;cam.lookAt(x-Math.sin(yaw)*f,y+lift*2.2,z-Math.cos(yaw)*f)}else cam.lookAt(x,y,z)}
function follow(){if(state==='play'&&!camSet)camMode();if(SCOPE&&state==='play')return scopeCam();orbit(P.position.x-Math.sin(camYaw)*1.5,P.position.y+.5,P.position.z-Math.cos(camYaw)*1.5,camDist*(cam.aspect>1.3&&innerHeight<600?.72:1)*(heliOn()?1.35:gliderOn()?1.6:jetOn()?2.1:tankOn()?1.3:boatOn()?1.2:1)*(1-.35*clamp((.5-camPitch)/.4,0,1)),Math.max(camPitch,.16),camYaw,clamp((.5-camPitch)/.4,0,1));if(state==='menu')cam.rotateX(-.3)} /* بشاشة البداية: المقاتل بيطلع بنص الشاشة، مش ورا كرت المهمات */ /* لما تسحب لفوق تحت الزاوية العادية، الكاميرا بتنزل ورا المقاتل وبتتطلّع لقدّام عالأفق */
function jump(){if(state==='fall')return openChute();if(state!=='drop'||jumped||!plane||plane.position.x<-30)return;jumped=true;T=0;
 P.position.set(clamp(plane.position.x,-18,18),plane.position.y-1,DZ);P.visible=true;vfall=2;windT=0;state='fall';SND.wind();toast('🪂 افتح المظلة قبل ما توصل للأرض!')}
/* توجيه بالجويستيك وقت السقوط والمظلة (ما بتقدر تنزل جوّا القلعة) */
function steer(sp,dt){let mx=jx+((K.d||K.arrowright)?1:0)-((K.a||K.arrowleft)?1:0),mz=jy+((K.s||K.arrowdown)?1:0)-((K.w||K.arrowup)?1:0);const l=Math.hypot(mx,mz);if(l<.15)return;
 if(l>1){mx/=l;mz/=l}const c=Math.cos(camYaw),s=Math.sin(camYaw),a=mx,b=mz;mx=a*c+b*s;mz=b*c-a*s;const p=P.position,nx=clamp(p.x+mx*sp*dt,-74,74),nz=clamp(p.z+mz*sp*dt,-74,74);
 if(!inFort({x:nx,z:nz})){p.x=nx;p.z=nz}turn(P,Math.atan2(mx,mz),4,dt)}
/* ===== الموت: الركب بتنطوي، وقعة لورا بعكس الطلقة، نطة خفيفة، بعدين رمشة وغيمة ===== */
function kill(g,keep){const u=g.userData,p=g.position;if(u.wear)u.wear.g.visible=false;
 g.rotation.order='YXZ';if(g!==P)g.rotation.y=Math.atan2(P.position.x-p.x,P.position.z-p.z)+rnd(-.3,.3);g.rotation.x=g.rotation.z=0;
 u.dying=true;u.ft=0;u.flash.visible=false;SND.die(g);if(g!==P){KILLS++;if(state==='play'||state==='hunt')dayAdd('kill',1);MS.kc=(MS.kc||0)+1}const an=pickDeath(g);if(an){g.rotation.y+=0;u.gun.visible=false;u.body.position.set(0,0,0);u.body.rotation.set(0,0,0)}
 dead.push({g,t:0,y:p.y,vy:0,side:rnd(-.25,.25),lift:g===P?.3:.45,keep,an,dur:an?u.sol.D.getClip().duration:0})}
function poof(x,z){spark(x,.7,z,0xf2f2f2,14,2.6,.55,2.4);spark(x,.5,z,0xb8b8b8,8,2,.5,1.8);tone(380,760,.12,.12,'sine')}
function deathUpdate(dt){for(let i=dead.length-1;i>=0;i--){const e=dead[i],g=e.g,u=g.userData,t=e.t+=dt,k=Math.min(1,dt*12);
 if(e.an){if(e.y>0){e.vy-=22*dt;e.y=Math.max(0,e.y+e.vy*dt)}g.position.y=e.y;
  if(!e.keep&&t>e.dur+.9){g.visible=Math.floor(t*12)%2===0;if(t>e.dur+1.5){poof(g.position.x,g.position.z);scene.remove(g);dead.splice(i,1)}}continue} /* الجندي الواقعي: حركة موت حقيقية من Mixamo */
 const bend=Math.min(1,t/.18),f=clamp((t-.12)/.42,0,1),fall=f*f;
 let tilt=fall*Math.PI/2;if(f>=1){const s=t-.54;tilt-=Math.max(0,Math.sin(s*14))*Math.exp(-s*6)*.22}
 g.rotation.x=-tilt;g.rotation.z=e.side*fall;
 u.legs.forEach((l,j)=>{l.hip.rotation.x+=(-.35-j*.3-l.hip.rotation.x)*k;l.knee.rotation.x+=(1.1+j*.2-l.knee.rotation.x)*k;l.ankle.rotation.x+=(.3-l.ankle.rotation.x)*k;l.hip.rotation.z=(j?1:-1)*.18*fall;l.ankle.rotation.z=0});
 u.body.position.y=-.3*bend*(1-fall);u.up.rotation.x+=(-.2*fall-u.up.rotation.x)*k;u.up.rotation.y=u.up.rotation.z=0;
 u.arms.rotation.x+=(-1.2*fall-u.arms.rotation.x)*Math.min(1,dt*8);u.arms.rotation.y=0;u.flash.visible=false;
 if(e.y>0){e.vy-=22*dt;e.y=Math.max(0,e.y+e.vy*dt)}g.position.y=e.y+e.lift*Math.sin(tilt);
 if(!e.keep&&t>1.6){g.visible=Math.floor(t*12)%2===0;if(t>2.2){poof(g.position.x,g.position.z);scene.remove(g);dead.splice(i,1)}}}}
