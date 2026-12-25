/* The Andes, at first light. Trayecto.
   A high pass under new snow. The moon is going down over a valley filled with cloud while the first sun, from behind the wagon, reaches the
   highest peaks. Left of the rails the ground falls away to the sea of cloud, and villages glow through it. Ahead the line goes into a
   mountain, and the shoulder of that mountain is cut into stone terraces. A line of small flags of Latin America crosses the pass between
   two cairns, llamas stand at the edge, a condor circles under the great peak.
   The project: where a signpost with many arms stands by the track, a footpath leaves it, crosses the ledge and climbs the terraces flight
   by flight to the summit, where one lit pennant flies. When the wagon stops, the lamps of the path light one after another: that is the
   journey. */

/* ---- the colours the project will bring (neutral for now) ---- */
const BRAND={
  lamp:[1,.60,.24],            // the light of the lamps along the path, of the beacon on the summit and of their glows
  glass:[2.5,1.38,.46],        // the lit glass of those lamps
  pennant:L('#e3a63e'),        // the cloth of the pennant on the summit
  pennantEdge:L('#f4ead2'),    // the narrow band along its hoist
  mark:L('#e3a63e')            // the painted tips of the signpost's arms, and the band on each lamp post
};

const RISE=.022, CLOUD=-23, RAIL=s=>(s-100)*RISE, PORTAL=141.56, HILL=[150,-16], START=[110,-6.3], STEP=1.75, WALLS=[13.5,11.9,10.3,8.7,7.1,5.5,3.9,2.3];
const n2=(x,z,sd=0)=>(wave(x*.83+z*.56,sd)+wave(z*.91-x*.42,sd+5)+wave(-x*.37-z*.93+7.1,sd+11))/3;          // soft chance in two directions, 0..1
const f2=(x,z,sd=0,o=3)=>{let v=0,a=.5,q=1;for(let i=0;i<o;i++){v+=a*n2(x*q,z*q,sd+i*17);a*=.5;q*=2.07}return v/(1-Math.pow(.5,o))};

/* ---- the ground: a ledge for the rails, the drop to the valley on the left, a slow climb on the right ---- */
const coneBase=s=>{const d=Math.abs(s-HILL[0]);return d<16.2?16+Math.sqrt(16.2*16.2-d*d):0};
const edgeL=s=>Math.max(7.6+1.4*ridge(s*.045,7,2)+8*smooth((s-118)/14),coneBase(s),25*smooth((s-152)/8));   // how far left the ledge runs before it falls
const cliff=d=>26*smooth(d/12)+30*smooth((d-6)/70)+50*smooth((d-66)/300);
function ground(s,u){
  const r=RAIL(s);
  if(u<0)return r-.3*smooth(-u/6)-cliff(-u-edgeL(s));
  return r+.15*smooth(u/5)+.028*u+1.3*(f2(s*.03,u*.03,8,2)-.5)*smooth(u/14)+30*smooth((u-40)/170)+50*smooth((u-170)/380);
}
const ROCK=[L('#46464f',.8),L('#5d5b5c',.8)], SNOW=[L('#dfe6f2',.84),L('#cdd8ec',.84)];
const groundCol=(s,u,y,up)=>mix(mix(ROCK[0],ROCK[1],wave(s*.21+u*.33,5)),mix(SNOW[0],SNOW[1],n2(s*.05,u*.05,2)),smooth((up-.60)/.16));

/* ---- flags of Latin America, drawn to their own proportions (only those that are exact at this size) ---- */
const star=(x,cx,cy,R,rot,ink)=>{x.fillStyle=ink;x.beginPath();for(let i=0;i<10;i++){const a=rot+i*Math.PI/5,r=i%2?R*.381966:R;x[i?'lineTo':'moveTo'](cx+Math.sin(a)*r,cy-Math.cos(a)*r)}x.closePath();x.fill()};
const bands=(x,X,Y,W,H,list,across)=>{let t=0;const sum=list.reduce((a,q)=>a+q[1],0);for(const[c,n]of list){x.fillStyle=c;const a=t/sum,b=n/sum;across?x.fillRect(X+W*a,Y,W*b+.6,H):x.fillRect(X,Y+H*a,W,H*b+.6);t+=n}};
const FLAGS=[
  ['Colombia',3/2,(x,X,Y,W,H)=>bands(x,X,Y,W,H,[['#FCD116',2],['#003893',1],['#CE1126',1]])],
  ['Chile',3/2,(x,X,Y,W,H)=>{bands(x,X,Y,W,H,[['#FFFFFF',1],['#D52B1E',1]]);x.fillStyle='#0039A6';x.fillRect(X,Y,H/2,H/2);star(x,X+H/4,Y+H/4,H/8,0,'#FFFFFF')}],
  ['Bolivia',22/15,(x,X,Y,W,H)=>bands(x,X,Y,W,H,[['#D52B1E',1],['#F9E300',1],['#007934',1]])],
  ['Panama',3/2,(x,X,Y,W,H)=>{x.fillStyle='#FFFFFF';x.fillRect(X,Y,W,H);x.fillStyle='#DA121A';x.fillRect(X+W/2,Y,W/2,H/2);x.fillStyle='#072357';x.fillRect(X,Y+H/2,W/2,H/2);star(x,X+W/4,Y+H/4,H/8,0,'#072357');star(x,X+W*.75,Y+H*.75,H/8,0,'#DA121A')}],
  ['Venezuela',3/2,(x,X,Y,W,H)=>{bands(x,X,Y,W,H,[['#FFCC00',1],['#00247D',1],['#CF142B',1]]);for(let i=0;i<8;i++){const a=(-70+i*20)*Math.PI/180;star(x,X+W/2+Math.sin(a)*H*.3,Y+H*.7-Math.cos(a)*H*.3,H/24,a,'#FFFFFF')}}],
  ['Costa Rica',5/3,(x,X,Y,W,H)=>bands(x,X,Y,W,H,[['#002B7F',1],['#FFFFFF',1],['#CE1126',2],['#FFFFFF',1],['#002B7F',1]])],
  ['Peru',3/2,(x,X,Y,W,H)=>bands(x,X,Y,W,H,[['#D91023',1],['#FFFFFF',1],['#D91023',1]],true)],
  ['Cuba',2,(x,X,Y,W,H)=>{bands(x,X,Y,W,H,[['#002A8F',1],['#FFFFFF',1],['#002A8F',1],['#FFFFFF',1],['#002A8F',1]]);x.fillStyle='#CF142B';x.beginPath();x.moveTo(X,Y);x.lineTo(X+H*.866025,Y+H/2);x.lineTo(X,Y+H);x.closePath();x.fill();star(x,X+H*.288675,Y+H/2,H/6,0,'#FFFFFF')}]
];
const CELL=[256,170,128];                                                                                       // a cell of the sheet of flags, and the height of a flag in it

place('andes',{
  track:{stop:100,arrive:75,rests:[100],bends:[[3,.016,.5]],rise:RAIL,poles:false},
  grade:[
    {s:60, zen:L('#27488c',.6),mid:L('#a8809a',.40),hor:L('#56628f',.46),glow:[.09,.07,.08],az:-.46,elev:.255,sun:[.36,.36,.40],amb:L('#7790c2',.44),bounce:L('#3c4668',.32),
      stars:.22,haze:.00030,mist:.012,base:CLOUD-2,night:.9,exp:1.3,brine:L('#22303f'),floor:L('#4a5868'),cloud:L('#d59aa0',.42),clouds:.5,sat:1.06,vig:.46},
    {s:150,stars:.16,exp:1.26,mid:L('#b38598',.42)}
  ],
  sky:{moon:true,disc:.55,horizon:{glow:[1.7,1.0,.45],layers:[
    {h:a=>.018+.052*ridge(a*3+1,5,4),col:L('#56628c',.5),haze:.74,relief:.5,snow:.046}]}},
  land:{height:ground,col:groundCol,rough:(s,u,y,up)=>up>.7?.4:.9,relief:.9,grain:.6,sparkle:.3,wide:460,far:760},
  shadow:{at:[122,-8],size:130,k:.8,bias:.25},
  wind:[.92,-.25,.85],
  look:{aim:[150,-16],side:[0,0],aimNarrow:[150,-21],reach:[.75,.75],horizon:[-.30,.1],dim:[.42,.5]},
  sound:{wind:[250,.22],bed:[{type:'band',f:1400,q:1.1,g:.018,breath:[.07,.014]},{type:'low',f:160,q:.6,g:.03,breath:[.05,.02]}]},
  *build(k){
    const {T,Bench,C,v3,rr,rnd}=k, H16=T.DataUtils.toHalfFloat, RAD=Math.PI/180;
    const dAz=2.0+k.head(100), DAWN=[Math.sin(dAz),.06,-Math.cos(dAz)];                                        // where the sun is about to rise: behind us, to the right
    const far=(S,U,y)=>v3(U,y,-S);                                                                            // far things are set out square to the world, not along the rails

    /* smooth surfaces with their own points, colours and normals, many to one mesh: far lighter than a bench, for mountains, cloud and walls.
       Each patch keeps its own normals, so the edge between two patches stays sharp. */
    function Surf(mat,opt={}){
      const P=[],N=[],K=[],O=[],I=[];let tris=0;
      return {add(nu,nv,f){
          const w=nu+1,base=P.length/3,o={},p=new Float32Array(w*(nv+1)*3);
          for(let j=0,q=0;j<=nv;j++)for(let i=0;i<=nu;i++,q++){o.e=0;o.m=0;o.ao=1;o.sw=0;o.v=0;f(i/nu,j/nv,o,i,j);p[q*3]=o.x;p[q*3+1]=o.y;p[q*3+2]=o.z;
            K.push(H16(o.r),H16(o.g),H16(o.b),H16(o.e));O.push(clamp(o.ao)*255,clamp(o.sw)*255,clamp(o.v)*255,0);N.push(0,0,0,Math.round(clamp(o.m,-1,1)*127))}
          for(let j=0,q=0;j<=nv;j++)for(let i=0;i<=nu;i++,q++){const a=(j*w+Math.min(nu,i+1))*3,b=(j*w+Math.max(0,i-1))*3,c=(Math.min(nv,j+1)*w+i)*3,d=(Math.max(0,j-1)*w+i)*3;
            const ax=p[a]-p[b],ay=p[a+1]-p[b+1],az=p[a+2]-p[b+2],bx=p[c]-p[d],by=p[c+1]-p[d+1],bz=p[c+2]-p[d+2];let x=ay*bz-az*by,y=az*bx-ax*bz,z=ax*by-ay*bx;const l=Math.hypot(x,y,z)||1,e=(base+q)*4;
            N[e]=Math.round(x/l*127);N[e+1]=Math.round(y/l*127);N[e+2]=Math.round(z/l*127)}
          for(let i=0;i<p.length;i++)P.push(p[i]);
          for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=base+j*w+i;I.push(a,a+1,a+w+1,a,a+w+1,a+w)}
          tris+=nu*nv*2;return this},
        done(){const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(P),3));g.setAttribute('aN',new T.BufferAttribute(new Int8Array(N),4,true));
          g.setAttribute('aC',new T.Float16BufferAttribute(new Uint16Array(K),4));g.setAttribute('aO',new T.BufferAttribute(new Uint8Array(O),4,true));g.setIndex(new T.BufferAttribute(new Uint32Array(I),1));g.computeBoundingSphere();
          const m=new T.Mesh(g,mat);m.userData.tris=tris;return k.add(m,opt)}};
    }
    const put=(o,p)=>{o.x=p.x;o.y=p.y;o.z=p.z}, tint=(o,c,t=1)=>{o.r=c[0]*t;o.g=c[1]*t;o.b=c[2]*t};
    /* an ellipsoid on a bench, with true normals: stones, bodies, heads */
    const ball=(b,c,r,col,o={},nu=10,nv=6)=>{const P=(i,j)=>{const a=i/nu*TAU,e=j/nv*Math.PI,x=Math.cos(a)*Math.sin(e),y=Math.cos(e),z=Math.sin(a)*Math.sin(e);return[v3(c[0]+x*r[0],c[1]+y*r[1],c[2]+z*r[2]),v3(x/r[0],y/r[1],z/r[2]).normalize()]};
      for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const[A,na]=P(i,j),[B,nb]=P(i+1,j),[D,nd]=P(i+1,j+1),[E,ne]=P(i,j+1);if(j>0)b.tri(A,B,D,col,o,na,nb,nd);if(j<nv-1)b.tri(A,D,E,col,o,na,nd,ne)}};

    /* ---- the hill of terraces: every point of it by ring, bearing and height ---- */
    const Y0=RAIL(HILL[0])-.65, shape=a=>1+.05*Math.cos(a-3.75)+.022*Math.sin(2*a+1.1);
    const hsu=(r,a)=>[HILL[0]+Math.cos(a)*r*shape(a),HILL[1]+Math.sin(a)*r*shape(a)], hp=(r,a,y)=>{const[s,u]=hsu(r,a);return k.at(s,u,Y0+y)};
    const hc=k.at(HILL[0],HILL[1],Y0);

    /* rock, snow and laid stone, decided at every point of the picture; and the first sun on whatever stands high enough */
    const terrain=(ts,alp)=>k.material({uniforms:{uTs:ts,uAlp:alp,uAlpC:[.80,.27,.12],uDawn:DAWN,uHill:[hc.x,hc.z,hc.y]},
      look:`float gr=metal;metal=0.;vec4 nz=texture2D(uN,w.xz*uTs.x),nf=texture2D(uN,w.xz*uTs.x*5.3+.37);
        if(gr<-.5){vec2 hq=w.xz-uHill.xy;float hy=(w.y-uHill.z)/.2917,row=floor(hy),arc=atan(hq.y,hq.x)*length(hq)/.66+row*.37+texture2D(uN,vec2(row*.137,.5)).a*3.;
          vec2 fq=vec2(fract(arc),fract(hy));float tone=texture2D(uN,vec2(floor(arc)*.173+row*.071,row*.119)).a;
          float joint=smoothstep(0.,.06,fq.x)*smoothstep(1.,.94,fq.x)*smoothstep(0.,.13,fq.y)*smoothstep(1.,.87,fq.y);
          col*=(.66+.62*tone)*mix(.36,1.,joint)*mix(.62,1.,smoothstep(0.,.45,fract(hy/6.)))*(.9+.2*nf.b);
        }else{
          n=normalize(n+(vec3(nf.r-.5,0.,nf.g-.5)+vec3(nz.r-.5,0.,nz.g-.5)*.8)*uTs.w);float steep=1.-n.y;
          float bed=texture2D(uN,vec2(w.y*uTs.y+nz.b*.6,(w.x+w.z)*uTs.x*.3+.37)).b;
          vec3 rock=col*(.5+1.0*bed)*(.8+.4*nf.b);
          float sn=smoothstep(-.06,.06,v-.5-(steep-.45)*uTs.z+(nz.b-.5)*.45+(nf.b-.5)*.15);
          col=mix(rock,vec3(.80,.86,.95),sn);}`,
      after:`c+=col*uAlpC*smoothstep(uAlp.x,uAlp.y,w.y+(nz.b-.5)*uAlp.z)*pow(max(dot(n,uDawn)*.9+.1,0.),1.2);`});
    const FAR=terrain([.0042,.02,1.6,.5],[150,300,70]), NEAR=terrain([.085,.5,1.7,.42],[1e4,1e5,0]);

    /* ---- the ranges. A crest is given by direction and distance from the stop; its face comes down towards us in ribs and gullies ---- */
    const spline=(p,t)=>{const n=p.length-1,x=clamp(t)*n,i=Math.min(n-1,Math.floor(x)),f=x-i,a=p[Math.max(0,i-1)],b=p[i],c=p[i+1],d=p[Math.min(n,i+2)];
      return b.map((v,q)=>.5*((2*v)+(-a[q]+c[q])*f+(2*a[q]-5*v+4*c[q]-d[q])*f*f+(-a[q]+3*v-3*c[q]+d[q])*f*f*f))};
    const peaks=Surf(FAR,{shadow:false});
    function range(crest,o){
      const P=crest.map(([b,d,h])=>[100+d*Math.cos(b*RAD),d*Math.sin(b*RAD),h]),n=P.length-1,sd=o.seed,back=.14,[c0,c1]=o.tint;
      peaks.add(o.nu,o.nv,(i,j,q)=>{
        const c=spline(P,i);let ds=100-c[0],du=-c[1];const l=Math.hypot(ds,du);ds/=l;du/=l;
        let H=c[2]*(1+.18*(ridge(i*o.nu*.19,sd,3)-.5));crest.forEach((p,e)=>{if(p[3])H+=p[3]*Math.exp(-Math.abs(i-e/n)*n/.24)});
        const J=j*(1+back)-back,t=Math.max(J,0),prof=J<0?1+J*2.4:Math.pow(1-t,o.pow||1.45);
        const mid=Math.sin(Math.PI*Math.pow(t,.7)),ph=i*o.ribs+1.6*n2(i*9,t*2.4,sd)+.35*t,rib=Math.pow(Math.abs(Math.sin(Math.PI*ph)),.8),fl=Math.abs(Math.sin(Math.PI*(ph*3.1+2.2*n2(i*17,t*3,sd+9))));
        const amp=H*o.rib*mid*(.55+.9*n2(i*6,2.3,sd+2)), y=o.foot+(H-o.foot)*prof-amp*(rib+.22*fl)+H*.05*(f2(i*o.nu*.3,t*8,sd+4,2)-.5)*mid, off=(o.width+H*o.spread)*J;
        put(q,far(c[0]+ds*off,c[1]+du*off,y));
        const tn=n2(i*14,t*5,sd+7);q.r=mix(c0[0],c1[0],tn);q.g=mix(c0[1],c1[1],tn);q.b=mix(c0[2],c1[2],tn);
        q.v=clamp(.16+.72*smooth((y-o.snow[0])/(o.snow[1]-o.snow[0]))+.2*(rib-.45)*mid);q.ao=1-.4*rib*mid;
      });
    }
    const SLATE=[L('#353646',.8),L('#544e58',.8)];
    // the great range across the valley, with a col where the moon goes down
    range([[-80,1400,220],[-66,1450,300,50],[-55,1500,250],[-46,1560,340,90],[-39,1620,260],[-33,1680,215],[-27,1740,300,70],[-21,1800,245],[-14,1860,250],[-8,1900,235],[0,2000,250],[11,1950,215],[21,1900,235]],
      {nu:132,nv:26,ribs:29,rib:.21,foot:-70,width:120,spread:1.05,snow:[90,210],tint:SLATE,seed:3});yield;
    // a darker, nearer ridge that stands in the cloud like a row of islands
    range([[-84,600,36],[-70,640,70,18],[-58,700,48],[-49,760,86,24],[-41,820,52],[-34,880,74,18],[-27,930,44],[-20,980,56]],
      {nu:84,nv:12,ribs:19,rib:.20,foot:-60,width:90,spread:1.2,snow:[50,115],tint:[L('#2c2e40',.8),L('#45434f',.8)],seed:11});yield;
    // the master on the right, close and high
    range([[4,1250,140],[10,1080,190],[15,980,245,60],[21,930,215],[28,880,270,50],[38,820,240],[52,740,200],[68,650,150]],
      {nu:84,nv:26,ribs:15,rib:.22,foot:-10,width:130,spread:.95,snow:[70,170],tint:SLATE,seed:23});
    peaks.done();yield;

    /* ---- the sea of cloud in the valley, and the villages that glow through it ---- */
    const billow=(S,U,r)=>CLOUD+Math.min(16,4.5+r*.012)*1.9*(f2(S/64,U/64,31,3)-.5)+6*(n2(S/420,U/420,5)-.5)-3.5*(1-smooth((r-26)/30));
    const towns=[[506,-210,44,.8],[726,-391,66,.8],[431,-259,40,.75],[620,-468,58,.8],[362,-162,26,.6],[900,-520,60,.7]].map(([S,U,r,p])=>({S,U,r,p}));
    const cloudM=k.material({uniforms:Object.fromEntries(towns.map((q,i)=>['uV'+i,[q.U,-q.S,q.r,q.p]])),
      look:`vec4 cz=texture2D(uN,w.xz*.0035+vec2(uT*.0004,0.)),cf=texture2D(uN,w.xz*.017-vec2(0.,uT*.0007));col*=.86+.3*cz.b;
        n=normalize(n+vec3(cf.r-.5,0.,cf.g-.5)*.9+vec3(cz.r-.5,0.,cz.g-.5)*.6);`,
      after:`c=mix(c,fogCol(rd)*1.05,.26);float vl=0.;vec2 dv;`+towns.map((q,i)=>`dv=w.xz-uV${i}.xy;vl+=uV${i}.w*exp(-dot(dv,dv)/(uV${i}.z*uV${i}.z));`).join('')+
        `c+=vec3(1.,.44,.13)*vl*vl*(1.6+4.2*cf.b)*(.3+.7*uNight);`});
    Surf(cloudM,{shadow:false}).add(64,30,(i,j,o)=>{const a=(-172+168*i)*RAD,r=22+2380*Math.pow(j,2.3),S=110+Math.cos(a)*r,U=Math.sin(a)*r,y=billow(S,U,r);
      put(o,far(S,U,y));const t=.5+.5*clamp((y-CLOUD)/8,-1,1);o.r=.30+.22*t;o.g=.34+.22*t;o.b=.50+.2*t;o.ao=.45+.55*t}).done();
    for(const q of towns)for(let i=0;i<18;i++){const a=rr(0,TAU),d=q.r*Math.pow(rnd(),.7)*.9,S=q.S+Math.cos(a)*d,U=q.U+Math.sin(a)*d*.7,r=Math.hypot(S-110,U);
      k.glow(far(S,U,billow(S,U,r)+rr(1.5,3)),rr(2.4,4.6)*(1+r*.0016),[1,.56,.22],rr(2.6,5.5)*q.p,{beat:[rr(.5,1.4),.35,rr(0,6)]})}
    yield;

    /* ---- the mountain the line goes into: rock above the portal, snow on its back, a low ridge running off to the right.
       It lies over the plain mound of the passage and hides it. ---- */
    const R0=RAIL(PORTAL), wallTop=x=>{const a=Math.abs(x);return a<6.9?6.7:6.7-(Math.min(a,9.5)-6.9)/2.6*2.3}, recess=x=>x>21?13*smooth((x-21)/9):0;
    const env=(x,z)=>{const ax=Math.abs(x),sx=x<0?smooth(1.16-ax/22):Math.max(smooth(1.16-ax/22),.8*(1-smooth((x-70)/40)));return 13.2*sx*smooth((z-recess(x)+3.9)/6.5)*smooth((62-z)/30)};
    const rock=Surf(NEAR);
    { const XS=[-27,-25.5,-24,-22.5,-21,-19.5,-18,-16.5,-15,-13.5,-12,-10.8,-9.9,-9.3,-8.2,-6.9,-5.2,-3.5,-1.7,0,1.7,3.5,5.2,6.9,8.2,9.3,9.9,10.8,12,13.5,15,16.5,18,19.5,21,22.5,24,26,28,30.5,33,36,39,42.5,46,50,54.5,59,64,70,76,83,90,98,106,114];
      const OFF=[0,.5,1.1,1.9,2.9,4.2,6,8.5,11.5,15,19,24,30,37,45,54,64,75];
      rock.add(XS.length-1,OFF.length-1,(a,b,o,i,j)=>{const x=XS[i],wall=Math.abs(x)<9.6,s=(wall?PORTAL+.55:PORTAL+.25+recess(x))+OFF[j],z=s-PORTAL-.6;let y;
        if(j===0)y=wall?R0+wallTop(x)+.04:ground(s,x)-.4;
        else{const e=env(x,z);y=Math.max(R0+e+.5-1.6*(1-smooth(e/1.5))+2.6*f2(x*.06,s*.06,3,3)*smooth(e/6),ground(s,x)-.5)}
        put(o,k.at(s,x,y));const t=n2(s*.3,x*.3,6);o.r=mix(.10,.17,t);o.g=mix(.095,.155,t);o.b=mix(.11,.16,t);o.v=.55}); }

    /* ---- the terraces: eight walls of laid stone, each with its level of snow, round the shoulder of the mountain ---- */
    { const NA=132,A0=.55,WALL=[.30,.275,.25];
      WALLS.forEach((W,i)=>{const y0=i?i*STEP:-1.6,y1=(i+1)*STEP,Wn=WALLS[i+1]||0;
        rock.add(NA,1,(a,b,o)=>{put(o,hp(b?W-.11:W+(i?0:.12),A0+a*TAU,b?y1:y0));tint(o,WALL);o.m=-1});
        const R=i<7?[W-.2,W-.5,Wn+.5,Wn]:[W-.2,1.5,.7,0],AO=i<7?[1,1,1,.5]:[1,1,1,1],DY=i<7?[.16,0,0,0]:[.16,.38,.52,.56];
        rock.add(NA,3,(a,b,o,ii,j)=>{put(o,hp(R[j],A0+a*TAU,y1+DY[j]));tint(o,[.6,.62,.66]);o.v=.96;o.ao=AO[j]});
        rock.add(NA,2,(a,b,o,ii,j)=>{put(o,hp([W-.2,W+.045,W+.05][j],A0+a*TAU,y1+[.16,.15,-.05][j]));tint(o,[.6,.62,.66]);o.v=.96})}); }                         // the lip of snow on each wall
    rock.done();yield;

    /* ---- the path: slabs across the ledge, a flight of steps up each wall, a walk along each terrace, and its lamps ---- */
    const post=new Bench, STONE=[L('#6d6a6c',.8),L('#8a8684',.8),L('#575560',.8)], WOOD=L('#6b5d50',.85), GLASS=BRAND.glass.map(v=>v/8), PALE=[.5,.52,.57], lamps=[];
    const sector=(a0,a1,r0,r1,y0,y1,col,o)=>{const A=hp(r0,a0,y1),B=hp(r1,a0,y1),D=hp(r1,a1,y1),E=hp(r0,a1,y1),A0=hp(r0,a0,y0),B0=hp(r1,a0,y0),D0=hp(r1,a1,y0),E0=hp(r0,a1,y0);
      post.own();post.quad(A,B,D,E,o.top||col,o);post.quad(B0,D0,D,B,col,{...o,k:(o.k||1)*.8});post.quad(A0,B0,B,A,col,{...o,k:(o.k||1)*.7});post.quad(D0,E0,E,D,col,{...o,k:(o.k||1)*.7})};
    const lampAt=(s,u,y)=>{const i=lamps.length,id={v:(i+1)/255};post.vary=0;post.at(s,u,y,rr(-.3,.3));
      post.tube([0,-.3,0],[0,1.08,0],.04,.032,8,WOOD);post.tube([0,.62,0],[0,.72,0],.043,.043,8,BRAND.mark);
      post.box(0,1.095,0,.21,.03,.21,C.iron);post.box(0,1.24,0,.155,.26,.155,GLASS,{e:8,...id});
      for(const[x,z]of[[-1,-1],[1,-1],[1,1],[-1,1]])post.box(x*.082,1.24,z*.082,.018,.26,.018,C.iron);
      post.tube([0,1.37,0],[0,1.50,0],.155,.025,4,C.iron);post.tube([0,1.50,0],[0,1.56,0],.014,.014,4,C.iron);
      lamps.push({g:k.glow(post.pt(0,1.24,0),1.6,BRAND.lamp,0,{live:true}),l:i<6?k.lamp(post.pt(0,1.3,0),0,0,BRAND.lamp):null})};
    const FL=[[172,185.1],[206,191.2],[175,192.1],[213,193],[173,197.3],[223,192.2],[175,217.1],[237,170.3]].map(q=>q.map(d=>d*RAD));
    { // across the ledge, from the signpost to the foot of the first flight
      const foot=hsu(15,FL[0][0]+.02),way=t=>[mix(START[0]+1.2,foot[0],t),mix(START[1]+1.7,foot[1],Math.pow(t,1.6))];post.vary=.06;
      for(let i=0;i<30;i++){const a=way(i/30),b=way((i+.86)/30),d=Math.hypot(b[0]-a[0],b[1]-a[1]),ts=(b[0]-a[0])/d*.42,tu=(b[1]-a[1])/d*.42,P=(q,e)=>k.at(q[0]-tu*e,q[1]+ts*e,k.ground(q[0]-tu*e,q[1]+ts*e)+.045);
        post.own();post.quad(P(a,1),P(a,-1),P(b,-1),P(b,1),STONE[i%3],{k:rr(.8,1.05)})}
      [.07,.29,.51,.73,.93].forEach((t,i)=>{const a=way(t),b=way(t+.02),d=Math.hypot(b[0]-a[0],b[1]-a[1]),e=(i%2?-1:1)*.85,s=a[0]-(b[1]-a[1])/d*e,u=a[1]+(b[0]-a[0])/d*e;lampAt(s,u,k.ground(s,u));k.smudge(s,u,.3,.3,.3)}); }
    FL.forEach(([f,t],j)=>{const W=WALLS[j],yb=j*STEP;post.vary=.05;
      for(let q=0;q<9;q++)sector(mix(f,t,q/9),mix(f,t,(q+1)/9),W+.02,W+.78,yb-.06,yb+(q+1)*STEP/9,STONE[1],{k:.86+.14*(q%2),top:PALE});
      if(j<7){const g=FL[j+1][0],a0=Math.min(t,g)-.04,a1=Math.max(t,g)+.04,Wn=WALLS[j+1],n=Math.max(2,Math.round((a1-a0)*(Wn+1.1)/.72));          // the walk along the terrace above
        for(let q=0;q<n;q++)sector(mix(a0,a1,q/n),mix(a0,a1,(q+.9)/n),Wn+.86,Wn+1.4,yb+STEP-.03,yb+STEP+.04,STONE[q%3],{k:rr(.8,1.05)})}});
    { const L0=(r,deg,lev)=>{const[s,u]=hsu(r,deg*RAD);lampAt(s,u,Y0+lev*STEP)};
      L0(15.1,169.5,0);L0(13.0,187.5,1);L0(13.0,208,1);L0(11.4,189,2);L0(11.4,173,2);L0(9.8,194.5,3);L0(9.8,215,3);L0(8.2,191,4);L0(8.2,171,4);
      L0(6.6,199.5,5);L0(6.6,225,5);L0(5.0,190,6);L0(5.0,173,6);L0(3.4,219.5,7); }
    const N=lamps.length;yield;

    /* the signpost where the path leaves the track: seven arms, no words */
    { const s=START[0],u=START[1],W2=L('#93877a',.85);post.vary=.06;post.on(s,u,0);
      post.tube([0,-.3,0],[0,3.42,0],.075,.062,10,WOOD,{k:.9});post.lathe([[3.42,.062],[3.46,.085],[3.52,.085],[3.60,.03],[3.63,0]],10,WOOD,{k:.8});
      [[3.12,-.5,1.05],[2.88,2.25,.92],[2.64,.95,1.12],[2.40,-2.35,.86],[2.16,1.6,1.0],[1.92,-1.25,1.1],[1.68,3.0,.82]].forEach(([y,a,len],i)=>{post.on(s,u,0,a);
        post.cut([[-.16,y-.085],[len-.24,y-.085],[len-.24,y+.085],[-.16,y+.085]],.066,.034,i%2?WOOD:W2,{k:rr(.9,1.05)});
        post.cut([[len-.24,y-.085],[len-.07,y-.085],[len+.06,y],[len-.07,y+.085],[len-.24,y+.085]],.066,.034,BRAND.mark);
        post.tube([0,y,.06],[0,y,.11],.016,.016,6,C.iron)});
      k.smudge(s,u,.5,.5,.4); }

    /* ---- the flags across the pass, between two masts that stand in cairns; and the pennant on the summit ---- */
    const sheet=k.canvas(1024,512,(x,W,H)=>{x.fillStyle='#777';x.fillRect(0,0,W,H);FLAGS.forEach(([,ratio,draw],i)=>{const cx=(i%4+.5)*CELL[0],cy=((i>>2)+.5)*CELL[1],h=CELL[2],w=h*ratio;
      x.save();x.translate(cx,cy);x.scale(1.07,1.07);draw(x,-w/2,-h/2,w,h);x.restore();draw(x,cx-w/2,cy-h/2,w,h)})});
    const cloth=new Bench; cloth.vary=0;
    const cairn=(s,u,y,R,n)=>{post.vary=.06;post.at(s,u,y,rr(0,6));for(let i=0;i<n;i++){const t=i/n,r=R*(1-.72*t)*rr(.8,1.1),a=rr(0,TAU),d=R*.42*(1-t)*rnd();
      ball(post,[Math.cos(a)*d,R*1.25*t+r*.3,Math.sin(a)*d],[r*rr(.5,.7),r*rr(.3,.42),r*rr(.5,.7)],STONE[i%3],{k:rr(.8,1.15),ao:.55+.45*t},7,4)}};
    const mast=(s,u,h)=>{const y=k.ground(s,u);cairn(s,u,y,.9,11);k.smudge(s,u,1.2,1.2,.45,0,y);post.vary=0;post.at(s,u,y);post.tube([0,-.2,0],[0,h,0],.08,.052,10,WOOD,{k:.9});post.lathe([[h,.052],[h+.04,.072],[h+.10,.03],[h+.12,0]],8,WOOD);return post.pt(0,h-.1,0)};
    const A=mast(96,-6.2,4.7),B=mast(96.4,6.4,4.7),SAG=.85,span=A.distanceTo(B),line=t=>v3().lerpVectors(A,B,t).add(v3(0,-SAG*4*t*(1-t),0));
    k.wire(A,B,SAG,28,{r:.012});
    { const hgt=.68,gap=(span*.86-FLAGS.reduce((a,f)=>a+hgt*f[1],0))/(FLAGS.length-1);let t=.07;
      FLAGS.forEach(([,ratio],i)=>{const w=hgt*ratio,t1=t+w/span,cx=(i%4+.5)*CELL[0],cy=((i>>2)+.5)*CELL[1],pw=CELL[2]*ratio,ph=CELL[2];
        cloth.own();cloth.sheet((a,b)=>{const p=line(mix(t,t1,a));return[p.x,p.y-.012-b*hgt,p.z]},7,5,[1,1,1],
          {uv:[(cx-pw/2+.5)/1024,1-(cy-ph/2+.5)/512,(cx+pw/2-.5)/1024,1-(cy+ph/2-.5)/512],sway:(a,b)=>.6*Math.pow(b,1.4),v:(a,b)=>i/8,e:.05});
        t=t1+gap/span}) }
    // the summit: a cairn, a pole, the pennant and its beacon
    const TOP=8*STEP+.3;
    cairn(HILL[0],HILL[1],Y0+TOP-.15,.75,9);post.vary=0;post.at(HILL[0],HILL[1],Y0+TOP);post.tube([0,-.2,0],[0,3.6,0],.05,.036,8,WOOD);post.lathe([[3.6,.036],[3.64,.055],[3.7,.02],[3.72,0]],8,WOOD);
    post.box(.16,2.50,0,.32,.028,.028,C.iron);post.box(.31,2.33,0,.17,.27,.17,GLASS,{e:8,v:(N+1)/255});post.tube([.31,2.465,0],[.31,2.58,0],.17,.025,4,C.iron);post.box(.31,2.19,0,.21,.028,.21,C.iron);
    const beacon=k.lamp(post.pt(.31,2.33,0),1.6,0,BRAND.lamp),beaconG=k.glow(post.pt(.31,2.33,0),3.2,BRAND.lamp,1,{live:true});
    { const PT=post.pt(0,3.5,0),wl=Math.hypot(.92,.25),W=v3(.92/wl,0,-.25/wl);
      cloth.own();cloth.sheet((a,b)=>{const p=PT.clone().addScaledVector(W,.03+a*2.5);p.y-=mix(0,.92,b)*(1-a*.86)+.4*a*a+.02;return[p.x,p.y,p.z]},12,4,(x,y,z)=>BRAND.pennant,
        {sway:(a,b)=>Math.pow(a,1.2)*.9,v:(a,b)=>.9,e:.5});
      cloth.sheet((a,b)=>{const p=PT.clone().addScaledVector(W,.03+a*.2);p.y-=mix(0,.92,b)*(1-a*.2*.86/2.5)+.02;p.addScaledVector(v3(-W.z,0,W.x),.006);return[p.x,p.y,p.z]},1,4,(x,y,z)=>BRAND.pennantEdge,{v:(a,b)=>.9,e:.5}); }
    const clothM=k.material({tex:sheet,thin:.5,uniforms:{uBeacon:1},
      look:`if(uv.x>=0.){vec2 q=uv;if(gl_FrontFacing)q.x=(floor(uv.x*4.)+.5)*.5-uv.x;col=pow(texture2D(uTex,q).rgb,vec3(2.2));}else glow*=uBeacon;`,
      wind:`vec3 g=gust(w.xyz,v*3.);w.xyz+=g*sway*.40;w.y+=.10*sway*abs(g.x+g.z);w.xyz+=n*sin(uT*5.2+w.x*3.1+w.y*4.+v*20.)*.035*sway;`});
    k.put(cloth,clothM);
    const lampM=k.material({uniforms:{uLit:0},look:`if(v>0.)glow*=clamp(uLit-(v*255.-1.),0.,1.);`});
    k.put(post,lampM);yield;

    k.sign('Andes',{s:104,u:3.6,lamp:1.1});yield;

    /* ---- llamas at the edge of the ledge: two grown ones and a young one, each under a woven blanket ---- */
    const beast=new Bench;beast.vary=.04;
    const RUG=[L('#b5332e'),L('#d8a13a'),L('#2f7f86'),L('#e9dcc0'),L('#b5332e'),L('#3a2a33'),L('#d8a13a'),L('#b5332e'),L('#2f7f86'),L('#e9dcc0'),L('#b5332e')];
    const llama=(s,u,turn,q,wool,dark)=>{const b=beast;b.at(s,u,k.ground(s,u)-.02,turn);
      const S3=c=>c.map(v=>v*q),Bl=(c,r,col,o={},nu=10,nv=6)=>ball(b,S3(c),S3(r),col,o,nu,nv),Tb=(a,c,r0,r1,col,o={},sg=8)=>b.tube(S3(a),S3(c),r0*q,r1*q,sg,col,o);
      for(const z of[-.13,.13]){Tb([.40,0,z],[.42,.88,z*.9],.052,.105,wool,{k:.8});Tb([-.48,0,z],[-.40,.90,z*.9],.052,.11,wool,{k:.8});Bl([-.42,.86,z*1.05],[.17,.26,.13],wool,{},8,5);Bl([.40,.88,z],[.13,.2,.11],wool,{},8,5);Tb([.40,0,z],[.40,.07,z],.052,.05,dark,{},6);Tb([-.48,0,z],[-.48,.07,z],.052,.05,dark,{},6)}
      Bl([0,1.0,0],[.60,.34,.29],wool,{},12,7);Bl([.40,1.05,0],[.30,.36,.26],wool);Bl([-.44,1.02,0],[.30,.33,.27],wool);
      Tb([.50,1.10,0],[.74,1.80,0],.165,.10,wool,{},10);Bl([.72,1.80,0],[.11,.11,.10],wool,{},8,5);
      Bl([.87,1.85,0],[.17,.092,.082],wool);Bl([1.01,1.82,0],[.055,.05,.055],dark,{},6,4);
      for(const z of[-.055,.055]){Tb([.76,1.90,z],[.72,2.12,z*1.8],.036,.012,wool,{},6);Bl([.72,2.14,z*1.8],[.032,.032,.032],L('#c8372d'),{},5,3);Bl([.91,1.885,z*1.42],[.02,.022,.012],dark,{},5,3)}
      Bl([-.75,1.10,0],[.09,.14,.08],wool,{},6,4);
      b.sheet((a,c)=>{const g=(c-.5)*2.5;return[(a-.5)*.66*q,(1.0+Math.cos(g)*.365)*q,Math.sin(g)*.318*q]},11,6,(x,y,z)=>RUG[clamp(Math.floor((x/q/.66+.5)*10.99),0,10)],{});
      k.smudge(s,u,.8*q,.45*q,.5,turn)};
    llama(86.6,-6.0,1.0,1,L('#d9cdb8',.9),L('#4a3f3a'));llama(90.9,-6.5,.12,1.04,L('#7e5c42',.9),L('#2e2522'));llama(88.9,-4.5,-.5,.62,L('#cdb89a',.9),L('#4a3f3a'));
    k.put(beast);yield;

    /* ---- the condor: broad black wings with seven fingers at each tip, a white ruff, white on the upper wing. It only soars. ---- */
    const bird=new Bench;bird.vary=0;bird.own();
    { const BK=L('#141318'),WH=L('#dcdad2');
      ball(bird,[0,0,0],[.17,.15,.5],BK,{},8,5);ball(bird,[0,.03,-.47],[.115,.105,.07],WH,{},7,4);ball(bird,[0,.03,-.6],[.06,.058,.1],L('#7d5f5c'),{},6,4);
      bird.quad(v3(-.13,0,.4),v3(.13,0,.4),v3(.3,0,.88),v3(-.3,0,.88),BK);
      for(const sx of[-1,1]){const W=(x,z,y=0)=>v3(sx*x,.03+.05*x*x+y,z);
        bird.quad(W(.12,-.3),W(1.15,-.34),W(1.15,.26),W(.12,.32),BK);bird.quad(W(.3,-.02,.02),W(1.08,-.04,.02),W(1.08,.2,.02),W(.3,.24,.02),WH);
        for(let i=0;i<7;i++){const a=(-18+i*11.5)*RAD,len=.8-.045*i,bz=-.30+i*.088,dx=Math.cos(a),dz=Math.sin(a),tx=1.13+dx*len,tz=bz+dz*len,up=.11*(1-i/9);
          bird.quad(W(1.13,bz-.042),W(1.13,bz+.046),W(tx-dz*.024,tz+dx*.024,up),W(tx+dz*.024,tz-dx*.024,up),BK)}} }
    const condor=k.put(bird), eye=k.at(75,0,RAIL(75)+1.78), orbit=k.at(119,11,0);
    yield;

    /* ---- stones and dry grass that stand out of the snow ---- */
    { const tuft=new Bench;tuft.vary=.15;tuft.own();for(let i=0;i<7;i++){const a=i/7*TAU+rr(-.3,.3),h=rr(.28,.5),l=rr(.1,.2),x=Math.cos(a),z=Math.sin(a);
        tuft.sheet((p,q)=>[x*(.03+l*q*q)+z*(p-.5)*.035*(1-q),h*q,z*(.03+l*q*q)-x*(p-.5)*.035*(1-q)],1,2,L('#d9bf7a'),{sway:(p,q)=>q*.6,e:.06})}
      const spots=[];for(let i=0;i<420&&spots.length<150;i++){const s=rr(80,140),u=rnd()<.4?-rr(3,7.2):rr(3,26);if(u<0&&-u>edgeL(s)-.8)continue;spots.push({s,u,k:rr(.6,1.15),turn:rr(0,6),col:[rr(.75,1.1),rr(.75,1.05),rr(.6,.9)]})}
      k.scatter(tuft,spots,undefined,{shadow:false});
      const stone=new Bench;stone.vary=.1;stone.own();ball(stone,[0,.22,0],[.6,.36,.46],STONE[0],{},8,5);
      const rocks=[];for(let i=0;i<22;i++){const s=rr(80,139),u=rnd()<.3?-rr(3.4,7):rr(5,30);if(u<0&&-u>edgeL(s)-1)continue;rocks.push({s,u,y:-.05,k:rr(.25,.7)*(u>12?1.6:1),turn:rr(0,6),lean:rr(-.2,.2),col:[rr(.7,1.1),rr(.7,1.1),rr(.75,1.15)]})}
      k.scatter(stone,rocks); }
    yield;

    let lit=0;
    return {update(dt,clock,ride){
      const want=ride.s>94.5?N+1:0;lit=ride.still?want:want>lit?Math.min(want,lit+dt*3.4):Math.max(0,lit-dt*14);
      lampM.own.uLit.value=lit;
      lamps.forEach((q,i)=>{const on=clamp(lit-i);q.g.c[0]=BRAND.lamp[0]*.95*on;q.g.c[1]=BRAND.lamp[1]*.95*on;q.g.c[2]=BRAND.lamp[2]*.95*on;if(q.l)q.l.c.set(...BRAND.lamp).multiplyScalar(1.15*on)});
      const be=.55+.45*clamp(lit-N);clothM.own.uBeacon.value=be;beacon.c.set(...BRAND.lamp).multiplyScalar(1.7*be);beaconG.c[0]=BRAND.lamp[0]*be;beaconG.c[1]=BRAND.lamp[1]*be;beaconG.c[2]=BRAND.lamp[2]*be;
      const ph=clock*.22+1.3;condor.position.set(orbit.x+Math.cos(ph)*6,eye.y+11.5+Math.sin(ph*2.3)*.4,orbit.z+Math.sin(ph)*6);condor.rotation.set(0,Math.PI-ph,-.42);condor.updateMatrix();condor.updateMatrixWorld(true);
    }};
  }
});
