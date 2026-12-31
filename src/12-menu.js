/* ===== مشهد شاشة البداية: المقاتل بيتمشّى بالساحة، بيوقف، بيدير وبيطخ رشقات، والكاميرا بتلف حواليه ===== */
const DM={ph:'walk',t:0,tx:0,tz:21,cd:0,fx:0,fz:-1,run:false,init:false};
function demoNext(){for(let i=0;i<60;i++){const x=rnd(-7,7),z=rnd(13,23);if(free(x,z,1)&&Math.hypot(x-P.position.x,z-P.position.z)>3){DM.tx=x;DM.tz=z;break}}DM.ph='walk';DM.run=Math.random()<.45}
function demoTick(dt){const u=P.userData,p=P.position;
 {const mc=menuCh();P.visible=!CHARS[mc]||!!CHC[mc]||CHL[mc]===2} /* بشاشة البداية ما منفرجي غير الفأر: لحد ما يتحمّل المقاتل مخفي (وإذا فشل تحميله كلياً منرجع للجندي) */
 if(!DM.init){DM.init=true;p.set(0,0,21);wi=3;fitGuns(P);camDist=9;camPitch=.1;DM.ct=0;demoNext()}
 arm(P,1);
 if(DM.ph==='walk'){const dx=DM.tx-p.x,dz=DM.tz-p.z,d=Math.hypot(dx,dz);
  if(d<.3){DM.ph='fire';DM.t=rnd(1.3,2.2);const a=rnd(-Math.PI,Math.PI);DM.fx=Math.sin(a);DM.fz=Math.cos(a)}
  else{const ox=p.x,oz=p.z,st=Math.min(d,(DM.run?5.5:2.6)*dt);p.x+=dx/d*st;p.z+=dz/d*st;push(p,BODY);turn(P,Math.atan2(dx,dz),10,dt);
   if(Math.hypot(p.x-ox,p.z-oz)<st*.3)demoNext()}} /* علق بشي؟ منروح لمطرح تاني */
 else{DM.t-=dt;DM.cd-=dt;const want=Math.atan2(DM.fx,DM.fz),df=Math.atan2(Math.sin(want-P.rotation.y),Math.cos(want-P.rotation.y));turn(P,want,12,dt);
  if(DM.cd<=0&&Math.abs(df)<.25){shoot(p,DM.fx,DM.fz,true,1,.05,null,0);DM.cd=.12;u.ft=.05;SND.shot(1,.45)}
  if(DM.t<=0)demoNext()}
 anim(P,dt,false);
 /* الرصاص (بالقايمة ما في أعداء): بيمشي وبيضرب بالحيطان وبيطلع شرار */
 for(let i=bul.length-1;i>=0;i--){const b=bul[i],q=b.m.position;b.t-=dt;let hit=b.t<=0;const n=Math.ceil(34*dt/.25)||1;
  for(let k=0;k<n&&!hit;k++){q.x+=b.vx*dt/n;q.z+=b.vz*dt/n;if(blocked(b,q.x,q.z)){hit=true;spark(q.x,q.y,q.z,0xd8c9a0,6,2.5,.3)}}
  if(hit){scene.remove(b.m);bul.splice(i,1)}}
 DM.ct+=dt;camYaw=CAM0.yaw+Math.sin(DM.ct*.18)*.75;follow()} /* الكاميرا بتتمايل يمين وشمال من جهة الطريق، لحتى ما تفوت بالشجر */
function update(dt){
 effects(dt);wxTick(dt);
 birdT-=dt;if(birdT<=0){if(WX!=='night'&&WX!=='storm')SND.bird();birdT=rnd(2.5,7)}
 if(plane){plane.position.x+=(state==='drop'&&!jumped?13:state==='drop'&&T<4?22:30)*dt;for(const p of plane.userData.props)p.rotation.x+=dt*35;if(plane.userData.ro)spinHeli(plane,dt);
  engineVol(.28*Math.max(0,1-Math.abs(plane.position.x)/110));if(plane.position.x>120){scene.remove(plane);plane=null;engineStop()}}
 if(state==='menu'&&$('intro').style.display==='block'){demoTick(dt);return}
 if(state==='menu'||state==='over'){if(!P.userData.dying)anim(P,dt,false);follow();return}
 evFog(dt);
 if(state==='adwait')return;
 if(state==='ending'){endTick(dt);return}
 if(hole){hole.t+=dt;hole.glow.scale.x=hole.glow.scale.z=1+Math.sin(hole.t*5)*.22;hole.beam.visible=state!=='dive'}
 if(EV){if(EV.ph==='go')evLeave(dt);else if(EV.ph==='in'||EV.ph==='wait'||EV.ph==='hold')evTick(dt)}
 if(TRV&&TRV.ph==='go')trLeave(dt);
 if(state==='trride'){trRideTick(dt);return}if(state==='trin'){trArrive(dt);return}
 if(state==='evac'){evRide(dt);return}if(state==='evin'){evArrive(dt);return}
 if(state==='hfly'){T+=dt;const h=TW.heli,e=Math.max(0,T-.6);spinHeli(h,dt*1.6);h.position.y+=dt*(e>0?Math.min(9,e*7):0);h.position.z-=dt*Math.min(22,e*e*6);h.rotation.z=Math.min(.18,e*.1);
  orbit(h.position.x,h.position.y,h.position.z,camDist*1.4,.35,camYaw);
  if(T>3.4){try{engineStop()}catch(e){}if(UNL)mission++;UNL=false;state='adwait';lvAd(mission,()=>startMission())}return} /* الهليكوبتر بتطير فيك من سطح العمارة */
 if(state==='dive'){T+=dt;const h=hole.m.position;P.position.x+=(h.x-P.position.x)*Math.min(1,dt*9);P.position.z+=(h.z-P.position.z)*Math.min(1,dt*9);
  P.position.y=T<.3?Math.sin(T/.3*Math.PI)*1.2:-(T-.3)*5;P.rotation.y+=dt*11;anim(P,dt,false);orbit(h.x,.5,h.z-1.5,camDist*.8,camPitch,camYaw);
  if(T>1.1){if(UNL)mission++;UNL=false;state='adwait';lvAd(mission,()=>startMission())}return} /* إعلان بين المراحل (CrazyGames بس، وهو بيقرر إذا في) */
 if(state==='fall'){vfall=Math.min(17,vfall+16*dt);P.position.y-=vfall*dt;P.rotation.x=.75+Math.sin(P.position.y*.35)*.12;P.rotation.z=Math.sin(P.position.y*.22)*.25;anim(P,dt,false);
  windT-=dt;if(windT<=0){SND.wind();windT=.45}
  steer(3,dt);sty('jump','display','flex');
  /* أول مرة (وقت التعليم): ما منعاقب اللاعب الجديد، منفتحله المظلة لحالها قبل الأرض */
  if(TU&&TU.on&&P.position.y<7){openChute();toast(tl('🪂 فتحنالك المظلة هالمرة · بالمرة الجاية افتحها إنت!','🪂 We opened your parachute this time · next time it is up to you!'),2600);return}{const h=Math.max(0,Math.ceil(P.position.y));txt('jump','🪂 افتح المظلة · '+h+'م');$('jump').classList.toggle('warn',h<12)}
  if(P.position.y<=0){P.position.y=0;state='play';P.rotation.x=P.rotation.z=0;clearSky();push(P.position,BODY);sty('jump','display','none');$('jump').classList.remove('warn');
   hp=Math.max(1,hp-Math.round(MAXHP()/2));shakeT=.7;SND.land();SND.hurt();spark(P.position.x,.2,P.position.z,0x9a8458,40,6,1);toast('💥 ما فتحت المظلة! وقعت وخسرت نص صحتك');hud();follow();return}
  orbit(P.position.x,P.position.y,P.position.z-1,camDist*.75,clamp(camPitch+.2,.4,1.35),camYaw);return}
 if(state==='drop'){
  if(!jumped){
   if(plane.position.x>=30){jump();return}
   else{const far=cam.aspect<1?1.55:1;sty('jump','display',plane.position.x>=-30?'flex':'none');
    orbit(plane.position.x,plane.position.y-1,DZ,34*far*camDist/CAM0.dist,clamp(.2+camPitch-CAM0.pitch,-.15,1.2),.49+camYaw);return}}
  T+=dt;P.position.y=Math.max(0,P.position.y-(P.position.y>24?11:6.5)*dt);steer(4.5,dt);P.rotation.z=Math.sin(T*2)*.08;anim(P,dt,false);
  chute.position.copy(P.position);chute.rotation.z=P.rotation.z;
  if(P.position.y<=0){state='play';P.rotation.z=0;clearSky();push(P.position,BODY);scene.remove(chute);chute=null;SND.land();spark(P.position.x,.2,P.position.z,0x9a8458,18,3,.7);toast('🎯 '+NAMES[(mission-1)%3])}
  follow();return}
 if(state==='brief'){anim(P,dt,false);follow();return}
 if(state==='won'){anim(P,dt,false);if(TW)towerWin(dt);if(TRN)trainWin(dt);follow();return}
 /* اللاعب */
 let mx=jx+((K.d||K.arrowright)?1:0)-((K.a||K.arrowleft)?1:0),mz=jy+((K.s||K.arrowdown)?1:0)-((K.w||K.arrowup)?1:0);if(SCOPE)mx=mz=0;const ml=Math.hypot(mx,mz);
 if(ml>1){mx/=ml;mz/=ml}
 if(P.userData.climb){climbUpdate(dt);mx=mz=0}
 if(CAR&&CAR.on){carDrive(dt,mx,mz);mx=mz=0}
 if(horseOn()){horseDrive(dt,mx,mz);mx=mz=0}else horseIdle(dt);
 if(heliOn()){heliFly(dt,mx,mz);mx=mz=0}
 if(gliderOn()){gliderFly(dt,mx,mz);mx=mz=0}
 if(jetOn()){jetFly(dt,mx,mz);mx=mz=0}
 if(tankOn()){tankDrive(dt,mx,mz);mx=mz=0}
 if(boatOn()){boatDrive(dt,mx,mz);mx=mz=0}
 if(TRN&&TRN.drive){mx=mz=0}
 /* الحركة بالنسبة لاتجاه الكاميرا */
 {const c=Math.cos(camYaw),s=Math.sin(camYaw),a=mx,b=mz;mx=a*c+b*s;mz=b*c-a*s}const ox=P.position.x,oz=P.position.z,sp=(P.userData.swim?3.2:[7,3.6,1.8*(1+.4*((typeof PK==='object'&&PK&&PK.crawl)||0))][P.userData.st||0])*spdM();P.position.x+=mx*sp*dt;P.position.z+=mz*sp*dt;
 if(!P.userData.climb&&!(CAR&&CAR.on)&&!horseOn()&&!heliOn()&&!jetOn()&&!tankOn()&&!boatOn()&&!gliderOn()){if(state==='play'&&(P.position.y>0||pjv>0)){pjv-=(curTh==='moon'?9:24)*dt;P.position.y=Math.max(0,P.position.y+pjv*dt);if(!P.position.y)pjv=0}push(P.position,BODY)}
 /* عند الانزلاق على حاجز يلتفت الجسم نحو اتجاه الحركة الفعلي */
 let hx=P.position.x-ox,hz=P.position.z-oz;if(Math.hypot(hx,hz)<dt){hx=mx;hz=mz}
 const moving=!P.userData.climb&&ml>.15;
 if(state==='hunt'){if(moving){turn(P,Math.atan2(hx,hz),14,dt)}swimTick(dt);huntMove(dt,moving);if(intoHole())return;hud();follow();return}
 if(state==='portal'){if(moving)turn(P,Math.atan2(hx,hz),14,dt);anim(P,dt,false);if(P.userData.step)SND.step();medUpdate(dt);hud();follow();
  if(hole&&dd(P.position,hole.m.position)<1.5){state='dive';T=0;SND.chute()}return}
 INV-=dt;swimTick(dt);const firing=!CHOP&&!MCB.blk&&!(MCB.sw>0)&&!P.userData.climb&&!P.userData.swim&&!jetOn()&&!tankOn()&&!gliderOn()&&(fb||K[' ']);shotT=firing?0:shotT+dt;
 const around=nextTo(P.position);covered=!moving&&!CHOP&&shotT>.25&&around.length>0&&!P.userData.climb;
 /* الهدف: أول شي العدو يلي الطلقة بتوصله فعلاً. يلي ورا أكياس رمل (والأكياس مش حدّك) بس إذا ما في غيره */
 let tg=null,te=null,bd=W[wi].range||24,tb=null,bb=bd;{const ov=nextTo(P.position);
  for(const e of en){const d=dd(e.g.position,P.position);if(d>=bd&&d>=bb||!(heliOn()||sight(P.position,e.g.position,e.wc)))continue;
   if(e.wc||e.g.position.y>1||lowClear(P.position,e.g.position,ov)){if(d<bd){bd=d;te=e;tg=e.g.position}}else if(d<bb){bb=d;tb=e}}
  if(!te&&tb){te=tb;tg=tb.g.position;if((fb||K[' '])&&!P.userData.climb&&(LCT-=dt)<=0){LCT=4;toast('🧱 العدو ورا ساتر، طلقاتك عم تعلق فيه · غيّر مكانك')}}
  {const me=MA.on&&fb?mouseTarget(W[wi].range||24):null;if(me){te=me;tg=me.g.position}}}
 if(!tg&&gate.open&&base.hp>0&&dd(base.position,P.position)<30){const p=P.position,q={x:clamp(p.x,-4.9,4.9),z:clamp(p.z,-34.9,-25.1)};if(sight(p,q,BASE_COV))tg=base.position}
 let xt=null;if(!tg){xt=extraTarget();if(xt)tg=xt.pos}
 if(!tg&&!jetOn()){let rb=null,rd=W[wi].range||30;for(const r of RIBS)if(r.hp>0){const d=dd(r.m.position,P.position);if(d<rd){rd=d;rb=r}}if(rb){xt={pos:rb.m.position,skip:null,vy:0};tg=rb.m.position}
  else if(SHIP&&!SHIP.down&&Math.hypot(P.position.x-SHIPX,P.position.z-SHIPZ)<(W[wi].range||30)+4){const q={x:SHIPX-3,y:1,z:clamp(P.position.z,SHIPZ-15,SHIPZ+15)};xt={pos:q,skip:null,vy:0};tg=q}}
 if(!tg&&!heliOn()&&!jetOn()){const h=nearEH();if(h){const q=h.m.position;xt={pos:q,skip:null,vy:(q.y-1)/Math.max(1,dd(q,P.position))*34};tg=q}}
 /* بالسكوب: الهدف هو العدو اللي تحت الصليب (ولا شي = الطلقة بتروح مطرح ما عم تأشّر) */
 if(SCOPE){tg=null;te=null;xt=null;let bm=.5;const sx=Math.sin(SY),sz=Math.cos(SY),R=W[wi].range||40;
  for(const e of en){if(e.hp<=0)continue;const p=e.g.position,ax=p.x-P.position.x,az=p.z-P.position.z,d=Math.hypot(ax,az);if(d<1||d>R)continue;
   const lat=Math.abs(sx*az-sz*ax),fw=sx*ax+sz*az,vy=Math.abs(Math.atan2(p.y+1-P.position.y-1.62,d)-SPt)*d;if(fw<=0||vy>1.1||lat>=bm)continue;
   if(sight(P.position,p,e.wc)){bm=lat;te=e;tg=p}}}
 if(heliOn()&&tg&&!heliFwd(tg)){tg=null;te=null;xt=null} /* رشاش الهليكوبتر بمقدّمتها: ما بيطخ لورا */
 const aiming=shotT<.35;
 if(heliOn()&&!(aiming&&tg)){fx=Math.sin(HELI.h);fz=Math.cos(HELI.h)}else if(SCOPE&&!tg){fx=Math.sin(SY);fz=Math.cos(SY)}else if(aiming&&tg){const ax=tg.x-P.position.x,az=tg.z-P.position.z,l=Math.hypot(ax,az)||1;fx=ax/l;fz=az/l}else if(moving){const l=Math.hypot(hx,hz)||1;fx=hx/l;fz=hz/l}
 if(!P.userData.climb)turn(P,Math.atan2(fx,fz),aiming?40:14,dt);
 if(gliderOn())P.rotation.y=GLD.h;
 if(horseOn()){const d=Math.atan2(Math.sin(P.rotation.y-HRS.h),Math.cos(P.rotation.y-HRS.h));P.rotation.y=HRS.h+clamp(d,-.5,.5)} /* عالحصان: الجسم ما بيلف أكتر من 30 درجة لحتى تضل الإجرين عجنبين الحصان */
 /* لما يكون وجهه لازق بجدار: بيرفع السبطانة لفوق بدل ما تفوت جوّا الحيط (الإيدين بتلحق السلاح) */
 {const u=P.userData,fx0=Math.sin(P.rotation.y),fz0=Math.cos(P.rotation.y);let gap=1.2;
  for(let s=.3;s<1.2;s+=.08){const x=P.position.x+fx0*s,z=P.position.z+fz0*s;if(cov.some(o=>!o.low&&inside(o,x,z,0))){gap=s;break}}
  const want=u.climb?0:Math.min(1,Math.max(0,(1.1-gap)/.45));u.tuck=(u.tuck||0)+(want-(u.tuck||0))*Math.min(1,dt*10);tuckGun(u)}
 cd-=dt;if(firing&&cd<=0){const w=W[wi];const high=aiming&&te&&te.wc?te:null;const HG=heliOn()?heliGun():null;if(HG&&aiming&&tg){const ax=tg.x-HG.x,az=tg.z-HG.z,l=Math.hypot(ax,az)||1;fx=ax/l;fz=az/l}
 for(let k=0;k<(w.pel||1);k++){shoot(HG||P.position,fx,fz,true,w.d*dmgM()*(goldM4()?1.2:1),w.s*accM(),high?high.wc:aiming&&xt?xt.skip:null,HG?((tg?(tg.y||0)+1:0)-HG.y-1.35)/Math.max(2,tg?dd(tg,HG):8)*34:high?high.g.position.y/Math.max(1,dd(high.g.position,P.position))*34:aiming&&xt?xt.vy:0);const b=bul[bul.length-1];if(heliOn())b.air=1;b.wi=wi;if(w.range)b.t=w.range/34+.15}cd=w.r*(goldM4()?.7:1)*rofM();P.userData.ft=.05;PSHOT=AIT;SND.shot(w.snd,1,wi);KICK=Math.min(.6,KICK+(wi===4?.5:w.pel?.3:Math.min(.18,w.d*.08)))}
 SC_T=tg;
 anim(P,dt,covered);if(P.userData.step)SND.step();
 crateT-=dt;if(!TW&&!TRN&&!baseDown&&crateT<=0&&crates.length<2){let x,z,i=0;do{x=rnd(-30,30);z=rnd(-10,30)}while(!free(x,z,1.2)&&++i<60);
  const m=new THREE.Group();bx(1.05,.5,.6,M_olive,0,.34,0,m);bx(1.1,.12,.65,M_olive,0,.65,0,m);[-.35,.35].forEach(a=>bx(.08,.66,.68,M_black,a,.39,0,m));bx(.3,.05,.07,M_steel,0,.77,0,m);
  [-.15,0,.15].forEach(a=>{cyl(.035,.035,.22,M_gold,a,.34,.34,m);cyl(.001,.035,.09,M_steel,a,.49,.34,m)});m.position.set(x,0,z);scene.add(m);crates.push({m});crateT=9}
 breachUpdate(dt);enemyAI(dt);levelUpdate(dt);if(EH.length)ehTick(dt);if(RIBS.length||SHIP||BOAT)seaTick(dt);if(curTh==='moon')queenTick(dt);if(MIS.length)missileTick(dt);jetTick(dt);if(GLD)gliderTick(dt);
 /* الرصاص: خطوات صغيرة حتى لا يقفز فوق الجدران */
 for(let i=bul.length-1;i>=0;i--){const b=bul[i],p=b.m.position;b.t-=dt;let hit=b.t<=0;const n=Math.ceil(34*dt/.25)||1;
  for(let k=0;k<n&&!hit;k++){p.x+=b.vx*dt/n;p.z+=b.vz*dt/n;p.y+=b.vy*dt/n;
   if(!b.team&&!b.wz&&state==='play'&&Math.abs(p.x-P.position.x)<2&&Math.abs(p.z-P.position.z)<2&&dd(p,P.position)<1.9){b.wz=1;if(Math.random()<.55)play('whizz',.55,rnd(.88,1.15))}
   if(b.team){for(const e of en){if(e.hp>0&&(!e.wc||b.skip===e.wc)&&dd(p,e.g.position)<.8){if(e.shd&&shBlock(e,b,p)||e.tk&&tkBlock(e,b,p)){hit=true;break}e.hp-=b.d;if(b.team&&PK.inc)e.burn=2.5;e.lw=b.wi;e.ld=dd(P.position,e.g.position);hit=true;SND.flesh(near(p));SND.hitm();foeHit(e,b);e.fl=.08;foeFlash(e,true);if(e.hp>0)dmgNum(p.x,2.1,p.z,Math.round(b.d*10),b.d>=2?'c':'');spark(p.x,1.3,p.z,0x8a1c14,5,2,.35);break}}
    if(!hit&&nxBul(b,p))hit=true;
    if(!hit&&base.hp>0&&Math.abs(p.x-base.position.x)<4.6&&Math.abs(p.z-base.position.z)<4.6){const rk=b.wi===4;base.hp-=rk?base.hp:b.d*3;hit=true;if(rk)toast('🚀 ضربة قاذف وحدة دمّرت القاعدة!');SND.wall(near(p));spark(p.x,1.35,p.z,0xffcc66,6,3,.35)}
    if(!hit)for(const c of camps)if(!c.down&&Math.abs(p.x-c.x)<1.3&&Math.abs(p.z-c.z+.35)<1.1&&p.y<2.4){c.hp-=b.wi===4?c.hp:b.d*3;hit=true;SND.wall(near(p));spark(p.x,p.y,p.z,0xffcc66,6,3,.35);break}
    if(!hit)for(const t of turrets)if(!t.down&&dd(p,t)<1.1&&p.y>3.6){t.hp-=b.wi===4?t.hp:b.d;hit=true;SND.wall(near(p));spark(p.x,p.y,p.z,0xffcc66,6,3,.35);break}
    if(!hit)for(let mi=mines.length-1;mi>=0;mi--){const m=mines[mi];if(Math.hypot(p.x-m.x,p.z-m.z)<.5){hit=true;boomAt(m.x,.3,m.z,false);if(Math.hypot(P.position.x-m.x,P.position.z-m.z)<3){hp-=20*armM();SND.hurt()}scene.remove(m.g);mines.splice(mi,1);break}}}
   if(b.team&&!hit)for(const r of RIBS)if(r.hp>0&&p.y<3&&dd(p,r.m.position)<2.8){r.hp-=b.wi===4?60:b.d*1.5;hit=true;SND.wall(near(p));spark(p.x,p.y,p.z,0xffcc66,6,3,.35);break}
   if(b.team&&!hit&&SHIP&&!SHIP.down&&p.y<7&&inShip(p.x,p.z,.3)){SHIP.hp-=b.wi===4?50:b.d*3;hit=true;SND.wall(near(p));spark(p.x,p.y,p.z,0xffcc66,6,3,.35)}
   if(b.team&&!hit)for(const h of EH)if(h.hp>0&&Math.hypot(p.x-h.m.position.x,p.z-h.m.position.z)<2.6&&Math.abs(p.y-h.m.position.y-1)<2.2){h.hp-=b.wi===4?70:b.d;hit=true;SND.wall(near(p));spark(p.x,p.y,p.z,0xffcc66,6,3,.35);break}
   if(b.team||hit){}else if(tankOn()&&p.y<3.6&&Math.hypot(p.x-TANK.m.position.x,p.z-TANK.m.position.z)<2.8){TANK.hp-=.35;hit=true;SND.wall(near(p));spark(p.x,p.y,p.z,0xffcc66,4,2,.25)}
   else if(jetOn()&&Math.hypot(p.x-JET.m.position.x,p.z-JET.m.position.z)<4&&Math.abs(p.y-JET.m.position.y)<4){JET.hp-=1.5;hit=true;spark(p.x,p.y,p.z,0xffcc66,4,2,.25)}
   else if(heliOn()&&Math.hypot(p.x-HELI.m.position.x,p.z-HELI.m.position.z)<2.4){HELI.hp-=1.2;hit=true;SND.wall(near(p));spark(p.x,p.y,p.z,0xffcc66,4,2,.25)}
   else if(meleeBlock(b,p))hit=true;
   else if(INV<=0&&!heliOn()&&!jetOn()&&!tankOn()&&!(gliderOn()&&Math.abs(p.y-1.2-P.position.y)>2.5)&&!(P.userData.swim&&Math.random()<.5)&&dd(p,P.position)<(covered?.5:.7)&&Math.random()>[0,.3,.6][P.userData.st||0]+(P.userData.run||0)*.22){pHit((b.pd?b.pd*EDM():EDMG())*armM()*(CAR&&CAR.on?.5:boatOn()?.5:1));hit=true;SND.hurt();shakeT=Math.max(shakeT||0,.14);hurtDir(b.vx,b.vz);spark(p.x,1.2,p.z,0x8a1c14,5,2,.35)}
   if(!hit&&!b.team&&CAR&&!CAR.dead&&p.y<2.8&&dd(p,CAR.m.position)<(CAR.truck?2.4:1.5)){CAR.hp-=.8;hit=true;SND.wall(near(p));spark(p.x,p.y,p.z,0xffcc66,4,2,.25)}
   if(!hit&&!b.team&&opBul(p))hit=true;
   if(!hit&&!(b.air&&p.y>3.2)&&blocked(b,p.x,p.z)){hit=true;SND.wall(near(p));spark(p.x,p.y,p.z,0xd8c9a0,6,2.5,.3)}}
  if(hit&&b.team&&b.wi===4)rpgBlast(p); /* قذيفة القاذف بتنفجر وين ما ضربت */
  if(hit){scene.remove(b.m);bul.splice(i,1)}}
 flashTick(dt);for(let i=en.length-1;i>=0;i--)if(en[i].hp<=0){if(en[i].courier)courDie(en[i]);foeFlash(en[i],false);nxDie(en[i]);onKill(en[i]);if(en[i].lw!=null){SND.kill();buzz(18)}if(en[i].laser)scene.remove(en[i].laser);const q=en[i].g.position,y=q.y;if(y>1)push(q,.8);if(Math.random()<.07)medBag(q.x,q.z);else if(mission>=4&&Math.random()<.05&&!VESTS.length)vest(q.x,q.z);else drop(q,Math.random()<.15?1:0);kill(en[i].g);en.splice(i,1)}
 medUpdate(dt);
 /* الغنائم */
 for(let i=coins.length-1;i>=0;i--){const c=coins[i];c.m.rotation.y+=dt*4;if(dd(c.m.position,P.position)<1.6){c.k?gold++:cash+=10;SND.pick();scene.remove(c.m);coins.splice(i,1)}}
 for(let i=crates.length-1;i>=0;i--){const c=crates[i];c.m.rotation.y+=dt*2;if(dd(c.m.position,P.position)<1.6){
  hp=Math.min(MAXHP(),hp+30);gold+=2;toast('🩹 صحة +30  🪙 +2');SND.pick();scene.remove(c.m);crates.splice(i,1)}}
 /* النهاية: تدمير القاعدة ثم القضاء على من تبقى، ثم البحث عن الجوهرة */
 if(base.hp<=0&&!baseDown){baseDown=true;openGate(true);boomT=0;SND.boom();toast('💥 تم تدمير القاعدة!')}
 if(baseDown){if(boomT<1.8){boomT+=dt;base.scale.y=Math.max(.03,1-boomT*.8);if(Math.random()<dt*14)puff(rnd(-5,5),rnd(1,4),-30+rnd(-5,5),rnd(1.1,1.9));
   if(boomT>=1.8){scene.remove(base);const i=cov.indexOf(BASE_COV);if(i>=0)cov.splice(i,1)}}
  txt('on',en.length?'⚔️ اقضِ على الأعداء المتبقين: '+en.length+(leftCamps()?' · 🏕️ مخازن: '+leftCamps():''):leftCamps()?'🏕️ دمّر مخازن الذخيرة الباقية: '+leftCamps():'✅ المنطقة آمنة')}
 else{txt('on',(gate.open?(en.length?'🎯 '+NAMES[(mission-1)%3]:'🎯 ادخل من الباب وأطلق النار على القاعدة لتدمرها'):'🏰 اخترق السور: فجّر الباب أو ألهِ الحراس')+(leftCamps()?' · 🏕️ '+leftCamps():''));sty('bf','width',Math.max(0,base.hp/base.max*100)+'%')}
 if(baseDown)sty('bf','width','0%');
 if(hp<=0){hp=0;covered=false;lose()}else if(baseDown&&boomT>=1.8&&!en.length&&!leftCamps()&&PH.st!=='ext'&&opsReady()){if(PH.m!==mission)phPlan();if(PH.mid&&!PH.st){phMid();follow();return}if(!PH.mid||PH.st==='done'){startHunt();follow();return}}
 if(TW)towerUpdate(dt);if(TRN)trainUpdate(dt);
 if(hole&&UNL)txt('on','🔓 المرحلة '+(mission+1)+' مفتوحة: ادخل الحفرة 🕳️ وقت ما بدك');else if(EV&&UNL)txt('on',tl('🔓 المرحلة '+(mission+1)+' مفتوحة: روح عالدخان الأخضر 🟢','🔓 Level '+(mission+1)+' unlocked: head to the green smoke 🟢'));if(intoHole())return;
 houseTick(dt);opsTick(dt);nxTick(dt);fireTick(dt);bossTick(dt);meleeTick(dt);grenTick(dt);rstTick();phTick(dt);hud();breachUI();climbUI();carUI();altUI();horseUI();gliderUI();heliUI();jetUI();tankUI();boatUI();follow();
}
let last=performance.now();
function loop(now){requestAnimationFrame(loop);if(ADP){last=now;return} /* وقت الإعلان اللعبة واقفة */quality(now-last);const dt=Math.max(0,Math.min((now-last)/1000,.05));last=now;ENV_T.v.value=now/1000;try{gpTick(dt)}catch(e){}update(dt);cineTick(dt);hqTick(dt);if(!COARSE&&Q.pr>=Q.max||(++FR&1))R.shadowMap.needsUpdate=true;const pv=P.visible,hb=[];if(SCOPE){P.visible=false;for(const b of bul)if(b.team&&b.m.visible){b.m.visible=false;hb.push(b.m)}}
 fxTick(dt);tutTick(dt);const cf=camFx(dt);if(CINE&&CINE.sp)R.render(CINE.sp.sc,CINE.sp.c);else if(TWS){twTick(dt);if(TWS)R.render(TWS.sc,TWS.c);else R.render(scene,cam)}else R.render(scene,cam);if(cf)camFxEnd();P.visible=pv;for(const m of hb)m.visible=true} /* بالسكوب: جسمك ورصاصك ما بيبيّنوا لحتى ما يغطّوا الشوفة */
hud();follow();
/* ===== الدخول السينمائي: الفضاء ← الغوص بين الغيم ← المقاتل تحت القمر ← العنوان. وأول إنزال: الملف السرّي =====
   بالمرة الأولى الدخول كامل (~8 ثواني)، بعدها قصير (الغوص بس). دايماً في «تخطّي». */
let CINE=null,MMOON=null,BRF=null;
/* قمر الشاشة الرئيسية: بيكبر مع كل مرحلة بتخلّصها (المرحلة 1 صغير وبعيد، 99 بيعبّي السما) */
function menuMoon(on){if(!on){if(MMOON){scene.remove(MMOON);MMOON=null}return}if(!SPT)spaceLoad();
 if(!MMOON){MMOON=new THREE.Sprite(new THREE.SpriteMaterial({map:SPT.moon,fog:false,depthWrite:false,transparent:true}));MMOON.renderOrder=-1;scene.add(MMOON)}
 const k=Math.max(0,Math.min(1,(TOP-1)/98)),s=46+k*120;MMOON.scale.set(s,s,1);MMOON.userData.up=48+s*.22}
function moonTick(){if(state==='menu'&&WX!=='night'&&$('intro').style.display==='block')menuNight();if(!MMOON)return;if(state!=='menu'){menuMoon(false);return}const f=new THREE.Vector3();cam.getWorldDirection(f);f.y=0;if(f.lengthSq()<1e-4)f.set(0,0,-1);f.normalize();
 MMOON.position.set(cam.position.x+f.x*230,cam.position.y+MMOON.userData.up,cam.position.z+f.z*230)}
/* الشاشة الرئيسية بالليل لحتى يبيّن القمر */
function menuNight(){if(state!=='menu')return;WX='night';skyCol(false);menuMoon(true)}
function cineSpace(){if(!SPT)spaceLoad();const sc=new THREE.Scene();sc.background=new THREE.Color(0x02030a);
 const N=2600,pos=new Float32Array(N*3);for(let i=0;i<N;i++){pos[i*3]=(Math.random()-.5)*420;pos[i*3+1]=(Math.random()-.5)*260;pos[i*3+2]=-110-Math.random()*80}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));sc.add(new THREE.Points(g,new THREE.PointsMaterial({color:0xffffff,size:1.6,sizeAttenuation:false})));
 const l=new THREE.DirectionalLight(0xffffff,1.3);l.position.set(-1,.6,.6);sc.add(l,new THREE.AmbientLight(0x223344,.4));
 const e=new THREE.Mesh(new THREE.SphereGeometry(60,64,48),new THREE.MeshLambertMaterial({map:SPT.earth,color:0xffffff}));e.position.set(0,-80,-40);e.rotation.set(.3,2.2,0);sc.add(e);
 const cl=new THREE.Mesh(new THREE.SphereGeometry(60.6,64,48),new THREE.MeshLambertMaterial({color:0xffffff,alphaMap:SPT.clouds,transparent:true,depthWrite:false}));e.add(cl);
 const at=new THREE.Mesh(new THREE.SphereGeometry(62,64,48),new THREE.MeshBasicMaterial({color:0x4aa8ff,transparent:true,opacity:.22,side:THREE.BackSide,blending:THREE.AdditiveBlending,depthWrite:false}));at.position.copy(e.position);sc.add(at);
 const m=new THREE.Sprite(new THREE.SpriteMaterial({map:SPT.moon,transparent:true}));m.scale.set(26,26,1);m.position.set(38,22,-60);sc.add(m);
 const c=new THREE.PerspectiveCamera(40,cam.aspect,.1,1000);c.position.set(0,0,44);return{sc,c,e,cl}}
function cineCap(h){const el=$('cine');if(el)el.querySelector('.cc').innerHTML=h}
function cineStart(){const full=!localStorage.getItem('mk_cine');try{localStorage.setItem('mk_cine','1')}catch(e){}
 const el=$('cine');el.style.display='block';el.className=full?'full':'short';document.body.classList.add('cining');$('intro').classList.add('hold');
 CINE={t:full?0:3.6,full,sp:full?cineSpace():null,q0:null};
 if(full){cineCap('<div class="l1">'+tl('قوّات الظل احتلّت الأرض','The Shadow Forces took the Earth')+'</div><div class="l2">'+tl('... والمهرب الوحيد فوق','... the only way out is up')+'</div>')}else cineCap('')}
function cineEnd(){if(!CINE)return;CINE=null;$('cine').style.display='none';document.body.classList.remove('cining');EVF.to=0;
 const it=$('intro');it.classList.remove('hold');it.classList.add('reveal');setTimeout(()=>it.classList.remove('reveal'),2600)}
/* كل فريم بعد update: منحرّك الكاميرا حسب المرحلة */
function cineTick(dt){moonTick();if(BRF)return brfTick(dt);const C=CINE;if(!C)return;C.t+=dt;evFog(dt);const t=C.t;
 if(t<3.6&&C.sp){const k=t/3.6;C.sp.c.aspect=cam.aspect;C.sp.c.updateProjectionMatrix();C.sp.c.position.set(0,-k*6,44-k*14);C.sp.c.lookAt(6*k,-8*k,-60);C.sp.e.rotation.y+=dt*.04;C.sp.cl.rotation.y+=dt*.06;
  if(t>2.9){EVF.c='255,255,255';EVF.to=1}return}
 if(C.sp){C.sp=null;cineCap('')} /* بين الغيم: منرجع لمشهد اللعبة */
 if(t<3.9){EVF.c='255,255,255';EVF.to=1}else EVF.to=0;
 /* الغوص: من فوق القاعدة لورا المقاتل (كاميرا الشاشة الرئيسية نفسها) */
 const qT=cam.quaternion.clone(),pT=cam.position.clone();
 if(!C.q0){C.p0=new THREE.Vector3(pT.x*.3,95,pT.z*.3-20);const o=new THREE.Object3D();o.position.copy(C.p0);o.lookAt(0,0,-10);C.q0=o.quaternion.clone()}
 const k=Math.min(1,(t-3.6)/3.4),e=1-Math.pow(1-k,3);cam.position.lerpVectors(C.p0,pT,e);cam.quaternion.copy(C.q0).slerp(qT,Math.min(1,e*1.05));
 if(Math.random()<.5&&k<.6&&state==='menu'){}
 if(k>=1)cineEnd()}
function cineSkip(){if(BRF)return brfEnd();if(CINE){CINE.sp=null;cineEnd()}}
/* ===== الملف السرّي: بس أول إنزال. الكاميرا من فوق القاعدة، وصوت القيادة باللاسلكي ===== */
function brfNeed(){let s=0;try{s=localStorage.getItem('mk_brief')}catch(e){}return !s&&TOP<=1&&CUR<=1}
function brfStart(go){try{localStorage.setItem('mk_brief','1')}catch(e){}const el=$('brief');el.style.display='block';document.body.classList.add('cining');
 BRF={t:0,go,n:0};const L=LANG==='en'?['▸ TARGET: 100 enemy bases','▸ LAST STOP: the Moon 🌕','▸ SURVIVAL ODDS: <em>3%</em>']:['▸ الهدف: 100 قاعدة للعدو','▸ آخر محطة: سطح القمر 🌕','▸ فرص النجاة: <em>٣٪</em>'];BRF.L=L;
 el.querySelector('.bt').innerHTML='<div class="bh">📻 '+tl('القيادة ← المقاتل · تردّد مشفّر 4.7','HQ → FIELD · encrypted 4.7')+'</div><div class="bn">'+tl('العملية: هروب للقمر','OPERATION: MOON ESCAPE')+'</div><div class="bl"></div>';
 el.querySelector('.st').classList.remove('on');
 Promise.all(['r_on','x_op','r_off'].map(hqLoad)).then(bs=>{if(!BRF)return;const play=(i,at)=>{const b=bs[i];if(!b||!AC)return 0;const s=AC.createBufferSource(),g=AC.createGain();s.buffer=b;g.gain.value=i===1?1.05:.5;s.connect(g);g.connect(master);s.start(AC.currentTime+at);BRF.src=BRF.src||[];BRF.src.push(s);return b.duration};
  const a=play(0,0)||.2,v=play(1,a+.05)||8;play(2,a+v+.15);BRF.dur=Math.max(BRF.dur||0,a+v+.6)}).catch(()=>{})}
function brfTick(dt){const B=BRF;B.t+=dt;const c=cam;c.position.set(0,92-Math.min(1,B.t/9)*18,10);c.lookAt(0,0,-8);
 const nx=Math.min(B.L.length,Math.floor((B.t-1.2)/1.6)+1);if(nx>B.n&&B.t>1.2){B.n=nx;$('brief').querySelector('.bl').innerHTML=B.L.slice(0,nx).join('<br>')+'<span class="cur">▌</span>'}
 if(B.t>6.4&&!B.stp){B.stp=1;$('brief').querySelector('.st').classList.add('on');try{SND.pick&&SND.pick()}catch(e){}}
 if(B.t>Math.max(9.6,(B.dur||0)+.2))brfEnd()}
function brfEnd(){const B=BRF;if(!B)return;BRF=null;if(B.src)for(const s of B.src)try{s.stop()}catch(e){}$('brief').style.display='none';document.body.classList.remove('cining');B.go()}
/* الآيفون أحياناً بيزيح الصفحة (بعد ما يركّز عزر أو يدوّر الشاشة) فبتصير الأزرار مرسومة بمكان واللمس بمكان تاني: منرجّعها لمكانها دايماً */
function pinPage(){const se=document.scrollingElement||document.documentElement;if(window.scrollX||window.scrollY||se.scrollTop||document.body.scrollTop)window.scrollTo(0,0),se.scrollTop=0,document.body.scrollTop=0}
['scroll','resize','orientationchange','focusin'].forEach(k=>window.addEventListener(k,()=>{pinPage();setTimeout(pinPage,300)},{passive:true}));
if(window.visualViewport){visualViewport.addEventListener('resize',pinPage);visualViewport.addEventListener('scroll',pinPage)}
document.addEventListener('pointerup',e=>{const b=e.target.closest&&e.target.closest('button');if(b)setTimeout(()=>b.blur(),0)},true);setInterval(pinPage,1000);
/* ===== يد التحكم (Xbox / PlayStation / أي يد بالترتيب القياسي) =====
   العصا اليسار حركة · اليمين كاميرا · RT إطلاق · LT سكوب · A قفز/تسلّق/إنزال/مظلة · B جلوس · ↓ انبطاح · X اركب/انزل/فجّر/الزر يلي بيطلع
   Y بدّل السلاح · LB قنبلة · RB ضربة يد · ←→ أدوات الجوهرة · Start الإعدادات · Back المفاتيح. وبالقوائم: الأسهم/العصا للتنقل، A اختيار، B رجوع */
/* أسماء الأزرار: إذا القبضة بلايستيشن منكتب ✕ ◯ □ △ بدل أسماء الإكس بوكس */
const GPN={A:'✕',B:'◯',X:'□',Y:'△',LB:'L1',RB:'R1',LT:'L2',RT:'R2',Start:'Options',Back:'Share'},gpN=k=>GPD.ps&&GPN[k]||k;
const GPD={on:false,prev:[],f:false,mv:false,foc:null,sx:0,sy:0};
const gpVis=el=>{if(!el||el.disabled)return false;const r=el.getBoundingClientRect();return r.width>2&&r.height>2&&getComputedStyle(el).visibility!=='hidden'&&el.offsetParent!==null};
function gpLayer(){const d=id=>$(id)&&getComputedStyle($(id)).display!=='none';
 if($('keys').style.display==='flex')return{c:$('keys'),back:()=>$('keys').style.display='none'};
 if(CINE||BRF)return{skip:1};
 if($('lmap').classList.contains('open'))return{c:$('lmap'),back:()=>$('lmx').click()};
 if($('perk').style.display==='flex')return{c:$('perk')};
 if($('ov').style.display==='flex')return{c:$('ov')};
 if($('gearP').classList.contains('open'))return{c:$('gearP'),back:()=>$('gearP').classList.remove('open')};
 if(state==='menu'&&$('intro').style.display==='block'){const it=$('intro');return it.classList.contains('dayon')?{c:$('iday'),back:()=>it.classList.remove('dayon')}:{c:it,pref:$('iplay')}}
 return null}
function gpFocus(el){if(GPD.foc)GPD.foc.classList.remove('gpf');GPD.foc=el;if(el){el.classList.add('gpf');try{el.scrollIntoView({block:'nearest'})}catch(e){}}}
function gpNav(L,dx,dy){const bs=[...L.c.querySelectorAll('button,.lt:not(.lock)')].filter(gpVis);if(!bs.length)return;
 if(!GPD.foc||!bs.includes(GPD.foc)){gpFocus(L.pref&&bs.includes(L.pref)?L.pref:bs[0]);if(!dx&&!dy)return}
 if(!dx&&!dy)return;const a=GPD.foc.getBoundingClientRect(),ax=a.left+a.width/2,ay=a.top+a.height/2;let best=null,bs_=1e9;
 for(const b of bs){if(b===GPD.foc)continue;const r=b.getBoundingClientRect(),vx=r.left+r.width/2-ax,vy=r.top+r.height/2-ay,along=vx*dx+vy*dy;if(along<=4)continue;const sc=along+Math.abs(vx*dy-vy*dx)*2.2;if(sc<bs_){bs_=sc;best=b}}
 if(best){gpFocus(best);try{SND.beep&&SND.beep(900)}catch(e){}}}
function gpTick(dt){const pads=navigator.getGamepads?navigator.getGamepads():[];let g=null;for(const p of pads)if(p&&p.connected&&p.buttons&&p.buttons.length>9){g=p;break}
 if(!g){if(GPD.on){GPD.on=false;if(GPD.f)fb=false;GPD.f=false;if(GPD.mv&&jid===null){jx=jy=0}GPD.mv=false;gpFocus(null)}return}
 const B=i=>!!(g.buttons[i]&&(g.buttons[i].pressed||g.buttons[i].value>.5)),E=i=>B(i)&&!GPD.prev[i],A=i=>{const v=g.axes[i]||0;return Math.abs(v)<.2?0:v};
 if(!GPD.on){GPD.on=true;GPD.ps=/054c|playstation|dualsense|dualshock|wireless controller/i.test(g.id||'');setDesk(true);toast('🎮 '+tl('يد التحكم جاهزة · '+gpN('Back')+' لتشوف الأزرار','Controller ready · press '+gpN('Back')+' to see the buttons'),3500)}
 const lx=A(0),ly=A(1),rx=A(2),ry=A(3);
 /* العصا كأسهم بالقوائم: ضربة وحدة لكل ميلة */
 const sx=lx>.6?1:lx<-.6?-1:0,sy=ly>.6?1:ly<-.6?-1:0,nx=(E(15)?1:E(14)?-1:0)||(sx!==GPD.sx?sx:0),ny=(E(13)?1:E(12)?-1:0)||(sy!==GPD.sy?sy:0);GPD.sx=sx;GPD.sy=sy;
 const L=gpLayer();
 if(L){if(GPD.f){GPD.f=false;fb=false}if(GPD.mv&&jid===null){jx=jy=0;GPD.mv=false}
  if(L.skip){if(E(0)||E(1)||E(9))cineSkip()}
  else{gpNav(L,nx,ny);if(E(0)&&GPD.foc)GPD.foc.click();if(E(1)&&L.back)L.back();if(E(8)&&L.c===$('keys'))L.back()}}
 else{gpFocus(null);
  if(jid===null){if(lx||ly){jx=lx;jy=ly;GPD.mv=true}else if(GPD.mv){jx=jy=0;GPD.mv=false}}
  if(rx||ry){if(SCOPE){const k=1.5*dt/(SZW[wi]||1);SY-=rx*k;SPt=clamp(SPt-ry*k*.8,-.6,.6)}else{CAMDT=performance.now();camYaw-=rx*dt*2.6;camPitch=clamp(camPitch+ry*dt*1.5,.1,1.35)}}
  const f=B(7);if(f!==GPD.f){GPD.f=f;fb=f}
  if(E(0)){if(gpVis($('jump')))jump();else hop()}
  if(E(1))setSt(1);if(E(13))setSt(2);
  if(E(2)){for(const id of ['carB','horseB','trnB','gldB','heliB','jetB','tankB','boatB','chopB','fireB','mapB','gbomb','lure']){const b=$(id);if(gpVis(b)){if(b.onclick)b.click();else b.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,cancelable:true}));break}}}
  if(E(3))swapW();if(E(4))grenThrow();if(E(5))meleePress();if(!B(5)&&GPD.prev[5])meleeRelease();
  if(E(6)&&W[wi]&&W[wi].zoom)setScope(!SCOPE);
  if(E(14)||E(15)){const ts=[...$('tools').children].filter(gpVis);if(ts.length){const i=ts.findIndex(b=>b.classList.contains('on'));const n=ts[(i+(E(15)?1:-1)+ts.length)%ts.length];setTool(n.dataset.t)}}
  if(E(9))$('gear').click()}
 if(E(8)&&!(L&&L.c===$('keys')))keysShow();
 GPD.prev=g.buttons.map((b,i)=>B(i))}
addEventListener('gamepadconnected',()=>{try{gpTick(0)}catch(e){}});
/* كمبيوتر بلا شاشة لمس: منخفي أزرار اللمس، ومنفرجي المفاتيح */
let DESK=false;function setDesk(on){if(DESK===on)return;DESK=on;document.body.classList.toggle('desk',on);const b=$('ikeys');if(b)b.style.display=on?'':'none'}
try{setDesk(!matchMedia('(pointer:coarse)').matches&&!(navigator.maxTouchPoints>0))}catch(e){}
addEventListener('touchstart',()=>setDesk(false),{passive:true,capture:true});
function keysShow(ms){const k=$('keys');const r=(a,b)=>'<div><kbd'+({'✕':' class="ps" style="color:#7fb2ff"','◯':' class="ps" style="color:#ff6b6b"','□':' class="ps" style="color:#ff8ad8"','△':' class="ps" style="color:#5fe0b0"'}[a]||'')+'>'+a+'</kbd><span>'+b+'</span></div>';
 k.innerHTML='<h3>⌨️ '+tl('التحكم بالكيبورد والماوس','Keyboard & mouse')+'</h3><div class="kg">'+
 r('WASD / ↑↓←→',tl('الحركة والسواقة','Move & drive'))+r('🖱️ '+tl('كبسة يسار','Left click'),tl('إطلاق عالعدو يلي تحت الماوس','Shoot the enemy under the cursor'))+
 r('Space',tl('إطلاق عأقرب عدو','Shoot the nearest enemy'))+r('🖱️ '+tl('يمين واسحب','Right-drag'),tl('دوّر الكاميرا','Turn the camera'))+r('🖱️ '+tl('العجلة','Wheel'),tl('تقريب وتبعيد','Zoom'))+
 r('J',tl('قفز','Jump'))+r('C',tl('جلوس','Crouch'))+r('Z',tl('انبطاح','Prone'))+r('G',tl('قنبلة','Grenade'))+r('F',tl('ضربة يد','Melee'))+r('Q',tl('بدّل السلاح','Swap weapon'))+r('E',tl('سكوب القنّاصة','Sniper scope'))+
 r('?',tl('هالشاشة','This screen'))+'</div><h3>🎮 '+(GPD.ps?tl('قبضة البلايستيشن','PlayStation controller'):tl('يد التحكم','Controller'))+'</h3><div class="kg">'+
 r(tl('العصا اليسار','Left stick'),tl('الحركة والسواقة','Move & drive'))+r(tl('العصا اليمين','Right stick'),tl('الكاميرا والسكوب','Camera & scope'))+r(gpN('RT'),tl('إطلاق','Shoot'))+r(gpN('LT'),tl('سكوب القنّاصة','Sniper scope'))+
 r(gpN('A'),tl('قفز · تسلّق · إنزال · مظلة','Jump · climb · drop · parachute'))+r(gpN('B'),tl('جلوس','Crouch'))+r('D-pad ↓',tl('انبطاح','Prone'))+r(gpN('X'),tl('اركب · انزل · فجّر الباب','Board · exit · breach'))+r(gpN('Y'),tl('بدّل السلاح','Swap weapon'))+r(gpN('LB'),tl('قنبلة','Grenade'))+r(gpN('RB'),tl('ضربة يد','Melee'))+r('D-pad ← →',tl('أدوات الجوهرة','Gem tools'))+r(gpN('Start'),tl('الإعدادات','Settings'))+r(gpN('Back'),tl('هالشاشة','This screen'))+'</div><small>'+tl('كبسة بأي مكان لتسكّر','Click anywhere to close')+'</small>';
 k.style.display='flex';clearTimeout(k._t);if(ms)k._t=setTimeout(()=>k.style.display='none',ms)}
addEventListener('keydown',e=>{if(e.repeat)return;if(e.key==='?'||e.key==='F1'){e.preventDefault();const k=$('keys');if(k.style.display==='flex')k.style.display='none';else keysShow()}else if(e.key==='Escape')$('keys').style.display='none'});
/* شاشة البداية */
function intro(){window.GAME_UP=1;document.body.classList.add('inmenu');const cont=HAS&&(CUR>1||KILLS>0);$('iplay').textContent=cont?'▶️ كمّل من المرحلة '+CUR:'✈️ ابدأ الإنزال';if(NGP>0)$('iplay').textContent+=' · 💎+'+NGP;
 $('inew').style.display=cont?'':'none';$('ishop').style.display=HAS?'':'none';$('imap').style.display=$('irec').style.display=HAS?'':'none';if($('itw'))$('itw').style.display=HAS?'':'none';hide();$('intro').style.display='block';dayLoad();dayUI();menuV2();menuNight();if(!window.CINE0){window.CINE0=1;try{cineStart()}catch(e){console.warn('cine',e);cineEnd()}}}
/* الشاشة الرئيسية الجديدة: العنوان فوق، زر كبير تحت، والباقي أيقونات صغيرة؛ مهمات اليوم والهدية بنافذة صغيرة */
function menuV2(){const it=$('intro');if(!it.classList.contains('v2')){it.classList.add('v2');const bar=document.querySelector('#intro .ibtns>div:last-child');bar.id='ibar';
 const g=document.createElement('button');g.id='igift';bar.insertBefore(g,bar.firstChild);g.onclick=e=>{e.stopPropagation();SND.pick&&SND.pick();it.classList.toggle('dayon')};
 it.addEventListener('click',e=>{if(it.classList.contains('dayon')&&!e.target.closest('#iday,#igift'))it.classList.remove('dayon');setTimeout(giftBadge,60)});
 const tw=document.createElement('button');tw.id='itw';tw.innerHTML='<i>🗼</i><span>'+tl('البرج','Tower')+'</span>';tw.style.display=HAS?'':'none';tw.onclick=e=>{e.stopPropagation();initAudio();SND.pick&&SND.pick();it.style.display='none';twShow(()=>intro(),null)};bar.insertBefore(tw,$('irec'));
 const kb=document.createElement('button');kb.id='ikeys';kb.innerHTML='<i>⌨️</i><span>'+tl('المفاتيح','Keys')+'</span>';kb.style.display=DESK?'':'none';kb.onclick=e=>{e.stopPropagation();keysShow()};bar.appendChild(kb);
 const sb=document.createElement('div');sb.id='isub';$('iplay').after(sb);const sk=document.createElement('div');sk.className='bars';}
 giftBadge();const st=STARS[CUR]||0;$('isub').innerHTML=HAS?'<bdi>'+tl('المرحلة ','Level ')+CUR+' / 100</bdi> <span class="ss">'+'★'.repeat(st)+'☆'.repeat(3-st)+'</span>':''}
function giftBadge(){const b=$('igift');if(!b)return;const d=$('iday'),gi=d&&d.querySelector('.gift');b.innerHTML='<i>🎁</i><span>'+tl('اليوم','Daily')+'</span>'+(gi?'<b>1</b>':'')}
/* موسيقى المقدمة: المتصفح ما بيسمح بالصوت قبل أول لمسة، فبتبلّش مع أول كبسة عالشاشة، وبتطفى بالتدريج لما تبلّش اللعب */
const IMUS=new Audio('sfx/intro.mp3?v=3');IMUS.loop=true;IMUS.preload='none';IMUS.volume=1;IMUS.setAttribute('playsinline','');
/* الآيفون (iOS 17+): خلّي صوت اللعبة يشتغل حتى لو زر الصامت مفعّل */
try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}let imFade=null;
function introMusic(on){clearInterval(imFade);if(on){if(muted)return;IMUS.volume=1;imPend=true;IMUS.play().then(()=>{imPend=false;$('isnd').style.display='none'}).catch(()=>{imPend=false});return}
 if(IMUS.paused)return;const v0=IMUS.volume;IMUS.volume=Math.max(0,v0-.06);if(IMUS.volume===v0){IMUS.pause();return} /* الآيفون ما بيغيّر الصوت بالكود: منوقفها فوراً */
 imFade=setInterval(()=>{IMUS.volume=Math.max(0,IMUS.volume-.06);if(IMUS.volume<=0){clearInterval(imFade);IMUS.pause()}},80)}
/* الآيفون ما بيسمح بالصوت إلا بعد ما ترفع إصبعك (click/touchend)، مش مع أول لمسة */
/* ما منستعمل pointerdown: الآيفون بيرفضها، وطول ما الرفض ما وصل المشغّل بيبيّن «شغّال» فكانت الكبسة المسموحة تنتجاهل */
let imPend=false;const imTap=()=>{if(!imPend&&IMUS.paused&&state==='menu')introMusic(true)};
/* أي لمسة أو كبسة بأي مكان بالصفحة (حتى وقت التحميل) بتشغّل الموسيقى إذا المتصفح منعها */
for(const ev of ['touchend','click','keydown'])addEventListener(ev,imTap,{capture:true,passive:true});
/* ومنجرّب نشغّلها فوراً مع فتح اللعبة: الكمبيوتر والتطبيق المنزّل غالباً بيسمحوا، الآيفون بيرفض وبتشتغل مع أول لمسة */
try{IMUS.preload='auto';IMUS.load();introMusic(true)}catch(e){console.warn('music',e)}
$('iplay').onclick=()=>{initAudio();introMusic(false);$('intro').style.display='none';$('intro').classList.remove('dayon');lvGate(mission,()=>{if(brfNeed())brfStart(()=>startMission());else startMission()},true)};
$('inew').onclick=()=>{try{localStorage.removeItem('mk_save')}catch(e){}location.reload()};
/* آيفون (Safari) ما بيحترم touch-action:none، فالقرصة بالإصبعين أو الدبل تاب بيكبّروا الصفحة كلها وبتطلع الأزرار والسكوب برّا الشاشة. منمنعهن هون */
for(const ev of ['gesturestart','gesturechange','gestureend'])document.addEventListener(ev,e=>e.preventDefault(),{passive:false});
document.addEventListener('touchmove',e=>{if(e.touches.length>1||e.scale&&e.scale!==1)e.preventDefault()},{passive:false});
{let lt=0;document.addEventListener('touchend',e=>{const n=Date.now();if(n-lt<320&&!e.target.closest('.card,button,a,input'))e.preventDefault();lt=n},{passive:false})}
$('shopT').onclick=()=>{SHO=!SHO;renderShop()};
$('ilang').textContent=LANG==='en'?'🌐 عربي':'🌐 English';
$('ilang').onclick=()=>{try{localStorage.setItem('mk_lang',LANG==='en'?'ar':'en')}catch(e){}location.reload()};
$('ishop').onclick=()=>{initAudio();$('intro').style.display='none';show('🛒 '+tl('المتجر','Shop'),'','⬅️ رجوع',()=>{hide();intro()});$('hero').style.display='none';offerShop(true)};
intro();
mission=CUR;loadSoldier();
/* ترتيب التحميل: الجندي والحركات أول (بيلزموا لشاشة البداية)، وبعدين الأسلحة وطيارة الإنزال والموسيقى */
{const later=()=>{if(!SRC)return setTimeout(later,250);CG.call('game','loadingStop');coreReady();loadGuns();loadC17();if(IMUS.preload!=='auto'){IMUS.preload='auto';IMUS.load()}};later()}
requestAnimationFrame(loop);
