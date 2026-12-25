// @ts-nocheck -- ported verbatim from the r128 prototype; three's types add noise, not safety, here.
import * as T from 'three';

// Keep r128 colour behaviour (hex colours used as-is, no sRGB conversion).
T.ColorManagement.enabled = false;

export function makeGlobe(wrap: HTMLElement): { setT(t: number, n: number): void } | null {
  let renderer: T.WebGLRenderer;try{renderer=new T.WebGLRenderer({antialias:true,alpha:true});}catch(e){return null;}
  renderer.outputColorSpace=T.LinearSRGBColorSpace;
  const D=Math.PI/180,scene=new T.Scene(),cam=new T.PerspectiveCamera(30,1,.1,100);cam.position.set(0,0,4.9);
  renderer.setPixelRatio(Math.min(devicePixelRatio,2));wrap.appendChild(renderer.domElement);
  const tex=(stops)=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),g=x.createRadialGradient(64,64,0,64,64,64);stops.forEach(([o,col])=>g.addColorStop(o,col));x.fillStyle=g;x.fillRect(0,0,128,128);return new T.CanvasTexture(c);};
  const dotTex=tex([[0,'rgba(255,255,255,1)'],[.45,'rgba(255,255,255,1)'],[.55,'rgba(255,255,255,0)'],[1,'rgba(255,255,255,0)']]);
  const glowW=tex([[0,'rgba(255,255,255,1)'],[.2,'rgba(170,200,255,.6)'],[1,'rgba(120,160,255,0)']]);
  const glowO=tex([[0,'rgba(255,240,220,1)'],[.2,'rgba(255,140,60,.7)'],[1,'rgba(255,110,30,0)']]);
  const v3=(lat,lon,r=1)=>{const ph=(90-lat)*D,th=(lon+180)*D;return new T.Vector3(-r*Math.sin(ph)*Math.cos(th),r*Math.cos(ph),r*Math.sin(ph)*Math.sin(th));};
  const world=new T.Group();scene.add(world);
  // Earth stylised in the site's blues. Sun sits upper-right, behind the viewer: the visible face is day, only the left limb dips into night (city lights).
  const ld=new T.TextureLoader(),txo=t=>{t.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());start();return t;};
  const eMat=new T.ShaderMaterial({uniforms:{uZ:{value:0},uDay:{value:ld.load(import.meta.env.BASE_URL+'tex/earth-day.jpg',txo)},uNight:{value:ld.load(import.meta.env.BASE_URL+'tex/earth-night.jpg',txo)},uSun:{value:new T.Vector3(.5,.38,.78).normalize()}},
    vertexShader:'varying vec2 vUv;varying vec3 vN;void main(){vUv=uv;vN=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:'uniform sampler2D uDay,uNight;uniform vec3 uSun;uniform float uZ;varying vec2 vUv;varying vec3 vN;void main(){float d=dot(normalize(vN),uSun);float day=smoothstep(-.08,.22,d);vec3 dt=texture2D(uDay,vUv).rgb;float dl=dot(dt,vec3(.3,.55,.15));vec3 dc=mix(vec3(.05,.11,.28),vec3(.72,.8,.98),smoothstep(.04,.6,dl));dc*=(.55+.55*max(d,0.));vec3 nt=texture2D(uNight,vUv).rgb;float lum=dot(nt,vec3(.3,.5,.2));float li=smoothstep(.16,.7,lum);vec3 nc=vec3(.012,.022,.05)+nt*vec3(.18,.22,.4)*.5+vec3(1.,.72,.42)*li*1.6*(1.-.6*uZ);vec3 c=mix(nc,dc,day);gl_FragColor=vec4(c,1.);}'});
  world.add(new T.Mesh(new T.SphereGeometry(1.0,96,96),eMat));
  const rim=new T.Mesh(new T.SphereGeometry(1.004,64,64),new T.ShaderMaterial({transparent:true,blending:T.AdditiveBlending,depthWrite:false,
    vertexShader:'varying vec3 vN;void main(){vN=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:'varying vec3 vN;void main(){float i=pow(1.-max(0.,vN.z),3.5);float l=smoothstep(-.2,.9,dot(normalize(vN.xy+1e-5),normalize(vec2(.6,.5))));gl_FragColor=vec4(mix(vec3(.3,.5,1.),vec3(.75,.88,1.),l),1.)*i*(.45+.45*l);}'}));
  scene.add(rim);
  const halo=new T.Mesh(new T.SphereGeometry(1.16,64,64),new T.ShaderMaterial({transparent:true,side:T.BackSide,blending:T.AdditiveBlending,depthWrite:false,
    vertexShader:'varying vec3 vN;void main(){vN=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:'varying vec3 vN;void main(){float a=-vN.z;float i=smoothstep(0.,.51,a)*(1.-smoothstep(.51,.7,a));float l=smoothstep(-.2,.9,dot(normalize(vN.xy+1e-5),normalize(vec2(.6,.5))));gl_FragColor=vec4(mix(vec3(.25,.45,1.),vec3(.7,.85,1.),l),1.)*pow(i,2.)*(.35+.55*l);}'}));
  scene.add(halo);
  const C={ba:{lat:-34.6,lon:-58.4,n:'Buenos Aires',y:'2016',at:1300},ldn:{lat:51.5,lon:-.13,n:'London',y:'2025',at:4300}};
  const labels={};
  Object.entries(C).forEach(([k,c])=>{c.p=v3(c.lat,c.lon,1.012);const hot=k==='ldn';
    const core=new T.Mesh(new T.SphereGeometry(.018,16,16),new T.MeshBasicMaterial({color:hot?0xffa060:0xffffff}));core.position.copy(c.p);world.add(core);c.core=core;core.material.transparent=true;
    const gl=new T.Sprite(new T.SpriteMaterial({map:hot?glowO:glowW,transparent:true,blending:T.AdditiveBlending,depthWrite:false,opacity:0}));gl.position.copy(c.p);gl.scale.setScalar(.16);world.add(gl);c.glow=gl;
    const ring=new T.Mesh(new T.RingGeometry(.04,.05,48),new T.MeshBasicMaterial({color:hot?0xff7a1a:0x9cc0ff,transparent:true,opacity:0,side:T.DoubleSide,depthWrite:false}));ring.position.copy(c.p);ring.lookAt(c.p.clone().multiplyScalar(2));world.add(ring);c.ring=ring;
    const bh=hot?.3:.2,bg=new T.CylinderGeometry(.004,.004,bh,8,1,true);bg.translate(0,bh/2,0);
    const bm=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{uC:{value:new T.Color(hot?0xff8a3a:0xa8c6ff)},uK:{value:0}},vertexShader:'varying float vY;void main(){vY=uv.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform vec3 uC;uniform float uK;varying float vY;void main(){gl_FragColor=vec4(uC,(1.-vY)*uK);}'});
    const beam=new T.Mesh(bg,bm);beam.position.copy(c.p);beam.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),c.p.clone().normalize());world.add(beam);c.beam=beam;c.bm=bm;
    const el=document.createElement('div');el.className='glab'+(hot?' hot':'');el.innerHTML=`${c.n}<span>${c.y}</span>`;el.style.opacity=0;wrap.appendChild(el);labels[k]=el;});
  const ARCS=[];
  const arc=(a,b,col,t0,dur,h)=>{const A=C[a].p,B=C[b].p,d=A.distanceTo(B),mid=A.clone().add(B).normalize().multiplyScalar(1+d*h);
    const curve=new T.QuadraticBezierCurve3(A,mid,B),seg=160,rad=8;
    const trail=new T.TubeGeometry(curve,seg,.0045,rad,false),hotG=new T.TubeGeometry(curve,seg,.009,rad,false);
    const tm=new T.Mesh(trail,new T.MeshBasicMaterial({color:col,transparent:true,opacity:.45,depthWrite:false}));
    const hm=new T.Mesh(hotG,new T.MeshBasicMaterial({color:col,transparent:true,opacity:1,blending:T.AdditiveBlending,depthWrite:false}));
    trail.setDrawRange(0,0);hotG.setDrawRange(0,0);world.add(tm,hm);
    const head=new T.Sprite(new T.SpriteMaterial({map:col===0xff7a1a?glowO:glowW,transparent:true,blending:T.AdditiveBlending,depthWrite:false,opacity:0}));head.scale.setScalar(.2);world.add(head);
    const pulse=new T.Sprite(new T.SpriteMaterial({map:col===0xff7a1a?glowO:glowW,transparent:true,blending:T.AdditiveBlending,depthWrite:false,opacity:0}));pulse.scale.setScalar(.09);world.add(pulse);
    ARCS.push({tm,hm,curve,trail,hotG,seg,rad,t0,dur,head,pulse,per:3200+ARCS.length*700});};
  arc('ba','ldn',0xff7a1a,2100,2200,.6);
  const ease=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2,clamp=x=>Math.max(0,Math.min(1,x));
  const KEYS=[[0,25,60,.72],[1400,-24,-56,1],[2100,-22,-52,1],[4000,10,-30,1]];
  const view=el=>{if(el>=KEYS[KEYS.length-1][0])return KEYS[KEYS.length-1].slice(1);for(let k=0;k<KEYS.length-1;k++){const [ta,la,loa,sa]=KEYS[k],[tb,lb,lob,sb]=KEYS[k+1];if(el<=tb){const f=ease(clamp((el-ta)/(tb-ta)));return[la+(lb-la)*f,loa+(lob-loa)*f,sa+(sb-sa)*f];}}};
  const reduceM=matchMedia('(prefers-reduced-motion: reduce)').matches,t0=performance.now();
  // dive: 0→1 while scrolling from cover into chapter 1 (camera flies into Buenos Aires)
  // fin: 0→1 on the final section (globe returns, zoomed out, behind the record)
  let vis=1,running=false,drag=0,dragging=false,lastX=0,dive=0,fin=0,sx=0,sy=0,mx=0,my=0,tmx=0,tmy=0;
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&matchMedia('(pointer:fine)').matches)addEventListener('pointermove',e=>{tmx=e.clientX/innerWidth-.5;tmy=e.clientY/innerHeight-.5;if(dive<.05)start();},{passive:true});
  const cv=renderer.domElement;cv.style.pointerEvents='auto';cv.style.cursor='grab';cv.style.touchAction='pan-y';
  cv.addEventListener('pointerdown',e=>{dragging=true;lastX=e.clientX;cv.style.cursor='grabbing';cv.setPointerCapture(e.pointerId);});
  cv.addEventListener('pointermove',e=>{if(!dragging)return;start();drag+=(e.clientX-lastX)*.35;lastX=e.clientX;});
  const up=()=>{dragging=false;cv.style.cursor='grab';};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
  const size=()=>{const w=wrap.clientWidth;if(!w)return;const st=wrap.parentElement;sx=st.clientWidth/2-(wrap.offsetLeft+w/2);sy=st.clientHeight/2-wrap.offsetTop;renderer.setSize(w,w,false);};
  new ResizeObserver(()=>{size();start();}).observe(wrap);size();
  const v=new T.Vector3();
  const frame=now=>{const el=reduceM?1e6:now-t0;
    let [lat,lon,sc]=view(el);
    if(!reduceM&&el>4800)lon+=Math.sin((el-4800)/9000)*6;
    if(!dragging)drag*=.985;
    mx+=(tmx-mx)*.06;my+=(tmy-my)*.06;
    const e=ease(dive);
    if(fin>0&&dive>=1){lat=12;lon=-38+(reduceM?0:now/1000*3);sc=.82;}
    else{lat+=(C.ba.lat-lat)*e+my*8*(1-e);lon+=(C.ba.lon-lon)*e+mx*10*(1-e);}
    cam.position.z=fin>0&&dive>=1?4.9:4.9-3.25*Math.pow(e,1.7); // dive ends ~.65 above the surface, over Buenos Aires
    // landing: markers and arcs get out of the way, magnified city lights dim instead of turning into blobs
    const mk=fin>0?1:1-clamp((e-.12)/.2);eMat.uniforms.uZ.value=fin>0?0:clamp((e-.4)/.5);
    ARCS.forEach(a=>{a.tm.material.opacity=.45*mk;a.hm.material.opacity=mk;});
    world.rotation.y=-(lon+drag*(1-e)+90)*D;world.rotation.x=lat*D;
    world.scale.setScalar(sc);rim.scale.setScalar(sc);halo.scale.setScalar(sc);
    renderer.domElement.style.opacity=clamp(el/700);
    ARCS.forEach(a=>{const p=clamp((el-a.t0)/a.dur),e=ease(p),n=Math.floor(e*a.seg);
      a.trail.setDrawRange(0,n*a.rad*6);
      const win=Math.floor(a.seg*.22),st=Math.max(0,n-win);a.hotG.setDrawRange(st*a.rad*6,(n-st)*a.rad*6);
      if(p>=1){const fade=clamp(1-(el-a.t0-a.dur)/600);a.hotG.setDrawRange(st*a.rad*6,Math.floor((n-st)*fade)*a.rad*6);}
      a.head.material.opacity=p>0&&p<1?mk:0;a.head.position.copy(a.curve.getPoint(e));
      if(el>a.t0+a.dur+400&&!reduceM){const q=((el-a.t0)%a.per)/a.per;a.pulse.material.opacity=Math.sin(q*Math.PI)*mk;a.pulse.position.copy(a.curve.getPoint(q));}else a.pulse.material.opacity=0;});
    Object.values(C).forEach(c=>{const since=el-c.at;c.glow.material.opacity=clamp(since/400)*mk;c.bm.uniforms.uK.value=clamp(since/500)*.9*mk;c.core.material.opacity=mk;c.beam.scale.y=Math.max(.001,ease(clamp(since/700)));
      const big=c.n==='London'&&since>0&&since<1600;const cyc=big?since/1600:((el/1500)%1);
      if(since>0&&!reduceM){const s=big?1+cyc*5:1+cyc*1.8;c.ring.scale.setScalar(s);c.ring.material.opacity=(1-cyc)*(big?.9:.6)*mk;}else c.ring.material.opacity=0;});
    renderer.render(scene,cam);
    const w=wrap.clientWidth;Object.entries(C).forEach(([k,c])=>{v.copy(c.p).applyMatrix4(world.matrixWorld);const fz=v.clone().normalize().z,facing=fz>.2;c.core.material.opacity*=clamp((fz-.15)/.25);v.project(cam);const lb=labels[k];lb.style.left=((v.x+1)/2*w)+'px';lb.style.top=((1-v.y)/2*w)+'px';lb.style.opacity=facing&&el>c.at&&vis>.05&&dive<.12&&fin===0?1:0;});
    // reduced motion: frames are static, so only keep drawing while the globe is being dragged or coasting
    const moving=!reduceM||dragging||Math.abs(drag)>.05||Math.abs(tmx-mx)+Math.abs(tmy-my)>.002;
    if(vis>0&&moving)requestAnimationFrame(frame);else running=false;};
  const start=()=>{if(!running&&vis>0){running=true;requestAnimationFrame(frame);}};start();
  const sm=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x);};
  return{setT(t,n){
    // phones and reduced motion: no dive or return, the globe just fades with the cover
    const flat=reduceM||wrap.parentElement.clientWidth<=700;
    dive=flat?0:clamp(t/.9);fin=flat?0:clamp((t-(n-1.7))/.7);
    const hero=flat?Math.max(0,1-t/.6):1-sm(.5,.92,dive);
    vis=Math.max(hero,fin*.6);
    const k=flat?0:fin>0?1:sm(0,.9,dive);
    const st=wrap.parentElement,g=fin>0?0:k*Math.max(0,Math.hypot(st.clientWidth,st.clientHeight)/(wrap.clientWidth||1)-1); // grow the canvas to cover the screen while landing
    wrap.style.transform=`translate(${(sx*k).toFixed(1)}px,calc(-50% + ${(sy*k).toFixed(1)}px)) scale(${(1+g).toFixed(3)})`;
    cv.style.maskImage=g>0?`radial-gradient(closest-side,#000 ${(82+k*60).toFixed(0)}%,transparent ${(100+k*60).toFixed(0)}%)`:'';
    wrap.style.opacity=vis.toFixed(3);cv.style.pointerEvents=t<.1&&vis>.05?'auto':'none';if(vis>0)start();}};
}
