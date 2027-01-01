/* ===== لمسات سينمائية للطقس =====
   1) أشعة ضو بالهوا (ليل / ضباب / عاصفة): فلاش المقاتل، ضواو السيارة والدبابة، وكشّاف الهليكوبتر. مخروط شفاف بشيدر خفيف (مش حساب ضو حقيقي)
   2) أرض مبلولة بالعاصفة: الأرض أغمق ولامعة، بقع مي بتعكس السما والبرق، ودواير نقط المطر عالأرض */
const BEAMM=new THREE.ShaderMaterial({uniforms:{c:{value:new THREE.Color(0xfff0c8)},k:{value:1}},
 vertexShader:'varying float vT;varying vec3 vN,vV;varying float vD;void main(){vT=uv.y;vec4 mv=modelViewMatrix*vec4(position,1.);vN=normalize(normalMatrix*normal);vV=normalize(-mv.xyz);vD=-mv.z;gl_Position=projectionMatrix*mv;}',
 fragmentShader:'uniform vec3 c;uniform float k;varying float vT;varying vec3 vN,vV;varying float vD;void main(){float e=abs(dot(vN,vV));float a=pow(vT,1.5)*pow(e,.8)*.42*k*clamp(1.2-vD/90.,0.,1.);gl_FragColor=vec4(c,a);}',
 transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide});
const _bg={};
/* شعاع: الراس عند الضو، وبيفتح لقدّام (+z) وبيميل لتحت شوي */
function beam(len,r,tilt){const k=len+'_'+r+'_'+tilt;if(!_bg[k]){const g=new THREE.ConeGeometry(r,len,20,1,true);g.translate(0,-len/2,0);g.rotateX(-Math.PI/2);g.rotateX(tilt||0);_bg[k]=g}
 const m=new THREE.Mesh(_bg[k],BEAMM);m.renderOrder=4;m.frustumCulled=false;m.visible=false;return m}
const FLB=beam(7.5,1.7,.24);scene.add(FLB); /* فلاش المقاتل */
function vehBeams(V,list){if(!V||!V.m)return null;const m=V.m;if(!m.userData.bm){m.userData.bm=list.map(([x,y,z,l,r,t])=>{const b=beam(l,r,t);b.position.set(x,y,z);m.add(b);return b})}return m.userData.bm}
let PUD=null,WETM=null,GNDM=null;
function fxClear(){if(PUD){scene.remove(PUD.g);PUD=null}if(GNDM){ground.material=GNDM;GNDM=null}}
const PUDM=new THREE.ShaderMaterial({uniforms:{sky:{value:new THREE.Color()},fl:{value:0},t:{value:0}},
 vertexShader:'varying vec2 vU;varying vec3 vW;void main(){vU=uv;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
 fragmentShader:'uniform vec3 sky;uniform float fl,t;varying vec2 vU;varying vec3 vW;void main(){vec2 q=vU-.5;float d=length(q)*2.;float edge=1.-smoothstep(.55,1.,d);'+
  'vec3 v=normalize(cameraPosition-vW);float fr=.35+.65*pow(1.-v.y,2.);float rip=.5+.5*sin(length(vW.xz*3.1+vec2(sin(t*.7),cos(t*.9)))*9.-t*6.);'+
  'float hl=pow(max(0.,1.-abs(q.x*1.6+q.y*.9+.25)),14.)*.18;vec3 col=mix(sky*.42,sky*.95,fr)+rip*.03+hl+fl*vec3(.75,.8,.95)*fr;gl_FragColor=vec4(col,edge*.72);}',transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2});
function pudBuild(){const g=new THREE.Group();scene.add(g);const geo=new THREE.CircleGeometry(1,24);let n=0;const P0=[];
 for(let i=0;i<220&&n<(QM==='low'?18:32);i++){const x=rnd(-44,44),z=rnd(-44,44),r=rnd(.9,2.6);if(!free(x,z,r+.5)||cov.some(o=>inside(o,x,z,r+.5)))continue;
  const m=new THREE.Mesh(geo,PUDM);m.rotation.x=-Math.PI/2;m.rotation.z=rnd(0,6);m.scale.set(r,r*rnd(.45,.8),1);m.position.set(x,.025,z);m.renderOrder=1;g.add(m);P0.push(m);n++}
 /* دواير نقط المطر */
 const rt=tex(64,(c,s)=>{c.strokeStyle='rgba(220,235,255,.9)';c.lineWidth=3;c.beginPath();c.arc(s/2,s/2,s/2-3,0,6.283);c.stroke()}),rm=new THREE.MeshBasicMaterial({map:rt,transparent:true,depthWrite:false,opacity:.5});
 const rs=[];for(let i=0;i<(QM==='low'?20:40);i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(1,1),rm.clone());m.rotation.x=-Math.PI/2;m.position.y=.04;m.userData.t=Math.random();g.add(m);rs.push(m)}
 PUD={g,rs}}
function fxTick(dt){const live=state!=='menu'&&!!WX&&!TWS,night=live&&WX==='night',storm=live&&WX==='storm',fog=live&&WX==='fog',dark=night||storm||fog;
 BEAMM.uniforms.k.value=night?1:storm?.8:.55;
 /* فلاش المقاتل (بالليل بس، متل بقعة الضو عالأرض) */
 FLB.visible=night&&P.visible&&!(CAR&&CAR.on)&&!heliOn()&&!tankOn();if(FLB.visible){const p=P.position,a=P.rotation.y;FLB.position.set(p.x+Math.sin(a)*.35,(p.y>.3?p.y:0)+1.3,p.z+Math.cos(a)*.35);FLB.rotation.set(0,a,0)}
 for(const [V,L] of [[CAR,[[-.55,.95,1.95,15,2.4,.07],[.55,.95,1.95,15,2.4,.07]]],[TANK,[[-1.1,1.4,4.1,16,2.6,.06],[1.1,1.4,4.1,16,2.6,.06]]],[HELI,[[0,-.2,1.6,22,3.6,.85]]]]){
  if(!V||!V.m)continue;const on=dark&&V.m.visible&&!V.dead&&(V===HELI?V.on:true);const bs=on||V.m.userData.bm?vehBeams(V,L):null;if(bs)for(const b of bs)b.visible=on}
 /* العاصفة: أرض مبلولة وبقع مي */
 if(storm){if(!GNDM){GNDM=ground.material;if(!WETM||WETM.map!==GNDM.map)WETM=new THREE.MeshPhongMaterial({map:GNDM.map,color:0xb4b9bf,specular:0x5a6470,shininess:30});ground.material=WETM}
  if(!PUD)pudBuild();PUDM.uniforms.t.value+=dt;PUDM.uniforms.sky.value.copy(scene.background);PUDM.uniforms.fl.value=BOLTF>0?1:Math.max(0,PUDM.uniforms.fl.value-dt*4);
  const c=cam.position;for(const m of PUD.rs){let u=m.userData.t+dt*2.2;if(u>=1){u=0;m.position.x=c.x+rnd(-12,12);m.position.z=c.z+rnd(-14,4)}m.userData.t=u;m.scale.setScalar(.25+u*.95);m.material.opacity=.7*(1-u)}}
 else if(PUD||GNDM)fxClear()}
