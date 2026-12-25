/* Miami, United States, in the afterglow of a hot day. Collab Map.
   The wagon comes out of the sea fog on a low causeway over the turquoise bay. The sun is low behind its left shoulder, so everything ahead
   stands in the last warm light under a sky that goes from dusty blue to rose. To the left the open bay, a moored sloop, a pelican on a piling
   and the towers of downtown across the water. To the right a spit of pale sand with a painted lifeguard tower, the Stars and Stripes and
   coconut palms; behind it, where the rails reach the island, two Art Deco hotels with their neon just coming on, royal palms before them.
   At the stop the eye rises a little and turns up an avenue of low stores: the city as the map. In front, the field team's van (door open,
   boxes, a map spread on the bonnet). A line of lime light leaves that map, lands on the street and follows the streets, round the corners of
   the blocks, to each map pin; it draws itself while the wagon arrives, and then a pin comes on over every store out to the horizon.
   Thunderheads stand behind the avenue, lit from inside now and then: the rain the wagon rides into next. */

/* ---- the colours of the project: Collab Map, from its checked kit (lime on near-black, state colours for the pins). Whoever changes the brand changes only these ---- */
const BRAND={
  route:'#cbff47',      // the line of light that runs along the streets, the collar of the pin in hand, and the route drawn on the paper map
  pin:'#f59e0b',        // the pin in hand (pending), and a quarter of the others
  visited:'#22c55e',    // the pins already visited: about half of them
  planned:'#3b82f6',    // one or two pins still ahead
  follow:'#8b5cf6',     // and one to come back to
  collar:'#0a0a0a',     // the edge and the dot of every pin, and the rings of the stops on the paper map
  vanBody:'#fafaf8',    // the van's paint
  vanStripe:'#cbff47',  // the stripe along the van's side and on its sliding door
  vanTrim:'#111111',    // bumpers, sills, tyres, grille
  mapPaper:'#111111',   // the sheet on the bonnet (a dark print reads on a pale bonnet)
  mapStreet:'#4b5563'   // its streets and folds
};
/* ---- the colours of the place ---- */
const CORAL=[2.1,.17,.20], AQUA=[.10,1.45,1.50];                 // neon
const SEA=-.3, AZ=.57;                                           // the bay lies 30 cm under the rails; the avenue leaves the stop 33 degrees to the right of them
const shoreS=u=>99-6*smooth((u-16)/30);                              // where the island's beach meets the bay, by distance from the rails
const paved=(s,u)=>smooth((u-2)/3)*smooth((s-shoreS(u)-9.5)/3);  // 1 on the paved island, 0 on sand, banks and water
const groundY=(s,u)=>{
  const bank=1-smooth((Math.abs(u)-3.4)/4.6); let y=-2.6+2.62*bank;                         // the causeway
  const m=smooth((u+1.5)/4);
  if(m>0){const d=s-shoreS(u),b=-2.6+2.62*smooth((d+12)/15)+.26*Math.exp(-Math.pow((d-6.5)/4,2))*smooth((u-4)/5);y=Math.max(y,mix(-2.6,b,m))}   // the beach and the island
  return y};
/* the skyline for the painted horizon */
const towers=(a,a0,a1,n,seed,lo,hi)=>{
  if(a<a0||a>a1)return .003; const x=(a-a0)/(a1-a0)*n,i=Math.floor(x),f=x-i,r=wave(i,seed),r2=wave(i,seed+5),r3=wave(i,seed+9);
  const env=Math.pow(Math.sin(Math.PI*(a-a0)/(a1-a0)),.55),wd=.56+.36*r2; let h=mix(lo,hi,r*r)*(.35+.65*env);
  if(f>wd)return .003+.2*h*(r3>.45?1:0);                         // a gap, or a low podium between two towers
  const g=f/wd; if(r2>.45&&(g<.2||g>.8))h*=.86; if(r>.7&&Math.abs(g-.5)<.06)h*=1.12;   // a setback crown, a mast
  return h};

const PHONE=typeof innerWidth==='number'&&(innerWidth<768||innerWidth/innerHeight<=.95);   // the engine takes one height of eye for both shapes of screen: a phone needs its own

place('miami',{
  track:{stop:100,in:40,bends:[[5,.011,.3]],poles:false},        // the fog is left a little earlier than usual, so that the wide view is clear
  grade:[
    {s:42, zen:L('#3e6db3',.62),mid:L('#f7ba8a',.6),hor:L('#d3a29e',.58),glow:[.9,.42,.2],az:-2.25,elev:.060,sun:[1.6,.9,.5],amb:L('#8f90b6',.54),bounce:L('#4a9a9c',.36),
      stars:0,haze:.0008,mist:.0018,night:.25,exp:1.02,brine:L('#16a9b2',1.7),floor:L('#84e6d4',1.5),cloud:L('#f6b3a0',.6),clouds:.35,sat:1.08,vig:.46},
    {s:100,elev:.036,sun:[1.3,.66,.33],zen:L('#2f5699',.60),mid:L('#ea9f8c',.53),night:.45,exp:1.05,stars:.06},
    {s:150,elev:.012,sun:[.7,.3,.15],zen:L('#213f7a',.55),night:.66,exp:1.08,stars:.2}
  ],
  sky:{disc:.9,horizon:{glow:[1.6,1.05,.6],layers:[
    {h:a=>towers(a,-.04,1.25,50,7,.024,.098),col:L('#8d86a6',1.3),haze:.66,relief:.2,lights:[.40,340,.9,.3]},                                        // the high-rises beyond the island
    {h:a=>Math.max(towers(a,-.70,-.05,34,3,.016,.07),a<0?towers(a,-.86,-.22,24,11,.01,.04):.003),col:L('#6f7396',1.2),haze:.5,relief:.25,lights:[.45,320,1.1,.35]}]}},
  water:{level:SEA,ripple:1.1,wake:.25,matte:.7},
  land:{height:groundY,
    col:(s,u,y)=>{const isl=paved(s,u),
      sand=mix(L('#e3cc9c',1.9),L('#f0dcb0',2.0),wave(s*.21+u*.13,4)*.6+wave(u*.37-s*.11,8)*.4),
      c=mix(sand,L('#474557',.9),isl);
      return[c[0],c[1],c[2],isl*.09+(1-isl)*.8*smooth((SEA+.32-y)/.3)]},
    rough:(s,u)=>mix(.5,.2,paved(s,u)),surf:.1,sparkle:.14,mirror:false,bedCol:[.2,.185,.17]},
  wind:[-1,.12,.8],
  look:{aim:[133.7,21.6],aimNarrow:[133,18.6],side:[.5,0],horizon:[.02,.70],reach:[.75,.62],dim:[.44,.5],eye:PHONE?3.0:3.8,views:{
    place:{aim:[118.2,11.4],aimNarrow:[175,27.6],side:[.38,0],horizon:[-.16,.05],dim:[.6,.62],eye:PHONE?3.4:1.78},       // the bay, the skyline, the hotels, the tower and the flag
    project:{},                                                                                                        // a little higher, up the avenue: the van, the pins and the route on the street
    leave:{eye:1.78,horizon:[-.12,.3]}}},
  sound:{wind:[480,.11],bed:[{type:'low',f:240,q:.5,g:.045,breath:[.1,.03]},{type:'band',f:3400,q:2.2,g:.004,breath:[.45,.003]}],
    calls:[{notes:[[72,0,1.9,.03,44]],every:[16,34],type:'sine',vary:.15}],wash:.4},
  *build(k){
    const {T,Bench,C,v3,rr,rnd,TAU}=k, PI=Math.PI, hex=h=>L(h);
    k.sign('Miami',{s:108,u:-3.3,lamp:1.2});yield;

    /* ---- rulers. The avenue has its own straight one: t metres along it from the stop, w to its right ---- */
    const TH=k.head(100)+AZ, O=k.at(100,0,0), fx=Math.sin(TH), fz=-Math.cos(TH), rx=Math.cos(TH), rz=Math.sin(TH), G0=.02;
    const av=(t,w,y=G0)=>v3(O.x+fx*t+rx*w,y,O.z+fz*t+rz*w);
    const onAv=(b,t,w,y=G0,turn=0)=>{b.m.makeRotationY(-(TH+turn)).setPosition(av(t,w,y));return b};
    const bench=()=>{const b=new Bench;b.vary=0;return b};

    const BLOCKS=[[46,1],[76,1],[76,-1],[106,1],[106,-1],[136,1],[136,-1],[166,1],[166,-1]];   // where a block of stores begins along the avenue, and its side: a street every 30 m
    /* ---- joinery: walls, slabs and boards on any outline ---- */
    const sub=(b,x,y,z,ry,fn)=>{const keep=b.m.clone();b.m.multiply(new T.Matrix4().makeRotationY(ry).setPosition(x,y,z));fn();b.m.copy(keep)};
    const arc=(P,cx,cz,R,a0,a1,n)=>{for(let i=0;i<=n;i++){const a=a0+(a1-a0)*i/n;P.push([cx+R*Math.cos(a),cz+R*Math.sin(a),Math.cos(a),Math.sin(a),1])}};
    // the footprint of a building: front at z=0, back at z=-D, the two front corners rounded; e grows it outwards
    const planOf=(W,D,Rl,Rr,e=0,n=10)=>{const P=[[-W/2-e,-D,0,0,0]];arc(P,-W/2+Rl,-Rl,Rl+e,PI,PI/2,n);arc(P,W/2-Rr,-Rr,Rr+e,PI/2,0,n);P.push([W/2+e,-D,0,0,0]);return P};
    const wall=(b,P,y0,y1,col,o={},i0=0,i1=P.length-1)=>{for(let i=i0;i<i1;i++){const A=P[i],B=P[i+1],a=v3(A[0],y0,A[1]),c=v3(B[0],y0,B[1]),d=v3(B[0],y1,B[1]),e=v3(A[0],y1,A[1]);
      if(A[4]&&B[4]){const na=v3(A[2],0,A[3]),nb=v3(B[2],0,B[3]);b.tri(a,c,d,col,o,na,nb,nb);b.tri(a,d,e,col,o,na,nb,na)}else b.quad(a,c,d,e,col,o)}};
    const cap=(b,P,y,col,o={})=>{const V=P.map(q=>new T.Vector2(q[0],q[1]));for(const[a,c,d]of T.ShapeUtils.triangulateShape(V,[]))b.tri(v3(V[a].x,y,V[a].y),v3(V[c].x,y,V[c].y),v3(V[d].x,y,V[d].y),col,o)};
    const slab=(b,P,y0,y1,col,o={})=>{wall(b,P,y0,y1,col,o);const A=P[P.length-1],B=P[0];b.quad(v3(A[0],y0,A[1]),v3(B[0],y0,B[1]),v3(B[0],y1,B[1]),v3(A[0],y1,A[1]),col,o);cap(b,P,y1,col,o);cap(b,P,y0,col,{...o,k:(o.k??1)*.7})};
    const rect=(x0,y0,x1,y1)=>[[x0,y0],[x1,y0],[x1,y1],[x0,y1]], ring=(x,y,r,m=18)=>Array.from({length:m},(_,i)=>[x+r*Math.cos(i/m*TAU),y+r*Math.sin(i/m*TAU)]);
    const ball=(b,x,y,z,ax,ay,az,col,o={},nu=10,nv=6)=>b.sheet((i,j)=>{const a=i*TAU,e=(j-.5)*PI;return[x+ax*Math.cos(e)*Math.cos(a),y+ay*Math.sin(e),z+az*Math.cos(e)*Math.sin(a)]},nu,nv,col,o);
    const tag=(b,n0,u,v)=>{if(!b.V)b.V=new Float32Array(b.cap*2).fill(-1);for(let i=n0;i<b.n;i++){b.V[i*2]=typeof u==='function'?u(b.P[i*3],b.P[i*3+1],b.P[i*3+2]):u;b.V[i*2+1]=v}};

    /* ---- the two pictures: the flag, and one sheet for the paper map, the awnings and the clipboard ---- */
    const flagT=k.canvas(950,500,(x,W,H)=>{
      for(let i=0;i<13;i++){x.fillStyle=i%2?'#ffffff':'#b22234';x.fillRect(0,Math.round(i*H/13),W,Math.round((i+1)*H/13)-Math.round(i*H/13))}
      x.fillStyle='#3c3b6e';x.fillRect(0,0,W*.4,Math.round(7*H/13));x.fillStyle='#ffffff';
      const E=H*7/130,Gx=W*.4/12,R=H*.0308;                                                    // nine rows of six and five: fifty stars
      for(let r=1;r<=9;r++)for(let c=1;c<=11;c++)if((r+c)%2===0){x.beginPath();for(let i=0;i<10;i++){const a=-PI/2+i*PI/5,q=i%2?R*.382:R;x.lineTo(c*Gx+q*Math.cos(a),r*E+q*Math.sin(a))}x.closePath();x.fill()}});
    const AT=(x,y,w,h)=>[x/1024,1-(y+h)/1024,(x+w)/1024,1-y/1024];
    const AWN=[['#e8705f','#f4ecdc'],['#3fb8b0','#f4ecdc'],['#f0bd4c','#f4ecdc'],['#ef8fa6','#f4ecdc']];
    const atlas=k.canvas(1024,1024,(x,W,H)=>{
      x.fillStyle='#8a8a8a';x.fillRect(0,0,W,H);
      const mw=640,mh=448;x.save();x.beginPath();x.rect(0,0,mw,mh);x.clip();x.fillStyle=BRAND.mapPaper;x.fillRect(0,0,mw,mh);
      x.save();x.translate(340,224);x.rotate(-.2);x.strokeStyle=BRAND.mapStreet;
      for(let i=-9;i<=9;i++){x.globalAlpha=i%3?.6:1;x.lineWidth=i%3?3:7;x.beginPath();x.moveTo(i*46,-420);x.lineTo(i*46,420);x.stroke();x.beginPath();x.moveTo(-520,i*38);x.lineTo(520,i*38);x.stroke()}
      x.globalAlpha=1;x.restore();
      x.fillStyle='#1d2f3b';x.beginPath();x.moveTo(0,0);x.lineTo(170,0);x.bezierCurveTo(120,130,215,260,130,mh);x.lineTo(0,mh);x.fill();                 // the bay
      x.save();x.translate(340,224);x.rotate(-.2);const R=[[-2,4],[-2,2],[0,2],[0,-1],[2,-1],[2,-3],[4,-3],[4,1],[6,1]].map(q=>[q[0]*46,q[1]*38]);
      x.lineJoin=x.lineCap='round';for(const[w,a]of[[26,.22],[11,1]]){x.globalAlpha=a;x.strokeStyle=BRAND.route;x.lineWidth=w;x.beginPath();R.forEach((q,i)=>i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1]));x.stroke()}
      x.globalAlpha=1;for(const[i,q]of R.entries()){x.fillStyle=BRAND.collar;x.beginPath();x.arc(q[0],q[1],13,0,7);x.fill();x.fillStyle=i<6?BRAND.visited:i===6?BRAND.pin:BRAND.planned;x.beginPath();x.arc(q[0],q[1],9,0,7);x.fill()}
      x.restore();
      x.strokeStyle='#d9d3c4';x.lineWidth=20;x.strokeRect(0,0,mw,mh);                                                                              // the white margin of a printed sheet
      for(let i=1;i<4;i++){x.fillStyle='rgba(0,0,0,.30)';x.fillRect(i*mw/4-2,0,3,mh);x.fillStyle='rgba(255,255,255,.16)';x.fillRect(i*mw/4+1,0,2,mh)}     // its folds
      x.fillStyle='rgba(0,0,0,.30)';x.fillRect(0,mh/2-2,mw,3);x.fillStyle='rgba(255,255,255,.16)';x.fillRect(0,mh/2+1,mw,2);x.restore();
      AWN.forEach(([a,c],n)=>{for(let i=0;i<8;i++){x.fillStyle=i%2?c:a;x.fillRect(n*176+i*20,480,20,128)}});                                        // awning cloth
      x.fillStyle='#f3f0e7';x.fillRect(720,480,144,192);x.fillStyle='#a3abb2';for(let i=0;i<9;i++){x.fillRect(752,512+i*17,92,3);x.fillRect(734,508+i*17,10,10)}
      x.strokeStyle='#39424a';x.lineWidth=4;x.beginPath();x.moveTo(740,664);x.lineTo(772,648);x.lineTo(800,660);x.lineTo(846,640);x.stroke();        // the clipboard's sheet
    });
    const M=k.material({tex:atlas});
    /* the route and its pins: the line is drawn as far as uDraw (metres along it), a pin appears as the line reaches it, the far pins appear in a wave */
    const routeM=k.material({uv:true,uniforms:{uDraw:0,uWave:0},look:`
      if(uv.x>=0.){ if(uv.y<.5){ if(uv.x>uDraw)discard; float hd=1.-smoothstep(0.,5.,uDraw-uv.x); glow=.82+1.0*hd+.35*pow(.5+.5*sin(uv.x*.16-uT*1.5),16.); }
        else if(hash(vec3(gl_FragCoord.xy,3.))>smoothstep(0.,4.,uDraw-uv.x)*1.05)discard; }
      else if(hash(vec3(gl_FragCoord.xy,3.))>smoothstep(0.,.1,uWave-seed)*1.05)discard;
      col*=.16;glow*=6.25;`});                                                                            // the brand's colours carry their own light: the pink dusk would turn lime to yellow and amber to lemon
    const spillM=k.material({uv:true,transparent:true,uniforms:{uDraw:0},look:`if(uv.x>uDraw)discard; float q_=1.-abs(uv.y*2.-1.); alpha=.30*q_*q_*q_; glow=.45;`});   // the light it throws on the street
    /* palm fronds: near the eye each is a comb of leaflets, far away the comb closes into one calm blade */
    const palmM=k.material({uv:true,thin:.32,wind:'w.xyz+=gust(w.xyz,seed)*sway*sway*.55;',look:`
      if(uv.x>=0.){float ax=abs(uv.y),open=1.-smoothstep(15.,44.,t),lf=fract(uv.x*20.-ax*1.9),px=fwidth(uv.x*20.-ax*1.9),gap=.56*smoothstep(.10,.75,ax);
        if(px<.6&&gap>px*1.2&&lf>1.-gap)discard;
        col*=mix(1.,.72+.56*lf,open)*(.78+.22*ax);}`});
    const flagM=k.material({tex:flagT,uniforms:{uFly:[-1,0,0],uLen:3.4},wind:`
      {float x=v*uLen,ph=x*2.5-uT*4.2+w.y*.9,ph2=x*4.4-uT*6.3-w.y*1.6,gs=.75+.25*sin(uT*.6+1.),a=.15*sin(ph)+.055*sin(ph2),d=.15*2.5*cos(ph)+.055*4.4*cos(ph2);
       w.xyz+=n*sway*a*gs; w.y-=sway*sway*(.2+.08*sin(uT*.8)); n=normalize(n-uFly*d*sway*gs);}`});
    yield;

    /* ---- an Art Deco hotel: rounded corners with a ribbon of glass under each eyebrow, a stepped pylon, portholes in the frieze, a porch ---- */
    const GLASS=hex('#16232e'), LIT=[1.0,.66,.36], SHOP=(y0,y1)=>(x,y)=>{const t=clamp((y-y0)/(y1-y0));return[mix(.40,1.05,t),mix(.21,.70,t),mix(.12,.40,t)]}, STONE=hex('#cfc6b6');
    function hotel(b,o){
      const {W,D,R,fl,wall:cw,trim:ct,acc:ca,neon:nA,neon2:nB,g=3.7,f=3.05,fr=1.4,sd=0}=o, H=g+f*fl, top=H+fr, n=10, pz=3.3, xl=-W/2+R, xr=W/2-R;
      const P=planOf(W,D,R,R,0,n), Pg=planOf(W,D,R,R,-.2,n);
      const sides=(Q,y0,y1,col,q)=>{wall(b,Q,y0,y1,col,q,0,n+1);wall(b,Q,y0,y1,col,q,n+2,2*n+3)};
      const pane=(x0,y0,x1,y1,lit,z=-.17)=>b.quad(v3(x0,y0,z),v3(x1,y0,z),v3(x1,y1,z),v3(x0,y1,z),lit?SHOP(y0,y1):GLASS,lit?{e:-lit,metal:-1}:{mat:'glass',metal:.7});
      sides(P,0,g+.95,cw);
      for(let i=0;i<fl;i++){const y=g+i*f, lit=(i+sd)%2===0;
        sides(P,y+2.45,i<fl-1?y+f+.95:top,cw);
        wall(b,P,y+.95,y+2.45,cw,{},0,1);wall(b,P,y+.95,y+2.45,cw,{},2*n+2,2*n+3);                    // the straight flanks
        for(const[a,z]of[[1,n+1],[n+2,2*n+2]])wall(b,Pg,y+.95,y+2.45,lit?LIT:GLASS,lit?{e:-.5,metal:-1}:{mat:'glass',metal:.7},a,z);   // glass round the corner
        for(const side of[-1,1])for(const a of[0,1/3,2/3,1]){const t=PI/2-side*PI/2*a;b.box(side*(W/2-R)+(R-.1)*Math.cos(t),y+1.7,-R+(R-.1)*Math.sin(t),.1,1.5,.24,ct,{ry:PI/2-t})}
        slab(b,planOf(W,R+1.5,R,R,.07,n),y+.86,y+.95,ct);                                             // sill course
        slab(b,planOf(W,R+1.5,R,R,.72,n),y+2.45,y+2.58,ct);                                           // eyebrow
      }
      const holes=[];
      for(const[xa,xb]of[[xl,-1.5],[1.5,xr]]){const m=.42,w=xb-xa-2*m,cx=(xa+xb)/2;
        holes.push(rect(xa+m,.95,xb-m,3.05));pane(xa+m,.95,xb-m,3.05,.9);b.box(cx,2.0,-.09,.07,2.1,.12,ct);b.box(cx,2.5,-.09,w,.07,.12,ct);
        for(let i=0;i<fl;i++){const y=g+i*f;holes.push(rect(xa+m,y+.95,xb-m,y+2.45));pane(xa+m,y+.95,xb-m,y+2.45,(i*2+(xa>0?1:0)+sd)%3===0?.55:0);
          for(const q of[1/3,2/3])b.box(xa+m+w*q,y+1.7,-.09,.07,1.5,.12,ct)}
        for(const q of[-1,0,1]){holes.push(ring(cx+q*.74,H+.52,.3));pane(cx+q*.74-.36,H+.16,cx+q*.74+.36,H+.88,0)}}      // three portholes
      b.cut(rect(xl,0,xr,top),-.25,.25,cw,{},holes);
      b.quad(v3(W/2,0,-D),v3(-W/2,0,-D),v3(-W/2,top,-D),v3(W/2,top,-D),cw);
      slab(b,planOf(W,D,R,R,.1,n),top,top+.14,ct);                                                    // coping, and the roof under it
      for(const y of[H+1.06,H+1.22])slab(b,planOf(W,R+1.5,R,R,.035,n),y,y+.07,ca);                      // two racing stripes
      wall(b,planOf(W,D,R,R,.16,n),top-.16,top+.12,nA,{e:.85},1,2*n+2);wall(b,planOf(W,D,R,R,.12,n),H+.02,H+.14,nB,{e:.6},1,2*n+2);                               // neon along the coping
      // the pylon: a stepped board with the door and three slots of glass
      const T1=top+.5,T2=top+1.1,T3=top+1.7;
      b.cut([[-1.5,0],[1.5,0],[1.5,T1],[1,T1],[1,T2],[.5,T2],[.5,T3],[-.5,T3],[-.5,T2],[-1,T2],[-1,T1],[-1.5,T1]],0,.8,ct,{},
        [rect(-.85,.5,.85,3.0),rect(-.3,g+.55,.3,top-.25),rect(-1.08,g+.55,-.76,top-.25),rect(.76,g+.55,1.08,top-.25)]);
      pane(-.85,.5,.85,3.0,1.0,.12);pane(-.3,g+.55,.3,top-.25,.9,.12);pane(-1.08,g+.55,-.76,top-.25,.6,.12);pane(.76,g+.55,1.08,top-.25,.6,.12);
      b.box(0,1.75,.16,.06,2.5,.08,ct);b.box(0,2.45,.16,1.7,.06,.08,ct);
      b.box(0,T3+.6,.4,.2,1.2,.6,ct);b.box(0,T3+.6,.72,.16,1.3,.06,nB,{e:.9});
      for(const x of[-1.38,1.38])b.box(x,(g+T1)/2+.25,.83,.17,T1-g-.6,.06,nB,{e:.9});for(const x of[-.52,.52])b.box(x,(g+T3)/2+.4,.83,.08,T3-g-1.0,.06,nA,{e:.8});
      // the porch: terrace, steps, two columns, a canopy with rounded corners and a line of neon
      sub(b,0,0,pz,0,()=>{slab(b,planOf(W+.5,pz+.3,1.4,1.4,0,8),3.2,3.45,ct);wall(b,planOf(W+.5,pz+.3,1.4,1.4,.03,8),3.23,3.42,nB,{e:.85},1,18);
        slab(b,planOf(W+.1,pz,1.3,1.3,0,8),0,.45,STONE)});
      for(const x of[-1,1]){b.tube([x*(W/2-1.1),.45,pz-.75],[x*(W/2-1.1),3.2,pz-.75],.13,.13,12,ct,{cap:false});
        b.box(x*(W/4+.95),.85,pz-.4,W/2-2.6,.8,.55,hex('#2f5a34'),{k:.8})}
      for(let i=0;i<3;i++)b.box(0,.375-.15*i,pz+.15+.3*i,3,.15,.3,STONE,{k:.92});
      k.glow(b.pt(0,2.3,pz-1.2),6,WARM,.45);k.glow(b.pt(0,T3+.4,1.4),7,nB,.32);for(const x of[-W/2+1,W/2-1])k.glow(b.pt(x,top,1),7,nA,.22);
    }
    {const b=bench();
      b.on(184,10.75,0,0);hotel(b,{W:12.5,D:13,R:2.0,fl:2,wall:hex('#7fcdb6'),trim:L('#f3e9d8',.72),acc:hex('#e8705f'),neon:AQUA,neon2:CORAL,sd:0});
      b.on(184,24.75,0,0);hotel(b,{W:12.5,D:13,R:1.5,fl:2,g:3.9,f:3.25,fr:1.5,wall:hex('#ec8a80'),trim:L('#f5ead9',.72),acc:hex('#2fa8a2'),neon:CORAL,neon2:AQUA,sd:1});
      // a taller house behind them, plain, for depth
      b.on(214,13,0,0);const cw=L('#ecd49a',.74),ct=L('#f6f1e6',.66);b.box(0,8.2,-6,17,16.4,12,cw);b.box(0,16.5,-6,17.3,.2,12.3,ct);
      for(let i=0;i<5;i++){b.box(0,3.2*i+3.0,.35,17.4,.12,.9,ct);b.box(0,3.2*i+1.9,.02,15.6,1.5,.06,GLASS,{mat:'glass',metal:.7});for(let j=-3;j<=3;j++)b.box(j*2.25,3.2*i+1.9,.04,.12,1.5,.1,ct)}
      b.box(-5.2,17.6,-6,3,2.2,3,cw);b.box(-5.2,18.75,-6,3.2,.14,3.2,ct);
      k.put(b,M)}
    yield;

    /* ---- the ground between: sidewalks, the park, the wall along the beach ---- */
    {const b=bench(), walk=hex('#b7b0a3'), lawn=hex('#55803a');
      onAv(b,0,0,0);b.box(-7,.095,-45,3,.15,49,walk,{k:.8});
      for(const[t0,sd]of BLOCKS)b.block(sd*(sd>0?12:11.1),.075,-(t0+11),sd>0?13:11.2,.19,25,walk,{k:.8,r:.05});                     // the pavement round every block, with the side streets open between them
      {const paint=hex('#efe6cf');for(let t=28;t<186;t+=8)if((t-28)%32||t<36)b.box(-.6,.03,-(t+1.6),.16,.022,3.2,paint,{k:.9});            // the centre line of the avenue
        for(let i=0;i<9;i++)b.box(-4.4+i*1.1,.03,-44.2,.55,.022,3.4,paint,{k:.95})}                                     // and a crossing at its mouth
      b.own();const A=av(21,-8.6),B=k.at(170.9,4.3,G0),D=av(62,-8.6),tri=[A,B,D];
      cap(b,tri.map(p=>[p.x,p.z]),.09,lawn,{k:.74});tri.forEach((p,i)=>{const q=tri[(i+1)%3];b.beam([p.x,.09,p.z],[q.x,.09,q.z],.26,.2,walk,{k:.8})});
      const F=[k.at(176.4,4.3),k.at(180.5,4.3),k.at(180.5,31.6),k.at(176.4,31.6)];cap(b,F.map(p=>[p.x,p.z]),.09,lawn,{k:.74});F.forEach((p,i)=>{const q=F[(i+1)%4];b.beam([p.x,.09,p.z],[q.x,.09,q.z],.26,.2,walk,{k:.8})});
      const wl=[];for(let u=15.5;u<=78.5;u+=3.5)wl.push(k.at(shoreS(u)+10.2,u,0));                             // the low wall between sand and street, with a way through
      for(let i=0;i<wl.length-1;i++){if(i===3)continue;const a=wl[i],c=wl[i+1];b.beam([a.x,.28,a.z],[c.x,.28,c.z],.38,.56,hex('#d8ccb6'),{k:.9});b.beam([a.x,.585,a.z],[c.x,.585,c.z],.5,.07,hex('#e6dcc8'))}
      {const a=k.at(shoreS(2.6)+10.2,2.6,0),c=wl[0],t0=av(21,-8.6);b.beam([a.x,.06,a.z],[c.x,.06,c.z],.3,.12,walk,{k:.8});b.beam([a.x,.06,a.z],[t0.x,.06,t0.z],.3,.12,walk,{k:.8});b.box(c.x,.36,c.z,.56,.72,.56,hex('#e6dcc8'))}
      // a boardwalk over the sand, from the rails to the street
      {const a=[101.4,1.9],c=[109.6,12.4],n=54,dx=c[0]-a[0],du=c[1]-a[1],l=Math.hypot(dx,du),tn=Math.atan2(du,dx),wood=hex('#a48a6c');
        for(let i=0;i<n;i++){const t=(i+.5)/n;b.on(a[0]+dx*t,a[1]+du*t,.035,tn);b.box(0,0,0,1.35,.05,l/n-.035,wood,{k:.82+.3*wave(i*1.7,3),mat:'wood'})}}
      k.put(b,M)}

    /* ---- the avenue: low blocks of stores, a corner store with a lit awning at the near end of each ---- */
    function shops(b,o){
      const {len,dep,h,wall:cw,trim:ct,acc:ca,flip,aw,lit=1}=o, uw=len/3, holes=[], sp=(p,q)=>flip?[len-q,len-p]:[p,q];
      const pane=(x0,y0,x1,y1,e)=>b.quad(v3(x0,y0,-.14),v3(x1,y0,-.14),v3(x1,y1,-.14),v3(x0,y1,-.14),e?SHOP(y0,y1):GLASS,e?{e:-e,metal:-1}:{mat:'glass',metal:.7});
      for(let i=0;i<3;i++){const [a0,a1]=sp(i*uw+.55,(i+1)*uw-2.05),[d0,d1]=sp((i+1)*uw-1.7,(i+1)*uw-.6),e=i?(i+o.sd)%2?.3:0:.6*lit;
        holes.push(rect(a0,.5,a1,2.7),rect(d0,.06,d1,2.55));pane(a0,.5,a1,2.7,e);pane(d0,.06,d1,2.55,e*.8);
        b.box((a0+a1)/2,.44,.04,a1-a0+.2,.1,.28,ct);for(const f of[1/3,2/3])b.box(a0+(a1-a0)*f,1.6,-.07,.09,2.2,.1,ct);b.box((a0+a1)/2,2.2,-.07,a1-a0,.08,.1,ct);b.box((d0+d1)/2,2.1,-.07,d1-d0,.06,.1,ct)}
      b.cut(rect(0,0,len,h),-.2,.2,cw,{},holes);
      const side=(x,plain)=>{if(plain){b.quad(v3(x,0,-dep),v3(x,0,-.2),v3(x,h,-.2),v3(x,h,-dep),cw);return}
        sub(b,x,0,0,flip?PI/2:-PI/2,()=>{const q=flip?[.9,4.3]:[-4.3,-.9],r=flip?[.2,dep]:[-dep,-.2];                       // the corner store looks into the side street too
          b.cut(rect(r[0],0,r[1],h),-.2,.2,cw,{},[rect(q[0],.5,q[1],2.7)]);b.quad(v3(q[0],.5,-.14),v3(q[1],.5,-.14),v3(q[1],2.7,-.14),v3(q[0],2.7,-.14),SHOP(.5,2.7),{e:-.4*lit,metal:-1});for(const y of[1.05,1.6])b.box((q[0]+q[1])/2,y,-.12,q[1]-q[0],.05,.05,hex('#6a4a34'));for(let i=0;i<9;i++)b.box(q[0]+.25+i*(q[1]-q[0]-.5)/8,(i%2?1.6:1.05)+.17,-.11,.2,.12+.16*wave(i*2.3,o.sd+4),.04,hex(['#c9584a','#3f8f8a','#d9a844','#7a5f8a'][(i+o.sd)%4]));
          b.box((q[0]+q[1])/2,.44,.04,q[1]-q[0]+.2,.1,.28,ct);for(const f of[1/3,2/3])b.box(q[0]+(q[1]-q[0])*f,1.6,-.07,.11,2.2,.1,ct);b.box((q[0]+q[1])/2,2.2,-.07,q[1]-q[0],.1,.1,ct)})};
      side(0,flip);side(len,!flip);b.quad(v3(len,0,-dep),v3(0,0,-dep),v3(0,h,-dep),v3(len,h,-dep),cw);
      b.box(len/2,h+.06,-dep/2,len+.2,.12,dep+.2,ct);                                                   // coping and roof
      b.box(len/2,h-.55,.01,len+.06,.16,.06,ca);b.box(flip?len:0,h-.55,-dep/2,.06,.16,dep+.06,ca);
      const [e0,e1]=sp(uw+.15,len);b.box((e0+e1)/2,3.02,.6,e1-e0,.1,1.2,ct);                             // a flat eyebrow over the other two fronts
      const [xA,xB]=sp(.25,uw-.25);                                                                     // the awning of the corner store
      b.quad(v3(xA,2.55,1.45),v3(xB,2.55,1.45),v3(xB,3.2,.02),v3(xA,3.2,.02),[1,1,1],{uv:aw});b.quad(v3(xA,2.28,1.45),v3(xB,2.28,1.45),v3(xB,2.55,1.45),v3(xA,2.55,1.45),[1,1,1],{uv:aw,k:.9});
      for(const x of[xA,xB])b.tri(v3(x,3.2,.02),v3(x,2.55,1.45),v3(x,2.55,.02),ca,{k:.8});
      if(lit)k.glow(b.pt((xA+xB)/2,2.0,1.1),4.2,WARM,.3);
      return b.pt(flip?len-2.4:2.4,h+.12,-2.3);
    }
    const PAL=[['#f3dba8','#e8705f',0],['#bfe0dc','#f0bd4c',2],['#f4c3b0','#3fb8b0',1],['#dccdea','#ef8fa6',3],['#f2ead9','#3fb8b0',1],['#cfe5b9','#e8705f',0],['#f6cfa0','#3fb8b0',1],['#c5dcef','#f0bd4c',2],['#f1c3cf','#3fb8b0',1]];
    const pins=[];                                                                                      // where a pin stands: [point, side]
    {const b=bench(), trim=L('#f5f0e6',.62);let n=0;
      for(const[t0,side]of BLOCKS){const [cw,ca,ai]=PAL[n%PAL.length], h=4.2+.5*((n*7)%3)/2;
        if(side<0)onAv(b,t0,-8.5,G0,-PI/2);else onAv(b,t0+22,8.5,G0,PI/2);
        pins.push([shops(b,{len:22,dep:side<0?7.5:9,h,wall:L(cw,side>0?.56:.64),trim,acc:hex(ca),flip:side>0,aw:AT(ai*176+2,482,156,124),sd:n}),side]);n++}
      k.put(b,M)}
    yield;

    /* ---- far blocks, to the horizon: the same city, drawn with a broader brush ---- */
    const farSpots=[], farPins=[];
    {const b=bench();b.own();b.box(0,2.1,-4.5,22,4.2,9,[1,1,1]);b.box(0,4.26,-4.5,22.2,.12,9.2,L('#f5f0e6',.8));b.box(0,1.6,.03,19,2.0,.06,LIT,{e:-.3,metal:-1});b.box(0,3.5,.04,22.06,.16,.08,hex('#e8705f'));
      const rows=[[8.5,196],[30,76],[51.5,166],[-8.5,196],[-30,166],[-51.5,196]];let n=0;
      for(const[w0,tA]of rows)for(let t0=tA;t0<=346;t0+=30){const side=Math.sign(w0),c=L(PAL[(n*5+2)%PAL.length][0],.62);n++;
        farSpots.push({p:av(side<0?t0+11:t0+11,w0),turn:TH+(side<0?-PI/2:PI/2),col:c,k:1});
        farPins.push(av(side<0?t0+2.4:t0+2.4,w0+side*2.3,4.25+G0))}
      k.scatter(b,farSpots,M,{shadow:false,mirror:false})}

    /* ---- the pins, and the line of light that follows the streets from the map on the bonnet to each of them ---- */
    const own=(h,r,g,b)=>{const c=hex(h);return[c[0]*r,c[1]*g,c[2]*b]};                                // small corrections, so that the film shows the hex of the kit
    const lime=own(BRAND.route,.80,1,1.5), collar=hex(BRAND.collar), STATE={v:hex(BRAND.visited),p:own(BRAND.pin,1,.80,1),n:hex(BRAND.planned),f:hex(BRAND.follow)};
    const pinLine=(R,cy,e,n)=>{const q=Math.acos((R)/(cy)),P=[[0,-e*1.7]];for(let i=0;i<=n;i++){const a=-PI/2+q+(TAU-2*q)*i/n;P.push([(R+e)*Math.cos(a),cy+(R+e)*Math.sin(a)])}return P};
    /* a map pin as everybody knows it: a flat drop in its state colour with a dark edge and a dark dot, its face to the reader */
    const pinOn=(b,col,edge,at,n=26)=>{const n0=b.n;
      b.cut(pinLine(1,2.55,.17,n),-.22,.30,edge,edge===collar?{}:{e:.8});b.cut(pinLine(1,2.55,0,n),.08,.12,col,{e:.46});
      b.cut(ring(0,2.55,.36,n>20?18:10),.20,.05,collar);tag(b,n0,at??-1,at==null?-1:1)};
    const VAN=[119.1,9.06,-.22], vb=bench().on(VAN[0],VAN[1],0,VAN[2]);                                // the van stands here; the route begins at the map on its bonnet
    const eye=k.at(100,0,3.8), toAv=p=>[(p.x-O.x)*fx+(p.z-O.z)*fz,(p.x-O.x)*rx+(p.z-O.z)*rz], LANE=1.5;
    const way=[[-.13,1.66,2.1],[-.13,1.42,2.42],[-.13,1.27,2.66],[-.13,1.0,2.84],[-.13,.5,2.94],[-.13,.18,3.06],[-.13,.1,3.2]].map(q=>vb.pt(...q));   // off the map, over the bonnet and down to the street
    {const f=toAv(vb.pt(-.13,0,3.2)),g=toAv(vb.pt(-.13,0,4.6)),V=[f,g,[g[0]-.5,LANE],[72,LANE],[72,23.7],[102,23.7],[102,-23],[132,-23],[132,LANE],[162,LANE],[162,23.7],[192,23.7],[192,LANE],[340,LANE]];
      for(let i=1;i<V.length;i++){const a=V[i-1],p=V[i],c=V[i+1];if(!c){way.push(av(p[0],p[1],.1));break}                             // straight along a street, round at the corners
        const la=Math.hypot(p[0]-a[0],p[1]-a[1]),lc=Math.hypot(c[0]-p[0],c[1]-p[1]),r=Math.min(i<3?1.5:3,la*.5,lc*.5),A=[p[0]+(a[0]-p[0])*r/la,p[1]+(a[1]-p[1])*r/la],C_=[p[0]+(c[0]-p[0])*r/lc,p[1]+(c[1]-p[1])*r/lc];
        for(let j=0;j<=6;j++){const t=j/6,u=1-t;way.push(av(u*u*A[0]+2*u*t*p[0]+t*t*C_[0],u*u*A[1]+2*u*t*p[1]+t*t*C_[1],.1))}}}
    const run=[0];for(let i=1;i<way.length;i++)run.push(run[i-1]+way[i].distanceTo(way[i-1]));
    const LEN=run[run.length-1], metre=p=>{let m=0,d=1e9;for(let i=8;i<way.length-1;i++){const D=v3().subVectors(way[i+1],way[i]),h=clamp(v3().subVectors(p,way[i]).dot(D)/D.lengthSq()),e=v3().copy(way[i]).addScaledVector(D,h).distanceTo(p);if(e<d){d=e;m=mix(run[i],run[i+1],h)}}return m}, halos=[], farHalos=[], behind=(p,d)=>p.addScaledVector(v3(p.x-eye.x,0,p.z-eye.z).normalize(),d);          // a halo stands behind its pin, so that the face stays clean
    {const b=bench(), sp=bench();b.own();sp.own();
      const cut=[];for(let i=0;i<way.length-1;i++){const n=Math.max(1,Math.ceil(run[i+1]-run[i]>9?(run[i+1]-run[i])/9:1));for(let j=0;j<n;j++)cut.push([v3().lerpVectors(way[i],way[i+1],j/n),mix(run[i],run[i+1],j/n)])}cut.push([way[way.length-1],LEN]);
      const rad=p=>Math.max(.058,p.distanceTo(eye)*.0021);
      for(let i=0;i<cut.length-1;i++){const[A,ma]=cut[i],[B_,mb]=cut[i+1],d=v3().subVectors(B_,A),l2=d.lengthSq(),n0=b.n;                 // the core: a line of light lying on the street, thick enough to be read far away
        b.tube([A.x,A.y,A.z],[B_.x,B_.y,B_.z],rad(A),rad(B_),8,lime,{cap:false,exact:true});tag(b,n0,(x,y,z)=>mix(ma,mb,clamp(((x-A.x)*d.x+(y-A.y)*d.y+(z-A.z)*d.z)/l2)),0);
        if(A.y<.12&&B_.y<.12){const o=v3(-d.z,0,d.x).normalize(),W=p=>rad(p)*8.,q=(p,s,y)=>v3(p.x+o.x*s*W(p),y,p.z+o.z*s*W(p));const a=q(A,-1,.055),c=q(A,1,.055),e=q(B_,1,.055),f=q(B_,-1,.055);
          sp.tri(a,c,e,lime,{_uv:[[ma,0],[ma,1],[mb,1]]});sp.tri(a,e,f,lime,{_uv:[[ma,0],[mb,1],[mb,0]]})}}
      {const c=way[6],n0=b.n;for(let i=0;i<22;i++){const a=i/22*TAU,e=(i+1)/22*TAU;b.tube([c.x+.5*Math.cos(a),.1,c.z+.5*Math.sin(a)],[c.x+.5*Math.cos(e),.1,c.z+.5*Math.sin(e)],.05,.05,6,lime,{cap:false,exact:true})}tag(b,n0,run[6],0)}
      const S=[[41,LANE,1.2,'p',1],[72,7.0,1.5,'v'],[102,-6.8,1.8,'n'],[132,-3.0,2.1,'v'],[162,11,2.4,'v']];
      for(const[t,w,kk,c,hand]of S){const p=av(t,w,.12),at=metre(av(t,w,.1));
        b.m.makeRotationY(-Math.atan2(p.x-eye.x,-(p.z-eye.z))).setPosition(p.x,hand?.32:.2,p.z);b.m.scale(v3(kk,kk,kk));pinOn(b,STATE[c],hand?lime:collar,at);
        if(hand){const n0=b.n;b.own();for(let i=0;i<26;i++){const a=i/26*TAU,e=(i+1)/26*TAU;b.tube([p.x+1.5*Math.cos(a),.1,p.z+1.5*Math.sin(a)],[p.x+1.5*Math.cos(e),.1,p.z+1.5*Math.sin(e)],.09,.09,6,lime,{cap:false,exact:true})}tag(b,n0,at,0)}
        halos.push([k.glow(behind(p.clone().setY(2.55*kk+.2),1.6),4.2*kk,hand?lime:STATE[c],0,{live:true}),at,hand?lime:STATE[c]])}
      k.put(b,routeM,{shadow:false,mirror:false});k.put(sp,spillM,{shadow:false,crease:false,mirror:false})}
    {const b=bench();b.own();pinOn(b,[1,1,1],collar,null,14);
      const st=['v','v','p','v','v','p','v','n','v','p','v','v','p','v','f','v'],all=[...pins.map(q=>[q[0],1.0]),...farPins.map(p=>[p,1.25])];
      const spots=all.map(([p,kk],i)=>{const c=STATE[st[i%st.length]],sd=clamp((p.distanceTo(O)-60)/370)*.92;farHalos.push([k.glow(behind(p.clone().setY(p.y+2.4*kk),1.4),4.5,c,0,{live:true}),sd,c]);
        return {p,turn:Math.atan2(p.x-eye.x,-(p.z-eye.z)),k:kk,seed:sd,col:c}});
      k.scatter(b,spots,routeM,{shadow:false,mirror:false});
      for(let i=0;i<64;i++){const t=360+rr(0,520),w=rr(-1,1)*(60+t*.42),p=av(t,w,rr(5,8)),sd=.93+rr(0,.07),c=STATE[st[i%st.length]];farHalos.push([k.glow(p,3.2,c,0,{live:true}),sd,c])}}   // and farther still, only their lights
    yield;

    /* ---- the lifeguard tower on the sand ---- */
    const warn=[];                                                                                      // its two warning flags: yellow over purple, as the lifeguards hang them
    const tb=bench(), cb=bench();
    {const b=tb, wh=hex('#f4efe4'), aq=hex('#3fc1bb'), ye=hex('#f6cf52'), pk=hex('#ee5d8c'), wood=hex('#b79c7c');
      b.on(102.5,11.5,0,.35); const dk=1.5, hw=1.3, hy=dk+.12, hh=2.15, ey=hy+hh;
      for(const x of[-1.55,1.55])for(const z of[-1.55,0,1.55])b.tube([x,-.5,z],[x,dk,z],.085,.075,8,wh,{k:.9});
      for(const z of[-1.55,1.55]){b.beam([-1.55,.2,z],[1.55,dk-.2,z],.07,.05,wh,{k:.85});b.beam([1.55,.2,z],[-1.55,dk-.2,z],.07,.05,wh,{k:.85})}
      b.box(0,dk+.06,0,3.9,.12,3.9,wh);b.box(0,dk-.07,0,3.7,.14,3.7,wood,{k:.7});
      b.cut(rect(-hw,hy,hw,ey),hw-.08,.08,aq,{},[rect(-.8,hy+.85,.8,hy+1.75)]);                           // the front, with the lookout window
      b.quad(v3(-.8,hy+.85,hw-.06),v3(.8,hy+.85,hw-.06),v3(.8,hy+1.75,hw-.06),v3(-.8,hy+1.75,hw-.06),hex('#0e2427'),{k:.6});
      b.box(0,hy+1.64,hw+.34,1.72,.05,.74,ye,{rx:.4});for(const x of[-.8,.8])b.beam([x,hy+.9,hw+.02],[x,hy+1.5,hw+.64],.035,.035,wh);   // its shutter, propped open
      b.box(0,hy+hh/2,-.04,2*hw,hh,2*hw-.08,aq);b.box(0,hy+.5,-.04,2*hw+.06,.24,2*hw-.02,ye);b.box(0,hy+.5,hw+.015,2*hw,.24,.03,ye);
      b.box(hw+.02,hy+.93,-.3,.04,1.8,.8,pk);for(const x of[-hw,hw])for(const z of[-hw,hw])b.box(x,hy+hh/2,z,.13,hh,.13,wh);
      sub(b,0,ey+.06,.25,0,()=>{const tilt=.075;b.block(0,.10,0,4.9,.22,4.9,pk,{r:.05,rx:tilt});b.block(0,.24,0,4.5,.08,4.5,ye,{r:.03,rx:tilt});b.box(0,-.03,0,4.5,.05,4.5,wh,{rx:tilt})});
      for(const x of[-hw,hw])for(const z of[-hw,hw])b.box(x,ey+.05,z,.13,.3,.13,wh);
      const posts=new Set, rail=(a,c)=>{for(const y of[dk+.62,dk+1.08])b.beam([a[0],y,a[1]],[c[0],y,c[1]],.06,.06,wh);for(const q of[a,c]){const id=q.join();if(!posts.has(id)){posts.add(id);b.box(q[0],dk+.6,q[1],.08,1.0,.08,wh)}}};
      rail([-1.88,1.88],[-1.88,-1.88]);rail([-1.88,-1.88],[1.88,-1.88]);rail([-1.88,1.88],[1.88,1.88]);rail([1.88,-1.88],[1.88,-.75]);rail([1.88,.75],[1.88,1.88]);
      b.beam([1.95,dk+.06,0],[5.5,-.16,0],1.4,.1,wood,{k:.85});                                         // the ramp down to the sand
      for(const z of[-.72,.72]){b.beam([1.88,dk+1.08,z],[5.4,.84,z],.06,.06,wh);b.box(5.4,.36,z,.08,1.0,.08,wh);b.box(3.64,1.23,z,.08,.96,.08,wh)}
      b.tube([-2.0,dk+1.0,1.95],[-2.45,dk+3.0,2.15],.035,.03,8,wh);const W0=b.m.clone();warn.push([b.pt(-2.45,dk+2.98,2.15),ye],[b.pt(-2.33,dk+2.42,2.10),hex('#7a3fa0')]);b.m.copy(W0)}

    /* ---- the Stars and Stripes on its pole: the wind comes off the ocean, so the cloth streams towards the bay ---- */
    {const b=tb, Hp=9.6, Lf=3.42, Hf=1.8;b.on(104.5,15.2,0,0);
      b.tube([0,-.4,0],[0,Hp,0],.075,.045,10,hex('#eeeae0'),{metal:.25});b.lathe([[0,.36],[.12,.36],[.2,.2],[.34,.1],[.42,.085]],14,hex('#c9c2b4'));
      b.lathe([[Hp,.045],[Hp+.04,.07],[Hp+.12,.1],[Hp+.2,.07],[Hp+.24,0]],10,hex('#d9b44a'),{metal:.6});k.put(b,M);
      const f=bench();f.on(104.5,15.2,0,0);
      f.sheet((i,j)=>[-.06-i*Lf,Hp-.14-Hf+j*Hf,0],26,12,[1,1,1],{uv:[0,0,1,1],sway:(i,j)=>Math.min(1,i*1.5),v:(i,j)=>i});
      const h=k.head(104.5);flagM.own.uFly.value.set(-Math.cos(h),0,-Math.sin(h));flagM.own.uLen.value=Lf;k.put(f,flagM,{shadow:false})}
    yield;

    {const f=bench();f.own();f.sheet((i,j)=>[-i*.78,-j*.5,0],8,4,[1,1,1],{sway:(i,j)=>i,flat:false});
      const h=k.head(102);k.scatter(f,warn.map(([p,c],i)=>({p,turn:h+.35,k:1,col:c,seed:i*.37})),k.material({thin:.4,wind:'w.xyz+=gust(w.xyz,seed)*sway*.5;w.y-=sway*sway*.12;'}))}
    /* ---- palms. A frond leaves the crown at an angle and bends over; its two wings hang from the rib ---- */
    const frond=(b,o)=>{const {y0,x0=0,z0=0,az,up,len,droop,w,fold,col}=o,ca=Math.cos(az),sa=Math.sin(az),S=64,H=[0],Y=[0],F=[up];
      for(let i=1;i<=S;i++){const f=up-droop*Math.pow(i/S,1.25);H.push(H[i-1]+Math.cos(f)*len/S);Y.push(Y[i-1]+Math.sin(f)*len/S);F.push(f)}
      b.sheet((i,j)=>{const q=Math.round(i*S),f=F[q],wd=w*Math.pow(Math.sin(PI*(.05+.95*i)),.55)*smooth(i/.13),e=(j-.5)*2,
          cx=H[q]+(-Math.sin(f))*-Math.abs(e)*wd*Math.sin(fold),cy=Y[q]-Math.cos(f)*Math.abs(e)*wd*Math.sin(fold),sw=e*wd*Math.cos(fold);
        return[x0+ca*cx-sa*sw,y0+cy,z0+sa*cx+ca*sw]},10,2,col,{uv:[0,-1,1,1],sway:(i,j)=>i,ao:(i,j)=>.55+.45*i})};
    {const b=bench();b.own();const bark=hex('#b5ad9e'),green=hex('#4f7d39');                              // the royal palm: a pale smooth column, a green crownshaft, a round head
      b.lathe([[-.3,.37,.8],[.4,.31,.85],[2.5,.24],[5.6,.27,1.05],[8.6,.22],[10.2,.19,.95]],10,bark,{mat:'bark'});
      b.lathe([[10.2,.2],[10.55,.245],[11.3,.2],[11.9,.11],[12.05,.05]],10,hex('#7da24f'));
      for(let i=0;i<5;i++)frond(b,{y0:11.95,az:i/5*TAU+.3,up:1.1,len:3.5,droop:1.35,w:.62,fold:.75,col:hex('#5c8a3f')});
      for(let i=0;i<6;i++)frond(b,{y0:11.85,az:i/6*TAU+.9,up:.55,len:4.2,droop:1.5,w:.7,fold:.8,col:green});
      for(let i=0;i<5;i++)frond(b,{y0:11.75,az:i/5*TAU+1.6,up:-.05,len:4.0,droop:1.15,w:.66,fold:.85,col:green,});
      const sp=[[178.6,3.7,1],[178.2,17.75,1.04],[178.6,31.9,.97]].map(([s,u,kk],i)=>({s,u,k:kk,turn:i*1.7,seed:rnd()}));
      for(const[t,w]of[[57,6.2],[87,6.2],[117,6.2],[147,6.2],[177,6.2],[81,-6.2],[111,-6.2],[141,-6.2],[171,-6.2]])sp.push({p:av(t,w,G0+.14),k:rr(.92,1.06),turn:rr(0,6),seed:rnd()});
      k.scatter(b,sp,palmM,{reach:3});}
    {const b=bench();b.own();const bark=hex('#8d7c69');                                                  // the coconut palm: a leaning ringed trunk, a wide loose head
      const T_=[[0,-.4,0],[.1,.9,0],[.3,2.1,0],[.62,3.3,0],[1.04,4.4,0],[1.55,5.4,0],[2.1,6.3,0],[2.5,6.9,0]];
      for(let i=0;i<T_.length-1;i++)b.tube(T_[i],T_[i+1],.22-.014*i,.22-.014*(i+1),8,bark,{k:i%2?.82:1,cap:false,mat:'bark'});
      const top=T_[T_.length-1];
      for(let i=0;i<5;i++)frond(b,{x0:top[0],y0:top[1],az:i/5*TAU+.2,up:.95,len:3.4,droop:1.6,w:.6,fold:.32,col:hex('#76923f')});
      for(let i=0;i<6;i++)frond(b,{x0:top[0],y0:top[1]-.05,az:i/6*TAU+.7,up:.38,len:4.5,droop:1.75,w:.68,fold:.36,col:hex('#638a3a')});
      for(let i=0;i<5;i++)frond(b,{x0:top[0],y0:top[1]-.12,az:i/5*TAU+1.3,up:-.3,len:4.2,droop:1.25,w:.62,fold:.42,col:hex('#5b7f38')});
      for(const[x,z]of[[.16,.1],[-.14,.12],[.02,-.2]])ball(b,top[0]+x,top[1]-.32,z,.15,.17,.15,hex('#6a6f2e'),{},6,4);
      const sp=[[111,16.6,1,2.6],[114,19.5,.9,.4],[108.5,18.3,1.08,3.6],[123.5,26.3,1,2.2],[126.5,30.5,.9,5]].map(([s,u,kk,turn])=>({s,u,k:kk,turn,seed:rnd()}));
      k.scatter(b,sp,palmM,{reach:3})}
    yield;

    {const b=bench(), p=av(17.4,4.35,0);b.vary=null;
      b.m.makeRotationY(-TH).setPosition(p.x,.1,p.z);b.leaves(0,.60,0,.95,L('#5a9a42',.95),{col2:L('#1f3d22',.8),h:.62,leaf:.42});b.leaves(1.45,.52,-.9,.85,L('#6aa84c',.9),{col2:L('#1f3d22',.8),h:.55,leaf:.4});k.put(b,k.foliage,{mirror:false});}
    /* ---- the field team, told by its things: a van with its sliding door open, boxes, the map spread on the bonnet, a clipboard, a phone ---- */
    {const b=cb, body=hex(BRAND.vanBody), trim=hex(BRAND.vanTrim), stripe=hex(BRAND.vanStripe), W2=1.0, dark=hex('#26292e'), kraft=hex('#b58d5f'), tape=hex('#d9c7a0');
      b.on(VAN[0],VAN[1],0,VAN[2]);
      const PR=[[-2.65,.42],[-2.65,2.2],[-2.56,2.33],[-2.4,2.38],[.95,2.38],[1.22,2.33],[1.38,2.22],[2.06,1.32],[2.48,1.16],[2.62,1.02],[2.66,.62],[2.6,.42]], out=PR.map(([z,y])=>[-z,y]);   // the side, front towards +z
      sub(b,0,0,0,PI/2,()=>{b.cut(out,W2-.04,.04,body);b.cut(out,-W2,.04,body,{},[rect(.12,.62,1.36,2.02)])});
      PR.forEach((p,i)=>{const q=PR[(i+1)%PR.length];b.quad(v3(-W2+.04,p[1],p[0]),v3(W2-.04,p[1],p[0]),v3(W2-.04,q[1],q[0]),v3(-W2+.04,q[1],q[0]),i===6?GLASS:i>=10?trim:body,i===6?{mat:'glass',metal:.7}:{})});
      b.box(0,.8,2.655,1.25,.2,.03,trim);b.box(0,.5,2.6,2.02,.2,.2,trim);for(const x of[-.72,.72])b.box(x,.98,2.632,.36,.13,.04,[1,.93,.78],{e:-1.1});
      for(const x of[-1,1]){b.box(x*1.13,1.55,1.5,.1,.24,.16,trim);b.box(x*1.04,1.5,1.5,.12,.05,.06,trim);
        const X=x*(W2+.005);b.quad(v3(X,1.36,.45),v3(X,1.36,1.92),v3(X,2.1,1.38),v3(X,2.1,.45),GLASS,{mat:'glass',metal:.7});
        for(const z of[1.72,-1.6]){b.tube([x*(W2-.26),.36,z],[x*(W2+.02),.36,z],.36,.36,16,trim);b.tube([x*(W2+.02),.36,z],[x*(W2+.035),.36,z],.2,.18,12,hex('#c9c6bf'),{metal:.4});b.tube([x*(W2-.02),.36,z],[x*(W2+.006),.36,z],.47,.47,18,dark)}}
      const band=(X,z0,z1)=>b.quad(v3(X,1.0,z0),v3(X,1.0,z1),v3(X,1.17,z1),v3(X,1.17,z0),stripe);                       // the stripe
      band(W2+.006,-2.6,2.3);band(-W2-.006,-.12,2.3);band(-W2-.097,-2.64,-1.4);
      b.box(-W2-.07,1.32,-2.02,.05,1.42,1.26,body);b.box(-W2-.1,1.32,-1.5,.02,.05,.16,trim);b.box(-W2-.02,2.06,-1.4,.04,.04,2.6,trim);b.box(-W2-.02,.59,-1.4,.04,.04,2.6,trim);   // the door, slid back on its rails
      const In=(a,c,d,e,col)=>b.quad(v3(...a),v3(...c),v3(...d),v3(...e),col);                                         // inside: floor, far wall, bulkhead, ceiling
      In([-.96,.62,-2.6],[.96,.62,-2.6],[.96,.62,-.06],[-.96,.62,-.06],hex('#3a3d42'));In([.95,.62,-2.6],[.95,.62,-.06],[.95,2.3,-.06],[.95,2.3,-2.6],dark);
      In([-.96,.62,-.06],[.96,.62,-.06],[.96,2.3,-.06],[-.96,2.3,-.06],dark);In([-.96,2.3,-2.6],[.96,2.3,-2.6],[.96,2.3,-.06],[-.96,2.3,-.06],dark);In([-.96,.62,-2.6],[.96,.62,-2.6],[.96,2.3,-2.6],[-.96,2.3,-2.6],dark);
      k.lamp(b.pt(-.35,2.0,-.75),.9,.55,WARM,.3);
      const crate=(x,y,z,w,h,d,ry,kk=1)=>{b.box(x,y+h/2,z,w,h,d,kraft,{ry,k:kk});b.box(x,y+h+.004,z,.06,.008,d,tape,{ry})};
      crate(-.52,.62,-.95,.55,.42,.6,0);crate(-.48,1.04,-1.0,.45,.34,.5,.2,.92);crate(.2,.62,-.55,.6,.5,.6,0,.85);                  // boxes in the door
      crate(-1.92,0,-.55,.62,.48,.5,.3);crate(-1.96,.48,-.6,.46,.34,.42,-.25,.93);crate(-2.6,0,.3,.5,.4,.5,.7,.9);                   // and on the ground beside it
      b.box(-2.56,.406,.26,.075,.011,.155,hex('#1b1d21'),{ry:.4,metal:.5});b.box(-2.545,.414,.21,.03,.005,.03,hex('#0d0e10'),{ry:.4});   // the phone, face down
      sub(b,-2.25,0,.86,-.69,()=>{const a=.3,cl=(x,v,off=0)=>v3(x,.02+v*Math.cos(a)+off*Math.sin(a),-v*Math.sin(a)+off*Math.cos(a)),c=cl(0,.17,-.006);      // the clipboard, leaning
        b.box(c.x,c.y,c.z,.25,.35,.012,hex('#7a5a3c'),{rx:-a});b.quad(cl(-.105,.03,.003),cl(.105,.03,.003),cl(.105,.3,.003),cl(-.105,.3,.003),[1,1,1],{uv:AT(722,482,140,188)});
        const m=cl(0,.317,.012);b.box(m.x,m.y,m.z,.1,.035,.02,hex('#9a9da0'),{rx:-a,metal:.7})});
      const mp=(i,j)=>{const t=j<.5?j*2:(j-.5)*2,A=j<.5?[2.5,1.168]:[2.06,1.336],B=j<.5?[2.06,1.336]:[1.7,1.81],f=Math.abs((i*4)%1-.5)*2;   // the map: half on the bonnet, half up the glass
        return[-.8+1.34*i,mix(A[1],B[1],t)+.012+.014*f,mix(A[0],B[0],t)+.008]};
      b.sheet(mp,8,6,[1,1,1],{uv:AT(0,0,640,448),e:.35});
      for(const[s,u]of[[123.5,26.3],[126.5,30.5]]){b.on(s,u,0,0);b.lathe([[0,1.0],[.36,1.0],[.42,.94],[.42,.8],[.3,.78]],18,STONE)}
      b.on(VAN[0],VAN[1],0,VAN[2]);{const paint=hex('#efe6cf');for(const x of[-1.75,1.75])b.box(x,.03,-.2,.13,.022,6.6,paint,{k:.85});b.box(0,.03,-3.5,3.63,.022,.13,paint,{k:.85})}      // its bay, painted on the street
      }
    yield;

    /* ---- on the bay: a moored sloop, two pilings, a pelican ---- */
    {const b=cb, hull=hex('#f1ede4');b.at(150,-24,SEA,1.1);
      const Bm=i=>1.32*(1-.5*Math.pow(1-i,2.2))*(i>.55?Math.sqrt(Math.max(0,1-Math.pow((i-.55)/.45,2))):1);
      b.sheet((i,j)=>{const a=(j-.5)*PI;return[Bm(i)*Math.sin(a),.72-1.2*Math.cos(a)*(1-.35*i*i),(i-.5)*8.6]},14,8,(x,y)=>y<.12?hex('#27425c'):hull,{metal:.15});
      const dk=[];for(let i=0;i<=14;i++)dk.push([Bm(i/14),(i/14-.5)*8.6]);for(let i=14;i>=0;i--)dk.push([-Bm(i/14),(i/14-.5)*8.6]);cap(b,dk,.72,hex('#cdbb9a'));
      b.box(0,1.0,-.5,1.45,.56,2.7,hull);b.box(0,1.3,-.5,1.55,.06,2.85,hex('#e3ddd0'));for(const x of[-.735,.735])b.box(x,1.05,-.5,.02,.2,2.1,GLASS,{metal:.8});
      b.tube([0,.72,.9],[0,11.2,.9],.075,.045,8,hex('#d8d4cb'),{metal:.3});b.tube([0,1.95,.85],[0,2.0,-3.3],.05,.045,6,hex('#d8d4cb'));b.tube([0,2.12,.7],[0,2.14,-3.2],.13,.1,8,hex('#e9e2d2'));
      for(const[a,c]of[[[0,11.2,.9],[0,.75,4.2]],[[0,11.2,.9],[0,.75,-4.2]],[[0,7.5,.9],[1.3,.75,.6]],[[0,7.5,.9],[-1.3,.75,.6]]])k.wire(b.pt(...a),b.pt(...c),0,1,{r:.012});
      b.at(97,-6.2,SEA,.25);const pile=hex('#5d5046');                                                               // the pilings and their pelican
      b.tube([0,-1.6,0],[0,1.55,0],.17,.15,10,pile,{k:.9,mat:'wood'});b.tube([.62,-1.6,.4],[.66,1.0,.44],.15,.14,10,pile,{k:.8,mat:'wood'});
      const grey=hex('#857a6d'),wing=hex('#6b6258'),pale=hex('#ece4d0'),bill=hex('#c9a66c');
      ball(b,0,1.95,0,.33,.22,.19,grey);ball(b,-.36,1.9,0,.15,.05,.1,wing,{},8,4);for(const z of[-.165,.165])ball(b,-.05,1.99,z,.3,.15,.05,wing,{},8,4);
      b.pipe([[.2,2.02,0],[.31,2.2,0],[.25,2.4,0],[.17,2.5,0]],t=>.085-.03*t,8,pale);ball(b,.2,2.53,0,.1,.085,.075,hex('#efe3b8'),{},8,5);
      b.tube([.27,2.51,0],[.57,2.1,0],.036,.012,6,bill);b.tri(v3(.28,2.47,0),v3(.53,2.13,0),v3(.31,2.24,0),hex('#a8875a'));
      for(const z of[-.07,.07])b.tube([-.02,1.78,z],[.01,1.55,z],.02,.025,5,hex('#3b3631'));
      k.put(b,M)}
    k.flock({n:3,from:[80,-70,5],to:[215,45,8.5],every:30,speed:9,spread:[26,5,1.1],size:1.25,col:[hex('#70675d'),hex('#7d7368'),hex('#4d463f')],flap:3,glide:.75});

    /* ---- the thunderheads: each is painted on one far sheet: a heaped foot that fades into the haze, a tower, a flat anvil, and light inside now and then ---- */
    const cloudM=k.mat(`attribute float aI;varying vec2 vQ;varying vec3 vW;varying float vI;void main(){vQ=uv;vI=aI;vW=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,
      k.AIR+`varying vec2 vQ;varying vec3 vW;varying float vI;uniform vec3 uFl;
      float fb(vec2 p){return texture2D(uN,p).b*.50+texture2D(uN,p*2.3+.31).b*.30+texture2D(uN,p*5.6+.7).b*.20;}
      float body(vec2 p,float n,float a){ float y=p.y,x=p.x-.12*y;
        float tw=min((mix(.46,.26,smoothstep(0.,.62,y))+.16*smoothstep(.55,.80,y)-abs(x))*3.0,(.86-y)*7.);
        float hp=min((mix(.86,.22,clamp(y/.46,0.,1.))-abs(x+.10))*2.0,(.46-y)*4.);
        vec2 q=vec2((p.x-.20)/.78,(y-.79)/(y>.79?.085:.21)); float an=(1.-dot(q,q))*.95+(a-.5)*1.5+(n-.5)*.9;
        return max(max(tw,hp)+(n-.5)*3.1,an);}
      void main(){vec3 rd=normalize(vW-cameraPosition);vec2 p=vec2(vQ.x*(vI==1.?-1.:1.),vQ.y),q=vec2(p.x*1.25,p.y);float s=vI*.37+.11;
        {float x=p.x-.12*p.y,k=max((mix(.90,.44,smoothstep(0.,.5,p.y))-abs(x+.05)),(1.05-length(vec2((p.x-.20)/.80,(p.y-.79)/.24)))*.5);if(k<-.12||p.y>.93)discard;}
        float n=fb(q*.30+s),n2=fb(q*.30+s+vec2(-.022,.016)*(vI==1.?vec2(-1.,1.):vec2(1.))),a=fb(vec2(q.x*.10,q.y*.85)+s);
        float d=body(p,n,a),al=smoothstep(.0,.62,d)*smoothstep(.02,.34,p.y+(n-.5)*.25)*(1.-smoothstep(.86,1.,abs(p.x)));
        if(al<.004)discard;
        float e=clamp(.5+(n-n2)*6.5,0.,1.),side=clamp(.5-p.x*.9*(vI==1.?-1.:1.),0.,1.);
        float l=clamp(.62*e+.34*side+.30*smoothstep(.1,.85,p.y)-.18,0.,1.);
        vec3 c=mix(mix(uMid,uZen,.42)*.95,uCloud*1.45+uGlow*.30,l); c=mix(c,skyBase(normalize(vec3(rd.x,.03,rd.z))),mix(.62,.20,smoothstep(0.,.6,p.y)));
        float fl=vI<.5?uFl.x:vI<1.5?uFl.y:uFl.z; vec2 f=p-vec2(.02,.42); c+=vec3(1.5,1.35,1.9)*fl*exp(-7.*dot(f,f))*(.15+1.5*n*n);
        if(uVeilK>0.)c=mix(c,veilCol(rd),veilOf(620.));
        gl_FragColor=vec4(c,al*.94);}`,{transparent:true,depthWrite:false,side:T.DoubleSide},{uFl:{value:v3()}});
    {const P=[],U_=[],I_=[],O2=k.at(100,0,0),h0=k.head(100);
      for(const[a,w,h,i]of[[.47,.30,.200,0],[-.37,.24,.150,1],[.98,.24,.150,2]]){const D=700,th=h0+a,c=v3(O2.x+Math.sin(th)*D,-6,O2.z-Math.cos(th)*D),X=v3(Math.cos(th),0,Math.sin(th)).multiplyScalar(w*D),H=h*D/.86;
        const q=(x,y)=>[c.x+X.x*x,c.y+H*y,c.z+X.z*x];for(const[x,y]of[[-1,0],[1,0],[1,1],[-1,0],[1,1],[-1,1]]){P.push(...q(x,y));U_.push(x,y);I_.push(i)}}
      const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U_,2));g.setAttribute('aI',new T.Float32BufferAttribute(I_,1));
      const m=new T.Mesh(g,cloudM);m.frustumCulled=false;m.renderOrder=-1;m.userData.tris=6;k.add(m,{shadow:false,crease:false,mirror:false})}
    yield;

    /* ---- air: the last of the sea fog behind, haze on the bay, and light inside the thunderhead ---- */
    k.mist(58,-34,1.2,70,5,{seed:.3});k.mist(62,30,1.2,60,5,{seed:.7});k.mist(240,-120,3,220,10,{seed:.5});
    yield;

    let rest=0;                                                                                                      // grows once the wagon stands at the stop: then the whole city of pins comes on, near to far
    return {update(dt,clock,ride){
      const here=ride.s>101||(ride.s>98.6&&Math.abs(ride.v||0)<.7);rest=ride.still?(ride.s>99.4?1:0):clamp(rest+(here?dt/2.6:-dt/1.2));
      const p=clamp((ride.s-79)/20.4), d=LEN*Math.pow(p,1.5)+(p>=1?9:0), wv=rest*1.12;                    // the route is drawn by the last twenty metres of the way in
      routeM.own.uDraw.value=spillM.own.uDraw.value=d;routeM.own.uWave.value=wv;
      halos.forEach(([g,at,c],i)=>{const on=smooth((d-at)/5),kk=(.02+(i?.2:.11)*on)*(1+.2*Math.sin(clock*1.3+i*1.7)*on);g.c[0]=c[0]*kk;g.c[1]=c[1]*kk;g.c[2]=c[2]*kk});
      farHalos.forEach(([g,sd,c],i)=>{const kk=.4*smooth((wv-sd)/.1)*(1+.3*Math.sin(clock*1.1+i*2.4));g.c[0]=c[0]*kk;g.c[1]=c[1]*kk;g.c[2]=c[2]*kk});
      const fl=i=>{const x=(clock*(.083+.019*i)+[.157,.527,.897][i])%1;return x<.16?Math.pow(Math.sin(PI*x/.16),2)*(.7+.3*Math.sin(clock*9.)):0};cloudM.uniforms.uFl.value.set(fl(0),fl(1),fl(2));
    }};
  }
});
