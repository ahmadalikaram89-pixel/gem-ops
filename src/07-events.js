/* ===== إحساس الضرب: العدو بيرتد لورا، جسمه بيميل، صوت ضربة، ولما يموت دم أكتر وهزّة خفيفة ===== */
/* صريخ الأعداء لبعض (هونيك! تخبّوا! انتبهوا جاي! قنبلة اركضوا!): صوت واحد بالمرة، وكل جملة ما بتتكرر قبل 8 ثواني */

/* ===== مركز القيادة: مكالمة لاسلكي ببداية كل مرحلة (قطع صوت بتتركّب حسب المرحلة) ===== */
const HQ={id:0,src:null,buf:{},mk:null,mkT:0,arrow:false,busy:false};
function hqLoad(n){const k=/^r_/.test(n)?n:(LANG==='en'?'en_':'ar_')+n;if(HQ.buf[k])return Promise.resolve(HQ.buf[k]);if(!AC)return Promise.resolve(null);
 return fetch('sfx/hq/'+k+'.mp3').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>new Promise((ok,no)=>AC.decodeAudioData(b,ok,no))).then(b=>HQ.buf[k]=b).catch(()=>null)}
/* الخطة حسب نوع المرحلة وهدفها */
function hqKind(m){const L=lvl(m),g=goal(m).t||'';
 if(L.op)return L.op;if(L.queen)return'queen';if(L.cboss)return'cboss';if(L.train)return'train';if(L.tower)return'roof';if(L.naval||/غرّق|Sink/i.test(g))return'naval';
 if(/ادعس|run over/i.test(g))return'truck';if(/هليكوبتر|helicopter/i.test(g))return'heli';if(/الأبراج|tower/i.test(g))return'towers';if(/مخازن|مخزن|depot/i.test(g))return'depots';
 if(/يكتشفوك|spot/i.test(g))return'stealth';if(/من أبعد|from over/i.test(g))return'snipe';if(/الزعيم|boss/i.test(g))return'boss';if(/دقايق|minute/i.test(g))return'time';
 if(/^(اقتل|Kill)/i.test(g))return/🎯/.test(g)?'kills':'weapon';return'base'}
/* صورة القائد: مرسومة مرة وحدة من موديل المقاتل (ely) مع بيريه */
function hqPortrait(){return 'sfx/hq/cmd.jpg'}
function hqCard(on,rows){const c=$('hq');if(!on){c.classList.remove('on','talk');HQ.arrow=false;return}const im=hqPortrait();
 c.innerHTML='<div class="pf" style="'+(im?'background-image:url('+im+')':'')+'">'+(im?'':'<span style="font-size:30px;line-height:56px;display:block;text-align:center">🎖️</span>')+'</div><div><div class="nm">📻 '+tl('القيادة','COMMAND')+' <span class="wv"><i></i><i></i><i></i><i></i></span></div>'+(rows?'<div class="rw">'+rows+'</div>':'')+'</div>';
 c.classList.add('on')}
function hqStop(){HQ.id++;HQ.busy=false;if(HQ.src){try{HQ.src.onended=null;HQ.src.stop()}catch(e){}HQ.src=null}hqCard(false)}
/* تشغيل القطع ورا بعض: طقّة لاسلكي، الكلام، طقّة الإغلاق */
function hqSeq(list,rows,brief){const id=++HQ.id;HQ.busy=!!brief;if(rows!==null)hqCard(true,rows);
 Promise.all(['r_on',...list,'r_off'].map(hqLoad)).then(bs=>{if(id!==HQ.id)return;const fin=()=>{if(id!==HQ.id)return;HQ.busy=false;HQ.src=null;setTimeout(()=>{if(id===HQ.id)hqCard(false)},900)};
  if(!AC||bs.slice(1,-1).every(b=>!b)){setTimeout(fin,brief?6500:2500);return}
  const step=i=>{if(id!==HQ.id)return;if(i>=bs.length)return fin();const b=bs[i];if(!b)return step(i+1);const s=AC.createBufferSource(),g=AC.createGain();s.buffer=b;g.gain.value=i&&i<bs.length-1?1.05:.5;s.connect(g);g.connect(master);
   const v=i>0&&i<bs.length-1;$('hq').classList.toggle('talk',v);s.onended=()=>setTimeout(()=>step(i+1),v?90:30);HQ.src=s;s.start()};step(0)})}
function hqBrief(){if(typeof TU!=='undefined'&&TU.on)return;const m=mission,L=lvl(m),k=hqKind(m),rep=(STARS[m]||0)>0,n=en.filter(e=>e.hp>0).length;
 const th=[];if(L.boss&&k!=='boss'&&k!=='cboss'&&k!=='queen')th.push('c_boss');if(L.ehel&&k!=='heli'&&k!=='cboss')th.push('c_heli');if(L.mines)th.push('c_mines');else if(L.tur)th.push('c_tur');if(L.camps&&k!=='depots'&&k!=='towers'&&th.length<2)th.push('c_camps');if(L.veh&&th.length<2&&k!=='truck')th.push('c_veh');
 const fort=!isTower()&&!isTrain()&&!L.naval&&base,list=rep?['p_'+k,'c_out2']:[Math.random()<.5?'c_in1':'c_in2',n<=9?'c_n1':n<=16?'c_n2':'c_n3',...th.slice(0,1),'p_'+k,'c_out2'];
 HQ.arrow=!!fort;const rows='<b>👥 '+n+'</b>'+(fort?'<b><span class="ar" id="hqa">⬆</span> <span id="hqd"></span></b>':'')+'<b>🎯 '+goal(m).t+'</b>';
 hqSeq(list,rows,true);hqMark()}
/* كلمة قصيرة من القيادة بنص المرحلة (ما بتقاطع البريفينغ) */
function hqSay(n,card){if(HQ.busy||state==='menu')return;hqSeq([n],card===false?null:'',false)}
/* إشارة حمرا فوق مركز العدو: عمود ضو ودايرة عالأرض، بتختفي لحالها */
function hqMark(){if(HQ.mk){scene.remove(HQ.mk);HQ.mk=null}if(!base||isTower()||isTrain()||lvl().naval)return;const g=new THREE.Group(),mt=c=>new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:.3,depthWrite:false,side:THREE.DoubleSide,fog:false});
 const beam=new THREE.Mesh(new THREE.CylinderGeometry(.7,.7,70,14,1,true),mt(0xff3b2f));beam.position.y=35;g.add(beam);
 const ring=new THREE.Mesh(new THREE.RingGeometry(6.4,7.2,48),mt(0xff3b2f));ring.rotation.x=-Math.PI/2;ring.position.y=.2;g.add(ring);
 g.position.set(base.position.x,0,base.position.z);scene.add(g);HQ.mk=g;HQ.mkT=24}
function hqTick(dt){{const c=$('hq');if(c.classList.contains('on')){/* بين الجويستيك وأزرار اليمين، واللمس بيمرق من خلالها */
  const jr=$('joy').getBoundingClientRect(),H=innerHeight,W=innerWidth;let L=jr.width?jr.right+8:8,Rt=W-8;
  for(const b of document.querySelectorAll('button,#fire,#jump,.btn')){if(b===c||c.contains(b))continue;const r=b.getBoundingClientRect();if(!r.width||r.bottom<H-170||r.top>H||getComputedStyle(b).visibility==='hidden')continue;const cx=(r.left+r.right)/2;if(cx>W/2&&r.left-8<Rt)Rt=r.left-8;else if(cx<=W/2&&r.right+8>L&&r.right<W/2)L=r.right+8}
  const w=Rt-L;if(w>=200){c.classList.add('fit');c.style.left=(L+w/2)+'px';c.style.maxWidth=Math.min(w,420)+'px';c.style.bottom='calc(env(safe-area-inset-bottom,0px) + 8px)'}
  else{c.classList.add('fit');c.style.left='50%';c.style.maxWidth=Math.min(W-16,420)+'px';c.style.bottom=Math.max(150,H-Math.min(jr.top||H,H-150)+8)+'px'}
  /* إذا لسا فوق أي زر ظاهر (متل زر الإنزال والمظلّة بالطول): منطلّعها فوقه */
  for(let it=0;it<4;it++){const cr=c.getBoundingClientRect();let top=null;for(const b of document.querySelectorAll('button,#fire,#jump,.btn,#joy')){if(b===c||c.contains(b))continue;const r=b.getBoundingClientRect();if(!r.width||r.top>H||getComputedStyle(b).visibility==='hidden'||getComputedStyle(b).display==='none')continue;
    if(r.right>cr.left+4&&r.left<cr.right-4&&r.bottom>cr.top+4&&r.top<cr.bottom-4)top=top==null?r.top:Math.min(top,r.top)}
   if(top==null)break;c.style.left='50%';c.style.maxWidth=Math.min(W-16,420)+'px';c.style.bottom=(H-top+8)+'px'}}}if(state==='menu'&&(HQ.src||HQ.busy))hqStop();if(HQ.mk){HQ.mkT-=dt;const a=Math.min(1,HQ.mkT/3)*(.22+.12*Math.sin(performance.now()/240));HQ.mk.children.forEach((o,i)=>o.material.opacity=Math.max(0,i?a*2:a));HQ.mk.children[1].scale.setScalar(1+.08*Math.sin(performance.now()/300));if(HQ.mkT<=0||state==='menu'){scene.remove(HQ.mk);HQ.mk=null}}
 if(HQ.arrow&&base){const a=$('hqa'),d=$('hqd');if(a){const p=P.position,dx=base.position.x-p.x,dz=base.position.z-p.z,s=Math.sin(camYaw),c=Math.cos(camYaw);a.style.transform='rotate('+Math.atan2(dx*c-dz*s,-dx*s-dz*c)+'rad)';d.textContent=Math.round(Math.hypot(dx,dz))+tl('م','m')}}
 if(state==='play'&&hp>0&&hp<MAXHP()*.3&&!MS.lowv){MS.lowv=1;hqSay('e_low')}}
const SHV={spot:['v_spot1','v_spot2'],cover:['v_cover1','v_cover2'],coming:['v_coming1','v_coming2'],down:['v_down'],run:['v_run']},SHOUTT={};let SHALL=-9;
function shout(k,p,v){const t=performance.now()/1000;if(state!=='play'||t-SHALL<(k==='run'||k==='down'?1.2:3.2)||t-(SHOUTT[k]||-99)<8)return false;const n=near(p);if(n<.12)return false;const a=SHV[k];let f=a[Math.random()*a.length|0];if(LANG==='en'&&SFX['e'+f.slice(1)])f='e'+f.slice(1);if(!SFX[f])return false;SHALL=t;SHOUTT[k]=t;play(f,(v||.95)*Math.max(.4,n),rnd(.96,1.04));return true}
let VOXT=0;function foeVox(k,p,v){if(AIT-VOXT<(k==='foe_hurt'?.45:1.6))return;const n=near(p);if(n<.08)return;VOXT=AIT;play(k,v*Math.max(.3,n),rnd(.86,1.14))}
function foeHit(e,b){play('impact',.42*Math.max(.3,near(e.g.position)),rnd(.9,1.12));if(e.hp<=0){const q=en.find(q=>q!==e&&q.hp>0&&dd(q.g.position,e.g.position)<18);if(q)setTimeout(()=>shout('down',q.g.position),450)}if(e.hp>0&&Math.random()<.6)foeVox('foe_hurt',e.g.position,.7);const u=e.g.userData;u.hitT=.2;
 if(e.boss||e.wc||e.courier||e.fly)return;const l=Math.hypot(b.vx,b.vz)||1,q=e.g.position;q.x+=b.vx/l*.16;q.z+=b.vz/l*.16;push(q,BODY);e.cd=Math.max(e.cd,.22);
 if(e.hp<=0){spark(q.x,1.2,q.z,0x7a1410,12,3.2,.55,1.3);spark(q.x,.3,q.z,0x9a8a70,6,2,.5,1.4);shakeT=Math.max(shakeT||0,.08)}}
function foeFlash(e,on){const so=e.g.userData.sol;if(!so||!!e.fon===on)return;e.fon=on;so.m.traverse(o=>{if(!o.isMesh)return;if(on){o.userData.m0=o.material;o.material=flashMat(o.material)}else if(o.userData.m0){o.material=o.userData.m0;o.userData.m0=null}})}
function flashTick(dt){for(const e of en)if(e.fl>0){e.fl-=dt;if(e.fl<=0)foeFlash(e,false)}}
/* شاشة سودا بتختفي بالتدريج عند بداية المرحلة */
function fadeIn(){const f=$('fade');if(!f)return;f.classList.add('on');void f.offsetWidth;requestAnimationFrame(()=>requestAnimationFrame(()=>f.classList.remove('on')))}

/* ===== إحساس الطخ ===== */
const FXL=[],FXV=new THREE.Vector3();let KICK=0,LHP=null,HURTA=0,HDI=0;
function dmgNum(x,y,z,txt,cls){const fx=$('fx');if(!fx)return;let d=FXL.find(o=>!o.on);if(!d){if(FXL.length>24)return;d={el:document.createElement('div')};fx.appendChild(d.el);FXL.push(d)}
 d.on=1;d.t=0;d.x=x+rnd(-.25,.25);d.y=y;d.z=z+rnd(-.25,.25);d.el.className='dn'+(cls?' '+cls:'');d.el.textContent=txt;d.el.style.display=''}
function hurtDir(vx,vz){const y=camYaw,fx_=-Math.sin(y),fz_=-Math.cos(y),rx=Math.cos(y),rz=-Math.sin(y),sx=-vx,sz=-vz,a=Math.atan2(sx*rx+sz*rz,sx*fx_+sz*fz_);
 const el=document.querySelectorAll('#fx .hd')[HDI++%3];if(!el)return;el.style.transform='rotate('+a+'rad)';el.style.transition='none';el.style.opacity=1;el._t=.9}
let OBJS='',OBJT=0;
/* لوحة المهمة بتصغر لحالها بعد كم ثانية لحتى ما تغطّي الشوفة، وبتكبر لما تتغيّر المهمة أو لما تكبس عليها */
/* شرط فتح المرحلة الجاية: بيضل ظاهر بلوحة المهمة مع العدّاد، لحتى ما يتفاجأ اللاعب بآخر المرحلة إنو لازم يعيدها */
let REQT=0;function reqTick(dt){const r=$('req');if(!r)return;if((REQT-=dt)>0)return;REQT=.4;
 const on=mission>=2&&(state==='play'||state==='hunt')&&!isTower()&&!isTrain()&&!TW&&TOP<=mission;let g=null;try{g=on&&goal(mission)}catch(e){}
 if(!g){r.classList.add('off');return}r.classList.remove('off');const [[ok,,h,w]]=reqRows(mission);r.classList.toggle('ok',ok);
 r.querySelector('.rt').textContent=(ok?'✅ ':'🔓 ')+tl('لتفتح المرحلة الجاية: ','To unlock the next level: ')+g.t;r.querySelector('.rn').textContent=w>1?Math.min(h,w)+'/'+w:(ok?'✓':'');r.dataset.i=ok?'✅':'🔓'}
function objTick(dt){reqTick(dt);const o=$('obj');if(!o)return;const sig=($('on').textContent+'|'+$('side').textContent+'|'+(($('req')||{}).className||'')).replace(/[\d٠-٩\/·.%]+/g,'');if(sig!==OBJS){OBJS=sig;OBJT=7}OBJT-=dt;o.classList.toggle('mini',OBJT<=0)}
function fxTick(dt){gunFxTick(dt);objTick(dt);const W_=innerWidth,H_=innerHeight,play=state!=='menu'&&state!=='over';if(state!=='play'){sty('chopB','display','none');sty('fireB','display','none')}
 for(const d of FXL){if(!d.on)continue;d.t+=dt;const k=d.t/.8;if(k>=1||!play){d.on=0;d.el.style.display='none';continue}
  FXV.set(d.x,d.y+k*1.1,d.z).project(cam);if(FXV.z>1){d.el.style.display='none';continue}d.el.style.display='';
  const sc=k<.15?1.5-k/.15*.5:1;d.el.style.transform='translate('+((FXV.x+1)/2*W_)+'px,'+((1-FXV.y)/2*H_)+'px) translate(-50%,-50%) scale('+sc+')';d.el.style.opacity=k<.6?1:1-(k-.6)/.4}
 if(LHP!=null&&hp<LHP-.5&&play){HURTA=Math.min(1,HURTA+.25+(LHP-hp)/MAXHP()*2);buzz(Math.min(120,30+(LHP-hp)*3|0))}LHP=hp;
 HURTA=Math.max(0,HURTA-dt*1.6);const low=play&&hp>0&&hp<MAXHP()*.3?.35+.25*Math.sin(performance.now()/180):0,v=$('hurtv');if(v)v.style.opacity=Math.max(HURTA,low).toFixed(2);
 for(const el of document.querySelectorAll('#fx .hd'))if(el._t>0){el._t-=dt;el.style.opacity=Math.max(0,Math.min(1,el._t/.5)).toFixed(2)}}
/* رجّة الشاشة وارتداد السلاح: بتنزاح الكاميرا شوي قبل الرسم وبترجع بعده */
const CSV=new THREE.Vector3(),CSQ=new THREE.Quaternion();
function camFx(dt){CSV.copy(cam.position);CSQ.copy(cam.quaternion);let on=false;
 if(shakeT>0){shakeT=Math.max(0,shakeT-dt);const a=Math.min(.6,shakeT)*.55;cam.position.x+=(Math.random()-.5)*a;cam.position.y+=(Math.random()-.5)*a;cam.position.z+=(Math.random()-.5)*a;on=true}
 if(KICK>0){KICK=Math.max(0,KICK-dt*KICK*14-dt*.2);cam.translateZ(KICK*(SCOPE?0:1));cam.rotateX(KICK*(SCOPE?.05:.025));on=true}return on}
function camFxEnd(){cam.position.copy(CSV);cam.quaternion.copy(CSQ)}

/* ===== الإخلاء اللايف (من المرحلة 22): مركبة بتجي تاخدك وبتوصّلك عالمقر الجديد بلا قطع ولا شاشة سودا =====
   هليكوبتر (الافتراضي)، شاحنة (كل تالت مرحلة)، أو قارب (من ساحل لساحل). المرحلة الجاية بتنبنى وإنت جوّا الغيم/الغبرة/الضباب */
let EV=null,EVF={a:0,to:0,c:'255,255,255'};
const evacOK=()=>mission>=22&&mission<LV.length&&!TW&&!isTower()&&!isTrain()&&!LV[mission].tower&&!LV[mission].train;
function evKind(){if(mission===99)return'ship';const nt=themeOf(mission+1);if(curTh==='coast'&&SEAM.boat)return'boat';if(mission%3===1&&curTh!=='moon'&&nt!=='moon'&&TRUCK&&evLane())return'truck';return'heli'}
/* ممر فاضي للشاحنة من طرف الخريطة الجنوبي لساحة الإنزال */
function evLane(){for(let i=0;i<23;i++){const x=(i%2?-1:1)*Math.ceil(i/2)*2;if(Array.from({length:23},(_,k)=>24+k*2).every(z=>!cov.some(o=>!o.low&&inside(o,x,z,2.2))))return{x,z:26}}return null}
const BOAT_SPOT=()=>{const z0=clamp(P.position.z,-20,40),ok=z=>!inShip(59,z,6)&&!(PIER&&z>PIER.z0-8&&z<PIER.z1+8)&&!cov.some(c=>!c.low&&inside(c,59.5,z,2.5));
 for(let i=0;i<24;i++){const z=clamp(z0+(i%2?-1:1)*Math.ceil(i/2)*4,-40,60);if(curTh==='coast'&&ok(z))return{x:59.5,z}}return{x:59.5,z:PIER?PIER.z0-12:30}}; /* مكان القارب: أقرب نقطة فاضية بالبحر */
function evSpot(){const p=P.position;for(let r=6;r<44;r+=2)for(let k=0;k<12;k++){const a=k*Math.PI/6,x=p.x+Math.sin(a)*r,z=p.z+Math.cos(a)*r;
  if(Math.abs(x)>44||Math.abs(z)>44||inFort({x,z})||Math.hypot(x,z+30)<12||(curTh==='coast'&&(x>50||z>50)))continue;if(!cov.some(o=>!o.low&&inside(o,x,z,4.2)))return{x,z}}return{x:0,z:14}}
function evSmoke(x,z){EXP.push({o:sprite(smokeTex,0,x+rnd(-.3,.3),.5,z+rnd(-.3,.3),new THREE.Color(.25,.95,.35)),k:'smoke',t:0,life:rnd(2.4,3.4),s0:.8,s1:rnd(3,4.5),vy:rnd(1.2,2.2),vx:rnd(-.4,.4),vz:rnd(-.4,.4),a:.8})}
/* ===== من المرحلة 99 للمرحلة 100: رحلة طويلة (حوالي دقيقة ونص): المركبة بتطلع من برج الانطلاق، بتمرق بين الغيم، بتودّع الأرض،
   بتمرق جنب محطة فضائية، بتلفّ بين كويكبات، بتمرق جنب الكواكب، وبتنزل عالقمر ===== */
/* صور الكواكب (space/) بتتحمّل بس بالمرحلة 99 */
let SPT=null;
function spaceLoad(){if(SPT)return;SPT={};const L=new THREE.TextureLoader();for(const n of ['earth','clouds','venus','neptune','mercury'])SPT[n]=L.load('space/'+n+'.jpg',t=>{if(n!=='clouds')t.encoding=THREE.sRGBEncoding});
 SPT.moon=L.load('space/moon.webp',t=>{t.encoding=THREE.sRGBEncoding});}
function shipModel(){const g=new THREE.Group(),Wm=new THREE.MeshPhongMaterial({color:0xe9edf2,shininess:60}),Dm=new THREE.MeshPhongMaterial({color:0x2a3140,shininess:40}),Gm=new THREE.MeshPhongMaterial({color:0xd8a531,shininess:80}),Rm=new THREE.MeshPhongMaterial({color:0xc8322a,shininess:50});
 const add=(ge,mt,x,y,z)=>{const o=new THREE.Mesh(ge,mt);o.position.set(x,y,z);o.castShadow=true;g.add(o);return o};
 add(new THREE.CylinderGeometry(1.1,1.35,6,24),Wm,0,4.2,0);add(new THREE.ConeGeometry(1.1,2.8,24),Wm,0,8.6,0);
 add(new THREE.CylinderGeometry(1.16,1.16,.45,24),Gm,0,6.4,0);add(new THREE.CylinderGeometry(1.39,1.39,.35,24),Rm,0,2.1,0);
 const win=add(new THREE.SphereGeometry(.45,16,10),new THREE.MeshPhongMaterial({color:0x5fc8ff,emissive:0x1a4a70,shininess:100}),0,7,1.02);win.scale.z=.45;
 for(let k=0;k<3;k++){const a=k*Math.PI*2/3,s=Math.sin(a),c=Math.cos(a);const f=add(new THREE.BoxGeometry(.2,2.8,1.7),Rm,s*1.55,1.4,c*1.55);f.rotation.y=a;
  const ft=add(new THREE.CylinderGeometry(.32,.4,.18,12),Dm,s*2.1,.09,c*2.1);ft.userData.k=1;
  add(new THREE.CylinderGeometry(.32,.5,.9,14),Dm,s*.55,.75,c*.55)}
 const fm=new THREE.MeshBasicMaterial({color:0xffa53a,transparent:true,opacity:.9,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}),fi=new THREE.MeshBasicMaterial({color:0xfff3c0,transparent:true,opacity:.95,blending:THREE.AdditiveBlending,depthWrite:false,fog:false});
 const fl=[];for(let k=0;k<3;k++){const a=k*Math.PI*2/3,o=new THREE.Group();o.position.set(Math.sin(a)*.55,.3,Math.cos(a)*.55);const c1=new THREE.Mesh(new THREE.ConeGeometry(.5,3.2,14,1,true),fm);c1.rotation.x=Math.PI;c1.position.y=-1.6;o.add(c1);
  const c2=new THREE.Mesh(new THREE.ConeGeometry(.26,1.8,10,1,true),fi);c2.rotation.x=Math.PI;c2.position.y=-.9;o.add(c2);o.visible=false;g.add(o);fl.push(o)}
 g.userData.fl=fl;return g}
function shipFlame(m,th){for(const o of m.userData.fl||[]){o.visible=th>.03;o.scale.set(.7+th*.4,(.4+th*1.2)*rnd(.82,1.18),.7+th*.4)}}
function shipSpot(){for(let r=0;r<30;r+=2)for(let k=0;k<12;k++){const a=k*Math.PI/6,x=Math.sin(a)*r,z=26+Math.cos(a)*r*.6;if(free(x,z,3)&&!cov.some(o=>inside(o,x,z,3)))return{x,z}}return{x:0,z:26}}
/* المشهد: غيم تحت 175 متر (بالليل غيم غامق ونجوم من الأول)، الأرض بغيمها، كواكب حقيقية، والقمر فوق */
function spaceBuild(E){const m=E.m,o=m.position,G=new THREE.Group();scene.add(G);spaceLoad();const nt=WX==='night',D={G,cl:[],nt,fog:[scene.fog.near,scene.fog.far],bg:scene.background.getHex()};
 const cm=new THREE.SpriteMaterial({map:smokeTex,color:nt?0x5a6478:0xffffff,transparent:true,opacity:nt?.7:.92,depthWrite:false,fog:false});
 for(let i=0;i<70;i++){const s=new THREE.Sprite(cm);const a=Math.random()*6.28,r=rnd(6,55);s.position.set(o.x+Math.sin(a)*r,rnd(45,175),o.z+Math.cos(a)*r);const k=rnd(18,38);s.scale.set(k,k*.6,1);G.add(s);D.cl.push(s)}
 const N=1800,pos=new Float32Array(N*3);for(let i=0;i<N;i++){const u=Math.random()*2-1,a=Math.random()*6.28,r=Math.sqrt(1-u*u);pos[i*3]=r*Math.cos(a)*1400;pos[i*3+1]=u*1400;pos[i*3+2]=r*Math.sin(a)*1400}
 const sg=new THREE.BufferGeometry();sg.setAttribute('position',new THREE.BufferAttribute(pos,3));D.st=new THREE.Points(sg,new THREE.PointsMaterial({color:0xffffff,size:2.2,sizeAttenuation:false,transparent:true,opacity:0,fog:false,depthWrite:false}));G.add(D.st);
 const lt=new THREE.DirectionalLight(0xfff4e0,1.25);lt.position.set(o.x+800,o.y+900,o.z+600);lt.target.position.copy(o);G.add(lt,lt.target);G.add(new THREE.AmbientLight(0x30364a,.5));
 const pl=(r,t,col,x,y,z)=>{const p=new THREE.Mesh(new THREE.SphereGeometry(r,48,32),new THREE.MeshLambertMaterial({map:SPT[t]||null,color:SPT[t]?0xffffff:col,fog:false}));p.position.set(o.x+x,y,o.z+z);p.rotation.y=Math.random()*6;G.add(p);return p};
 /* الأرض بتبيّن عالجنب وانت طالع، وفوقها طبقة غيم بتلف */
 D.earth=pl(260,'earth',0x2f62b8,-560,420,-620);D.earth.rotation.z=.35;
 D.ecl=new THREE.Mesh(new THREE.SphereGeometry(233,48,32),new THREE.MeshLambertMaterial({color:0xffffff,alphaMap:SPT.clouds||null,transparent:true,opacity:SPT.clouds?1:0,depthWrite:false,fog:false}));D.earth.add(D.ecl);
 pl(60,'venus',0xd88a3a,-260,2700,-520);pl(40,'mercury',0x9a9590,300,3200,-380);
 const sat=pl(90,'neptune',0x3f6fd9,320,3900,-700);const ring=new THREE.Mesh(new THREE.RingGeometry(78,118,64),new THREE.MeshLambertMaterial({color:0xa9c3e8,side:THREE.DoubleSide,transparent:true,opacity:.45,fog:false}));ring.rotation.x=-Math.PI/2+.45;sat.add(ring);
 if(SPT.moon&&SPT.moon.image){D.moon=new THREE.Sprite(new THREE.SpriteMaterial({map:SPT.moon,fog:false,depthWrite:false}));D.moon.scale.set(700,700,1);D.moon.position.set(o.x,5200,o.z-260);G.add(D.moon)}
 else D.moon=pl(350,'mercury',0xbfbfbf,0,5200,-260);
 /* محطة فضائية عالجنب (علو 900) */
 {const st=new THREE.Group(),mw=new THREE.MeshLambertMaterial({color:0xd9dde3,fog:false}),pn=new THREE.MeshLambertMaterial({color:0x1f3f8a,emissive:0x0a1430,fog:false});
  const b=new THREE.Mesh(new THREE.CylinderGeometry(3,3,26,16),mw);b.rotation.z=Math.PI/2;st.add(b);const tr=new THREE.Mesh(new THREE.BoxGeometry(70,1.2,1.2),mw);st.add(tr);
  for(const x of [-30,-18,18,30])for(const z of [-1,1]){const q=new THREE.Mesh(new THREE.BoxGeometry(10,.2,16),pn);q.position.set(x,0,z*9);st.add(q)}
  const rg=new THREE.Mesh(new THREE.TorusGeometry(12,1.4,8,32),mw);rg.rotation.y=Math.PI/2;st.add(rg);st.position.set(o.x-45,1060,o.z-210);st.scale.setScalar(2.4);st.rotation.set(.3,.6,.1);G.add(st);D.stn=st}
 /* حزام كويكبات (علو 1700–2400): صخور بتلف حوالين طريق المركبة */
 {const N=420,rk=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,0),new THREE.MeshLambertMaterial({color:0x8a7f72,fog:false}),N),m4=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler();D.ast=[];
  for(let i=0;i<N;i++){const big=i%23===0,a=Math.random()*6.283,r=big?rnd(35,90):rnd(8,60),s=big?rnd(9,14):rnd(1,4.5);D.ast.push({x:o.x+Math.sin(a)*r,y:rnd(1700,2400),z:o.z+Math.cos(a)*r,s,rx:rnd(0,6),ry:rnd(0,6),w:rnd(-.6,.6)})}
  D.rk=rk;rk.frustumCulled=false;rk.instanceMatrix.setUsage(THREE.DynamicDrawUsage);G.add(rk);D.m4=m4;D.q=q;D.e=e;D.ast.forEach((k,i)=>{m4.compose(new THREE.Vector3(k.x,k.y,k.z),q,new THREE.Vector3(k.s,k.s*.8,k.s));rk.setMatrixAt(i,m4)})}
 cam.far=9000;cam.updateProjectionMatrix();scene.fog.near=8000;scene.fog.far=9000;E.D=D;E.A=0;E.vz=0;E.msg=0}
/* أحداث الرحلة: رسائل، الكويكبات بتلف والمركبة بتتمايل بينهن، المحطة بتلف */
function twSpaceFx(E,D,m,dt){const A=E.A,ms=[[60,'🔥 انطلقنا! الوجهة: القمر 🌕','🔥 Liftoff! Destination: the Moon 🌕'],[380,'🌍 ودّع الأرض...','🌍 Say goodbye to Earth...'],[820,'🛰️ محطة فضائية قدّامنا!','🛰️ Space station ahead!'],
 [1600,'☄️ حزام كويكبات! المركبة عم تلفّ بيناتهن','☄️ Asteroid belt! The ship weaves between them'],[2550,'✨ مرقنا الكويكبات','✨ Through the asteroids'],[3300,'🪐 الكواكب حوالينا','🪐 Planets all around us'],[4300,'🌕 القمر قرّب... جهّز حالك للهبوط','🌕 The Moon is close... get ready to land']];
 if(E.msg<ms.length&&A>=ms[E.msg][0]){const q=ms[E.msg++];toast(tl(q[1],q[2]),3200);
  if(E.msg===3&&D.stn){/* المحطة بتطلع قدّام الكاميرا، عالجنب، لحتى تمرق المركبة جنبها */const dx=m.position.x-cam.position.x,dz=m.position.z-cam.position.z,l=Math.hypot(dx,dz)||1;D.stn.position.set(m.position.x+dx/l*260-dz/l*95,m.position.y+260,m.position.z+dz/l*260+dx/l*95)}}
 if(D.stn)D.stn.rotation.y+=dt*.05;
 const o=E.o,inB=A>1550&&A<2550,sw=inB?Math.sin(T*.9)*4+Math.sin(T*2.3)*1.2:0;m.position.x+=(o.x+sw-m.position.x)*Math.min(1,dt*2);m.rotation.z=inB?-Math.cos(T*.9)*.25:m.rotation.z*.95;
 if(D.rk&&A>1300&&A<2800){for(let i=0;i<D.ast.length;i++){const k=D.ast[i];k.rx+=k.w*dt;k.ry+=k.w*.7*dt;D.e.set(k.rx,k.ry,0);D.q.setFromEuler(D.e);D.m4.compose(_av.set(k.x,k.y,k.z),D.q,_as.set(k.s,k.s*.8,k.s));D.rk.setMatrixAt(i,D.m4)}D.rk.instanceMatrix.needsUpdate=true}}
const _av=new THREE.Vector3(),_as=new THREE.Vector3();
function spaceClear(E){const D=E.D;if(!D)return;scene.remove(D.G);scene.fog.near=D.fog[0];scene.fog.far=D.fog[1];scene.background.setHex(D.bg);cam.far=300;cam.updateProjectionMatrix();E.D=null}
const _sc=new THREE.Color(),SKYS=[[0,0x8ec5ee],[160,0x5b8fd6],[300,0x1a2a5c],[460,0x04060f]],SKYN=[[0,0x24334f],[160,0x141d33],[300,0x080c1a],[460,0x03040b]];
function shipRide(E,dt){const m=E.m,o=E.o;T+=dt;if(!E.D)spaceBuild(E);const D=E.D;
 const top=D.moon.position.y-350-14;let v=T<1.2?0:Math.min(62,1+Math.pow(T-1.2,2)*5);if(E.A<190)v=Math.min(v,30); /* بين الغيم أبطأ لحتى يبين المشهد */if(E.A>1600&&E.A<2500)v=Math.min(v,40); /* بين الكويكبات أبطأ */const rem=top-E.A;if(rem<400)v=Math.max(10,v*rem/400);E.A=Math.min(top,E.A+v*dt);
 twSpaceFx(E,D,m,dt);
m.position.y=o.y+E.A;m.rotation.y+=dt*.25;shipFlame(m,T<1.2?.35+T*.3:1);
 if(T<2&&Math.random()<dt*40)spark(m.position.x+rnd(-3,3),.3,m.position.z+rnd(-3,3),DCOL[curTh]||0xa89878,3,5,1.2,.8);
 /* لون السما حسب العلو */const SK=D.nt?SKYN:SKYS;let c0=SK[0],c1=SK[SK.length-1];for(let i=0;i<SK.length-1;i++)if(E.A>=SK[i][0]&&E.A<SK[i+1][0]){c0=SK[i];c1=SK[i+1];break}D.earth.visible=E.A>230;if(D.ecl)D.ecl.rotation.y+=dt*.02;D.earth.rotation.y+=dt*.008;
 const kk=E.A>=SK[SK.length-1][0]?1:(E.A-c0[0])/(c1[0]-c0[0]);scene.background.setHex(c0[1]).lerp(_sc.setHex(c1[1]),kk);
 D.st.position.copy(m.position);D.st.material.opacity=D.nt?Math.min(1,.55+E.A/400):Math.max(0,Math.min(1,(E.A-240)/200));
 /* الكاميرا: ورا المركبة وتحتها شوي، وكل ما تقرّب عالقمر بتتطلّع لفوق */
 const up=Math.max(0,Math.min(1,(E.A-(top-900))/700)),cd=T<2?14+T*3:20+Math.sin(T*.11)*4,yw=.35+Math.sin(T*.07)*.9; /* الكاميرا بتلف ببطء حوالين المركبة لحتى تتغيّر اللقطة بالرحلة الطويلة */
 cam.position.set(m.position.x+Math.sin(yw)*cd,m.position.y+2-up*10+Math.sin(T*.6)*.6+Math.sin(T*.05)*4,m.position.z+Math.cos(yw)*cd);
 cam.lookAt(m.position.x,m.position.y+5+up*60,m.position.z-up*20);engineVol(.3,1+Math.min(.4,T*.04));
 if(E.A>=top-40&&!E.fade){E.fade=1;EVF.c='0,0,0';EVF.to=1}
 if(E.fade&&EVF.a>.97&&!E.swap){E.swap=1;spaceClear(E);state='adwait';CG.ad('midgame',()=>evSwap())}}
function evStart(){if(EV)return;const k=evKind();let m,s,from;
 if(k==='heli'){m=makeHeli();s=evSpot();const a=Math.atan2(s.x,s.z+30);from={x:s.x+Math.sin(a)*70,y:42,z:s.z+Math.cos(a)*70};m.position.set(from.x,from.y,from.z);m.rotation.set(0,Math.atan2(-(s.z-from.z),s.x-from.x),0)}
 else if(k==='ship'){spaceLoad();m=shipModel();s=evSpot();from={x:s.x,y:75,z:s.z};m.position.set(from.x,from.y,from.z)}
 else if(k==='truck'){m=TRUCK.clone();s=evLane();from={x:s.x,y:0,z:78};m.position.set(s.x,0,78);m.rotation.y=Math.PI}
 else{m=SEAM.boat.clone();s=BOAT_SPOT();from={x:98,y:-.35,z:s.z};m.position.set(98,-.35,s.z);m.rotation.y=-Math.PI/2}
 if(k==='heli')setTimeout(()=>{if(EV&&EV.k==='heli'&&state!=='evac')lzWave(EV)},1500);
 scene.add(m);const mk=new THREE.Mesh(new THREE.CylinderGeometry(1.1,1.1,9,20,1,true),new THREE.MeshBasicMaterial({color:0x5dff8a,transparent:true,opacity:.18,depthWrite:false,side:THREE.DoubleSide}));
 mk.position.set(s.x+(k==='boat'?-4:0),4.5,s.z);scene.add(mk);EV={k,m,s,from,ph:'in',t:0,mk,sm:0,hold:k==='heli'?20:0};
 hqStop();toast(tl(k==='ship'?'📻 القيادة: مركبة فضائية نازلة لعندك! روح عالدخان الأخضر، الوجهة: القمر 🌕':k==='heli'?'📻 القيادة: الهليكوبتر جايتك! روح عالدخان الأخضر':k==='truck'?'📻 القيادة: الشاحنة جايتك! روح عالدخان الأخضر':'📻 القيادة: القارب جايك عالشط! روح عالدخان الأخضر',
  k==='ship'?'📻 HQ: A spaceship is landing for you! Head for the green smoke. Destination: the Moon 🌕':k==='heli'?'📻 HQ: Helicopter inbound! Head for the green smoke':k==='truck'?'📻 HQ: Truck inbound! Head for the green smoke':'📻 HQ: Boat inbound to the shore! Head for the green smoke'),4500);play('alert',.6)}
function evClear(){if(!EV)return;if(EV.m&&EV.m!==plane)scene.remove(EV.m);if(EV.mk)scene.remove(EV.mk);EV=null}
function evPos(k,s){return k==='ship'?{x:s.x,y:0,z:s.z}:k==='heli'?{x:s.x,y:1.25,z:s.z}:k==='truck'?{x:s.x,y:0,z:s.z}:{x:s.x,y:-.35,z:s.z}}
/* المركبة بتوصل وبتستنّاك؛ بتركب لما تقرّب منها */
function evTick(dt){const E=EV;if(!E)return;E.t+=dt;const m=E.m;
 if(E.mk){E.mk.material.opacity=.12+.1*Math.abs(Math.sin(E.t*3));if((E.sm-=dt)<=0){E.sm=.22;evSmoke(E.s.x+(E.k==='boat'?-4:0),E.s.z)}}
 if(E.k==='heli'&&m.userData.ro)spinHeli(m,dt);
 if(E.ph==='hold'){const ok=state==='play'||state==='portal';if(ok)E.hold-=dt;m.position.y=16+Math.sin(E.t*1.3)*.5;m.rotation.z=Math.sin(E.t*.9)*.05;const c=Math.ceil(E.hold);
  if(c!==E.hc&&(c%5===0||c<=3)&&c>0){E.hc=c;toast(tl('🚁 اصمد '+c+' ثانية لحتى تنزل الهليكوبتر','🚁 Hold on '+c+' more seconds until the chopper lands'),1400)}
  if(E.hold<=10&&!E.w2){E.w2=1;lzWave(E)}if(E.hold<=0){E.hold=0;E.ph='in';E.t=0;E.from={x:m.position.x,y:m.position.y,z:m.position.z};toast(tl('🚁 الهليكوبتر نازلة! روح عالدخان','🚁 The chopper is landing! Get to the smoke'),2200)}}
 if(E.ph==='in'){const to0=evPos(E.k,E.s),to=E.hold>0?{x:to0.x,y:16,z:to0.z}:to0,L=E.k==='heli'?7:E.k==='truck'?7.5:6,k=Math.min(1,E.t/L),e=1-Math.pow(1-k,3);
  m.position.set(E.from.x+(to.x-E.from.x)*e,E.from.y+(to.y-E.from.y)*(E.k==='heli'?Math.pow(e,1.6):e),E.from.z+(to.z-E.from.z)*e);
  if(E.k==='heli'){m.rotation.z=(1-k)*.12;if(m.position.y<6&&Math.random()<dt*14)spark(m.position.x+rnd(-4,4),.2,m.position.z+rnd(-4,4),DCOL[curTh]||0xa89878,2,4,.8,.5)}
  if(E.k==='ship'){shipFlame(m,.25+.6*(1-k));m.rotation.y+=dt*.3;if(m.position.y<8&&Math.random()<dt*30)spark(m.position.x+rnd(-4,4),.2,m.position.z+rnd(-4,4),DCOL[curTh]||0xa89878,3,5,1,.7)}
  if(E.k==='truck'&&Math.random()<dt*10)spark(m.position.x+rnd(-1,1),.3,m.position.z+2.5,DCOL[curTh]||0xa89878,2,2,.9,.4);
  if(E.k==='boat'&&Math.random()<dt*12)spark(m.position.x+3,.1,m.position.z+rnd(-1,1),0xe8f4ff,2,3,.5,.3);
  if(k>=1){if(E.hold>0){E.ph='hold';E.t=0;E.hc=0;play('alert',.6)}else{E.ph='wait';toast(tl('✅ وصلت! اركب','✅ It\'s here! Get in'))}}}
 if(E.k==='ship'&&E.ph==='wait')shipFlame(m,0);
 if(E.ph==='wait'&&(state==='play'||state==='portal'||state==='hunt')&&!P.userData.climb&&P.position.y<1.5&&!(CAR&&CAR.on)&&!heliOn()&&!jetOn()&&!tankOn()&&!horseOn()&&!boatOn()){
  const d=Math.hypot(P.position.x-m.position.x,P.position.z-m.position.z);if(d<(E.k==='boat'?5:4.2))evBoard()}}
function evBoard(){const E=EV;setScope(false);hide();state='evac';T=0;E.ph='out';E.t=0;E.pk=1;pkShow(()=>{E.pk=2});P.visible=false;P.userData.swim=false;if(E.mk){scene.remove(E.mk);E.mk=null}
 E.o={x:E.m.position.x,y:E.m.position.y,z:E.m.position.z,h:E.m.rotation.y};E.swap=0;document.body.classList.add('cine');sty('tools','display','none');
 try{engineStart(E.k==='heli'?'heli':E.k==='ship'?'jet':E.k)}catch(e){}SND.pick&&SND.pick();toast(E.k==='ship'?tl('🚀 انطلاق! الوجهة: القمر 🌕','🚀 Liftoff! Destination: the Moon 🌕'):tl('🚀 يلّا عالمقر الجديد!','🚀 Off to the next enemy base!'))}
/* الرحلة: المركبة بتطلع والكاميرا بتلحقها، وبنص الغيم بتنبنى المرحلة الجاية */
function evRide(dt){const E=EV,m=E.m,o=E.o;
 if(E.pk===1){if(E.k==='heli')spinHeli(m,dt);orbit(m.position.x,m.position.y+1,m.position.z,15,.32,camYaw);return} /* ناطر تختار كرت */
 if(E.k==='truck')return chaseRide(E,dt);if(E.k==='ship')return shipRide(E,dt);T+=dt;let cx,cy,cz,d=22,pi=.32,yw=camYaw;
 if(E.k==='heli'){spinHeli(m,dt);const up=Math.max(0,T-.8),fw=Math.max(0,T-1.8),dir=Math.atan2(o.z+30,o.x)||0;
  m.position.y=o.y+Math.min(48,up*up*3.2);const sp=Math.min(26,fw*9);m.position.x+=Math.cos(dir)*sp*dt;m.position.z+=Math.sin(dir)*sp*dt;
  m.rotation.y+=(Math.atan2(-Math.sin(dir),Math.cos(dir))-m.rotation.y)*Math.min(1,dt*1.5);m.rotation.z=-Math.min(.22,fw*.08);
  yw=Math.atan2(-Math.cos(dir),-Math.sin(dir))+.6;cx=m.position.x;cy=m.position.y;cz=m.position.z;d=20+T*1.5;pi=.18;
  if(T>3.2)EVF.c='255,255,255'}
 else{const sp=Math.min(E.k==='truck'?24:30,T*7);if(E.k==='truck'){m.position.z+=sp*dt;m.rotation.y+=(0-m.rotation.y)*Math.min(1,dt*2);if(Math.random()<dt*24)spark(m.position.x+rnd(-1.4,1.4),.3,m.position.z-2.8,DCOL[curTh]||0xa89878,3,3,1.1,.6);EVF.c='196,170,128'}
  else{m.position.x+=sp*dt;m.rotation.y+=(Math.PI/2-m.rotation.y)*Math.min(1,dt*2);m.position.y=-.35+Math.sin(T*9)*.05;if(Math.random()<dt*30)spark(m.position.x-3,.1,m.position.z+rnd(-1.2,1.2),0xf2f8ff,3,4,.6,.35);EVF.c='226,236,244'}
  cx=m.position.x;cy=m.position.y+1.2;cz=m.position.z;yw=E.k==='truck'?Math.PI*1.0+.5:-Math.PI/2+.5;d=16;pi=.3}
 orbit(cx,cy,cz,d,pi,yw);engineVol(.25,1+Math.min(.3,T*.05));
 if(T>3.6)EVF.to=1;if(T>5.1&&!E.swap){E.swap=1;state='adwait';CG.ad('midgame',()=>evSwap())}}
/* بنص الغيم: منبني المرحلة الجاية، ومنحطّ المركبة نفسها بأوّلها */
function evSwap(){const E=EV;let m=E.m;EV=null;mission++;UNL=false;window.NODROP=E.k==='truck'||E.k==='ship';try{startMission(true)}finally{window.NODROP=0}
 if(E.k==='boat'&&curTh!=='coast'){scene.remove(m);m=makeHeli();E.k='heli'} /* المرحلة الجاية ما فيها بحر: بتكمّل بالهليكوبتر بعد الضباب */
 if(E.k==='heli'){if(plane)scene.remove(plane);m.userData.props=[];m.position.set(-48,55,DZ);m.rotation.set(0,0,0);scene.add(m);plane=m;try{engineStart('heli')}catch(e){}}
 else{if(plane){scene.remove(plane);plane=null}engineStop();const L=E.k==='ship'?shipSpot():E.k==='truck'?evLane()||{x:0,z:26}:BOAT_SPOT();
  scene.add(m);const from=E.k==='ship'?{x:L.x,y:70,z:L.z}:E.k==='truck'?{x:L.x,y:0,z:80}:{x:100,y:-.35,z:L.z};m.position.set(from.x,from.y,from.z);if(E.k!=='ship')m.rotation.y=E.k==='truck'?Math.PI:-Math.PI/2;
  EV={k:E.k,m,s:L,from,ph:'arr',t:0};state='evin';T=0;P.visible=false;P.position.set(L.x,0,L.z);try{engineStart(E.k==='ship'?'jet':E.k)}catch(e){}}
 EVF.to=0;document.body.classList.remove('cine')}
/* الوصول بالشاحنة أو القارب: بتنزل قدّام القاعدة الجديدة وبتكمّل */
function evArrive(dt){const E=EV,m=E.m;T+=dt;const to=evPos(E.k,E.s),L=5.5,k=Math.min(1,T/L),e=1-Math.pow(1-k,2.4);
 if(E.k==='ship'){const L2=8,k2=Math.min(1,T/L2),e2=1-Math.pow(1-k2,2.2);m.position.set(to.x,E.from.y*(1-e2),to.z);m.rotation.y+=dt*.3*(1-k2);shipFlame(m,k2<1?.3+.7*(1-k2):0);
  if(m.position.y<10&&k2<1&&Math.random()<dt*30)spark(m.position.x+rnd(-4,4),.2,m.position.z+rnd(-4,4),0xc8c8c8,3,5,1.2,.9);
  orbit(m.position.x,m.position.y+4,m.position.z,20-k2*4,.22+k2*.1,.5);engineVol(.3*(1-k2*.7),1);
  if(k2>=1){const q={x:to.x+3.6,y:0,z:to.z+1.5};push(q,BODY);P.position.set(q.x,0,q.z);P.rotation.y=Math.PI;P.visible=true;jumped=true;state='play';sty('jump','display','none');engineStop();E.ph='go';E.t=0;
   toast(tl('🌕 هبطت عالقمر! المعركة الأخيرة','🌕 You landed on the Moon! The final battle'),3500);follow()}return}
 m.position.x=E.from.x+(to.x-E.from.x)*e;m.position.z=E.from.z+(to.z-E.from.z)*e;
 if(E.k==='truck'){if(Math.random()<dt*20*(1-k))spark(m.position.x+rnd(-1.4,1.4),.3,m.position.z+2.8,DCOL[curTh]||0xa89878,3,3,1,.6)}else{m.position.y=-.35+Math.sin(T*9)*.05*(1-k);if(Math.random()<dt*24*(1-k))spark(m.position.x+3,.1,m.position.z+rnd(-1,1),0xf2f8ff,3,4,.6,.35)}
 orbit(m.position.x,1.2,m.position.z,15-k*3,.32,E.k==='truck'?.5:-Math.PI/2-.5+Math.PI);engineVol(.25*(1-k*.6),1);
 if(k>=1){const side=E.k==='truck'?{x:to.x+3.2,z:to.z-2.6}:{x:53.5,z:to.z};const q={x:side.x,y:0,z:side.z};push(q,BODY);P.position.set(q.x,0,q.z);P.rotation.y=Math.PI;P.visible=true;
  jumped=true;state='play';sty('jump','display','none');engineStop();E.ph='go';E.t=0;toast('🎯 '+NAMES[(mission-1)%3]);follow()}}
/* بعد ما تنزل: المركبة بترجع من مطرح ما إجت */
function evLeave(dt){const E=EV;if(!E||E.ph!=='go')return;E.t+=dt;const m=E.m,sp=Math.min(20,E.t*5);
 if(E.k==='ship'){if(E.t>2){m.position.y+=Math.min(40,(E.t-2)*(E.t-2)*4)*dt;shipFlame(m,1)}} else if(E.k==='truck'){m.position.z+=sp*.7*dt} /* بترجع لورا */else{m.rotation.y+=(Math.PI/2-m.rotation.y)*Math.min(1,dt*1.2);m.position.x+=sp*dt}
 if(E.t>7){scene.remove(m);EV=null}}
/* طبقة الغيم/الغبرة يلي بتغطّي الشاشة وقت تبديل المرحلة */
function evFog(dt){const f=EVF;f.a+=(f.to-f.a)*Math.min(1,dt*(f.to?2.6:1.4));if(Math.abs(f.to-f.a)<.003)f.a=f.to;const el=$('evfog');if(!el)return;
 if(f.a<.004){if(el.style.display!=='none')el.style.display='none';return}el.style.display='block';el.style.opacity=f.a.toFixed(3);
 el.style.background='radial-gradient(ellipse at 50% 55%,rgba('+f.c+',1) 0%,rgba('+f.c+',.97) 55%,rgba('+f.c+',.9) 100%)'}
/* ===== بعد المرحلة 21: كروت قدرات، أعداء جداد (درع، درون، مدرّعة)، وغارة جوية ===== */
['perk','evfog'].forEach(id=>{const el=document.getElementById(id);if(el)document.body.appendChild(el)}); /* لازم يكونوا مباشرة تحت body لحتى ما يختفوا مع الواجهة */
var PK;try{PK=JSON.parse(localStorage.getItem('mk_pk')||'{}')}catch(e){PK={}}PK=PK||{};
const pkSave=()=>{try{localStorage.setItem('mk_pk',JSON.stringify(PK))}catch(e){}};
const PKS=[{k:'dmg',e:'💥',n:['طلقة أقوى','Harder hits'],d:['+12% ضرر','+12% damage'],max:3},
 {k:'arm',e:'🛡️',n:['جلد أقسى','Tough skin'],d:['ضرر أقل عليك 8%','Take 8% less damage'],max:3},
 {k:'spd',e:'🏃',n:['رجلين خفاف','Light feet'],d:['+6% سرعة','+6% speed'],max:3},
 {k:'hp',e:'❤️',n:['قلب أسد','Lionheart'],d:['+15 صحة','+15 max health'],max:3},
 {k:'gren',e:'💣',n:['جعبة قنابل','Grenade belt'],d:['+1 قنبلة كل مرحلة','+1 grenade per level'],max:2},
 {k:'reg',e:'🩹',n:['شفا سريع','Fast healing'],d:['صحتك بترجع لحالها شوي شوي','Slowly regain health'],max:3},
 {k:'air',e:'✈️',n:['غارة جوية','Airstrike'],d:['زر غارة جوية مرة كل مرحلة','An airstrike button once per level'],max:2},
 {k:'inc',e:'🔥',n:['طلقات حارقة','Incendiary rounds'],d:['العدو يلي بتصيبه بيولّع شوي','Enemies you hit catch fire'],max:2},
 {k:'crawl',e:'🐍',n:['زحف سريع','Fast crawl'],d:['+40% سرعة وإنت منبطح','+40% speed while prone'],max:2},
 {k:'cash',e:'💵',n:['صيّاد غنايم','Loot hunter'],d:['+15% مصاري من الفوز','+15% cash from wins'],max:3}];
const pkM=(k,f)=>1+f*(PK[k]||0);
function pkShow(done){const pool=PKS.filter(p=>(PK[p.k]||0)<p.max);if(!pool.length)return done();const pick=[];while(pick.length<3&&pool.length)pick.push(pool.splice(Math.floor(Math.random()*pool.length),1)[0]);
 const el=$('perk');el.innerHTML='<h3>'+tl('🃏 اختار قدرة جديدة','🃏 Pick a new ability')+'</h3><div class="pkr">'+pick.map((p,i)=>{const l=PK[p.k]||0;return'<button data-i="'+i+'"><i>'+p.e+'</i><b>'+tl(p.n[0],p.n[1])+'</b><small>'+tl(p.d[0],p.d[1])+'</small><u>'+'●'.repeat(l+1)+'○'.repeat(p.max-l-1)+'</u></button>'}).join('')+'</div>';
 el.style.display='flex';el.querySelectorAll('button').forEach(b=>b.addEventListener('pointerdown',ev=>{ev.preventDefault();ev.stopPropagation();if(el.style.display==='none')return;const p=pick[+b.dataset.i];PK[p.k]=(PK[p.k]||0)+1;pkSave();el.style.display='none';
  SND.pick&&SND.pick();toast(p.e+' '+tl(p.n[0],p.n[1])+' · '+tl(p.d[0],p.d[1]),2600);done()}))}
/* الغارة الجوية: 6 انفجارات على أكبر تجمّع أعداء قريب منك */
let AIRN=0;
{const b=document.createElement('button');b.id='airB';b.style.cssText='display:none;position:fixed;left:18px;bottom:190px;width:62px;height:62px;border-radius:50%;border:2px solid #ffcf4a;background:rgba(40,30,10,.78);color:#fff;font:800 15px system-ui;z-index:30;touch-action:none';
 document.body.appendChild(b);b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();airStrike()})}
function airUI(){const on=state==='play'&&AIRN>0&&mission>=22;const b=$('airB');if(!b)return;b.style.display=on?'block':'none';if(on)b.textContent='✈️'+AIRN}
function airStrike(){if(state!=='play'||AIRN<=0)return;let best=null,bn=0;for(const e of en){if(e.hp<=0)continue;const q=e.g.position;if(dd(q,P.position)>55)continue;let n=0;for(const o of en)if(o.hp>0&&dd(o.g.position,q)<7)n++;if(n>bn){bn=n;best=q}}
 for(const a of APCS)if(a.hp>0&&dd(a.m.position,P.position)<55&&bn<3){best=a.m.position;bn=3}
 if(!best&&base&&base.hp>0)best=base.position;if(!best){toast(tl('✈️ ما في هدف قريب للغارة','✈️ No target close enough'));return}
 AIRN--;airUI();const t={x:best.x,z:best.z},a=Math.random()*6.28,ux=Math.sin(a),uz=Math.cos(a);play('missile',.9,.8);shakeT=Math.max(shakeT,.3);toast(tl('✈️ غارة جوية جاية!','✈️ Airstrike inbound!'),2000);
 for(let i=0;i<6;i++)setTimeout(()=>{if(state!=='play'&&state!=='hunt')return;const k=(i-2.5)*2.6,p={x:t.x+ux*k+rnd(-.8,.8),y:.5,z:t.z+uz*k+rnd(-.8,.8)};airBlast(p,true,{air:1});shakeT=Math.max(shakeT,.4)},700+i*150);
 setTimeout(airReinf,6500)}
/* بعد غارتك، العدو بيبعت دعم: 3 أو 4 عساكر بيوصلو ركض من طرف الساحة (لحتى الغارة ما تخلّص المرحلة لحالها) */
function airReinf(){if(state!=='play'||!base)return;const n=mission>=60?4:3,a=Math.random()*6.28;let k=0;
 for(let i=0;i<24&&k<n;i++){const b=a+i*.3,r=22+(i%3)*3,x=clamp(P.position.x+Math.sin(b)*r,-60,60),z=clamp(P.position.z+Math.cos(b)*r,-60,40);if(!free(x,z,.8))continue;spawnEnemy('rush');const e=en[en.length-1];e.g.position.set(x,0,z);e.spot=1;k++}
 if(k)toast(tl('📢 العدو بعت دعم بعد الغارة!','📢 The enemy sent backup after the airstrike!'),2600)}
/* عسكري الدرع: الرصاص من قدّام ما بيأثّر فيه، لفّ عليه أو ارميله قنبلة */
const SHG=new THREE.BoxGeometry(.9,1.25,.08),SHM=new THREE.MeshLambertMaterial({color:0x3c4048}),SHW=new THREE.MeshBasicMaterial({color:0x9fd8ff,transparent:true,opacity:.55});
let SHL=[],DRN=[],APCS=[],SHHINT=0,APHINT=0;
function shieldOn(e){const g=new THREE.Group();g.add(new THREE.Mesh(SHG,SHM));const w=new THREE.Mesh(new THREE.BoxGeometry(.5,.14,.1),SHW);w.position.set(0,.38,.02);g.add(w);scene.add(g);e.shd=g;SHL.push(e)}
function shBlock(e,b,p){if(!e.shd||!e.shd.visible)return false;const r=e.g.rotation.y,fx=Math.sin(r),fz=Math.cos(r),l=Math.hypot(b.vx,b.vz)||1;if((b.vx*fx+b.vz*fz)/l>-.35)return false;
 spark(p.x,1.2,p.z,0xcfe6ff,6,3,.3);SND.wall(near(p));if(!SHHINT&&b.team){SHHINT=1;toast(tl('🛡️ معه درع! لفّ عليه من الجنب أو ارميله قنبلة','🛡️ He has a shield! Flank him or use a grenade'),3500)}return true}
/* درون الاستطلاع: إذا شافك بينادي كل الأعداء عليك */
function droneMake(x,z){const g=new THREE.Group(),dk=lam(0x23262b);bx(.9,.22,.9,dk,0,0,0,g);for(const [a,c] of [[1,1],[1,-1],[-1,1],[-1,-1]]){bx(.7,.06,.08,dk,a*.4,0,c*.4,g).rotation.y=a*c*.78;const r=cyl(.32,.32,.02,0x111111,a*.62,.12,c*.62,g);r.userData.rot=1}
 const eye=new THREE.Mesh(new THREE.SphereGeometry(.12,8,6),new THREE.MeshBasicMaterial({color:0x44ff66}));eye.position.set(0,-.15,.42);g.add(eye);g.position.set(x,6.5,z);scene.add(g);DRN.push({g,eye,hp:4+ML()/5,ax:x,az:z,a:Math.random()*6.28,s:0,al:0,dead:0,t:0})}
/* المدرّعة: رشاش، والرصاص ما بيخرقها: بدها قنبلة أو قاذف أو دبابة */
function apcMake(){const m=jeepModel();const t=new THREE.Group();bx(1.5,.5,1.5,lam(0x3a4030),0,0,0,t);const gun=cyl(.07,.07,1.6,0x151515,0,.05,.9,t);gun.rotation.x=Math.PI/2;bx(1.9,.6,.12,lam(0x30352a),0,-.1,.8,t);t.position.y=1.75;m.add(t);
 const a=Math.random()*6.28,R=24;m.position.set(Math.sin(a)*R,0,-30+Math.cos(a)*R);scene.add(m);APCS.push({m,t,hp:34+ML()*.6,a,R,dir:Math.random()<.5?1:-1,cd:rnd(1.5,3),bn:0,bt:0,dead:0});}
function nxSetup(){GRN.max=3+(PK.gren||0);GRN.n=GRN.max;AIRN=mission>=22?(PK.air||0):0;airUI();
 if(mission<22||isTower()||isTrain())return nx2Setup();const m=mission,cand=en.filter(e=>!e.boss&&!e.queen&&(e.kind==='field'||e.kind==='rush'||e.kind==='yard'));
 for(let i=0;i<Math.min(m>=40?5:3,1+Math.floor((m-22)/12))&&cand.length;i++){const e=cand.splice(Math.floor(Math.random()*cand.length),1)[0];shieldOn(e);e.hp*=1.3}
 if(m>=24){const n=m>=70?3:m>=40?2:1;for(let i=0;i<n;i++){const a=Math.random()*6.28;droneMake(Math.sin(a)*14,-24+Math.cos(a)*10)}}
 if(m>=27)for(let i=0;i<(m>=80?3:m>=45?2:1);i++)apcMake();nx2Setup()}
function nxClear(){for(const e of SHL)if(e.shd)scene.remove(e.shd);SHL=[];for(const d of DRN)scene.remove(d.g);DRN=[];for(const a of APCS)scene.remove(a.m);APCS=[];const b=$('airB');if(b)b.style.display='none';nx2Clear()}
function nxBul(b,p){for(const d of DOGS)if(!d.dead&&p.y<1.5&&Math.hypot(p.x-d.g.position.x,p.z-d.g.position.z)<.75){d.hp-=b.wi===4?99:b.d;if(b.team&&PK.inc)d.hp-=.4*PK.inc;spark(p.x,.7,p.z,0x8a1c14,5,2,.3);SND.flesh(near(p));return true}
 for(const d of DRN)if(!d.dead&&Math.hypot(p.x-d.g.position.x,p.z-d.g.position.z)<1.2&&Math.abs(p.y-d.g.position.y)<2.4){d.hp-=b.wi===4?99:b.d;spark(p.x,d.g.position.y,p.z,0xffcc66,5,2,.3);SND.wall(near(p));return true}
 for(const a of APCS)if(!a.dead&&p.y<2.8&&Math.hypot(p.x-a.m.position.x,p.z-a.m.position.z)<2.1){if(b.wi===4)a.hp-=14*dmgM();else{spark(p.x,p.y,p.z,0xffdd88,4,2,.25);if(!APHINT){APHINT=1;toast(tl('🚙 المدرّعة ما بيخرقها الرصاص · قنبلة أو قاذف أو دبابة','🚙 Bullets bounce off the armored car · use a grenade, rocket or tank'),3500)}}SND.wall(near(p));return true}
 return false}
function nxBlast(x,z,r,dm){if(FV.rg&&!FV.rg.open&&Math.hypot(x,z+43)<r+1.5)rgOpen();for(const d of DOGS)if(!d.dead&&Math.hypot(x-d.g.position.x,z-d.g.position.z)<r)d.hp-=dm;for(const a of APCS)if(!a.dead&&Math.hypot(x-a.m.position.x,z-a.m.position.z)<r+1.5)a.hp-=dm;for(const d of DRN)if(!d.dead&&Math.hypot(x-d.g.position.x,z-d.g.position.z)<r&&d.g.position.y<9)d.hp-=dm}
function nxTarget(){let best=null,bd=30;for(const d of DOGS){if(d.dead)continue;const q=d.g.position,dist=dd(q,P.position);if(dist<bd&&sight(P.position,q)){bd=dist;best={pos:q,skip:null,vy:(.6-1.35)/Math.max(1,dist)*34}}}for(const d of DRN){if(d.dead)continue;const q=d.g.position,dist=dd(q,P.position);if(dist<bd){bd=dist;best={pos:q,skip:null,vy:(q.y-1.1)/Math.max(1,dist)*34}}}
 for(const a of APCS){if(a.dead)continue;const q=a.m.position,dist=dd(q,P.position);if(dist<bd&&sight(P.position,q)){bd=dist;best={pos:q,skip:null,vy:0}}}return best}
function nxTick(dt){nx2Tick(dt);if(PK.reg&&hp>0&&hp<MAXHP())hp=Math.min(MAXHP(),hp+.5*PK.reg*dt);airUI();
 for(const e of SHL){const g=e.shd;if(!g)continue;if(e.hp<=0){if(!g.userData.down){g.userData.down=1;g.rotation.x=-Math.PI/2;g.position.y=.06}continue}
  const r=e.g.rotation.y,s=e.g.scale.x;g.position.set(e.g.position.x+Math.sin(r)*.55*s,e.g.position.y+1.05*s,e.g.position.z+Math.cos(r)*.55*s);g.rotation.set(0,r,0);g.scale.setScalar(s)}
 const pp=P.position;
 for(const d of DRN){const g=d.g;d.t+=dt;g.children.forEach(o=>{if(o.userData.rot)o.rotation.y+=dt*40});
  if(d.dead){d.vy=(d.vy||0)-14*dt;g.position.y+=d.vy*dt;g.rotation.z+=dt*4;if(g.position.y<.3&&!d.gone){d.gone=1;boomAt(g.position.x,.4,g.position.z,false);scene.remove(g)}continue}
  if(d.hp<=0){d.dead=1;cash+=25;toast(tl('🛸 وقّعت الدرون! +25 💵','🛸 Drone down! +25 💵'));continue}
  const dist=Math.hypot(pp.x-g.position.x,pp.z-g.position.z),see=dist<22&&state==='play'&&!vehNow();
  if(d.al>0){d.al-=dt;const tx=pp.x,tz=pp.z;g.position.x+=(tx-g.position.x)*Math.min(1,dt*.9);g.position.z+=(tz-g.position.z)*Math.min(1,dt*.9);d.eye.material.color.setHex(Math.floor(d.t*6)%2?0xff2a1a:0x550000);
   if(d.al<=0){d.s=0}if((d.ra=(d.ra||0)-dt)<=0&&d.al>0){d.ra=5;for(const e of en)if(e.hp>0&&dd(e.g.position,pp)<45)e.spot=1}}
  else{d.a+=dt*.45;const tx=d.ax+Math.sin(d.a)*12,tz=d.az+Math.cos(d.a)*12;g.position.x+=(tx-g.position.x)*Math.min(1,dt*1.5);g.position.z+=(tz-g.position.z)*Math.min(1,dt*1.5);
   d.eye.material.color.setHex(see?(Math.floor(d.t*10)%2?0xffcc00:0x553300):0x44ff66);if(see){d.s+=dt;if(d.s>1.6){d.al=12;d.ra=0;play('alert',.8);toast(tl('🛸 الدرون كشفك! الأعداء جايين','🛸 The drone spotted you! Enemies incoming'),2600)}}else d.s=Math.max(0,d.s-dt)}
  g.position.y=6.5+Math.sin(d.t*2)*.25;g.rotation.y+=dt*.6}
 for(const a of APCS){const m=a.m;if(a.dead)continue;if(a.hp<=0){a.dead=1;boomAt(m.position.x,1.2,m.position.z,true);blast3d(m.position.x,1,m.position.z,1.4);m.traverse(o=>{if(o.isMesh){o.material=o.material.clone();o.material.color&&o.material.color.setHex(0x1e1e1e);if(o.material.map)o.material.map=null}});cash+=80;toast(tl('🚙💥 دمّرت المدرّعة! +80 💵','🚙💥 Armored car destroyed! +80 💵'));continue}
  const na=a.a+a.dir*dt*3/a.R,nx=Math.sin(na)*a.R,nz=-30+Math.cos(na)*a.R;if(cov.some(o=>!o.low&&inside(o,nx,nz,1.9))||dd({x:nx,z:nz},pp)<3)a.dir*=-1;else{a.a=na;m.position.x=nx;m.position.z=nz;m.rotation.y=Math.atan2(Math.cos(na)*a.dir,-Math.sin(na)*a.dir)}
  const dx=pp.x-m.position.x,dz=pp.z-m.position.z,dist=Math.hypot(dx,dz),see=dist<32&&state==='play'&&sight(m.position,pp);a.t.rotation.y=Math.atan2(dx,dz)-m.rotation.y;
  a.cd-=dt;if(see&&a.cd<=0&&!a.bn){a.bn=5;a.bt=0}
  if(a.bn>0){a.bt-=dt;if(a.bt<=0){const q={x:m.position.x,y:1.2,z:m.position.z};shoot(q,dx,dz,false,1,.06,null,0);a.bt=.13;a.bn--;SND.shot(2,near(q)*.8);if(!a.bn)a.cd=rnd(1.8,2.6)}}}}
/* ===== الهروب تحت النار: سيارات العدو بتلحق الشاحنة، وإنت بتطخ من الرشاش يلي ورا (دعسة عالشاشة أو زر المسافة) ===== */
let CHH=0;const CHTG=new THREE.BoxGeometry(.07,.07,1),CHTM=new THREE.MeshBasicMaterial({color:0xffd27a}),CHTE=new THREE.MeshBasicMaterial({color:0xff6a4a});
addEventListener('pointerdown',()=>{CHH=1});addEventListener('pointerup',()=>{CHH=0});addEventListener('pointercancel',()=>{CHH=0});
const angTo=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b));
function chPos(C,s){if(s<=C.L1)return{x:C.x0,z:C.z0+s,h:0};const a=C.a0+(s-C.L1)/C.r;return{x:Math.sin(a)*C.r,z:Math.cos(a)*C.r,h:a+Math.PI/2}}
function tracer(a,b,mat){const L=Math.hypot(b.x-a.x,b.y-a.y,b.z-a.z),o=new THREE.Mesh(CHTG,mat);o.position.set((a.x+b.x)/2,(a.y+b.y)/2,(a.z+b.z)/2);o.scale.z=L;o.lookAt(b.x,b.y,b.z);scene.add(o);setTimeout(()=>scene.remove(o),70)}
function chaseRide(E,dt){const m=E.m;T+=dt;let C=E.cs;
 if(!C){C=E.cs={s:0,x0:m.position.x,z0:m.position.z,L1:Math.max(4,64-m.position.z),r:Math.hypot(m.position.x,64),a0:Math.atan2(m.position.x,64),J:[],cd:0,on:0,kill:0,over:0}}
 const v=Math.min(8.5,1+T*3);C.s+=v*dt;const q=chPos(C,C.s);m.position.x=q.x;m.position.z=q.z;m.rotation.y+=angTo(q.h,m.rotation.y)*Math.min(1,dt*3);
 if(Math.random()<dt*20)spark(m.position.x-Math.sin(m.rotation.y)*2.8+rnd(-1,1),.3,m.position.z-Math.cos(m.rotation.y)*2.8,DCOL[curTh]||0xa89878,3,3,1,.6);
 if(!C.on&&T>1){C.on=1;const n=mission>=40?3:2;for(let i=0;i<n;i++){const j={m:jeepModel(),s:C.s-15-i*7,off:i%2?1.8:-1.8,hp:10+Math.floor(mission/8),cd:rnd(1.2,2.2),dead:0};scene.add(j.m);C.J.push(j)}
  play('alert',.7);toast(tl('🔫 العدو لاحقك! دعوس عالشاشة لتطخ من الشاحنة','🔫 They are chasing you! Tap the screen to fire from the truck'),3200)}
 const tp={x:m.position.x,y:2.3,z:m.position.z};let alive=0;
 for(const [i,j] of C.J.entries()){if(j.dead){j.vy=(j.vy||0)-12*dt;if(j.m.position.y>-3){j.m.position.y+=j.vy*dt*.2;j.m.rotation.z+=dt*1.5}continue}alive++;
  const gap=C.s-j.s,jv=v+clamp((gap-9-i*4)*.9,-3,7);j.s+=jv*dt;const p=chPos(C,Math.max(0,j.s)),off=j.off+Math.sin(T*1.4+i*2)*1.1;
  j.m.position.set(p.x+Math.cos(p.h)*off,0,p.z-Math.sin(p.h)*off);j.m.rotation.y+=angTo(p.h,j.m.rotation.y)*Math.min(1,dt*4);
  if(Math.random()<dt*14)spark(j.m.position.x,.3,j.m.position.z,DCOL[curTh]||0xa89878,2,2,.8,.5);
  j.cd-=dt;if(j.cd<=0&&gap<28){j.cd=rnd(1,1.8);const a={x:j.m.position.x,y:1.6,z:j.m.position.z};tracer(a,{x:tp.x+rnd(-1,1),y:tp.y,z:tp.z+rnd(-1,1)},CHTE);SND.shot(0,.5);
   if(Math.random()<.65){hp=Math.max(1,hp-1.6*armM());spark(tp.x,tp.y,tp.z,0xffcc66,4,2,.25);SND.wall(.5)}}}
 C.cd-=dt;if((CHH||K[' ']||fb)&&C.cd<=0&&$('perk').style.display!=='flex'){let best=null,bd=40;for(const j of C.J)if(!j.dead){const d=dd(j.m.position,m.position);if(d<bd){bd=d;best=j}}
  if(best){C.cd=.2;const b={x:best.m.position.x+rnd(-.5,.5),y:1.1,z:best.m.position.z+rnd(-.5,.5)};tracer(tp,b,CHTM);SND.shot(1,.7);spark(b.x,b.y,b.z,0xffcc66,4,2,.25);best.hp-=1*pkM('dmg',.12);
   if(best.hp<=0){best.dead=1;boomAt(best.m.position.x,1,best.m.position.z,true);blast3d(best.m.position.x,1,best.m.position.z,1.1);best.m.traverse(o=>{if(o.isMesh){o.material=o.material.clone();o.material.color&&o.material.color.setHex(0x1e1e1e);o.material.map=null}});cash+=40;C.kill++;
    toast(C.kill===C.J.length?tl('🔥 خلّصت عليهن كلّن! +40 💵','🔥 Got them all! +40 💵'):tl('💥 فجّرت سيارة! +40 💵','💥 Car destroyed! +40 💵'),1800)}}}
 orbit(m.position.x,1.6,m.position.z,19,.44,m.rotation.y+.5);engineVol(.25,1+Math.min(.3,T*.05));
 if(!C.over&&(C.s>C.L1+52||T>18||(C.on&&!alive&&T>4&&C.s>C.L1+20)))C.over=T;EVF.c='196,170,128';
 if(C.over){EVF.to=1;if(T>C.over+1.5&&!E.swap){E.swap=1;for(const j of C.J)scene.remove(j.m);state='adwait';CG.ad('midgame',()=>evSwap())}}}
/* احمِ الهليكوبتر: موجة أعداء بتهجم عمكان الإنزال وهي عم تنزل */
function lzWave(E){const n=mission>=40?4:3;let k=0;for(let i=0;i<n;i++){const a=Math.random()*6.28;let x=E.s.x+Math.sin(a)*26,z=E.s.z+Math.cos(a)*26,ok=0;
  for(let t=0;t<20&&!ok;t++){const b=a+t*.3;x=E.s.x+Math.sin(b)*26;z=E.s.z+Math.cos(b)*26;ok=Math.abs(x)<70&&Math.abs(z)<70&&!inFort({x,z})&&!cov.some(o=>!o.low&&inside(o,x,z,.8))}
  if(!ok)continue;spawnEnemy('rush');const e=en[en.length-1];e.g.position.set(x,0,z);e.spot=1;k++}
 if(k)toast(tl('📻 العدو جاي عالهليكوبتر! غطّيها لحتى تنزل','📻 Enemies are rushing the landing zone! Cover the chopper'),3200)}
/* ===== بعد المرحلة 21 (2): كلاب، مسعف، أحداث مفاجئة، زعيم مختلف لكل جبهة ===== */
const okSpot=(x,z,r)=>Math.abs(x)<70&&Math.abs(z)<70&&!inFort({x,z})&&!cov.some(o=>!o.low&&inside(o,x,z,r||.8))&&!(typeof seaAt==='function'&&seaAt({x,z}));
let DOGS=[],DOGHINT=0,MEDS=[],RVQ=[],MEDHINT=0,NEV=null,BTK=null,BHC=0;
/* الكلب: بيركض عليك، بيعضّ، وبينبح فبيكشف مكانك لكل الأعداء القراب */
function dogMake(x,z){const g=new THREE.Group(),c=[0x6b4a2b,0x2b2622,0x9a7a52][Math.floor(Math.random()*3)],fur=lam(c),dk=lam(0x1a1614);
 bx(.34,.34,.95,fur,0,.62,0,g);const h=new THREE.Group();h.position.set(0,.82,.52);g.add(h);bx(.3,.3,.32,fur,0,0,.06,h);bx(.18,.16,.24,fur,0,-.06,.3,h);bx(.08,.07,.05,dk,0,-.01,.43,h);
 bx(.07,.14,.05,dk,-.11,.2,-.02,h).rotation.z=.25;bx(.07,.14,.05,dk,.11,.2,-.02,h).rotation.z=-.25;const tl0=bx(.06,.06,.4,fur,0,.78,-.6,g);tl0.rotation.x=-.7;
 const legs=[];for(const [lx,lz] of [[-.12,.34],[.12,.34],[-.12,-.34],[.12,-.34]]){const p=new THREE.Group();p.position.set(lx,.5,lz);bx(.09,.5,.09,fur,0,-.25,0,p);g.add(p);legs.push(p)}
 g.position.set(x,0,z);g.rotation.y=Math.random()*6.28;scene.add(g);DOGS.push({g,legs,tail:tl0,hp:3+ML()/8,hx:x,hz:z,st:0,t:Math.random()*9,bk:0,bt:0,dead:0,wa:Math.random()*6.28})}
function dogBark(d){tone(520,300,.09,.3,'square');tone(480,280,.1,.28,'square',.16);const p=d.g.position;for(const e of en)if(e.hp>0&&dd(e.g.position,p)<35)e.spot=1}
function dogTick(dt){const pp=P.position,vn=vehNow();
 for(const d of DOGS){const g=d.g,p=g.position;d.t+=dt;
  if(d.dead){d.dt=(d.dt||0)+dt;g.rotation.z=Math.min(1.5,d.dt*5);if(d.dt>5&&g.parent)scene.remove(g);continue}
  if(d.hp<=0){d.dead=1;cash+=15;tone(700,240,.35,.3,'sawtooth');toast(tl('🐕 خلصت من الكلب +15 💵','🐕 Dog down +15 💵'),1500);continue}
  const dx=pp.x-p.x,dz=pp.z-p.z,dist=Math.hypot(dx,dz);let tx,tz,sp;
  if(!d.st&&state==='play'&&(dist<9||dist<24&&sight(p,pp))){d.st=1;dogBark(d);d.bk=4;if(!DOGHINT){DOGHINT=1;toast(tl('🐕 الكلاب شافتك وعم تنبح! خلّص عليها قبل ما تجيب الكل','🐕 The dogs smelled you and are barking! Take them down fast'),3200)}}
  if(d.st){tx=pp.x;tz=pp.z;sp=dist<1.4?0:7.6;if((d.bk-=dt)<=0){d.bk=4;dogBark(d)}
   d.bt-=dt;if(dist<1.5&&d.bt<=0&&!vn&&state==='play'&&!P.userData.dying&&!(INV>0)){d.bt=.8;hp-=5*armM();SND.hurt();buzz(30);spark(pp.x,.8,pp.z,0x8a1c14,5,2,.3)}}
  else{d.wa+=dt*.4;tx=d.hx+Math.sin(d.wa)*5;tz=d.hz+Math.cos(d.wa*1.3)*5;sp=1.6}
  let moved=0;if(sp>0){const a0=Math.atan2(tx-p.x,tz-p.z);for(const da of [0,.7,-.7,1.4,-1.4]){const a=a0+da,nx=p.x+Math.sin(a)*sp*dt,nz=p.z+Math.cos(a)*sp*dt;
    if(!cov.some(o=>!o.low&&inside(o,nx,nz,.35))){p.x=nx;p.z=nz;g.rotation.y+=angTo(a,g.rotation.y)*Math.min(1,dt*10);moved=1;break}}}
  const sw=moved?Math.sin(d.t*(sp>3?16:7))*(sp>3?.8:.35):0;d.legs[0].rotation.x=d.legs[3].rotation.x=sw;d.legs[1].rotation.x=d.legs[2].rotation.x=-sw;d.tail.rotation.y=Math.sin(d.t*12)*.5}}
/* المسعف: إذا مات حدا قريب منه بيركض عليه وبيرجّعه، اقتله أول */
function nxDie(e){if(e.med||!MEDS.length||mission<22)return;const p=e.g.position;if(MEDS.some(m=>m.hp>0&&en.includes(m)&&dd(m.g.position,p)<32))RVQ.push({x:p.x,z:p.z,kind:e.kind==='guard'||e.kind==='snip'?'yard':e.kind,t:0})}
function medTick(dt){RVQ.forEach(r=>r.t+=dt);RVQ=RVQ.filter(r=>r.t<40);
 for(const m of MEDS){if(m.hp<=0||!en.includes(m)){m.job=null;continue}const p=m.g.position;
  if(!m.job){let b=null,bd=32;for(const r of RVQ)if(!r.tk){const d=Math.hypot(r.x-p.x,r.z-p.z);if(d<bd){bd=d;b=r}}if(b&&(m.rvn||0)<4){b.tk=1;m.job=b;m.rt=0;if(!MEDHINT){MEDHINT=1;toast(tl('💉 المسعف رايح يرجّع رفيقه! اقتله قبل ما يوصل','💉 The medic is going to revive his buddy! Kill him first'),3200)}}}
  if(m.job){const j=m.job,dx=j.x-p.x,dz=j.z-p.z,l=Math.hypot(dx,dz);m.cd=Math.max(m.cd,.6);m.g.rotation.y=Math.atan2(dx,dz);
   if(l>.9){const nx=p.x+dx/l*4.4*dt,nz=p.z+dz/l*4.4*dt;if(!cov.some(o=>!o.low&&inside(o,nx,nz,.3))){p.x=nx;p.z=nz}else{p.x+=dz/l*4.4*dt*m.side;p.z-=dx/l*4.4*dt*m.side}anim(m.g,dt,false)}
   else{m.rt+=dt;anim(m.g,dt,true);if(Math.random()<dt*8)spark(j.x,.5,j.z,0x7dff9a,2,1.5,.5,.4);
    if(m.rt>2.6){spawnEnemy(j.kind||'yard');const e=en[en.length-1];e.g.position.set(j.x,0,j.z);e.hp=Math.max(2,e.hp*.6);e.spot=1;spark(j.x,1,j.z,0x7dff9a,18,3,.8,.8);m.rvn=(m.rvn||0)+1;m.job=null;
     RVQ.splice(RVQ.indexOf(j),1);toast(tl('💉 المسعف رجّع واحد منهن!','💉 The medic revived one of them!'),1800)}}}}}
function medMark(e){e.med=1;MEDS.push(e);const w=lam(0xf2f2f2),r=lam(0xd01818);bx(.4,.4,.05,w,0,1.25,-.24,e.g);bx(.26,.07,.02,r,0,1.25,-.27,e.g);bx(.07,.26,.02,r,0,1.25,-.27,e.g);bx(.16,.16,.16,w,.27,1.2,0,e.g)}
/* أحداث مفاجئة بنص المرحلة */
const NVF=()=>R.domElement;
function nevStart(){const ks=['air','trk','sand','dark'].filter(k=>k!==(window.NEVL||''));const k=ks[Math.floor(Math.random()*ks.length)];window.NEVL=k;NEV={k,t:0,done:0};play('alert',.7);
 if(k==='air'){toast(tl('⚠️ غارة جوية للعدو! اهرب من الدواير الحمرا','⚠️ Enemy airstrike! Get out of the red circles'),3200);NEV.R=[];const a=Math.random()*6.28,ux=Math.sin(a),uz=Math.cos(a);
  for(let i=0;i<5;i++){const k2=(i-2)*4.2,x=P.position.x+ux*k2+rnd(-1,1),z=P.position.z+uz*k2+rnd(-1,1),r=new THREE.Mesh(geo('nevr',()=>new THREE.RingGeometry(3.1,3.6,32)),BRM.clone());r.rotation.x=-Math.PI/2;r.position.set(x,.08,z);scene.add(r);NEV.R.push({r,x,z,T:2.6+i*.35})}}
 else if(k==='trk'){const pp=P.position,a=Math.atan2(pp.x,pp.z+30)+rnd(-.6,.6);let ex=pp.x+Math.sin(a)*16,ez=pp.z+Math.cos(a)*16;for(let i=0;i<12&&!okSpot(ex,ez,2.5);i++){const b=a+i*.5;ex=pp.x+Math.sin(b)*16;ez=pp.z+Math.cos(b)*16}
  const m=TRUCK?TRUCK.clone():jeepModel(),sx=clamp(ex*1.9,-74,74),sz=clamp(ez*1.9,-74,74);m.position.set(sx,0,sz);m.rotation.y=Math.atan2(ex-sx,ez-sz);scene.add(m);NEV.m=m;NEV.a={x:sx,z:sz};NEV.b={x:ex,z:ez};
  toast(tl('🚚 تعزيزات للعدو جاية بالشاحنة!','🚚 Enemy reinforcements arriving by truck!'),3000)}
 else if(k==='sand'){const F=scene.fog;NEV.f={n:F.near,f:F.far,c:F.color.getHex()};toast(tl(curTh==='mountain'?'🌨️ عاصفة تلج! ما في رؤية منيحة':'🌪️ عاصفة رملية! ما في رؤية منيحة',curTh==='mountain'?'🌨️ Snowstorm! Visibility is low':'🌪️ Sandstorm! Visibility is low'),3000)}
 else{toast(tl('🔌 الكهربا انقطعت!','🔌 The power is out!'),2200)}}
function nevEnd(){const E=NEV;if(!E)return;if(E.R)E.R.forEach(o=>scene.remove(o.r));if(E.m)scene.remove(E.m);if(E.f){const F=scene.fog;F.near=E.f.n;F.far=E.f.f;F.color.setHex(E.f.c)}NVF().style.filter='';sty('nvov','display','none');sty('sandov','display','none');NEV=null}
function nevTick(dt){if(!NEV){if(mission>=22&&state==='play'&&!EV&&!isTower()&&!isTrain()&&!UNL){NEVT-=dt;if(NEVT<=0){NEVT=1e9;nevStart()}}return}
 const E=NEV;if(state!=='play'&&state!=='portal'){return}E.t+=dt;
 if(E.k==='air'){for(const o of E.R){if(o.done)continue;o.r.material.opacity=.35+.35*Math.abs(Math.sin(E.t*8));if(E.t>=o.T){o.done=1;scene.remove(o.r);boomAt(o.x,.6,o.z,true);blast3d(o.x,.8,o.z,1.2);shakeT=Math.max(shakeT,.5);
    if(dd(P.position,o)<3.6&&!vehNow()){hp-=24*armM();SND.hurt();buzz(60)}for(const e of en)if(e.hp>0&&dd(e.g.position,o)<3.6)e.hp-=10;nxBlast(o.x,o.z,3.6,10)}}if(E.R.every(o=>o.done))nevEnd()}
 else if(E.k==='trk'){const m=E.m,k=Math.min(1,E.t/6),e=1-Math.pow(1-k,2);m.position.x=E.a.x+(E.b.x-E.a.x)*e;m.position.z=E.a.z+(E.b.z-E.a.z)*e;if(k<1&&Math.random()<dt*10)spark(m.position.x,.3,m.position.z,DCOL[curTh]||0xa89878,2,2,.8,.5);
  if(k>=1&&!E.done){E.done=1;const n=mission>=45?5:4;for(let i=0;i<n;i++){spawnEnemy('rush');const q=en[en.length-1];let x=m.position.x+rnd(-2.5,2.5),z=m.position.z+rnd(-2.5,2.5);if(!okSpot(x,z,.6)){x=m.position.x;z=m.position.z}q.g.position.set(x,0,z);q.spot=1}
   toast(tl('🚚 نزلوا من الشاحنة! انتبه','🚚 They\'re jumping out! Watch out'),2000)}if(E.t>40)nevEnd()}
 else if(E.k==='sand'){const F=scene.fog,L=26,k=E.t<2?E.t/2:E.t>L-2?Math.max(0,(L-E.t)/2):1;F.near=E.f.n+(4-E.f.n)*k;F.far=E.f.f+(26-E.f.f)*k;F.color.setHex(curTh==='mountain'?0xdde4ea:0xc8a878);
  const o=$('sandov');o.style.display='block';o.style.opacity=(.45*k).toFixed(2);o.style.background=curTh==='mountain'?'rgba(230,236,242,.6)':'rgba(196,150,96,.6)';if(E.t>L)nevEnd()}
 else{const L=24,c=NVF();if(E.t<1.4)c.style.filter='brightness('+(1-.85*Math.min(1,E.t*3)).toFixed(2)+')';
  else{if(!E.nv){E.nv=1;toast(tl('🥽 لبست نظارة الرؤية الليلية','🥽 Night-vision goggles on'),2200);tone(1800,2400,.15,.12,'sine')}c.style.filter='brightness(1.35) sepia(1) hue-rotate(58deg) saturate(2.4) contrast(1.15)';sty('nvov','display','block')}
  if(E.t>L){nevEnd();toast(tl('💡 رجعت الكهربا','💡 Power is back'),1800)}}}
let NEVT=1e9;
/* زعيم مختلف لكل جبهة: قنّاص بيتنقّل، دبابة، أو بيطلب هليكوبترات */
function tankBossModel(){const g=new THREE.Group(),c=lam(0x3b4030),d=lam(0x22251d);bx(2.5,.85,3.6,c,0,.8,0,g);bx(.6,.75,3.9,d,-1.3,.45,0,g);bx(.6,.75,3.9,d,1.3,.45,0,g);
 const t=new THREE.Group();t.position.y=1.5;g.add(t);bx(1.7,.62,1.8,c,0,0,-.1,t);const br=cyl(.12,.12,2.5,0x1c1f18,0,.05,1.9,t);br.rotation.x=Math.PI/2;bx(.5,.3,.5,d,.45,.45,-.3,t);
 const r=new THREE.Mesh(new THREE.RingGeometry(1.9,2.2,32),BRM.clone());r.rotation.x=-Math.PI/2;r.position.y=.06;r.material.opacity=.6;g.add(r);scene.add(g);return{g,t}}
function bsSetup(){const e=en.find(e=>e.cb);if(!e||mission<30)return;const st=['snip','tank','heli'][((Math.round((mission-20)/10))-1)%3];e.bs=st;
 if(st==='snip'){e.kind='snip';e.hp=Math.round(e.hp*.8);e.hp0=e.hp;e.sj=7}
 if(st==='tank'){e.tk=1;e.hp=Math.round(e.hp*1.25);e.hp0=e.hp;BTK=Object.assign(tankBossModel(),{e});BTK.g.position.copy(e.g.position)}
 if(st==='heli'){e.hc=8}}
function bsEm(e){return e.bs==='snip'?tl('قنّاص: بيتنقّل من مكان لمكان · لما تشوف الليزر اختبئ','Sniper: keeps relocating · hide when you see the laser'):e.bs==='tank'?tl('راكب دبابة: الرصاص ما بيخرقها · قنابل وقاذف','Rides a tank: bullets bounce off · grenades and rockets'):e.bs==='heli'?tl('بيطلب هليكوبترات كل شوي · خلّص عليه بسرعة','Keeps calling in helicopters · finish him fast'):''}
function tkBlock(e,b,p){if(b.wi===4)return false;spark(p.x,1.4,p.z,0xffdd88,4,2,.25);SND.wall(near(p));if(!APHINT&&b.team){APHINT=1;toast(tl('🛡️ دبابة الزعيم ما بيخرقها الرصاص · قنبلة أو قاذف','🛡️ Bullets bounce off the boss tank · use grenades or rockets'),3500)}return true}
function bsTick(dt){const e=en.find(e=>e.bs);
 if(BTK){const g=BTK.g;if(!e||e.hp<=0){if(!BTK.dead){BTK.dead=1;boomAt(g.position.x,1.4,g.position.z,true);blast3d(g.position.x,1.2,g.position.z,1.8);g.traverse(o=>{if(o.isMesh&&o.material.color){o.material=o.material.clone();o.material.color.setHex(0x1c1c1c)}})}}
  else{e.g.visible=false;const p=e.g.position,dx=p.x-g.position.x,dz=p.z-g.position.z,l=Math.hypot(dx,dz);if(l>.02)g.rotation.y+=angTo(Math.atan2(dx,dz),g.rotation.y)*Math.min(1,dt*3);g.position.set(p.x,0,p.z);
   BTK.t.rotation.y=Math.atan2(P.position.x-p.x,P.position.z-p.z)-g.rotation.y;if(l>.02&&Math.random()<dt*10)spark(p.x,.3,p.z,DCOL[curTh]||0xa89878,2,2,.8,.5)}}
 if(!e||e.hp<=0||state!=='play')return;
 if(e.bs==='snip'&&e.spot){e.sj-=dt;if(e.sj<=0||(e.lh0!=null&&e.hp<e.lh0-e.hp0*.12)){e.sj=rnd(7,10);e.lh0=e.hp;const pp=P.position;let x=0,z=0,ok=0;
   for(let i=0;i<30&&!ok;i++){const a=Math.random()*6.28,r=rnd(22,34);x=pp.x+Math.sin(a)*r;z=pp.z+Math.cos(a)*r;ok=okSpot(x,z,1)&&sight({x,z},pp)}
   if(ok){const o=e.g.position;spark(o.x,1,o.z,0x9a9a9a,16,3,.9,1.3);o.set(x,0,z);e.aim=0;laser(e,false);e.mv=null;toast(tl('🎯 القنّاص غيّر مكانه!','🎯 The sniper moved!'),1500)}}
  if(e.lh0==null)e.lh0=e.hp}
 if(e.bs==='heli'&&e.spot){e.hc-=dt;if(e.hc<=0&&BHC<4){e.hc=24;BHC++;spawnEH(1);play('alert',.7);toast(tl('📻 الزعيم طلب هليكوبتر!','📻 The boss called in a helicopter!'),2400)}}}
function nx2Setup(){if(mission<22||isTower()||isTrain())return fvClear();const m=mission,cand=en.filter(e=>!e.boss&&!e.queen&&!e.shd&&(e.kind==='field'||e.kind==='yard'||e.kind==='rush'));
 if(m>=23){const n=m>=45?3:2;let k=0;for(let i=0;i<40&&k<n;i++){const a=Math.random()*6.28,r=rnd(14,30),x=Math.sin(a)*r,z=-26+Math.cos(a)*r;if(okSpot(x,z,1)){dogMake(x,z);k++}}}
 if(m>=26)for(let i=0;i<(m>=55?2:1)&&cand.length;i++)medMark(cand.splice(Math.floor(Math.random()*cand.length),1)[0]);
 NEVT=rnd(35,60);bsSetup();fvSetup()}
function nx2Clear(){fvClear();for(const d of DOGS)scene.remove(d.g);DOGS=[];MEDS=[];RVQ=[];nevEnd();NEVT=1e9;if(BTK){scene.remove(BTK.g);BTK=null}BHC=0}
function nx2Tick(dt){for(const e of en)if(e.burn>0){e.burn-=dt;e.hp-=dt*.5*(PK.inc||0)*(1+ML()/40);if(Math.random()<dt*14){const q=e.g.position;spark(q.x+rnd(-.3,.3),rnd(.6,1.7),q.z+rnd(-.3,.3),Math.random()<.5?0xff7a1a:0xffc23a,2,1.5,.4,.5)}}
 if(mission<22)return;dogTick(dt);medTick(dt);nevTick(dt);bsTick(dt)}
{const mk=(id,css)=>{const d=document.createElement('div');d.id=id;d.style.cssText='display:none;position:fixed;inset:0;pointer-events:none;z-index:6;'+css;document.body.appendChild(d)};
 mk('nvov','background:radial-gradient(ellipse at center,transparent 45%,rgba(0,0,0,.85) 100%),repeating-linear-gradient(0deg,rgba(0,0,0,.12) 0 2px,transparent 2px 4px)');mk('sandov','transition:opacity .4s')}
/* أشكال قواعد مختلفة: باب خلفي بينفتح بالتفجير، وسور داخلي حوالين المقر */
let FV={ms:[],cv:[],rg:null};
function fvClear(){for(const m of FV.ms)scene.remove(m);for(const c of FV.cv){const i=cov.indexOf(c);if(i>=0)cov.splice(i,1)}FV={ms:[],cv:[],rg:null}}
function fvBox(w,h,d,x,z,mat){const m=bx(w,h,d,mat||M_fort,x,h/2,z,scene);FV.ms.push(m);return m}
function fvSetup(){fvClear();if(mission<22||isTower()||isTrain())return;const v=mission%4;if(!v)return;
 if(v&1){for(const f of FSEG)if(!f.horiz||Math.abs(f.pz+43)>.1||Math.abs(f.px)>2)continue;else{f.broken=true;for(const m of f.ms)m.visible=false;(f.o.holes||(f.o.holes=[])).push({c:f.px,w:f.s/2+.05})}
  [-2.9,2.9].forEach(x=>{fvBox(.7,3.9,1.3,x,-43,M_conc)});const doors=[-1,1].map(k=>{const h=new THREE.Group();h.position.set(k*2.55,0,-43);scene.add(h);FV.ms.push(h);bx(2.5,2.9,.26,0x4a4f55,-k*1.25,1.45,0,h);[.5,1.45,2.4].forEach(y=>bx(2.5,.14,.34,0x2a2d31,-k*1.25,y,0,h));return h});
  const c={x:0,z:-43,hx:2.6,hz:.45,low:false,fort:1,h:2.9};cov.push(c);FV.cv.push(c);FV.rg={doors,c,open:false}}
 if(v&2){const g=(mission%8<4?1:-1)*4.4,Z=-22.4,X=7.6,H=2.2,wall=(x0,x1,z0,z1)=>{const w=Math.max(.8,x1-x0),d=Math.max(.8,z1-z0),x=(x0+x1)/2,z=(z0+z1)/2;fvBox(w,H,d,x,z);cov.push({x,z,hx:w/2,hz:d/2,low:false});FV.cv.push(cov[cov.length-1])};
  wall(-X,g-1.6,Z-.4,Z+.4);wall(g+1.6,X,Z-.4,Z+.4);wall(-X-.4,-X+.4,-36,Z+.4);wall(X-.4,X+.4,-36,Z+.4)}
 for(const e of en){const q=e.g.position;if(!FV.cv.some(o=>inside(o,q.x,q.z,.4)))continue;for(let i=1;i<40;i++){const a=i*2.4,r=.6+i*.25,x=q.x+Math.sin(a)*r,z=q.z+Math.cos(a)*r;if(!cov.some(o=>!o.low&&inside(o,x,z,.4))){q.x=x;q.z=z;break}}}
 setTimeout(()=>{if(state==='play'||state==='drop')toast(v===1?tl('🏰 القاعدة هالمرة إلها باب خلفي · فجّره وفوت من ورا','🏰 This base has a back gate · blow it and sneak in'):v===2?tl('🏰 في سور داخلي حوالين المقر','🏰 There is an inner wall around the HQ'):tl('🏰 باب خلفي وسور داخلي هالمرة','🏰 Back gate and an inner wall this time'),3200)},6000)}
function rgOpen(){const G=FV.rg;if(!G||G.open)return;G.open=true;const i=cov.indexOf(G.c);if(i>=0)cov.splice(i,1);G.doors.forEach((h,k)=>{h.rotation.x=-1.45;h.position.z=-43+(k?1.4:1.6)});
 spark(0,1.5,-43,0x8d8b82,18,7,1.4,1.5);blast3d(0,1.4,-43,1.3);play('gate_smash',.9,.8);shakeT=Math.max(shakeT,.5);toast(tl('💥 فتحت الباب الخلفي!','💥 Back gate blown open!'),2400)}
/* ===== بعد مرحلة القطار: بتسوق القطار وبتوصل فيه لقاعدة العدو بالمرحلة الجاية ===== */
let TRV=null;
const trNextOK=()=>mission>=22&&mission<LV.length&&!(LV[mission]&&(LV[mission].tower||LV[mission].train));
function trRide(){const R=TRN;hide();sty('trnB','display','none');state='trride';T=0;R.dist=0;R.fog=0;R.sw=0;R.v=Math.max(R.v,6);P.visible=false;document.body.classList.add('cine');EVF.c='196,170,128';
 try{engineStart('train')}catch(e){}toast(tl('🚆 إنت السائق! ⬆️ دفّش الجويستيك لقدّام لتسرّع · يلّا عالقاعدة الجاية','🚆 You are driving! Push the joystick ⬆️ to speed up · on to the next base'),3800)}
function trRideTick(dt){const R=TRN;T+=dt;const thr=-(jy+((K.s||K.arrowdown)?1:0)-((K.w||K.arrowup)?1:0));R.v=clamp(R.v+(thr>.12?thr*10:thr<-.12?thr*6:1.5)*dt,6,34);trainScroll(dt);R.dist+=R.v*dt;
 engineVol(.08+R.v*.005,.7+R.v*.018);orbit(R.cab.x,2.4,R.cab.z,17,.3,Math.PI*.75+Math.sin(T*.25)*.5);
 txt('on','🚆 '+Math.round(R.v*3.6)+' '+tl('كم/س · القاعدة الجاية قدّامك','km/h · next base ahead'));
 if(!R.fog&&(R.dist>170||T>16)){R.fog=1;EVF.to=1}if(R.fog&&EVF.a>.96&&!R.sw){R.sw=1;state='adwait';CG.ad('midgame',()=>trSwap())}}
function locoModel(){const w=new THREE.Group();if(TRM){const c=TRM.clone();w.add(c);c.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(c);c.position.x-=(b.min.x+b.max.x)/2;c.position.y-=b.min.y;c.position.z-=b.min.z}
 else{bx(2.8,3,12,0x7a2b22,0,1.9,6,w);bx(2.6,1.2,3,0x222222,0,3.6,2,w);cyl(.4,.4,1.4,0x222222,0,3.9,8,w)}return w}
function trSwap(){mission++;UNL=false;window.NODROP=1;try{startMission(true)}finally{window.NODROP=0}if(plane){scene.remove(plane);plane=null}engineStop();
 const L=evLane()||{x:0,z:26},g=new THREE.Group(),bed=new THREE.Mesh(new THREE.PlaneGeometry(4.2,140),lam(0x6b5d4f));bed.rotation.x=-Math.PI/2;bed.position.set(L.x,.03,L.z+66);g.add(bed);
 [-.75,.75].forEach(k=>bx(.1,.14,140,0x8d8f93,L.x+k,.1,L.z+66,g));for(let z=L.z-4;z<L.z+136;z+=1.2)bx(2.6,.06,.26,0x4a3426,L.x,.05,z,g);scene.add(g);
 const m=locoModel();m.position.set(L.x,0,L.z+110);scene.add(m);TRV={g,m,L,from:L.z+110,to:L.z-2,ph:'arr',t:0};state='trin';T=0;P.visible=false;P.position.set(L.x,0,L.z);
 try{engineStart('train')}catch(e){}EVF.to=0}
function trArrive(dt){const V=TRV;T+=dt;const k=Math.min(1,T/6),e=1-Math.pow(1-k,2.4);V.m.position.z=V.from+(V.to-V.from)*e;engineVol(.2*(1-k*.6),.9);
 if(Math.random()<dt*18*(1-k))spark(V.L.x+rnd(-1.3,1.3),.2,V.m.position.z+rnd(0,3),0xffc070,2,2,.4,.3);
 orbit(V.L.x,1.6,V.m.position.z+3,16-k*3,.3,.55);
 if(k>=1){const q={x:V.L.x+3.2,y:0,z:V.to+4};push(q,BODY);P.position.set(q.x,0,q.z);P.rotation.y=Math.PI;P.visible=true;jumped=true;state='play';sty('jump','display','none');engineStop();
  document.body.classList.remove('cine');V.ph='go';V.t=0;toast('🎯 '+NAMES[(mission-1)%3]);follow()}}
function trLeave(dt){const V=TRV;V.t+=dt;V.m.position.z+=Math.min(14,V.t*3)*dt;if(V.t>12)trvClear()}
function trvClear(){if(!TRV)return;scene.remove(TRV.g);scene.remove(TRV.m);TRV=null}
/* ===== الدبابة بتدمّر كل شي: بتدعس الصناديق والأكياس والحواجز والشجر والصخور، وقذائفها كمان ===== */
const COV0=new Set(cov);let SMASH=[];const _sv=new THREE.Vector3(),_sm=new THREE.Matrix4(),_sm0=new THREE.Matrix4().makeScale(0,0,0);
function tkCanSmash(c){if(!c||c.fort||c===BASE_COV||c===gate.c||(FV.rg&&c===FV.rg.c))return false;const h=Math.max(c.r||0,c.hx||0,c.hz||0);return h<=6.5}
function tkSmash(c){if(!tkCanSmash(c))return;const i=cov.indexOf(c);if(i<0)return;cov.splice(i,1);const rec={c,ms:[],inst:[]};SMASH.push(rec);
 for(const cp of camps)if(cp.dc===c&&cp.hp>0)cp.hp=0;for(const t of turrets)if(!t.down&&inside(c,t.x,t.z,.6))t.hp=0;
 const rk=rocks.find(r=>r.c===c),tr=trees.find(t=>t.c===c);
 if(rk){rk.m.visible=false}else if(tr){tr.g.visible=false}
 else{const ex=new Set([P,...en.map(e=>e.g)]);[CAR,TANK,HELI,JET,HRS].forEach(v=>{if(v&&v.m)ex.add(v.m)});const hx=(c.r||c.hx)+.35,hz=(c.r||c.hz)+.35,lim=Math.max(hx,hz)*2+2.5;
  const walk=o=>{if(ex.has(o)||!o.visible)return;if(o.isMesh&&!o.isSkinnedMesh){if(o.isInstancedMesh){let ch=0;for(let k=0;k<o.count;k++){o.getMatrixAt(k,_sm);_sv.setFromMatrixPosition(_sm).applyMatrix4(o.matrixWorld);if(_sv.y<7&&Math.abs(_sv.x-c.x)<hx&&Math.abs(_sv.z-c.z)<hz){rec.inst.push([o,k,_sm.clone()]);o.setMatrixAt(k,_sm0);ch=1}}if(ch)o.instanceMatrix.needsUpdate=true}
    else{o.getWorldPosition(_sv);if(_sv.y<7&&Math.abs(_sv.x-c.x)<hx&&Math.abs(_sv.z-c.z)<hz){const g=o.geometry;if(!g.boundingSphere)g.computeBoundingSphere();const sc=Math.max(o.scale.x,o.scale.y,o.scale.z);if(g.boundingSphere.radius*sc*2<lim){o.visible=false;rec.ms.push(o)}}}}
   for(const k of o.children)walk(k)};walk(scene)}
 const col=DCOL[curTh]||0x8a7a60;spark(c.x,.8,c.z,0x6b4a2a,14,6,1.2,1.2);spark(c.x,.6,c.z,col,10,5,1,1.4);play('impact',.7,rnd(.7,.9));shakeT=Math.max(shakeT,.25);buzz(40)}
function tkArea(x,z,r){for(const c of cov.slice())if(tkCanSmash(c)&&(c.r?Math.hypot(c.x-x,c.z-z)<c.r+r:Math.abs(c.x-x)<c.hx+r&&Math.abs(c.z-z)<c.hz+r))tkSmash(c)}
function tkPlow(T,np){if(Math.abs(T.v)<1.2)return;const sg=Math.sign(T.v),fx=np.x+Math.sin(T.h)*sg*3.1,fz=np.z+Math.cos(T.h)*sg*3.1;
 for(const c of cov.slice()){if(!inside(c,fx,fz,1.7))continue;if(tkCanSmash(c))tkSmash(c);else if(c.fort&&c!==gate.c&&Math.abs(T.v)>3){if(FV.rg&&c===FV.rg.c)rgOpen();else if(fortBreach({x:fx,z:fz}))T.v*=.6}}}
function smashReset(){for(const r of SMASH){for(const o of r.ms)o.visible=true;for(const [o,k,m] of r.inst){o.setMatrixAt(k,m);o.instanceMatrix.needsUpdate=true}if(COV0.has(r.c)&&!cov.includes(r.c))cov.push(r.c)}SMASH=[]}
/* انفجار قذيفة القاذف: بيضرب كل الأعداء حوالين مكان الضربة */
function rpgBlast(p){boomAt(p.x,Math.max(.6,p.y),p.z,true);nxBlast(p.x,p.z,3.6,8*dmgM());for(const e of en)if(e.hp>0&&dd(e.g.position,p)<3.6){e.hp-=8*dmgM();e.lw=4;e.ld=dd(P.position,e.g.position)}
 if(dd(P.position,p)<2.5){hp-=12*armM();SND.hurt()}}
/* تحديث الأخطار كل فريم */
function levelUpdate(dt){themeTick(dt);if(state==='play'){MS.t+=dt;MS.minHp=Math.min(MS.minHp,hp/MAXHP())}
 /* أول ما تكمّل الشروط بتنتقل للمرحلة الجاية فوراً، حتى لو بنص المعركة */
 if(state==='play'&&!UNL&&reqOk(mission)){UNL=true;TOP=Math.max(TOP,mission+1);save();loadChar(chOf(mission+1));SND.win();hud();
  const ev=evacOK()&&!(TW&&TW.heli);openPortal(true);const n=mission+1;toast(isTower()||isTrain()?tl('🔓 كمّلت الشرط! المرحلة '+n+' انفتحت · كمّل المهمة لآخرها','🔓 Objective complete! Level '+n+' unlocked · finish the mission'):ev?tl('🔓 كمّلت الشرط! المرحلة '+n+' انفتحت · روح عالدخان الأخضر وقت ما بدك 🟢','🔓 Objective complete! Level '+n+' unlocked · head to the green smoke whenever you like 🟢'):'🔓 كمّلت الشرط! المرحلة '+n+' انفتحت · كمّل قتال واكسب، وادخل الحفرة وقت ما بدك 🕳️',4000)}
 for(const c of camps){if(c.hp<=0&&!c.down){c.down=true;if(c.pier)MS.pier=1;const i=cov.indexOf(c.dc);if(i>=0)cov.splice(i,1);boomAt(c.x,1,c.z,true);cash+=60;toast('🏕️ تم تدمير مخزن الذخيرة! +60 💵')}
  if(c.down&&c.bt<1.5){c.bt+=dt;c.dep.scale.y=Math.max(.05,1-c.bt*.7);if(Math.random()<dt*10)puff(c.x+rnd(-1,1),rnd(.5,1.5),c.z+rnd(-1,1),rnd(.6,1.1))}}
 for(const t of turrets){if(t.down)continue;if(t.hp<=0){t.down=true;boomAt(t.x,t.y+.5,t.z,false);t.head.visible=false;cash+=30;toast('🗼 سكّتت برج الرشاش! +30 💵');continue}
  const dx=P.position.x-t.x,dz=P.position.z-t.z,d=Math.hypot(dx,dz);if(d>30||state!=='play')continue;
  const ang=Math.atan2(dx,dz);t.head.rotation.y+=((ang-t.head.rotation.y+Math.PI*3)%(Math.PI*2)-Math.PI)*Math.min(1,dt*5);
  t.cd-=dt;if(t.cd<=0&&hiSight(t,P.position)){t.cd=Math.max(.7,1.4-ML()*.08);const from={x:t.x+Math.sin(ang)*1.3,y:t.y-1.35,z:t.z+Math.cos(ang)*1.3};
   shoot(from,dx,dz,false,1,.05,t.tc,-(t.y-1.35)/Math.max(1,d)*34*.9);SND.shot(1,near(from)*.8)}}
 for(let i=mines.length-1;i>=0;i--){const m=mines[i];m.t+=dt;m.l.visible=(m.t%1.2)<.18;
  if(state==='play'&&P.position.y<.3&&Math.hypot(P.position.x-m.x,P.position.z-m.z)<1){hp-=45*armM();boomAt(m.x,.3,m.z,true);toast('💣 دست على لغم! −45');SND.hurt();scene.remove(m.g);mines.splice(i,1)}}}
/* أهداف التصويب الإضافية: أبراج ومخازن */
function extraTarget(){let best=null,bd=26;
 for(const t of turrets)if(!t.down){const d=dd(t,P.position);if(d<bd&&hiSight(t,P.position)){bd=d;best={pos:{x:t.x,y:t.y,z:t.z},skip:t.tc,vy:(t.y-.6)/Math.max(1,d)*34}}}
 if(!best)for(const c of camps)if(!c.down){const d=dd(c,P.position);if(d<bd&&sight(P.position,c,c.dc)){bd=d;best={pos:{x:c.x,y:0,z:c.z},skip:c.dc,vy:0}}}
 return best||nxTarget()}
/* البرج عالي: ما بيحجبه غير اللي بعيد عنه أكتر من 3 متر (السور تحته ما بيحجبه) */
function hiSight(a,b){const d=dd(a,b),n=Math.ceil(d/.4);for(let i=1;i<n;i++){if(i*.4<3.2)continue;const x=a.x+(b.x-a.x)*i/n,z=a.z+(b.z-a.z)*i/n;if(cov.some(o=>!o.low&&inside(o,x,z,.05)))return false}return true}
const leftCamps=()=>camps.filter(c=>!c.down).length;
