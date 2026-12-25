/* ---------- The salt lake: the first scene at dusk, and the last one at night ----------
   Both are the lake of the first page, counted in its own metres (0 the first stop, 602 the last),
   and built in the order it was built then, so that chance falls the same way. */
const END=612, TRACK={bends:[[9,.0125,0],[4,.031,1.3]],zero:3.854,rails:false,poles:false};
const EVE=[ // s, zenith, mid, horizon, glow, sunElev, sunCol, ambient, bounce, stars, haze, mist, night, exposure, brine, floor, cloud
  [-20,L('#3a7099',.66),L('#a69297',.44),L('#f3a98d',.55),[.80,.30,.14],.078,[1.45,.72,.35],L('#96929f',.50),L('#d26f76',.42),0,.0012,.0062,.05,.96,L('#d8566a'),L('#f4bbb4'),L('#e4aa9c',.52)],
  [70,L('#3e6785',.51),L('#a18a8e',.42),L('#ef9f7e',.55),[.80,.28,.11],.040,[1.25,.52,.20],L('#8a8898',.47),L('#ca6a72',.38),0,.0014,.0085,.18,1.0,L('#cf4f64'),L('#eeaea8'),L('#e79e8e',.54)],
  [130,L('#345a7a',.50),L('#8f7c86',.40),L('#ee8d69',.55),[.76,.22,.09],.012,[.88,.29,.10],L('#7a7e92',.44),L('#b65c68',.34),0,.0017,.011,.36,1.05,L('#be4a5e'),L('#dd9e9a'),L('#e68e80',.51)],
  [500,L('#0c2238',.47),L('#193a54',.35),L('#3c5c74',.27),[.030,.017,.016],-.22,[0,0,0],L('#2e4c6c',.33),L('#28384e',.23),1,.0018,.010,1,1.55,L('#383042'),L('#545c6a'),L('#20364e',.24)],
  [600,L('#091b2e',.47),L('#12314a',.34),L('#2c4c66',.28),[.013,.009,.010],-.26,[0,0,0],L('#284662',.31),L('#1f3048',.21),1.2,.0013,.005,1,1.65,L('#2c2a38'),L('#485262'),L('#182c44',.22)]
];
const SALT={salt:1,ripple:1,sleepers:1,wake:1};
const HEAD=s=>Math.atan(.1125*Math.cos(s*.0125)+.124*Math.cos(s*.031+1.3)), SUN=.262;   // the sun kept its place whichever way the rails turned
const SEED={rails:7,night:1249936530,box:101423872,phone:1649213585,far:1287003020,mist:560433456};

/* rails, sleepers and poles. Near a passage the sleepers are the line's own, which match those of the next place */
function* line(k,c0,c1,seed,[lo,hi],poleS){ // from lo to hi the sleepers are the line's
  const {Bench,C,rr,rnd,strip}=k,heads=[],old=s=>s<lo||s>=hi;k.reseed(seed);
  for(let c=c0;c<c1;c+=84){
    const b=new Bench,s1=Math.min(END,c+84);b.vary=.3;
    for(const u of[-.76,.76]){strip(b,u,c,s1,.075,-.05,.105,C.rail,{metal:.95});strip(b,u,c,s1,.17,-.05,.02,C.rust,{metal:.05})}
    for(let n=Math.ceil(c/.66);n*.66<s1;n++){const s=n*.66;if(rnd()<.40)continue;
      if(old(s)){b.at(s,rr(-.05,.05),0,rr(-.03,.03));b.box(0,rr(-.055,-.012),0,2.56,.11,.24,C.pale,{rz:rr(-.012,.012),k:rr(.6,1)})}else for(let i=0;i<6;i++)rnd()}
    for(const s of poleS)if(s>=c&&s<s1){b.at(s,-7.6);heads.push(k.pole(b))}
    const keep=k.seed();if(Math.min(s1,hi)>Math.max(c,lo))k.sleepers(b,Math.max(c,lo),Math.min(s1,hi),.4);k.reseed(keep);
    k.put(b);yield}
  heads.forEach((p,i,a)=>{if(i)p.forEach((e,j)=>k.wire(a[i-1][j],e,.55+.12*j))});
  return heads;
}
function* farHeaps(k,keep){
  const {Bench,C,rr,rnd}=k,b=new Bench;b.vary=.05;
  for(const[s,u,r,h]of[[150,64,11,6],[172,82,14,8],[190,-92,13,7],[250,75,12,6.5],[395,72,12,6],[470,-85,14,7.5],[560,60,10,5.5]]){if(keep(s)){b.at(s,u);b.heap(0,0,r,h,C.salt)}else rnd()}
  b.vary=.2;for(let i=0;i<70;i++){const s=rr(-10,620),u=(rnd()<.5?-1:1)*rr(5.5,34);if(u<-4&&u>-9)continue;const t=rr(0,3),x=rr(-.08,.08),h=rr(.25,1.0);if(!keep(s))continue;b.at(s,u,0,t);b.tube([0,-.2,0],[x,h,0],.05,.045,5,C.wood)}
  k.put(b);yield;
}
function mists(k,keep){const {rr,rnd}=k;for(let i=0;i<46;i++){const s=rr(20,660),u=(i%2?-1:1)*rr(13,46),w=rr(12,26),h=rr(1.1,3.0),r=rnd();if(keep(s))k.mist(s,u,-.1,w,h,{seed:r})}}

/* far down the line the first picture also shows the salt yard and the mill: they stay, as shapes on the horizon */
function saltYard(k){
  const {Bench,C,v3,mix}=k,b=new Bench;b.at(338,17);b.vary=.04;
  b.heap(-3,2,5.6,3.7,C.salt);b.heap(6.5,-5,7.4,5.0,C.salt);b.heap(16,3,6.2,4.1,C.salt);b.heap(-10,-9,4.4,2.7,C.salt);b.heap(27,-12,8.6,5.5,C.salt);b.heap(1,12,2.6,1.4,C.salt);
  b.vary=.14;const a=[-11.5,.8,9],z=[-3.4,5.2,2.3];for(const o of[-.32,.32])b.beam([a[0],a[1],a[2]+o],[z[0],z[1],z[2]+o],.07,.16,C.rust);b.beam([a[0],a[1]+.05,a[2]],[z[0],z[1]+.05,z[2]],.5,.05,C.dark);
  b.at(362,10.2);b.tube([0,-.2,0],[0,6.6,0],2.15,1.55,18,C.cream);b.tube([0,6.5,0],[0,6.7,0],1.75,1.75,18,C.wood);b.tube([0,6.7,0],[0,8.5,0],1.72,.08,18,C.red,{k:.6});
  b.box(.15,4.5,1.80,.5,.7,.1,C.lit,{e:-.7});
  for(let i=0;i<6;i++){const q=i/6*6.28318+.3,c=Math.cos(q),s=Math.sin(q),R=(r,o)=>[c*r-s*o,7.15+s*r+c*o,2.5];b.beam(R(0,0),R(5.0,0),.10,.10,C.wood);if(i%2)b.quad(v3(...R(1.2,.04)),v3(...R(3.9,.04)),v3(...R(3.9,.82)),v3(...R(1.2,.82)),C.cream,{k:.9})}
  k.put(b);
}

/* flamingos: one body, two poses */
const BIRD_V=`
attribute vec3 aFly,color; attribute float aW; attribute vec4 iPos; attribute vec4 iMix; uniform float uFlight,uT; varying float vT;
varying vec3 vW,vN,vC;
void main(){
 float T=max(uFlight-iMix.y,0.), m=smoothstep(0.,1.1,T);
 vec3 a=position, b=aFly;
 float flap=sin(uT*8.5+iMix.x*40.-abs(aW)*.95)*.72+.14;
 b.y+=abs(aW)*flap*.62; b.x*=1.-abs(aW)*abs(flap)*.14;
 a.x+=sin(uT*.6+iMix.x*30.)*.03*a.y*a.y; a.z+=sin(uT*.43+iMix.x*50.)*.05*smoothstep(1.,1.5,a.y);
 vec3 l=mix(a,b,m)*iPos.w;
 float run=9.5*T*T/(T+1.6), up=2.3*T*T/(T+2.4); up=up/(1.+up*.045);
 l.y+=up+sin(uT*8.5+iMix.x*40.)*-.05*m; l.z-=run;
 float c=cos(iMix.z),s=sin(iMix.z);
 vec3 w=vec3(l.x*c+l.z*s,l.y,-l.x*s+l.z*c)+vec3(iPos.x,iPos.y,iPos.z);
 vW=w; vec3 n=normalize(mix(normal,vec3(0.,1.,0.),abs(aW)*m)); vN=vec3(n.x*c+n.z*s,n.y,-n.x*s+n.z*c); vC=color;vT=abs(aW)*m;
 gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
}`;
const BIRD_F=k=>k.AIR+`uniform float uClip;varying float vT;varying vec3 vW,vN,vC;`+k.SHADE+`void main(){if(vW.y<uClip)discard;vec3 n=normalize(vN);if(!gl_FrontFacing)n=-n;vec3 rd=normalize(vW-cameraPosition);
 vec3 c=shade(vW,n,vC,vec2(0.),0.)+vC*(uSunCol*.34+uCloud*.30)*smoothstep(0.,.3,vT)*pow(max(dot(rd,uSun),0.),3.); // low sun through the feathers
 gl_FragColor=vec4(hush(c,vW),1.);}`;
function flamingos(k){
  const {T,rr,rnd,at}=k,pos=[],fly=[],nor=[],col=[],wing=[],PINK=L('#eba8a0'),HOT=L('#dd6a62'),BLK=L('#1d191b'),LEG=L('#b0605a');
  const V=(p,f,n,c,w=0)=>{pos.push(...p);fly.push(...f);nor.push(...n);col.push(...c);wing.push(w)};
  const loft=(A,B,ra,rb,n,cf)=>{const ring=(P,r,i,j)=>{const a=j/n*6.28318,p=P[Math.max(0,i-1)],q=P[Math.min(P.length-1,i+1)],dz=q[2]-p[2],dy=q[1]-p[1],l=Math.hypot(dz,dy)||1,X=Math.cos(a),Y=Math.sin(a);
      const N=[X,Y*Math.abs(dz)/l*1,-Y*dy/l*Math.sign(dz||1)];return[[P[i][0]+N[0]*r[i],P[i][1]+N[1]*r[i],P[i][2]+N[2]*r[i]],N]};
    for(let i=0;i<A.length-1;i++)for(let j=0;j<n;j++){const q=[[i,j],[i,j+1],[i+1,j+1],[i,j],[i+1,j+1],[i+1,j]];for(const[a,b]of q){const[p,m]=ring(A,ra,a,b),[f]=ring(B,rb,a,b);V(p,f,m,cf(a))}}};
  loft([[0,.90,.34],[0,.92,.22],[0,.94,.02],[0,.97,-.16],[0,1.0,-.27]],[[0,.98,.42],[0,.97,.24],[0,.95,.0],[0,.95,-.2],[0,.96,-.34]],[.01,.10,.165,.12,.05],[.01,.08,.135,.10,.045],7,()=>PINK);
  loft([[0,.99,-.25],[0,1.06,-.38],[0,1.20,-.40],[0,1.33,-.32],[0,1.45,-.30],[0,1.51,-.38],[0,1.47,-.47],[0,1.39,-.52]],[[0,.96,-.32],[0,.97,-.48],[0,.97,-.64],[0,.965,-.80],[0,.96,-.94],[0,.96,-1.04],[0,.94,-1.13],[0,.90,-1.19]],[.05,.036,.03,.028,.028,.044,.035,.008],[.045,.034,.029,.027,.027,.042,.033,.008],5,i=>i>5?BLK:PINK);
  for(const x of[-.05,.05])loft([[x,.86,.02],[x,.46,.04+x*.6],[x,.0,.0]],[[x*.6,.93,.3],[x*.6,.92,.7],[x*.6,.91,1.15]],[.016,.013,.012],[.016,.012,.02],4,()=>LEG);
  for(const q of[-1,1]){const lp=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t), F=[[[.06,1.0,-.17],[.06,.99,.20]],[[.40,1.05,-.27],[.40,1.03,.20]],[[.80,1.05,-.19],[.78,1.02,.17]],[[1.20,1.0,.03],[1.10,1.0,.15]]], D=[[[.13,1.0,-.14],[.13,.93,.22]],[[.168,.98,-.10],[.168,.90,.24]],[[.155,.95,-.04],[.145,.89,.30]],[[.125,.93,.04],[.105,.90,.36]]], w=[0,.38,.78,1.15];
    const X=p=>[p[0]*q,p[1],p[2]], cut=[.70,.56,.50,.08], N=[q*.7,.7,0];
    for(let i=0;i<3;i++)for(const[t0,t1,c]of[[0,1,null],[1,2,BLK]]){const e=(j,t)=>{const m=t===0?0:t===2?1:cut[j],md=t===0?0:t===2?1:.93;return[X(lp(D[j][0],D[j][1],md)),X(lp(F[j][0],F[j][1],m)),N,c||(t?PINK:HOT),w[j]*q]};
      for(const[j,t]of[[i,t0],[i+1,t0],[i+1,t1],[i,t0],[i+1,t1],[i,t1]])V(...e(j,t))}}
  const g=new T.InstancedBufferGeometry();for(const[n,a,z]of[['position',pos,3],['aFly',fly,3],['normal',nor,3],['color',col,3],['aW',wing,1]])g.setAttribute(n,new T.Float32BufferAttribute(a,z));
  const ip=[],im=[];const flock=(s0,s1,u0,u1,n,dir)=>{for(let i=0;i<n;i++){const s=rr(s0,s1),p=at(s,rr(u0,u1));ip.push(p.x,p.y-.02,p.z,rr(.92,1.18));im.push(rnd(),(s-s0)*.028+rr(0,.8),dir+rr(-.22,.22),rnd())}};
  flock(24,46,-22,-10,15,-.62);flock(34,72,6,24,20,.18);flock(58,96,-30,-11,16,-.5);flock(70,110,18,44,14,.25);flock(38,56,4.6,10,6,.12);flock(56,78,-14,-9.4,5,-.35);
  g.setAttribute('iPos',new T.InstancedBufferAttribute(new Float32Array(ip),4));g.setAttribute('iMix',new T.InstancedBufferAttribute(new Float32Array(im),4));g.instanceCount=ip.length/4;
  const fl={value:0},m=new T.Mesh(g,k.mat(BIRD_V,BIRD_F(k),{side:T.DoubleSide},{uFlight:fl}));m.frustumCulled=false;m.userData.tris=pos.length/9*g.instanceCount;k.add(m);return fl;
}

/* 1. signal box */
function signalBox(k){
  const {Bench,C,v3,lamp,glow}=k,b=new Bench;b.at(131,9.6);
  for(const x of[-1.8,1.8])for(const z of[-1.5,1.5])b.tube([x*1.06,-.3,z*1.06],[x,2.6,z],.13,.12,7,C.wood);
  for(const z of[-1.5,1.5]){b.beam([-1.85,.45,z],[1.8,2.45,z],.07,.12,C.wood);b.beam([1.85,.45,z],[-1.8,2.45,z],.07,.12,C.wood)}
  for(const x of[-1.8,1.8]){b.beam([x,.45,-1.5],[x,2.45,1.5],.07,.12,C.wood);b.beam([x,.45,1.5],[x,2.45,-1.5],.07,.12,C.wood)}
  b.box(-.45,2.68,.35,5.3,.16,4.5,C.wood);
  for(let i=0;i<7;i++){const y=2.84+i*.145;b.box(0,y,1.5,3.72,.15,.05,C.teal,{rx:-.12});b.box(-1.85,y,0,.05,.15,3.05,C.teal,{rz:.12});b.box(1.85,y,0,.05,.15,3.05,C.teal);b.box(0,y,-1.5,3.72,.15,.05,C.teal)}
  // window band, lamp-lit
  b.box(0,4.28,1.47,3.6,.86,.02,C.lit,{e:-.62});b.box(-1.82,4.28,0,.02,.86,2.9,C.lit,{e:-.62});b.box(1.82,4.28,0,.02,.86,2.9,C.lit,{e:-.5});b.box(0,4.28,-1.47,3.6,.86,.02,C.lit,{e:-.5});
  for(let i=0;i<=6;i++)b.box(-1.8+i*.6,4.28,1.5,.055,.9,.06,C.cream);
  for(let i=0;i<=5;i++)b.box(-1.85,4.28,-1.5+i*.6,.06,.9,.055,C.cream);
  b.box(0,4.28,1.505,3.65,.04,.05,C.cream);b.box(-1.855,4.28,0,.05,.04,3.0,C.cream);
  // someone on duty
  b.tube([.55,3.85,1.485],[.55,4.32,1.485],.17,.13,8,C.dark,{k:.35});b.tube([.55,4.36,1.485],[.55,4.56,1.485],.085,.08,8,C.dark,{k:.35});
  b.box(0,3.83,1.5,3.8,.07,.12,C.cream);b.box(-1.86,3.83,0,.12,.07,3.1,C.cream);b.box(0,4.76,0,3.9,.12,3.2,C.cream);
  const e=[2.45,4.82,2.05],r=[1.3,5.92];
  b.quad(v3(-e[0],e[1],e[2]),v3(e[0],e[1],e[2]),v3(r[0],r[1],0),v3(-r[0],r[1],0),C.roof);b.quad(v3(e[0],e[1],-e[2]),v3(-e[0],e[1],-e[2]),v3(-r[0],r[1],0),v3(r[0],r[1],0),C.roof);
  b.tri(v3(-e[0],e[1],-e[2]),v3(-e[0],e[1],e[2]),v3(-r[0],r[1],0),C.roof);b.tri(v3(e[0],e[1],e[2]),v3(e[0],e[1],-e[2]),v3(r[0],r[1],0),C.roof);
  b.box(0,4.83,0,4.9,.05,4.1,C.dark);b.tube([1.0,5.3,.4],[1.0,6.75,.4],.09,.09,7,C.iron);b.tube([1.0,6.75,.4],[1.0,6.85,.4],.16,.05,7,C.iron);
  // balcony and stair
  for(let i=0;i<=6;i++)b.box(-3.05,3.2,-1.85+i*.72,.05,1.0,.05,C.cream);for(let i=0;i<=6;i++)b.box(-3.05+i*.62,3.2,2.55,.05,1.0,.05,C.cream);
  for(const y of[3.3,3.7]){b.box(-3.05,y,.35,.05,.05,4.4,C.cream);b.box(-1.2,y,2.55,3.75,.05,.05,C.cream)}
  for(let i=0;i<11;i++)b.box(1.35,.2+i*.235,4.75-i*.215,.9,.05,.25,C.pale);
  for(const x of[.88,1.82]){b.beam([x,-.1,5.0],[x,2.6,2.5],.06,.2,C.wood);b.beam([x,.95,5.0],[x,3.6,2.5],.05,.05,C.cream);for(let i=0;i<4;i++)b.box(x,.5+i*.72,4.75-i*.67,.04,.95,.04,C.cream)}
  lamp(b.pt(-.4,4.2,2.6),2.6,3.2,WARM,.35); lamp(b.pt(-2.7,4.2,0),2.6,3.0,WARM,.3);
  // the signal
  b.at(137,4.3); b.tube([0,-.3,0],[0,7.4,0],.10,.07,8,C.cream,{k:.8}); b.tube([0,7.4,0],[0,7.75,0],.08,.0,6,C.red);
  for(let y=.5;y<6.6;y+=.36)b.box(0,y,.32,.36,.03,.03,C.iron);b.box(-.18,3.5,.32,.03,6.4,.03,C.iron);b.box(.18,3.5,.32,.03,6.4,.03,C.iron);
  b.box(-.72,6.95,.08,1.35,.27,.04,C.red,{rz:-.62,k:1.5});b.box(-1.02,7.16,.105,.15,.28,.01,C.salt,{rz:-.62});
  b.box(.16,6.55,.12,.2,.28,.2,C.iron);b.tube([.16,6.55,.2],[.16,6.55,.29],.085,.085,10,[.5,2.6,1.5],{e:1.2});
  glow(b.pt(.16,6.55,.4),1.1,[.25,1,.6],.9);
  k.put(b);
}

/* 2. salt wagons on a siding */
function saltWagons(k){
  const {Bench,C,v3,rr,rnd,lamp,strip}=k,b=new Bench,U0=-4.7;
  for(const u of[-.76,.76])strip(b,U0+u,140,276,.075,-.05,.105,C.rail,{metal:.7});
  for(let s=140;s<276;s+=.66)if(rnd()<.6){b.at(s,U0);b.box(0,-.03,0,2.5,.11,.24,C.pale,{k:rr(.55,1)})}
  const wheels=(z)=>{for(const x of[-.76,.76]){b.tube([x-.06,.5,z],[x+.06,.5,z],.42,.42,16,C.iron,{metal:.2});b.tube([x+(x>0?.07:-.07),.5,z],[x+(x>0?.12:-.12),.5,z],.12,.10,8,C.rust)}};
  const cols=[L('#6e4a3d'),L('#5f6a66'),C.rust,L('#5f6a66'),L('#6e4a3d')];
  for(let i=0;i<5;i++){ b.at(213.5+i*7.0,U0); const c=cols[i];
    b.box(0,.98,0,1.9,.22,6.0,C.iron);for(const z of[-2,-1,1,2])wheels(z*1.05);b.box(0,.62,1.6,1.75,.2,1.5,C.iron);b.box(0,.62,-1.6,1.75,.2,1.5,C.iron);
    for(const z of[-3.25,3.25]){b.tube([-.6,1.0,z*.92],[-.6,1.0,z],.13,.16,8,C.iron);b.tube([.6,1.0,z*.92],[.6,1.0,z],.13,.16,8,C.iron)}
    const y0=1.12,y1=2.55,w0=.95,w1=1.35,l0=2.3,l1=2.95,P=(x,y,z)=>v3(x,y,z);
    for(const q of[-1,1]){b.quad(P(q*w0,y0,-l0),P(q*w0,y0,l0),P(q*w1,y1,l1),P(q*w1,y1,-l1),c,{metal:.05});b.quad(P(-w0,y0,q*l0),P(w0,y0,q*l0),P(w1,y1,q*l1),P(-w1,y1,q*l1),c,{metal:.05});
      for(let j=0;j<=7;j++){const t=j/7*2-1;b.beam([q*(w0+.03),y0,t*l0],[q*(w1+.03),y1,t*l1],.07,.07,c,{k:.8})}
      for(let j=0;j<=3;j++){const t=j/3*2-1;b.beam([t*w0,y0,q*(l0+.03)],[t*w1,y1,q*(l1+.03)],.07,.07,c,{k:.8})}
      b.box(q*w1,y1+.03,0,.12,.1,l1*2+.1,c,{k:1.15});b.box(0,y1+.03,q*l1,w1*2+.1,.1,.12,c,{k:1.15})}
    for(const z of[-1.35,1.35])b.heap(0,z,1.10,.98+rr(-.1,.15),C.salt,{y:y1-.05,sz:1.36});
  }
  // the small engine at the far end
  b.at(249.6,U0);b.box(0,1.0,0,2.1,.35,6.2,C.iron);for(const z of[-1.6,0,1.6])wheels(z);
  b.box(0,1.95,-1.3,1.5,1.6,3.2,C.green);b.box(0,2.3,1.35,2.15,2.3,1.9,C.green);b.box(0,3.5,1.35,2.45,.12,2.3,C.roof);b.box(0,1.45,1.35,2.19,.16,1.95,C.cream);
  b.box(0,2.85,2.32,1.6,.6,.03,C.lit,{e:-.8});b.box(-1.09,2.85,1.35,.03,.6,1.2,C.lit,{e:-.8});b.box(1.09,2.85,1.35,.03,.6,1.2,C.lit,{e:-.8});
  b.box(0,2.85,2.345,.06,.62,.03,C.green);b.box(1.105,2.85,1.35,.03,.62,.06,C.green);
  b.tube([0,2.7,-1.9],[0,3.3,-1.9],.1,.09,8,C.iron);
  lamp(b.pt(1.9,2.7,1.6),2.4,2.6,WARM,.4);lamp(b.pt(0,2.6,3.0),2.0,2.4,WARM,.35);
  // tail lamp on the last wagon
  b.at(210.4,U0);b.box(.95,1.35,-.02,.16,.24,.14,C.iron);b.tube([.95,1.35,.05],[.95,1.35,.11],.065,.065,10,[3.2,.42,.16],{e:1.3});lamp(b.pt(.95,1.35,.35),.9,1.0,[1,.16,.06],1.1);
  k.put(b);
}

/* 6. the last pole, and the phone box the wires were going to */
function phoneBox(k,last){
  const {Bench,C,rr,lamp,glow,wire}=k,b=new Bench;b.at(616,-2.6,0,.10);
  for(const x of[-1.0,1.0])for(const z of[-1.0,1.0])b.tube([x,-.3,z],[x,.3,z],.09,.09,6,C.wood);
  for(let i=0;i<9;i++)b.box(0,.36,-1.12+i*.28,2.5,.07,.255,C.pale,{k:rr(.8,1.1)});
  const h=2.42,y0=.4,G=L('#2f5a50');b.vary=.03;b.dry=1e-4;
  for(const x of[-.5,.5])for(const z of[-.5,.5])b.box(x,y0+h/2,z,.075,h,.075,G);
  for(const y of[y0+.09,y0+.62,y0+1.2,y0+1.78,y0+h-.12]){const t=y===y0+h-.12?.2:.045;for(const q of[-.5,.5]){b.box(0,y,q,1,t,.05,G);b.box(q,y,0,.05,t,1,G)}}
  for(const[x,z,w,d]of[[0,-.5,1,.04],[-.5,0,.04,1],[.5,0,.04,1]])b.box(x,y0+.2,z,w,.36,d,G,{k:.42});
  b.box(0,y0+h+.05,0,1.2,.10,1.2,G);b.box(0,y0+h+.14,0,1.0,.10,1.0,G,{k:.8});
  b.box(0,y0+h-.07,0,.9,.04,.9,[2.6,1.7,.8],{e:1.1});           // ceiling light
  b.box(0,y0+h-.12,.535,.8,.13,.012,[1.2,.80,.38],{e:1});b.box(.535,y0+h-.12,0,.012,.13,.8,[1.2,.80,.38],{e:1});
  b.box(0,y0+.03,0,.96,.05,.96,C.bone);
  // telephone
  b.box(0,y0+1.42,-.47,.9,1.1,.02,C.bone,{k:.9});const K=L('#15191a');
  b.box(-.04,y0+1.36,-.38,.36,.62,.16,K);b.box(-.04,y0+1.47,-.295,.2,.2,.01,C.bone,{k:.55});for(let i=0;i<9;i++)b.box(-.10+(i%3)*.06,y0+1.53-(i/3|0)*.06,-.285,.036,.036,.01,K);
  b.box(-.04,y0+1.13,-.295,.16,.07,.01,C.iron);
  b.tube([.27,y0+1.24,-.31],[.27,y0+1.60,-.31],.026,.026,8,K);for(const y of[1.24,1.60])b.tube([.27,y0+y,-.34],[.27,y0+y,-.25],.05,.045,10,K);b.box(.24,y0+1.5,-.41,.08,.2,.12,K);
  {let p=[.27,y0+1.2,-.29];for(let i=1;i<=10;i++){const t=i/10,q=[.27-.24*t,y0+1.2-.42*Math.sin(t*2.75)*(1-.25*t),-.28];b.beam(p,q,.016,.016,K);p=q}}
  b.box(0,y0+.86,-.33,.86,.04,.26,C.pale);b.box(.2,y0+.905,-.34,.26,.05,.18,C.bone);
  lamp(b.pt(0,y0+h-.3,.12),1.25,3.2,[1,.64,.30],.24);lamp(b.pt(0,1.7,1.5),.60,.1,[1,.62,.29],0);glow(b.pt(0,y0+1.3,.1),2.2,[1,.66,.33],.20);
  const roof=[b.pt(-.4,y0+h+.2,-.3),b.pt(-.3,y0+h+.2,-.4),b.pt(-.4,y0+h+.2,-.1),b.pt(-.1,y0+h+.2,-.4)];
  last.forEach((p,i)=>wire(p,roof[i],.25,8));
  b.dry=0; // where the rails stop
  b.vary=.12;b.at(END,0);for(const x of[-.76,.76]){b.beam([x,-.1,.55],[x,.98,.02],.11,.13,C.rail,{metal:.2});b.beam([x,-.1,-1.15],[x,.98,-.04],.11,.13,C.rail,{metal:.2});b.box(x,.86,.20,.34,.34,.10,C.iron)}
  b.box(0,.86,0,2.7,.36,.26,C.wood,{k:1.1});for(let i=0;i<7;i++)if(i%2===0)b.box(-1.08+i*.36,.86,.136,.36,.30,.012,C.red,{k:.8});else b.box(-1.08+i*.36,.86,.136,.36,.30,.012,C.salt,{k:.8});
  b.box(0,1.10,0,.15,.13,.13,C.iron);b.tube([0,1.10,.06],[0,1.10,.10],.048,.048,12,[1.9,.12,.05],{e:1.0});b.box(0,1.19,0,.10,.05,.10,C.iron);lamp(b.pt(0,1.12,.5),.10,.42,[1,.13,.05],1.1);
  k.put(b);
}

place('lake',{
  track:{...TRACK,stop:0,in:-60,out:46,from:-60,to:276},
  grade:EVE.slice(0,3), sky:{shore:true,az:SUN-HEAD(0)}, water:SALT,
  look:{side:[0,0],horizon:[-.20,-.17],dim:[.44,.30]},
  *build(k){
    yield* line(k,-60,276,SEED.rails,[26,276],[-44,-6,32,70,112,150,181,212,250]);
    k.reseed(SEED.box);signalBox(k);yield;saltWagons(k);yield;
    k.reseed(899051493);saltYard(k);yield;
    k.reseed(SEED.far);yield* farHeaps(k,s=>s<480);
    const fl=flamingos(k);yield;mists(k,s=>s<330);
    let flight=0;
    return {update(dt,clock,ride){
      flight=ride.still?0:ride.s>2.5?flight+dt*(1+4*clamp((ride.s-2.5)*.10-flight,0,1.6)):Math.max(0,flight-dt*Math.max(2.2,flight*1.4));fl.value=flight}};
  }
});

place('lakeNight',{
  track:{...TRACK,stop:602,in:552,end:END,from:528,to:END},
  grade:EVE.slice(3), sky:{shore:true,az:SUN-HEAD(602)}, water:SALT,
  look:{aim:[616,-2.6],side:[-.42,-.05],horizon:[-.12,.20],dim:[.32,.45]},
  *build(k){
    const heads=yield* line(k,528,END,SEED.night,[528,578],[545,576,606]);
    k.reseed(SEED.phone);phoneBox(k,heads.at(-1));yield;
    yield* farHeaps(k,s=>s>430);
    k.reseed(SEED.mist);mists(k,s=>s>470);
  }
});
