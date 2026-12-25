/* Utah, United States. SCE Core.
   The clearest light of the ride: a deep blue afternoon over red rock, the sun low on the left and behind, so every shadow is long.
   The place: a free-standing arch of red sandstone on the rim of a scoop of slickrock, two tiers of cliff under it and benches of
   stone stepping down to the plain; a snow range far off beside it, a tower and a table mountain on the left, sagebrush, a twisted
   juniper, a hawk turning, and the Stars and Stripes on its pole across the rails.
   The project: behind a ledge of sandstone a small management office comes into view, set down square on the desert: one wide window,
   a glass door, and through the window a planning board with its cards in four lanes (the approved ones blue, with a tick), binders
   ordered by colour, a lamp, a stack of ledgers and the approval stamp. A bench under the window, a letter box by the steps. When
   the wagon stops the office lights come on.
   Everything in this file is wrapped in one block, so its names meet nobody else's. */
{
/* ---------- the colours SCE Core brings (measured on its own public screen: brands/sce-core/kit.json) ---------- */
const BRAND={
  wall:'#eef2f8',      // the walls and roof outside, the ground of the planning board
  inner:'#ffffff',     // the lining of the room, the ceiling, the desk top, the window sill, the cards and the ticks, the pages of the ledgers, the label on each binder, the inside of the lamp's shade, the bar of the door
  trim:'#2563eb',      // the one blue (laid as BLUE below): the frame of the window and its bar, the door and its frame, the fascia under the roof, the letter box, the third lane, the approved cards, the band on each ledger, the stamp
  base:'#0b1326',      // the navy that passes for black: skids and plinth, the steps, the roof's edge line, the frame of the board, the shelf, desk legs, the lamp, the covers of the ledgers, the bench's iron, the post of the letter box
  line:'#c8d3e2',      // every thin edge: the corners, the floor's edge, the lanes of the board, the lines written on the cards, the floor inside
  ramp:['#0b1326','#2a3f63','#1d4ed8','#2563eb','#60a5fa','#93c5fd','#eef2f8'],   // the binders, one of each, from navy to near-white
  bands:['#0b1326','#1d4ed8','#2563eb','#60a5fa'],                                 // the bar over each lane and the mark on its cards, one colour to a lane
  light:[1,.86,.70]    // the lamp and the room when they come on: a neutral white, so the desk stays white
};
const COOL=[.88,1.08,1.44], BLUE=[.014,.078,.63];                // the light here is warm: what the whites are multiplied by, and the blue that this sun turns into `trim`
const PAINT=.80, DARK=1.5;   // how bright paint is laid on: the pale ones held under the sun's glare, the navy lifted off pure black

/* ---------- where things stand ---------- */
const E1=[75,0], ARCH=[190,36], REST=104, OFFICE=[117.9,8.5], OTURN=.72, FLAG=[108,-3.0], ASIZE=19;
const VDl=Math.hypot(ARCH[0]-E1[0],ARCH[1]-E1[1]), VD=[(ARCH[0]-E1[0])/VDl,(ARCH[1]-E1[1])/VDl];          // the line of sight of the first rest
const toCrest=(s,u)=>{const x=s-ARCH[0],y=u-ARCH[1];return[x*VD[0]+y*VD[1],-x*VD[1]+y*VD[0]]};          // metres beyond the arch, metres to its right
const fromCrest=(al,ac)=>[ARCH[0]+al*VD[0]-ac*VD[1],ARCH[1]+al*VD[1]+ac*VD[0]];
const BOWL_AL=-18, BOWL=fromCrest(BOWL_AL,11), R1=9, R2=16;

/* ---------- the ground ---------- */
const crestH=ac=>(11*Math.pow(smooth((ac+36)/20),.85)+3.2*smooth((ac-8)/30)+1.6*smooth((ac-40)/60))*(1-.5*smooth((ac-70)/90));
const faceOf=al=>al<0?1-Math.pow(smooth(-al/50),1.25):1-.6*smooth(al/90);
/* the swell keeps to the right of the rails, and is gone well before the place hands over to the next */
const OUT=152, STEP=3.5, keep=(s,u)=>smooth((u-3)/6)*smooth((Math.hypot(s-OUT,u)-30)/14);
const domeH=(s,u)=>{const[al,ac]=toCrest(s,u);return crestH(ac)*faceOf(al)*keep(s,u)};
const floorAt=(s,u)=>(4.3+.2*Math.min(0,toCrest(s,u)[0]-BOWL_AL))*keep(s,u), bowlD=(s,u)=>Math.hypot(s-BOWL[0],u-BOWL[1]);
/* the ground's own grid is too coarse for cliffs, so under them it only rises in a soft dish; the cliffs and their tops are built over it (tier) */
const rise=(s,u)=>{const a=domeH(s,u),d=bowlD(s,u),b=mix(floorAt(s,u)+STEP*keep(s,u)*smooth((d-R1-2)/8),a,smooth((d-R2-2)/8));return a<b?a:Math.max(0,b)};
const padD=(s,u)=>Math.hypot(s-(OFFICE[0]+.3),u-(OFFICE[1]+.3));
const washAt=s=>-27-7*Math.sin(s*.021);
const plain=(s,u)=>{const au=Math.abs(u);
  return -.2+.5*ridge(s*.023+u*.015,5,3)*smooth((au-4)/14)+2.6*ridge(s*.0055-u*.004+1.7,8,3)*smooth((au-34)/110)-1.0*Math.exp(-Math.pow((u-washAt(s))/6.5,2))};
const H0=(s,u)=>mix(plain(s,u),-.45,1-smooth((padD(s,u)-5.2)/3.6))+rise(s,u);
const SAND=L('#b5613c',.80),SAND2=L('#cd8658',.82),SLICK=L('#e0a176',.84),SLICK2=L('#bd6a44',.80),WASH=L('#dcaa82',.82),PATH=L('#d39a70',.84);
/* the path from the rails to the door: slabs laid in a line */
const PATH0=[114.0,2.85], PATH1=[116.95,4.65];
const onPath=(s,u)=>{const ax=PATH1[0]-PATH0[0],ay=PATH1[1]-PATH0[1],t=clamp(((s-PATH0[0])*ax+(u-PATH0[1])*ay)/(ax*ax+ay*ay));return Math.hypot(s-PATH0[0]-ax*t,u-PATH0[1]-ay*t)};

/* ---------- rock ---------- */
/* beds of sandstone by height, 0..1: thick ones and thin ones, each with its own step */
const beds=(y,sd=3)=>{const one=(q,s2)=>{const i=Math.floor(q),f=q-i;return mix(wave(i,s2),wave(i+1,s2),smooth((f-.76)/.24))};return .6*one(y/2.1+.37,sd)+.4*one(y/.58,sd+9)};
const ROCK=L('#c4623c',.86),ROCK2=L('#dc8a5c',.88),ROCKD=L('#a44c32',.84),TALUS=L('#bd6c48',.8);
const rockCol=(y,sd=1)=>{const t=beds(y,sd+20),q=wave(y*.31,sd+5);return mix(mix(ROCKD,ROCK,smooth(t*1.6)),ROCK2,smooth((q-.45)*3))};

/* a sheet made in two steps, so that a big one can be built a little at a time: first its points and their normals, then rows of
   triangles (from row j0 to row j1). wrap closes it on itself in the first direction, so that no seam shows there */
let V3=null;
const per=(g,i)=>(1-i)*g(i)+i*g(i-1);          // a noise that comes round to where it began, for things that close on themselves
const lay=(b,f,nu,nv,wrap)=>{const w=nu+1,G=[],N=[],e1=V3(),e2=V3();
  for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const q=f(i/nu,j/nv);G.push(V3(q[0],q[1],q[2]))}
  for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){
    e1.subVectors(G[j*w+(wrap?(i+1)%nu:Math.min(nu,i+1))],G[j*w+(wrap?(i+nu-1)%nu:Math.max(0,i-1))]);e2.subVectors(G[Math.min(nv,j+1)*w+i],G[Math.max(0,j-1)*w+i]);
    const n=V3().crossVectors(e1,e2);if(n.lengthSq()<1e-12)n.set(0,1,0);else n.normalize();N.push(n)}
  return(j0,j1,col,o,flat)=>{for(let j=j0;j<j1;j++)for(let i=0;i<nu;i++){const a=j*w+i,c=a+1,d=a+w+1,e=a+w;
    if(flat){b.tri(G[a],G[c],G[d],col,o);b.tri(G[a],G[d],G[e],col,o)}else{b.tri(G[a],G[c],G[d],col,o,N[a],N[c],N[d]);b.tri(G[a],G[d],G[e],col,o,N[a],N[d],N[e])}}}};

/* a standing rock: an outline that may be square or round, drawn up through beds to a flat top. Closed, and sunk in its ground */
function crag(b,o){
  const{x=0,z=0,y0=0,H,rx,rz,p=2.6,seg=24,rows=16,seed=1,taper=.16,skirt=0,led=.22,lump=.14,cap=.14,flat=false,v=.6,yw=0,sk=.42,tint=1,flute=0}=o;
  const R=th=>{const c=Math.abs(Math.cos(th)),s=Math.abs(Math.sin(th));return 1/Math.pow(Math.pow(c/rx,p)+Math.pow(s/rz,p),1/p)};
  const f=(i,j)=>{const th=-i*TAU,top=j>1-cap?(j-(1-cap))/cap:0,t=Math.min(1,j/(1-cap)),y=H*t;
    let r=R(th)*(1+lump*2*(per(q=>ridge(q*11.9+seed*3.1,seed,3),i)-.5)+(flute?flute*(Math.pow(per(q=>ridge(q*45.9+seed,seed+4,2),i),2)-.3)*smooth((t-sk)/.08):0))*(1-taper*Math.pow(t,1.6));
    if(skirt)r+=skirt*Math.min(rx,rz)*Math.pow(1-Math.min(1,t/sk),2);
    if(!top&&t>.03)r+=led*(beds(yw+y0+y,seed)*2-1)*(skirt?smooth((t-sk*.8)/.1):1);
    if(top)r*=Math.pow(Math.max(0,Math.cos(top*1.5708)),.55);
    return[x+Math.cos(th)*r,y0+y+(top?Math.min(rx,rz)*.04*Math.sin(top*1.5708):0),z+Math.sin(th)*r]};
  const col=(X,Y)=>{const c=rockCol(yw+Y,seed);return(skirt&&Y-y0<H*sk*.8?mix(TALUS,c,smooth((Y-y0)/(H*sk*.8)-.55)):c).map(q=>q*tint)};
  const em=lay(b,f,seg,rows,true),js=skirt?Math.round(sk*(1-cap)*rows):0;
  if(js)em(0,js,col,{v:0},flat);em(js,rows,col,{v},flat);
}

/* the arch, drawn from photographs of the one on the licence plates: a stacked pillar with a waist on the left, a thick cap
   highest left of the middle, a long shoulder falling to a broad foot on the right, a tall horseshoe of sky between.
   Each row: the inner edge (x, y), the outer edge (x, y), half the thickness; all in widths of the arch */
const ARCH_K=[
  [-.215,-.10,-.480,-.10,.112],[-.200,.03,-.472,.03,.116],[-.206,.14,-.466,.15,.112],[-.232,.25,-.440,.27,.096],[-.284,.335,-.400,.345,.056],
  [-.236,.40,-.430,.425,.090],[-.195,.50,-.440,.56,.097],[-.140,.60,-.412,.74,.095],[-.070,.665,-.330,.89,.092],[-.005,.69,-.205,.955,.090],
  [.055,.675,-.02,.965,.088],[.110,.625,.160,.950,.086],[.152,.545,.315,.890,.088],[.184,.45,.372,.76,.096],[.204,.34,.462,.60,.108],
  [.205,.22,.548,.41,.120],[.196,.11,.602,.20,.127],[.190,.02,.634,.03,.131],[.186,-.10,.650,-.10,.135]];
function archOn(b,S,yw){
  const K=ARCH_K,n=K.length,cr=(a,b_,c,d,t)=>.5*((2*b_)+(-a+c)*t+(2*a-5*b_+4*c-d)*t*t+(-a+3*b_-3*c+d)*t*t*t);
  const row=q=>{const x=q*(n-1),i=Math.min(n-2,Math.floor(x)),f=x-i,g=m=>K[clamp(m,0,n-1)];return K[0].map((_,c)=>cr(g(i-1)[c],g(i)[c],g(i+1)[c],g(i+2)[c],f))};
  const f=(i,j)=>{const[ix,iy,ox,oy,T]=row(j),mx=(ix+ox)/2,my=(iy+oy)/2,hx=(ox-ix)/2,hy=(oy-iy)/2,hl=Math.hypot(hx,hy),ph=-i*TAU-1.5708;
    const ca=Math.cos(ph),sb=Math.sin(ph),a=Math.sign(ca)*Math.pow(Math.abs(ca),.44),c=Math.sign(sb)*Math.pow(Math.abs(sb),.44);
    const X=(mx+a*hx)*S,Y=(my+a*hy)*S,Z=c*T*S,nx=a*hx/hl,ny=a*hy/hl,nz=c,nl=Math.hypot(nx,ny,nz)||1;
    const d=.42*(beds(yw+Y,7)*2-1)+.15*(per(q=>ridge(j*9+q*5,13,3),i)-.5)*2;
    return[X+nx/nl*d,Y+ny/nl*d,Z+nz/nl*d]};
  return{em:lay(b,f,28,(n-1)*7,true),rows:(n-1)*7,col:(X,Y)=>rockCol(yw+Y,7)};
}

place('utah',{
  /* the sea mist is left 14 m earlier than usual, so that the first rest (stop - 25) stands in clear air; the dust ahead begins 6 m later */
  track:{stop:100,in:36,out:OUT,arrive:75,rests:[REST],bends:[[6,.011,.4]],poles:false},
  grade:[
    {s:36,zen:L('#1b56a8',.64),mid:L('#4f8ed2',.62),hor:L('#c4d6e8',.64),glow:[.30,.22,.12],az:-1.95,elev:.40,sun:[1.66,1.40,1.08],amb:L('#8db0dc',.47),bounce:L('#c8744a',.36),
      stars:0,haze:.00052,mist:.0010,night:0,exp:.90,brine:L('#8a5a40'),floor:L('#c98a62'),cloud:L('#ffffff',.66),clouds:.36,sat:1.06,vig:.42},
    {s:160,exp:.90}
  ],
  sky:{disc:.8,horizon:{glow:[1.2,.8,.5],layers:[
    /* the snow range, far off, beside the arch */
    {h:a=>{const e=Math.exp(-Math.pow((a+.035)/.27,2));return .012+.014*ridge(a*2.6+4,3,3)+e*(.030+.092*Math.pow(ridge(a*8.5+1.3,11,4),1.5))},col:L('#6f86ad',.62),haze:.50,relief:.7,snow:.072},
    /* tablelands */
    {h:a=>{const q=ridge(a*1.7+9,23,2),st=Math.floor(q*5)/5;return .010+.024*mix(q,st,.8)+.004*ridge(a*31,5,2)},col:L('#a2584a',.62),haze:.44,relief:.5},
    /* nearer mesas with their steps, mostly on the left */
    {h:a=>{const q=ridge(a*3.3+2,41,2),st=smooth((q-.52)*9),left=smooth((-a-.25)*3)*smooth((a+1.9)*2);return .006+.009*q+(.012+.026*left)*st+.003*ridge(a*47,9,2)},col:L('#b55f3c',.62),haze:.26,relief:.8},
    /* the last swell of the plain */
    {h:a=>.003+.007*ridge(a*5.2+1,61,3),col:L('#8e5238',.58),haze:.14,relief:.4}]}},
  land:{height:H0,
    col:(s,u,y,up)=>{
      const m=smooth((rise(s,u)-.5)/1.6);
      let c=mix(SAND,SAND2,wave(s*.11+u*.17,4)*.55+wave(s*.031-u*.043,7)*.45);
      c=mix(c,WASH,.75*Math.exp(-Math.pow((u-washAt(s))/5,2)));
      if(m>0)c=mix(c,mix(SLICK2,SLICK,smooth(wave(y*.95+wave(s*.021+u*.033,3)*2.2,21)*1.5-.25)),m);
      {const d=bowlD(s,u),rim=smooth((d-R1+3)/4)*(1-smooth((d-R2-5)/5))*smooth((rise(s,u)-1)/2);if(rim>0)c=mix(c,rockCol(y,5),rim*.85)}   // red rock round the scoop, where the cliffs stand
      c=mix(c,PATH,(1-smooth((padD(s,u)-4.4)/2.6))*.55);
      return mix(c,PATH,(1-smooth((onPath(s,u)-.5)/.9))*.5)},
    rough:(s,u)=>mix(1,.42,smooth((rise(s,u)-.5)/1.6)),wide:420,grain:1.1,bedCol:[.20,.13,.10]},
  shadow:{k:.9,near:46},
  wind:[.5,.2,.6],
  /* one framing for each rest: the arch for the place, the office for the project. On a phone the project's sheet leaves only the
     top of the screen, so there the horizon goes up and the office stands in that strip */
  look:{eye:1.78,aim:OFFICE,side:[.465,0],horizon:[-.16,.58],reach:[.75,.80],views:{
    place:{aim:ARCH,side:[.40,.52],horizon:[-.42,-.20],reach:[.75,.46]},
    project:{aim:OFFICE,side:[.465,0],horizon:[-.16,.58],reach:[.75,.80]},
    leave:{horizon:[-.20,.16],reach:[.75,.46]}}},
  sound:{wind:[320,.2],bed:[{type:'band',f:2600,q:1.1,g:.007,breath:[.11,.006]}],
    calls:[{notes:[[2950,0,.55,.03,1900],[2500,.5,.5,.016,1650]],every:[16,38],type:'sawtooth',vary:.04},          // the hawk
      {notes:[[3350,0,.03,.016],[3120,.11,.03,.010]],every:[3,9],type:'triangle',vary:.02}]},                        // the halyard against the pole
  *build(k){
    const{Bench,rr,rnd,v3}=k;V3=v3;
    const g0=(s,u)=>k.ground(s,u), far=(s,u)=>Math.hypot(s-k.in,u)>31&&Math.hypot(s-k.out,u)>31, P=(hex,q=PAINT)=>L(hex,q);

    /* ---- one stone for everything that is rock: beds by height with a dark line under each and a lit lip over it,
            formations a few metres thick behind them, dark varnish running down the steep faces ---- */
    const rockM=k.material({look:`
      float st=smoothstep(.12,.55,1.-abs(n.y));
      /* the beds: no two of one thickness, from half a metre to several */
      float yy=w.y+(texture2D(uN,w.xz*.011).b-.5)*2.4+(texture2D(uN,w.xz*.083).b-.5)*.5, wy=yy*1.05+.80*sin(yy*.47+.6)+.42*sin(yy*1.21+2.1), fw=fwidth(wy);
      float bi=floor(wy), bf=wy-bi, r1=hash(vec3(bi,1.7,3.1)), r2=hash(vec3(bi,9.2,5.4));
      float cut=.25+.5*r1, two=step(.55,r2), sub=two*step(cut,bf), bg=mix(bf,mix(bf/cut,(bf-cut)/(1.-cut),sub),two), r3=hash(vec3(bi,sub,11.)), aa=1.-smoothstep(.35,1.1,fw*2.);
      float big=hash(vec3(floor(wy*.21+.3),4.,2.));
      col*=mix(1.,mix(.80,1.10,big)*mix(1.,mix(.76,1.12,r1)*mix(.92,1.07,r3),aa),.25+.75*st);
      col=mix(col,col*vec3(1.26,1.20,1.10)+.03,step(.84,r1)*aa*st*.55);
      {float l0=texture2D(uN,vec2((w.x+w.z)*.013+r1,yy*.62)).b,l1=texture2D(uN,vec2((w.x-w.z)*.021,yy*2.3+r2)).b,lf=fwidth(yy);
        col*=1.+st*((l0-.5)*.62*(1.-smoothstep(.10,.5,lf))+(l1-.5)*.46*(1.-smoothstep(.03,.14,lf)));}
      /* the parting under a bed opens and closes along it, and here and there one long crack comes down */
      float al=abs(n.x)>abs(n.z)?w.z:w.x, run=smoothstep(.40,.62,texture2D(uN,vec2(w.x*.043+w.z*.031,bi*.371+sub*.17)).b);
      float fb=fw/mix(1.,mix(cut,1.-cut,sub),two), lw=max(.10,fb*2.4);
      float under=max(smoothstep(lw,.0,bg),smoothstep(1.-fb*1.4,1.,bg))*(.10/lw)*(.25+.75*run), lip=smoothstep(.80,1.,bg);
      col*=1.-.42*under*aa*st;
      {float q=al*.17+r1*7.; q+=.3*sin(q*2.7+r2*6.); float c0=floor(q), jr=hash(vec3(c0,bi,5.)), d=abs(q-c0-(.25+.5*jr)-(bf-.5)*(jr-.7)*.35), jw=fwidth(q);
        col*=1.-.34*smoothstep(.012+jw,.0,d)*step(.58,jr)*aa*st*(1.-smoothstep(.05,.2,jw));}
      n=normalize(n+vec3(0.,(lip*.75-under*.9)*aa*st,0.));
      float sx=texture2D(uN,vec2(w.z*.15+w.x*.04,w.y*.016)).b, sz=texture2D(uN,vec2(w.x*.15-w.z*.04,w.y*.016)).b;
      float sk=mix(sz,sx,smoothstep(.3,.7,abs(n.x)/(abs(n.x)+abs(n.z)+1e-4)));
      col=mix(col,col*vec3(.40,.32,.33),smoothstep(.60,.80,sk+(v-.5)*.30)*st*.62*smoothstep(.2,.7,texture2D(uN,w.xz*.05+w.y*.02).b+.15));
      col=mix(col,col*1.08+vec3(.03,.02,.01),smoothstep(.6,.95,n.y)*.5);`});
    const rk=new Bench;rk.vary=0;

    /* the arch on its rim, turned a little to the wagon and to the sun */
    const ay=domeH(ARCH[0],ARCH[1])+.1,base=Math.atan2(VD[1],VD[0]);
    rk.at(ARCH[0],ARCH[1],ay-.1,base+.20);
    {const A=archOn(rk,ASIZE,ay);yield;for(let j=0;j<A.rows;j+=21){A.em(j,Math.min(A.rows,j+21),A.col,{v:.7});yield}}
    /* slabs at its feet, and blocks that have come down */
    /* the flat cap of harder rock, that stands out over the shoulder */
    crag(rk,{x:.060*ASIZE,z:0,y0:.900*ASIZE,H:.058*ASIZE,rx:.238*ASIZE,rz:.104*ASIZE,p:3.0,seed:7,taper:-.02,led:.12,lump:.16,cap:.20,seg:34,rows:7,yw:ay-3.1});
    crag(rk,{x:.030*ASIZE,z:.1,y0:.950*ASIZE,H:.036*ASIZE,rx:.175*ASIZE,rz:.088*ASIZE,p:2.8,seed:7,taper:.10,led:.10,lump:.20,cap:.34,seg:30,rows:6,yw:ay-3.4});
    crag(rk,{x:-6.5,z:.3,y0:-.9,H:1.9,rx:4.1,rz:3.4,p:3.6,seed:31,led:.18,cap:.14,seg:22,rows:8,yw:ay});
    crag(rk,{x:8.1,z:.2,y0:-.9,H:1.5,rx:5.6,rz:3.7,p:3.6,seed:32,led:.18,cap:.14,seg:22,rows:8,yw:ay});
    k.reseed(4107);
    for(const[x,z,r,h]of[[-10.4,2.6,1.1,.9],[-2.5,3.2,.8,.7],[1.2,3.9,1.2,1.0],[-12.5,-.6,.9,.8]])
      crag(rk,{x,z,y0:-.35,H:h,rx:r,rz:r*rr(.6,.9),p:3.6,seed:40+x,led:.05,lump:.2,cap:.25,seg:9,rows:4,flat:true,v:.3,yw:ay});
    yield;

    /* the two tiers of the scoop: an arc of cliff each, with its lip laid over the bench behind it */
    const tier=(R,a0,a1,nu,sd,upper)=>{rk.own();
      const em=lay(rk,(i,j)=>{const th=mix(a0,a1,i),r0=R*(1+.06*(ridge(th*2.2+R,sd,3)-.5)*2),Q=q=>[BOWL[0]+q*Math.cos(base+th),BOWL[1]+q*Math.sin(base+th)];
        /* towards its two ends the cliff sinks into the slope of the ground */
        const end=smooth(i/.14)*smooth((1-i)/.14),A=Q(r0),B=Q(r0+2),gA=H0(A[0],A[1]),stp=STEP*keep(A[0],A[1]),lo=floorAt(A[0],A[1])+(upper?stp:0),top=upper?domeH(B[0],B[1]):lo+stp,hi=mix(Math.min(gA,H0(B[0],B[1]))+.05,Math.max(top,lo+.25),end),sink=.5*(1-smooth(end*12));
        let r,y;
        if(j<.63){const t=j/.625,y0=Math.min(lo,gA)-.9;y=y0+(hi-.3-y0)*t;r=r0-.4+.55*t-.34*(beds(y,sd)*2-1)*smooth(t*5)*end}
        else if(j<.76){const t=(j-.625)/.125;y=hi-.3+.3*Math.sin(t*1.5708);r=r0+.15+.75*(1-Math.cos(t*1.5708))}
        else{const t=(j-.75)/.25;r=r0+.9+(upper?10.5:8.6)*t;const c=Q(r);y=mix(H0(c[0],c[1])-.1,upper?Math.max(hi,domeH(c[0],c[1])+.15):hi,end)-(t>.99?(upper?.75:.3):0)}
        const q=Q(r),w=k.at(q[0],q[1],y-sink);return[w.x,w.y,w.z]},nu,16),col=(X,Y)=>rockCol(Y,sd);em(0,10,col,{v:.7});return()=>em(10,16,col,{v:.15})};
    {const t=tier(R2,-1.25,1.95,60,5,true);yield;t();yield}
    tier(R1,-1.35,1.75,36,6,false)();yield;

    /* benches of slickrock stepping down the swell: each follows one height round the hill, a low face and a flat back */
    const alAt=(ac,Lv)=>{let a=-50,b=0;for(let i=0;i<16;i++){const m=(a+b)/2;if(crestH(ac)*faceOf(m)<Lv)a=m;else b=m}return(a+b)/2};
    const PRO=[[-1.0,-.6],[-.62,.04],[-.30,.55],[-.14,.92],[.22,1],[1.5,1],[3.0,-.35]];
    const shelf=(Lv,hh,ac0,ac1,nu,sd)=>{rk.own();
      const em=lay(rk,(i,j)=>{const ac=mix(ac0,ac1,i),al=alAt(ac,Lv)+1.3*(ridge(ac*.11+Lv,sd,3)-.5)*2,c=fromCrest(al,ac),jj=Math.round(j*6);
        const e=smooth(i/.08)*smooth((1-i)/.08)*smooth((crestH(ac)-Lv-.5)/1.6)*smooth((Math.hypot(c[0]-BOWL[0],c[1]-BOWL[1])-R2-10.5)/3)*smooth((keep(c[0],c[1])-.8)/.2);
        const h=hh*(.55+.9*ridge(ac*.07+Lv*3,sd+2,2))*e,[o,yk]=PRO[jj],q=fromCrest(al+o,ac),g=H0(q[0],q[1]),y0=H0(c[0],c[1]);
        const w=k.at(q[0],q[1],jj===0||jj===6?g+yk:Math.max(g-.4,y0+yk*h-.05));return[w.x,w.y,w.z]},nu,6),col=(X,Y)=>rockCol(Y,sd);em(0,4,col,{v:.6});em(4,6,col,{v:.1})};
    shelf(1.5,.7,-30,96,54,71);shelf(3.3,.85,-27,96,52,72);yield;shelf(5.2,.95,-23,96,50,73);shelf(7.1,.85,-19,96,48,74);yield;shelf(9.0,.7,-14,96,46,75);yield;

    /* the ledge that keeps the office out of sight until the wagon is nearly there, its steps, and what has fallen from it */
    rk.on(99.3,6.05,-.5);
    crag(rk,{H:1.45,rx:3.55,rz:4.7,p:4.2,seed:3,taper:.03,led:.13,lump:.11,cap:.11,seg:40,rows:8,v:.7});
    crag(rk,{x:-.24,z:-.1,y0:1.30,H:1.05,rx:3.2,rz:4.3,p:4.6,seed:5,taper:.02,led:.12,lump:.12,cap:.12,seg:40,rows:7,v:.7,yw:.4});
    crag(rk,{x:-.36,z:.08,y0:2.22,H:.83,rx:3.38,rz:4.5,p:4.8,seed:6,taper:.03,led:.08,lump:.10,cap:.17,seg:40,rows:7,v:.7,yw:.9});yield;
    rk.on(94.2,8.6,-.5);crag(rk,{H:1.7,rx:2.9,rz:2.7,p:3.8,seed:8,taper:.06,led:.2,lump:.1,cap:.12,seg:26,rows:12,v:.5});
    rk.on(100.4,11.9,-.5);crag(rk,{H:1.9,rx:2.4,rz:3.6,p:3.8,seed:9,taper:.06,led:.2,lump:.1,cap:.12,seg:26,rows:12,v:.5});
    k.reseed(4201);
    for(const[s,u,r,h]of[[92.4,5.0,.55,.45],[96.0,3.0,.36,.3],[105.2,5.9,.62,.5],[105.9,9.6,.9,.7],[90.9,10.8,.8,.62],[98.9,2.95,.26,.22],[106.9,12.6,.55,.42],[93.6,3.6,.26,.2]]){
      rk.on(s,u,-.14,rr(0,3));crag(rk,{H:h,rx:r,rz:r*rr(.6,.95),p:3.8,seed:50+s,led:.03,lump:.22,cap:.28,seg:8,rows:4,flat:true,v:.25})}
    yield;

    /* far on the left: a tower with a spire beside it, and a table mountain behind them. Each on its cone of fallen stone */
    rk.on(356,-66,-2,.5);crag(rk,{H:37,rx:17,rz:11,p:2.7,seed:61,taper:.10,led:.9,lump:.17,flute:.22,cap:.05,seg:34,rows:22,skirt:1.9,sk:.5,v:.75,tint:.97});yield;
    crag(rk,{x:-3.5,z:1,y0:35.5,H:9.5,rx:8.5,rz:6.2,p:2.6,seed:64,taper:.12,led:.8,lump:.2,flute:.2,cap:.07,seg:26,rows:10,v:.75,tint:.97,yw:-2});
    rk.on(332,-40,-2,1.1);crag(rk,{H:33,rx:4.3,rz:3.4,p:2.3,seed:62,taper:.52,led:.75,lump:.30,flute:.25,cap:.10,seg:18,rows:20,skirt:1.9,sk:.40,v:.75,tint:.97});yield;
    rk.on(470,-150,-2,-.3);crag(rk,{H:40,rx:30,rz:19,p:3.2,seed:63,taper:.06,led:1.1,lump:.14,flute:.2,cap:.05,seg:34,rows:17,skirt:1.2,sk:.5,v:.75,tint:.93});yield;
    k.put(rk,rockM);yield;

    /* ---- cloth and leaves share one material: the flag flies down the wind, the bushes and the juniper stir in it ---- */
    const FH=1.62,FL=FH*1.9,PH=8.4;
    const flagT=k.canvas(1024,540,(x,W,Hh)=>{                      // the Stars and Stripes: 13 stripes, a canton of 7 stripes by 2/5 of the fly, 50 stars in nine rows of 6 and 5
      x.fillStyle='#ffffff';x.fillRect(0,0,W,Hh);x.fillStyle='#B22234';for(let i=0;i<13;i+=2)x.fillRect(0,Math.round(i*Hh/13),W,Math.round((i+1)*Hh/13)-Math.round(i*Hh/13));
      const cw=.4*W,ch=Math.round(7*Hh/13);x.fillStyle='#3C3B6E';x.fillRect(0,0,cw,ch);x.fillStyle='#ffffff';
      const R=.0308*Hh,star=(cx,cy)=>{x.beginPath();for(let i=0;i<10;i++){const a=-1.5708+i*.62832,r=i%2?R*.382:R;x[i?'lineTo':'moveTo'](cx+Math.cos(a)*r,cy+Math.sin(a)*r)}x.closePath();x.fill()};
      for(let r=1;r<=9;r++)for(let c=1;c<=11;c++)if((r+c)%2===0)star(c*cw/12,r*ch/10)});
    const leafM=k.material({tex:flagT,thin:.5,uniforms:{uFly:FL,uGale:0},
      wind:`if(v>.004){float x=v, ph=uT*(5.4+uGale)-x*10.5, a=(.035+.27*x)*x*(1.+.3*uGale);
          float y1=sin(ph)+.45*sin(ph*1.7+1.3+w.y*1.6)+.30*sin(uT*2.1-x*4.2+w.y*.9), dy=-10.5*cos(ph)-8.0*cos(ph*1.7+1.3+w.y*1.6)-1.26*cos(uT*2.1-x*4.2+w.y*.9);
          vec3 al=vec3(uWind.x,0.,uWind.y), side=vec3(-uWind.y,0.,uWind.x);
          w.xyz+=side*a*y1; w.y-=x*x*(.20+.08*sin(uT*.7))*(1.-.4*uGale);
          n=normalize(side-al*(a*dy/uFly));}
        else w.xyz+=gust(w.xyz,seed)*sway*(1.+uGale);`});
    {const fp=k.on(FLAG[0],FLAG[1],0),wn=Math.hypot(.5,.2),ax=.5/wn,az=.2/wn,fb=new Bench;fb.own();fb.vary=0;
      fb.sheet((i,j)=>[fp.x+ax*(.07+FL*i),fp.y+PH-.16-FH*j,fp.z+az*(.07+FL*i)],36,12,[1,1,1],{uv:[0,1,1,0],v:(i,j)=>i});
      k.put(fb,leafM,{shadow:false});}
    yield;

    /* sagebrush: woody stems fanning out of the ground, silver-green blades standing up along them, shaded together as one round bush */
    const SAGE=L('#8fa083',.72),SAGE2=L('#b7c4a2',.74),SAGED=L('#4c5844',.70),TWIG=L('#7d6a58',.75),STALK=L('#c3b182',.8);
    const sage=(b,R,H,stems,blades,bw)=>{const q0=v3();
      for(let i=0;i<stems;i++){const a=i*2.39996+rr(-.3,.3),le=(.25+.75*Math.sqrt((i+.5)/stems)),lean=le*.95,l=H*rr(.85,1.12)*(1.12-.30*le),dx=Math.cos(a)*Math.sin(lean)*R/H*1.05,dz=Math.sin(a)*Math.sin(lean)*R/H*1.05,dy=Math.cos(lean*.8);
        const at=t=>v3(dx*l*(.35*t+.65*t*t),dy*l*t,dz*l*(.35*t+.65*t*t)),e=at(1),m=at(.5),w=.012;
        b.tri(v3(-w,0,w),v3(w,0,-w),m,TWIG,{sway:(X,Y)=>Y*.4});b.tri(v3(m.x-w,m.y,m.z),v3(m.x+w,m.y,m.z),e,TWIG,{sway:(X,Y)=>Y*.5});
        for(let j=0;j<blades;j++){const t=mix(.30,1,(j+rr(.1,.9))/blades),p=at(t),aa=rr(0,6.28),o=rr(.35,.8),L_=bw*rr(2.4,3.8),d=v3(dx*.8+Math.cos(aa)*o,1.0,dz*.8+Math.sin(aa)*o).normalize(),sd=v3(-Math.sin(aa+.6),0,Math.cos(aa+.6)).multiplyScalar(bw*.5);
          const n=v3(p.x/R*.9,.55+p.y/H*.4,p.z/R*.9).normalize(),c=mix(SAGED,mix(SAGE,SAGE2,rr(0,1)),clamp(.12+.95*t)),tp=p.clone().addScaledVector(d,L_),mid=p.clone().addScaledVector(d,L_*.45);
          b.tri(mid.clone().add(sd),mid.clone().sub(sd),tp,c,{mat:'leaf',sway:.3+.5*t,v:rnd(),ao:.45+.55*t},n,n,n);b.tri(mid.clone().sub(sd),mid.clone().add(sd),p,c,{mat:'leaf',sway:.3+.4*t,v:rnd(),ao:.4+.5*t},n,n,n)}}};
    const near=new Bench;near.own();near.vary=0;k.reseed(4300);sage(near,.62,.72,11,6,.056);
    for(let i=0;i<5;i++){const a=rr(0,6.28),x=Math.cos(a)*.12,z=Math.sin(a)*.12;near.tri(v3(x-.010,.4,z),v3(x+.010,.4,z+.008),v3(x*3.2,rr(.95,1.15),z*3.2),STALK,{sway:(X,Y)=>Y*.5})}
    const farB=new Bench;farB.own();farB.vary=0;sage(farB,.62,.56,6,2,.14);
    k.reseed(4311);
    const free=(s,u)=>Math.abs(u)>2.7&&far(s,u)&&padD(s,u)>6.8&&onPath(s,u)>1.4&&rise(s,u)<.6&&!(s>89&&s<122&&u>2.4&&u<15)&&!(s>95&&s<112&&u<-2&&u>-8)&&Math.hypot(s-FLAG[0],u-FLAG[1])>1.2;
    const A_=[],B_=[];
    for(let i=0;i<1500&&A_.length<36;i++){const s=rr(58,136),u=rr(-30,30);if(!free(s,u)||wave(s*.09+u*.13,71)<.34)continue;A_.push({s,u,k:rr(.65,1.2),turn:rr(0,6.28),seed:rnd(),col:[rr(.88,1.1),rr(.9,1.1),rr(.85,1.05)]})}
    for(let i=0;i<5000&&B_.length<172;i++){const s=rr(44,380),u=rr(-160,150);if(!free(s,u)||(Math.abs(u)<30&&s>58&&s<136)||wave(s*.045+u*.06,73)<.38)continue;B_.push({s,u,k:rr(.9,1.9),turn:rr(0,6.28),seed:rnd(),col:[rr(.85,1.1),rr(.9,1.1),rr(.8,1.05)]})}
    k.scatter(near,A_,k.foliage,{reach:1});k.scatter(farB,B_,k.foliage,{reach:1,crease:false});yield;

    /* dry grass by the rails */
    {const gb=new Bench;gb.own();gb.vary=0;const STRAW=L('#d6bc86',.8),STRAW2=L('#b99a62',.7);k.reseed(4409);
      for(let i=0;i<9;i++){const a=rr(0,6.28),l=rr(.25,.5),o=rr(.10,.3),w=.012,c=Math.cos(a),s=Math.sin(a);
        gb.tri(v3(-s*w,0,c*w),v3(s*w,0,-c*w),v3(c*o,l,s*o),(x,y)=>mix(STRAW2,STRAW,clamp(y/.3)),{sway:(x,y)=>y*1.6});}
      const G=[];for(let i=0;i<1400&&G.length<150;i++){const s=rr(60,132),u=(rnd()<.5?-1:1)*rr(2.5,13);if(!free(s,u))continue;G.push({s,u,k:rr(.8,1.5),turn:rr(0,6.28),seed:rnd()})}
      k.scatter(gb,G,leafM,{reach:1,shadow:false});}
    yield;

    /* ---- the juniper: several twisted stems from one root, grey shreds of bark, a dead silver limb, and a close olive crown that starts low and ends in tufts ---- */
    const jw=new Bench,jf=new Bench;jw.vary=0;jf.vary=0;
    const BARK=L('#8a7a6c',.8),BARK2=L('#5d4d42',.75),SILVER=L('#c4bdb2',.82),SILVER2=L('#8f867b',.8),JG=L('#94a05a',.74),JGD=L('#56643a',.80);
    const juniper=function*(s,u,z,sd,full){k.reseed(sd);jw.on(s,u,-.15,full?2.2:rr(0,6));jf.m.copy(jw.m);
      /* a limb is one skin drawn along a curve, ribbed and turning, so that no joint shows */
      const limb=(Q,r0,r1,nv,ca=BARK,cb_=BARK2,rib=.17)=>{const n=Q.length-1,P=t=>{const x=clamp(t)*n,i=Math.min(n-1,Math.floor(x)),f=x-i,g=m=>Q[clamp(m,0,n)];return[0,1,2].map(c=>z*.5*(2*g(i)[c]+(g(i+1)[c]-g(i-1)[c])*f+(2*g(i-1)[c]-5*g(i)[c]+4*g(i+1)[c]-g(i+2)[c])*f*f+(3*g(i)[c]-g(i-1)[c]-3*g(i+1)[c]+g(i+2)[c])*f*f*f))};
        const nu=full?12:6,tw=2.6;
        lay(jw,(i,j)=>{const p=P(j),q=P(j+.02),o=P(j-.02),D=v3(q[0]-o[0],q[1]-o[1],q[2]-o[2]).normalize(),X=v3(0,0,1).cross(D).normalize(),Y=v3().crossVectors(D,X),th=-i*TAU,r=mix(r0,r1,Math.pow(j,.8))*z*(1+rib*Math.sin(3*th+j*tw*3)+rib*.5*Math.sin(5*th-j*tw*2+1));
          return[p[0]+(X.x*Math.cos(th)+Y.x*Math.sin(th))*r,p[1]+(X.y*Math.cos(th)+Y.y*Math.sin(th))*r,p[2]+(X.z*Math.cos(th)+Y.z*Math.sin(th))*r]},nu,nv,true)(0,nv,(x,y,zz)=>mix(cb_,ca,clamp(.15+1.1*wave(Math.atan2(zz,x)*3.1+y*2.2/z,sd))),{mat:'bark'})};
      const nv=full?12:5;
      limb([[0,-.1,0],[.10,.35,.05],[.30,.80,-.04],[.22,1.25,.10],[.45,1.9,.18],[.30,2.7,.05]],.40,.07,nv+4);
      limb([[.12,.0,.10],[.42,.40,.22],[.72,.85,.30],[1.10,1.25,.22],[1.40,1.9,.30]],.25,.06,nv);
      limb([[-.05,.0,.08],[-.34,.42,.28],[-.42,.95,.50],[-.86,1.35,.55],[-1.05,2.0,.72]],.23,.06,nv);
      limb([[.05,.0,-.12],[.18,.45,-.42],[.55,.95,-.70],[.62,1.5,-1.02],[.85,2.0,-1.10]],.21,.05,nv);
      limb([[-.10,.05,-.02],[-.52,.36,-.16],[-1.05,.95,-.30],[-1.55,1.15,-.22],[-1.95,1.75,-.36],[-2.35,2.35,-.30]],.15,.012,nv+2,SILVER,SILVER2,.10);      // the dead limb
      if(full){limb([[-1.45,1.10,-.24],[-1.62,1.55,-.50],[-1.60,1.95,-.80],[-1.80,2.3,-.95]],.05,.008,6,SILVER,SILVER2,.05);limb([[-.80,.68,-.24],[-1.20,.72,-.60],[-1.65,.98,-.80]],.045,.008,5,SILVER,SILVER2,.05)}
      yield;let done=0;
      /* the crown: a dark heart, and over it hundreds of short sprays that point up and out, lit together as one mass */
      const M=[[.35,2.72,.05,.74],[1.30,2.05,.28,.70],[-.95,2.12,.72,.68],[.85,2.08,-1.05,.70],[.55,2.10,.85,.62],[-.30,2.40,-.45,.70],[1.80,1.60,-.30,.52],[-1.05,1.52,1.10,.46],[1.05,1.45,1.02,.50],[.30,3.25,-.05,.46],[-.55,2.85,.30,.46],[1.05,2.70,-.35,.48],[-1.35,2.45,.15,.40],[1.85,2.25,.45,.42]];
      const C0=[.32*z,2.1*z,.05*z],n0=v3();
      for(const[x,y,zz,r]of full?M:M.slice(0,6)){const R=r*z,H=R*.86,cx=x*z,cy=y*z,cz=zz*z;
        const ton=t=>mix(JGD,JG,smooth(t));
        lay(jf,(i,j)=>{const th=-i*TAU,ph=mix(-1.35,1.5708,j),q=.69+.10*Math.sin(3*th+x*7)+.06*Math.sin(5*th+ph*4);return[cx+Math.cos(th)*Math.cos(ph)*R*q,cy+Math.sin(ph)*H*q,cz+Math.sin(th)*Math.cos(ph)*R*q]},full?9:6,full?5:3,true)(0,full?5:3,(X,Y)=>ton((Y-cy)/H*.40+.34),{mat:'leaf',sway:.3,ao:(X,Y)=>clamp(.62+.34*(Y-cy)/H)});
        const n=full?Math.round(400*r):26,L_=(full?.140:.34)*z,W=(full?.044:.13)*z;
        for(let i=0;i<n;i++){const v=mix(-.86,1,(i+.5)/n),a=i*2.39996+rr(-.4,.4),c=Math.sqrt(1-v*v),q=rr(.66,1.06)*(1+.10*Math.sin(3*a+x*7)),N=v3(Math.cos(a)*c,v,Math.sin(a)*c),p=v3(cx+N.x*R*q,cy+N.y*H*q,cz+N.z*R*q);
          const d=v3(N.x*.75+rr(-.4,.4),.62+N.y*.5,N.z*.75+rr(-.4,.4)).normalize(),sd=v3(d.z,rr(-.3,.3),-d.x).normalize().multiplyScalar(W*rr(.7,1.2)),l=L_*rr(.7,1.35)*(v>.75?1.35:1),t=clamp((p.y-cy)/H*.5+.5);
          n0.set((p.x-C0[0])*.35/z+N.x*.8,N.y*.8+.30+(p.y-C0[1])*.25/z,(p.z-C0[2])*.35/z+N.z*.8).normalize();const nn=n0.clone(),k0=rr(.80,1.18),col=ton(.18+.85*t).map(q=>q*k0),o={mat:'leaf',sway:.35+.4*t,v:rnd(),ao:.62+.38*t};
          const tip=p.clone().addScaledVector(d,l),mid=p.clone().addScaledVector(d,l*.35),b0=p.clone().addScaledVector(d,-l*.3);
          jf.tri(mid.clone().add(sd),mid.clone().sub(sd),tip,col,o,nn,nn,nn);jf.tri(mid.clone().sub(sd),mid.clone().add(sd),b0,col,o,nn,nn,nn)}
        if(++done%2===0)yield}};
    yield* juniper(99,-7.7,1.3,4501,true);yield* juniper(127,17.5,.8,4502,false);yield* juniper(86,-22,.9,4503,false);yield* juniper(150,-38,1.0,4504,false);
    k.put(jw);k.put(jf,k.foliage);yield;

    /* ---- painted and made things: calm surfaces, and what is inside the office glows when its lights are on ---- */
    const cleanM=k.material({uniforms:{uOn:0},look:`if(v>.5)glow*=uOn;`});
    const glassM=k.material({transparent:true,look:'alpha=.07+.50*pow(1.-abs(dot(n,rd)),3.);metal=.9;col*=.45;'});
    /* this sun is warm and strong: the brand's white and its blue are laid a little cooler, so that they come out of the light as the kit has them */
    const cool=(c,q=1)=>[c[0]*COOL[0]*q,c[1]*COOL[1]*q,c[2]*COOL[2]*q];
    const W_=cool(P(BRAND.wall,.58)),S_=cool(P(BRAND.inner)),T_=BLUE,N_=L(BRAND.base,DARK),H_=cool(P(BRAND.line)),STEEL=L('#8c9199',.8),WOOD=L('#c0a07a',.8);

    /* the flag pole: a tapered white pole on a collar, a gilt ball, the halyard */
    const pb=new Bench;pb.vary=0;pb.on(FLAG[0],FLAG[1],0);
    pb.tube([0,-.2,0],[0,.14,0],.19,.19,16,STEEL);pb.tube([0,.14,0],[0,.2,0],.19,.10,16,STEEL);
    pb.tube([0,.2,0],[0,PH,0],.062,.036,14,L('#e6e7e6',.8),{metal:.25});pb.lathe([[PH,.036],[PH+.03,.06],[PH+.05,.03],[PH+.09,.075],[PH+.16,.085],[PH+.23,.06],[PH+.26,0]],12,L('#d8a83c',.9),{metal:.5});
    pb.tube([.075,1.25,0],[.075,1.33,0],.02,.02,8,STEEL);
    k.wire(pb.pt(.075,1.3,0),pb.pt(.05,PH-.1,0),.0,1,{r:.006,col:[.75,.75,.72]});
    k.smudge(FLAG[0],FLAG[1],.5,.5,.4);

    /* ---- the office ---- */
    const cb=new Bench,gb=new Bench;cb.vary=0;gb.vary=0;cb.on(OFFICE[0],OFFICE[1],0,OTURN);gb.m.copy(cb.m);
    const LX=3.3,DZ=1.6,F=.56,WT=3.05,TH=.12,WX0=-1.38,WX1=2.96,WY0=F+.55,WY1=F+2.18,DX0=-2.88,DX1=-1.84,DY1=WY1,IN={v:1,e:.44};
    for(const z of[-1.0,1.0])cb.box(0,.10,z,6.9,.26,.24,N_);                                            // skids
    cb.box(0,.33,0,6.44,.26,3.04,N_);cb.block(0,.51,0,6.6,.10,3.2,H_,{r:.02});                          // plinth, the floor's edge
    cb.cut([[-LX,F],[LX,F],[LX,WT],[-LX,WT]],DZ-TH,TH,W_,{},[[[WX0,WY0],[WX1,WY0],[WX1,WY1],[WX0,WY1]],[[DX0,F+.03],[DX1,F+.03],[DX1,DY1],[DX0,DY1]]]);
    cb.box(0,(F+WT)/2,-DZ+TH/2,2*LX,WT-F,TH,W_);for(const e of[-1,1])cb.box(e*(LX-TH/2),(F+WT)/2,0,TH,WT-F,2*DZ-2*TH,W_);
    for(const ex of[-1,1])for(const ez of[-1,1])cb.block(ex*(LX-.03),(F+WT)/2,ez*(DZ-.03),.10,WT-F,.10,H_,{r:.015});  // corner trims
    cb.box(0,WT+.11,0,2*LX+.5,.22,2*DZ+.6,W_);                                                          // the roof, its blue fascia, its dark edge line
    for(const e of[-1,1]){cb.box(0,WT+.11,e*(DZ+.3125),2*LX+.55,.23,.025,T_);cb.box(e*(LX+.2625),WT+.11,0,.025,.23,2*DZ+.6,T_)}
    cb.block(0,WT+.26,0,2*LX+.64,.08,2*DZ+.74,N_,{r:.02});
    for(const z of[-.53,.53])cb.box(LX+.002,(F+WT)/2,z,.006,WT-F,.02,H_);
    yield;
    /* the window: one wide opening, a bold blue frame, a single bar between the board and the desk, a sill that stands out */
    {const zc=DZ-.05,cx=(WX0+WX1)/2,cy=(WY0+WY1)/2,w=WX1-WX0,h=WY1-WY0,fr=.10;
      for(const y of[WY1-fr/2,WY0+fr/2])cb.block(cx,y,zc,w,fr,.14,T_,{r:.012});for(const x of[WX0+fr/2,WX1-fr/2])cb.block(x,cy,zc,fr,h-2*fr,.14,T_,{r:.012});
      cb.block(WX0+w*.665,cy,zc,.07,h-2*fr,.09,T_,{r:.01});
      cb.block(cx,WY0-.035,DZ+.06,w+.22,.07,.20,S_,{r:.015});
      gb.quad(v3(WX0+fr,WY0+fr,zc),v3(WX1-fr,WY0+fr,zc),v3(WX1-fr,WY1-fr,zc),v3(WX0+fr,WY1-fr,zc),L('#9db4c8',.5),{metal:.9})}
    /* the door: a blue leaf with a long pane, its frame, a pale bar to push, three dark steps */
    {const zc=DZ-.06,cx=(DX0+DX1)/2,w=DX1-DX0,y0=F+.03;
      cb.block(cx,DY1-.04,zc+.01,w,.08,.14,T_,{r:.012});for(const x of[DX0+.04,DX1-.04])cb.block(x,(y0+DY1-.08)/2,zc+.01,.08,DY1-.08-y0,.14,T_,{r:.012});
      for(const x of[DX0+.15,DX1-.15])cb.box(x,(y0+DY1-.08)/2,zc,.13,DY1-.08-y0,.05,T_);cb.box(cx,DY1-.15,zc,w-.16,.14,.05,T_);cb.box(cx,y0+.22,zc,w-.16,.44,.05,T_);
      gb.quad(v3(DX0+.21,y0+.44,zc),v3(DX1-.21,y0+.44,zc),v3(DX1-.21,DY1-.22,zc),v3(DX0+.21,DY1-.22,zc),L('#9db4c8',.5),{metal:.9});
      cb.tube([DX1-.15,F+.88,zc+.07],[DX1-.15,F+1.38,zc+.07],.022,.022,10,S_,{metal:.3});
      cb.box(cx,F-.01,DZ+.02,w+.1,.04,.10,N_);
      cb.block(cx,.22,DZ+.24,1.5,.68,.48,N_,{r:.02});cb.block(cx,.08,DZ+.64,1.5,.56,.34,N_,{r:.02});cb.block(cx,-.06,DZ+.96,1.5,.46,.32,N_,{r:.02})}
    yield;
    /* inside: the lining of the room, which glows when the lights are on */
    cb.box(0,(F+WT)/2,-DZ+TH+.012,2*LX-2*TH-.02,WT-F-.02,.02,S_,IN);for(const e of[-1,1])cb.box(e*(LX-TH-.012),(F+WT)/2,0,.02,WT-F-.02,2*DZ-2*TH-.05,S_,IN);
    cb.box(0,WT-.012,0,2*LX-2*TH-.02,.02,2*DZ-2*TH-.02,S_,{v:1,e:.5});cb.box(0,F+.006,0,2*LX-2*TH-.02,.012,2*DZ-2*TH-.02,H_,{v:1,e:.1});
    /* the planning board, large enough to read from the rails: four lanes, each under a bar of its own blue; white cards, and in the last lane the approved ones, blue with a tick */
    {const x0=-2.02,x1=.92,y0=F+.60,y1=F+2.13,z=-DZ+TH+.03,n=4,gap=.09,lw=(x1-x0-gap*(n+1))/n,ch=.31,pit=.375,fill=[3,2,3,2];
      cb.box((x0+x1)/2,(y0+y1)/2,z,x1-x0+.10,y1-y0+.10,.03,N_,{v:1,e:.4});cb.box((x0+x1)/2,(y0+y1)/2,z+.012,x1-x0,y1-y0,.03,W_,{v:1,e:.7});
      for(let i=0;i<n;i++){const cx=x0+gap+lw/2+i*(lw+gap),band=i===2?T_:cool(L(BRAND.bands[i],i?1:DARK)),top=y1-gap;
        cb.box(cx,(y0+top)/2+gap/2,z+.030,lw,top-y0-gap,.006,H_,{v:1,e:.62});cb.box(cx,top-.075,z+.036,lw,.15,.014,band,{v:1,e:.5});
        for(let j=0;j<fill[i];j++){const cy=top-.15-.07-ch/2-j*pit,done=i===n-1;
          cb.box(cx,cy,z+.044,lw-.10,ch,.022,done?T_:S_,{v:1,e:.8});
          if(done)for(const[a,b]of[[[-.10,.0],[-.03,-.075]],[[-.045,-.075],[.12,.085]]])cb.beam([cx+a[0],cy+a[1],z+.060],[cx+b[0],cy+b[1],z+.060],.012,.046,S_,{v:1,e:.6});
          else{cb.box(cx-.205,cy,z+.057,.045,ch-.10,.004,band,{v:1,e:.5});for(const[q,l]of[[.06,.30],[-.05,.20]])cb.box(cx-.13+l/2,cy+q,z+.057,l,.042,.004,H_,{v:1,e:.3})}}}}
    yield;
    /* a shelf of seven thick binders, one to each step from navy to near-white, a white label at the same height on every spine */
    {const x0=1.14,y=F+1.20,z=-DZ+TH+.18;cb.box(x0+.56,y-.025,z,1.24,.05,.32,N_,{v:1,e:.4});
      for(let i=0;i<7;i++){const c=i===3?T_:cool(L(BRAND.ramp[i],i<1?DARK:i>5?PAINT:1)),x=x0+.08+i*.16;cb.block(x,y+.28,z,.145,.56,.29,c,{v:1,e:.45,r:.01});cb.box(x,y+.20,z+.147,.08,.15,.006,S_,{v:1,e:.45})}}
    yield;
    /* the desk under the right of the window: the lamp, a stack of ledgers and the approval stamp */
    {const x0=.62,x1=2.86,zf=DZ-TH-.08,zb=zf-.78,top=F+.72,zc=(zf+zb)/2,q={v:1,e:.4};
      cb.block((x0+x1)/2,top-.03,zc,x1-x0,.06,zf-zb,S_,{v:1,e:.3,r:.012});
      for(const x of[x0+.06,x1-.06])for(const z of[zb+.06,zf-.06])cb.box(x,(F+top-.04)/2,z,.05,top-.04-F,.05,N_);
      /* the lamp: navy foot, arm and shade, white inside the shade, the bulb */
      const lx=2.72,lz=zc-.05;cb.lathe([[top,.13],[top+.025,.13],[top+.04,.04],[top+.06,.025]],16,N_,{x:lx,z:lz});
      cb.pipe([[lx,top+.05,lz],[lx+.03,top+.40,lz-.04],[lx-.12,top+.70,lz],[lx-.26,top+.74,lz+.03]],.017,8,N_);
      cb.tube([lx-.26,top+.80,lz+.03],[lx-.32,top+.58,lz+.06],.05,.19,20,N_,{cap:false});
      cb.tube([lx-.263,top+.786,lz+.032],[lx-.318,top+.590,lz+.059],.04,.178,20,S_,{cap:false,v:1,e:1.6});
      cb.lathe([[top+.58,0],[top+.59,.07],[top+.63,.085],[top+.67,.06]],12,BRAND.light,{x:lx-.315,z:lz+.058,v:1,e:6});
      /* ledgers lying in a stack: navy covers, white pages, a blue band round each */
      for(let i=0;i<4;i++){const y=top+i*.095,x=2.24+[0,.03,-.02,.02][i],zz=zc+.08,w=.50-i*.02,ry=[.0,.05,-.04,.07][i];
        cb.box(x,y+.012,zz,w,.018,.34,N_,{...q,ry});cb.box(x,y+.045,zz-.005,w-.03,.05,.32,S_,{...q,ry});cb.box(x,y+.078,zz,w,.018,.34,N_,{...q,ry});cb.box(x+.12,y+.045,zz+.002,.07,.086,.345,T_,{...q,ry})}
      /* the approval stamp: a blue block, a turned handle of wood */
      const sx=1.70,sz=zc+.12;cb.block(sx,top+.06,sz,.27,.12,.17,T_,{...q,r:.012});cb.box(sx,top+.006,sz,.36,.012,.26,N_,q);
      cb.lathe([[top+.12,.05],[top+.15,.055],[top+.18,.03],[top+.25,.028],[top+.29,.06],[top+.34,.078],[top+.40,.065],[top+.43,0]],14,WOOD,{x:sx,z:sz,...q});
      cb.lamp_=cb.pt(lx-.315,top+.54,lz+.06)}
    yield;
    /* outside: a bench against the wall under the window, dark iron and the wood of the place */
    {const bx=1.35,bz=DZ+.30;for(const x of[bx-.72,bx+.72]){cb.box(x,.225,bz,.05,.45,.40,N_);cb.box(x,.63,bz-.17,.05,.40,.05,N_,{rx:-.14})}
      for(const z of[-.13,0,.13])cb.block(bx,.465,bz+z,1.7,.035,.11,WOOD,{r:.01,mat:'wood'});for(const y of[.62,.77])cb.block(bx,y,bz-.185-(y-.62)*.14,1.7,.11,.03,WOOD,{r:.01,mat:'wood'})}
    k.put(cb,cleanM);k.put(gb,glassM,{order:4,shadow:false});

    /* slabs from the rails to the steps, and the letter box where they begin: blue on a dark post, its little flag red */
    {const sb=new Bench;sb.vary=0;const n=5,dir=Math.atan2(PATH1[1]-PATH0[1],PATH1[0]-PATH0[0]);
      for(let i=0;i<n;i++){const t=i/(n-1),s=mix(PATH0[0],PATH1[0],t),u=mix(PATH0[1],PATH1[1],t);sb.on(s,u,0,dir);sb.box(0,.0,0,.62,.09,.62,L('#c9c2b6',.8))}
      {const p=cb.pt(-1.18,0,DZ+1.10),[ws,wu]=k.where(p.x,p.z);sb.on(ws,wu,-.27,OTURN+.30)}
      sb.box(0,.56,0,.09,1.2,.09,N_);sb.box(0,1.17,.02,.20,.03,.52,N_);
      sb.box(0,1.265,.02,.19,.16,.50,T_);
      sb.sheet((i,j)=>{const a=Math.PI*i;return[-.095*Math.cos(a),1.345+.095*Math.sin(a),.02+(j-.5)*.50]},10,1,T_);
      for(const z of[-.23,.27]){const Q=[];for(let i=0;i<=10;i++){const a=Math.PI*i/10;Q.push([-.095*Math.cos(a),1.345+.095*Math.sin(a)])}sb.cut(Q,z,.0,T_)}
      sb.box(.105,1.36,.10,.012,.15,.035,L('#b3262b'));sb.box(.105,1.455,.13,.012,.05,.10,L('#b3262b'));
      sb.box(0,1.30,.275,.05,.02,.012,STEEL);
      k.put(sb,cleanM)}
    yield;

    k.sign('Utah',{s:91.5,u:3.35});yield;

    /* ---- the hawk: broad fingered wings, a fan of a tail, turning on the warm air over the scoop ---- */
    const hb=new Bench;hb.own();hb.vary=0;
    {const HB=L('#4a392b',.8),HP=L('#c9b79c',.8),HT=L('#a8552f',.85),HD=L('#241c16',.8),Z=1.9,dih=x=>Math.abs(x)*.13;
      hb.tube([0,0,-.34*Z],[0,-.01*Z,.06*Z],.035*Z,.085*Z,8,HB,{cap:false});hb.tube([0,-.01*Z,.06*Z],[0,0,.34*Z],.085*Z,.03*Z,8,HP,{cap:false});hb.tube([0,0,-.34*Z],[0,-.01,-.45*Z],.035*Z,.004,6,HD);
      for(let i=0;i<5;i++){const a=(i-2.5)*.19,b2=(i-1.5)*.19;hb.tri(v3(0,0,.26*Z),v3(Math.sin(a)*.42*Z,0,(.26+Math.cos(a)*.42)*Z),v3(Math.sin(b2)*.42*Z,0,(.26+Math.cos(b2)*.42)*Z),HT)}
      for(const e of[-1,1]){const Q=(x,z)=>v3(e*x*Z,dih(x*Z),z*Z);
        hb.quad(Q(.06,-.22),Q(.06,.20),Q(.62,.22),Q(.62,-.20),HB);hb.quad(Q(.06,.02),Q(.06,.20),Q(.62,.22),Q(.62,.04),HP,{k:.8});
        hb.quad(Q(.62,-.20),Q(.62,.22),Q(.98,.17),Q(.98,-.13),HB);
        for(let i=0;i<5;i++){const z0=-.13+i*.06,a=-.42+i*.16;hb.tri(Q(.98,z0),Q(.98,z0+.055),Q(.98+.34*Math.cos(a),z0+.03+.34*Math.sin(a)),HD)}}}
    const hawk=k.put(hb,k.solid,{shadow:false,mirror:false});hawk.frustumCulled=false;
    yield;

    /* ---- light: the lamp on the desk, and what the stop sets going ---- */
    const lampP=cb.lamp_,desk=k.lamp(lampP,0,0,BRAND.light,0),halo=k.glow(lampP,.5,BRAND.light,0,{live:true});
    let on=0,gale=0;const _a=v3(),_b=v3();
    return{update(dt,clock,ride){
      const want=ride.s>REST-2.6&&ride.s<REST+3?1:0;on=ride.still?want:on+(want-on)*(1-Math.exp(-dt*(want?1.6:.8)));
      const fl=on*(on<.98?.85+.15*Math.sin(clock*31):1);
      cleanM.own.uOn.value=fl;desk.c.set(...BRAND.light).multiplyScalar(9*fl);halo.c=BRAND.light.map(c=>c*3.2*fl);
      /* a gust as the wagon comes to rest */
      const g=ride.still?0:Math.exp(-Math.pow((ride.s-REST+.8)/1.6,2))*Math.min(1,Math.abs(ride.v||0)*.6+.25);gale+=(g-gale)*(1-Math.exp(-dt*1.2));leafM.own.uGale.value=gale;
      /* the hawk's circle */
      const th=clock*.26+2.2,R=15,cs=192+R*Math.cos(th),cu=60+R*Math.sin(th),y=34+1.6*Math.sin(clock*.11);
      _a.copy(k.at(cs,cu,y));_b.copy(k.at(192+R*Math.cos(th+.05),60+R*Math.sin(th+.05),y));
      hawk.position.copy(_a);hawk.rotation.set(0,Math.atan2(-(_b.x-_a.x),-(_b.z-_a.z)),-.36,'YXZ');
    }};
  }
});
}
