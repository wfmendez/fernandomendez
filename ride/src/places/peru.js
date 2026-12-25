/* Lima, Perú, in the last hour of a clear afternoon. Sally Dress.
   The wagon comes out of the rain on the very brow of the cliffs of the Costa Verde: on the left the ground falls away to the Pacific and its long
   swells, the sun stands low over the water and paragliders turn over the edge. The rails run straight at a dark blue lighthouse with white bands,
   on the lawn of its point, with sea mist climbing the cliff behind it. A small belvedere carries the flag of Peru and the name of the place.
   On the right runs the promenade of Miraflores, and on it a house in Lima yellow with white trim and closed balconies of dark carved wood.
   Its street level is the dress shop: a glass front that glows, one dress on a stand in the window. Two lines of dresses run from the lamps by the
   rails to the corners of the house and a third runs on beside the track; the wind from the sea fills them, the low sun shines through them and
   lays them on the paving. When the wagon stops the wind rises in the dresses and the shop window warms. */

/* ---- brand: what stands for the project wears Sally Dress's own colours. Neutral choices until its kit is measured ---- */
const BRAND_AWNING='#a5324a';   // the shop's awning, and every other tooth of its valance
const BRAND_DOOR='#5a2030';     // the timber of the shop front: its posts, its door, the panels under the window
const BRAND_TRIM='#f2e8d6';     // the pale teeth of the valance, the sill of the shop window, the top of the counter inside
const BRAND_DRESS='#c2263c';    // the dress on the stand in the window, and the first dress of each line
/* the other dresses: crimson, marigold, cobalt, emerald, pink */
const INK=['#c1243b','#eda31b','#2146b3','#11895a','#e45a92'];

const SEA=-52, IN=40, OUT=160, LS=222, LU=-9.5;                     // the sea far below; where the place begins and ends; where the lighthouse stands
const HS=122, HU=11.5, HT=.05;                                     // the house: the middle of its front, and how it is turned
const bump1=(s,a,b,e)=>smooth((s-a)/e)*(1-smooth((s-b)/e));
const TERR=s=>bump1(s,98.5,112.5,3.6);                            // the belvedere
/* where the ground breaks off towards the sea (metres to the left of the rails). Level round both ends of the place, close to the rails between
   them; ahead it swings out into the point the lighthouse stands on */
const rimAt=s=>-2.45-13*(1-smooth((s-(IN+5))/23))-12*smooth((s-134)/20)-16*Math.pow(clamp((s-150)/100),1.5)-5.9*TERR(s);
/* and ahead, past the lighthouse, the point ends: the coast turns away to the right */
const capAt=(s,u)=>(s-280-1.2*(u+10))/1.56;
/* how far the ground has fallen d metres seaward of the brow: a rounded edge, a steep face of gravel in ribs, scree, a strip of beach, the sea floor */
const drop=(d,s)=>{const e=d*(1+.44*(ridge(s*.075,7,3)-.5)*smooth(d/5));
  return e<1.2?.9*e*e:e<21.06?1.296+2.1*(e-1.2):e<33.06?43+.6*(e-21.06):e<77.8?50.2+.085*(e-33.06):54};
const lie=(s,u)=>{const d=Math.max(rimAt(s)-u,capAt(s,u));if(d>0)return -drop(d,s);return u>0?.03*smooth((u-2.5)/.5)+.5*ridge(s*.021+u*.033,5,2)*smooth((u-34)/40):0};
const plaza=s=>bump1(s,93,134,7);
const paved=(s,u)=>u<0?Math.max(1-smooth((-u-3.3)/.6),TERR(s),1-smooth((Math.hypot(s-LS,u-LU)-6.5)/.8)):smooth((u-2.5)/.3)*(1-smooth((u-(8.6+19*plaza(s)))/.9));
const towers=(a,N,seed)=>{const i=Math.floor(a*N),r=wave(i,seed),f=a*N-i;return r>.42&&f>.12&&f<.88?r:0};
/* painted walls, wood and metal stay even: this takes back the mottle the shared light lays on every surface (see the report) */
const CALM='{float g_=texture2D(uN,vec2(w.x+w.z,w.y*3.)*.23).b,h_=texture2D(uN,vec2(w.x-w.z,w.y)*1.1).b;col*=mix(1.,1.04/(.62+.5*g_+.34*h_),.86);}';

place('peru',{
  track:{stop:100,in:IN,out:OUT,end:256,bends:[[7,.011,-2.24]],poles:false},
  grade:[
    {s:52, zen:L('#3f6aa6',.62),mid:L('#d3a78e',.50),hor:L('#ffba6c',.64),glow:[.92,.42,.13],az:-.30,elev:.098,sun:[2.0,1.12,.50],amb:L('#8f9dbd',.52),bounce:L('#c69668',.44),
      stars:0,haze:.00038,mist:.029,base:SEA-7,night:.10,exp:.90,brine:L('#1c5d7a',.8),floor:L('#3f8f98',.8),cloud:L('#ffcf9c',.60),clouds:.55,sat:1.08,vig:.46},
    {s:100,elev:.090,sun:[1.95,1.04,.44],night:.30,exp:.92},
    {s:150,elev:.075,sun:[1.8,.9,.36],night:.42,haze:.0006,mist:.028}
  ],
  sky:{disc:1,horizon:{glow:[1.25,.74,.33],layers:[
    {h:a=>a>.06?(.016+.05*ridge(a*1.9+4,5,4))*smooth((a-.06)/.25):-1,col:L('#8a7d96',.62),haze:.8,relief:.5},                                          // dry hills behind the city
    {h:a=>a>.03?(.006+.052*towers(a,46,3)+.03*towers(a+.011,71,8))*smooth((a-.03)/.1):-1,col:L('#655d74',.6),haze:.55,relief:.6,lights:[.5,380,1.15,.4]},   // towers along the cliffs
    {h:a=>a>.14?(.008+.022*ridge(a*8,9,3))*smooth((a-.14)/.2):-1,col:L('#44583a',.6),haze:.34,relief:.5}]}},                                             // the trees of the parks
  water:{level:SEA,ripple:.5,wake:0,swell:1.2,swellDir:[1,.12],swellLen:84,swellSpeed:.5,foam:.45,matte:.9},
  land:{height:lie,far:900,wide:600,cell:1.5,fine:14,bed:{w:1.55,blend:.9},
    col:(s,u,y,up)=>{
      if(y<SEA-1.2)return[...L('#1f5670',.62),.3];                                                                 // the sea floor, under the water
      const d=Math.max(rimAt(s)-u,capAt(s,u));
      if(d>.25){
        const rock=mix(L('#8d6b4a',.8),L('#b08c62',.82),wave(y*.22+ridge(s*.03+u*.02,3,2)*3,2));                    // beds of gravel and clay
        let c=mix(rock,L('#4f6b36',.7),.8*smooth((y+5+11*ridge(s*.05+u*.03,11,2))/7));                              // green creeping down from the top
        if(y<SEA+3.5)c=mix(c,L('#857d70',.72),smooth((SEA+3.5-y)/1.5));
        return[...c,.8*smooth((SEA+.7-y)/.7)]}
      return[...mix(mix(L('#5c7a34',.7),L('#748a3c',.72),wave(s*.13+u*.19,7)),mix(L('#c9b79c',.8),L('#b8a68c',.8),wave(s*.33+u*.21,4)),paved(s,u)),0]},
    rough:(s,u,y)=>y<-.3?1.2:paved(s,u)<.5?.8:.22,pave:{size:.7,where:(s,u,y)=>y>-.2?paved(s,u):0},relief:.8},
  shadow:{at:[113,6],size:86,live:true,k:.86,bias:.25},
  wind:[.87,.5,1.1],
  look:{aim:[HS,HU],side:[.40,.55],reach:[.75,.5],horizon:[-.17,.22],dim:[.42,.5]},
  sound:{wind:[430,.18],bed:[{type:'low',f:240,q:.5,g:.07,breath:[.08,.05]},{type:'band',f:2400,q:.8,g:.008,breath:[.08,.006]}],wash:.6,
    calls:[{notes:[[1500,0,.16,.018,1150],[1650,.24,.20,.016,1100]],every:[9,21],type:'triangle',vary:.1}]},

  *build(k){
    const {Bench,C,v3,rr,rnd,TAU}=k;
    const IRON=L('#22272a'), YELLOW=L('#dfa32a',.86), WHITE=L('#f1e9d8',.9), STONE=L('#a9a195',.8), WOOD=L('#3a2316',.85), GLASS=L('#1c2c36',.8), NAVY=L('#1c3f80',.85), BRASS=[1.0,.66,.24];
    const ink=INK.map(h=>L(h,.85)), lead=L(BRAND_DRESS,.88);
    k.sign('Lima',{s:103.2,u:-3.1,size:1.15,face:'#12304e',lamp:1.1});yield;

    /* ---- one picture for all the carved and joined wood: a bay of a balcony, a panel of its apron, the leaves of a door, a shutter ---- */
    const woodTex=k.canvas(512,512,(x)=>{
      const S=256,bev=(a,b,w,h,t,hi='#7a4d2d',lo='#1e100a')=>{x.fillStyle=hi;x.fillRect(a,b,w,t);x.fillRect(a,b,t,h);x.fillStyle=lo;x.fillRect(a,b+h-t,w,t);x.fillRect(a+w-t,b,t,h)};
      /* A: small panes above, lattice shutters below */
      x.fillStyle='#4a2c19';x.fillRect(0,0,S,S);
      for(let i=0;i<4;i++)for(let j=0;j<2;j++){const a=14+i*58,b=14+j*42,g=x.createLinearGradient(a,b,a+52,b+38);g.addColorStop(0,'#4b6a80');g.addColorStop(.45,'#22323d');g.addColorStop(1,'#121b22');x.fillStyle=g;x.fillRect(a,b,52,36);
        x.fillStyle='rgba(255,236,200,.16)';x.beginPath();x.moveTo(a+6,b+36);x.lineTo(a+26,b);x.lineTo(a+38,b);x.lineTo(a+18,b+36);x.fill();bev(a,b,52,36,2,'#1a0e08','#6d452a')}
      for(const a of[14,133]){x.save();x.beginPath();x.rect(a,108,109,134);x.clip();x.fillStyle='#0f0906';x.fillRect(a,108,109,134);
        x.lineWidth=5.5;for(const[c,q]of[['#56331e',0],['#7c4f2f',-1.6]])for(let i=-20;i<26;i++){x.strokeStyle=c;x.lineWidth=q?1.6:5.5;x.beginPath();x.moveTo(a+i*15+q,108);x.lineTo(a+i*15+134+q,242);x.stroke();x.beginPath();x.moveTo(a+i*15+134+q,108);x.lineTo(a+i*15+q,242);x.stroke()}
        x.restore();bev(a,108,109,134,3,'#1a0e08','#6d452a')}
      bev(2,2,S-4,S-4,4);x.fillStyle='#3a2114';x.fillRect(10,96,236,7);
      /* B: a carved panel of the apron */
      x.save();x.translate(S,0);x.fillStyle='#3d2415';x.fillRect(0,0,S,S);bev(8,8,240,240,5);x.fillStyle='#472a18';x.fillRect(30,30,196,196);bev(30,30,196,196,5,'#1e100a','#70472b');bev(44,44,168,168,3);
      x.translate(128,128);for(let i=0;i<8;i++){x.rotate(Math.PI/4);x.fillStyle=i%2?'#6a4228':'#55331f';x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(26,-30,0,-72);x.quadraticCurveTo(-26,-30,0,0);x.fill();x.strokeStyle='#1e100a';x.lineWidth=2;x.stroke()}
      x.fillStyle='#7a4d2d';x.beginPath();x.arc(0,0,13,0,7);x.fill();x.strokeStyle='#1e100a';x.stroke();x.restore();
      /* C: the two leaves of a street door, with their studs */
      x.save();x.translate(0,S);x.fillStyle='#3b2315';x.fillRect(0,0,S,S);for(const a of[6,131]){for(const[b,h]of[[8,66],[82,92],[182,66]]){x.fillStyle='#472a18';x.fillRect(a+10,b,99,h);bev(a+10,b,99,h,4,'#1e100a','#6d452a');bev(a+20,b+10,79,h-20,3)}
        x.fillStyle='#b08a48';for(const[c,d]of[[a+5,5],[a+114,5],[a+5,78],[a+114,78],[a+5,177],[a+114,177],[a+5,250],[a+114,250]]){x.beginPath();x.arc(c,d,3.4,0,7);x.fill()}}
      x.fillStyle='#0c0705';x.fillRect(126,0,4,S);x.strokeStyle='#b08a48';x.lineWidth=3;x.beginPath();x.arc(112,128,9,0,7);x.stroke();x.restore();
      /* D: a shutter of slats */
      x.save();x.translate(S,S);x.fillStyle='#35271a';x.fillRect(0,0,S,S);for(let b=14;b<240;b+=13){const g=x.createLinearGradient(0,b,0,b+13);g.addColorStop(0,'#70503a');g.addColorStop(.7,'#3d2a1c');g.addColorStop(1,'#120b07');x.fillStyle=g;x.fillRect(16,b,224,13)}
      bev(2,2,S-4,S-4,6);x.restore();
    });
    const UVA=[.012,.512,.488,.988], UVB=[.512,.512,.988,.988], UVC=[.012,.012,.488,.488], UVD=[.512,.012,.988,.488];
    const paint=k.material({tex:woodTex,look:CALM});
    yield;

    /* ---- the brow of the cliff: a rail of iron along it, round the belvedere and back ---- */
    const rl=new Bench;rl.own();rl.vary=0;
    {const P=[];let last=null,acc=9;
      for(let s=IN+30.3;s<=OUT-30.3;s+=.25){const u=rimAt(s)+.52,w=k.at(s,u);if(last)acc+=w.distanceTo(last);last=w;if(acc>=2.08){acc=0;P.push(k.on(s,u,0))}}
      P.forEach((p,i)=>{rl.tube([p.x,p.y-.25,p.z],[p.x,p.y+1.03,p.z],.026,.026,6,IRON,{metal:.25});rl.lathe([[p.y+1.03,.026],[p.y+1.06,.045],[p.y+1.09,0]],6,IRON,{x:p.x,z:p.z});
        if(i){const q=P[i-1];for(const[y,w]of[[1.0,.05],[.56,.03],[.14,.03]])rl.beam([q.x,q.y+y,q.z],[p.x,p.y+y,p.z],w,w*.8,IRON,{metal:.25})}})}
    yield;

    /* ---- the belvedere: the flag of Peru on its pole ---- */
    const FS=105.8,FU=-4.9,PH=6.7;
    rl.on(FS,FU,0);rl.lathe([[0,.46],[.14,.46],[.14,.34],[.30,.30],[.36,.12]],12,STONE);rl.tube([0,.3,0],[0,PH,0],.075,.045,10,L('#3f454b'),{cap:false,metal:.3});
    rl.lathe([[PH,.045],[PH+.03,.07],[PH+.07,.03],[PH+.12,.085],[PH+.2,.10],[PH+.28,.085],[PH+.34,0]],10,BRASS,{metal:.5});
    k.put(rl,paint);k.smudge(FS,FU,.8,.8,.45);
    const flagTex=k.canvas(384,256,(x,W,H)=>{x.fillStyle='#D91023';x.fillRect(0,0,W,H);x.fillStyle='#FFFFFF';x.fillRect(W/3,0,W/3,H)});   // red, white, red in upright bands of equal width, two to three
    {const f=new Bench,w=k.site.def.wind,FH=2.1,FW=3.15;f.vary=0;f.on(FS,FU,0,Math.atan2(w[1],w[0])-k.head(FS));
      f.sheet((i,j)=>[.07+i*FW,PH-.12-j*FH,0],22,10,[1,1,1],{uv:[0,1,1,0],sway:(i,j)=>i,v:(i,j)=>j});
      k.put(f,k.material({tex:flagTex,thin:.38,
        wind:'vec3 al=vec3(uWind.x,0.,uWind.y),sd=vec3(-al.z,0.,al.x);float ph=sway*8.-uT*5.4+v*1.6,a=sway*(.45+.55*sway);w.xyz+=sd*(sin(ph)*.21+sin(ph*2.3+1.)*.06)*a-al*(1.-cos(ph*.6))*.07*a-vec3(0.,.34*sway*sway*(.6+.5*v)+.05*sin(ph*.7)*a,0.);',
        look:CALM+'col*=.84+.22*cos(uv.x*8.-uT*5.4+(1.-uv.y)*1.6)*uv.x;'}))}
    yield;

    /* ---- the lighthouse on its point: dark blue iron with white bands, a gallery, a lantern under a dome ---- */
    {const b=new Bench,r=y=>1.9-(y-4.6)*.0492;b.vary=0;b.on(LS,LU,0,.5);
      b.lathe([[-.4,3.3],[.32,3.3],[.32,3.05],[.9,3.05],[.9,2.6]],8,STONE);
      b.lathe([[.9,2.58],[1.3,2.5],[2.2,2.26],[3.4,2.03],[4.6,1.9]],28,NAVY);
      for(const[a,z,c]of[[4.6,8.1,WHITE],[8.1,11.5,NAVY],[11.5,14.4,WHITE],[14.4,16.4,NAVY]])b.lathe([[a,r(a)],[z,r(z)]],28,c);
      b.lathe([[16.4,r(16.4)],[16.7,1.45],[16.95,1.98],[17.05,2.08],[17.17,2.08],[17.17,1.14]],28,NAVY);
      for(let i=0;i<16;i++){const a=i/16*TAU,x=Math.cos(a)*2.0,z=Math.sin(a)*2.0;b.tube([x,17.17,z],[x,18.2,z],.022,.022,5,WHITE,{cap:false})}
      for(const y of[17.7,18.2])b.pipe(Array.from({length:29},(_,i)=>[Math.cos(i/28*TAU)*2.0,y,Math.sin(i/28*TAU)*2.0]),.026,5,WHITE,{cap:false});
      b.lathe([[17.17,1.14],[17.8,1.14],[17.8,1.06]],20,WHITE);b.lathe([[17.8,1.04],[19.2,1.04]],20,[1.5,1.2,.75],{e:.5,metal:.3});
      for(let i=0;i<10;i++){const a=i/10*TAU;b.box(Math.cos(a)*1.06,18.5,Math.sin(a)*1.06,.07,1.4,.07,WHITE,{ry:-a})}
      b.lathe([[19.2,1.06],[19.2,1.26],[19.34,1.26],[19.6,1.02],[20.15,.56],[20.5,.17],[20.62,.17],[20.72,.06]],20,NAVY);
      b.lathe([[20.7,.05],[20.8,.17],[20.94,.21],[21.08,.17],[21.18,.04]],10,NAVY);b.tube([0,21.1,0],[0,22.3,0],.03,.012,5,NAVY);
      b.box(0,2.0,2.42,.9,1.9,.3,NAVY,{k:.6});b.box(0,2.05,2.5,1.2,2.2,.12,WHITE);                                                  // its door, in a white frame
      for(const y of[6.4,9.8,13])b.box(0,y,r(y)-.02,.34,.7,.12,GLASS,{metal:.5});
      b.lathe([[.02,4.5],[.34,4.8],[.36,5.7],[.02,6.0]],20,L('#b8323a',.8));                                                         // red flowers round its foot
      k.put(b,paint);k.glow(b.pt(0,18.5,0),7.5,[1,.84,.6],1.5,{beat:[.85,.7,0]});k.glow(b.pt(0,18.5,0),2.2,[1,.9,.7],1.2);k.smudge(LS,LU,4.5,4.5,.5)}
    yield;

    /* ---- the house: Lima yellow, white trim, closed balconies of dark wood. The dress shop is its street level ---- */
    const hb=new Bench,gl=new Bench,GF=4.0,UF=7.4,TOP=8.25,W=8,D=7,x0=-W/2,x1=W/2,RV=.36;hb.vary=0;gl.vary=0;
    const R=(a,b,c,d)=>[[a,b],[c,b],[c,d],[a,d]];
    const front=()=>{hb.on(HS,HU,0,HT);gl.on(HS,HU,0,HT)};
    const side=()=>{front();const o=hb.pt(x0,0,0),[s2,u2]=k.where(o.x,o.z),t=k.head(HS)+HT+Math.PI/2-k.head(s2);hb.at(s2,u2,o.y,t);gl.at(s2,u2,o.y,t)};   // the wall that faces the rails: x runs from the back (-D) to the front corner (0)
    /* an opening with its white surround, its sill and what fills it */
    const surround=(a,b,c,d,o={})=>{const t=.17;hb.box(a-t/2,(b+d)/2,.035,t,d-b,.07,WHITE);hb.box(c+t/2,(b+d)/2,.035,t,d-b,.07,WHITE);hb.box((a+c)/2,d+t/2,.045,c-a+2*t+.1,t,.09,WHITE);
      if(o.hood){hb.box((a+c)/2,d+t+.05,.08,c-a+2*t+.3,.1,.16,WHITE);hb.box((a+c)/2,d+t+.13,.1,c-a+2*t+.42,.06,.2,WHITE)}
      if(o.sill){hb.box((a+c)/2,b-.06,.09,c-a+2*t+.16,.12,.2,WHITE);for(const q of[a+.05,c-.05])hb.box(q,b-.22,.06,.12,.2,.12,WHITE)}};
    const pane=(a,b,c,d,z,col=GLASS)=>hb.box((a+c)/2,(b+d)/2,z-.03,c-a,d-b,.06,col,{metal:.62});
    const sash=(a,b,c,d,z,nx,ny,col=WHITE,t=.05)=>{for(let i=0;i<=nx;i++)hb.box(mix(a,c,i/nx),(b+d)/2,z,i%nx?t:t*1.6,d-b,.06,col);for(let j=0;j<=ny;j++)hb.box((a+c)/2,mix(b,d,j/ny),z,c-a,j%ny?t:t*1.6,.06,col)};
    /* the closed balcony: a box of wood on carved brackets, panels below, lattice and small panes above, a little roof of its own */
    const balcony=(xa,xb,y0,bays)=>{const out=1.05,xm=(xa+xb)/2,w=xb-xa,bw=w/bays,yA=y0+.12,yS=y0+1.02,yB=y0+1.08,yT=y0+2.36,yF=y0+2.62,z=out;
      for(let i=0;i<=bays;i++){const x=xa+i*bw;hb.box(x,y0-.16,.36,.15,.3,.7,WOOD);hb.box(x,y0-.42,.2,.13,.24,.4,WOOD);hb.box(x,y0-.62,.1,.11,.18,.2,WOOD)}   // brackets, stepping back to the wall
      hb.box(xm,y0+.03,out/2,w+.1,.14,out+.1,WOOD);hb.box(xm,y0-.06,out/2-.03,w-.04,.06,out-.02,WOOD,{k:.8});
      hb.box(xm,yS+.03,out/2+.02,w+.14,.08,out+.14,WOOD,{k:1.15});hb.box(xm,yT+.03,out/2,w+.06,.07,out+.06,WOOD);
      hb.box(xm,(yT+yF)/2+.03,out/2-.01,w,yF-yT,out,WOOD,{k:.9});for(let x=xa+.12;x<xb-.05;x+=.24)hb.box(x,yT+.16,z+.02,.11,.12,.05,WOOD,{k:1.25});
      hb.box(xm,yF+.07,out/2+.06,w+.36,.09,out+.3,WOOD,{k:1.1});
      hb.quad(v3(xa-.2,yF+.11,z+.22),v3(xb+.2,yF+.11,z+.22),v3(xb+.2,yF+.5,0),v3(xa-.2,yF+.5,0),L('#5a3a26',.8));                                              // its roof of boards
      for(const q of[xa-.2,xb+.2])hb.tri(v3(q,yF+.11,z+.22),v3(q,yF+.5,0),v3(q,yF+.11,0),WOOD);
      hb.box(xm,(yA+yF)/2,out/2-.04,w-.08,yF-yA,out-.1,L('#140d09'));                                                                                         // the dark inside
      const post=(x,zz)=>{hb.box(x,(yA+yS)/2,zz,.11,yS-yA,.11,WOOD,{k:1.1});hb.tube([x,yB,zz],[x,yT,zz],.05,.042,8,WOOD,{k:1.2,cap:false});hb.box(x,yB+.05,zz,.13,.1,.13,WOOD);hb.box(x,yT-.05,zz,.13,.1,.13,WOOD)};
      for(let i=0;i<=bays;i++)post(xa+i*bw,z);post(xa,.1);post(xb,.1);
      const tq=(A,B,ya,yb,uv)=>hb.quad(v3(A[0],ya,A[1]),v3(B[0],ya,B[1]),v3(B[0],yb,B[1]),v3(A[0],yb,A[1]),[1,1,1],{uv});
      for(let i=0;i<bays;i++){const a=xa+i*bw+.05,b=a+bw-.1;tq([a,z-.01],[b,z-.01],yA,yS,UVB);tq([a,z-.03],[b,z-.03],yB,yT,UVA)}
      for(const[x,dir]of[[xa+.01,-1],[xb-.01,1]]){const A=dir<0?[x,.14]:[x,z-.06],B=dir<0?[x,z-.06]:[x,.14];tq(A,B,yA,yS,UVB);tq(A,B,yB,yT,UVA)}};
    front();
    hb.cut(R(x0,0,x1,UF),-RV,RV,YELLOW,{},[R(-3.15,.14,1.25,3.05),R(2.0,.06,3.3,2.95),R(2.05,4.85,3.25,6.75)]);
    hb.box(x1-RV/2,UF/2,-(D+RV)/2,RV,UF,D-RV,YELLOW);hb.box(0,UF/2,-D+RV/2,W-2*RV,UF,RV,YELLOW);
    hb.box(0,(UF+TOP)/2+.18,-D/2,W,TOP-UF-.36,D,YELLOW);
    for(const[y,g,h]of[[GF-.03,.12,.2],[GF+.11,.2,.08],[UF+.07,.1,.14],[UF+.2,.24,.12],[UF+.32,.38,.12],[TOP+.05,.12,.1]])hb.box(0,y,-D/2,W+2*g,h,D+2*g,WHITE);   // string course, cornice, coping
    for(const x of[x0+.3,x1-.3]){hb.box(x,GF/2+.27,.03,.6,GF-.66,.06,WHITE);hb.box(x,(GF+UF)/2+.1,.03,.6,UF-GF-.3,.06,WHITE)}                                   // white pilasters at the corners
    for(const[a,b]of[[x0,-3.32],[1.42,1.83],[3.47,x1]])hb.box((a+b)/2,.28,.03,b-a,.56,.07,STONE);                                                               // the plinth
    for(const x of[x0+.24,x1-.24])for(const z of[-.24,-D+.24]){hb.box(x,TOP+.3,z,.4,.4,.4,WHITE);hb.box(x,TOP+.53,z,.5,.06,.5,WHITE);hb.lathe([[TOP+.56,.2],[TOP+.86,0]],4,WHITE,{x,z})}   // piers on the corners
    for(const[x,z]of[[-1.7,-1.5],[1.9,-4.4]]){const y=TOP+.1,q=(a,b,c)=>v3(x+a,y+b,z+c);                                                                         // teatinas: the roof scoops of Lima
      hb.quad(q(-.7,0,.5),q(.7,0,.5),q(.7,1.0,.5),q(-.7,1.0,.5),WHITE);hb.quad(q(-.7,1.0,.5),q(.7,1.0,.5),q(.7,0,-1.3),q(-.7,0,-1.3),L('#7a6a58',.8));
      for(const e of[-.7,.7])hb.tri(q(e,0,.5),q(e,1.0,.5),q(e,0,-1.3),WHITE);hb.box(x,y+.52,z+.52,1.0,.62,.04,GLASS,{metal:.6})}
    /* the shop front: a timber frame in the opening, glass, a door, and the lit room behind */
    {const T=L(BRAND_DOOR,.85),zf=-.16,a=-3.15,b=1.25,y0=.14,y1=3.05,trim=L(BRAND_TRIM,.9);
      surround(a,y0,b,y1,{hood:true});hb.box((a+b)/2,.07,.35,b-a+1.0,.14,1.1,STONE);
      for(const x of[a+.05,-.03,b-.05])hb.box(x,(y0+y1)/2,zf,.1,y1-y0,.12,T);for(const y of[y1-.05,2.5])hb.box((a+b)/2,y,zf,b-a,.09,.12,T);hb.box((a+b)/2,y0+.03,zf,b-a,.06,.12,T);
      hb.box(-1.59,y0+.28,zf,3.02,.5,.1,T);for(const x of[-2.6,-1.59,-.58])hb.box(x,y0+.28,zf+.055,.82,.32,.02,T,{k:1.35});hb.box(-1.59,y0+.56,zf+.06,3.1,.06,.26,trim);
      for(const x of[-2.1,-1.08])hb.box(x,2.75,zf,.05,.42,.08,T);hb.box(.61,2.75,zf,.05,.42,.08,T);
      for(const x of[.11,1.11])hb.box(x,1.3,zf,.1,2.36,.09,T);hb.box(.61,y0+.2,zf,1.0,.28,.08,T);hb.box(.61,1.18,zf,1.0,.09,.08,T);hb.box(.61,2.42,zf,1.0,.08,.08,T);    // the door
      hb.tube([.98,.95,zf+.09],[.98,1.45,zf+.09],.016,.016,6,BRASS,{metal:.6});
      gl.box(-1.59,1.54,zf,2.96,1.86,.012,[.5,.6,.62]);gl.box(.61,.74,zf,.82,.76,.012,[.5,.6,.62]);gl.box(.61,1.8,zf,.82,1.14,.012,[.5,.6,.62]);gl.box((a+b)/2,2.76,zf,b-a-.2,.4,.012,[.5,.6,.62]);
      const zb=-3.5,warm=[.95,.6,.34];
      hb.quad(v3(a,y0,zb),v3(b,y0,zb),v3(b,y1,zb),v3(a,y1,zb),warm,{e:.26});hb.quad(v3(a,y0,-RV),v3(a,y0,zb),v3(a,y1,zb),v3(a,y1,-RV),warm,{e:.2});hb.quad(v3(b,y0,zb),v3(b,y0,-RV),v3(b,y1,-RV),v3(b,y1,zb),warm,{e:.2});
      hb.quad(v3(a,y0,-RV),v3(b,y0,-RV),v3(b,y0,zb),v3(a,y0,zb),L('#8a6a48'),{e:.16});hb.quad(v3(a,y1,zb),v3(b,y1,zb),v3(b,y1,-RV),v3(a,y1,-RV),[1.2,1.0,.8],{e:.3});
      const form=(x,z,col,s=1)=>{hb.lathe([[y0+.01,.24*s],[y0+.04,.24*s],[y0+.06,.03],[y0+.74*s,.025]],10,BRASS,{x,z,metal:.5});
        hb.lathe([[y0+.52*s,.46*s],[y0+.8*s,.38*s],[y0+1.12*s,.25*s],[y0+1.36*s,.132*s],[y0+1.42*s,.13*s],[y0+1.5*s,.15*s],[y0+1.66*s,.18*s],[y0+1.76*s,.185*s],[y0+1.83*s,.15*s],[y0+1.86*s,.07*s]],16,col,{x,z,e:.42});
        hb.lathe([[y0+1.36*s,.14*s],[y0+1.42*s,.14*s]],16,col,{x,z,k:.5});hb.lathe([[y0+1.86*s,.055*s],[y0+1.95*s,.05*s],[y0+1.97*s,0]],10,L('#d8cbb4'),{x,z})};
      form(-1.6,-.95,lead,1.1);                                                                                                            // one dress on its stand in the window
      hb.box(-.9,2.2,zb+.3,3.6,.03,.03,BRASS,{metal:.5});for(let i=0;i<7;i++)hb.lathe([[1.05,.2],[1.45,.15],[1.78,.08],[2.02,.11],[2.16,.03]],8,ink[(i*2+1)%5],{x:-2.5+i*.52,z:zb+.3,k:.7});   // a rail of dresses at the back
      hb.box(.55,y0+.48,-2.7,1.1,.96,.55,L('#6a4a34'),{e:.1});hb.box(.55,y0+.98,-2.7,1.2,.05,.62,trim,{e:.12});
      for(const x of[-2.2,-.9,.4]){hb.tube([x,y1,-1.3],[x,y1-.1,-1.3],.07,.1,10,C.lit,{e:1.6,cap:false})}
      /* the awning, and its valance in teeth */
      const A=L(BRAND_AWNING,.85),ya=3.36,yb=2.8,za=.04,zb2=1.32,xa=a-.2,xb=b+.2,n=13,dw=(xb-xa)/n;
      hb.quad(v3(xa,yb,zb2),v3(xb,yb,zb2),v3(xb,ya,za),v3(xa,ya,za),A);for(const q of[xa,xb])hb.tri(v3(q,yb,zb2),v3(q,ya,za),v3(q,yb,za),A,{k:.85});
      for(let i=0;i<n;i++){const p=xa+i*dw,c=i%2?trim:A;hb.quad(v3(p,yb-.2,zb2),v3(p+dw,yb-.2,zb2),v3(p+dw,yb,zb2),v3(p,yb,zb2),c);hb.tri(v3(p,yb-.2,zb2),v3(p+dw/2,yb-.31,zb2),v3(p+dw,yb-.2,zb2),c)}
      hb.tube([xa,yb,zb2],[xb,yb,zb2],.018,.018,6,IRON);for(const q of[xa+.05,xb-.05])hb.beam([q,2.5,.02],[q,yb,zb2],.025,.025,IRON);
    }
    /* the street door of the house, and the window over it */
    {const a=2.0,b=3.3;surround(a,.06,b,2.95,{hood:true});hb.quad(v3(a,.06,-.22),v3(b,.06,-.22),v3(b,2.95,-.22),v3(a,2.95,-.22),[1,1,1],{uv:UVC});hb.box((a+b)/2,.03,.2,b-a+.5,.06,.6,STONE);
      hb.beam([2.65,3.62,.02],[2.65,3.62,.42],.03,.03,IRON);hb.lathe([[3.2,.02],[3.26,.1],[3.3,.1]],6,IRON,{x:2.65,z:.42});hb.lathe([[3.3,.075],[3.56,.1]],6,[1.9,1.15,.5],{x:2.65,z:.42,e:-1.1});hb.lathe([[3.56,.13],[3.6,.13],[3.7,.03]],6,IRON,{x:2.65,z:.42});
      k.lamp(hb.pt(2.65,3.3,.9),1.1,.9,WARM,.5);
      const c=2.05,d=3.25;surround(c,4.85,d,6.75,{hood:true,sill:true});pane(c,4.85,d,6.75,-.2);sash(c,4.85,d,6.75,-.17,2,3);
      for(const[q,e]of[[c-.47,c-.19],[d+.19,d+.47]])hb.quad(v3(q,4.85,.03),v3(e,4.85,.03),v3(e,6.75,.03),v3(q,6.75,.03),[1,1,1],{uv:UVD});
      for(let i=0;i<=8;i++)hb.box(c+(d-c)*i/8,5.32,.3,.022,.9,.022,IRON);for(const y of[4.9,5.76])hb.box((c+d)/2,y,.3,d-c+.06,.035,.035,IRON);for(const q of[c,d])for(const y of[4.9,5.76])hb.box(q,y,.15,.03,.03,.3,IRON)}
    balcony(-3.35,1.45,GF+.12,5);
    /* the wall towards the rails: tall windows behind iron grilles, and a smaller balcony hanging over the promenade */
    side();
    hb.cut(R(-D,0,-RV,UF),-RV,RV,YELLOW,{},[R(-5.9,1.0,-4.8,3.0),R(-2.35,1.0,-1.25,3.0)]);
    for(const x of[-D+.3,-.3]){hb.box(x,GF/2+.27,.03,.6,GF-.66,.06,WHITE);hb.box(x,(GF+UF)/2+.1,.03,.6,UF-GF-.3,.06,WHITE)}
    hb.box(-D/2,.28,.03,D-1.2,.56,.07,STONE);
    for(const[a,b]of[[-5.9,-4.8],[-2.35,-1.25]]){surround(a,1.0,b,3.0,{hood:true,sill:true});pane(a,1.0,b,3.0,-.2,[1.1,.72,.36].map(v=>v*.5));sash(a,1.0,b,3.0,-.17,2,3);
      for(let i=0;i<=7;i++)hb.box(a+(b-a)*i/7,2.0,.2,.022,2.0,.022,IRON);for(const y of[1.02,1.7,2.98])hb.box((a+b)/2,y,.2,b-a+.05,.035,.035,IRON);for(const q of[a,b])for(const y of[1.02,2.98])hb.box(q,y,.1,.03,.03,.2,IRON)}
    balcony(-5.1,-2.05,GF+.12,3);
    front();
    for(const x of[1.63,3.72]){hb.lathe([[0,.2],[.04,.23],[.46,.3],[.5,.33],[.56,.33],[.56,.27]],12,L('#a8643c',.8),{x,z:.5});hb.lathe([[.5,.26],[.62,.4],[.82,.47],[1.02,.44],[1.2,.3],[1.3,0]],12,L('#3f6a30',.75),{x,z:.5})}   // clipped box in clay pots
    k.put(hb,paint);
    front();
    k.lamp(hb.pt(-1.2,2.5,-1.2),1.7,0,[1,.74,.44],0);k.lamp(hb.pt(-.9,2.2,1.9),1.5,0,WARM,0);
    const shopGlow=k.glow(hb.pt(-1.2,1.5,.5),3.2,[1,.66,.34],.14,{live:true});
    k.put(gl,k.material({transparent:true,look:'alpha=.07+.5*pow(1.-abs(dot(n,rd)),3.);metal=.9;col*=.4;'}),{order:4,shadow:false});
    k.smudge(HS,HU,5.2,1.2,.4,HT);
    yield;

    /* ---- lamp posts, and the lines of dresses strung from one to the next ---- */
    const lp=new Bench;lp.vary=0;
    const post=(s,u)=>{lp.on(s,u,0);lp.lathe([[-.1,.17],[.05,.17],[.09,.12],[.5,.075],[.62,.055]],10,IRON,{metal:.2});lp.tube([0,.6,0],[0,3.3,0],.05,.04,8,IRON,{cap:false,metal:.2});
      lp.lathe([[2.9,.042],[2.94,.08],[2.98,.042]],8,IRON);lp.lathe([[3.28,.04],[3.34,.115],[3.38,.115]],8,IRON);lp.lathe([[3.38,.085],[3.72,.125]],8,[1.9,1.15,.5],{e:-1.1});lp.lathe([[3.72,.165],[3.76,.165],[3.9,.05],[3.98,.02],[4.03,0]],8,IRON);
      k.lamp(lp.pt(0,3.5,0),1.25,1.1,WARM,.6);k.smudge(s,u,.42,.42,.4);return lp.pt(0,2.94,0)};
    const seat=(s,u,turn)=>{lp.on(s,u,0,turn);const W1=L('#5a3d28',.85);for(const x of[-.78,.78]){lp.box(x,.22,.02,.05,.44,.46,IRON,{metal:.2});lp.box(x,.62,-.22,.05,.5,.05,IRON,{metal:.2,rx:-.2})}
      for(const z of[-.13,.02,.17])lp.box(0,.46,z,1.8,.035,.12,W1);for(const y of[.62,.78])lp.box(0,y,-.25+(.7-y)*.2,1.8,.11,.03,W1);k.smudge(s,u,1.0,.4,.35,turn)};
    seat(95.2,6.6,-Math.PI/2);seat(108.6,-7.2,Math.PI/2+.0);for(const s of[196,214,232])post(s,9.3);
    const A1=post(112.7,3.5),A2=post(121.0,7.2),A3=post(119.5,3.06),A4=post(128.2,3.2),B1=post(104.6,5.14),B2=post(112.6,10.2),B3=post(120.6,15.3);
    k.put(lp,paint);
    const spots=[];let hue=1;
    const hang=(A,B,n,flip,first)=>{const sag=.16+.016*A.distanceTo(B),t0=Math.atan2(B.z-A.z,B.x-A.x)+(flip?Math.PI:0);k.wire(A,B,sag,14,{r:.007});
      for(let i=0;i<n;i++){const t=(i+.85)/(n+.7),p=v3().lerpVectors(A,B,t);p.y-=sag*4*t*(1-t)+.004;hue=(hue+1+(rnd()<.35?1:0))%5;
        spots.push({p,turn:t0+rr(-.06,.06),k:rr(1.0,1.13),seed:rnd(),col:first&&i===0?lead:ink[hue]})}};
    hang(A1,A2,9,false,true);hang(B1,B2,8,true,true);hang(B2,B3,8,true);hang(A1,A3,7,false);hang(A3,A4,7,false);
    /* one dress, hung by its shoulders: a fitted bodice, a waist, a skirt that opens in godets towards the hem */
    const dr=new Bench;dr.own();dr.vary=0;
    {const WA=.30,yTop=a=>-.25-.085*Math.pow(Math.max(0,Math.sin(a)),1.5)-.03*Math.max(0,-Math.sin(a));
      dr.sheet((i,j)=>{const a=(i+.75)*TAU,ca=Math.cos(a),sa=Math.sin(a);
        if(j<WA){const t=j/WA,b=Math.sin(t*3.14159);return[ca*(mix(.19,.125,smooth(t))+.012*b),mix(yTop(a),-.61,t),sa*(mix(.105,.085,t)+.03*b*Math.max(0,sa))]}
        const t=(j-WA)/(1-WA),f=Math.pow(t,.78),pl=1+.13*Math.cos(a*8+.6)*t;return[ca*mix(.125,.47,f)*pl,-.61-.80*t-.03*Math.cos(a*8+.6)*t*t,sa*mix(.085,.36,f)*pl]},
        16,10,(x,y,z)=>{const t=clamp((-y-.61)/.8),a=Math.atan2(z/.36,x/.47),q=(1-.36*t*(.5-.5*Math.cos(a*8+.6)))*(1-.12*t);return[q,q,q]},
        {sway:(i,j)=>j<WA?.07*(j/WA)*(j/WA):.07+.93*Math.pow((j-WA)/(1-WA),1.3),v:(i,j)=>j});
      for(const x of[-.135,.135])for(const z of[.085,-.07])dr.quad(v3(x-.015,-.092,0),v3(x+.015,-.092,0),v3(x+.015,-.275,z),v3(x-.015,-.275,z),[1,1,1]);   // straps
      const HG=[.09,.065,.045];dr.beam([-.21,-.105,0],[0,-.035,0],.016,.03,HG);dr.beam([.21,-.105,0],[0,-.035,0],.016,.03,HG);dr.pipe([[0,-.035,0],[0,.004,0],[.012,.022,0],[.03,.02,0]],.005,4,[.3,.3,.3],{metal:.6})}
    const cloth=k.material({thin:.6,uniforms:{uGust:1},
      move:`float sd=fract(seed*7.31),below=max(0.,-p.y-.61); p.y=-min(-p.y,.61)-below*mix(.86,1.2,sd); p.xz*=mix(1.,1.+(.5-fract(seed*3.7))*.4,sway);
        float cq=cos(iRot.x),sq=sin(iRot.x); vec2 lw=vec2(uWind.x*cq+uWind.y*sq,-uWind.x*sq+uWind.y*cq)*uWind.z;       // the wind as this dress meets it: along its line, and through it
        float tt=uT*(1.25+.4*sd)+seed*40., gu=(.58+.30*sin(tt*.8-dot(root.xz,uWind.xy)*.35)+.16*sin(tt*2.3+seed*9.))*uGust, d=-p.y;
        float sw=lw.y*gu*.11; p.z+=sw*d; p.y+=.5*sw*sw*d; p.x+=lw.x*gu*.04*d;                                           // it swings from its hanger
        float fill=sway*sway; p.z+=lw.y*gu*.17*fill; p.xz*=1.+.10*gu*fill; p.y+=.07*gu*abs(lw.y)*fill;                     // the skirt fills and lifts
        p.z+=sin(d*7.-tt*5.2+p.x*5.)*.034*sway*gu; p.x+=cos(d*5.-tt*4.1)*.02*sway*gu; n.z+=cos(d*7.-tt*5.2+p.x*5.)*.35*sway*gu;`,
      look:CALM+`float sh=fract(seed*5.3),sa=1.-smoothstep(.010,.026,abs(v-.30)); col=mix(col,sh>.72?vec3(.80,.74,.62):col*.42,sa*step(.34,sh));
        col=mix(col,vec3(.82,.77,.66),smoothstep(.945,.965,v)*step(.6,fract(seed*9.1)));`});
    k.scatter(dr,spots,cloth,{reach:1.5});
    yield;

    /* ---- palms: a tall ringed trunk, a head of long fronds that arch out and hang, each a feather of leaflets ---- */
    {const pb=new Bench,HT0=9.4;pb.own();pb.vary=0;const BARK=L('#7a6c5c',.8),G=[L('#3d6a2c',.75),L('#55833a',.78),L('#84923e',.78)];
      const tr=[];for(let i=0;i<=8;i++){const t=i/8;tr.push([.55*t*t,t*HT0,.22*Math.sin(t*2.4)*t])}
      pb.pipe(tr,t=>.2-.065*t+.08*Math.exp(-t*11),8,(x,y)=>{const q=.8+.2*Math.sin(y*7.5);return[BARK[0]*q,BARK[1]*q,BARK[2]*q]},{cap:false});
      const top=v3(...tr[8]);
      pb.lathe([[HT0-.75,.135],[HT0-.3,.25],[HT0+.1,.22],[HT0+.42,.06]],8,L('#6c5c3c',.8),{x:top.x,z:top.z});                       // the boss of old leaf bases
      for(let f=0;f<18;f++){const tier=f%3,az=f*2.39996+rr(-.16,.16),el0=tier===0?rr(.95,1.3):tier===1?rr(.4,.75):rr(-.2,.2),Lf=tier===0?rr(2.5,2.9):rr(3.2,3.8),droop=tier===2?rr(1.0,1.35):rr(1.45,1.9);
        const Hd=v3(Math.cos(az),0,Math.sin(az)),S=v3(-Math.sin(az),0,Math.cos(az)),c0=tier===0?G[1]:tier===1?G[0]:mix(G[0],G[2],rr(.1,.9)),kk=rr(.86,1.1),cc=c0.map(q=>q*kk);
        const N=8,P=[],D=[];let p=top.clone().addScaledVector(Hd,.1);p.y+=.2;
        for(let j=0;j<=N;j++){const el=el0-droop*Math.pow(j/N,1.4),d=v3(Hd.x*Math.cos(el),Math.sin(el),Hd.z*Math.cos(el));P.push(p.clone());D.push(d);p.addScaledVector(d,Lf/N)}
        for(let j=1;j<=N;j++){const t=j/N,w=(.14+.72*Math.pow(Math.sin(Math.PI*Math.pow(t,.8)),.6))*Lf/3.5,d=D[j],nrm=v3().crossVectors(S,d).normalize(),a=P[j].clone().addScaledVector(d,-Lf/N*.56),b=P[j].clone().addScaledVector(d,Lf/N*.5);
          for(const q of[-1,1]){const tip=P[j].clone().addScaledVector(S,q*w).addScaledVector(d,.34*w);tip.y-=.46*w;
            pb.tri(a,b,tip,cc,{sway:(x,y,z)=>x===tip.x&&y===tip.y&&z===tip.z?Math.min(1,t+.3):t*.75,k:q<0?.86:1.08},nrm,nrm,nrm)}}}
      const where=[[100,13.4,.9],[84,17,1.0],[131.5,22,1.0],[126.5,27.5,.88],[141,29.5,1.06],[152,34,.92],[117,25.5,.96],[168,35,1.0],[196,10.2,.95],[214,9.4,1.05],[231,10.4,.9],[206,26,1.0],[211,-19,.92],[238,-19.5,1.04],[250,-8.5,.8],[203,-9,.86],[188,30.5,1.1]];
      var soft=k.material({thin:.42,
        move:`if(v>.5){float a=uT*(.075+.045*fract(seed*7.))+seed*18.85,ca=cos(a),sa=sin(a);vec2 R=vec2(13.,6.)*(.8+.5*fract(seed*3.1)),tg=normalize(vec2(-R.x*sa,R.y*ca));
          float bk=.30*tg.y*sign(ca); p.xy=vec2(p.x*cos(bk)-p.y*sin(bk),p.x*sin(bk)+p.y*cos(bk));
          p.xz=vec2(p.x*tg.y+p.z*tg.x,-p.x*tg.x+p.z*tg.y); n.xz=vec2(n.x*tg.y+n.z*tg.x,-n.x*tg.x+n.z*tg.y);
          p.x+=R.x*ca; p.z+=R.y*sa; p.y+=2.4*sin(a*2.+seed*9.)+.25*sin(uT*.9+seed*30.);}`,
        wind:'w.xyz+=gust(w.xyz,seed)*sway*.2;'});
      k.scatter(pb,where.map(([s,u,z])=>({s,u,y:-.15,k:z,turn:rr(0,TAU),lean:rr(-.03,.03),seed:rnd()})),soft);
      for(const[s,u]of where)k.smudge(s,u,.7,.7,.4);
    }
    yield;

    /* ---- paragliders over the edge: a wing in an arc, its lines, a pilot hanging small beneath ---- */
    {const g=new Bench;g.own();g.vary=0;const SP=5.4,ARC=.92,HANG=6.8;
      const wing=(t,c)=>{const a=t*ARC,ch=2.5*Math.sqrt(1-.72*t*t);return[SP*Math.sin(a)/Math.sin(ARC),HANG+3.4*(Math.cos(a)-1)/(1-Math.cos(ARC))*.62,(c-.3)*ch]};
      const dye=(x)=>{const t=Math.abs(x)/SP;return t>.72?[.92,.9,.84]:t<.16?[.92,.9,.84]:[1,1,1]};                      // pale tips and a pale middle: the tint is given to each wing
      g.sheet((i,j)=>{const p=wing(i*2-1,j);p[1]+=.26*Math.sin(j*3.14159);return p},18,3,(x)=>dye(x),{v:1,sway:(i,j)=>.04});
      g.sheet((i,j)=>wing(i*2-1,j),18,1,(x)=>dye(x).map(q=>q*.8),{v:1});
      for(const t of[-.9,-.55,-.2,.2,.55,.9])for(const c of[.05,.8]){const p=wing(t,c);g.beam(p,[Math.sign(t)*.28,.75,0],.028,.028,[.05,.05,.06],{v:1})}
      g.tube([0,.9,.15],[0,-.1,-.35],.24,.17,7,[.07,.07,.08],{v:1});g.lathe([[1.0,0],[1.02,.14],[1.16,.17],[1.3,.13],[1.36,0]],7,[.1,.09,.09],{v:1,z:.2});g.box(0,-.28,-.75,.3,.14,.8,[.06,.06,.07],{v:1,rx:.25});
      const tint=[L('#d8342c'),L('#18a0a8'),L('#e8c81e'),L('#f08a1c')];
      k.scatter(g,[[179,-31,9,.2],[252,-68,24,1.1],[363,-85,44,2.4],[312,-108,33,.6]].map(([s,u,y,turn],i)=>({s,u,y,abs:true,turn,k:1,seed:(i*.37+.11)%1,col:tint[i]})),soft,{reach:Infinity,shadow:false});
    }
    yield;

    /* ---- sea mist ahead: it climbs the cliff and stands on the point, round the foot of the lighthouse ---- */
    for(const[s,u,y,w,h]of[[240,9,-1,30,9],[248,-1,-1,36,11],[258,12,-1,40,12],[266,-16,-2,44,12],[274,4,-1,50,14],[284,-30,-6,60,16],[238,-40,-22,56,34],[262,-34,-18,60,36],[212,-44,-27,46,30],[250,-70,-40,70,44],[294,30,-2,70,16]])k.mist(s,u,y,w,h);
    k.flock({n:7,from:[40,-36,7],to:[330,-64,11],every:34,speed:10,size:1.7,spread:[30,2.5,.7],flap:4.4,glide:.66,col:[L('#4a443e'),L('#5a524a'),L('#2a2624')]});
    const motes=k.drift({n:150,shape:'dot',size:.006,col:[1,.82,.56],vel:[1.5,.06,.9],turb:.4,box:[24,5,30],alpha:.26});

    let rest=0;
    return {update(dt,clock,ride){
      const here=(1-smooth(Math.abs(ride.s-k.stop)/7))*(1-smooth(Math.abs(ride.v)/1.4));
      rest=ride.still?here:rest+(here-rest)*(1-Math.exp(-dt*.8));
      cloth.own.uGust.value=.72+.4*rest;                                        // when the wagon stands, the wind from the sea fills the dresses
      const gk=.12+.2*rest;shopGlow.c[0]=gk;shopGlow.c[1]=gk*.66;shopGlow.c[2]=gk*.34;shopGlow.size=3.2+1.2*rest;   // and the shop window warms
      motes.amount(.3+.7*ride.rush);
    }};
  }
});
