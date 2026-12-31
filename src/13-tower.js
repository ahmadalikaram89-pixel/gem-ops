/* ===== برج القمر: كل مرحلة بتربحها = طابق مكعبات. المقاتل بيبنيه بإيده، ولون الطابق حسب النجوم (حجر ★، فضة ★★، دهب ★★★).
   فوق آخر طابق منصة انطلاق المركبة الفضائية يلي بتسافر عالقمر. بيطلع بعد شاشة الفوز إذا انضاف طابق أو صار أحسن، ومن زر 🗼 بالشاشة الرئيسية ===== */
var TWS=null;
let TWV={};try{TWV=JSON.parse(localStorage.getItem('mk_tw')||'{}')||{}}catch(e){TWV={}}
const TW_N=100,TW_H=.5,TW_COL=[0x000000,0x9a958a,0xd5dde6,0xffc23a];
/* طابق = 8 مكعبات حوالين نص فاضي (المقاتل بيوقف جوّا وبيبني حواليه) */
const TW_RING=[[-1,-1],[0,-1],[1,-1],[1,0],[1,1],[0,1],[-1,1],[-1,0]];
function twLayers(){let n=0;for(let m=1;m<=TW_N;m++)if((STARS[m]||0)>0)n++;return n}
function twBuild(){const sc=new THREE.Scene();sc.background=new THREE.Color(0x0b1430);
 const c=new THREE.PerspectiveCamera(50,innerWidth/innerHeight,.1,400);
 sc.add(new THREE.HemisphereLight(0xcfe0ff,0x2a2f3a,.85));const d=new THREE.DirectionalLight(0xfff2d8,.9);d.position.set(30,60,20);sc.add(d);
 /* نجوم */
 {const N=600,pos=new Float32Array(N*3);for(let i=0;i<N;i++){const a=Math.random()*6.283,r=rnd(120,180),y=rnd(-10,170);pos.set([Math.sin(a)*r,y,Math.cos(a)*r],i*3)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));sc.add(new THREE.Points(g,new THREE.PointsMaterial({color:0xffffff,size:.9,sizeAttenuation:false,fog:false})))}
 /* الأرض */
 const gr=new THREE.Mesh(new THREE.CircleGeometry(16,40),new THREE.MeshLambertMaterial({color:0x4c6233}));gr.rotation.x=-Math.PI/2;sc.add(gr);
 /* المكعبات: المبنية صلبة، والباقية لحد القمر شفافة */
 const box=new THREE.BoxGeometry(.96,.47,.96),n=TW_N*8;
 const solid=new THREE.InstancedMesh(box,new THREE.MeshLambertMaterial({color:0xffffff}),n),ghost=new THREE.InstancedMesh(box,new THREE.MeshBasicMaterial({color:0x9fe3ff,transparent:true,opacity:.16,depthWrite:false}),n);
 const m4=new THREE.Matrix4(),col=new THREE.Color();let si=0,gi=0;const slot={};
 for(let L=0;L<TW_N;L++){const st=STARS[L+1]||0;for(let k=0;k<8;k++){const [x,z]=TW_RING[k];m4.makeTranslation(x,L*TW_H+TW_H/2,z);
  if(st>0){solid.setMatrixAt(si,m4);col.setHex(TW_COL[st]).multiplyScalar(.9+((L*7+k*3)%5)*.03);solid.setColorAt(si,col);slot[L*8+k]=si;si++}else{ghost.setMatrixAt(gi++,m4)}}}
 solid.count=si;ghost.count=gi;solid.instanceMatrix.needsUpdate=true;if(solid.instanceColor)solid.instanceColor.needsUpdate=true;ghost.instanceMatrix.needsUpdate=true;sc.add(solid,ghost);
 /* القمر فوق آخر طابق */
 /* منصة انطلاق المركبة فوق آخر طابق: مخطط شفاف لحد ما يكمل البرج، وبعدين حقيقية */
 const padY=TW_N*TW_H,pad=twPad(twLayers()>=TW_N);pad.position.y=padY;sc.add(pad);
 const moonY=padY+44,mm=new THREE.MeshBasicMaterial({color:0xf2efe6});const moon=new THREE.Mesh(new THREE.SphereGeometry(6,32,24),mm);moon.position.set(0,moonY,0);sc.add(moon);
 new THREE.TextureLoader().load('space/moon.webp',t=>{t.encoding=THREE.sRGBEncoding;mm.map=t;mm.needsUpdate=true});
 const halo=new THREE.Mesh(new THREE.SphereGeometry(7.2,24,16),new THREE.MeshBasicMaterial({color:0xfff6d8,transparent:true,opacity:.12,depthWrite:false}));halo.position.copy(moon.position);sc.add(halo);
 return {sc,c,solid,slot,moonY,moon,pad}}
function twPad(done){const g=new THREE.Group(),dk=new THREE.MeshLambertMaterial({color:0x3a3f48}),yl=new THREE.MeshLambertMaterial({color:0xe8b830});
 const add=(ge,mt,x,y,z)=>{const o=new THREE.Mesh(ge,mt);o.position.set(x,y,z);g.add(o);return o};
 add(new THREE.CylinderGeometry(3.4,2.4,.6,28),dk,0,.25,0);add(new THREE.CylinderGeometry(3.42,3.42,.08,28),yl,0,.62,0);
 /* برج الخدمة جنب الصاروخ */
 add(new THREE.BoxGeometry(.6,11,.6),dk,3,6.1,0);for(let i=0;i<7;i++)add(new THREE.BoxGeometry(1.6,.1,.14),yl,2.2,1.8+i*1.4,0);
 const s=shipModel();s.scale.setScalar(1.15);s.position.y=.66;g.add(s);g.userData.ship=s;
 if(!done){const gm=new THREE.MeshBasicMaterial({color:0x9fe3ff,transparent:true,opacity:.28,depthWrite:false});g.traverse(o=>{if(o.isMesh&&o.material.blending!==THREE.AdditiveBlending)o.material=gm})}
 return g}
/* fresh: رقم المرحلة يلي انبنى طابقها هلق (أو null للمشاهدة بس) */
function twShow(done,fresh){if(TWS)return;const L=twLayers();
 const T=twBuild();T.done=done;T.t=0;T.fresh=fresh?fresh-1:-1;T.put=0;T.cubes=[];
 if(T.fresh>=0){/* الطابق الجديد: منخبّي مكعباته وبيحطّهن المقاتل وحدة وحدة */
  for(let k=0;k<8;k++){const i=T.slot[T.fresh*8+k];if(i==null)continue;const m=new THREE.Matrix4();T.solid.getMatrixAt(i,m);T.cubes.push({i,m});const z=new THREE.Matrix4().makeScale(0,0,0);T.solid.setMatrixAt(i,z)}
  T.solid.instanceMatrix.needsUpdate=true;
  T.hand=new THREE.Mesh(new THREE.BoxGeometry(.6,.3,.6),new THREE.MeshLambertMaterial({color:TW_COL[STARS[fresh]||1]}));T.sc.add(T.hand);T.hand.visible=false}
 /* المقاتل: منستعيره من المشهد ومنرجّعه بالآخر */
 let hi=-1;for(let m=TW_N;m>=1;m--)if((STARS[m]||0)>0){hi=m-1;break}
 T.mid=T.fresh>=0&&T.fresh<hi; /* طابق بنص البرج (عدت مرحلة قديمة): المقاتل فوق، والطابق بيلمع وبيتبدّل لونه */
 T.top=T.fresh>=0&&!T.mid?T.fresh*TW_H:(hi+1)*TW_H;
 T.pp={par:P.parent,pos:P.position.clone(),ry:P.rotation.y,vis:P.visible};if(P.parent)P.parent.remove(P);T.sc.add(P);P.visible=true;P.position.set(0,T.top,0);P.rotation.y=0;
 if(P.userData)P.userData.run=0;
 TWS=T;document.body.classList.add('inmenu','twon');$('ov').style.display='none';
 const o=document.createElement('div');o.id='twov';const left=TW_N-L;
 o.innerHTML='<h3>'+(T.fresh>=0?tl('🧱 طابق جديد بالبرج!','🧱 A new floor on the tower!'):tl('🗼 برج الانطلاق للقمر','🗼 Your launch tower to the Moon'))+'</h3><p>'+tl('البرج: ','Tower: ')+'<b>'+L+'</b> / '+TW_N+(left>0?tl(' · باقيلك '+left+' طابق لمنصة المركبة',' · '+left+' floors to the rocket pad'):tl(' · منصة المركبة جاهزة! يلّا عالقمر 🌕',' · The rocket pad is ready! Off to the Moon 🌕'))+'</p>'+
  '<div class="twk"><span><i style="background:#9a958a"></i>★</span><span><i style="background:#d5dde6"></i>★★</span><span><i style="background:#ffc23a"></i>★★★</span></div><small>'+tl('كبسة عالشاشة للمتابعة','Tap to continue')+'</small>';
 document.body.appendChild(o);o.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();if(TWS&&TWS.t>.6)twEnd()});
 if(T.fresh>=0)setTimeout(()=>{if(TWS===T)o.classList.add('on')},T.cubes.length*260+2600);else o.classList.add('on');
 twTick(0)}
function twEnd(){const T=TWS;if(!T)return;
 /* إذا تخطّاه بالنص: منكمّل بنا الطابق دغري */
 for(const c of T.cubes)T.solid.setMatrixAt(c.i,c.m);
 if(T.fresh>=0){TWV[T.fresh+1]=STARS[T.fresh+1]||0;try{localStorage.setItem('mk_tw',JSON.stringify(TWV))}catch(e){}}
 T.sc.remove(P);const pp=T.pp;P.position.copy(pp.pos);P.rotation.y=pp.ry;P.visible=pp.vis;if(pp.par)pp.par.add(P);
 TWS=null;document.body.classList.remove('twon');if(state!=='menu')document.body.classList.remove('inmenu');const o=$('twov');if(o)o.remove();
 T.sc.traverse(o=>{if(o.geometry&&o!==P)o.geometry.dispose()});if(T.done)T.done()}
function twTick(dt){const T=TWS;if(!T)return;T.t+=dt;const c=T.c,t=T.t,fy=T.mid?T.fresh*TW_H:T.top,topY=fy+1.2;
 c.aspect=innerWidth/innerHeight;c.updateProjectionMatrix();
 const rise=Math.min(1,t/2.4),e=rise*rise*(3-2*rise),a=.6+t*.25;
 let y=1.5+(topY-1.5)*e,r=6.5,look=y-.2;
 const nCubes=T.cubes.length,tBuild=2.4,tEnd=tBuild+nCubes*.26;
 if(T.fresh>=0&&t>tBuild&&T.put<nCubes){/* المقاتل بيرفع مكعب، وبيلفّ لمحلّه، وبيحطّه */
  const k=Math.min(nCubes-1,Math.floor((t-tBuild)/.26)),f=((t-tBuild)%.26)/.26;
  while(T.put<k){const q=T.cubes[T.put++];T.solid.setMatrixAt(q.i,q.m);T.solid.instanceMatrix.needsUpdate=true;try{SND.pick()}catch(_){}}
  const q=T.cubes[k],to=new THREE.Vector3().setFromMatrixPosition(q.m);if(!T.mid)P.rotation.y=Math.atan2(to.x,to.z);
  if(T.mid){/* بنص البرج: المكعبات بتكبر وحدة وحدة مكانها */const s=f;const mm=q.m.clone().multiply(new THREE.Matrix4().makeScale(s,s,s));T.solid.setMatrixAt(q.i,mm);T.solid.instanceMatrix.needsUpdate=true;
   if(f>.92&&k===nCubes-1){T.solid.setMatrixAt(q.i,q.m);T.put=nCubes;try{SND.gem()}catch(_){}}}
  else{T.hand.visible=true;const hx=Math.sin(P.rotation.y)*.35,hz=Math.cos(P.rotation.y)*.35,h0=new THREE.Vector3(hx,T.top+1.25,hz);T.hand.position.lerpVectors(h0,to,f);T.hand.position.y+=Math.sin(f*Math.PI)*.35;T.hand.scale.setScalar(.6+.4*f);
  if(f>.92&&k===nCubes-1){T.solid.setMatrixAt(q.i,q.m);T.solid.instanceMatrix.needsUpdate=true;T.put=nCubes;T.hand.visible=false;try{SND.pick();SND.gem()}catch(_){}}}}
 /* بالآخر الكاميرا بترجع لورا وبتطلع لفوق: البرج كلّه والقمر */
 const tOut=T.fresh>=0?tEnd+.4:1.2;if(t>tOut){const o=Math.min(1,(t-tOut)/2.2),eo=o*o*(3-2*o);r+=eo*(T.moonY*1.3-r);y+=eo*(T.moonY*.45-y);look+=eo*(T.moonY*.6-look)}
 c.position.set(Math.sin(a)*r,y,Math.cos(a)*r);c.lookAt(0,look,0);T.moon.rotation.y+=dt*.05;
 if(T.fresh>=0&&t>tOut+6)twEnd();else if(T.fresh<0&&t>40)twEnd()}
/* بعد شاشة الفوز: إذا انضاف طابق أو صار لونه أحسن، منفرجيه قبل الحفرة */
function twAfterWin(f){const s=STARS[mission]||0;if(mission<=TW_N&&s>(TWV[mission]||0)&&!isTrain())twShow(()=>f(),mission);else f()}
