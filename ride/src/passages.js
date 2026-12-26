/* ---------- Passages: what hides the change from one place to the next ----------
   d is the distance to the point where the places change. `span`: where the veil begins. `hold`: half the length of full cover.
   At full cover both sides use the same light (`grade`) and the same ground colour, so the change itself cannot be seen.
   `lift`: how much cover there must be before the light of the passage begins to take over. A housed one keeps the hour of the place longer:
   its walls are dark by themselves, and what is seen through its mouth is the day outside.
   `fall`: how fast the air clears as the cover goes. */
const PASS=(()=>{
  const row=(o)=>({zen:o.air,mid:o.air,hor:o.air,glow:[0,0,0],sun:[0,0,0],amb:o.amb,bounce:o.bounce||o.amb.map(v=>v*.6),stars:0,haze:.002,mist:0,night:o.night??.9,exp:o.exp??1.15,brine:o.ground,floor:o.ground,cloud:o.air,sat:1.05,vig:.5});
  const tone=(c,k)=>c.map(v=>v*k);
  const make=(o)=>({hold:3,span:34,dens:.30,near:6,streak:0,lift:.3,fall:6.5,warm:[.85,.36,.10],housed:false,...o,grade:row(o)});
  /* wind is told as the wagon feels it: to the right, up, towards the back */
  const blow=(k,S,v)=>{const a=k.head(S),c=Math.cos(a),s=Math.sin(a);return[v[0]*c-v[2]*s,v[1],v[0]*s+v[2]*c]};
  const at=(k,S,j,u,y)=>k.at(S+j,u,k.rail(S+j)+y);

  /* soft banks that thicken round the wagon */
  function banks(k,S,dir,col,n=16){for(let i=0;i<n;i++){const d=k.rr(-14,30),side=i%2?1:-1;k.mist(S-dir*d,side*k.rr(5,17),k.rail(S)-1,k.rr(9,17),k.rr(4,9),{veil:k.rr(.45,.8)})}}

  /* stone tunnel: portal, masonry ribs, small lamps, a hill over it. A place may say passage:{out:{rock, stone, face}}: the colour of the hill (a colour, or
     (x,y,z)=>colour in the portal's own metres: x to the right, y up, z towards the wagon), of the stone within, and of the portal outside */
  function* tunnel(k,S,dir,o){
    const {T,v3,C,clamp,smooth}=k,span=22.44,a0=dir>0?S-span:S-13.2,a1=dir>0?S+26.4:S+span,rock=o.rock||L('#4b443f'),stone=o.stone||L('#6b6056'),face=o.face||(o.stone?tone(o.stone,1.9):L('#978d7f',.86));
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
    // portal, seen from outside: arch stones, wing walls, a cornice. Below 0 a glow grows as night comes
    const LX=4.35,LY=3.05,pool=(x,y)=>-.34*Math.exp(-(Math.pow(Math.abs(x)-LX,2)+Math.pow((y-LY)*.85,2))/2.8), warm=(x,y)=>{const t=-pool(x,y)*1.7;return[face[0]*(1+.55*t),face[1]*(1+.05*t),face[2]*(1-.42*t)]};
    const p=dir>0?S-span:S+span,f=dir>0?0:Math.PI;b.at(p,0,k.rail(p),f);b.vary=.16;b.mat='stone';
    const hole=prof.map(([x,y])=>[x,y]),hw=9.5,top=6.7;b.cut([[-hw,-1.4],[-hw,4.4],[-hw+2.6,top],[hw-2.6,top],[hw,4.4],[hw,-1.4]],-.9,.9,face,{k:.5},[[...hole.slice(0,-1),[W,-.3]].map(([x,y])=>[x,Math.max(y,-1.2)])]);
    for(let i=0;i<13;i++){const t=Math.PI*(i+.5)/13,c=Math.cos(t),s=Math.sin(t);b.box(c*(W+.36),H+s*(W+.36),.07,.66,.72,.34,warm(c*(W+.36),H+s*(W+.36)),{rz:t-Math.PI/2+Math.PI/2,k:1.28,e:pool(c*(W+.36),H+s*(W+.36))})}
    for(const q of[-1,1])for(let y=0;y<4;y++)b.box(q*(W+.36),-.2+y*.62,.07,.74,.58,.34,warm(q*(W+.36),-.2+y*.62),{k:1.22,e:pool(q*(W+.36),-.2+y*.62)});
    b.box(0,top+.12,.05,2*hw-4.6,.34,1.1,face,{k:1.25});
    // the wall is laid in courses, a finger's breadth before the wall itself, and two small lanterns stand either side of the arch: they light the stones round them
    {const keep=k.seed(),ch=.606,put=(x0,x1,y0,y1,r,c)=>{const g=.022,A=[x0+g,y0+g],B=[x1-g,y0+g],C_=[x1-g,y1-g],D=[x0+g,y1-g],x=(x0+x1)/2,y=(y0+y1)/2,j=jit(r+40,c+60);
        b.quad(...[A,B,C_,D].map(q=>v3(q[0],q[1],.022)),warm(x,y),{k:.74+.40*j,e:pool(x,y)})};
      for(let r=0,y=-1.35;y<top-.05;r++,y+=ch){const y1=Math.min(top-.02,y+ch),half=y1>4.4?hw-(y1-4.4)*1.13:hw,in_=y1<=H?W+.70:Math.sqrt(Math.max(0,(W+.06)**2-Math.max(0,y-H)**2));   // under the arch stones, which stand before them
        for(const q of[-1,1]){let x=in_,c=0;while(x<half-.08){let w=.86+.62*jit(r+7,c+(q>0?3:90));if(half-x-w<.5)w=half-x;const a=q*x,e=q*(x+w);put(Math.min(a,e),Math.max(a,e),y,y1,r,c+(q>0?0:30));x+=w;c++}}}
      for(const q of[-1,1]){const x=q*LX;b.box(x,LY+.40,.20,.05,.05,.36,C.iron,{mat:'metal'});b.box(x,LY+.30,.36,.30,.05,.30,C.iron,{mat:'metal'});b.box(x,LY,.36,.20,.44,.20,C.lit,{e:-.95});b.box(x,LY-.25,.36,.27,.05,.27,C.iron,{mat:'metal'});k.glow(b.pt(x,LY,.45),1.15,WARM,.55)}
      k.reseed(keep)}
    k.put(b);yield;
    if(o.hill!==false){const Hh=o.high??11,g=(x,z)=>{const n=Math.sin(x*.61+z*.23)*.5+Math.sin(z*.47-x*.31+1.7)*.5+Math.sin(x*1.7+z*1.3)*.22;return Math.max(-2,(Hh+n*1.5)*smooth(1.12-Math.abs(x)/22)*smooth((z+3.4)/6.5)*smooth((50-z)/22)+n*.5-1.2)};
      b=new k.Bench;b.at(p,0,k.rail(p),f);b.sheet((i,j)=>{const x=(i-.5)*50,z=j*52;return[x,z<.4?Math.min(g(x,z),top-.2):g(x,z),-.6-z]},30,22,rock,{flat:true,mat:'rock',ao:(x,y,z)=>z<-38&&Math.abs(x)<4?0:1});k.put(b,null,{shadow:false})}   // the hill is a backdrop: it throws no shadow over the place, and where its far slope crosses the tunnel it is dark, whatever its colour
  }

  /* A tunnel of trees: an avenue whose boughs meet over the track. Trunks in pairs lean together overhead; masses of leaves (the kit's own) stand round them
     as a vault, thick and fine at the mouth, plainer inside where the air hides them. It is gold on the way in and green on the way out, unless the place says
     otherwise: passage:{out:{leaf:[colour, …], bark}}. About 11,500 triangles in three draw calls */
  function* trees(k,S,dir,o){
    const {smooth,clamp}=k,span=30,back=20,keep=k.seed(),bark=o.bark||L('#5a4a3b'),leaf=o.leaf?(typeof o.leaf[0]==='number'?[o.leaf]:o.leaf):dir>0
      ?[L('#d09a2c',.95),L('#b9691f',.85),L('#a39436',.85),L('#dcb244',.95),L('#8f8a34',.8)]:[L('#5d8a34',.8),L('#3f6c2c',.8),L('#7c9a3c',.8),L('#4c7a34',.8)];
    const jit=(j,i)=>{const x=Math.sin(j*17.3+i*41.7)*43758.5;return x-Math.floor(x)};
    const at=D=>dir>0?S-D:S+D, deep=D=>smooth((span+2-D)/20), hue=(n,D,a)=>{const t=Math.round((span-D)/5.1)*2+(a>1.57?1:0),c=leaf[Math.floor(jit(t,33)*leaf.length)],q=(.86+.26*jit(n,4))*(1-.6*deep(D));return c.map((v,i)=>(v*.72+leaf[0][i]*.28)*q)};   // D: metres from the change of places towards the mouth
    const b=new k.Bench;b.mat='bark';
    for(let n=0,D=span-1.2;D>-back;n++,D-=5.1)for(const q of[-1,1]){
      const J=n*2+(q>0?1:0),x=3.75+.5*jit(J,1),s=at(D-(q>0?.9:0)),dk={k:1.05,ao:.34+.66*(1-deep(D)),exact:true},a=x-.15,z=(jit(J,2)-.5)*.7;b.on(s,q*x,-.25);
      const P=[[0,0,0],[-q*.10,1.0,z*.2],[-q*(.22+.2*jit(J,5)),2.3,z*.5],[-q*.95,3.8,z],[-q*(a*.60),5.0,z*1.3],[-q*(a*1.02),5.75,z*1.6]];
      b.pipe(P,t=>.27*(1-t*.86)+(t<.1?.07:0),D>4?8:6,bark,dk);
      b.pipe([P[2],[-q*.05,3.7,z*.5+.9],[q*.35,5.0,z*.5+1.7]],t=>.115*(1-t*.75),5,bark,dk);b.pipe([P[3],[-q*1.35,4.9,z-1.0],[-q*1.9,6.1,z-2.0]],t=>.10*(1-t*.75),5,bark,dk)}
    k.put(b);yield;
    /* the vault, row after row: a is the bearing from the middle of the track, 0 at the right, half a turn at the left */
    const near=[],far=[];let n=0;
    for(let i=0;i<4;i++){const D=span-1.65-i*5.1,s=at(D);near.push({s,u:(jit(i,21)-.5)*.5,y:k.rail(s)+5.35+.3*jit(i,22),abs:true,turn:jit(i,23)*6.28,k:.66+.14*jit(i,24),seed:jit(i,25),lean:0,col:hue(i+200,D,jit(i,26)*3)})}   // where the boughs of a pair meet, leaves
    for(let r=0,D=span;D>-back+1;r++){const fine=r<4,m=fine?6:5,R=(fine?5.15:4.95)+(r===0?.25:0);
      for(let i=0;i<m;i++){n++;const a=.20+(2.74*(i+.5*(r%2?.7:.3)+.2)/(m-.3))+(jit(n,5)-.5)*.12,d=D+(jit(n,6)-.5)*1.3,s=at(d),rr=R+(jit(n,7)-.35)*.7;
        (fine?near:far).push({s,u:Math.cos(a)*rr*.98,y:k.rail(s)+1.75+Math.sin(a)*(rr+.05),abs:true,turn:jit(n,8)*6.28,k:.92+.26*jit(n,9),seed:jit(n,10),lean:0,col:hue(n,d,a)})}
      if(r<2)for(let i=0;i<2;i++){n++;const s=at(D-jit(n,6)*1.5),a=.75+1.6*i+(jit(n,5)-.5)*.5;near.push({s,u:Math.cos(a)*6.3,y:k.rail(s)+2.0+Math.sin(a)*6.4,abs:true,turn:jit(n,8)*6.28,k:.8+.3*jit(n,9),seed:jit(n,10),lean:0,col:hue(n,D,a)})}   // and some that stand out of it, so that its back is not a pipe
      D-=fine?2.5:3.4}
    const A=new k.Bench;A.own();A.vary=0;A.leaves(0,0,0,1.85,[1.15,1.13,1.06],{col2:[.50,.48,.44],n:52,lumps:2,leaf:.26,h:1.5,sides:7,rings:4});
    const B=new k.Bench;B.own();B.vary=0;B.leaves(0,0,0,1.8,[1.15,1.13,1.06],{col2:[.50,.48,.44],n:9,lumps:1,leaf:.31,h:1.5,sides:7,rings:4});
    /* the kit's foliage, with the body of each mass cut into leaves: the gaps between them let the day through */
    const lace=k.material({thin:.75,flip:false,wind:'float fl=sin(uT*(2.1+v*3.)+v*40.+w.x*.7);w.xyz+=gust(w.xyz,seed)*sway*.14+vec3(0.,fl*.012*sway,0.);',
      look:k.LEAF+'if(v<.002){vec2 lq=vec2(w.x*.9+w.z*.55+w.y*.35,w.y+w.z*.62-w.x*.38)*vec2(.27,.43)+seed*3.;lq+=(texture2D(uN,lq*.8+.2).rg-.5)*.07;float cell=texture2D(uN,lq).a,big=texture2D(uN,lq*.61+.4).b;alpha=step(.13+.42*smoothstep(.56,.34,big),cell);if(alpha<.5)discard;col*=.74+.62*smoothstep(.1,.5,cell);}'});
    k.scatter(A,near,lace);yield;k.scatter(B,far,lace,{crease:false});k.reseed(keep);   // a passage leaves the place's own chance as it found it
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
      *decor(k,S,dir){banks(k,S,dir,0,8);const r=k.drift({n:1500,box:[22,14,26],vel:blow(k,S,[-1.6,-17,.8]),size:.0065,long:46,shape:'streak',col:[.62,.68,.78],alpha:.42,turb:0,amount:0});r.amount(0);
        const keep=k.seed(),n=k.drift({n:620,box:[13,9,13],vel:blow(k,S,[-1.8,-19,1]),size:.0055,long:62,shape:'streak',col:[.30,.33,.40],col2:[.40,.32,.27],alpha:.6,glow:1,turb:0,amount:0});n.amount(0);k.reseed(keep);   // the drops round the wagon catch the lantern: they are what is seen in the thick of it
        return d=>{r.amount(smooth((26-d)/16));n.amount(smooth((22-d)/15))}   /* the air is clear by the first rest of a place */}}),
    dust:o=>make({kind:'dust',air:o.tint||L('#b08a62',.36),amb:L('#b59674',.44),bounce:L('#8a6a4a',.4),ground:L('#9a7c5c'),night:.7,exp:1.12,span:38,streak:1,
      *decor(k,S,dir){banks(k,S,dir,0,10);const r=k.drift({n:900,box:[26,9,30],vel:blow(k,S,[7.5,.25,1.8]),size:.011,long:1,shape:'dot',col:[.85,.66,.44],alpha:.55,turb:.5,amount:0});r.amount(0);
        const keep=k.seed(),n=k.drift({n:520,box:[15,7,14],vel:blow(k,S,[9.5,.35,2.2]),size:.0085,long:20,shape:'streak',col:[.62,.42,.21],col2:[.38,.24,.12],alpha:.5,glow:1,turb:.25,amount:0});n.amount(0);k.reseed(keep);   // sand driven across the track, near enough to be seen in the thick of it
        return d=>{r.amount(smooth((26-d)/16));n.amount(smooth((22-d)/15))}   /* the air is clear by the first rest of a place */}}),
    tunnel:o=>make({kind:'tunnel',housed:true,lift:.48,fall:10,air:L('#0c0b0c',.30),amb:L('#3a3a42',.34),bounce:L('#241f1c',.3),ground:L('#2b2622'),night:1,exp:1.45,span:20,hold:3,dens:.30,near:6.5,warm:[.30,.12,.03],decor:tunnel}),
    trees:o=>make({kind:'trees',housed:true,fall:8.5,air:o.tint||L('#20280f',.24),amb:L('#5a6238',.36),bounce:L('#3a3a1c',.3),ground:L('#3c3620'),night:.95,exp:1.35,span:27,dens:.30,near:6,warm:[.55,.26,.07],decor:trees}),
    shed:o=>make({kind:'shed',housed:true,lift:.48,fall:9.5,air:L('#1c1613',.30),amb:L('#4a4642',.36),bounce:L('#2c241e',.3),ground:L('#3a322b'),night:1,exp:1.4,span:21,dens:.30,near:6.5,warm:[.4,.18,.05],decor:shed})
  };
})();
const PASSES=PASSAGES.map(p=>PASS[p.kind](p));
/* a leap from the menu is covered by a plain bank of the colour of the hour */
const LEAP=c=>PASS.fog({tint:c});
