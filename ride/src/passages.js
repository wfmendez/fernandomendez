/* ---------- Passages: what hides the change from one place to the next ----------
   d is the distance to the point where the places change. `span`: where the veil begins. `hold`: half the length of full cover.
   At full cover both sides use the same light (`grade`) and the same ground colour, so the change itself cannot be seen. */
const PASS=(()=>{
  const row=(o)=>({zen:o.air,mid:o.air,hor:o.air,glow:[0,0,0],sun:[0,0,0],amb:o.amb,bounce:o.bounce||o.amb.map(v=>v*.6),stars:0,haze:.002,mist:0,night:o.night??.9,exp:o.exp??1.15,brine:o.ground,floor:o.ground,cloud:o.air,sat:1.05,vig:.5});
  const tone=(c,k)=>c.map(v=>v*k);
  const make=(o)=>({hold:3,span:34,dens:.30,near:6,streak:0,warm:[.85,.36,.10],housed:false,...o,grade:row(o)});
  /* wind is told as the wagon feels it: to the right, up, towards the back */
  const blow=(k,S,v)=>{const a=k.head(S),c=Math.cos(a),s=Math.sin(a);return[v[0]*c-v[2]*s,v[1],v[0]*s+v[2]*c]};
  const at=(k,S,j,u,y)=>k.at(S+j,u,k.rail(S+j)+y);

  /* soft banks that thicken round the wagon */
  function banks(k,S,dir,col,n=16){for(let i=0;i<n;i++){const d=k.rr(-14,30),side=i%2?1:-1;k.mist(S-dir*d,side*k.rr(5,17),k.rail(S)-1,k.rr(9,17),k.rr(4,9),{veil:k.rr(.45,.8)})}}

  /* stone tunnel: portal, masonry ribs, small lamps, a hill over it */
  function* tunnel(k,S,dir,o){
    const {T,v3,C,clamp,smooth}=k,span=22.44,a0=dir>0?S-span:S-13.2,a1=dir>0?S+26.4:S+span,rock=o.rock||L('#4b443f'),stone=o.stone||L('#6b6056');
    const W=2.55,H=2.1,prof=[[-W,-.35],[-W,.9],[-W,H]];for(let i=1;i<12;i++){const t=Math.PI*(1-i/12);prof.push([Math.cos(t)*W,H+Math.sin(t)*W])}prof.push([W,H],[W,.9],[W,-.35]);
    const deep=s=>dir>0?s-(S-span):(S+span)-s, ao=s=>clamp(Math.exp(-Math.max(0,deep(s))*.30),.012,1);
    const jit=(j,i)=>{const x=Math.sin(j*12.9+i*78.2)*43758.5;return x-Math.floor(x)};
    let b=new k.Bench;b.vary=0;b.mat='stone';const st=1.32;
    for(let s=a0;s<a1-.01;s+=st){const j=Math.round((s-S)/st),ring=(q,s)=>prof.map(([x,y],i)=>{const r=1+(i>1&&i<prof.length-2?(jit(q,i)-.5)*.07:0);return at(k,S,s-S,x*r,H+(y-H)*r)});
      const A=ring(j,s),B=ring(j+1,s+st);for(let i=0;i<prof.length-1;i++)b.quad(A[i],A[i+1],B[i+1],B[i],stone,{k:.55+.5*jit(j,i+31),ao:(ao(s)+ao(s+st))/2});
      if(j%4===0){const rib=(q,s)=>prof.map(([x,y])=>at(k,S,s-S,x*q,H+(y-H)*q)),I0=rib(.93,s),I1=rib(.93,s+.5),O0=rib(1.01,s),O1=rib(1.01,s+.5),z={k:1.25,ao:ao(s)};for(let i=0;i<prof.length-1;i++){b.quad(I0[i],I0[i+1],I1[i+1],I1[i],stone,z);b.quad(O0[i],O0[i+1],I0[i+1],I0[i],stone,z);b.quad(I1[i],I1[i+1],O1[i+1],O1[i],stone,z)}}}
    // the far end is only dark
    {const e=dir>0?a1-.2:a0+.2,Q=prof.map(([x,y])=>at(k,S,e-S,x*1.05,y));for(let i=1;i<Q.length-1;i++)b.tri(Q[0],Q[i],Q[i+1],[0,0,0],{ao:0})}
    k.put(b);yield;
    b=new k.Bench;for(let j=-3;j<=3;j++){const d=j*8.8+4.4;if(S+d<a0+3||S+d>a1-3)continue;b.at(S+d,2.38,k.rail(S+d)+2.15);b.box(.05,0,0,.12,.34,.26,C.iron);b.box(-.06,0,0,.12,.22,.16,C.lit,{e:.75});k.lamp(b.pt(-.3,0,0),1.15,.75,WARM,.5)}
    // portal, seen from outside: arch stones, wing walls, a cornice
    const p=dir>0?S-span:S+span,f=dir>0?0:Math.PI;b.at(p,0,k.rail(p),f);b.vary=.16;b.mat='stone';
    const hole=prof.map(([x,y])=>[x,y]),hw=9.5,top=6.7;b.cut([[-hw,-1.4],[-hw,4.4],[-hw+2.6,top],[hw-2.6,top],[hw,4.4],[hw,-1.4]],-.9,.9,stone,{k:.85},[[...hole.slice(0,-1),[W,-.3]].map(([x,y])=>[x,Math.max(y,-1.2)])]);
    for(let i=0;i<13;i++){const t=Math.PI*(i+.5)/13,c=Math.cos(t),s=Math.sin(t);b.box(c*(W+.36),H+s*(W+.36),.07,.66,.72,.34,stone,{rz:t-Math.PI/2+Math.PI/2,k:1.2})}
    for(const q of[-1,1])for(let y=0;y<4;y++)b.box(q*(W+.36),-.2+y*.62,.07,.74,.58,.34,stone,{k:1.15});
    b.box(0,top+.12,.05,2*hw-4.6,.34,1.1,stone,{k:1.2});
    k.put(b);yield;
    if(o.hill!==false){const Hh=o.high??11,g=(x,z)=>{const n=Math.sin(x*.61+z*.23)*.5+Math.sin(z*.47-x*.31+1.7)*.5+Math.sin(x*1.7+z*1.3)*.22;return Math.max(-2,(Hh+n*1.5)*smooth(1.12-Math.abs(x)/22)*smooth((z+3.4)/6.5)*smooth((50-z)/22)+n*.5-1.2)};
      b=new k.Bench;b.at(p,0,k.rail(p),f);b.sheet((i,j)=>{const x=(i-.5)*50,z=j*52;return[x,z<.4?Math.min(g(x,z),top-.2):g(x,z),-.6-z]},30,22,rock,{flat:true,mat:'rock',ao:(x,y,z)=>1});k.put(b,null,{shadow:false})}   // the hill is a backdrop: it throws no shadow over the place
  }

  /* trees that meet over the track */
  function* trees(k,S,dir,o){
    const {v3,smooth}=k,span=30,bark=o.bark||L('#4a3d30'),leaf=[o.leaf||L('#8a8a34'),o.leaf2||L('#b98a2c'),L('#5e6d2c')];
    const jit=(j,i)=>{const x=Math.sin(j*17.3+i*41.7)*43758.5;return x-Math.floor(x)},deep=d=>smooth((span+3-d)/16);
    const b=new k.Bench,spots=[];b.mat='bark';
    for(let j=-5;j<=8;j++)for(const q of[-1,1]){const d=dir*j*3.96+(q>0?1.98:0)*1,s=S-d*1,dd=dir*(S-s);const D=dir>0?S-s:s-S;if(D>span||D<-20)continue;const J=Math.round((s-S)*10),x=3.3+jit(J,1)*1.1;
      b.on(s,q*x,-.2);const lean=q*-1,P=[[0,0,0],[lean*(.1+.3*jit(J,2)),1.7,.1],[lean*.5,3.3,(jit(J,3)-.5)*.6],[lean*1.5,4.8,(jit(J,4)-.5)*1.4],[lean*(3.0+jit(J,5)*.6),5.8+jit(J,6)*.5,(jit(J,7)-.5)*2]];
      const dk={k:.75,ao:.12+.88*(1-deep(D))};b.pipe(P,t=>.21*(1-t*.8),7,bark,dk);
      b.pipe([P[2],[P[2][0]-lean*.9,4.6,.7],[P[2][0]-lean*1.5,6.0,1.2]],t=>.09*(1-t*.7),5,bark,dk);b.pipe([P[2],[P[2][0]+lean*.5,4.9,-.9],[P[2][0]+lean*1.9,6.3,-1.9]],t=>.09*(1-t*.7),5,bark,dk)}
    k.put(b);yield;
    const c=new k.Bench,sd=k.seed();c.own();c.vary=0;c.leaves(0,0,0,.62,[1,1,1],{n:34,lumps:1,core:false,leaf:.17,h:.34,k:1.25,col2:[.62,.62,.62]});k.reseed(sd);      // one bough of leaves, many times
    for(let i=0;i<560;i++){const s=S+(jit(i,11)*54-(dir>0?30:22)),D=dir>0?S-s:s-S;if(jit(i,12)>deep(D)*1.05)continue;const a=.05+jit(i,13)*3.04,R=3.7+jit(i,14)*2.0,u=Math.cos(a)*(R+.7),y=1.1+Math.sin(a)*(R+.4);if(y<2.6&&Math.abs(u)<3)continue;
      const cl=leaf[jit(i,15)<.45?0:jit(i,16)<.6?1:2],q=.12+.88*(1-deep(D)*.9);spots.push({s,u,y:y+k.rail(s),abs:true,turn:jit(i,17)*6,k:.9+jit(i,18)*.9,seed:jit(i,19),lean:jit(i,20)*2,col:cl.map(v=>v*q)})}
    k.scatter(c,spots,k.material({thin:.7,flip:false,look:k.LEAF,move:'float g=uT*(1.1+seed)+seed*40.;p.xy+=vec2(sin(g),cos(g*.8))*.05*sway;p.z+=sin(g*1.3)*.04*sway;'}),{shadow:true,crease:false});   // loose leaves need no darkness in their creases: one pass less over thousands of them
  }

  /* an iron and timber train shed */
  function* shed(k,S,dir,o){
    const {clamp}=k,span=23.1,a0=dir>0?S-span:S-13.86,a1=dir>0?S+27.72:S+span,iron=o.iron||L('#2c4038'),brick=o.brick||L('#6e4536'),plank=L('#5a4a3c'),W=4.7,H=4.5,R=6.5;
    const deep=s=>dir>0?s-(S-span):(S+span)-s,ao=s=>clamp(Math.exp(-Math.max(0,deep(s))*.17),.02,1);
    let b=new k.Bench;b.vary=.1;const Y=s=>k.rail(s);
    for(let s=a0;s<a1-.1;s+=4.62){b.at(s,0,Y(s));const q={ao:ao(s)};
      for(const e of[-1,1]){b.tube([e*2.75,.7,0],[e*2.75,H-.5,0],.085,.07,8,iron,q);b.lathe([[.7,.17],[.95,.15],[1.05,.10]],8,iron,{...q,x:e*2.75});b.lathe([[H-.75,.08],[H-.6,.17],[H-.5,.19]],8,iron,{...q,x:e*2.75});
        const arc=(sgn)=>Array.from({length:6},(_,i)=>{const t=i/5*1.5708;return[e*2.75+sgn*e*1.15*(1-Math.cos(t)),H-1.35+1.15*Math.sin(t),0]});b.pipe(arc(-1),.03,5,iron,q);b.pipe(arc(1),.03,5,iron,q)}
      b.beam([-W,H-.12,0],[0,R-.1,0],.09,.16,iron,q);b.beam([W,H-.12,0],[0,R-.1,0],.09,.16,iron,q);b.beam([-W,H-.2,0],[W,H-.2,0],.05,.08,iron,q);for(const x of[-2.7,-1.35,0,1.35,2.7])b.beam([x,H-.2,0],[x*.72,R-.15-Math.abs(x)*.42*.72,0],.04,.04,iron,q);
      const n=Math.min(4.62,a1-s),z={ao:ao(s+2)};
      for(const e of[-1,1]){const A=k.at(s,e*(W+.5),Y(s)+H-.3),B=k.at(s+n,e*(W+.5),Y(s)+H-.3),C_=k.at(s+n,e*1.9,Y(s)+R-.85),D=k.at(s,e*1.9,Y(s)+R-.85),E=k.at(s,0,Y(s)+R),F=k.at(s+n,0,Y(s)+R);b.own();b.quad(A,B,C_,D,plank,{...z,k:.8,mat:'wood'});b.quad(D,C_,F,E,[.5,.55,.55],{...z,metal:.12});
        // side wall and platform
        b.quad(k.at(s,e*W,Y(s)-.3),k.at(s+n,e*W,Y(s)-.3),k.at(s+n,e*W,Y(s)+H-.2),k.at(s,e*W,Y(s)+H-.2),brick,{...z,k:.8,mat:'brick'});
        b.quad(k.at(s,e*1.95,Y(s)+.72),k.at(s+n,e*1.95,Y(s)+.72),k.at(s+n,e*W,Y(s)+.72),k.at(s,e*W,Y(s)+.72),C.bone,{...z,k:.55});b.quad(k.at(s,e*1.95,Y(s)-.3),k.at(s+n,e*1.95,Y(s)-.3),k.at(s+n,e*1.95,Y(s)+.72),k.at(s,e*1.95,Y(s)+.72),C.dark,z);b.quad(k.at(s,e*1.95,Y(s)+.73),k.at(s+n,e*1.95,Y(s)+.73),k.at(s+n,e*2.12,Y(s)+.73),k.at(s,e*2.12,Y(s)+.73),C.salt,{...z,k:.8})}
    }
    {const e=dir>0?a1-.2:a0+.2;b.at(e,0,Y(e));b.vary=0;b.quad(k.v3(-6,-1,0),k.v3(6,-1,0),k.v3(6,8,0),k.v3(-6,8,0),[0,0,0],{ao:0})}
    k.put(b);yield;
    b=new k.Bench;for(let j=-3;j<=3;j++){const d=j*9.24+4.62;if(S+d<a0+2||S+d>a1-2)continue;b.at(S+d,-2.4,Y(S+d));b.tube([0,H-.3,0],[0,3.55,0],.012,.012,4,C.iron);b.tube([0,3.58,0],[0,3.38,0],.05,.26,12,C.green,{cap:false});b.tube([0,3.42,0],[0,3.32,0],.08,.06,8,C.lit,{e:1.6});k.lamp(b.pt(0,3.2,0),2.3,1.3,WARM,.55)}
    // the end you see from outside: gable boards with a cut edge
    const p=dir>0?S-span:S+span;b.at(p,0,Y(p),dir>0?0:Math.PI);const sh=[[-W-.6,H-.35]];const n=22;for(let i=0;i<=n;i++){const x=(i/n*2-1)*(W+.6);sh.push([x,H-.75-(i%2?.22:0)])}sh.push([W+.6,H-.35],[0,R+.12]);
    b.cut(sh,.05,.07,iron,{k:1.3});for(const e of[-1,1])b.beam([e*(W+.75),H-.42,.12],[0,R+.16,.12],.16,.26,C.cream);
    k.put(b);
  }

  return {
    fog:o=>{const c=o.tint||L('#8f8890',.3);return make({kind:'fog',air:c,amb:tone(c,o.night?1.5:1.25),bounce:tone(c,.9),ground:o.night?L('#2b3a48'):L('#7d6a68'),night:o.night?1:.75,exp:o.night?1.5:1.1,span:38,*decor(k,S,dir){banks(k,S,dir)}})},
    rain:o=>make({kind:'rain',air:o.tint||L('#3c4658',.34),amb:L('#4c5a70',.42),bounce:L('#2c333f',.4),ground:L('#2c333d'),night:.95,exp:1.3,span:36,streak:0,
      *decor(k,S,dir){banks(k,S,dir,0,8);const r=k.drift({n:1500,box:[22,14,26],vel:blow(k,S,[-1.6,-17,.8]),size:.0065,long:46,shape:'streak',col:[.62,.68,.78],alpha:.42,turb:0,amount:0});r.amount(0);return d=>r.amount(smooth((40-d)/26))}}),
    dust:o=>make({kind:'dust',air:o.tint||L('#b08a62',.36),amb:L('#b59674',.44),bounce:L('#8a6a4a',.4),ground:L('#9a7c5c'),night:.7,exp:1.12,span:38,streak:1,
      *decor(k,S,dir){banks(k,S,dir,0,10);const r=k.drift({n:900,box:[26,9,30],vel:blow(k,S,[7.5,.25,1.8]),size:.011,long:1,shape:'dot',col:[.85,.66,.44],alpha:.55,turb:.5,amount:0});r.amount(0);return d=>r.amount(smooth((40-d)/26))}}),
    tunnel:o=>make({kind:'tunnel',housed:true,air:L('#0c0b0c',.30),amb:L('#3a3a42',.34),bounce:L('#241f1c',.3),ground:L('#2b2622'),night:1,exp:1.45,span:20,hold:3,dens:.30,near:6.5,warm:[.30,.12,.03],decor:tunnel}),
    trees:o=>make({kind:'trees',housed:true,air:o.tint||L('#20280f',.24),amb:L('#5a6238',.36),bounce:L('#3a3a1c',.3),ground:L('#3c3620'),night:.95,exp:1.35,span:27,dens:.30,near:6,warm:[.55,.26,.07],decor:trees}),
    shed:o=>make({kind:'shed',housed:true,air:L('#1c1613',.30),amb:L('#4a4642',.36),bounce:L('#2c241e',.3),ground:L('#3a322b'),night:1,exp:1.4,span:21,dens:.30,near:6.5,warm:[.4,.18,.05],decor:shed})
  };
})();
const PASSES=PASSAGES.map(p=>PASS[p.kind](p));
/* a leap from the menu is covered by a plain bank of the colour of the hour */
const LEAP=c=>PASS.fog({tint:c});
