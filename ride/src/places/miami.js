/* Miami, United States, in the afterglow of a hot day. Collab Map.
   The wagon comes out of the sea fog on a low causeway over the turquoise bay. The sun is low behind its left shoulder, so everything ahead
   stands in the last warm light under a sky that goes from dusty blue to rose. To the left the open bay, a moored sloop, a pelican on a piling
   and the towers of downtown across the water. To the right a spit of pale sand with a painted lifeguard tower, the Stars and Stripes and
   coconut palms; behind it, where the rails reach the island, two Art Deco hotels with their neon just coming on, royal palms before them.
   At the stop the camera turns to the field team's van (door open, boxes, a map spread on the bonnet) at the head of an avenue of low stores:
   the city as the map, a pin over every corner store, and one line of light that runs up the avenue from pin to pin as the wagon arrives.
   Thunderheads stand behind the avenue, lit from inside now and then: the rain the wagon rides into next. */

/* ---- the colours of the project: Collab Map. Neutral for now; whoever dresses the stop in the brand changes only these ---- */
const BRAND={
  route:'#ffe6a0',      // the line of light that runs from pin to pin, and the route drawn on the paper map
  pin:'#ffc45c',        // heads and halos of the pins the route visits, and the stops on the paper map
  pin2:'#f6efe0',       // heads and lights of the other pins of the city, out to the horizon
  collar:'#111316',     // the dark point and the dark dot of every pin, and the rings of the stops on the paper map
  vanBody:'#f3f0e8',    // the van's paint
  vanStripe:'#ffd56e',  // the stripe along the van's side and on its sliding door
  vanTrim:'#131417',    // bumpers, sills, tyres, grille
  mapPaper:'#1b2229',   // the sheet on the bonnet (a dark print reads on a pale bonnet)
  mapStreet:'#46525c'   // its streets and folds
};
/* ---- the colours of the place ---- */
const CORAL=[2.2,.48,.38], AQUA=[.28,1.65,1.55];                 // neon
const SEA=-.3, AZ=.57;                                           // the bay lies 30 cm under the rails; the avenue leaves the stop 33 degrees to the right of them
const shoreS=u=>99-6*smooth((u-16)/30);                              // where the island's beach meets the bay, by distance from the rails
const paved=(s,u)=>smooth((u-2)/3)*smooth((s-shoreS(u)-9.5)/3);  // 1 on the paved island, 0 on sand, banks and water
const groundY=(s,u)=>{
  const bank=1-smooth((Math.abs(u)-3.4)/4.6); let y=-2.6+2.62*bank;                         // the causeway
  const m=smooth((u+1.5)/4);
  if(m>0){const d=s-shoreS(u),b=-2.6+2.62*smooth((d+12)/15)+.26*Math.exp(-Math.pow((d-6.5)/4,2))*smooth((u-4)/5);y=Math.max(y,mix(-2.6,b,m))}   // the beach and the island
  return y};
/* clouds and towers for the painted horizon */
const bell=(a,c,w,p=2.4)=>Math.exp(-Math.pow(Math.abs((a-c)/w),p)), scallop=(a,f,s)=>{const x=a*f+s,q=2*(x-Math.floor(x))-1;return Math.sqrt(1-q*q)};
const heap=(a,list,f)=>{let e=0;for(const[h,c,w,p]of list)e=Math.max(e,h*bell(a,c,w,p));const y=e*(.80+.20*scallop(a,f,.2))+Math.sqrt(e)*(.012*scallop(a,f*2.3,.6)+.006*scallop(a,f*5.1,.1))-.014;return y>.003?y:-1};
const TALL=[[.205,.66,.125,4.5],[.15,.47,.085,4],[.172,.88,.10,4],[.10,1.08,.09,3.5],[.075,.31,.06,3.5],[.12,-.37,.10,4.5],[.088,-.22,.06,4],[.062,-.53,.06,3.5],[.06,-1.5,.3],[.05,2.2,.3]];   // a thunderhead: towers,
const LOW=[[.125,.60,.17,3.5],[.11,.82,.12,3.5],[.08,.40,.09,3],[.06,1.05,.11,3],[.07,-.30,.15,3.5],[.05,-.55,.07,3]];                                                   // the heaped cloud in front of them,
const BASE=[[.07,.66,.3,3],[.046,1.0,.18,2.5],[.036,-.34,.26,3]];                                                                            // and the dark shelf they stand on
const towers=(a,a0,a1,n,seed,lo,hi)=>{
  if(a<a0||a>a1)return .003; const x=(a-a0)/(a1-a0)*n,i=Math.floor(x),f=x-i,r=wave(i,seed),r2=wave(i,seed+5),r3=wave(i,seed+9);
  const env=Math.pow(Math.sin(Math.PI*(a-a0)/(a1-a0)),.55),wd=.56+.36*r2; let h=mix(lo,hi,r*r)*(.35+.65*env);
  if(f>wd)return .003+.2*h*(r3>.45?1:0);                         // a gap, or a low podium between two towers
  const g=f/wd; if(r2>.45&&(g<.2||g>.8))h*=.86; if(r>.7&&Math.abs(g-.5)<.06)h*=1.12;   // a setback crown, a mast
  return h};

place('miami',{
  track:{stop:100,in:40,bends:[[5,.011,.3]],poles:false},        // the fog is left a little earlier than usual, so that the wide view is clear
  grade:[
    {s:42, zen:L('#3e6db3',.62),mid:L('#f7ba8a',.6),hor:L('#d3a29e',.58),glow:[.9,.42,.2],az:-2.25,elev:.060,sun:[1.6,.9,.5],amb:L('#8f90b6',.54),bounce:L('#4a9a9c',.36),
      stars:0,haze:.0008,mist:.0018,night:.25,exp:1.02,brine:L('#16a9b2',1.7),floor:L('#84e6d4',1.5),cloud:L('#f6b3a0',.6),clouds:.35,sat:1.08,vig:.46},
    {s:100,elev:.036,sun:[1.3,.66,.33],zen:L('#2f5699',.60),mid:L('#ea9f8c',.53),night:.45,exp:1.05,stars:.06},
    {s:150,elev:.012,sun:[.7,.3,.15],zen:L('#213f7a',.55),night:.66,exp:1.08,stars:.2}
  ],
  sky:{disc:.9,horizon:{glow:[1.6,1.05,.6],layers:[
    {h:a=>heap(a,TALL,15.7),col:L('#ffb39c',2.9),haze:.10,relief:.34},
    {h:a=>heap(a,LOW,21.3),col:L('#ee8d8a',2.3),haze:.12,relief:.26},
    {h:a=>heap(a,BASE,6.1),col:L('#565c88',1.5),haze:.24,relief:.08},
    {h:a=>Math.max(towers(a,-.70,-.05,34,3,.016,.07),a<0?towers(a,-.86,-.22,24,11,.01,.04):.003),col:L('#6f7396',1.2),haze:.5,relief:.25,lights:[.45,320,1.1,.35]}]}},
  water:{level:SEA,ripple:1.1,wake:.25,matte:.7},
  land:{height:groundY,
    col:(s,u,y)=>{const isl=paved(s,u),
      sand=mix(L('#e3cc9c',1.9),L('#f0dcb0',2.0),wave(s*.21+u*.13,4)*.6+wave(u*.37-s*.11,8)*.4),
      c=mix(sand,L('#5d5966',.86),isl);
      return[c[0],c[1],c[2],isl*.09+(1-isl)*.8*smooth((SEA+.32-y)/.3)]},
    rough:(s,u)=>mix(.5,.2,paved(s,u)),surf:.1,sparkle:.14,mirror:false,bedCol:[.2,.185,.17]},
  wind:[-1,.12,.8],
  look:{aim:[118.2,11.4],aimNarrow:[150.5,32.3],side:[.38,0],horizon:[-.16,.3],reach:[.75,.62],dim:[.44,.5]},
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
      x.fillStyle='#24353f';x.beginPath();x.moveTo(0,0);x.lineTo(170,0);x.bezierCurveTo(120,130,215,260,130,mh);x.lineTo(0,mh);x.fill();                 // the bay
      x.save();x.translate(340,224);x.rotate(-.2);const R=[[-2,4],[-2,2],[0,2],[0,-1],[2,-1],[2,-3],[4,-3],[4,1],[6,1]].map(q=>[q[0]*46,q[1]*38]);
      x.lineJoin=x.lineCap='round';for(const[w,a]of[[26,.22],[11,1]]){x.globalAlpha=a;x.strokeStyle=BRAND.route;x.lineWidth=w;x.beginPath();R.forEach((q,i)=>i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1]));x.stroke()}
      x.globalAlpha=1;for(const q of R){x.fillStyle=BRAND.collar;x.beginPath();x.arc(q[0],q[1],13,0,7);x.fill();x.fillStyle=BRAND.pin;x.beginPath();x.arc(q[0],q[1],8,0,7);x.fill()}
      x.restore();
      x.strokeStyle='#d9d3c4';x.lineWidth=20;x.strokeRect(0,0,mw,mh);                                                                              // the white margin of a printed sheet
      for(let i=1;i<4;i++){x.fillStyle='rgba(0,0,0,.30)';x.fillRect(i*mw/4-2,0,3,mh);x.fillStyle='rgba(255,255,255,.16)';x.fillRect(i*mw/4+1,0,2,mh)}     // its folds
      x.fillStyle='rgba(0,0,0,.30)';x.fillRect(0,mh/2-2,mw,3);x.fillStyle='rgba(255,255,255,.16)';x.fillRect(0,mh/2+1,mw,2);x.restore();
      AWN.forEach(([a,c],n)=>{for(let i=0;i<8;i++){x.fillStyle=i%2?c:a;x.fillRect(n*176+i*20,480,20,128)}});                                        // awning cloth
      x.fillStyle='#f3f0e7';x.fillRect(720,480,144,192);x.fillStyle='#a3abb2';for(let i=0;i<9;i++){x.fillRect(752,512+i*17,92,3);x.fillRect(734,508+i*17,10,10)}
      x.strokeStyle='#39424a';x.lineWidth=4;x.beginPath();x.moveTo(740,664);x.lineTo(772,648);x.lineTo(800,660);x.lineTo(846,640);x.stroke();        // the clipboard's sheet
    });
    /* painted walls, metal and glass are calm: the grain every surface is given is taken back out of these */
    const CALM='{float g_=texture2D(uN,vec2(w.x+w.z,w.y*3.)*.23).b,g2_=texture2D(uN,vec2(w.x-w.z,w.y)*1.1).b;col*=mix(1.,1.04/(.62+.5*g_+.34*g2_),.82);}';
    const M=k.material({tex:atlas,look:CALM});
    /* the route and its pins: the line is drawn as far as uDraw (in stops), a pin appears as the line reaches it, the far pins appear in a wave */
    const routeM=k.material({uv:true,uniforms:{uDraw:0,uWave:0},look:`
      if(uv.x>=0.){ if(uv.y<.5){ if(uv.x>uDraw)discard; float hd=1.-smoothstep(0.,.5,uDraw-uv.x); glow=.6+1.9*hd+1.0*pow(.5+.5*sin(uv.x*2.1-uT*1.5),22.); }
        else{ if(hash(vec3(gl_FragCoord.xy,3.))>smoothstep(0.,.22,uDraw-uv.x)*1.05)discard; glow*=1.+.9*(1.-smoothstep(.3,2.4,uDraw-uv.x)); } }
      else if(hash(vec3(gl_FragCoord.xy,3.))>smoothstep(0.,.1,uWave-seed)*1.05)discard;`});
    /* palm fronds: near the eye each is a comb of leaflets, far away the comb closes into one calm blade */
    const palmM=k.material({uv:true,thin:.32,wind:'w.xyz+=gust(w.xyz,seed)*sway*sway*.55;',look:`
      if(uv.x>=0.){float ax=abs(uv.y),open=1.-smoothstep(15.,44.,t),lf=fract(uv.x*30.-ax*2.4);
        if(lf>1.-.46*open*smoothstep(.05,.4,ax))discard;
        col*=mix(1.,.72+.56*lf,open)*(.78+.22*ax);}`});
    const flagM=k.material({tex:flagT,uniforms:{uFly:[-1,0,0],uLen:3.4},wind:`
      {float x=v*uLen,ph=x*2.5-uT*4.2+w.y*.9,ph2=x*4.4-uT*6.3-w.y*1.6,gs=.75+.25*sin(uT*.6+1.),a=.15*sin(ph)+.055*sin(ph2),d=.15*2.5*cos(ph)+.055*4.4*cos(ph2);
       w.xyz+=n*sway*a*gs; w.y-=sway*sway*(.2+.08*sin(uT*.8)); n=normalize(n-uFly*d*sway*gs);}`});
    yield;

    /* ---- an Art Deco hotel: rounded corners with a ribbon of glass under each eyebrow, a stepped pylon, portholes in the frieze, a porch ---- */
    const GLASS=hex('#16232e'), LIT=[1.0,.66,.36], STONE=hex('#cfc6b6');
    function hotel(b,o){
      const {W,D,R,fl,wall:cw,trim:ct,acc:ca,neon:nA,neon2:nB,g=3.7,f=3.05,fr=1.4,sd=0}=o, H=g+f*fl, top=H+fr, n=10, pz=3.3, xl=-W/2+R, xr=W/2-R;
      const P=planOf(W,D,R,R,0,n), Pg=planOf(W,D,R,R,-.2,n);
      const sides=(Q,y0,y1,col,q)=>{wall(b,Q,y0,y1,col,q,0,n+1);wall(b,Q,y0,y1,col,q,n+2,2*n+3)};
      const pane=(x0,y0,x1,y1,lit,z=-.17)=>b.quad(v3(x0,y0,z),v3(x1,y0,z),v3(x1,y1,z),v3(x0,y1,z),lit?LIT:GLASS,lit?{e:-lit,metal:-1}:{metal:.85});
      sides(P,0,g+.95,cw);
      for(let i=0;i<fl;i++){const y=g+i*f, lit=(i+sd)%2===0;
        sides(P,y+2.45,i<fl-1?y+f+.95:top,cw);
        wall(b,P,y+.95,y+2.45,cw,{},0,1);wall(b,P,y+.95,y+2.45,cw,{},2*n+2,2*n+3);                    // the straight flanks
        for(const[a,z]of[[1,n+1],[n+2,2*n+2]])wall(b,Pg,y+.95,y+2.45,lit?LIT:GLASS,lit?{e:-.5,metal:-1}:{metal:.85},a,z);   // glass round the corner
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
      wall(b,planOf(W,D,R,R,.13,n),top+.02,top+.11,nA,{e:-1.5},1,2*n+2);                               // neon along the coping
      // the pylon: a stepped board with the door and three slots of glass
      const T1=top+.5,T2=top+1.1,T3=top+1.7;
      b.cut([[-1.5,0],[1.5,0],[1.5,T1],[1,T1],[1,T2],[.5,T2],[.5,T3],[-.5,T3],[-.5,T2],[-1,T2],[-1,T1],[-1.5,T1]],0,.8,ct,{},
        [rect(-.85,.5,.85,3.0),rect(-.3,g+.55,.3,top-.25),rect(-1.08,g+.55,-.76,top-.25),rect(.76,g+.55,1.08,top-.25)]);
      pane(-.85,.5,.85,3.0,1.0,.12);pane(-.3,g+.55,.3,top-.25,.9,.12);pane(-1.08,g+.55,-.76,top-.25,.6,.12);pane(.76,g+.55,1.08,top-.25,.6,.12);
      b.box(0,1.75,.16,.06,2.5,.08,ct);b.box(0,2.45,.16,1.7,.06,.08,ct);
      b.box(0,T3+.6,.4,.2,1.2,.6,ct);b.box(0,T3+.6,.72,.07,1.1,.05,nB,{e:-1.5});
      for(const x of[-1.38,1.38])b.box(x,(g+T1)/2+.25,.83,.07,T1-g-.6,.05,nB,{e:-1.5});
      // the porch: terrace, steps, two columns, a canopy with rounded corners and a line of neon
      sub(b,0,0,pz,0,()=>{slab(b,planOf(W+.5,pz+.3,1.4,1.4,0,8),3.2,3.45,ct);wall(b,planOf(W+.5,pz+.3,1.4,1.4,.03,8),3.28,3.37,nB,{e:-1.4},1,18);
        slab(b,planOf(W+.1,pz,1.3,1.3,0,8),0,.45,STONE)});
      for(const x of[-1,1]){b.tube([x*(W/2-1.1),.45,pz-.75],[x*(W/2-1.1),3.2,pz-.75],.13,.13,12,ct,{cap:false});
        b.box(x*(W/4+.95),.85,pz-.4,W/2-2.6,.8,.55,hex('#2f5a34'),{k:.8})}
      for(let i=0;i<3;i++)b.box(0,.375-.15*i,pz+.15+.3*i,3,.15,.3,STONE,{k:.92});
      k.glow(b.pt(0,2.3,pz-1.2),6,WARM,.45);
    }
    {const b=bench();
      b.on(184,10.75,0,0);hotel(b,{W:12.5,D:13,R:2.0,fl:2,wall:hex('#aee0cc'),trim:hex('#f6f1e6'),acc:hex('#ef8d78'),neon:AQUA,neon2:CORAL,sd:0});
      b.on(184,24.75,0,0);hotel(b,{W:12.5,D:13,R:1.5,fl:2,g:3.9,f:3.25,fr:1.5,wall:hex('#f3ada2'),trim:hex('#f7f2e8'),acc:hex('#58c2bc'),neon:CORAL,neon2:AQUA,sd:1});
      // a taller house behind them, plain, for depth
      b.on(214,13,0,0);const cw=hex('#f1e2bd'),ct=hex('#f6f1e6');b.box(0,8.2,-6,17,16.4,12,cw);b.box(0,16.5,-6,17.3,.2,12.3,ct);
      for(let i=0;i<5;i++){b.box(0,3.2*i+3.0,.35,17.4,.12,.9,ct);b.box(0,3.2*i+1.9,.02,15.6,1.5,.06,GLASS,{metal:.85});for(let j=-3;j<=3;j++)b.box(j*2.25,3.2*i+1.9,.04,.12,1.5,.1,ct)}
      b.box(-5.2,17.6,-6,3,2.2,3,cw);b.box(-5.2,18.75,-6,3.2,.14,3.2,ct);
      k.put(b,M)}
    yield;

    /* ---- the ground between: sidewalks, the park, the wall along the beach ---- */
    {const b=bench(), walk=hex('#b7b0a3'), lawn=hex('#55803a');
      onAv(b,0,0,0);b.box(-7,.095,-105.5,3,.15,169,walk,{k:.8});b.box(7,.095,-116,3,.15,148,walk,{k:.8});
      {const paint=hex('#efe6cf');for(let t=50;t<186;t+=8)b.box(0,.03,-(t+1.6),.16,.022,3.2,paint,{k:.9});            // the centre line of the avenue
        for(let i=0;i<9;i++)b.box(-4.4+i*1.1,.03,-44.2,.55,.022,3.4,paint,{k:.95})}                                     // and a crossing at its mouth
      b.own();const A=av(21,-8.6),B=k.at(170.9,4.3,G0),D=av(62,-8.6),tri=[A,B,D];
      cap(b,tri.map(p=>[p.x,p.z]),.09,lawn,{k:.74});tri.forEach((p,i)=>{const q=tri[(i+1)%3];b.beam([p.x,.09,p.z],[q.x,.09,q.z],.26,.2,walk,{k:.8})});
      const F=[k.at(176.4,4.3),k.at(180.5,4.3),k.at(180.5,31.6),k.at(176.4,31.6)];cap(b,F.map(p=>[p.x,p.z]),.09,lawn,{k:.74});F.forEach((p,i)=>{const q=F[(i+1)%4];b.beam([p.x,.09,p.z],[q.x,.09,q.z],.26,.2,walk,{k:.8})});
      const wl=[];for(let u=15.5;u<=78.5;u+=3.5)wl.push(k.at(shoreS(u)+10.2,u,0));                             // the low wall between sand and street, with a way through
      for(let i=0;i<wl.length-1;i++){if(i===3)continue;const a=wl[i],c=wl[i+1];b.beam([a.x,.28,a.z],[c.x,.28,c.z],.38,.56,hex('#d8ccb6'),{k:.9});b.beam([a.x,.585,a.z],[c.x,.585,c.z],.5,.07,hex('#e6dcc8'))}
      {const a=k.at(shoreS(2.6)+10.2,2.6,0),c=wl[0],t0=av(21,-8.6);b.beam([a.x,.06,a.z],[c.x,.06,c.z],.3,.12,walk,{k:.8});b.beam([a.x,.06,a.z],[t0.x,.06,t0.z],.3,.12,walk,{k:.8});b.box(c.x,.36,c.z,.56,.72,.56,hex('#e6dcc8'))}
      // a boardwalk over the sand, from the rails to the street
      {const a=[103,1.9],c=[109.4,7.6],n=44,dx=c[0]-a[0],du=c[1]-a[1],l=Math.hypot(dx,du),tn=Math.atan2(du,dx),wood=hex('#a48a6c');
        for(let i=0;i<n;i++){const t=(i+.5)/n;b.on(a[0]+dx*t,a[1]+du*t,.035,tn);b.box(0,0,0,1.5,.05,l/n-.035,wood,{k:.82+.3*wave(i*1.7,3)})}}
      k.put(b,M)}

    /* ---- the avenue: low blocks of stores, a corner store with a lit awning at the near end of each ---- */
    function shops(b,o){
      const {len,dep,h,wall:cw,trim:ct,acc:ca,flip,aw,lit=1}=o, uw=len/3, holes=[], sp=(p,q)=>flip?[len-q,len-p]:[p,q];
      const pane=(x0,y0,x1,y1,e)=>b.quad(v3(x0,y0,-.14),v3(x1,y0,-.14),v3(x1,y1,-.14),v3(x0,y1,-.14),e?LIT:GLASS,e?{e:-e,metal:-1}:{metal:.85});
      for(let i=0;i<3;i++){const [a0,a1]=sp(i*uw+.55,(i+1)*uw-2.05),[d0,d1]=sp((i+1)*uw-1.7,(i+1)*uw-.6),e=i?(i+o.sd)%2?.3:0:.6*lit;
        holes.push(rect(a0,.5,a1,2.7),rect(d0,.06,d1,2.55));pane(a0,.5,a1,2.7,e);pane(d0,.06,d1,2.55,e*.8);
        b.box((a0+a1)/2,.44,.04,a1-a0+.2,.1,.28,ct);for(const f of[1/3,2/3])b.box(a0+(a1-a0)*f,1.6,-.07,.09,2.2,.1,ct);b.box((a0+a1)/2,2.2,-.07,a1-a0,.08,.1,ct);b.box((d0+d1)/2,2.1,-.07,d1-d0,.06,.1,ct)}
      b.cut(rect(0,0,len,h),-.2,.2,cw,{},holes);
      const side=(x,plain)=>{if(plain){b.quad(v3(x,0,-dep),v3(x,0,-.2),v3(x,h,-.2),v3(x,h,-dep),cw);return}
        sub(b,x,0,0,flip?PI/2:-PI/2,()=>{const q=flip?[.9,4.3]:[-4.3,-.9],r=flip?[.2,dep]:[-dep,-.2];                       // the corner store looks into the side street too
          b.cut(rect(r[0],0,r[1],h),-.2,.2,cw,{},[rect(q[0],.5,q[1],2.7)]);b.quad(v3(q[0],.5,-.14),v3(q[1],.5,-.14),v3(q[1],2.7,-.14),v3(q[0],2.7,-.14),LIT,{e:-.4*lit,metal:-1});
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
    {const b=bench(), trim=hex('#f5f0e6');let n=0;
      for(const[t0,side]of[[46,1],[70,-1],[76,1],[100,-1],[106,1],[130,-1],[136,1],[160,-1],[166,1]]){const [cw,ca,ai]=PAL[n%PAL.length], h=4.2+.5*((n*7)%3)/2;
        if(side<0)onAv(b,t0,-8.5,G0,-PI/2);else onAv(b,t0+22,8.5,G0,PI/2);
        pins.push([shops(b,{len:22,dep:side<0?7.5:9,h,wall:L(cw,.84),trim,acc:hex(ca),flip:side>0,aw:AT(ai*176+2,482,156,124),sd:n}),side]);n++}
      k.put(b,M)}
    yield;

    /* ---- far blocks, to the horizon: the same city, drawn with a broader brush ---- */
    const farSpots=[], farPins=[];
    {const b=bench();b.own();b.box(0,2.1,-4.5,22,4.2,9,[1,1,1]);b.box(0,4.26,-4.5,22.2,.12,9.2,hex('#f5f0e6'));b.box(0,1.6,.03,19,2.0,.06,LIT,{e:-.3,metal:-1});b.box(0,3.5,.04,22.06,.16,.08,hex('#e8705f'));
      const rows=[[8.5,196],[30,106],[51.5,166],[-8.5,190],[-30,160],[-51.5,190]];let n=0;
      for(const[w0,tA]of rows)for(let t0=tA;t0<=346;t0+=30){const side=Math.sign(w0),c=hex(PAL[(n*5+2)%PAL.length][0]);n++;
        farSpots.push({p:av(side<0?t0+11:t0+11,w0),turn:TH+(side<0?-PI/2:PI/2),col:c,k:1});
        farPins.push(av(side<0?t0+2.4:t0+2.4,w0+side*2.3,4.25+G0))}
      k.scatter(b,farSpots,M)}

    /* ---- the pins, and the line of light that runs from one to the next ---- */
    const pinCol=hex(BRAND.pin), pin2=hex(BRAND.pin2), collar=hex(BRAND.collar), routeCol=hex(BRAND.route);
    const headP=[];for(let i=0;i<=8;i++){const a=-.87+(PI/2+.87)*i/8;headP.push([2.35+.85*Math.sin(a),.85*Math.cos(a)])}
    const pinOn=(b,col,order,sg=16)=>{const n0=b.n;b.lathe([[0,0],[.55,.2],[1.25,.42],headP[0]],sg-2,collar,{metal:.3});
      b.lathe(headP,sg,col,{e:1.25});
      b.tube([0,2.35,.79],[0,2.35,.87],.3,.3,sg,collar);tag(b,n0,order??-1,order==null?-1:1)};                                             // the dark dot of a map pin, turned to the avenue
    const VAN=[117.7,11.3,-.13], vb=bench().on(VAN[0],VAN[1],0,VAN[2]);                                 // the van stands here; the route begins at the map on its bonnet
    const far3=[22,1,24,3,26].map(i=>farPins[i]);                                            // the route goes on over the far blocks
    const Q=[vb.pt(-.15,1.62,2.02),...pins.map(q=>q[0].clone().setY(q[0].y+2.35)),...far3.map(p=>p.clone().setY(p.y+2.35*.8))], N=Q.length-1, halos=[], farHalos=[];
    {const b=bench();
      pins.forEach(([p],i)=>{b.m.makeRotationY(-TH).setPosition(p);pinOn(b,pinCol,i+1);halos.push(k.glow(p.clone().setY(p.y+2.35),7,pinCol,0,{live:true}))});
      b.own();const eye=k.at(100,0,1.8);
      for(let i=0;i<N;i++){const A=Q[i],B=Q[i+1],d=v3().subVectors(B,A),l2=d.lengthSq(),r=p=>Math.max(.042,p.distanceTo(eye)*.0006),n0=b.n;
        b.tube([A.x,A.y,A.z],[B.x,B.y,B.z],r(A),r(B),6,routeCol,{cap:false});tag(b,n0,(x,y,z)=>i+clamp(((x-A.x)*d.x+(y-A.y)*d.y+(z-A.z)*d.z)/l2),0)}
      k.put(b,routeM,{shadow:false})}
    {const b=bench();b.own();pinOn(b,pin2,null,10);
      const spots=farPins.map((p,i)=>{const on=far3.indexOf(p),sd=clamp((p.distanceTo(O)-170)/260)*.92;farHalos.push([k.glow(p.clone().setY(p.y+1.9),5,on<0?pin2:pinCol,0,{live:true}),sd,on<0?pin2:pinCol]);
        return {p,turn:TH,k:.8,seed:sd,col:on<0?[1,1,1]:[pinCol[0]/pin2[0],pinCol[1]/pin2[1],pinCol[2]/pin2[2]]}});
      k.scatter(b,spots,routeM,{shadow:false});
      for(let i=0;i<64;i++){const t=360+rr(0,520),w=rr(-1,1)*(60+t*.42),p=av(t,w,rr(5,8)),sd=.93+rr(0,.07);farHalos.push([k.glow(p,3.2,pin2,0,{live:true}),sd,pin2])}}   // and farther still, only their lights
    yield;

    /* ---- the lifeguard tower on the sand ---- */
    {const b=bench(), wh=hex('#f4efe4'), aq=hex('#3fc1bb'), ye=hex('#f6cf52'), pk=hex('#ee5d8c'), wood=hex('#b79c7c');
      b.on(102.5,11.5,0,.35); const dk=1.5, hw=1.3, hy=dk+.12, hh=2.15, ey=hy+hh;
      for(const x of[-1.55,1.55])for(const z of[-1.55,0,1.55])b.tube([x,-.5,z],[x,dk,z],.085,.075,8,wh,{k:.9});
      for(const z of[-1.55,1.55]){b.beam([-1.55,.2,z],[1.55,dk-.2,z],.07,.05,wh,{k:.85});b.beam([1.55,.2,z],[-1.55,dk-.2,z],.07,.05,wh,{k:.85})}
      b.box(0,dk+.06,0,3.9,.12,3.9,wh);b.box(0,dk-.07,0,3.7,.14,3.7,wood,{k:.7});
      b.cut(rect(-hw,hy,hw,ey),hw-.08,.08,aq,{},[rect(-.8,hy+.85,.8,hy+1.75)]);                           // the front, with the lookout window
      b.quad(v3(-.8,hy+.85,hw-.06),v3(.8,hy+.85,hw-.06),v3(.8,hy+1.75,hw-.06),v3(-.8,hy+1.75,hw-.06),hex('#18252d'),{metal:.5});
      b.box(0,hy+1.64,hw+.34,1.72,.05,.74,ye,{rx:.4});for(const x of[-.8,.8])b.beam([x,hy+.9,hw+.02],[x,hy+1.5,hw+.64],.035,.035,wh);   // its shutter, propped open
      b.box(0,hy+hh/2,-.04,2*hw,hh,2*hw-.08,aq);b.box(0,hy+.5,-.04,2*hw+.06,.24,2*hw-.02,ye);b.box(0,hy+.5,hw+.015,2*hw,.24,.03,ye);
      b.box(hw+.02,hy+.93,-.3,.04,1.8,.8,pk);for(const x of[-hw,hw])for(const z of[-hw,hw])b.box(x,hy+hh/2,z,.13,hh,.13,wh);
      const E=(x,z)=>v3(x*2.3,ey+.06,z*2.3), Tp=(x,z)=>v3(x*.28,ey+1.1,z*.28);b.box(0,ey,0,4.6,.1,4.6,wh);
      for(const[a,c]of[[[-1,1],[1,1]],[[1,1],[1,-1]],[[1,-1],[-1,-1]],[[-1,-1],[-1,1]]])b.quad(E(...a),E(...c),Tp(...c),Tp(...a),pk);
      b.quad(Tp(-1,1),Tp(1,1),Tp(1,-1),Tp(-1,-1),pk);ball(b,0,ey+1.24,0,.15,.15,.15,ye,{},10,6);
      const posts=new Set, rail=(a,c)=>{for(const y of[dk+.62,dk+1.08])b.beam([a[0],y,a[1]],[c[0],y,c[1]],.06,.06,wh);for(const q of[a,c]){const id=q.join();if(!posts.has(id)){posts.add(id);b.box(q[0],dk+.6,q[1],.08,1.0,.08,wh)}}};
      rail([-1.88,1.88],[-1.88,-1.88]);rail([-1.88,-1.88],[1.88,-1.88]);rail([-1.88,1.88],[1.88,1.88]);rail([1.88,-1.88],[1.88,-.75]);rail([1.88,.75],[1.88,1.88]);
      b.beam([1.95,dk+.06,0],[5.5,-.16,0],1.4,.1,wood,{k:.85});                                         // the ramp down to the sand
      for(const z of[-.72,.72]){b.beam([1.88,dk+1.08,z],[5.4,.84,z],.06,.06,wh);b.box(5.4,.36,z,.08,1.0,.08,wh);b.box(3.64,1.23,z,.08,.96,.08,wh)}
      k.put(b,M);k.smudge(102.5,11.5,3.2,3.2,.55)}

    /* ---- the Stars and Stripes on its pole: the wind comes off the ocean, so the cloth streams towards the bay ---- */
    {const b=bench(), Hp=9.6, Lf=3.42, Hf=1.8;b.on(104.5,15.2,0,0);
      b.tube([0,-.4,0],[0,Hp,0],.075,.045,10,hex('#eeeae0'),{metal:.25});b.lathe([[0,.36],[.12,.36],[.2,.2],[.34,.1],[.42,.085]],14,hex('#c9c2b4'));
      b.lathe([[Hp,.045],[Hp+.04,.07],[Hp+.12,.1],[Hp+.2,.07],[Hp+.24,0]],10,hex('#d9b44a'),{metal:.6});k.put(b,M);k.smudge(104.5,15.2,.7,.7,.5);
      const f=bench();f.on(104.5,15.2,0,0);
      f.sheet((i,j)=>[-.06-i*Lf,Hp-.14-Hf+j*Hf,0],26,12,[1,1,1],{uv:[0,0,1,1],sway:(i,j)=>Math.min(1,i*1.5),v:(i,j)=>i});
      const h=k.head(104.5);flagM.own.uFly.value.set(-Math.cos(h),0,-Math.sin(h));flagM.own.uLen.value=Lf;k.put(f,flagM,{shadow:false})}
    yield;

    /* ---- palms. A frond leaves the crown at an angle and bends over; its two wings hang from the rib ---- */
    const frond=(b,o)=>{const {y0,x0=0,z0=0,az,up,len,droop,w,fold,col}=o,ca=Math.cos(az),sa=Math.sin(az),S=64,H=[0],Y=[0],F=[up];
      for(let i=1;i<=S;i++){const f=up-droop*Math.pow(i/S,1.25);H.push(H[i-1]+Math.cos(f)*len/S);Y.push(Y[i-1]+Math.sin(f)*len/S);F.push(f)}
      b.sheet((i,j)=>{const q=Math.round(i*S),f=F[q],wd=w*Math.pow(Math.sin(PI*(.05+.95*i)),.55)*smooth(i/.13),e=(j-.5)*2,
          cx=H[q]+(-Math.sin(f))*-Math.abs(e)*wd*Math.sin(fold),cy=Y[q]-Math.cos(f)*Math.abs(e)*wd*Math.sin(fold),sw=e*wd*Math.cos(fold);
        return[x0+ca*cx-sa*sw,y0+cy,z0+sa*cx+ca*sw]},10,2,col,{uv:[0,-1,1,1],sway:(i,j)=>i,ao:(i,j)=>.55+.45*i})};
    {const b=bench();b.own();const bark=hex('#b5ad9e'),green=hex('#4f7d39');                              // the royal palm: a pale smooth column, a green crownshaft, a round head
      b.lathe([[-.3,.37,.8],[.4,.31,.85],[2.5,.24],[5.6,.27,1.05],[8.6,.22],[10.2,.19,.95]],10,bark);
      b.lathe([[10.2,.2],[10.55,.245],[11.3,.2],[11.9,.11],[12.05,.05]],10,hex('#7da24f'));
      for(let i=0;i<5;i++)frond(b,{y0:11.95,az:i/5*TAU+.3,up:1.1,len:3.5,droop:1.35,w:.62,fold:.75,col:hex('#5c8a3f')});
      for(let i=0;i<6;i++)frond(b,{y0:11.85,az:i/6*TAU+.9,up:.55,len:4.2,droop:1.5,w:.7,fold:.8,col:green});
      for(let i=0;i<5;i++)frond(b,{y0:11.75,az:i/5*TAU+1.6,up:-.05,len:4.0,droop:1.15,w:.66,fold:.85,col:green,});
      const sp=[[178.6,3.7,1],[178.2,17.75,1.04],[178.6,31.9,.97]].map(([s,u,kk],i)=>({s,u,k:kk,turn:i*1.7,seed:rnd()}));
      for(const[t,w]of[[57,6.2],[87,6.2],[117,6.2],[147,6.2],[177,6.2],[81,-6.2],[111,-6.2],[141,-6.2],[171,-6.2]])sp.push({p:av(t,w,G0+.14),k:rr(.92,1.06),turn:rr(0,6),seed:rnd()});
      k.scatter(b,sp,palmM,{reach:3});
      for(const q of sp){if(q.p){const[s,u]=k.where(q.p.x,q.p.z);k.smudge(s,u,1.1,1.1,.5,0,.18)}else k.smudge(q.s,q.u,1.1,1.1,.5,0,.1)}}
    {const b=bench();b.own();const bark=hex('#8d7c69');                                                  // the coconut palm: a leaning ringed trunk, a wide loose head
      const T_=[[0,-.4,0],[.1,.9,0],[.3,2.1,0],[.62,3.3,0],[1.04,4.4,0],[1.55,5.4,0],[2.1,6.3,0],[2.5,6.9,0]];
      for(let i=0;i<T_.length-1;i++)b.tube(T_[i],T_[i+1],.22-.014*i,.22-.014*(i+1),8,bark,{k:i%2?.82:1,cap:false});
      const top=T_[T_.length-1];
      for(let i=0;i<5;i++)frond(b,{x0:top[0],y0:top[1],az:i/5*TAU+.2,up:.95,len:3.4,droop:1.6,w:.6,fold:.32,col:hex('#76923f')});
      for(let i=0;i<6;i++)frond(b,{x0:top[0],y0:top[1]-.05,az:i/6*TAU+.7,up:.38,len:4.5,droop:1.75,w:.68,fold:.36,col:hex('#638a3a')});
      for(let i=0;i<5;i++)frond(b,{x0:top[0],y0:top[1]-.12,az:i/5*TAU+1.3,up:-.3,len:4.2,droop:1.25,w:.62,fold:.42,col:hex('#5b7f38')});
      for(const[x,z]of[[.16,.1],[-.14,.12],[.02,-.2]])ball(b,top[0]+x,top[1]-.32,z,.15,.17,.15,hex('#6a6f2e'),{},6,4);
      const sp=[[111,16.6,1,2.6],[114,19.5,.9,.4],[108.5,18.3,1.08,3.6],[123.5,26.3,1,2.2],[126.5,30.5,.9,5]].map(([s,u,kk,turn])=>({s,u,k:kk,turn,seed:rnd()}));
      k.scatter(b,sp,palmM,{reach:3});for(const q of sp)k.smudge(q.s,q.u,.9,.9,.5)}
    yield;

    /* ---- the field team, told by its things: a van with its sliding door open, boxes, the map spread on the bonnet, a clipboard, a phone ---- */
    {const b=bench(), body=hex(BRAND.vanBody), trim=hex(BRAND.vanTrim), stripe=hex(BRAND.vanStripe), W2=1.0, dark=hex('#26292e'), kraft=hex('#b58d5f'), tape=hex('#d9c7a0');
      b.on(VAN[0],VAN[1],0,VAN[2]);
      const PR=[[-2.65,.42],[-2.65,2.2],[-2.56,2.33],[-2.4,2.38],[.95,2.38],[1.22,2.33],[1.38,2.22],[2.06,1.32],[2.48,1.16],[2.62,1.02],[2.66,.62],[2.6,.42]], out=PR.map(([z,y])=>[-z,y]);   // the side, front towards +z
      sub(b,0,0,0,PI/2,()=>{b.cut(out,W2-.04,.04,body);b.cut(out,-W2,.04,body,{},[rect(.12,.62,1.36,2.02)])});
      PR.forEach((p,i)=>{const q=PR[(i+1)%PR.length];b.quad(v3(-W2+.04,p[1],p[0]),v3(W2-.04,p[1],p[0]),v3(W2-.04,q[1],q[0]),v3(-W2+.04,q[1],q[0]),i===6?GLASS:i>=10?trim:body,i===6?{metal:.85}:{})});
      b.box(0,.8,2.655,1.25,.2,.03,trim);b.box(0,.5,2.6,2.02,.2,.2,trim);for(const x of[-.72,.72])b.box(x,.98,2.632,.36,.13,.04,[1,.93,.78],{e:-1.1});
      for(const x of[-1,1]){b.box(x*1.13,1.55,1.5,.1,.24,.16,trim);b.box(x*1.04,1.5,1.5,.12,.05,.06,trim);
        const X=x*(W2+.005);b.quad(v3(X,1.36,.45),v3(X,1.36,1.92),v3(X,2.1,1.38),v3(X,2.1,.45),GLASS,{metal:.85});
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
      b.sheet(mp,8,6,[1,1,1],{uv:AT(0,0,640,448)});
      for(const[s,u]of[[123.5,26.3],[126.5,30.5]]){b.on(s,u,0,0);b.lathe([[0,1.0],[.36,1.0],[.42,.94],[.42,.8],[.3,.78]],18,STONE)}
      k.put(b,M);k.smudge(VAN[0],VAN[1],1.5,3.1,.62,VAN[2]);k.smudge(VAN[0]-.4,VAN[1]-2.1,.9,.9,.45)}
    yield;

    /* ---- on the bay: a moored sloop, two pilings, a pelican ---- */
    {const b=bench(), hull=hex('#f1ede4');b.at(150,-24,SEA,1.1);
      const Bm=i=>1.32*(1-.5*Math.pow(1-i,2.2))*(i>.55?Math.sqrt(Math.max(0,1-Math.pow((i-.55)/.45,2))):1);
      b.sheet((i,j)=>{const a=(j-.5)*PI;return[Bm(i)*Math.sin(a),.72-1.2*Math.cos(a)*(1-.35*i*i),(i-.5)*8.6]},14,8,(x,y)=>y<.12?hex('#27425c'):hull,{metal:.15});
      const dk=[];for(let i=0;i<=14;i++)dk.push([Bm(i/14),(i/14-.5)*8.6]);for(let i=14;i>=0;i--)dk.push([-Bm(i/14),(i/14-.5)*8.6]);cap(b,dk,.72,hex('#cdbb9a'));
      b.box(0,1.0,-.5,1.45,.56,2.7,hull);b.box(0,1.3,-.5,1.55,.06,2.85,hex('#e3ddd0'));for(const x of[-.735,.735])b.box(x,1.05,-.5,.02,.2,2.1,GLASS,{metal:.8});
      b.tube([0,.72,.9],[0,11.2,.9],.075,.045,8,hex('#d8d4cb'),{metal:.3});b.tube([0,1.95,.85],[0,2.0,-3.3],.05,.045,6,hex('#d8d4cb'));b.tube([0,2.12,.7],[0,2.14,-3.2],.13,.1,8,hex('#e9e2d2'));
      for(const[a,c]of[[[0,11.2,.9],[0,.75,4.2]],[[0,11.2,.9],[0,.75,-4.2]],[[0,7.5,.9],[1.3,.75,.6]],[[0,7.5,.9],[-1.3,.75,.6]]])k.wire(b.pt(...a),b.pt(...c),0,1,{r:.012});
      b.at(97,-6.2,SEA,.25);const pile=hex('#5d5046');                                                               // the pilings and their pelican
      b.tube([0,-1.6,0],[0,1.55,0],.17,.15,10,pile,{k:.9});b.tube([.62,-1.6,.4],[.66,1.0,.44],.15,.14,10,pile,{k:.8});
      const grey=hex('#857a6d'),wing=hex('#6b6258'),pale=hex('#ece4d0'),bill=hex('#c9a66c');
      ball(b,0,1.95,0,.33,.22,.19,grey);ball(b,-.36,1.9,0,.15,.05,.1,wing,{},8,4);for(const z of[-.165,.165])ball(b,-.05,1.99,z,.3,.15,.05,wing,{},8,4);
      b.pipe([[.2,2.02,0],[.31,2.2,0],[.25,2.4,0],[.17,2.5,0]],t=>.085-.03*t,8,pale);ball(b,.2,2.53,0,.1,.085,.075,hex('#efe3b8'),{},8,5);
      b.tube([.27,2.51,0],[.57,2.1,0],.036,.012,6,bill);b.tri(v3(.28,2.47,0),v3(.53,2.13,0),v3(.31,2.24,0),hex('#a8875a'));
      for(const z of[-.07,.07])b.tube([-.02,1.78,z],[.01,1.55,z],.02,.025,5,hex('#3b3631'));
      k.put(b,M)}
    k.flock({n:3,from:[80,-70,5],to:[215,45,8.5],every:30,speed:9,spread:[26,5,1.1],size:1.25,col:[hex('#70675d'),hex('#7d7368'),hex('#4d463f')],flap:3,glide:.75});

    /* ---- air: the last of the sea fog behind, haze on the bay, and light inside the thunderhead ---- */
    k.mist(58,-34,1.2,70,5,{seed:.3});k.mist(62,30,1.2,60,5,{seed:.7});k.mist(240,-120,3,220,10,{seed:.5});
    const far_=(a,d,y)=>{const th=k.head(100)+a;return v3(O.x+Math.sin(th)*d,y,O.z-Math.cos(th)*d)}, SC=[26,24,36];
    const storm=[k.glow(far_(.66,520,46),110,SC,0,{live:true}),k.glow(far_(.86,560,36),85,SC,0,{live:true}),k.glow(far_(.50,600,30),70,SC,0,{live:true}),k.glow(far_(-.36,560,36),64,SC,0,{live:true})];
    yield;

    let rest=0;                                                                                                      // grows once the wagon stands at the stop: then the whole city of pins comes on, near to far
    return {update(dt,clock,ride){
      const here=ride.s>101||(ride.s>98.6&&Math.abs(ride.v||0)<.7);rest=ride.still?(ride.s>99.4?1:0):clamp(rest+(here?dt/2.6:-dt/1.2));
      const p=clamp((ride.s-79)/20.4), d=N*p, wv=rest*1.12;                                              // the route is drawn by the last twenty metres of the way in
      routeM.own.uDraw.value=d;routeM.own.uWave.value=wv;
      halos.forEach((g,i)=>{const on=smooth((d-(i+1))/.22),kk=(.02+.5*on)*(1+.22*Math.sin(clock*1.3+i*1.7)*on);g.c[0]=pinCol[0]*kk;g.c[1]=pinCol[1]*kk;g.c[2]=pinCol[2]*kk});
      farHalos.forEach(([g,sd,c],i)=>{const kk=.34*smooth((wv-sd)/.1)*(1+.3*Math.sin(clock*1.1+i*2.4));g.c[0]=c[0]*kk;g.c[1]=c[1]*kk;g.c[2]=c[2]*kk});
      storm.forEach((g,i)=>{const x=(clock*(.083+.019*i)+[.157,.527,.897,.53][i])%1,e=x<.16?Math.pow(Math.sin(PI*x/.16),2):0;const q=i<3?e:e*.6;g.c[0]=SC[0]*q;g.c[1]=SC[1]*q;g.c[2]=SC[2]*q});
    }};
  }
});
