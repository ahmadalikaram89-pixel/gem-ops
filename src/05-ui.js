/* ===== الواجهة ===== */
function show(t,p,b,f){sty('oad','display','none');sty('oag','display','none');$('breach').style.display='none';$('shop').style.display=$('shopT').style.display='none';$('hero').style.display=$('credit').style.display=state==='menu'?'block':'none';$('jump').style.display='none';$('ot').textContent=t;if(/^</.test(p))$('op').innerHTML=p;else $('op').textContent=p;$('ob').textContent=b;cb=f;$('ov').style.display='flex'}
function hide(){$('ov').style.display='none'}
$('shop').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;if(b.dataset.tab){SHT=b.dataset.tab;SND.pick();renderShop();return}if(b.dataset.w){wardrobeClick(b.dataset.w);return}if(b.dataset.g){vaultClick(b.dataset.g);return}if(b.dataset.m){meleeBuy(b.dataset.m);return}const u=UPS.find(u=>u.k===b.dataset.k);if(!u)return;const c=u.c(U[u.k]||0);
 if(U[u.k]>=u.max)return;if(u.cur==='cash'){if(cash<c)return;cash-=c;LC=cash}else{if(gold<c)return;gold-=c}U[u.k]=(U[u.k]||0)+1;save();if(!play('upgrade',.8))SND.pick();toast('⬆️ '+u.n+' '+'★'.repeat(U[u.k]));hud();renderShop()});
/* ===== CrazyGames SDK v3: إعلانات بمكافأة وبين المراحل. بيشتغل بس على مواقع CrazyGames (أو ?cgmock=1 للتجربة)، وبرّاها ما في ولا إعلان ===== */
/* ===== الإعلانات: على CrazyGames منستعمل الـSDK تبعهم، وعلى موقعنا (أو أي مكان تاني) إعلانات Google للألعاب (AdSense H5 Games).
   ADS_PUB = رقم الناشر من حساب AdSense (ca-pub-…). فاضي = ما في إعلانات على موقعنا. ?adtest بالرابط = إعلانات تجريبية ===== */
const ADS_PUB='';
const CGQ=location.search,CG={on:false,env:'none',S:null,
 host:/crazygames/i.test(location.hostname+' '+document.referrer)||/crazygames_sandbox|cgmock/.test(CGQ),
 async init(){if(!this.host){this.gInit();return}try{
   if(/cgmock/.test(CGQ))window.CrazyGames={SDK:{environment:'local',init:async()=>{},game:{gameplayStart(){},gameplayStop(){},loadingStart(){},loadingStop(){},happytime(){}},
    ad:{requestAd:(t,c)=>{c.adStarted&&c.adStarted();setTimeout(()=>/cgfail/.test(CGQ)?c.adError&&c.adError('mock'):c.adFinished&&c.adFinished(),900)}}}};
   else await new Promise((ok,no)=>{const sc=document.createElement('script');sc.src='https://sdk.crazygames.com/crazygames-sdk-v3.js';sc.onload=ok;sc.onerror=no;document.head.appendChild(sc)});
   const S=window.CrazyGames&&window.CrazyGames.SDK;if(!S)return;await S.init();this.S=S;this.env=S.environment;this.on=S.environment==='crazygames'||S.environment==='local';
   if(this.on)this.call('game','loadingStart')}catch(e){console.warn('CG',e);this.on=false}},
 /* إعلانات Google للألعاب: adBreak بين المراحل، وreward لإعلانات المكافأة */
 gInit(){if(!ADS_PUB||!/^ca-pub-\d+$/.test(ADS_PUB))return;window.adsbygoogle=window.adsbygoogle||[];window.adBreak=window.adConfig=function(o){adsbygoogle.push(o)};
  const sc=document.createElement('script');sc.async=true;sc.crossOrigin='anonymous';sc.src='https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client='+ADS_PUB;
  sc.setAttribute('data-ad-client',ADS_PUB);sc.setAttribute('data-ad-frequency-hint','120s');if(/adtest/.test(CGQ))sc.setAttribute('data-adbreak-test','on');
  sc.onerror=()=>{this.on=false};document.head.appendChild(sc);adConfig({preloadAdBreaks:'on',sound:'on'});this.env='adsense';this.on=true},
 call(m,f){try{const o=this.S&&this.S[m];if(o&&o[f])o[f]()}catch(e){}},
 /* إعلان: بنوقف اللعبة ومنسكّت الصوت، وبعدين منرجّعهن. cb(true) بس إذا الإعلان كمل */
 ad(type,cb){if(this.env==='adsense')return this.gAd(type,cb);if(!this.on||!this.S||!this.S.ad){cb(false);return}let done=false;const end=ok=>{if(done)return;done=true;adPause(false);cb(ok)};
  try{this.S.ad.requestAd(type,{adStarted:()=>adPause(true),adFinished:()=>end(true),adError:()=>end(false)})}catch(e){end(false)}},
 gAd(type,cb){let done=false,ok=false,play=false;const end=v=>{if(done)return;done=true;adPause(false);cb(v)};
  try{if(type==='rewarded')adBreak({type:'reward',name:'reward',beforeAd:()=>{play=true;adPause(true)},afterAd:()=>{play=false;adPause(false)},beforeReward:show=>show(),adViewed:()=>{ok=true},adDismissed:()=>{ok=false},adBreakDone:()=>end(ok)});
   else adBreak({type:'next',name:'level',beforeAd:()=>{play=true;adPause(true)},afterAd:()=>{play=false;adPause(false)},adBreakDone:()=>end(true)})}catch(e){end(false)}
  const tm=()=>{if(done)return;if(play){setTimeout(tm,5000);return}end(type!=='rewarded'&&ok)};setTimeout(tm,15000)}}; /* إذا ما ردّ أبداً: منكمّل اللعبة */
let ADP=false,ADV=null,INV=0;
function adPause(on){if(on===ADP)return;ADP=on;if(on){ADV=master?master.gain.value:null;if(master)master.gain.value=0;if(!IMUS.paused){IMUS.pause();IMUS._ad=1}}
 else{if(master&&ADV!=null)master.gain.value=muted?0:ADV;if(IMUS._ad){IMUS._ad=0;introMusic(true)}last=performance.now()}}
/* ارجع للحياة بعد الموت (مرة وحدة بالمرحلة) */
function revive(){const i=dead.findIndex(d=>d.g===P);if(i>=0)dead.splice(i,1);const u=P.userData;u.dying=false;P.visible=true;P.rotation.set(0,P.rotation.y,0);P.rotation.order='XYZ';P.position.y=Math.max(0,P.position.y);
 u.gun.visible=true;if(u.wear)u.wear.g.visible=true;u.body.position.set(0,0,0);u.body.rotation.set(0,0,0);hp=Math.round(MAXHP()*.6);INV=2.5;MS.revived=1;state='play';hide();hud();CG.call('game','gameplayStart');toast('💪 رجعت! عندك ثانيتين حماية')}
function offerRevive(){if(MS.revived)return;if(gems>=1){const g=$('oag');g.textContent='💎 ارجع للحياة بجوهرة ('+gems+')';g.style.display='block';
  g.onclick=()=>{if(gems<1)return;gems--;save();g.style.display='none';$('oad').style.display='none';revive()}}
 if(!CG.on)return;const b=$('oad');b.textContent='🎬 ارجع للحياة (إعلان)';b.style.display='block';b.onclick=()=>{b.style.display='none';$('oag').style.display='none';CG.ad('rewarded',ok=>ok?revive():toast('⚠️ الإعلان مش متاح هلق'))}}
function offerDouble(c,g){if(!CG.on)return;const b=$('oad');b.textContent='🎬 ضاعف المكافأة (إعلان) +'+c+' 💵 +'+g+' 🪙';b.style.display='block';
 b.onclick=()=>{b.style.display='none';CG.ad('rewarded',ok=>{if(ok){cash+=c;gold+=g;save();hud();offerShop(false);toast('💰 تضاعفت المكافأة!')}else toast('⚠️ الإعلان مش متاح هلق')})}}
CG.init();
/* ===== آخر 15 مرحلة (86–100) بتنفتح بإعلان مكافأة، مرة وحدة لكل مرحلة وللأبد. إذا ما في إعلانات (موقع بلا شبكة إعلانات) بتضل مفتوحة،
   وإذا فشل الإعلان مرتين منفتحها مجاناً لحتى ما يعلق اللاعب ===== */
const AD_LV0=86,AD_LV1=100;let ADU={};try{ADU=JSON.parse(localStorage.getItem('mk_adu')||'{}')||{}}catch(e){ADU={}}
const lvLocked=m=>m>=AD_LV0&&m<=AD_LV1&&!ADU[m]&&CG.on;
function lvUnlock(m){ADU[m]=1;try{localStorage.setItem('mk_adu',JSON.stringify(ADU))}catch(e){}}
function lvGate(m,go,menu){if(!lvLocked(m)){go();return}let fail=0;const prevSt=state;
 const ask=()=>{show('🔒 '+tl('المرحلة ','Level ')+m,'<div class="lvad"><p>'+tl('آخر 15 مرحلة بتنفتح بإعلان قصير.<br>احضر إعلان، وبتنفتح المرحلة '+m+' للأبد.','The last 15 levels unlock with a short ad.<br>Watch one, and level '+m+' stays unlocked for good.')+'</p>'+
   (fail?'<p class="lvf">'+tl('⚠️ الإعلان مش متاح هلق، جرّب كمان مرة','⚠️ No ad available right now, try again')+'</p>':'')+(menu?'<button id="lvback">'+tl('↩️ رجوع','↩️ Back')+'</button>':'')+'</div>',tl('🎬 افتح بإعلان','🎬 Unlock with an ad'),watch);
  const bk=$('lvback');if(bk)bk.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();hide();state='menu';$('intro').style.display='';intro()})};
 const watch=()=>{$('ob').disabled=true;CG.ad('rewarded',ok=>{$('ob').disabled=false;if(ok){lvUnlock(m);hide();toast('🔓 '+tl('انفتحت المرحلة '+m+'!','Level '+m+' unlocked!'),2600);go();return}
  if(++fail>=2){lvUnlock(m);hide();toast('🔓 '+tl('الإعلان مش متاح، فتحناها إلك مجاناً','No ad available, so it is unlocked for free'),3000);go();return}ask()})};
 ask()}
/* بين المراحل: إذا المرحلة الجاية مقفولة بنطلب إعلان المكافأة بدل الإعلان العادي */
function lvAd(m,go){if(lvLocked(m))lvGate(m,go);else CG.ad('midgame',go)}
$('ob').onclick=()=>{initAudio();$('ob2').style.display='none';cb&&cb()};
$('ob2').onclick=()=>{try{localStorage.removeItem('mk_save')}catch(e){}location.reload()};
$('credit').onclick=()=>$('credit').classList.toggle('open');
$('gear').onclick=e=>{e.stopPropagation();$('gearP').classList.toggle('open')};document.addEventListener('pointerdown',e=>{if(!e.target.closest||!e.target.closest('#gear,#gearP'))$('gearP').classList.remove('open')});
let VIB=localStorage.getItem('mk_vib')!=='0';
if(navigator.vibrate){sty('vib','display','');$('vib').classList.toggle('off',!VIB)}
$('vib').onclick=()=>{VIB=!VIB;localStorage.setItem('mk_vib',VIB?'1':'0');$('vib').classList.toggle('off',!VIB);if(VIB)buzz(40);toast(VIB?tl('📳 الاهتزاز شغّال','📳 Vibration on'):tl('📴 الاهتزاز مطفي','📴 Vibration off'));$('vib').blur()};
$('imap').onclick=()=>{initAudio();openLevels()};
$('irec').onclick=()=>{initAudio();$('intro').style.display='none';show('🏆 '+tl('أرقامك القياسية','Your records'),recHTML(),'⬅️ رجوع',()=>{hide();intro()});$('hero').style.display='none'};
$('mapLB').onclick=()=>{$('gearP').classList.remove('open');openLevels()};
$('lmx').onclick=closeLevels;
$('lmb').onclick=e=>{const t=e.target.closest('.lt');if(!t||t.disabled)return;const m=+t.dataset.m;if(m>TOP)return;closeLevels();SND.pick();initAudio();introMusic(false);hide();$('intro').style.display='none';document.body.classList.remove('inmenu');mission=CUR=m;TWCP=0;save();lvGate(m,()=>startMission(),true)};
const QN={auto:['تلقائية','Auto','A'],low:['منخفضة','Low','L'],high:['عالية','High','H']};
function qLabel(){txt('qBl',QN[QM][2])}qLabel();
$('qB').onclick=()=>{QM=QM==='auto'?'low':QM==='low'?'high':'auto';localStorage.setItem('mk_q',QM);applyQ();qLabel();
 toast('🎚️ '+tl('الجودة: ','Quality: ')+tl(QN[QM][0],QN[QM][1])+(QM==='low'?tl(' · أسرع للموبايلات الضعيفة',' · faster on weak phones'):QM==='high'?tl(' · ظلال ودقة كاملة',' · full shadows and resolution'):tl(' · حسب سرعة جهازك',' · adapts to your device')));$('qB').blur()};
$('tutB').onclick=()=>{tutStart();$('gearP').classList.remove('open');toast(tl('🎓 التعليم شغّال: اتبع الإطار الذهبي','🎓 Training on: follow the golden frame'));$('tutB').blur()};
$('tskip').onclick=()=>tutEnd(true);
$('obj').addEventListener('pointerdown',e=>{e.stopPropagation();OBJT=OBJT>0?0:12});
{const mb=$('meleeB');mb.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();initAudio();meleePress()});['pointerup','pointercancel','pointerleave'].forEach(n=>mb.addEventListener(n,()=>meleeRelease()))}
$('savebtn').onclick=()=>{save();toast('💾 انحفظت اللعبة. لما ترجع بتكمّل من بداية المرحلة '+mission)};
$('mute').onclick=()=>{muted=!muted;initAudio();if(muted)IMUS.pause();else if($('intro').style.display==='block')introMusic(true);if(master)master.gain.value=muted?0:.7;put('mute',ico(muted?'mute':'sound'));$('mute').blur()};
let tt;/* مدة الرسالة على قد طولها (الطويلة بتضل أكتر لنلحق نقراها)، وفينا نحدد مدة خاصة */
/* النصايح (شو بيعمل الزر، كيف تسوق...) بتطلع مرتين بس على طول، مش كل ما تفتح اللعبة */
let TIPS={};try{TIPS=JSON.parse(localStorage.getItem('mk_tips')||'{}')}catch(e){}
function tipOK(k){if((TIPS[k]||0)>=2)return false;TIPS[k]=(TIPS[k]||0)+1;try{localStorage.setItem('mk_tips',JSON.stringify(TIPS))}catch(e){}return true}
function toast(s,ms){const t=$('toast');if(s.includes('<svg'))t.innerHTML=s;else t.textContent=s;t.style.opacity=1;clearTimeout(tt);const n=s.replace(/<[^>]*>/g,'').length;tt=setTimeout(()=>t.style.opacity=0,ms||Math.min(4500,Math.max(1800,n*45)))}
/* مؤقّت للمراحل يلي شرطها وقت (متل المرحلة 8: أقل من 4 دقايق): عدّ تنازلي، بيصفرّ تحت الدقيقة وبيحمرّ وبينبض بآخر 30 ثانية */
function tmrHud(){const el=$('tmr');if(!el)return;const g=goal(mission),on=!!(g&&g.lim)&&!MS.won&&(state==='play'||state==='fall'||state==='drop');el.style.display=on?'flex':'none';if(!on)return;
 const now=performance.now();if(!(now<el._pt)){el._pt=now+500;const w=$('wp').getBoundingClientRect();if(w.width){el.style.top=Math.round(w.top+(w.height-el.offsetHeight)/2)+'px';el.style.right=Math.round(innerWidth-w.left+6)+'px'}}
 const r=g.lim-MS.t,v=Math.max(0,Math.ceil(r)),txt=Math.floor(v/60)+':'+String(v%60).padStart(2,'0');el.className=r<=0?'out':r<=30?'hot':r<=60?'warn':'';
 const h=(r<=0?'⌛ ':'⏱ ')+'<b>'+txt+'</b>'+(r<=0?' <small>'+tl('خلص الوقت','Time up')+'</small>':'');if(el._h!==h){el._h=h;el.innerHTML=h}
 if(r<=10&&r>0&&v!==el._b){el._b=v;tone(1500,1500,.05,.05,'square')}}
function hud(){if(cash>LC)EARN+=cash-LC;LC=cash;{const v=Math.max(0,Math.ceil(hp)),k=Math.min(100,v/MAXHP()*100);put('hp',ico('heart')+'<i class="hpb'+(k<35?' low':'')+'"><i style="width:'+k+'%"></i>'+(ARMR>0?'<i class="arb" style="width:'+(ARMR*2)+'%"></i>':'')+'</i><b>'+v+'</b>'+(ARMR>0?'🦺':''))}put('cash',ico('cash')+' '+cash);put('gd',ico('coin')+' '+gold);put('lvb',(LANG==='en'?'LV ':'م ')+mission);const hunting=state==='hunt'||state==='brief';
 put('wp',hunting?ico('gem')+' '+gems+' | '+(uv?ico('uv')+' ':'')+ico(tool)+' '+TNAME[tool]:'👹 '+en.filter(e=>e.hp>0).length);tmrHud();if(!hunting){put('fire',ico(typeof JET!=='undefined'&&JET&&JET.on?'launcher':W[wi].ic));put('wname',W[wi].n)}sty('wname','display',state==='play'?'block':'none');
 {const on=state==='play',st=P.userData.st||0;$('stance').style.display=on?'flex':'none';$('bCr').classList.toggle('on',st===1);$('bPr').classList.toggle('on',st===2)}
 const sw=state==='play'&&OWN().length>1;$('swap').style.display=sw?'block':'none';if(sw)put('swap',ico(W[nextW()].ic)+'<b>⇄</b>');
 {const z=state==='play'&&!!W[wi].zoom;sty('scope','display',z?'block':'none');if(!z&&SCOPE)setScope(false)}
 $('cv').style.visibility=covered&&state==='play'?'visible':'hidden';if(!hunting)arm(P,W[wi].slot)}

/* ===== مرحلة البحث عن الجوهرة ===== */
const TOOLS={uv:'🕶️',pick:'⛏️',bomb:'💣',hand:'🧤',key:'🔑',axe:'🪓'};
const TNAME={pick:'المعول',bomb:'القنبلة',hand:'إزالة الركام',key:'المفتاح',axe:'الفأس'};
let tool='pick',uv=false,H=null,useCd=0,bag=[],gems=LG,baseDown=false,boomT=0;
const hg=new THREE.Group();scene.add(hg);
const glow=new THREE.MeshBasicMaterial({color:0x7dffea,fog:false});
/* جوهرة مقطوعة: تاج وقاعدة بأوجه مسطحة */
const M_cut=new THREE.MeshPhongMaterial({color:0x46dcff,emissive:0x0d5c78,specular:0xffffff,shininess:120,flatShading:true,fog:false});
function gemModel(){const g=new THREE.Group();cyl(.3,.55,.24,M_cut,0,.12,0,g,8);cyl(.55,.001,.6,M_cut,0,-.3,0,g,8);return g}
/* رسومات العلامات المتوهجة */
function decal(w,h,paint){const t=tex(128,(c,s)=>{c.clearRect(0,0,s,s);c.fillStyle=c.strokeStyle='#7dffea';c.lineWidth=6;c.lineCap='round';paint(c)});
 const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,fog:false}));m.rotation.x=-Math.PI/2;return m}
const oval=(c,x,y,a,b)=>{c.beginPath();c.ellipse(x,y,a,b,0,0,7);c.fill()};
/* طبعة حذاء: نعل أمامي بنقشة، وكعب */
const boot=left=>decal(.48,.9,c=>{c.save();c.scale(1,1);oval(c,64+(left?4:-4),42,27,38);oval(c,64,106,20,19);c.globalCompositeOperation='destination-out';c.lineWidth=5;[18,32,46,60,100,113].forEach(y=>{c.beginPath();c.moveTo(36,y+5);c.lineTo(64,y-3);c.lineTo(92,y+5);c.stroke()});c.restore()});
/* ختم الجوهرة: دائرتان وأشعة وشكل ماسة */
const sigil=size=>decal(size,size,c=>{[58,44].forEach(r=>{c.beginPath();c.arc(64,64,r,0,7);c.stroke()});for(let i=0;i<8;i++){const a=i*Math.PI/4;c.beginPath();c.moveTo(64+Math.cos(a)*47,64+Math.sin(a)*47);c.lineTo(64+Math.cos(a)*56,64+Math.sin(a)*56);c.stroke()}
 c.beginPath();[[44,45],[84,45],[99,61],[64,99],[29,61]].forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.stroke();c.beginPath();c.moveTo(29,61);c.lineTo(99,61);c.moveTo(44,45);c.lineTo(64,99);c.lineTo(84,45);c.stroke()});
function place(m,x,y,z){m.position.set(x,y,z);hg.add(m);return m}
/* أدوات يحملها المقاتل */
const held={};
/* لكل أداة: نقطة المسكة (بإحداثياتها)، ميلتها لقدّام، وحجمها بإيد المقاتل */
const TGRIP={pick:[[0,-.13,-.09],-.15],axe:[[0,-.13,-.09],-.15],bomb:[[0,0,.1],0,.55],key:[[0,0,-.12],-.2,.8],stick:[[0,-.12,-.08],.5],sword:[[0,-.12,-.08],.35]};
(function(){const ag=P.userData.ag,mk=n=>{const g=new THREE.Group();g.position.set(.1,.5,.7);g.visible=false;ag.add(g);held[n]=g;return g};
 const haft=g=>{cyl(.04,.05,1,M_wood,0,.15,.15,g).rotation.x=.7;cyl(.058,.058,.26,M_grip,0,-.13,-.09,g).rotation.x=.7};
 const head=g=>{const h=new THREE.Group();h.position.set(0,.5,.45);h.rotation.x=.7;g.add(h);return h};
 let g=mk('pick');haft(g);let h=head(g);bx(.13,.15,.18,M_black,0,0,0,h);
 [1,-1].forEach(d=>{const a=cyl(.045,.065,.28,M_steel,0,-.01,d*.2,h);a.rotation.x=d*(Math.PI/2+.12);const b=cyl(.004,.045,.26,M_steel,0,-.06,d*.45,h);b.rotation.x=d*(Math.PI/2+.38)});
 g=mk('axe');haft(g);h=head(g);bx(.11,.17,.16,M_black,0,0,0,h);bx(.07,.2,.14,M_steel,0,0,.14,h);
 const blade=cyl(.24,.12,.16,M_steel,0,0,.28,h,4);blade.rotation.x=Math.PI/2;blade.scale.x=.16;bx(.035,.34,.025,0xe8eef3,0,0,.365,h);
 g=mk('bomb');sph(.19,M_olive,0,0,.1,g).scale.y=1.2;[-.08,.04].forEach(y=>{const t=mesh(geo('band',()=>new THREE.TorusGeometry(.185,.014,6,18)),M_black,0,y,.1,g);t.rotation.x=Math.PI/2});
 cyl(.07,.08,.1,M_steel,0,.26,.1,g);bx(.05,.24,.03,M_steel,0,.2,.22,g).rotation.x=-.5;mesh(geo('ring',()=>new THREE.TorusGeometry(.06,.012,6,14)),M_gold,.1,.31,.1,g);
 g=mk('key');keyShape(g,M_gold).position.z=.1;
 g=mk('hand');[-.3,.06].forEach((x,i)=>{bx(.15,.09,.17,0xc9761f,x,-.03,.04,g);cyl(.095,.095,.09,M_black,x,-.03,-.09,g).rotation.x=Math.PI/2;[-.05,0,.05].forEach(a=>cyl(.024,.024,.13,0xe09034,x+a,-.03,.18,g).rotation.x=Math.PI/2);cyl(.027,.027,.1,0xe09034,x+(i?-.1:.1),-.03,.08,g).rotation.set(Math.PI/2,0,i?.6:-.6)})})();
(function(){const ag=P.userData.ag,mk=n=>{const g=new THREE.Group();g.position.set(.1,.5,.7);g.visible=false;ag.add(g);held[n]=g;const a=new THREE.Group();a.rotation.x=.7;a.position.set(0,-.12,-.08);g.add(a);return a};
 let a=mk('stick');cyl(.04,.045,1.15,lam(0x4a3220),0,.42,0,a);cyl(.05,.05,.24,M_grip,0,-.02,0,a);cyl(.047,.047,.04,M_steel,0,.98,0,a);
 a=mk('sword');cyl(.032,.034,.24,M_grip,0,0,0,a);bx(.26,.04,.06,M_gold,0,.14,0,a);sph(.04,M_gold,0,-.14,0,a);bx(.07,.92,.018,M_steel,0,.62,0,a);
 const tip=cyl(.001,.05,.12,M_steel,0,1.13,0,a,4);tip.scale.z=.26;bx(.012,.86,.02,0xe8eef3,0,.6,.002,a)})();
function keyShape(par,m){const k=new THREE.Group();par.add(k);const ring=mesh(geo('bow',()=>new THREE.TorusGeometry(.13,.035,8,20)),m,0,0,-.22,k);ring.rotation.x=Math.PI/2;
 cyl(.032,.032,.46,m,0,0,.14,k).rotation.x=Math.PI/2;[[.27,.12],[.35,.08]].forEach(a=>bx(a[1],.04,.05,m,a[1]/2,0,a[0],k));return k}
const goggles=new THREE.Group();goggles.visible=false;P.userData.up.add(goggles);
[-.095,.095].forEach(x=>{cyl(.085,.085,.09,M_black,x,1.07,.29,goggles,12).rotation.x=Math.PI/2;const m=new THREE.Mesh(new THREE.SphereGeometry(.064,12,8),new THREE.MeshBasicMaterial({color:0xb06bff}));m.scale.z=.35;m.position.set(x,1.07,.337);goggles.add(m)});
bx(.05,.03,.05,M_black,0,1.07,.32,goggles);mesh(new THREE.TorusGeometry(.292,.022,6,24),M_black,0,1.07,0,goggles).rotation.x=Math.PI/2;

function setUV(v){uv=v;goggles.visible=v;
 skyCol(v);
 if(H)for(const m of H.marks)m.visible=v&&!H.found;toolUI()}
function setTool(t){if(state!=='hunt')return;if(t==='uv'){setUV(!uv);SND.uv();return}
 if(t==='key'&&!(H&&H.hasKey)){toast('🔑 ما معك مفتاح بعد');return}tool=t;SND.step();toolUI()}
function toolUI(){const on=(state==='hunt'||state==='brief')&&PH.st!=='ext'&&PH.st!=='mid';$('tools').style.display=on?'flex':'none';
 put('fire',ico(on?tool:W[wi].ic));P.userData.gun.visible=!on;if(on){P.userData.hold.forEach((q,k)=>q.visible=k===0);P.userData.w=-1}else arm(P,W[wi].slot);for(const n in held)held[n].visible=on&&n===tool&&!(n==='hand'&&P.userData.sol); /* الكفوف القديمة: المقاتل الحقيقي إلو إيدين */
 for(const b of $('tools').children){const t=b.dataset.t;b.className=(t==='uv'?uv:t===tool)?'on':'';b.style.opacity=t==='key'&&!(H&&H.hasKey)?.35:1}}
function spot(){let x,z,i=0;do{x=rnd(-34,34);z=rnd(-34,32)}while((!free(x,z,1.8)||dd({x,z},P.position)<14)&&++i<400);return{x,z}}
const where=p=>(p.z<-8?'الشمالية':p.z>12?'الجنوبية':'الوسطى')+(p.x<-8?' من جهة اليسار':p.x>8?' من جهة اليمين':' قرب الطريق');
function mark(m){m.visible=false;H.marks.push(m);return m}
function pile(x,z){const g=new THREE.Group();for(let i=0;i<14;i++){const m=bx(rnd(.4,1),rnd(.25,.6),rnd(.4,1),i%4?M_conc:M_wood,rnd(-.9,.9),rnd(.1,.5),rnd(-.9,.9),g);m.rotation.set(rnd(-.5,.5),rnd(0,3),rnd(-.5,.5))}g.position.set(x,0,z);hg.add(g);return g}
function chestModel(x,z){const g=new THREE.Group();bx(1.5,.8,1,M_wood,0,.4,0,g);const lid=new THREE.Group();lid.position.set(0,.8,-.5);g.add(lid);bx(1.55,.28,1.05,M_wood,0,.14,.5,lid);
 [-.55,.55].forEach(a=>{bx(.12,.84,1.04,0x33363a,a,.4,0,g);bx(.12,.3,1.08,0x33363a,a,.14,.5,lid)});bx(.26,.3,.08,0xe8b923,0,.65,.53,g);g.position.set(x,0,z);hg.add(g);return{g,lid}}

function prepareHunt(){
 if(!bag.length)bag=['dirt','rock','rubble','chest','tree'].sort(()=>Math.random()-.5);
 const vrocks=rocks.filter(k=>k.m.visible&&cov.includes(k.c)); /* بس الصخور الظاهرة: بعض المراحل بتخبّي صخور تحت بناياتها */
 let type=bag.pop();if(TU&&TU.on&&mission===1){const i=bag.indexOf('rubble');if(type!=='rubble'&&i>=0){bag[i]=type}type='rubble'} /* أول مرة مع التعليم: أسهل بحث (الركام جنب القاعدة) */if(type==='rock'&&!vrocks.length)type='dirt';if(type==='tree'&&!trees.some(t=>t.g.visible&&Math.abs(t.x)<40&&Math.abs(t.z)<40))type='chest';
 H={type,marks:[],time:0,hits:0,found:false,hasKey:false,bomb:null,fall:null,t:0,beep:0,piles:[],holes:0};
 let clue;
 if(type==='dirt'){H.p=spot();tool='pick';clue='الجوهرة مدفونة تحت التراب.\nكاشف المعادن شغّال: كل ما صفّر أسرع كنت أقرب.\nاحفر بالمعول ⛏️'}
 if(type==='rock'){const k=vrocks[Math.floor(Math.random()*vrocks.length)];H.target=k;H.p={x:k.x,z:k.z};tool='bomb';
  const y=k.s*1.75+.15;mark(place(sigil(Math.max(1.4,k.s*1.3)),k.x,y,k.z));
  clue='الجوهرة محبوسة بقلب صخرة بالمنطقة '+where(H.p)+'.\nالنظارة 🕶️ بتكشف علامتها، والقنبلة 💣 بتفجرها.\nابتعد قبل الانفجار!'}
 if(type==='rubble'){const at=[[-6,-26],[6,-25],[-4,-35],[6,-35]];const win=Math.floor(Math.random()*4);
  H.piles=at.map((a,i)=>({x:a[0],z:a[1],g:pile(a[0],a[1]),n:0,gem:i===win}));H.p=H.piles[win];tool='hand';
  for(let i=1;i<=12;i++){const t=i/13,x=H.p.x*t+(i%2?.3:-.3),z=-14+(H.p.z+14)*t,m=mark(place(boot(i%2),x,.07,z));m.rotation.z=Math.atan2(-H.p.x,-(H.p.z+14))}
  clue='الجوهرة تحت أنقاض القاعدة.\nالنظارة 🕶️ بتبيّن آثار أقدام متوهجة.\nأزل الركام 🧤'}
 if(type==='chest'){H.p=spot();H.chest=chestModel(H.p.x,H.p.z);H.chestCov={x:H.p.x,z:H.p.z,hx:.8,hz:.55,low:true};cov.push(H.chestCov);
  let k,i=0;do{k=spot()}while(dd(k,H.p)<15&&++i<50);H.keyPos=k;tool='hand';
  const kk=keyShape(hg,glow);kk.position.set(k.x,.5,k.z);kk.scale.setScalar(2.2);
  H.keyMarks=[mark(place(sigil(1.5),k.x,.08,k.z)),mark(kk),mark(bx(.05,3,.05,glow,k.x,2.4,k.z,hg))];
  clue='الجوهرة بصندوق مقفول بالمنطقة '+where(H.p)+'.\nالمفتاح بالمنطقة '+where(k)+' وما بيبين إلا بالنظارة 🕶️\nبعدها افتح الصندوق بالمفتاح 🔑'}
 if(type==='tree'){const list=trees.filter(t=>t.g.visible&&Math.abs(t.x)<40&&Math.abs(t.z)<40),k=list[Math.floor(Math.random()*list.length)];H.target=k;H.p={x:k.x,z:k.z};tool='axe';
  mark(place(sigil(2.4),k.x,.09,k.z));mark(cyl(.45,.45,.18,glow,k.x,1.1,k.z,hg));
  clue='الجوهرة مخبأة بجذع شجرة بالمنطقة '+where(H.p)+'.\nعلامتها السرية بتبين بالنظارة 🕶️ بس.\nاقطع الشجرة بالفأس 🪓'}
 H.clue=clue}
function startHunt(){carOut(true);gliderOut(true);jetGround();tankOut(true);boatOut(true);if(heliOn()){HELI.alt=0;heliOut(true);HELI.m.position.y=1.25}state='brief';P.userData.st=0;openGate(true);if(breach){scene.remove(breach.m);breach=null}breachUI();fb=false;covered=false;shotT=9;useCd=.6;P.userData.ft=0;
 for(const b of bul)scene.remove(b.m);for(const c of crates)scene.remove(c.m);bul.length=crates.length=0;
 prepareHunt();txt('side','');sty('mapB','display','none');$('on').textContent='💎 '+H.clue.split('\n').join(' · ');$('bf').style.width='0%';toolUI();hud();SND.pick();
 show('💎 مهمة الجوهرة',H.clue,'ابدأ البحث',()=>{state='hunt';hide();OBJT=14})} /* التلميح كامل فوق أول 14 ثانية، وبعدين بكبسة عليه */
function resetHunt(){if(H&&H.chestCov){const i=cov.indexOf(H.chestCov);if(i>=0)cov.splice(i,1)}
 H=null;baseDown=false;boomT=0;while(hg.children.length)hg.remove(hg.children[0]);
 for(const o of [...rocks,...trees]){const m=o.m||o.g;m.visible=true;m.rotation.x=0;m.rotation.z=0;if(!cov.includes(o.c))cov.push(o.c)}
 if(!cov.includes(BASE_COV))cov.push(BASE_COV);setUV(false)}
function reveal(x,z,y){if(H.found)return;H.found=true;H.t=0;H.gem=place(gemModel(),x,y||.6,z);
 for(const m of H.marks)m.visible=false;SND.gem();spark(x,1,z,0x9ff6ff,24,4,1,.8);toast('💎 لقيت الجوهرة!')}
function say(s){toast(s)}
function huntMove(dt,moving){huntUpdate(dt,moving);medUpdate(dt);if(P.userData.step)SND.step();
 for(let i=coins.length-1;i>=0;i--){const c=coins[i];c.m.rotation.y+=dt*4;if(dd(c.m.position,P.position)<1.6){c.k?gold++:cash+=10;SND.pick();scene.remove(c.m);coins.splice(i,1)}}}
/* استخدام الأداة المختارة */
function use(){const p=P.position;useCd=.55;H.swing=.35;
 const nearT=(o,r)=>dd(p,o)<r,face=o=>{P.rotation.y=Math.atan2(o.x-p.x,o.z-p.z)};
 const fx0=p.x+Math.sin(P.rotation.y)*1,fz0=p.z+Math.cos(P.rotation.y)*1;
 if(tool==='bomb'){if(H.bomb){useCd=.2;return}const m=new THREE.Group();sph(.27,M_olive,0,.3,0,m).scale.y=1.2;cyl(.09,.1,.14,M_steel,0,.64,0,m);bx(.06,.3,.04,M_steel,.17,.52,0,m).rotation.z=.5;const f=new THREE.Mesh(new THREE.SphereGeometry(.1,8,6),new THREE.MeshBasicMaterial({color:0xff5522}));f.position.y=.76;m.add(f);
  /* توضع القنبلة عند قدمي المقاتل */
  m.position.set(p.x,0,p.z);hg.add(m);H.bomb={m,f,t:2.5,tick:0};say('💣 ابتعد! الانفجار بعد ثانيتين ونص');return}
 if(tool==='pick'){SND.dig();spark(fx0,.2,fz0,0x7a5a34,9,3,.5,.9);
  if(H.type==='dirt'&&nearT(H.p,2.1)){face(H.p);H.hits++;flat0(H.p.x,H.p.z,.4+H.hits*.2);if(H.hits>=4)reveal(H.p.x,H.p.z);else say('⛏️ في شي تحت التراب... '+H.hits+'/4')}
  else{if(H.holes<12){H.holes++;flat0(fx0,fz0,.35)}say('ما في شي هون')}return}
 if(tool==='axe'){const t=trees.filter(t=>t.g.visible&&dd(p,t)<2).sort((a,b)=>dd(p,a)-dd(p,b))[0];if(!t){say('🪓 قرّب من جذع شجرة');return}face(t);SND.chop();spark(t.x,1.2,t.z,0xc99a5a,9,3,.5,.8);
  if(H.fall)return;t.hits=(H.chop===t?t.hits:0)+1;H.chop=t;
  if(H.type==='tree'&&t===H.target){if(t.hits>=5){H.fall={t,time:0};SND.fall()}else say('🪓 '+t.hits+'/5')}else if(t.hits===3)say('هالشجرة فاضية');return}
 if(tool==='hand'){const q=H.piles.find(q=>q.g.visible&&dd(p,q)<2.6);
  if(q){face(q);q.n++;SND.rubble();spark(q.x,.6,q.z,0x9a988f,10,3,.6,1);q.g.scale.setScalar(1-q.n*.22);
   if(q.n>=3){q.g.visible=false;q.gem?reveal(q.x,q.z):say('ما في شي تحت هالركام')}return}
  if(H.type==='chest'&&nearT(H.p,2.4)){say('🔒 الصندوق مقفول، بدك المفتاح');return}say('🧤 ما في ركام قريب');return}
 if(tool==='key'){if(H.type==='chest'&&nearT(H.p,2.4)){face(H.p);SND.unlock();H.chest.lid.rotation.x=-1.9;reveal(H.p.x,H.p.z,1.1)}else say('🔑 قرّب من الصندوق')}}
function flat0(x,z,r){const m=new THREE.Mesh(new THREE.CircleGeometry(r,16),lam(0x2e2012));m.rotation.x=-Math.PI/2;m.position.set(x,.05+Math.random()*.01,z);hg.add(m)}
function explode(){const b=H.bomb,p=b.m.position;hg.remove(b.m);H.bomb=null;SND.boom();blast3d(p.x,.8,p.z,1.1);
 if(dd(p,P.position)<3.5){hp=Math.max(1,hp-25);SND.hurt();say('💥 كنت قريب كتير! −25 صحة')}
 for(const k of rocks){if(!k.m.visible||dd(p,k)>k.c.r+2.2)continue;k.m.visible=false;const i=cov.indexOf(k.c);if(i>=0)cov.splice(i,1);spark(k.x,1,k.z,0x75756c,26,7,1.1,2.5);
  if(H.type==='rock'&&k===H.target)reveal(k.x,k.z);else say('هالصخرة فاضية')}
 if(H.type==='rock'&&!H.found&&!H.target.m.visible)reveal(H.target.x,H.target.z)} /* احتياط: إذا صخرة الجوهرة اختفت بأي طريقة، الجوهرة بتطلع مكانها */
function huntUpdate(dt,moving){H.time+=dt;useCd-=dt;
 if(!H.found&&(fb||K[' ']||K.e)&&useCd<=0)use();
 anim(P,dt,false);
 if(H.swing>0){H.swing-=dt;const s=Math.sin((1-H.swing/.35)*Math.PI);P.userData.arms.rotation.x=tool==='pick'||tool==='axe'?-1.2*s:.35*s}
 if(H.bomb){const b=H.bomb;b.t-=dt;b.tick-=dt;b.f.visible=Math.floor(b.t*8)%2===0;if(b.tick<=0){SND.tick();b.tick=Math.max(.12,b.t*.22)}if(b.t<=0)explode()}
 if(H.fall){const f=H.fall;f.time+=dt;f.t.g.rotation.z=Math.min(1,f.time*f.time*.8)*1.5;f.t.mat.opacity=1;
  if(f.time>1.25){f.t.g.visible=false;const i=cov.indexOf(f.t.c);if(i>=0)cov.splice(i,1);H.fall=null;SND.boom();reveal(f.t.x,f.t.z)}}
 let signal=0;
 if(H.type==='dirt'&&!H.found){const d=dd(P.position,H.p);signal=Math.max(0,1-d/40);H.beep-=dt;if(H.beep<=0){SND.beep(600+signal*900);H.beep=d<2.1?.1:Math.min(1.5,.12+d*.04)}
  $('on').textContent=d<2.1?'📡 الإشارة بأقصاها: احفر هون!':'📡 قوة الإشارة'}
 if(H.type==='chest'&&!H.hasKey&&uv&&dd(P.position,H.keyPos)<1.6){H.hasKey=true;for(const m of H.keyMarks){m.visible=false;H.marks.splice(H.marks.indexOf(m),1);hg.remove(m)}tool='key';SND.pick();say('🔑 لقيت المفتاح!');toolUI()}
 if(H.found){H.t+=dt;const g=H.gem;g.rotation.y+=dt*3;g.position.y=Math.min(3,g.position.y+dt*1.4);if(Math.random()<dt*10)spark(g.position.x,g.position.y,g.position.z,0xd8fbff,3,2,.6,.5);
  $('on').textContent='💎 تم إيجاد الجوهرة';if(H.t>2.2){if(PH.ext&&PH.st!=='ext'&&PH.st!=='fin'){phExtract()}else{state='won';win()}}}
 $('bf').style.width=(H.found?100:signal*100)+'%'}

