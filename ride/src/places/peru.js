/* Lima, Perú, in the last hour of a clear afternoon. Sally Dress.
   The wagon comes out of the rain on the very brow of the cliffs of the Costa Verde: on the left the ground falls away to the Pacific, with long lines
   of swell coming in and a headland of ribbed gravel ahead, green on top, towers behind it, surf at its foot. The sun stands low over the water and
   paragliders hang over the edge. The flag of Peru flies on its mast by the brow; past it stands the lighthouse of Miraflores, blue and white on its cone
   of dark stone. On the right runs the promenade, with a kerb and lamps, and on it a street of Barranco: a house in Lima yellow with white trim and
   closed balconies of dark carved wood, a low blue house with iron grilles and bougainvillea over the corner, a taller one beyond.
   The street level of the yellow house is the dress shop: a glass front that glows, one dress on a stand in the window. Two lines of dresses in the
   brand's colours hang square to the eye of the visitor at rest. When the wagon stops the wind rises in the dresses and the shop window warms. */

/* ---- brand: Sally Dress's own colours, from the checked kit (brands/sally-dress/kit.json) ---- */
const ROSE='#a0505e', CREAM='#fdfaf5', INKY='#2e2624', BLUSH='#efd9d3', WINE='#7a3644', GOLD='#9d7637';
const BRAND_AWNING=ROSE;        // the shop's awning, and every other tooth of its valance
const BRAND_DOOR=WINE;          // the timber of the shop front: its posts, its door, the panels under the window
const BRAND_TRIM=CREAM;         // the pale teeth of the valance, the sill of the shop window, the top of the counter inside
const BRAND_DRESS=ROSE;         // the dress on the stand in the window, and the first dress of each line
/* the other dresses, in the brand's own family */
const INK=[CREAM,WINE,BLUSH,GOLD,ROSE];

const SEA=-52, IN=40, OUT=160, LS=222, LU=-6;                     // the sea far below; where the place begins and ends; where the lighthouse stands
const HS=122, HU=11.5, HT=.05;                                     // the house: the middle of its front, and how it is turned
const bump1=(s,a,b,e)=>smooth((s-a)/e)*(1-smooth((s-b)/e));
const FS=111, FU=-5.1;                                             // the flag of Peru, on the edge ahead

/* where the ground breaks off towards the sea (metres to the left of the rails). Level round both ends of the place, close to the rails between
   them; ahead it swings out into the point the lighthouse stands on */
const rimAt=s=>-2.45-13*(1-smooth((s-(IN+5))/23))-3.7*smooth((s-104)/5)-3.2*smooth((s-117)/8)-5*smooth((s-150)/30)-6*Math.pow(clamp((s-150)/100),1.5);
/* and ahead, past the lighthouse, the point ends: the coast turns away to the right */
const capAt=(s,u)=>(s-280-1.2*(u+10))/1.56;
/* how far the ground has fallen d metres seaward of the brow: a rounded edge, a steep face of gravel in ribs, scree, a strip of beach, the sea floor */
const drop=(d,s)=>{const e=d*(1+.44*(ridge(s*.075,7,3)-.5)*smooth(d/5));
  return e<1.2?.9*e*e:e<21.06?1.296+2.1*(e-1.2):e<33.06?43+.6*(e-21.06):e<77.8?50.2+.085*(e-33.06):54};
const lie=(s,u)=>{const d=Math.max(rimAt(s)-u,capAt(s,u));if(d>0)return -drop(d,s);return u>0?.03*smooth((u-2.5)/.5)+.5*ridge(s*.021+u*.033,5,2)*smooth((u-34)/40):0};
const plaza=s=>bump1(s,93,134,7);
const paved=(s,u)=>u<0?Math.max(1-smooth((-u-1.95)/.12),1-smooth((Math.hypot(s-FS,u-FU)-2.2)/.5),1-smooth((Math.hypot(s-LS,u-LU)-6.5)/.8)):smooth((u-2.5)/.3)*(1-smooth((u-(8.6+19*plaza(s)))/.9));
const towers=(a,N,seed)=>{const i=Math.floor(a*N),r=wave(i,seed),f=a*N-i;return r>.42&&f>.12&&f<.88?r:0};
place('peru',{
  track:{stop:100,in:IN,out:OUT,end:256,bends:[[7,.011,-2.24]],poles:false},
  grade:[
    {s:52, zen:L('#3f6aa6',.62),mid:L('#d3a78e',.50),hor:L('#ffba6c',.64),glow:[.92,.42,.13],az:-.30,elev:.098,sun:[2.0,1.12,.50],amb:L('#8f9dbd',.52),bounce:L('#c69668',.44),
      stars:0,haze:.00024,mist:.0012,base:SEA-7,night:.10,exp:.90,brine:L('#0b6a94',1.6),floor:L('#2f9fb4',1.4),cloud:L('#ffcf9c',.60),clouds:.55,sat:1.08,vig:.46},
    {s:100,elev:.090,sun:[1.95,1.04,.44],night:.30,exp:.92},
    {s:150,elev:.075,sun:[1.8,.9,.36],night:.42,haze:.0005,mist:.008}
  ],
  sky:{disc:1,horizon:{glow:[1.25,.74,.33],layers:[
    {h:a=>a>.06?(.016+.05*ridge(a*1.9+4,5,4))*smooth((a-.06)/.25):-1,col:L('#8a7d96',.62),haze:.8,relief:.5},                                          // dry hills behind the city
    {h:a=>a>.03?(.006+.052*towers(a,46,3)+.03*towers(a+.011,71,8))*smooth((a-.03)/.1):a>-.225&&a<-.03?.004+(.026*towers(a,88,5)+.017*towers(a+.013,131,2))*smooth((a+.225)/.05):-1,col:L('#655d74',.6),haze:.55,relief:.6,lights:[.5,380,1.15,.4]},   // towers along the cliffs
    {h:a=>a>.14?(.008+.022*ridge(a*8,9,3))*smooth((a-.14)/.2):-1,col:L('#44583a',.6),haze:.34,relief:.5}]}},                                             // the trees of the parks
  water:{level:SEA,ripple:.42,wake:0,swell:.62,swellDir:[1,.12],swellLen:84,swellSpeed:.5,foam:.3,matte:1},
  land:{height:lie,far:430,wide:430,cell:1.6,fine:8,bed:{w:1.55,blend:.9},
    col:(s,u,y,up)=>{
      if(y<SEA-1.2)return[...L('#1f5670',.62),.3];                                                                 // the sea floor, under the water
      const d=Math.max(rimAt(s)-u,capAt(s,u));
      if(d>.25){
        const rib=ridge(s*.16+u*.16,17,2), rock=mix(L('#86684c',1.05),L('#c4a076',1.15),clamp(.15+.55*wave(y*.30+ridge(s*.03+u*.02,3,2)*3,2)+.75*(rib-.45)));                    // beds of gravel and clay
        let c=mix(rock,L('#5d7d35',.85),.85*smooth((y+.55+3.6*Math.pow(ridge(s*.11+u*.13,11,2),2))/1.1));                              // green creeping down from the top
        if(y<SEA+3.5)c=mix(c,L('#857d70',.72),smooth((SEA+3.5-y)/1.5));
        return[...c,.8*smooth((SEA+.7-y)/.7)]}
      return[...mix(mix(L('#5c7a34',.7),L('#748a3c',.72),wave(s*.13+u*.19,7)),mix(L('#c9b79c',.8),L('#b8a68c',.8),wave(s*.33+u*.21,4)),paved(s,u)),0]},
    rough:(s,u,y)=>y<-.3?1.2:paved(s,u)<.5?.8:.22,pave:{size:.7,where:(s,u,y)=>y>-.2?paved(s,u):0},relief:.8,calm:(s,u,y)=>y>-.2?.75*paved(s,u):0},
  shadow:{k:.84},
  wind:[.87,.5,1.1],
  look:{aim:[HS,HU],side:[.40,.55],reach:[.75,.5],horizon:[-.17,.22],dim:[.42,.5],
    views:{
      place:{aim:[LS,LU],aimNarrow:[LS,LU],side:[.07,-.31],horizon:[-.17,-.09]},      // the sea and the cliff, the flag, the lighthouse, the street
      project:{aim:[HS,HU],aimNarrow:[HS,HU],side:[.40,.0],reach:[.75,.6],horizon:[-.17,.46]}}},   // the shop: beside the panel, and above the sheet on phones
  sound:{wind:[430,.18],bed:[{type:'low',f:240,q:.5,g:.07,breath:[.08,.05]},{type:'band',f:2400,q:.8,g:.008,breath:[.08,.006]}],wash:.6,
    calls:[{notes:[[1500,0,.16,.018,1150],[1650,.24,.20,.016,1100]],every:[9,21],type:'triangle',vary:.1}]},

  *build(k){
    const {Bench,C,v3,rr,rnd,TAU}=k;
    const IRON=L('#22272a'), YELLOW=L('#dfa32a',.86), WHITE=L('#f1e9d8',.9), STONE=L('#a9a195',.8), WOOD=L('#3a2316',.85), GLASS=L('#1c2c36',.8), NAVY=L('#1b5a9e',.95), BRASS=[1.0,.66,.24];
    const ink=INK.map(h=>L(h,.85)), lead=mix(L(BRAND_DRESS),L(BLUSH),.14);                       // the low sun reddens the rose: a breath of blush keeps it the brand's own
    k.sign('Lima',{s:129.8,u:-3.25,size:1.15,face:'#12304e',lamp:1.1});yield;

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
    const paint=k.material({tex:woodTex});
    yield;

    /* ---- the brow of the cliff: a rail of iron along it, round the terrace of the flag ---- */
    const rl=new Bench;rl.own();rl.vary=0;
    k.strip(rl,2.62,71,129,.26,-.06,.12,STONE,{mat:'stone'});k.strip(rl,-2.08,71,118,.24,-.3,.08,STONE,{mat:'stone'});                       // kerbs: the lawn from the paving, the track from the brow
    {const P=[];let last=null,acc=9;
      for(let s=101;s<=OUT-30.3;s+=.25){const u=rimAt(s)+.52,w=k.at(s,u);if(last)acc+=w.distanceTo(last);last=w;if(acc>=2.08){acc=0;P.push(k.on(s,u,0))}}
      P.forEach((p,i)=>{rl.tube([p.x,p.y-.25,p.z],[p.x,p.y+1.03,p.z],.026,.026,6,IRON,{metal:.25});rl.lathe([[p.y+1.03,.026],[p.y+1.06,.045],[p.y+1.09,0]],6,IRON,{x:p.x,z:p.z});
        if(i){const q=P[i-1];for(const[y,w]of[[1.0,.05],[.56,.03],[.14,.03]])rl.beam([q.x,q.y+y,q.z],[p.x,p.y+y,p.z],w,w*.8,IRON,{metal:.25})}})}
    yield;

    /* ---- the flag of Peru on its mast, alone against the sky ---- */
    const PH=8.8;
    rl.on(FS,FU,0);rl.lathe([[0,.75],[.16,.75],[.16,.52],[.36,.48],[.4,.15]],20,STONE,{mat:'stone'});rl.tube([0,.3,0],[0,PH,0],.085,.05,14,L('#e4dfd3',.8),{cap:false});
    rl.lathe([[PH,.045],[PH+.03,.07],[PH+.07,.03],[PH+.12,.085],[PH+.2,.10],[PH+.28,.085],[PH+.34,0]],10,BRASS,{metal:.5});
    k.put(rl,paint);
    const flagTex=k.canvas(384,256,(x,W,H)=>{x.fillStyle='#D91023';x.fillRect(0,0,W,H);x.fillStyle='#FFFFFF';x.fillRect(W/3,0,W/3,H)});   // red, white, red in upright bands of equal width, two to three
    {const f=new Bench,w=k.site.def.wind,FH=2.24,FW=3.36;f.vary=0;f.on(FS,FU,0,Math.atan2(w[1],w[0])-k.head(FS));
      f.sheet((i,j)=>[.1+i*FW,PH-.12-j*FH,0],26,12,[1,1,1],{uv:[0,1,1,0],sway:(i,j)=>i,v:(i,j)=>j});
      k.put(f,k.material({tex:flagTex,thin:.38,
        wind:'vec3 al=vec3(uWind.x,0.,uWind.y),sd=vec3(-al.z,0.,al.x);float ph=sway*8.-uT*5.4+v*1.6,a=sway*(.45+.55*sway);w.xyz+=sd*(sin(ph)*.21+sin(ph*2.3+1.)*.05)*a-al*(1.-cos(ph*.6))*.07*a-vec3(0.,.22*sway*sway*(.6+.5*v)+.05*sin(ph*.7)*a,0.);',
        look:'col*=mix(vec3(1.),vec3(1.06,1.15,1.36),step(.45,col.g));col*=.84+.22*cos(uv.x*8.-uT*5.4+(1.-uv.y)*1.6)*uv.x;'}))}
    yield;

    /* ---- the lighthouse on its point (22 m): a cone of rough dark stone, then blue, white, blue, white; a gallery, a lantern under a dome ---- */
    {const b=new Bench,r=y=>2.05-(y-3.3)*.0507,DARK=L('#4a4744',.8);b.vary=0;b.on(LS,LU,0,.12);
      b.lathe([[-.4,4.6],[.18,4.6],[.18,4.2],[.36,4.2],[.36,3.75]],28,STONE,{mat:'stone'});
      b.lathe([[.3,3.75],[3.05,2.62]],28,DARK,{mat:'rock'});b.lathe([[3.05,2.75],[3.3,2.75],[3.3,2.05]],28,STONE);
      for(const[a,z,c]of[[3.3,6.75,NAVY],[6.75,10.25,WHITE],[10.25,13.75,NAVY],[13.75,16.6,WHITE]])b.lathe([[a,r(a)],[z,r(z)]],32,c);
      b.lathe([[16.6,r(16.6)],[16.8,1.5],[17.1,1.98],[17.12,2.08],[17.3,2.08],[17.3,1.14]],32,NAVY);
      for(let i=0;i<12;i++){const a=i/12*TAU,x=Math.cos(a)*2.0,z=Math.sin(a)*2.0;b.tube([x,17.3,z],[x,18.35,z],.03,.03,5,NAVY,{cap:false})}
      for(const y of[17.82,18.35])b.pipe(Array.from({length:25},(_,i)=>[Math.cos(i/24*TAU)*2.0,y,Math.sin(i/24*TAU)*2.0]),.035,5,NAVY,{cap:false});
      b.lathe([[17.3,1.16],[18.0,1.16],[18.0,1.06]],20,NAVY);b.lathe([[18.0,1.04],[19.5,1.04]],20,[1.7,1.35,.8],{e:.6});
      for(let i=0;i<8;i++){const a=i/8*TAU;b.box(Math.cos(a)*1.06,18.75,Math.sin(a)*1.06,.08,1.5,.08,NAVY,{ry:-a})}
      b.lathe([[19.5,1.06],[19.5,1.28],[19.64,1.28],[19.95,1.02],[20.4,.6],[20.7,.2],[20.8,.24],[21.0,.24],[21.1,.08],[22.4,.03]],20,NAVY);
      b.box(0,1.75,3.1,1.7,2.9,1.0,DARK,{mat:'rock'});b.box(0,1.5,3.62,1.0,2.2,.06,L('#20222a'));b.cut([[-1.0,2.7],[1.0,2.7],[0,3.35]],3.65,.2,WHITE);      // its door under a small pediment
      for(const y of[8.6,15.2]){b.box(0,y,r(y)-.02,.66,1.05,.12,NAVY);b.box(0,y,r(y)+.05,.4,.75,.06,GLASS,{metal:.5})}
      {const z=r(12)+.1;b.tube([0,10.95,z+.04],[0,13.0,z-.08],.08,.08,8,BRASS,{metal:.4});b.box(0,12.7,z-.02,.95,.13,.1,BRASS,{metal:.4});                    // the gilt anchor on the upper blue band
        b.pipe(Array.from({length:11},(_,i)=>{const a=Math.PI*(1.12+.76*i/10);return[Math.cos(a)*.82,11.75+Math.sin(a)*.8,z+.04]}),.085,6,BRASS,{metal:.4});b.pipe(Array.from({length:11},(_,i)=>[Math.cos(i/10*TAU)*.17,13.2+Math.sin(i/10*TAU)*.17,z-.08]),.05,5,BRASS,{metal:.4})}
      b.lathe([[.02,5.4],[.36,5.7],[.38,6.7],[.02,7.0]],24,L('#c23a4a',.85),{mat:'leaf'});                                                                         // red flowers round its foot
      k.put(b,paint);k.glow(b.pt(0,18.75,0),7.5,[1,.84,.6],1.3,{beat:[.85,.7,0]});k.glow(b.pt(0,18.75,0),2.2,[1,.9,.7],1.1)}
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
      const A=mix(L(BRAND_AWNING),L(BLUSH),.13).map((v,i)=>v*[1.18,1.08,.82][i]),ya=3.36,yb=2.8,za=.04,zb2=1.32,xa=a-.2,xb=b+.2,n=13,dw=(xb-xa)/n;
      hb.quad(v3(xa,yb,zb2),v3(xb,yb,zb2),v3(xb,ya,za),v3(xa,ya,za),A);for(const q of[xa,xb])hb.tri(v3(q,yb,zb2),v3(q,ya,za),v3(q,yb,za),A,{k:.85});
      for(let i=0;i<n;i++){const p=xa+i*dw,c=i%2?trim:A;hb.quad(v3(p,yb-.2,zb2),v3(p+dw,yb-.2,zb2),v3(p+dw,yb,zb2),v3(p,yb,zb2),c);hb.tri(v3(p,yb-.2,zb2),v3(p+dw/2,yb-.31,zb2),v3(p+dw,yb-.2,zb2),c)}
      hb.tube([xa,yb,zb2],[xb,yb,zb2],.018,.018,6,L(INKY));for(const q of[xa+.05,xb-.05])hb.beam([q,2.5,.02],[q,yb,zb2],.025,.025,L(INKY));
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
    /* ---- the street goes on: low houses of Barranco wall to wall with it, their tall windows behind iron, bougainvillea over the corner ---- */
    const reja=(x,y,w,h)=>{const n=Math.round(w/.15);for(let i=0;i<=n;i++)hb.box(x-w/2+w*i/n,y,.16,.024,h,.024,IRON);for(const q of[-.5,-.12,.28,.5])hb.box(x,y+q*h,.16,w+.06,.035,.035,IRON);for(const s of[-1,1])for(const q of[-.5,.5])hb.box(x+s*w/2,y+q*h,.08,.03,.03,.17,IRON)};
    const neighbour=(s,u,W2,H2,D2,col,wins,door,up)=>{hb.on(s,u,0,.03);const holes=wins.map(x=>[x,1.95,1.15,2.35]);if(up)for(const x of[...wins,door])holes.push([x,5.35,1.0,1.75]);
      hb.wall(0,H2/2,0,W2,H2,col,{thick:.3,holes});hb.box(0,H2/2,-D2/2-.32,W2,H2,D2-.6,col,{k:.97});
      hb.block(0,.3,.035,W2,.6,.09,STONE,{mat:'stone'});for(const q of[-1,1])hb.block(q*(W2/2-.24),H2/2+.3,.03,.42,H2-.6,.07,WHITE);
      hb.cornice([-W2/2,H2-.12,0],[W2/2,H2-.12,0],WHITE,{h:.42,out:.34});if(up)hb.cornice([-W2/2,3.75,0],[W2/2,3.75,0],WHITE,{h:.26,out:.18});
      hb.box(0,H2+.72,-.16,W2,.09,.3,WHITE);hb.box(0,H2+.33,-.16,W2,.09,.26,WHITE);const nb=Math.round(W2/.42);for(let i=0;i<nb;i++)hb.lathe([[H2+.36,.05],[H2+.46,.085],[H2+.58,.05],[H2+.68,.07]],6,WHITE,{x:-W2/2+(i+.5)*W2/nb,z:-.16,exact:true});
      for(const q of[-1,0,1])hb.block(q*(W2/2-.2),H2+.56,-.16,.4,.56,.4,WHITE);
      for(const x of wins){hb.window(x,1.95,0,1.15,2.35,{col:WHITE,inset:.16,frame:.14,bars:[2,4],lit:x<0,glow:[1.0,.55,.22],e:.34});hb.block(x,3.42,.12,1.7,.13,.26,WHITE);reja(x,1.95,1.15,2.3);
        if(up)hb.window(x,5.35,0,1.0,1.75,{col:WHITE,inset:.16,frame:.12,bars:[2,3]})}
      hb.door(door,.02,0,1.25,2.95,{col:WHITE,leaf:WOOD,fan:.2,lit:true,glow:[1.0,.55,.22],e:.4,frame:.15,panels:[2,3]});if(up)hb.window(door,5.35,0,1.0,1.75,{col:WHITE,inset:.16,frame:.12,bars:[2,3]})};
    neighbour(123.0,19.75,7.4,4.35,6.6,L('#5f93a8',.95),[-2.1,2.15],.05,false);
    neighbour(124.2,27.3,7.3,6.9,6.6,L('#c9978a',.62),[-2.1,2.1],0,true);
    k.put(hb,paint);
    {const fb=new Bench;fb.on(122.75,16.55,0,0);const M1=L('#d0347e',.95),M2=L('#6d1c4a',.9),GR={col2:L('#24401c',.8)};
      fb.leaves(.15,4.75,.25,1.05,M1,{col2:M2,h:.7});fb.leaves(1.35,5.05,.2,.85,M1,{col2:M2,h:.5});fb.leaves(-.05,3.55,.35,.72,M1,{col2:M2,h:.85});fb.leaves(.0,2.3,.35,.42,L('#5c8a34',.8),{...GR,h:.7});fb.leaves(0,.75,.55,.55,L('#5c8a34',.8),{...GR,h:.6});
      fb.pipe([[0,.2,.45],[.08,1.6,.3],[-.05,3.0,.25],[.2,4.3,.2]],.06,6,L('#5a4636',.8),{mat:'bark'});
      for(const x of[2.05,4.35]){fb.leaves(x,.95,.7,.42,L('#6b9a3a',.8),{...GR,h:.4});fb.lathe([[-.05,.2],[.5,.32],[.58,.36],[.58,.28]],12,L('#a8643c',.8),{x,z:.7})}
      k.put(fb,k.foliage,{crease:false})}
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
    seat(96,6.9,-Math.PI/2);for(const s of[196,214,232])post(s,9.3);
    const A1=post(117.3,2.98),A2=post(117.0,6.25),B1=post(115.7,9.95),B2=post(110.9,15.9);                                  // two lines, each square to the eye of the visitor at rest
    k.put(lp,paint);
    const spots=[], tint={rose:lead,cream:L(CREAM,.80),wine:mix(L(WINE),L(BLUSH),.05),blush:L(BLUSH,.80),gold:L(GOLD,.95)};
    const hang=(A,B,cols,step,t1)=>{const len=A.distanceTo(B),sag=.12+.012*len,t0=Math.atan2(B.z-A.z,B.x-A.x);k.wire(A,B,sag,14,{r:.012});
      cols.forEach((c,i)=>{const t=(t1+i*step)/len,p=v3().lerpVectors(A,B,t);p.y-=sag*4*t*(1-t)+.004;spots.push({p,turn:t0,k:1.12,seed:.13+i*.217,col:tint[c]})})};
    hang(A1,A2,['cream','rose'],1.75,.5);hang(B1,B2,['rose','cream','wine','blush','rose'],1.2,.82);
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
    const cloth=k.material({thin:.42,uniforms:{uGust:1},
      move:`float sd=fract(seed*7.31),below=max(0.,-p.y-.61); p.y=-min(-p.y,.61)-below*mix(.86,1.2,sd); p.xz*=mix(1.,1.+(.5-fract(seed*3.7))*.4,sway);
        float cq=cos(iRot.x),sq=sin(iRot.x); vec2 lw=vec2(uWind.x*cq+uWind.y*sq,-uWind.x*sq+uWind.y*cq)*uWind.z;       // the wind as this dress meets it: along its line, and through it
        float tt=uT*(1.25+.4*sd)+seed*40., gu=(.58+.30*sin(tt*.8-dot(root.xz,uWind.xy)*.35)+.16*sin(tt*2.3+seed*9.))*uGust, d=-p.y;
        float sw=lw.y*gu*.11; p.z+=sw*d; p.y+=.5*sw*sw*d; p.x+=lw.x*gu*.04*d;                                           // it swings from its hanger
        float fill=sway*sway; p.z+=lw.y*gu*.17*fill; p.xz*=1.+.10*gu*fill; p.y+=.07*gu*abs(lw.y)*fill;                     // the skirt fills and lifts
        p.z+=sin(d*7.-tt*5.2+p.x*5.)*.034*sway*gu; p.x+=cos(d*5.-tt*4.1)*.02*sway*gu; n.z+=cos(d*7.-tt*5.2+p.x*5.)*.35*sway*gu;`,
      look:`float sh=fract(seed*5.3),sa=1.-smoothstep(.010,.026,abs(v-.30)); col=mix(col,sh>.72?vec3(.80,.74,.62):col*.42,sa*step(.34,sh));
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
      const where=[[100,13.4,.9],[84,17,1.0],[133.5,20.8,1.0],[135,27.5,.95],[143,31.5,1.06],[152,34,.92],[114,27,.96],[168,35,1.0],[196,10.2,.95],[214,9.4,1.05],[231,10.4,.9],[206,26,1.0],[211,-19,.92],[238,-19.5,1.04],[250,-8.5,.8],[203,-9,.86],[188,30.5,1.1]];
      var soft=k.material({thin:.42,
        move:`if(v>.5){float a=uT*(.075+.045*fract(seed*7.))+seed*18.85,ca=cos(a),sa=sin(a);vec2 R=vec2(9.,4.)*(.8+.5*fract(seed*3.1)),tg=normalize(vec2(-R.x*sa,R.y*ca));
          float bk=.30*tg.y*sign(ca); p.xy=vec2(p.x*cos(bk)-p.y*sin(bk),p.x*sin(bk)+p.y*cos(bk));
          p.xz=vec2(p.x*tg.y+p.z*tg.x,-p.x*tg.x+p.z*tg.y); n.xz=vec2(n.x*tg.y+n.z*tg.x,-n.x*tg.x+n.z*tg.y);
          p.x+=R.x*ca; p.z+=R.y*sa; p.y+=2.4*sin(a*2.+seed*9.)+.25*sin(uT*.9+seed*30.);}`,
        wind:'w.xyz+=gust(w.xyz,seed)*sway*.2;'});
      k.scatter(pb,where.map(([s,u,z])=>({s,u,y:-.15,k:z,turn:rr(0,TAU),lean:rr(-.03,.03),seed:rnd()})),soft,{crease:false});
      for(const[s,u]of where)k.smudge(s,u,.7,.7,.4);
    }
    yield;

    /* ---- paragliders over the edge: a long thin wing in a shallow arc, a few fine lines, a pilot hanging small and far beneath ---- */
    const eye0=k.at(k.stop-25,0,0), far=(deg,d,y)=>v3(eye0.x+d*Math.sin(deg*Math.PI/180),y,eye0.z-d*Math.cos(deg*Math.PI/180));   // a point seen so many degrees to the right of straight ahead, from the first rest
    {const g=new Bench;g.own();g.vary=0;const SP=6.2,ARC=1.0,HANG=7.4;
      const wing=(t,c)=>{const a=t*ARC,ch=1.75*Math.sqrt(1-.8*t*t);return[SP*Math.sin(a)/Math.sin(ARC),HANG+2.5*(Math.cos(a)-1)/(1-Math.cos(ARC)),(c-.3)*ch]};
      const dye=(x)=>{const t=Math.abs(x)/SP;return t>.80?[.95,.93,.88]:[1,1,1]};
      g.sheet((i,j)=>{const p=wing(i*2-1,j);p[1]+=.20*Math.sin(j*3.14159);return p},22,3,(x)=>dye(x),{v:1,sway:(i,j)=>.03});
      g.sheet((i,j)=>wing(i*2-1,j),22,1,(x)=>dye(x).map(q=>q*.7),{v:1});
      for(const t of[-.8,-.35,.35,.8]){const p=wing(t,.35);g.beam(p,[Math.sign(t)*.2,.8,0],.016,.016,[.12,.11,.12],{v:1})}
      g.tube([0,.8,.1],[0,-.1,-.3],.2,.16,7,[.07,.07,.08],{v:1});g.lathe([[.9,0],[.92,.13],[1.04,.16],[1.18,.12],[1.24,0]],7,[.1,.09,.09],{v:1,z:.16});g.box(0,-.25,-.65,.26,.13,.7,[.06,.06,.07],{v:1,rx:.25});
      const tint=[L('#d8342c'),L('#1b7f9a'),L('#e8871e'),L('#c8283a')];
      k.scatter(g,[[-21.5,125,16.5,.1],[-10.6,235,43,.9],[-19.4,300,63,2.9],[-17.5,370,54,.5]].map(([a,d,y,turn],i)=>({p:far(a,d,y),turn,k:1,seed:[.11,.48,.62,.22][i],col:tint[i]})),soft,{reach:Infinity,shadow:false});
    }
    yield;

    /* ---- the coast ahead: the Costa Verde goes on in a long headland, ribs of gravel under a green brow, a strip of beach at its foot ---- */
    {const h=new Bench;h.own();h.vary=0;
      const shore=i=>{const q=Math.min(1,i/.84),a=-2-10.9*Math.sin(q*Math.PI/2),c=Math.max(0,(i-.84)/.16);return far(a+c*.8,640-215*Math.pow(q,1.3)+c*120,0)};
      const out=i=>{const A=shore(Math.max(0,i-.02)),B=shore(Math.min(1,i+.02)),d=B.sub(A);return v3(d.z,0,-d.x).normalize().multiplyScalar(d.z*0+1)};
      const row=[[0,0],[.06,.03],[.2,.12],[.42,.27],[.66,.45],[.86,.66],[.95,.9],[1,1.9],[1.02,2.6]], ribs=i=>.5+.5*Math.sin(i*74+2.6*Math.sin(i*27));
      const pt=(i0,j)=>{const i=.03+.97*i0,p=shore(i),n=out(i),k0=Math.round(j*8),[dn,of]=row[k0],rib=ribs(i)-.5,top=1.5+5*ridge(i*5,8,2);
        const y=mix(top,SEA+.7,Math.min(1,dn))-(k0===8?3:0),o=of*19+rib*9*Math.pow(Math.sin(Math.PI*Math.min(1,dn*.93+.05)),.7);return[p.x-n.x*o,y,p.z-n.z*o]};
      h.sheet(pt,120,8,[1,1,1],{mat:'rock'});
      k.put(h,k.material({uniforms:{uFrom:new k.T.Vector2(eye0.x,eye0.z)},look:`float a=atan(w.x-uFrom.x,uFrom.y-w.z), g1=texture2D(uN,vec2(a*5.,w.y*.0030)).b, g2=texture2D(uN,vec2(a*17.+.3,w.y*.0055)).b, dn=(4.-w.y)/56.;
        float rb=smoothstep(.34,.66,g1*.45+g2*.55); col=mix(vec3(.050,.034,.026),vec3(.33,.235,.165),rb);                                       // gullies and spurs of gravel, washed straight down
        col=mix(col,vec3(.085,.15,.035)*(.6+.6*rb),smoothstep(.05,-.03,dn-.05-.75*max(0.,g2-.36)));                                                // green creeping down from the brow
        col=mix(col,vec3(.30,.27,.23),smoothstep(.945,.962,dn)); surf=.3;`}),{shadow:false,crease:false});
      /* long lines of swell coming in from the open sea, and the surf along the beaches: a dark hollow before each crest, broken white upon it */
      const w=new Bench;w.own();w.vary=0;
      const line=(P,wd,n)=>w.sheet((i,j)=>{const p=P(i),q=P(Math.min(1,i+.01)),o=P(Math.max(0,i-.01)),d=q.clone().sub(o).normalize(),g=(j-.5)*wd(i);return[p.x-d.z*g,SEA+.5,p.z+d.x*g]},n,4,[1,1,1],{v:(i,j)=>j,uv:[0,0,1,1]});
      [1250,900,690,560,468,398,342,297].forEach((d,q)=>line(i=>{const a=mix(-37+q*1.1,-6.4-q*.55,i);return far(a,d*(1+.05*Math.sin(a*.21+q*1.9)+.022*Math.sin(a*.63+q)),0)},()=>d*.034,44));
      for(const[o,wd]of[[56,9],[74,8],[98,7]])line(i=>{const p=shore(mix(.25,.95,i)),n=out(mix(.25,.95,i));return p.addScaledVector(n,-o*(1+.12*Math.sin(i*17+o)))},()=>wd,48);
      k.put(w,k.material({transparent:true,uv:true,look:`float a1=texture2D(uN,w.xz*.0042+vec2(uT*.0016,0.)).b,a2=texture2D(uN,w.xz*.037-vec2(uT*.004,uT*.002)).b,a3=texture2D(uN,w.xz*.16).a;
        float on=smoothstep(.26,.50,a1), cr=smoothstep(.26,.40,v+.16*(a2-.5))*(1.-smoothstep(.44,.98,v+.40*(a2-.5)));
        cr*=on*smoothstep(.12,.55,a2*.7+a3*.45); alpha=clamp(cr,0.,1.)*.95*min(1.,min(uv.x,1.-uv.x)*7.); col=vec3(.93,.90,.86); glow=.0;`,after:'c=mix(vec3(.74,.70,.70),vec3(1.15,.90,.62),pow(max(dot(rd,uSun),0.),6.));'}),{order:4,shadow:false,mirror:false});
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
