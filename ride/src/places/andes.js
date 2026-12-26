/* The Andes, at first light. Trayecto.
   A high pass under new snow. The moon is going down over a valley filled with cloud while the first sun, from behind the wagon, reaches the
   highest peaks. Left of the rails the ground falls away to the sea of cloud, and villages glow through it. Ahead the line goes into a
   mountain, and before it a spur of that mountain carries stone terraces that follow the hillside and die into the bare slope. Eight flags
   of Latin America hang in two rows over the rails, llamas stand at the edge, a condor circles before the moon.
   The project: where a signpost with many arms stands by the track, a footpath leaves it, crosses the ledge and climbs the terraces flight
   by flight to the rock at the top, where one emerald pennant flies. When the wagon arrives, the lamps of the path light one after another
   and the pennant last: that is the journey. */

/* ---- the project's own colours, from its checked kit: a night page (#060d1a) with one emerald (#4edea3) and white. The lamps of the way stay warm;
   the emerald is what shows the way and what waits at its end ---- */
const BRAND={
  lamp:[1,.60,.24],            // the light of the lamps along the path and of their glows
  glass:[2.5,1.38,.46],        // the lit glass of those lamps
  goal:L('#4edea3'),           // the light at the summit
  pennant:L('#4edea3'),        // the cloth of the pennant on the summit
  pennantEdge:L('#ffffff'),    // the narrow band along its hoist
  mark:L('#4edea3')            // the painted tips of the signpost's arms, and the band on each lamp post
};

/* the hill of terraces: where its summit stands, how high each wall is, how far out it runs, and between which bearings it is built (degrees; 180 looks at
   the coming wagon, 90 at the rails). Outside those bearings the hill is as the mountain left it. */
const HILL=[131,-16.5], STEPS=[1.0,1.55,.95,1.6,1.1,1.45,.95], WALLS=[17.5,15.4,12.9,11.1,8.6,6.7,4.3], FACE=[[100,193],[112,211],[104,197],[118,217],[108,193],[121,210],[126,200]], PEAK=[1.9,62*Math.PI/180,2.1];
const RISE=.022, CLOUD=-23, RAIL=s=>(s-100)*RISE, PORTAL=141.56, START=[109.3,-6.95];
const n2=(x,z,sd=0)=>(wave(x*.83+z*.56,sd)+wave(z*.91-x*.42,sd+5)+wave(-x*.37-z*.93+7.1,sd+11))/3;          // soft chance in two directions, 0..1
const f2=(x,z,sd=0,o=3)=>{let v=0,a=.5,q=1;for(let i=0;i<o;i++){v+=a*n2(x*q,z*q,sd+i*17);a*=.5;q*=2.07}return v/(1-Math.pow(.5,o))};

/* ---- the ground: a ledge for the rails, the drop to the valley on the left, a slow climb on the right ---- */
const coneBase=s=>{const d=(s-HILL[0])/21;return Math.abs(d)<1?10+21*Math.sqrt(1-d*d):0};
const edgeL=s=>Math.max(7.6+1.4*ridge(s*.045,7,2)+3*smooth((s-101)/7)+8*smooth((s-118)/14),coneBase(s),25*smooth((s-152)/8));   // how far left the ledge runs before it falls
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
const FLAGS=[                                                                                                   // checked one by one against their published construction, 2026-12-25
  ['Venezuela',3/2,(x,X,Y,W,H)=>{bands(x,X,Y,W,H,[['#FFCC00',1],['#00247D',1],['#CF142B',1]]);for(let i=0;i<8;i++){const a=(-70+i*20)*Math.PI/180;star(x,X+W/2+Math.sin(a)*H*.3,Y+H*.702-Math.cos(a)*H*.3,H*.0433,a,'#FFFFFF')}}],
  ['Colombia',3/2,(x,X,Y,W,H)=>bands(x,X,Y,W,H,[['#FFCD00',2],['#003087',1],['#C8102E',1]])],
  ['Bolivia',22/15,(x,X,Y,W,H)=>bands(x,X,Y,W,H,[['#DA291C',1],['#F4E400',1],['#007A33',1]])],
  ['Costa Rica',5/3,(x,X,Y,W,H)=>bands(x,X,Y,W,H,[['#001489',1],['#FFFFFF',1],['#DA291C',2],['#FFFFFF',1],['#001489',1]])],
  ['Peru',3/2,(x,X,Y,W,H)=>bands(x,X,Y,W,H,[['#D91023',1],['#FFFFFF',1],['#D91023',1]],true)],
  ['Chile',3/2,(x,X,Y,W,H)=>{bands(x,X,Y,W,H,[['#FFFFFF',1],['#D52B1E',1]]);x.fillStyle='#0039A6';x.fillRect(X,Y,H/2,H/2);star(x,X+H/4,Y+H/4,H/8,0,'#FFFFFF')}],
  ['Panama',3/2,(x,X,Y,W,H)=>{x.fillStyle='#FFFFFF';x.fillRect(X,Y,W,H);x.fillStyle='#DA121A';x.fillRect(X+W/2,Y,W/2,H/2);x.fillStyle='#072357';x.fillRect(X,Y+H/2,W/2,H/2);star(x,X+W/4,Y+H*.2632,H*.1382,0,'#072357');star(x,X+W*.75,Y+H*.7632,H*.1382,0,'#DA121A')}],
  ['Cuba',2,(x,X,Y,W,H)=>{bands(x,X,Y,W,H,[['#002A8F',1],['#FFFFFF',1],['#002A8F',1],['#FFFFFF',1],['#002A8F',1]]);x.fillStyle='#CB1515';x.beginPath();x.moveTo(X,Y);x.lineTo(X+H*.866025,Y+H/2);x.lineTo(X,Y+H);x.closePath();x.fill();star(x,X+H*.288675,Y+H/2,H/6,0,'#FFFFFF')}]
];
const CELL=[256,170,128];                                                                                       // a cell of the sheet of flags, and the height of a flag in it

place('andes',{
  track:{stop:100,arrive:75,rests:[100],bends:[[3,.016,.5]],rise:RAIL,poles:false},
  grade:[
    {s:60, zen:L('#27488c',.6),mid:L('#a8809a',.40),hor:L('#56628f',.46),glow:[.09,.07,.08],az:-.395,elev:.21,sun:[.36,.36,.40],amb:L('#7790c2',.44),bounce:L('#3c4668',.32),
      stars:.22,haze:.00030,mist:.012,base:CLOUD-2,night:.9,exp:1.3,brine:L('#22303f'),floor:L('#4a5868'),cloud:L('#d59aa0',.42),clouds:.5,sat:1.06,vig:.46},
    {s:150,stars:.16,exp:1.26,mid:L('#b38598',.42)}
  ],
  sky:{moon:true,disc:.55,horizon:{glow:[1.7,1.0,.45],layers:[
    {h:a=>.018+.052*ridge(a*3+1,5,4),col:L('#56628c',.5),haze:.74,relief:.5,snow:.046}]}},
  land:{height:ground,col:groundCol,rough:(s,u,y,up)=>up>.7?.4:.9,relief:.9,grain:.6,sparkle:.3,wide:460,far:760},
  shadow:{k:.72},
  wind:[.92,-.25,.85],
  look:{aim:HILL,side:[-.44,0],reach:[.75,.75],horizon:[-.30,.22],dim:[.42,.5],views:{
    place:{aim:[150,-16],aimNarrow:[150,-15],side:[0,0],horizon:[-.30,-.07],dim:[.5,.5]},
    project:{aim:HILL,aimNarrow:[131,-17.3],side:[-.44,0],horizon:[-.30,.16]}}},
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

    /* ---- the hill of terraces: walls that follow the hillside like the lines of a map. R is where wall i runs at a bearing, `made` how much of the hill
       is built there (1 a wall and a level behind it, 0 the bare slope) ---- */
    const Y0=RAIL(HILL[0])-.62, NW=WALLS.length, LEV=STEPS.reduce((a,h)=>[...a,a[a.length-1]+h],[0]);
    const shape=a=>.8075-.075*Math.cos(a)-.03*Math.sin(a)+.1175*Math.cos(2*a)+.022*Math.sin(5*a+1)+.014*Math.sin(9*a+2.3);
    const R=(i,a)=>WALLS[i]*shape(a)+PEAK[0]*Math.pow(i/6,1.2)*Math.cos(a-PEAK[1])+.20*Math.sin(3*a+i*1.7)+.13*Math.sin(7*a+i*2.9);
    const hsu=(r,a)=>[HILL[0]+Math.cos(a)*r,HILL[1]+Math.sin(a)*r], hp=(r,a,y)=>{const[s,u]=hsu(r,a);return k.at(s,u,Y0+y)};
    const hc=k.at(HILL[0],HILL[1],Y0), made=(i,a)=>smooth((a/RAD-FACE[i][0])/13)*smooth((FACE[i][1]-a/RAD)/13);
    const crag=(r,a)=>2.5*(f2(Math.cos(a)*r*.17+9,Math.sin(a)*r*.17,12,3)-.5), nat=(i,a)=>LEV[i]+STEPS[i]*.5+crag(R(i,a),a);
    const bank=(i,a)=>.10+.46*n2(Math.cos(a)*R(i,a)*.55,Math.sin(a)*R(i,a)*.55,i*3), foot=(i,a)=>mix(nat(i,a),LEV[i]+bank(i,a),made(i,a)), top=(i,a)=>mix(nat(i,a),LEV[i+1],made(i,a));

    /* rock, snow and laid stone, decided at every point of the picture; and the first sun on whatever stands high enough */
    const NL=13, HUNG=()=>({uKnoll:[hc.x,hc.z],...Object.fromEntries(Array.from({length:NL},(_,i)=>['uH'+i,[0,0,0,0]]))});                    // the lamps on the hill (the engine lights a place with its five nearest)
    const FIT=`vec2 ip=floor(sq),sv=vec2(0.);float d1=9.,d2=9.,tone=0.;
          for(int j=-1;j<2;j++)for(int i=-1;i<2;i++){vec2 g=ip+vec2(float(i),float(j)),h=fract(sin(vec2(dot(g,vec2(127.1,311.7)),dot(g,vec2(269.5,183.3))))*43758.5453);
            vec2 e=g+vec2(.5+.5*mod(g.y,2.),.5)+(h-.5)*vec2(.66,.36)-sq;float d=length(e*vec2(1.,.86));if(d<d1){d2=d1;d1=d;sv=-e;tone=fract(h.x*7.+h.y*13.);}else if(d<d2)d2=d;}
          float far=clamp(fwidth(sq.y)*1.5,0.,1.),joint=smoothstep(.03,.17,d2-d1);
          col*=(.70+.55*tone)*mix(mix(.26,1.,joint),.86,far)*(.86+.28*nf.b);col=mix(col,col*vec3(1.12,1.,.82),fract(tone*5.));
          n=normalize(n+(vec3(n.z,0.,-n.x)*sv.x+vec3(0.,sv.y,0.))*.55*(1.-far));`;
    const POOLS=`if(uH0.w>0.&&distance(w.xz,uKnoll)<21.){vec3 hl;float h2,q=0.;`+Array.from({length:NL},(_,i)=>`hl=uH${i}.xyz-w.xyz;h2=dot(hl,hl);if(h2<50.)q+=uH${i}.w*max(0.,dot(n,hl)*inversesqrt(h2)*.75+.25)*(1.-h2*.02)/(1.+h2*1.1);`).join('')+`c+=col*vec3(1.,.54,.20)*q;}`;
    const terrain=(ts,alp,lit)=>k.material({uniforms:{...(lit?HUNG():{}),uTs:ts,uAlp:alp,uAlpC:[.80,.27,.12],uDawn:DAWN,uHill:[hc.x,hc.z,hc.y]},
      look:`float gr=metal;metal=0.;vec4 nz=texture2D(uN,w.xz*uTs.x),nf=texture2D(uN,w.xz*uTs.x*5.3+.37);
        if(gr<-.5){                                                      // Inca masonry: stones of many sides, each fitted to its neighbours, a little round in the face
          vec2 hq=w.xz-uHill.xy,sq=vec2(atan(hq.x,hq.y)*v*40./.43,(w.y-uHill.z)/.265+v*97.);${FIT}
        }else{
          n=normalize(n+(vec3(nf.r-.5,0.,nf.g-.5)+vec3(nz.r-.5,0.,nz.g-.5)*.8)*uTs.w);float steep=1.-n.y;
          float bed=texture2D(uN,vec2(w.y*uTs.y+nz.b*.6,(w.x+w.z)*uTs.x*.3+.37)).b;
          vec3 rock=col*(.5+1.0*bed)*(.8+.4*nf.b);
          float sn=smoothstep(-.06,.06,v-.5-(steep-.45)*uTs.z+(nz.b-.5)*.45+(nf.b-.5)*.15);
          col=mix(rock,vec3(.80,.86,.95),sn);}`,
      after:`c+=col*uAlpC*smoothstep(uAlp.x,uAlp.y,w.y+(nz.b-.5)*uAlp.z)*pow(max(dot(n,uDawn)*.9+.1,0.),1.2);`+
        (lit?POOLS:'')});
    const FAR=terrain([.0042,.02,1.6,.5],[150,300,70]), NEAR=terrain([.085,.5,1.7,.42],[1e4,1e5,0],true);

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
      {nu:114,nv:22,ribs:29,rib:.21,foot:-70,width:120,spread:1.05,snow:[90,210],tint:SLATE,seed:3});yield;
    // a darker, nearer ridge that stands in the cloud like a row of islands
    range([[-84,600,36],[-70,640,70,18],[-58,700,48],[-49,760,86,24],[-41,820,52],[-34,880,74,18],[-27,930,44],[-20,980,56]],
      {nu:84,nv:12,ribs:19,rib:.20,foot:-60,width:90,spread:1.2,snow:[50,115],tint:[L('#2c2e40',.8),L('#45434f',.8)],seed:11});yield;
    // the master on the right, close and high
    range([[4,1250,140],[10,1080,190],[15,980,245,60],[21,930,215],[28,880,270,50],[38,820,240],[52,740,200],[68,650,150]],
      {nu:72,nv:22,ribs:15,rib:.22,foot:-10,width:130,spread:.95,snow:[70,170],tint:SLATE,seed:23});
    peaks.done();yield;

    /* ---- the sea of cloud in the valley, and the villages that glow through it ---- */
    const billow=(S,U,r)=>CLOUD+Math.min(16,4.5+r*.012)*1.9*(f2(S/64,U/64,31,3)-.5)+6*(n2(S/420,U/420,5)-.5)-3.5*(1-smooth((r-26)/30));
    const towns=[[506,-210,44,.8],[726,-391,66,.8],[431,-259,40,.75],[620,-468,58,.8],[362,-162,26,.6],[900,-520,60,.7]].map(([S,U,r,p])=>({S,U,r,p}));
    const cloudM=k.material({uniforms:Object.fromEntries(towns.map((q,i)=>['uV'+i,[q.U,-q.S,q.r,q.p]])),
      look:`vec4 cz=texture2D(uN,w.xz*.0035+vec2(uT*.0004,0.)),cf=texture2D(uN,w.xz*.017-vec2(0.,uT*.0007));col*=.86+.3*cz.b;
        n=normalize(n+vec3(cf.r-.5,0.,cf.g-.5)*.9+vec3(cz.r-.5,0.,cz.g-.5)*.6);`,
      after:`c=mix(c,fogCol(rd)*1.05,.26);float vl=0.;vec2 dv;`+towns.map((q,i)=>`dv=w.xz-uV${i}.xy;vl+=uV${i}.w*exp(-dot(dv,dv)/(uV${i}.z*uV${i}.z));`).join('')+
        `c+=vec3(1.,.44,.13)*vl*vl*(1.6+4.2*cf.b)*(.3+.7*uNight);`});
    Surf(cloudM,{shadow:false}).add(56,26,(i,j,o)=>{const a=(-172+168*i)*RAD,r=22+2380*Math.pow(j,2.3),S=110+Math.cos(a)*r,U=Math.sin(a)*r,y=billow(S,U,r);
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
        put(o,k.at(s,x,y));const t=n2(s*.3,x*.3,6);o.r=mix(.20,.31,t);o.g=mix(.19,.285,t);o.b=mix(.205,.28,t);o.v=.55}); }

    /* ---- the terraces: seven retaining walls of fitted stone, each level drifted with snow, dying into the bare slope at both ends ---- */
    { const NA=112,A=t=>(t<.76?mix(84,236,t/.76):mix(236,444,(t-.76)/.24))*RAD,WALL=[.50,.465,.42],BARE=[.24,.225,.225],WHITE=[.62,.64,.68];
      const skin=(o,m)=>{for(const[q,i]of[['r',0],['g',1],['b',2]])o[q]=mix(BARE[i],WHITE[i],m);o.v=mix(.52,.97,m)};
      rock.add(NA,2,(t,b,o,ii,j)=>{const a=A(t),r=R(0,a)+[0,.8,1.6][j],[s,u]=hsu(r,a),g=k.ground(s,u)-Y0;put(o,hp(r,a,j?g+(j<2?.04:-.7):foot(0,a)));skin(o,.7)});
      for(let i=0;i<NW;i++){const vr=WALLS[i]*.86/40,Y=LEV[i+1];
        rock.add(NA,1,(t,b,o)=>{const a=A(t),m=made(i,a);put(o,hp(R(i,a)-(b?.10*m:0),a,b?top(i,a):foot(i,a)));tint(o,m>.2?WALL:BARE);o.m=-m;o.v=vr;o.ao=b?1:.62});
        rock.add(NA,2,(t,b,o,ii,j)=>{const a=A(t),m=made(i,a);put(o,hp(R(i,a)+[-.28,.05,.055][j]*m,a,top(i,a)+[.11,.13,-.03-.13*n2(a*9,i*3.1,4)][j]*m));skin(o,m)});      // the lip of snow on the wall
        if(i<NW-1)rock.add(NA,3,(t,b,o,ii,j)=>{const a=A(t),m=made(i,a),r0=R(i,a),r1=R(i+1,a),y0=top(i,a),y1=foot(i+1,a),r=j===0?r0-.28*m:j===1?mix(r0,r1,.42):j===2?Math.min(r1+.85,mix(r0,r1,.62)):r1,q=(r0-r)/(r0-r1);
          put(o,hp(r,a,j===0?y0+.11*m:j===3?y1:mix(mix(y0,y1,q)+.3*crag(r+3,a),Y+.04,m)));skin(o,m);o.ao=j===3?.72:1});
        else rock.add(NA,4,(t,b,o,ii,j)=>{const a=A(t),m=made(i,a),r=R(i,a)-.28*m,q=[0,.24,.5,.78,1][j],px=Math.cos(PEAK[1])*PEAK[0],pz=Math.sin(PEAK[1])*PEAK[0],x=mix(Math.cos(a)*r,px,q),z=mix(Math.sin(a)*r,pz,q);
          const y=mix(top(i,a)+.11*m,Y,Math.min(1,q*1.6))+PEAK[2]*[0,.10,.52,.94,1][j]+(j&&j<4?1.5*(n2(x*.8,z*.8,21)-.5):0);put(o,k.at(HILL[0]+x,HILL[1]+z,Y0+y));skin(o,j===1&&m>.5?1:.42)}); } }

    /* ---- the edge of the ledge: broken rock from the snow down into the cloud, over the coarse mesh of the land ---- */
    { const E=[];for(let s=70;s<=134;s+=.25)E.push([s,-edgeL(s)]);const D=[0];for(let i=1;i<E.length;i++)D.push(D[i-1]+Math.hypot(E[i][0]-E[i-1][0],E[i][1]-E[i-1][1]));
      const along=t=>{const d=clamp(t)*D[D.length-1];let i=1;while(i<D.length-1&&D[i]<d)i++;const f=(d-D[i-1])/(D[i]-D[i-1]);return[mix(E[i-1][0],E[i][0],f),mix(E[i-1][1],E[i][1],f)]},len=D[D.length-1];
      const OUT=[-1.1,-.25,.5,1.3,2.3,3.5,5,6.8,9,12];
      rock.add(104,OUT.length-1,(t,b,o,i,j)=>{const p=along(t),a=along(t-3.5/len),c=along(t+3.5/len);let ts=c[0]-a[0],tu=c[1]-a[1];const l=Math.hypot(ts,tu);ts/=l;tu/=l;const d=OUT[j],L=t*len;
        const rib=j>1?1.5*(ridge(L*.21,33,3)-.35)+1.1*(n2(L*.55,d*.5,35)-.5):.35*(n2(L*.7,1,36)-.5),e=d+rib*Math.min(1,d/2.5),s=p[0]+tu*e,u=p[1]-ts*e,g=k.ground(p[0],p[1]+1.2);
        put(o,k.at(s,u,g+(j===0?-.12:j===1?.10:.05-cliff(Math.max(0,d))*.94+.8*(n2(L*.4,d*.8,37)-.5)*Math.min(1,d/2))));
        const n=n2(L*.3,d*.4,38);o.r=mix(.19,.33,n);o.g=mix(.185,.305,n);o.b=mix(.205,.30,n);o.v=j<2?.97:.56;o.ao=j<2?1:mix(1,.55,(j-1)/8)}); }
    rock.done();yield;

    /* ---- the path: slabs across the ledge, a flight of steps up each wall, a walk along each terrace, and its lamps ---- */
    const MARK=[BRAND.mark[0]*1.1,BRAND.mark[1],BRAND.mark[2]*.74], post=new Bench, STONE=[L('#6d6a6c',.8),L('#8a8684',.8),L('#575560',.8)], WOOD=L('#6b5d50',.85), GLASS=BRAND.glass.map(v=>v/8), PALE=[.5,.52,.57], lamps=[];
    const sector=(i,a0,a1,d0,d1,y0,y1,col,o)=>{const p=(d,a,y)=>hp(R(i,a)+d,a,y),A=p(d0,a0,y1),B=p(d1,a0,y1),D=p(d1,a1,y1),E=p(d0,a1,y1),A0=p(d0,a0,y0),B0=p(d1,a0,y0),D0=p(d1,a1,y0),E0=p(d0,a1,y0);
      post.own();post.quad(A,B,D,E,o.top||col,o);post.quad(B0,D0,D,B,col,{...o,k:(o.k||1)*.8});post.quad(A0,B0,B,A,col,{...o,k:(o.k||1)*.7});post.quad(D0,E0,E,D,col,{...o,k:(o.k||1)*.7})};
    let hung=0;const lampAt=(s,u,y,onHill)=>{const i=lamps.length,id={v:(i+1)/255},m={mat:'metal'};post.vary=0;post.at(s,u,y,rr(-.3,.3));
      post.tube([0,-.4,0],[0,1.34,0],.055,.042,8,WOOD,{mat:'wood'});post.tube([0,.80,0],[0,.94,0],.060,.060,8,MARK,{e:.35});
      post.box(0,1.36,0,.31,.04,.31,C.iron,m);post.box(0,1.565,0,.22,.37,.22,GLASS,{e:8,...id});
      for(const[x,z]of[[-1,-1],[1,-1],[1,1],[-1,1]])post.box(x*.117,1.565,z*.117,.024,.37,.024,C.iron,m);
      post.tube([0,1.75,0],[0,1.93,0],.225,.035,4,C.iron,m);post.tube([0,1.93,0],[0,2.01,0],.018,.018,4,C.iron,m);
      const p=post.pt(0,1.58,0);lamps.push({g:k.glow(p,onHill?1.9:1.5,BRAND.lamp,0,{live:true}),l:onHill?null:k.lamp(post.pt(0,1.62,0),0,0,BRAND.lamp),h:onHill&&hung++<NL?p:null})};
    const FL=[[128,1],[156,1],[148,-1],[158,1],[152,-1],[156,1],[164,-1]].map(([f,d],i)=>{const a=f*RAD;return[a,a+d*STEPS[i]*1.75/R(i,a),d]});
    { // across the ledge, from the signpost to the foot of the first flight
      const foot=hsu(R(0,FL[0][0])+.42,FL[0][0]-.02),way=t=>[mix(START[0]+.9,foot[0],t),mix(START[1]+1.1,foot[1],t)+.38*Math.sin(t*TAU)];post.vary=.06;
      for(let i=0;i<28;i++){const a=way(i/28),b=way((i+.86)/28),d=Math.hypot(b[0]-a[0],b[1]-a[1]),ts=(b[0]-a[0])/d*.52,tu=(b[1]-a[1])/d*.52,P=(q,e)=>k.at(q[0]-tu*e,q[1]+ts*e,k.ground(q[0]-tu*e,q[1]+ts*e)+.045);
        post.own();post.quad(P(a,1),P(a,-1),P(b,-1),P(b,1),STONE[i%3],{k:rr(.8,1.05),mat:'stone'})}
      [.05,.28,.50,.72,.93].forEach((t,i)=>{const a=way(t),b=way(t+.02),d=Math.hypot(b[0]-a[0],b[1]-a[1]),e=(i%2?-1:1)*.95,s=a[0]-(b[1]-a[1])/d*e,u=a[1]+(b[0]-a[0])/d*e;lampAt(s,u,k.ground(s,u),i%2)}); }
    FL.forEach(([f,t,dir],j)=>{const yb=LEV[j],n=Math.round(STEPS[j]/.18);post.vary=.05;
      for(let q=0;q<n;q++)sector(j,mix(f,t,q/n),mix(f,t,(q+1)/n),.02,.86,yb-.06,yb+(q+1)*STEPS[j]/n,[.42,.395,.36],{k:.86+.14*(q%2),top:PALE,mat:'stone'});
      if(j<NW-1){const g=FL[j+1][0],a0=Math.min(t,g)-.04,a1=Math.max(t,g)+.04,m=Math.max(2,Math.round((a1-a0)*(R(j+1,g)+1.1)/.72));               // the walk along the level above
        for(let q=0;q<m;q++){const A0=mix(a0,a1,q/m),A1=mix(a0,a1,(q+.88)/m),y=LEV[j+1]+.055,p=(d,a)=>hp(R(j+1,a)+d,a,y);post.own();post.quad(p(.9,A0),p(1.46,A0),p(1.46,A1),p(.9,A1),STONE[q%3],{k:rr(.8,1.05),mat:'stone'})}}});
    { const at=(i,a,d,lev)=>{const[s,u]=hsu(R(i,a)+d,a);lampAt(s,u,Y0+LEV[lev]+.04,true)};
      FL.forEach(([f,t,d],i)=>{if(i)at(i,f-d*.07,1.12,i);if(i<5)at(i+1,t+d*.55/R(i,t),1.12,i+1)}); }
    lamps.filter(q=>q.h).forEach((q,i)=>q.n=i);const N=lamps.length;yield;

    /* the signpost where the path leaves the track: seven arms, no words */
    { const s=START[0],u=START[1],W2=L('#93877a',.85);post.mat='wood';post.vary=.06;post.on(s,u,0);
      post.tube([0,-.3,0],[0,3.42,0],.075,.062,10,WOOD,{k:.9});post.lathe([[3.42,.062],[3.46,.085],[3.52,.085],[3.60,.03],[3.63,0]],10,WOOD,{k:.8});
      [[3.12,-.5,1.05],[2.88,2.25,.92],[2.64,.95,1.12],[2.40,-2.35,.86],[2.16,1.6,1.0],[1.92,-1.25,1.1],[1.68,3.0,.82]].forEach(([y,a,len],i)=>{post.on(s,u,0,a);
        post.cut([[-.16,y-.085],[len-.30,y-.085],[len-.30,y+.085],[-.16,y+.085]],.066,.034,i%2?WOOD:W2,{k:rr(.9,1.05)});
        post.cut([[len-.30,y-.085],[len-.07,y-.085],[len+.07,y],[len-.07,y+.085],[len-.30,y+.085]],.070,.036,MARK,{e:.30,mat:'paint'});
        post.tube([0,y,.06],[0,y,.11],.016,.016,6,C.iron)});
      post.mat=null; }

    /* ---- the flags across the pass, between two masts that stand in cairns; and the pennant on the summit ---- */
    const sheet=k.canvas(1024,512,(x,W,H)=>{x.fillStyle='#777';x.fillRect(0,0,W,H);FLAGS.forEach(([,ratio,draw],i)=>{const cx=(i%4+.5)*CELL[0],cy=((i>>2)+.5)*CELL[1],h=CELL[2],w=h*ratio;
      x.save();x.translate(cx,cy);x.scale(1.07,1.07);draw(x,-w/2,-h/2,w,h);x.restore();draw(x,cx-w/2,cy-h/2,w,h)})});
    const cloth=new Bench; cloth.vary=0;
    const cairn=(s,u,y,R,n)=>{post.vary=.06;post.at(s,u,y,rr(0,6));for(let i=0;i<n;i++){const t=i/n,r=R*(1-.72*t)*rr(.8,1.1),a=rr(0,TAU),d=R*.42*(1-t)*rnd();
      ball(post,[Math.cos(a)*d,R*1.25*t+r*.3,Math.sin(a)*d],[r*rr(.5,.7),r*rr(.3,.42),r*rr(.5,.7)],STONE[i%3],{k:rr(.8,1.15),ao:.55+.45*t},7,4)}};
    const mast=(s,u,top)=>{const y=k.ground(s,u),h=top-y;cairn(s,u,y,.8,11);post.vary=0;post.at(s,u,y);post.tube([0,-.2,0],[0,h,0],.08,.052,10,WOOD,{k:.9});post.lathe([[h,.052],[h+.04,.072],[h+.10,.03],[h+.12,0]],8,WOOD);return post.pt(0,h-.1,0)};
    /* two rows of four between the masts, over the rails */
    const A=mast(96,-4.2,RAIL(96)+5.75),B=mast(96,4.2,RAIL(96)+5.75),HGT=.92;
    [[0,.20],[1.28,.24]].forEach(([drop,SAG],row)=>{const a0=A.clone(),b0=B.clone();a0.y-=drop;b0.y-=drop;const span=a0.distanceTo(b0),line=t=>v3().lerpVectors(a0,b0,t).add(v3(0,-SAG*4*t*(1-t),0)),F=FLAGS.slice(row*4,row*4+4);
      k.wire(a0,b0,SAG,28,{r:.012});const gap=(span*.90-F.reduce((a,f)=>a+HGT*f[1],0))/3;let t=.05;
      F.forEach(([,ratio],q)=>{const i=row*4+q,w=HGT*ratio,t1=t+w/span,cx=(i%4+.5)*CELL[0],cy=((i>>2)+.5)*CELL[1],pw=CELL[2]*ratio,ph=CELL[2];
        cloth.own();cloth.sheet((a,b)=>{const p=line(mix(t,t1,a));return[p.x,p.y-.012-b*HGT,p.z]},7,5,[1,1,1],
          {uv:[(cx-pw/2+.5)/1024,1-(cy-ph/2+.5)/512,(cx+pw/2-.5)/1024,1-(cy+ph/2-.5)/512],sway:(a,b)=>.6*Math.pow(b,1.4),v:(a,b)=>i/8,e:.05});
        t=t1+gap/span})});
    // the summit: a cairn, a pole, the pennant and its beacon
    const TOP=LEV[NW]+PEAK[2]-.05, [TS,TU]=hsu(PEAK[0],PEAK[1]);
    cairn(TS,TU,Y0+TOP-.15,.62,9);post.vary=0;post.at(TS,TU,Y0+TOP);post.tube([0,-.2,0],[0,3.1,0],.055,.04,8,WOOD);post.lathe([[3.1,.04],[3.14,.06],[3.2,.02],[3.22,0]],8,WOOD);
    post.box(.16,1.86,0,.32,.03,.03,C.iron);post.box(.31,1.68,0,.19,.29,.19,[BRAND.goal[0]*.40,BRAND.goal[1]*.32,BRAND.goal[2]*.17],{e:8,v:(N+1)/255});post.tube([.31,1.825,0],[.31,1.95,0],.19,.028,4,C.iron);post.box(.31,1.52,0,.24,.03,.24,C.iron);
    const beaconG=k.glow(post.pt(.31,1.68,0),3.2,BRAND.goal,1,{live:true});
    { const PT=post.pt(0,3.02,0),wl=Math.hypot(.92,.25),W=v3(.92/wl,0,-.25/wl);
      cloth.own();cloth.sheet((a,b)=>{const p=PT.clone().addScaledVector(W,.03+a*2.5);p.y-=mix(0,.92,b)*(1-a*.86)+.4*a*a+.02;return[p.x,p.y,p.z]},12,4,(x,y,z)=>[BRAND.pennant[0]*1.05,BRAND.pennant[1],BRAND.pennant[2]*.56],
        {sway:(a,b)=>Math.pow(a,1.2)*.9,v:(a,b)=>.9,e:.5});
      cloth.sheet((a,b)=>{const p=PT.clone().addScaledVector(W,.03+a*.2);p.y-=mix(0,.92,b)*(1-a*.2*.86/2.5)+.02;p.addScaledVector(v3(-W.z,0,W.x),.006);return[p.x,p.y,p.z]},1,4,(x,y,z)=>BRAND.pennantEdge,{v:(a,b)=>.9,e:.5}); }
    const clothM=k.material({tex:sheet,thin:.5,uniforms:{uBeacon:1},
      look:`if(uv.x>=0.){vec2 q=uv;if(gl_FrontFacing)q.x=(floor(uv.x*4.)+.5)*.5-uv.x;col=pow(texture2D(uTex,q).rgb,vec3(2.2));}else glow*=uBeacon;`,
      wind:`vec3 g=gust(w.xyz,v*3.);w.xyz+=g*sway*.40;w.y+=.10*sway*abs(g.x+g.z);w.xyz+=n*sin(uT*5.2+w.x*3.1+w.y*4.+v*20.)*.035*sway;`});
    k.put(cloth,clothM);
    const lampM=k.material({uniforms:{uLit:0,...HUNG()},after:POOLS,look:`if(v>0.)glow*=clamp(uLit-(v*255.-1.),0.,1.);`});
    k.put(post,lampM);yield;

    k.sign('Andes',{s:104,u:3.6,lamp:1.1});
    // a lantern on an iron arm over the mouth of the tunnel, so that its wall is a wall and not a hole
    { const b=new Bench,I={mat:'metal'};b.at(PORTAL-.2,0,R0);b.pipe([[0,6.35,-.1],[0,6.42,.7],[0,6.30,1.05]],.03,6,C.iron,I);b.tube([0,6.30,1.05],[0,6.05,1.05],.012,.012,4,C.iron,I);b.tube([0,5.93,1.05],[0,6.07,1.05],.20,.03,4,C.iron,I);b.box(0,5.76,1.05,.22,.33,.22,GLASS,{e:8});b.box(0,5.58,1.05,.27,.03,.27,C.iron,I);
      const hang=b.pt(0,5.4,2.1);k.glow(b.pt(0,5.76,1.2),2.6,BRAND.lamp,.8);k.put(b);
      // the wall round the arch, faced with the same fitted stone as the terraces
      const c0=k.at(PORTAL,0),c1=k.at(PORTAL,1),wall=new Bench,hole=[[-3.32,-1.1],[-3.32,2.1]];for(let i=1;i<14;i++){const a=Math.PI*(1-i/14);hole.push([Math.cos(a)*3.32,2.1+Math.sin(a)*3.32])}hole.push([3.32,2.1],[3.32,-1.1]);
      wall.vary=0;wall.at(PORTAL,0,R0);wall.cut([[-9.46,-1.3],[-9.46,4.36],[-6.88,6.64],[6.88,6.64],[9.46,4.36],[9.46,-1.3]],0,.08,[.44,.41,.37],{mat:'stone'},[hole]);
      k.put(wall,k.material({uniforms:{uAx:[c1.x-c0.x,c1.z-c0.z,R0],uHang:[hang.x,hang.y,hang.z]},look:`vec4 nf=texture2D(uN,w.xy*.6);vec2 sq=vec2(dot(w.xz,uAx.xy)/.62,(w.y-uAx.z)/.40);${FIT}`,
        after:`vec3 hl=uHang-w.xyz;float h2=dot(hl,hl);c+=col*vec3(1.,.54,.20)*3.4*max(0.,dot(n,hl)/sqrt(h2)*.7+.3)/(1.+h2*.32);`})); }
    yield;

    /* ---- llamas at the edge of the ledge: two grown ones and a young one, each under a woven blanket ---- */
    const beast=new Bench;beast.vary=0;
    const RUG=[L('#b5332e'),L('#d8a13a'),L('#2f7f86'),L('#e9dcc0'),L('#b5332e'),L('#3a2a33'),L('#d8a13a'),L('#b5332e'),L('#2f7f86'),L('#e9dcc0'),L('#b5332e')];
    /* one skin over a line of rings [x,y,z, half height, half width]: a body with its neck and head, a leg, an ear */
    const loft=(pts,q,nu,nv,col,o={})=>{const ring=i=>{const t=i/nu,c=spline(pts,t),a=spline(pts,Math.max(0,t-.02)),b=spline(pts,Math.min(1,t+.02)),T=v3(b[0]-a[0],b[1]-a[1],b[2]-a[2]).normalize(),S=v3(0,0,1).addScaledVector(T,-T.z).normalize(),U=S.clone().cross(T);
          return Array.from({length:nv+1},(_,j)=>{const f=j/nv*TAU,x=Math.cos(f),y=Math.sin(f),ry=Math.max(.002,c[3]),rz=Math.max(.002,c[4]);return[v3(c[0],c[1],c[2]).addScaledVector(S,x*rz).addScaledVector(U,y*ry).multiplyScalar(q),S.clone().multiplyScalar(x/rz).addScaledVector(U,y/ry).normalize()]})};
      let A=ring(0);for(let i=1;i<=nu;i++){const B=ring(i),cl=typeof col==='function'?col((i-.5)/nu):col;for(let j=0;j<nv;j++){beast.tri(A[j][0],A[j+1][0],B[j+1][0],cl,o,A[j][1],A[j+1][1],B[j+1][1]);beast.tri(A[j][0],B[j+1][0],B[j][0],cl,o,A[j][1],B[j+1][1],B[j][1])}A=B}};
    /* look: where the head turns; stride: how far each leg is ahead (front left, front right, hind left, hind right) */
    const llama=(s,u,turn,q,wool,dark,{look=0,stride=[0,0,0,0],rug=true}={})=>{const b=beast,W={mat:'cloth'};b.at(s,u,k.ground(s,u)-.02,turn);
      const z=look,body=[[-.80,1.02,0,.02,.02],[-.72,1.00,0,.22,.20],[-.48,1.00,0,.33,.285],[-.10,.97,0,.335,.30],[.24,.98,0,.345,.29]];
      const neck=[[.46,1.10,0,.29,.225],[.62,1.34,z*.03,.17,.15],[.67,1.58,z*.07,.128,.12],[.70,1.76,z*.12,.120,.112],[.80,1.86,z*.20,.105,.098],[.95,1.85,z*.34,.070,.066],[1.05,1.82,z*.43,.045,.048],[1.07,1.81,z*.45,.008,.008]];
      loft([...body,...neck],q,32,12,t=>t>.965?dark:t>.90?wool.map((v,i)=>mix(v,dark[i],.35)):wool,W);
      [[.36,.125,0],[.36,-.125,1],[-.50,.135,2],[-.50,-.135,3]].forEach(([x,zz,i])=>{const d=stride[i],up=Math.max(0,d)*.22,f=i<2;
        loft(f?[[x-.02,1.02,zz*.9,.17,.10],[x+d*.12,.76,zz,.105,.085],[x+d*.42,.50+up,zz,.062,.058],[x+d*.62,.26+up*.8,zz,.040,.038],[x+d*.80,.08,zz,.042,.040],[x+d*.80+.03,.0,zz,.055,.046]]
              :[[x+.04,1.00,zz*.9,.22,.11],[x-.02+d*.10,.74,zz,.14,.095],[x-.10+d*.36,.50+up,zz,.066,.056],[x-.06+d*.62,.27+up*.7,zz,.042,.038],[x-.04+d*.82,.08,zz,.042,.040],[x-.01+d*.82,.0,zz,.055,.046]],q,9,8,t=>t>.93?dark:wool,W)});
      const h=[.74,1.94,z*.13];
      for(const e of[-1,1])loft([[h[0],h[1],h[2]+e*.055,.034,.026],[h[0]-.035,h[1]+.10,h[2]+e*.085,.040,.022],[h[0]-.005,h[1]+.20,h[2]+e*.075,.024,.014],[h[0]+.025,h[1]+.25,h[2]+e*.055,.004,.004]],q,6,6,wool,W);
      for(const e of[-1,1]){ball(b,[(.865)*q,1.895*q,(z*.25+e*.088)*q],[.022*q,.024*q,.014*q],dark,{},6,4);ball(b,[(.735)*q,2.06*q,(z*.13+e*.115)*q],[.030*q,.040*q,.030*q],L('#c8372d'),{},6,4)}
      loft([[-.76,1.14,0,.075,.07],[-.86,1.16,0,.075,.07],[-.91,1.06,0,.055,.05],[-.92,.98,0,.01,.01]],q,5,8,wool,W);
      if(rug)b.sheet((a,c)=>{const g=(c-.5)*2.7;return[((a-.5)*.62-.10)*q,(.975+Math.cos(g)*.358)*q,Math.sin(g)*.326*q]},11,8,(x,y,zz)=>RUG[clamp(Math.floor(((x/q+.10)/.62+.5)*10.99),0,10)],{mat:'cloth'})};
    llama(88.2,-5.6,1.0,1,L('#e0d4bd',.95),L('#4a3f3a'),{look:.35,stride:[.10,-.12,-.14,.08]});
    llama(93.5,-5.7,.12,1.04,L('#a06f48'),L('#33251f'),{look:-.5,stride:[.42,-.18,-.25,.22]});
    llama(90.4,-3.9,-.5,.66,L('#d6bd98'),L('#4a3f3a'),{look:.75,rug:false,stride:[.22,-.10,-.16,.14]});
    k.put(beast,k.material({look:`float wl=texture2D(uN,vec2(w.x+w.z,w.y*1.5)*1.35).b;col*=.74+.52*wl;n=normalize(n+(texture2D(uN,vec2(w.x-w.z,w.y)*2.1).rgb-.5)*.35);`}));yield;

    /* ---- the condor: broad black wings with seven fingers at each tip, a white ruff, white on the upper wing. It only soars. ---- */
    const bird=new Bench;bird.vary=0;bird.own();const wing={sway:(x,y,z)=>clamp(Math.abs(x)/2)};
    { const BK=L('#141318'),WH=L('#dcdad2');
      ball(bird,[0,0,0],[.17,.15,.5],BK,{},8,5);ball(bird,[0,.03,-.47],[.115,.105,.07],WH,{},7,4);ball(bird,[0,.03,-.6],[.06,.058,.1],L('#7d5f5c'),{},6,4);
      bird.quad(v3(-.13,0,.4),v3(.13,0,.4),v3(.3,0,.88),v3(-.3,0,.88),BK);
      for(const sx of[-1,1]){const W=(x,z,y=0)=>v3(sx*x,.03+.05*x*x+y,z);
        bird.quad(W(.12,-.3),W(1.15,-.34),W(1.15,.26),W(.12,.32),BK,wing);bird.quad(W(.3,-.02,.02),W(1.08,-.04,.02),W(1.08,.2,.02),W(.3,.24,.02),WH,wing);
        for(let i=0;i<7;i++){const a=(-18+i*11.5)*RAD,len=.8-.045*i,bz=-.30+i*.088,dx=Math.cos(a),dz=Math.sin(a),tx=1.13+dx*len,tz=bz+dz*len,up=.11*(1-i/9);
          bird.quad(W(1.13,bz-.042),W(1.13,bz+.046),W(tx-dz*.024,tz+dx*.024,up),W(tx+dz*.024,tz-dx*.024,up),BK,wing)}} }
    const birdM=k.material({uniforms:{uFlap:0},wind:`w.y+=uFlap*pow(sway,1.6)*1.1;`}), condor=k.put(bird,birdM), eye=k.at(75,0,RAIL(75)+1.78);
    const narrow=()=>innerWidth<768||innerWidth<innerHeight*.95, air=[-31.5*RAD,-10*RAD].map((b,i)=>{const d=33,h=k.head(75)+b;return v3(eye.x+Math.sin(h)*d,eye.y+d*Math.tan([14.2,15.4][i]*RAD),eye.z-Math.cos(h)*d)});
    yield;

    /* ---- stones and dry grass that stand out of the snow ---- */
    { const tuft=new Bench;tuft.vary=.15;tuft.own();for(let i=0;i<7;i++){const a=i/7*TAU+rr(-.3,.3),h=rr(.28,.5),l=rr(.1,.2),x=Math.cos(a),z=Math.sin(a);
        tuft.sheet((p,q)=>[x*(.03+l*q*q)+z*(p-.5)*.035*(1-q),h*q,z*(.03+l*q*q)-x*(p-.5)*.035*(1-q)],1,2,L('#d9bf7a'),{sway:(p,q)=>q*.6,e:.06})}
      const spots=[];for(let i=0;i<420&&spots.length<96;i++){const s=rr(80,140),u=rnd()<.4?-rr(3,7.2):rr(3,26);if(u<0&&(-u>edgeL(s)-1.4||(s>105&&u<-3.6)))continue;spots.push({s,u,k:rr(.6,1.15),turn:rr(0,6),col:[rr(.75,1.1),rr(.75,1.05),rr(.6,.9)]})}
      k.scatter(tuft,spots,undefined,{shadow:false});
      const stone=new Bench;stone.vary=.1;stone.own();ball(stone,[0,.22,0],[.6,.36,.46],STONE[0],{},8,5);
      const rocks=[];for(let i=0;i<22;i++){const s=rr(80,139),u=rnd()<.3?-rr(3.4,7):rr(5,30);if(u<0&&(-u>edgeL(s)-1||s>102||(s>86.5&&s<96)))continue;rocks.push({s,u,y:-.05,k:rr(.25,.7)*(u>12?1.6:1),turn:rr(0,6),lean:rr(-.2,.2),col:[rr(.7,1.1),rr(.7,1.1),rr(.75,1.15)]})}
      k.scatter(stone,rocks); }
    yield;

    let lit=0;
    return {update(dt,clock,ride){
      const want=ride.s>94.5?N+1:0;lit=ride.still?want:want>lit?Math.min(want,lit+dt*3.4):Math.max(0,lit-dt*14);
      lampM.own.uLit.value=lit;
      lamps.forEach((q,i)=>{const on=clamp(lit-i);for(let j=0;j<3;j++)q.g.c[j]=BRAND.lamp[j]*.7*on;if(q.l)q.l.c.set(...BRAND.lamp).multiplyScalar(.62*on);if(q.h)for(const m of[NEAR,lampM])m.own['uH'+q.n].value.set(q.h.x,q.h.y,q.h.z,1.0*on)});
      const be=.55+.45*clamp(lit-N);clothM.own.uBeacon.value=be;for(let i=0;i<3;i++)beaconG.c[i]=BRAND.goal[i]*[.8,.8,.5][i]*be;
      const o=air[narrow()?1:0],r=narrow()?4:6.5,ph=clock*.24-3.9,beat=smooth((Math.sin(clock*.55)-.55)/.3);                      // it circles, leaning into the turn, and now and then beats its wings
      condor.position.set(o.x+Math.cos(ph)*r,o.y+Math.sin(ph*1.7)*.4,o.z+Math.sin(ph)*r);condor.rotation.set(0,Math.PI-ph,-.62-.10*Math.sin(clock*.8),'YXZ');condor.updateMatrix();condor.updateMatrixWorld(true);
      birdM.own.uFlap.value=.10*Math.sin(clock*.9)+beat*.75*Math.sin(clock*5.2);
    }};
  }
});
