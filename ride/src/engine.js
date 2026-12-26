/* ---------- The engine: one wagon, one camera, one film, and the place of the moment ---------- */
async function viajeStart(){
  const test=document.createElement('canvas').getContext('webgl2'); if(!test)throw 0;
  test.getExtension('WEBGL_lose_context')?.loseContext();
  const T=await import(THREE_URL);
  const canvas=$('#lake');
  const gl=new T.WebGLRenderer({canvas,antialias:false,alpha:false,powerPreference:'high-performance'});
  gl.outputColorSpace=T.LinearSRGBColorSpace; gl.autoClear=false; gl.info.autoReset=true;
  T.ColorManagement.enabled=false;

  /* tiling texture: ripple slope (rg), cloud noise (b), salt cells (a) */
  function grain(){
    const n=256,h=new Float32Array(n*n),b=new Float32Array(n*n),out=new Uint8Array(n*n*4);
    const lat=(p,sd)=>{const a=new Float32Array(p*p);let q=sd;for(let i=0;i<p*p;i++){q=(q*16807)%2147483647;a[i]=q/2147483647}return a};
    const add=(dst,p,amp,sd)=>{const a=lat(p,sd);for(let y=0;y<n;y++){const fy=y/n*p,iy=fy|0,ty=smooth(fy-iy),y0=iy%p*p,y1=(iy+1)%p*p;
      for(let x=0;x<n;x++){const fx=x/n*p,ix=fx|0,tx=smooth(fx-ix),x0=ix%p,x1=(ix+1)%p;
        dst[y*n+x]+=amp*mix(mix(a[y0+x0],a[y0+x1],tx),mix(a[y1+x0],a[y1+x1],tx),ty)}}};
    [[6,.5,11],[13,.28,23],[29,.16,37],[61,.08,53]].forEach(a=>add(h,...a));
    [[4,.46,71],[9,.27,83],[19,.14,97],[41,.08,101],[87,.05,113]].forEach(a=>add(b,...a));
    const c=11,pt=[];let q=1234;for(let i=0;i<c*c;i++){q=(q*16807)%2147483647;const a=q/2147483647;q=(q*16807)%2147483647;pt.push([.15+a*.7,.15+q/2147483647*.7])}
    for(let y=0;y<n;y++)for(let x=0;x<n;x++){
      const i=y*n+x, gx=(h[y*n+(x+1)%n]-h[y*n+(x+n-1)%n])*7, gy=(h[((y+1)%n)*n+x]-h[((y+n-1)%n)*n+x])*7;
      const u=x/n*c,v=y/n*c,cu=u|0,cv=v|0;let d1=9,d2=9;
      for(let j=-1;j<2;j++)for(let k=-1;k<2;k++){const p=pt[((cv+j+c)%c)*c+(cu+k+c)%c],a=cu+k+p[0]-u,e=cv+j+p[1]-v,d=Math.hypot(a,e);if(d<d1){d2=d1;d1=d}else if(d<d2)d2=d}
      out[i*4]=clamp(.5+gx*.5)*255;out[i*4+1]=clamp(.5+gy*.5)*255;out[i*4+2]=clamp((b[i]-.5)*1.75+.5)*255;out[i*4+3]=clamp(d2-d1)*255;
    }
    const t=new T.DataTexture(out,n,n,T.RGBAFormat);t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=8;t.needsUpdate=true;return t;
  }

  /* shared uniforms: every material sees the same hour, air, lamps and passage */
  const v3=(a=0,b=0,c=0)=>new T.Vector3(a,b,c), v4=(a=0,b=0,c=0,d=0)=>new T.Vector4(a,b,c,d), four=f=>[0,1,2,3].map(f), U={
    uT:{value:0},uStar:{value:0},uHaze:{value:0},uMist:{value:0},uNight:{value:0},uBase:{value:0},uCl:{value:1},uShore:{value:0},uCrust:{value:0},
    uSun:{value:v3()},uSunCol:{value:v3()},uZen:{value:v3()},uMid:{value:v3()},uHor:{value:v3()},uGlow:{value:v3()},uAmb:{value:v3()},uBounce:{value:v3()},uBrine:{value:v3()},uFloor:{value:v3()},uCloud:{value:v3()},
    uW:{value:v4(0,0,1,1)},uWk:{value:0},uWs:{value:0},uInv:{value:new T.Vector2(1,1)},uWind:{value:v3(1,.3,1)},
    uN:{value:grain()},uLP:{value:Array.from({length:6},()=>v3(0,-99,0))},uLC:{value:Array.from({length:6},()=>v3())},
    uDisc:{value:v4(.99934,.99946,28.87,0)},uDiscK:{value:1},
    uHzT:{value:null},uHzA:{value:new T.Vector2(0,1)},uHzC:{value:four(()=>v4(0,0,0,-1))},uHzL:{value:four(()=>v4())},uHzS:{value:four(()=>v4())},uHzG:{value:v3()},
    uVeil:{value:0},uVeil0:{value:5},uVeilK:{value:0},uVeilS:{value:0},uVeilA:{value:0},uVeilY:{value:0},uVeilC:{value:v3()},uVeilW:{value:v3()},uVeilF:{value:v3()},
    uShT:{value:null},uShU:{value:null},uShM:{value:new T.Matrix4()},uShN:{value:new T.Matrix4()},uShK:{value:0},uShB:{value:.00002},uShP:{value:0},uShQ:{value:v4(1,1,.03,.13)},
    uClip:{value:-1e5},uRef:{value:null},uTM:{value:new T.Matrix4()},uRush:{value:0},uS:{value:0},uPx:{value:.001},
    uTkA:{value:v4()},uTkB:{value:v4()},uTkR:{value:new T.Vector2(0,1)},uWa:{value:v4(0,1,0,1)},uWb:{value:v4()},uWc:{value:v4(1,0,.16,.6)},uWd:{value:v4()},
    uMir:{value:0},uGr:{value:v4(1,1,0,700)},uGs:{value:v4()},uBedC:{value:v3(.14,.12,.10)}
  };
  const K=toolsFor(T,U), {mat,quadG,inst}=K;
  const world=new T.Scene();

  /* water and sky */
  const water=new T.Mesh(new T.PlaneGeometry(3200,3200).rotateX(-Math.PI/2),mat(WATER_V,WATER_F));water.renderOrder=2;water.layers.set(1);water.layers.enable(3);water.frustumCulled=false;world.add(water);
  const dome=new T.Mesh(new T.BoxGeometry(2,2,2),mat(SKY_V,SKY_F,{side:T.BackSide,depthWrite:false,depthFunc:T.LessEqualDepth}));dome.renderOrder=3;dome.layers.set(1);dome.frustumCulled=false;world.add(dome);

  /* the wagon we stand on, and its lantern */
  const sites=STATIONS; sites.forEach(p=>{p.tr=layTrack(p.def,p.stop);p.tab=gradeTable(p.def.grade,{az:p.def.sky?.az,clouds:p.def.sky?.clouds});p.state=0});
  const wagon=new T.Group(), hook=new T.Group(), lan=new T.Group(), lg=quadG(1);let lgm;
  { const k=K.makeKit({tr:layTrack({track:{bends:[]}},0),def:{},stop:0,in:0,out:0},K.makeSink(),2094164509), {Bench,rr}=k, deck=new Bench;deck.vary=.2;
    for(let i=0;i<26;i++)deck.box(0,.62,1.2-i*.232,1.94+rr(-.03,.03),.06,.215,C.pale,{k:rr(.42,.72)});
    deck.box(0,.58,-4.66,2.06,.17,.10,C.wood,{k:.8});for(const x of[-.98,.98])deck.box(x,.56,-1.7,.10,.14,5.9,C.wood,{k:.8});for(let i=0;i<9;i++)for(const x of[-.72,.72])deck.box(x,.652,1.0-i*.696,.022,.006,.022,C.iron);
    wagon.add(deck.mesh());
    const hb=new Bench,arc=(cx,cy,r,a,b,n)=>Array.from({length:n+1},(_,i)=>{const t=mix(a,b,i/n);return[cx+Math.cos(t)*r,cy+Math.sin(t)*r,0]});
    hb.pipe([[0,.62,0],[0,.9,0],[0,1.355,0],...arc(.0975,1.36,.0975,Math.PI,-.25,14).slice(1)],.0135,12,C.iron);hb.lathe([[.62,.075],[.655,.075],[.675,.045],[.72,.022],[.75,.0135]],18,C.iron);
    hb.beam([0,1.12,0],[.10,1.27,0],.010,.010,C.iron);hook.add(hb.mesh());
    const lb=new Bench;lb.vary=0;const I=L('#3a3431'),FIRE=[1.6,.28,.022];
    lb.lathe([[-.470,0],[-.470,.086],[-.460,.099],[-.405,.101],[-.392,.092],[-.380,.064],[-.352,.056]],28,I,{metal:.25});                           // oil font
    lb.lathe([[-.356,.044,.55],[-.338,.060,1.0],[-.312,.071,1.35],[-.282,.074,1.25],[-.250,.068,.80],[-.222,.056,.45],[-.198,.046,.28]],28,FIRE,{e:.8,metal:-1}); // globe
    lb.lathe([[-.202,.058],[-.192,.068],[-.176,.064],[-.164,.047],[-.146,.044],[-.140,.057],[-.128,.052],[-.106,.024],[-.096,0]],24,I,{metal:.25});    // chimney
    for(const q of[-1,1])lb.pipe([[q*.074,-.392,0],[q*.108,-.372,0],[q*.118,-.330,0],[q*.114,-.250,0],[q*.098,-.196,0],[q*.066,-.180,0]],.0075,8,I,{metal:.25}); // air tubes
    for(const a of[.6,2.54,3.74,5.68])lb.pipe([-.392,-.34,-.28,-.22,-.188].map((y,i)=>{const r=[.080,.084,.086,.078,.062][i];return[Math.cos(a)*r,y,Math.sin(a)*r]}),.0028,5,I);
    lb.pipe(arc(0,-.165,.112,-.15,Math.PI+.15,16).map(([x,y])=>[x*.9,Math.min(y*1.0,-.052)+.018,0]),.0042,6,I);                                          // handle
    lan.add(lb.mesh());lan.position.set(.195,1.402,0);hook.add(lan);
    inst(lg,'aC',[0,0,0],3);inst(lg,'aCol',[.42,.175,.045],3);inst(lg,'aSize',[.62],1);inst(lg,'aBeat',[0,0,0],3);
    lgm=new T.Mesh(lg,K.glowM);lgm.frustumCulled=false;lgm.renderOrder=8;lgm.layers.set(1);world.add(lgm);
    wagon.add(hook);wagon.traverse(o=>{o.layers.set(1);if(o.isMesh&&!o.material.transparent){o.layers.enable(2);o.layers.enable(3)}});world.add(wagon);   // layer 2: the wagon and its lantern cast their shadows too
  }

  /* camera: a patient operator who finds each stop and holds it in one half of the frame */
  const cam=new T.PerspectiveCamera(36,1,.4,3400);cam.rotation.order='YXZ';cam.layers.enable(1);
  let wide=true,asp=1.6;
  const mirror=new T.PerspectiveCamera();mirror.matrixAutoUpdate=true;
  const pointer={x:0,y:0,X:0,Y:0};
  addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){pointer.X=e.clientX/innerWidth-.5;pointer.Y=e.clientY/innerHeight-.5}},{passive:true});
  let cur=-1, ride=0, speed=0, rush=0, swing=0, swingV=0, clock=11, cover=0, force=0, leap=null, veil=null, level=0, expo=1, bare=false, dir=1;
  const spot=(tr,s,u=0,y=0,o=v3())=>{const d=tr.dx(s),l=Math.hypot(1,d);return o.set(tr.px(s)+u/l,y,-s+u*d/l)};
  let G=0;                                                     // metre of the line this frame is drawn at
  const look=(p,key,def)=>(view(p,G)[key]??def)[wide?0:1];      // the framing of the rest the wagon is at or rolling to (ride.js)
  /* what one place and its neighbour both have a say in, near the point where they change */
  const shared=(p,s,f)=>{let v=f(p);const o=p.out-s,i=s-p.in;if(p.i<LAST&&o<24)v=mix(f(sites[p.i+1]),v,.5+.5*smooth(o/24));if(p.i>0&&i<24)v=mix(f(sites[p.i-1]),v,.5+.5*smooth(i/24));return v};
  const _p=v3(),_q=v3();
  function frameCam(p,s,t,still){
    const tr=p.tr,tv=Math.tan(cam.fov*Math.PI/360), th=tv*cam.aspect, br=still?0:1;G=p.at+s-p.stop;const lk=view(p,G);
    const e=spot(tr,s,0,tr.rail(s)+shared(p,s,q=>view(q,G).eye??1.78),_p);
    e.y+=br*(Math.sin(t*.62)*.012+Math.sin(t*9.1)*.004*rush); e.x+=br*Math.sin(t*.41)*.014;
    // in a passage the operator looks where the wagon points; in the open, into the bend ahead
    let yaw=mix(mix(tr.head(s+14),tr.head(s+34),.5),tr.head(s),smooth((cover-.25)/.6))+(wide?.035:.03);
    const aim=(!wide&&lk.aimNarrow)||lk.aim, reach=(lk.reach||[.75,.32])[wide?0:1];      // on a narrow screen the rails stay in the picture
    if(aim){
      const d=s<p.arrive?s-p.arrive:s>p.last?s-p.last:0, w=d<0?smooth(1-(-d-10)/(p.i?Math.min(38,p.arrive-p.in-11):38)):smooth(1-(d-7)/16);   // held from the first rest of the place to its last, and let go before the place changes: there the camera must not jump
      if(w>0){const q=spot(tr,aim[0],aim[1],0,_q), b=Math.atan2(q.x-e.x,-(q.z-e.z)), n=look(p,'side',[.4,.12]);
        let y=b-Math.atan(n*th); y=yaw+reach*clamp((y-yaw)/reach,-1,1); yaw=mix(yaw,y,w)}
    }
    const hz=shared(p,s,q=>look(q,'horizon',[-.20,.20]));
    cam.position.copy(e);
    cam.rotation.set(Math.atan(-hz*tv),-yaw,0);
    cam.rotation.y-=pointer.x*.05*br; cam.rotation.x-=pointer.y*.022*br;
    cam.rotation.z=br*(Math.sin(t*.37)*.0022+Math.sin(t*7.3)*.0012*rush);
    cam.updateMatrixWorld();
  }
  const _r=new T.Matrix4(),_l=v3(),_u=v3();
  function frameMirror(){
    _r.extractRotation(cam.matrixWorld);mirror.position.set(cam.position.x,2*level-cam.position.y,cam.position.z);
    _l.set(0,0,-1).applyMatrix4(_r).add(cam.position);_l.y=2*level-_l.y;_u.set(0,1,0).applyMatrix4(_r);_u.y*=-1;mirror.up.copy(_u);mirror.lookAt(_l);mirror.updateMatrixWorld();
    mirror.projectionMatrix.copy(cam.projectionMatrix);mirror.projectionMatrixInverse.copy(cam.projectionMatrixInverse);
    U.uTM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(mirror.projectionMatrix).multiply(mirror.matrixWorldInverse);
  }

  /* ---------- places: built a little at a time, shortly before they are needed ---------- */
  const queue=[], warmS=new T.Scene();
  const autoPoles=p=>{const a=[],h=q=>q&&q.housed;for(let s=p.in+(p.i?32:16);s<=p.out-(p.i<LAST?32:16);s+=38)a.push(s);return a};
  function* raise(p){
    const S=K.makeSink(), k=K.makeKit(p,S,p.def.seed||1009+p.i*7919), d=p.def;
    p.sink=S;p.kit=k;p.pass=[null,null];S.group.visible=false;world.add(S.group);
    if(d.sky?.horizon)p.hz=K.horizon(d.sky.horizon,p.tr.head(p.stop));
    if(d.land)yield* K.layLand(p,k);
    if(d.track?.rails!==false)yield* K.layRails(p,k);
    if(d.track?.poles){k.poles(Array.isArray(d.track.poles)?d.track.poles:autoPoles(p));yield}
    for(const[j,at,way]of[[p.i-1,p.in,-1],[p.i,p.out,1]]){const q=PASSES[j];if(!q?.decor)continue;const r=yield* q.decor(k,at,way,{...PASSAGES[j],...(d.passage?.[way<0?'in':'out']||{})});if(typeof r==='function')p.pass[way<0?0:1]=r;yield}
    if(d.build){const r=d.build(k);p.live=(r&&typeof r.next==='function'?yield* r:r)||null}
  }
  /* a slip in one place must not stop the line: what was built so far is shown, and the console says where it broke */
  const advance=(p,gen)=>{try{if(!gen.next().done)return false}catch(e){console.error('place "'+p.key+'" stopped while being built:',e)}K.finish(p.sink);return true};
  /* Work on a place is of two kinds. Building (numbers, on the processor) is cut in thin slices and may run at any time.
     Work for the card (reading shaders, taking the numbers in) can hold a frame, so it waits for a moment when nobody can see it:
     the wagon at rest, or deep inside a passage, or a place that is being waited for. */
  const perf={slow:[],ready:[]}, note=(what,t)=>{const d=performance.now()-t;if(d>7){perf.slow.push([Math.round(t),what,Math.round(d)]);if(perf.slow.length>80)perf.slow.shift()}};
  const enqueue=(p,now)=>{if(!p||p.state===2)return;let j=queue.find(q=>q.p===p);if(!j){p.state=1;j={p,gen:raise(p),step:0};queue.push(j)}if(now){j.now=true;if(queue[0]!==j){queue.splice(queue.indexOf(j),1);queue.unshift(j)}}};
  const need=(i,now)=>enqueue(sites[i],now);
  /* Shaders are read by the browser in the background, but every one of them takes one of the few hands that also put frames on the screen:
     all at once stopped the picture for seconds on a first visit. So they go a few at a time, each kind of material once, and for a target like
     the one they will be drawn into, because the program depends on it. */
  const HANDS=2;                                                   // the stills stand in meanwhile, so a smooth picture matters more than a quick scene
  async function read(group){
    const kinds=new Map();group.traverse(o=>{if(o.isMesh&&!kinds.has(o.material))kinds.set(o.material,o)});
    const line=[...kinds.values()], hand=async()=>{while(line.length){gl.setRenderTarget(R.w);const done=gl.compileAsync(line.shift(),cam,world);gl.setRenderTarget(null);await done}};
    await Promise.all(Array.from({length:HANDS},hand));   // for a target like the one they will be drawn into: the program depends on it
  }
  function work(ms,card){
    const t0=performance.now();
    while(performance.now()-t0<ms){
      const j=queue.find(q=>q.step===0||((card||q.now)&&(q.step===1||q.step===3)));if(!j)return;
      const p=j.p,t=performance.now();
      if(j.step===0){if(advance(p,j.gen))j.step=1;note('build '+p.key,t)}
      else if(j.step===1){j.step=2;read(p.sink.group).then(()=>{j.step=3;j.list=[];p.sink.group.traverse(o=>{if(o.isMesh)j.list.push(o)})},e=>{console.error(e);j.step=3;j.list=[]});note('shaders '+p.key,t)}
      else{const m=j.list.pop();
        if(m){const f=m.frustumCulled;m.frustumCulled=false;warmS.children[0]=m;gl.setRenderTarget(R.w);gl.render(warmS,cam);m.frustumCulled=f;note('card '+p.key,t)}  // numbers go to the card one mesh at a time
        else{p.state=2;queue.splice(queue.indexOf(j),1);perf.ready.push([p.key,Math.round(performance.now())])}}
    }
  }
  /* the shaders every place shares are read once, in the first quiet seconds, by raising a tiny place nobody sees */
  const first={i:-9,key:'(shared)',stop:0,in:-40,out:40,far:60,state:0,def:{track:{rails:false},land:{wide:3,far:8,from:-2,fine:0,col:()=>[.2,.2,.2]},
    build(k){k.sign('-',{s:0});const b=new k.Bench;b.own();b.box(0,0,0,.1,.1,.1,C.wood);k.scatter(b,[{s:0,u:0}]);k.mist(0,0,0,1,1);k.smudge(0,0,1,1);k.drift({n:2});k.flock({n:1,from:[0,0,5],to:[9,0,5]});k.lamp(k.at(0,0,1),1,1);k.wire(k.at(0,0,1),k.at(1,0,1))}}};
  first.tr=layTrack(first.def,0);
  function atOnce(p){if(p.state===2)return;const j=queue.find(q=>q.p===p);if(j)queue.splice(queue.indexOf(j),1);if(!j||j.step===0){const g=j?j.gen:raise(p);while(!advance(p,g));}gl.compile(p.sink.group,cam,world);p.state=2}
  const ensure=i=>{need(i,true);return new Promise(r=>{const t=()=>{if(sites[i].state===2)return r();if(!raf)work(14,true);setTimeout(t,raf?40:1)};t()})};

  function show(i){
    if(cur>=0)sites[cur].sink.group.visible=false;
    cur=i;const p=sites[i],d=p.def,w=d.water,tr=p.tr,sk=d.sky||{},l=d.land||{};p.sink.group.visible=true;
    U.uShore.value=p.hz?2:sk.shore?1:0;
    if(p.hz){U.uHzT.value=p.hz.tex;U.uHzA.value.copy(p.hz.A);four(j=>{U.uHzC.value[j].copy(p.hz.C[j]);U.uHzL.value[j].copy(p.hz.L[j]);U.uHzS.value[j].copy(p.hz.S[j])});U.uHzG.value.copy(p.hz.G)}
    const r=.03633*(sk.disc||1);U.uDisc.value.set(Math.cos(r),Math.cos(r*.9045),1/(r*.9535),sk.moon?1:0);U.uDiscK.value=sk.disc===0?0:1;
    water.visible=!!w;level=w?.level??0;
    if(w){U.uWa.value.set(w.salt??0,w.ripple??1,w.sleepers??0,w.wake??1);const f=w.flow||[0,0],sd=w.swellDir||[1,0],n=Math.hypot(sd[0],sd[1])||1;U.uWb.value.set(f[0],f[1],w.swell||0,w.foam||0);U.uWc.value.set(sd[0]/n,sd[1]/n,TAU/(w.swellLen||40),w.swellSpeed??.6);U.uWd.value.set(w.matte||0,0,0,0)}
    U.uTkA.value.set(tr.a[0],tr.a[1],tr.a[2],tr.zero);U.uTkB.value.set(tr.b[0],tr.b[1],tr.b[2],0);U.uTkR.value.set(d.track?.from??p.in-13,d.track?.to??p.far);
    U.uGr.value.set(l.grain??1,l.relief??1,l.sparkle||0,l.far||700);U.uGs.value.set(l.surf||0,level,l.pave?.size||0,tr.head(p.stop));U.uBedC.value.set(...(l.bedCol||[.14,.12,.10]));U.uMir.value=w&&l.mirror!==false?1:0;
    const wd=d.wind||[1,.3,1],wn=Math.hypot(wd[0],wd[1])||1;U.uWind.value.set(wd[0]/wn,wd[1]/wn,wd[2]??1);
  }

  /* film */
  const rt=(o={})=>new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType,depthBuffer:false,...o});
  const lean={format:'RGB',internalFormat:'R11F_G11F_B10F'}; // half the memory traffic of a float target
  const R={main:rt({samples:4,depthBuffer:true,...lean}),ref:rt({depthBuffer:true}),a:rt(lean),b:rt(lean),c:rt(lean),d:rt(lean),e:rt(lean),o1:rt({format:T.RGFormat}),o2:rt({format:T.RGFormat}),w:new T.WebGLRenderTarget(8,8)};
  gl.properties.get(R.main).__ignoreDepthValues=true;
  /* the darkness in creases is read from a small picture of depths alone, taken before the picture itself: whatever is solid is on layer 3 for it */
  R.dz=new T.WebGLRenderTarget(4,4,{depthTexture:new T.DepthTexture(4,4),format:T.RedFormat});
  U.uRef.value=R.ref.texture;
  /* Shadows of the sun or the moon. Two pictures of the place are taken from the light, of whatever is on layer 2 (all a place adds, unless it says shadow:false).
     The near one follows the eye, 64 m wide, and is taken again as things move; the far one, 260 m, only when the eye has gone some metres or the light has turned.
     Each lies on a grid of its own grains, so no shadow's edge crawls while the wagon rolls. A shadow sampler must always find a depth picture: a tiny one waits from the start. */
  const shD=new T.DepthTexture(16,16);shD.compareFunction=T.LessEqualCompare;shD.magFilter=shD.minFilter=T.LinearFilter;
  R.sh=new T.WebGLRenderTarget(16,16,{depthTexture:shD});U.uShT.value=U.uShU.value=shD;gl.setRenderTarget(R.sh);gl.clear();gl.setRenderTarget(null);gl.state.setPolygonOffset(false);
  const shCam=new T.OrthographicCamera(-1,1,1,-1,1,1100),shHalf=new T.Matrix4().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),UP=v3(0,1,0),_c=v3(),_d=v3(),_f=v3(),_x=v3(),_y=v3(),_M=new T.Matrix4(),shEye=v3(1e9,0,0),shSun=v3();shCam.layers.set(2);
  let shA=null,shB=null,shKey='',shN=0;
  const shNew=n=>{const d=new T.DepthTexture(n,n);d.compareFunction=T.LessEqualCompare;d.magFilter=d.minFilter=T.LinearFilter;return new T.WebGLRenderTarget(n,n,{depthTexture:d,format:T.RedFormat})};
  function shFit(c,half,n,grid,M){                              // the light's camera over point c, on a grid `grid` grains wide; says where it came to stand
    const z=U.uSun.value,x=_x.crossVectors(UP,z).normalize(),y=_y.crossVectors(z,x),g=2*half/n*grid,lx=Math.round(c.dot(x)/g)*g,ly=Math.round(c.dot(y)/g)*g;
    shCam.position.set(0,0,0).addScaledVector(x,lx).addScaledVector(y,ly).addScaledVector(z,c.dot(z)+600);shCam.up.copy(UP);shCam.lookAt(_f.copy(shCam.position).sub(z));
    shCam.left=shCam.bottom=-half;shCam.right=shCam.top=half;shCam.updateProjectionMatrix();shCam.updateMatrixWorld();shCam.matrixWorldInverse.copy(shCam.matrixWorld).invert();
    M.multiplyMatrices(shHalf,shCam.projectionMatrix).multiply(shCam.matrixWorldInverse);return lx.toFixed(2)+','+ly.toFixed(2);
  }
  function shDraw(to){                                          // shapes only: no colour is written, and faces are pushed back by their slope so that none shades itself
    const g=gl.getContext(),ink=gl.state.buffers.color;U.uShT.value=U.uShU.value=shD;U.uShK.value=0;U.uShP.value=1;U.uClip.value=-1e5;
    gl.setRenderTarget(to);ink.setMask(false);ink.setLocked(true);gl.clear(false,true,false);g.enable(g.POLYGON_OFFSET_FILL);g.polygonOffset(2,3);
    gl.render(world,shCam);
    g.disable(g.POLYGON_OFFSET_FILL);ink.setLocked(false);ink.setMask(true);U.uShP.value=0;
  }
  function castShadows(p){
    const sh=p.def.shadow,lv=LEVEL[q][2],sun=U.uSun.value,sc=U.uSunCol.value;
    const k=sh===false||!lv||p.state!==2?0:(sh?.k??.88)*smooth((sun.y-.008)/.035)*smooth((sc.x+sc.y+sc.z-.04)/.16)*(1-smooth((cover-.9)/.09))*(1-.4*U.uNight.value);   // by the moon a shadow is never black
    if(k<.01){U.uShK.value=0;U.uShT.value=U.uShU.value=shD;shKey='';shEye.set(1e9,0,0);return}
    const one=lv<2,n=lv>2?2048:1024,hn=(sh?.near??64)/2,hf=one?Math.min((sh?.far??260)/2,80):(sh?.far??260)/2,rest=Math.abs(speed)<.05,y0=wagon.position.y;   // a slow machine keeps one wide picture, taken seldom: the light of the place stays as its artist set it
    if(!shA||shA.width!==n){shA?.dispose();shB?.dispose();shA=shNew(n);shB=shNew(n);shKey='';shEye.set(1e9,0,0)}
    shN++;cam.getWorldDirection(_d);_d.y=0;_d.normalize();
    _c.copy(cam.position).addScaledVector(_d,hf*.62);_c.y=y0;
    const key=cur+'|'+hf+'|'+shFit(_c,hf,n,64,_M)+'|'+Math.round(sun.x*4e3)+','+Math.round(sun.y*4e3)+','+Math.round(sun.z*4e3);
    if(!shKey||(key!==shKey&&(rest||shN&1))||(sh?.live&&shN%4===0)){shKey=key;U.uShN.value.copy(_M);shDraw(shB)}
    if(one){U.uShM.value.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);shEye.set(1e9,0,0)}
    else{_c.copy(cam.position).addScaledVector(_d,hn*.62);_c.y=y0;
      if(!rest||shN&1||shEye.distanceToSquared(_c)>1e-6||shSun.distanceToSquared(sun)>1e-12){shEye.copy(_c);shSun.copy(sun);shFit(_c,hn,n,1,U.uShM.value);shDraw(shA)}}
    U.uShT.value=one?shD:shA.depthTexture;U.uShU.value=shB.depthTexture;U.uShK.value=k;U.uShB.value=.025/1099;U.uShQ.value.set(1/n,1/n,2*hn/n,2*hf/n);
  }
  const pass=(f,u)=>new T.ShaderMaterial({vertexShader:PASS_V,fragmentShader:f,uniforms:Object.fromEntries(Object.entries(u).map(([k,v])=>[k,{value:v}])),depthTest:false,depthWrite:false});
  const down=pass(DOWN_F,{uA:null,uPxl:new T.Vector2,uCut:.5}),blur=pass(BLUR_F,{uA:null,uDir:new T.Vector2}),aoM=pass(AO_F,{uD:R.dz.depthTexture,uPr:new T.Vector4,uPxl:new T.Vector2,uRad:.55}),aoB=pass(AOB_F,{uA:null,uDir:new T.Vector2}),
    film=pass(FILM_F,{uA:R.main.texture,uB:R.a.texture,uC:R.c.texture,uE:R.e.texture,uO:R.o1.texture,uAO:0,uCrisp:0,uExp:1,uHalo:1,uAA:0,uPxl:new T.Vector2,uSeed:0,uGrain:.006,uAsp:1.6,uDim:0,uFoot:0,uHead:0,uTop:0,uSoft:0,uSat:1.05,uVig:.5,uCard:new T.Vector4(.5,.5,1,1)});
  const tri=new T.Mesh(new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3)),film);tri.frustumCulled=false;const flatS=new T.Scene();flatS.add(tri);const flatC=new T.Camera();
  const blit=(m,to)=>{tri.material=m;gl.setRenderTarget(to);gl.render(flatS,flatC)};

  // pixels per frame this machine is likely to manage; the loop below lowers it if it was too hopeful
  const card=(()=>{try{const g=gl.getContext(),x=g.getExtension('WEBGL_debug_renderer_info');return x?g.getParameter(x.UNMASKED_RENDERER_WEBGL):''}catch{return''}})(), BUDGET=/nvidia|geforce|rtx|radeon (rx|pro)|apple m\d|apple gpu/i.test(card)?5e6:1.95e6,
    weak=/swiftshader|llvmpipe|softpipe|basic render|intel\(r\) (hd|uhd) graphics|mali-(4|t)|adreno \(tm\) [2-5]\d\d|powervr/i.test(card);
  /* Quality, finest first: [share of the pixel density, samples for the edges, shadows (3 fine, 2 coarse, 1 one wide picture taken seldom), darkness in creases].
     The picture is drawn at the screen's own density (up to 2, and as many pixels as the card is likely to manage). A machine that cannot hold the pace
     goes down this list: shadows first, then the edges (which fall back on the smoothing in the film) and the creases, then pixels.
     Shadows grow coarse but never go: the light of a place is balanced with them. */
  const LEVEL=[[1,4,3,1],[1,4,2,1],[1,4,1,1],[1,0,1,0],[.8,0,1,0],[.64,0,1,0],[.5,0,1,0]];let q=weak?3:0;
  function size(){
    const w=canvas.clientWidth||innerWidth,h=canvas.clientHeight||innerHeight,d=devicePixelRatio||1,k=Math.max(Math.min(d,.6),Math.min(d,2,Math.sqrt(BUDGET/(w*h)))*LEVEL[q][0]);
    gl.setPixelRatio(k);gl.setSize(w,h,false);const W=Math.round(w*k),H=Math.round(h*k),w2=Math.max(1,W>>1),h2=Math.max(1,H>>1);
    if(R.main.samples!==LEVEL[q][1]){R.main.samples=LEVEL[q][1];R.main.dispose();gl.properties.get(R.main).__ignoreDepthValues=true}
    film.uniforms.uAA.value=LEVEL[q][1]?0:1;film.uniforms.uCrisp.value=LEVEL[q][1]?.14:0;film.uniforms.uPxl.value.set(1/W,1/H);U.uInv.value.set(1/W,1/H);
    R.o1.setSize(w2,h2);R.o2.setSize(w2,h2);R.dz.setSize(w2,h2);aoM.uniforms.uPxl.value.set(1/w2,1/h2);
    R.main.setSize(W,H);R.ref.setSize(W>>1,H>>1);R.a.setSize(W>>2,H>>2);R.b.setSize(W>>2,H>>2);R.e.setSize(W>>2,H>>2);R.c.setSize(W>>4,H>>4);R.d.setSize(W>>4,H>>4);
    asp=w/h;wide=w>=768&&asp>.95;cam.aspect=asp;cam.fov=wide?36:clamp(2*Math.atan(Math.tan(.262)/asp)*180/Math.PI,36,60);cam.updateProjectionMatrix();U.uPx.value=2*Math.tan(cam.fov*Math.PI/360)/H;
    film.uniforms.uAsp.value=asp;hook.position.set(wide?.90:.50,0,wide?-4.55:-4.2);
  }

  let seen_={calls:0,tris:0};
  function draw(){
    const wet=water.visible,lv=LEVEL[q],ao=lv[3]?.85*(1-smooth((cover-.86)/.12)):0;castShadows(sites[cur]);   // deep in a passage there is nothing to seat: its fog is all the picture
    if(wet){U.uClip.value=level;const wk=U.uWk.value,ws=U.uWs.value,rf=U.uRef.value;U.uWk.value=U.uWs.value=0;U.uRef.value=null;gl.setRenderTarget(R.ref);gl.setClearColor(0,0);gl.clear();gl.render(world,mirror);U.uWk.value=wk;U.uWs.value=ws;U.uRef.value=rf}
    U.uClip.value=-1e5;
    if(ao>.01){const ink=gl.state.buffers.color,m=cam.layers.mask;U.uShP.value=1;gl.setRenderTarget(R.dz);ink.setMask(false);ink.setLocked(true);gl.clear(false,true,false);
      cam.layers.set(3);gl.render(world,cam);cam.layers.mask=m;ink.setLocked(false);ink.setMask(true);U.uShP.value=0}
    gl.setRenderTarget(R.main);gl.setClearColor(0,1);gl.clear();gl.render(world,cam);seen_={calls:gl.info.render.calls,tris:gl.info.render.triangles};
    if(ao>.01){const tv=Math.tan(cam.fov*Math.PI/360);aoM.uniforms.uPr.value.set(cam.near,cam.far,tv*cam.aspect,tv);blit(aoM,R.o1);                 // darkness in creases, at half size, then smoothed along the faces
      aoB.uniforms.uA.value=R.o1.texture;aoB.uniforms.uDir.value.set(1/R.o1.width,0);blit(aoB,R.o2);aoB.uniforms.uA.value=R.o2.texture;aoB.uniforms.uDir.value.set(0,1/R.o1.height);blit(aoB,R.o1)}
    film.uniforms.uAO.value=ao>.01?ao:0;
    const D=(src,to,w,h,cut)=>{down.uniforms.uA.value=src.texture;down.uniforms.uPxl.value.set(1/w,1/h);down.uniforms.uCut.value=cut;blit(down,to)};
    const B=(x,y,k)=>{blur.uniforms.uA.value=x.texture;blur.uniforms.uDir.value.set(k/x.width,0);blit(blur,y);blur.uniforms.uA.value=y.texture;blur.uniforms.uDir.value.set(0,k/x.height);blit(blur,x)};
    D(R.main,R.a,R.main.width,R.main.height,.55);B(R.a,R.b,1);B(R.a,R.b,1.6);D(R.a,R.c,R.a.width,R.a.height,0);B(R.c,R.d,1);B(R.c,R.d,1.8);
    if(film.uniforms.uSoft.value>.01){D(R.main,R.e,R.main.width,R.main.height,0);B(R.e,R.b,1);B(R.e,R.b,1.7)}
    film.uniforms.uExp.value=expo;film.uniforms.uHalo.value=mix(1,.62,U.uNight.value);film.uniforms.uSeed.value=calm.matches?.3:(clock*24|0)%97/97;blit(film,null);
  }

  /* the words sit on the picture, so the picture makes room for them */
  function shield(){
    let k=0,j=-1;frames.forEach((f,i)=>{const o=BEATS[i].panel?0:+f.style.opacity;if(o>k){k=o;j=i}});
    const u=film.uniforms;u.uDim.value=0;u.uSoft.value=0;U.uWk.value=U.uWs.value=0;
    if(j>=0&&!bare){const r=frames[j].firstElementChild.getBoundingClientRect(),w=canvas.clientWidth||innerWidth,h=canvas.clientHeight||innerHeight,lk=view(BEATS[j].st,ride);
      const x=(r.left+r.width/2)/w,y=1-(r.top+r.height/2)/h,a=r.width/2/w,b=r.height/2/h;
      u.uCard.value.set(x,y,a*1.25+.05,b*1.35+.06);u.uDim.value=k*(lk.dim||[.5,.5])[wide?0:1];U.uW.value.set(x,y,a+.012,b+.02);U.uWk.value=(wide||BEATS[j].place)&&j?k:0;U.uWs.value=U.uWk.value*(lk.melt??1);u.uSoft.value=j?k*(lk.soft||0):0}
    u.uFoot.value=bare?0:wide?.58:.30;u.uHead.value=bare?0:wide?.36:.46;u.uTop.value=bare?0:(+frames[0].style.opacity)*(wide?.40:.34);
  }

  /* the hour of the place, and the passage over it */
  const row={}, _w=v3();
  /* how long the wagon has stood: seconds since it came to rest at a beat of this place, and which one. It may creep a little there while the beat holds */
  let stood=0, atBeat=-1;
  function standing(dt,still){
    const b=BEATS.findIndex((q,j)=>q.i===cur&&ride>q.at+REACH[j][0]-.5&&ride<q.at+REACH[j][1]+.5);
    if(b!==atBeat){atBeat=b;stood=0}
    if(b>=0)stood=still?clock:stood+dt;
    return b<0?null:BEATS[b].k;                                  // -1 at the place beat, 0, 1, 2 at its projects
  }
  function air(p,s){
    let k=0,d=0;veil=null;
    for(const[q,e]of[[PASSES[p.i-1],s-p.in],[PASSES[p.i],p.out-s]])if(q){const c=1-smooth((e-q.hold)/(q.span-q.hold));if(c>k){k=c;veil=q;d=e}}
    if(force>k){k=force;veil=leap?.pass||veil}
    cover=k;gradeAt(p.tab,s,row);
    if(k>0)gradeMix(row,veil.grade,smooth((k-(veil.lift??.3))/(.92-(veil.lift??.3))),row);
    const set=(u,key)=>U[u].value.set(...row[key]),az=row.az+p.tr.head(p.stop),e=row.elev;
    set('uZen','zen');set('uMid','mid');set('uHor','hor');set('uGlow','glow');set('uSunCol','sun');set('uAmb','amb');set('uBounce','bounce');set('uBrine','brine');set('uFloor','floor');set('uCloud','cloud');
    U.uSun.value.set(Math.sin(az)*Math.cos(e),Math.sin(e),-Math.cos(az)*Math.cos(e));
    U.uStar.value=row.stars;U.uHaze.value=row.haze;U.uMist.value=row.mist;U.uNight.value=row.night;U.uCl.value=row.clouds;U.uBase.value=row.base;expo=row.exp;film.uniforms.uSat.value=row.sat;film.uniforms.uVig.value=row.vig;
    U.uCrust.value=(p.def.water?.salt?1:0)*(1-smooth(k*1.4));
    U.uVeilK.value=k;
    if(k>0){U.uVeil.value=veil.dens*Math.exp(-(veil.fall??6.5)*(1-k))*smooth(k/.12);U.uVeil0.value=mix(16,veil.near,smooth(k*1.25));U.uVeilS.value=veil.streak;U.uVeilA.value=p.tr.head(s);U.uVeilY.value=p.tr.rail(s);
      U.uVeilC.value.set(...veil.air);U.uVeilW.value.set(...veil.warm).multiplyScalar(smooth(k*1.5));U.uVeilF.value.set(...veil.ground)}
    return d;
  }
  function stage(dt,still){
    const p=sites[cur],s=p.local(ride),tr=p.tr;
    air(p,s);U.uT.value=clock;U.uS.value=s;U.uRush.value=rush;
    frameCam(p,s,clock,still);
    spot(tr,s,0,tr.rail(s),wagon.position);wagon.rotation.set(Math.atan(shared(p,s,q=>q.tr.slope(q.local(ride)))),-tr.head(s+1.8),still?0:Math.sin(clock*6.1)*.0025*rush);
    lan.rotation.set(swing*.5,0,swing);wagon.updateMatrixWorld(true);
    _w.set(0,-.28,0).applyMatrix4(lan.matrixWorld);lg.attributes.aC.setXYZ(0,_w.x,_w.y,_w.z);lg.attributes.aC.needsUpdate=true;
    const fl=still?1:.94+.06*Math.sin(clock*11)*Math.sin(clock*7.3);
    U.uLP.value[0].copy(_w);U.uLC.value[0].set(1.05,.50,.16).multiplyScalar((.18+.62*U.uNight.value)*fl);
    const near=p.sink.lamps.map(l=>[l.p.distanceToSquared(cam.position)+(l.p.z>cam.position.z?900:0),l]).sort((a,b)=>a[0]-b[0]);
    for(let i=0;i<5;i++){const l=near[i]?.[1];if(l){U.uLP.value[i+1].copy(l.p);U.uLC.value[i+1].copy(l.c).multiplyScalar(.3+.7*U.uNight.value)}else U.uLC.value[i+1].set(0,0,0)}
    shield();
    water.position.set(cam.position.x,level,cam.position.z);
    const rest=standing(dt,still);
    try{p.live?.update?.(dt,clock,{s,v:speed,rush,cover,still,night:U.uNight.value,rest,stood:rest===null?0:stood})}catch(e){console.error('place "'+p.key+'" update:',e);p.live=null}
    p.pass[0]?.(s-p.in);p.pass[1]?.(p.out-s);
    if(p.sink.live)K.freshGlows(p.sink);
    if(water.visible)frameMirror();
  }

  let hush=0,raf=0,prev=0,slow=0,count=0,age=0,bad=0,idle=0,seen=true;
  /* the wagon rolls with the words (follow, in ride.js). It never rides into a place that is not ready: it waits inside the passage, and the still
     of that place stands in for it until the scene can take over */
  let close=false, waiting=0;                                       // close: the first roll up to the lake is over; waiting: seconds without a scene to show
  function chase(want,dt){
    if(!close&&Math.abs(want-ride)<.6)close=true;
    ride+=(want-ride)*(1-Math.exp(-dt*(close?11:3.1)));
    const i=stationAt(ride);
    if(i!==cur){if(sites[i].state===2)show(i);else{ride=i>cur?sites[cur].to-.02:sites[cur].from+.02;waiting=1e-4;need(i,true)}}
  }
  const far=want=>Math.abs(stationAt(want)-cur)>1||Math.abs(want-ride)>70;
  function step(t){
    raf=requestAnimationFrame(step);
    let dt=Math.min(.05,(t-prev)/1000);
    if(idle>90&&t-prev<30&&!queue.length&&!leap&&Math.abs(scrollY-Y)<1)return;      // a still scene needs fewer frames
    const raw=t-prev;prev=t;clock+=dt;
    follow(clamp(raw/1000,0,.15));
    const want=metres(Y),old=ride;
    if(waiting){                                               // no scene for this place yet: its still is shown, and all the time goes into making it
      const i=stationAt(want), q=beatIn(i);
      if(sites[i].state===2){if(i!==cur)show(i);ride=want;close=true;force=rush=speed=swing=swingV=0;leap=null;waiting=0;idle=0;stage(dt,false);draw();root.classList.remove('await')}
      else{need(i,true);waiting+=dt;if(lay(q))root.classList.add('await');
        const hid=root.classList.contains('await')&&(hush+=dt)>.6;if(!hid){stage(dt,false);draw()}
        work(hid?30:14,true);hear?.(0,0,dt,sites[cur].def,cover,!!veil?.housed);return}
    }
    hush=0;
    if(!leap&&far(want)){leap={phase:0,pass:PASS.fog({tint:[0,1,2].map(j=>mix(row.hor[j],row.mid[j],.5)*.8),night:row.night>.8})}}
    if(leap){                                                  // a far stop: cover, change, reveal
      if(leap.phase===0){force=Math.min(1,force+dt/.3);if(force>=1)leap.phase=1}
      if(leap.phase===1){const i=stationAt(want);if(sites[i].state===2){if(i!==cur)show(i);ride=want;close=true;leap.phase=2;leap.wait=.1}else{waiting=1e-4;need(i,true)}}
      else if(leap.phase===2){chase(want,dt);if(far(want))leap.phase=0;else if((leap.wait-=dt)<0){force=Math.max(0,force-dt/.75);if(!force)leap=null}}
    }else chase(want,dt);
    const v=leap&&leap.phase<2?0:(ride-old)/Math.max(dt,.004),acc=(v-speed)/Math.max(dt,.004);speed=v;if(Math.abs(v)>.5)dir=Math.sign(v);
    rush+=(clamp(Math.abs(v)/38)-rush)*(1-Math.exp(-dt*(Math.abs(v)>8?3.2:.75)));
    swingV+=(-swing*21-swingV*.85+clamp(-acc*.012,-1.6,1.6)+Math.sin(clock*.9)*.05)*dt;swing=clamp(swing+swingV*dt,-.5,.5);
    pointer.x+=(pointer.X-pointer.x)*(1-Math.exp(-dt*2.2));pointer.y+=(pointer.Y-pointer.y)*(1-Math.exp(-dt*2.2));
    idle=Math.abs(v)<.05&&rush<.02&&!leap?idle+1:0;
    stage(dt,false);draw();hear?.(v,rush,dt,sites[cur].def,cover,!!veil?.housed);
    // the next place, and the one behind, are made ready while this one is looked at
    if(age>40&&!queue.length){enqueue(first);need(cur+dir);need(cur-dir)}
    if(age>20&&yv){const n=sites[cur+heading];if(n&&n.state!==2)BEATS.forEach(q=>{if(q.i===n.i)picture(q)})}     // on the way to a place that is not ready: its stills are fetched
    work(leap&&leap.phase===1?26:idle>20?8:3.5,(Math.abs(v)<1.5&&rush<.1)||cover>.985);
    if(++age>70&&idle<60&&raw<200&&!queue.length){slow+=raw;if(++count===40){const a=slow/40;slow=count=0;bad=a>18.8?bad+1:0;if((bad>1||a>45)&&q<LEVEL.length-1){bad=0;q=Math.min(LEVEL.length-1,q+(a>36?2:1));size()}}}
  }
  let frozen=null;
  const go=()=>{if(!raf&&!frozen&&seen&&!document.hidden&&!calm.matches){driven=true;prev=performance.now();idle=0;raf=requestAnimationFrame(step)}}, halt=()=>{driven=false;cancelAnimationFrame(raf);raf=0};
  document.addEventListener('visibilitychange',()=>document.hidden?halt():go());
  new IntersectionObserver(e=>{seen=e[0].isIntersecting;seen?go():halt()}).observe($('#stage'));

  /* reduced motion: one still frame for each stop, changed by a short dissolve */
  let held=-1,pend=0,turn=0;
  async function hold(must){
    if(frozen||!calm.matches||(!must&&here===held))return;const first=held<0,mine=++turn,b=here,i=BEATS[b].i;held=b;clearTimeout(pend);
    const paint=()=>{if(mine!==turn||!calm.matches)return;if(cur!==i)show(i);ride=STOPS[b];rush=0;swing=0;speed=0;force=0;leap=null;stage(0,true);draw();root.classList.remove('between','await')};
    if(!first&&!must)root.classList.add('between');
    if(sites[i].state!==2)picture(BEATS[b])?.im.decode().then(()=>{if(mine===turn&&calm.matches&&sites[i].state!==2){lay(BEATS[b]);root.classList.add('await')}},()=>{});
    const t0=performance.now();await ensure(i);
    if(first||must)paint();else pend=setTimeout(paint,Math.max(0,290-(performance.now()-t0)));
  }
  addEventListener('scroll',()=>hold(),{passive:true});
  function mode(){root.classList.toggle('cut',calm.matches);
    if(calm.matches){halt();hold(true)}
    else{held=-1;turn++;root.classList.remove('between');const g=metres(Y),i=stationAt(g);if(i===cur){ride=g;go()}else ensure(i).then(()=>{show(i);ride=metres(Y);go()})}}
  calm.addEventListener('change',mode);
  let rz=0;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{size();frozen?frozen():calm.matches?hold(true):(idle=0,go())},80)});
  canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();halt();goFlat()});

  size();
  { const g=metres(Y),i=stationAt(g);atOnce(sites[i]);show(i);ride=g-(Y<40&&!calm.matches?26:0) }
  stage(0,calm.matches);gl.compile(world,cam);draw();

  /* for the artists and for stills.mjs: go somewhere, stop the clock, count what is drawn */
  window.viaje={
    sites,U,T,gl,cam,world,beats:BEATS.map(q=>({id:q.id,key:q.st.key,s:q.s,place:q.place})),
    /* freeze(place key or stop number, own metres or nothing for the stop, clock): one exact frame */
    async freeze(key,s,clk=11,plain=false){halt();frozen=()=>{};const i=typeof key==='number'?key:sites.findIndex(p=>p.key===key);await ensure(i);const p=sites[i];if(cur!==i)show(i);
      const b=beatAt(i,s);if(b>=0){scrollTo({top:settle(b),behavior:'instant'});Y=clamp(scrollY,0,end);yv=0;paintWords()}                    // the words of the beat that rests there come with it
      frozen=()=>{if(cur!==i)show(i);ride=p.at+((s??p.rests[0])-p.stop);rush=0;swing=0;speed=0;force=0;leap=null;clock=clk;bare=plain;stage(0,true);draw()};root.classList.add('live');root.classList.remove('between');root.classList.toggle('bare',plain);frozen();return this.stats()},
    /* at(y): the metre of the line that a scroll position stands for. scrub(y, clock): the exact frame of one scroll position, words and all */
    at:y=>metres(y),
    async scrub(y,clk=11){halt();frozen=()=>{};const g=metres(y),i=stationAt(g);await ensure(i);scrollTo({top:y,behavior:'instant'});Y=y;yv=0;paintWords();
      frozen=()=>{if(cur!==i)show(i);ride=g;rush=0;swing=0;speed=0;force=0;leap=null;clock=clk;bare=false;stage(0,true);draw()};root.classList.add('live');root.classList.remove('between','bare');frozen();return this.stats()},
    perf,
    stats(){const p=sites[cur];let tris=0,meshes=0;p.sink.group.traverse(o=>{if(o.isMesh){meshes++;tris+=o.userData.tris||0}});return{place:p.key,s:+p.local(ride).toFixed(2),tris:Math.round(tris),meshes,drawn:seen_,textures:gl.info.memory.textures,level:q,quality:{density:+gl.getPixelRatio().toFixed(2),samples:LEVEL[q][1],shadows:U.uShK.value>0?(LEVEL[q][2]>2?2048:1024):0,cascades:U.uShK.value>0?(LEVEL[q][2]>1?2:1):0,creases:!!LEVEL[q][3]},card,cover:+cover.toFixed(3)}},
    /* quality(n): hold the picture at one step of the list of qualities (0 the finest … 6), to see what a slower machine sees; quality() says the step it is at */
    levels:LEVEL,
    quality(n){if(n!==undefined){q=clamp(n|0,0,LEVEL.length-1);size();frozen?frozen():(idle=0,go())}return q},
    /* bench(frames, metres the wagon rolls each frame): the milliseconds one whole frame takes, drawn many times with nothing else going on. Freeze first */
    bench(n=60,move=0){const g=gl.getContext(),px=new Uint8Array(4),r0=ride,one=i=>{ride=r0+move*i;speed=move*60;stage(0,true);draw()};one(0);g.readPixels(0,0,1,1,g.RGBA,g.UNSIGNED_BYTE,px);
      const t0=performance.now();for(let i=0;i<n;i++)one(i);g.readPixels(0,0,1,1,g.RGBA,g.UNSIGNED_BYTE,px);const ms=(performance.now()-t0)/n;ride=r0;speed=0;frozen?.();return +ms.toFixed(2)},
    run(){bare=false;frozen=null;root.classList.remove('bare');go()},
    flat(){halt();goFlat()},
    /* one still of a stop without the words' shade, as a picture for the page that has no WebGL (stills.mjs) */
    async still(key,quality=.74,s){await this.freeze(key,s,11,true);frozen();return canvas.toDataURL('image/webp',quality)}
  };
  requestAnimationFrame(()=>{root.classList.add('live');mode();BEATS.forEach(q=>{if(q.i===cur+1)picture(q)})});       // the first roll often starts before the next place is ready
  setTimeout(()=>document.querySelectorAll('.panel img').forEach(i=>i.loading='eager'),4000);   // the panels' pictures, before anybody gets there
}
viajeStart().catch(e=>{console.error(e);goFlat()});
