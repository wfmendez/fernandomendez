/* Madrid, España. The last hour of sun.
   The rails run in the paving of a street like an old tram line and bend slowly to the left. On the inside of the bend three corner houses
   turn their narrow fronts to the coming wagon, one for each client, twenty metres apart: a wellbeing studio (an arch, a glowing niche with a
   singing bowl, cushions, plants, a candle), a law office (white stone and navy, shelves of books, a brass lamp with a green shade, scales) and a
   beauty salon (a mirror ringed with bulbs, a salon chair, bottles). On the outside of the bend a square lies open: a flower bed in red and
   yellow, the flag of Spain on its mast, plane trees whose long shadows cross the rails. Beyond the station shed the white corner building
   with its slate dome and winged statue, and the granite arch with five openings on its rise. Swifts in a high sky.

   THE THREE CLIENTS' COLOURS. Each shopfront's awning, door and sign board (and the few things named beside them) take these and nothing else. */
const seen=(hex,r,g,b)=>L(hex).map((v,i)=>v*[r,g,b][i]);        // the kit's own hex, and the share of red, green and blue the paint gives back in this low sun so that the eye reads that hex
const AMARHTE={wall:L('#fbf7f1',.52),shade:L('#eee1d3',.6),awning:L('#eee1d3',.66),door:seen('#b85f3e',.37,.56,1.25),board:seen('#7e4e34',.13,.18,.4),trim:L('#7e4e34',.72),iron:L('#28221f'),glow:[1.0,.66,.36],lamp:L('#c98662')};
const PEREZ_ROJAS={wall:L('#f4f5f5',.5),awning:seen('#082b7a',0.12,0.19,0.82),door:seen('#082b7a',0.12,0.12,0.43),doorLit:seen('#0b39a2',0.12,0.64,0.71),board:seen('#082b7a',0.12,0.68,0.81),brass:L('#ca9c44'),accent:L('#ffcc00'),glow:[.84,.89,1.0]};
const TINA_CABRERA={wall:L('#faf7f1',.52),awning:seen('#5f6a3a',.96,1.32,2.0),under:seen('#3f4728',1,1,1),door:seen('#5f6a3a',.36,.56,.95),board:seen('#1c1b18',0.12,0.12,1.52),line:L('#d2b67c'),metal:L('#8e7236'),frame:seen('#54341b',1,1,1),glow:[1.0,.88,.70]};

const RESTS=[98,122,146], NEXT=24, PAVE=.085, STREET=.085, GH=4.7, FH=3.25;
const GRAN=L('#a9a196',.8), IRON=L('#17191b'), SLATE=L('#36414c',.85), TILE=L('#a5583c',.74), GOLD=[1.1,.72,.2], BRASS=L('#b88a3c'), LEAF=L('#3f6a3a',.8), BOXW=L('#3d5a2e',.8);
const inStreet=s=>smooth((s-50)/10)*(1-smooth((s-180)/9));
/* The avenue leaves the street where the wagon first rests and runs straight and level to the arch: [metres along it, metres to its right] of a point. */
const TRK=s=>34.72*Math.sin(s*.012+.0708), TRD=s=>.41664*Math.cos(s*.012+.0708), T0=TRK(75);
const ARCH=[188,60.4], MAST=[105,12.7], where=(s,u)=>{const d=TRD(s),l=Math.hypot(1,d);return[TRK(s)-T0+u/l,-s+u*d/l]};
const AV=(()=>{const a=where(...ARCH),o=[0,-75],l=Math.hypot(a[0]-o[0],a[1]-o[1]);return{o,d:[(a[0]-o[0])/l,(a[1]-o[1])/l],len:l}})();
const along=(s,u)=>{const p=where(s,u),x=p[0]-AV.o[0],z=p[1]-AV.o[1];return[x*AV.d[0]+z*AV.d[1],-x*AV.d[1]+z*AV.d[0]]};
const onRoad=(s,u)=>{const[f,r]=along(s,u);return smooth((f-26)/4)*(1-smooth((f-AV.len-16)/6))*(1-smooth((Math.abs(r)-6.6)/.9))};
const onBed=(s,u)=>{const[f,r]=along(s,u),a=Math.abs(r);return smooth((f-104)/2)*(1-smooth((f-AV.len+9)/2))*smooth((a-8.4)/1.2)*(1-smooth((a-26)/2))};

place('madrid',{
  track:{stop:100,arrive:75,rests:RESTS,in:39,out:212,bends:[[34.72,.012,.0708]],poles:false},
  grade:[
    {s:45, zen:L('#2c6cc0',.70),mid:L('#86b0da',.58),hor:L('#f0dcc0',.60),glow:[.55,.38,.2],az:2.0,elev:.235,sun:[2.35,1.58,.88],amb:L('#8ba8d0',.60),bounce:L('#c9a57c',.44),
      stars:0,haze:.0008,mist:.0018,night:0,exp:.84,brine:L('#55616b'),floor:L('#a8aeb0'),cloud:L('#fff1da',.62),clouds:.42,sat:1.08,vig:.46},
    {s:100,elev:.22,sun:[2.4,1.50,.76],hor:L('#f4d6ae',.60),night:.06,exp:.86},
    {s:175,elev:.19,sun:[2.35,1.32,.60],hor:L('#f6cc98',.60),mid:L('#8eaed0',.56),night:.14,exp:.9}
  ],
  sky:{disc:.9,horizon:{glow:[1.5,1.0,.6],layers:[
    {h:a=>.014+.03*ridge(a*3.1+2,5,3)*(.35+.65*smooth((a+1.4)/1.6)),col:L('#6f86a8',.7),haze:.72,relief:.35},
    {h:a=>.008+.008*wave(a*31,3)+(wave(a*57,6)>.82?.011:0),col:L('#c2a084',.7),haze:.55,relief:.5}]}},
  land:{bed:{w:-1,blend:.5},cell:3.3,fine:0,
    height:(s,u)=>mix(-.06,STREET,Math.max(inStreet(s),smooth((u-6)/6))),
    col:(s,u)=>{const st=inStreet(s),a=Math.abs(u),n=wave(s*.31+u*.17,3);
      const setts=mix(L('#8b867e',.8),L('#79746c',.8),wave(s*.9+u*.4,3)), road=mix(mix(setts,L('#a39e94',.8),.55),setts,smooth((a-1.15)/.25));
      const slab=mix(L('#bab3a5',.8),L('#aaa395',.8),n), sand=mix(L('#c7b28c',.8),L('#b9a47e',.8),n);
      let c=mix(road,slab,smooth((a-3.3)/.25)); const[f,r]=along(s,u),sq=smooth((u-6.2)/.8);
      c=mix(c,mix(slab,L('#c9c1b1',.8),.45),sq);c=mix(c,sand,sq*smooth((Math.abs(r)-34)/10));
      c=mix(c,mix(L('#9a948b',.8),L('#8a857d',.8),n),onRoad(s,u)*sq);c=mix(c,mix(L('#5f7d38',.72),L('#76893f',.74),n),onBed(s,u));
      return mix(L('#857a6c',.8),c,Math.max(st,smooth((a-6)/3)))},
    rough:(s,u)=>u>6.6?.7:.25,grain:1.3,relief:.6,wide:170,far:420,
    pave:{size:.62,where:(s,u)=>u<6.6?inStreet(s):(1-onBed(s,u))*(1-smooth((Math.abs(along(s,u)[1])-30)/6))}},
  shadow:{k:.86},
  wind:[1,-.35,.6],
  look:{aim:[125.3,-9.1],side:[-.46,0],reach:[.75,.75],horizon:[-.29,.5],dim:[.4,.4],
    views:{place:{aim:[237.4,39.5],aimNarrow:ARCH,side:[-.5,-.02],horizon:[-.28,-.15],dim:[.46,.5]},
      projects:[{aim:[125.3,-9.1],horizon:[-.29,.46]},{aim:[125.3+NEXT,-9.1],horizon:[-.29,.575]},{aim:[125.3+2*NEXT,-9.1],horizon:[-.29,.51]}],
      leave:{aim:[230,-4],aimNarrow:[230,-4],side:[0,0],horizon:[-.2,.1]}}},
  sound:{wind:[340,.07],bed:[{type:'band',f:460,q:.5,g:.03,breath:[.2,.015]},{type:'band',f:2600,q:1.2,g:.006,breath:[.33,.005]}],
    calls:[{notes:[[3100,0,.05,.014,3500],[3300,.09,.05,.012,2900],[3200,.2,.06,.012,3600]],every:[5,13],type:'sine',vary:.14}]},
  *build(k){
    const {Bench,v3,rr,rnd,TAU,T}=k, at=(s,u,y=0)=>k.at(s,u,y), g3=c=>`vec3(${c.map(x=>x.toFixed(4)).join(',')})`;
    k.sign('Madrid',{s:124.5,u:4.2,size:1.25,face:'#1d3f6b'});yield;

    /* ---- materials ---- */
    // walls, stone, wood, glass in frames: calm painted surfaces, with a few drawn patterns chosen by the code in v
    const M1=k.material({uv:true,uniforms:{uShop:[.5,.5,.5,0]},
      move:`if(sway>.1){if(sway>.9){glow*=mix(.3,1.,smoothstep(v,v+.05,uShop.w));v=0.;}else glow*=sway<.4?uShop.x:(sway<.6?uShop.y:uShop.z);}`,
      look:`float code=floor(v*16.+.5);
      float g=texture2D(uN,vec2(w.x+w.z,w.y*3.)*.23).b,g2=texture2D(uN,vec2(w.x-w.z,w.y)*1.1).b;
      if(code>.5&&uv.x>-.5){
        vec2 fq=fwidth(uv)+1e-4;
        if(code<1.5){                                             // a window: frame, two leaves with glazing bars, a roller blind part way down
          float id=floor(uv.x);vec2 q=vec2(fract(uv.x),uv.y),a=abs(q-.5);
          float fr=max(max(smoothstep(.435-fq.x,.435+fq.x,a.x),smoothstep(.462-fq.y,.462+fq.y,a.y)),1.-smoothstep(.03-fq.x,.03+fq.x,a.x));
          float my=abs(fract(q.y*3.+.5)-.5)/3.;fr=max(fr,(1.-smoothstep(.008-fq.y,.008+fq.y,my))*(1.-smoothstep(.02,.06,fq.y)));
          float h1=fract(id*.618+.13),h2=fract(id*.377+.71),drop=h1<.4?0.:(.22+.55*h2);
          float bl=step(1.-drop,q.y)*(1.-step(.435,a.x)),cur=step(.5,h2)*smoothstep(.15,.19,a.x)*(1.-bl);
          vec3 inside=mix(vec3(.03,.045,.06),vec3(.50,.47,.40),cur*.8),blind=vec3(.56,.60,.52)*(.8+.2*step(.5,fract(q.y*44.)));
          col=mix(mix(inside,blind,bl),col,fr);metal=(1.-fr)*(1.-bl)*(1.-cur*.75)*.85;surf=0.;
        }else if(code<2.5){                                       // a louvred shutter
          vec2 a=abs(uv-.5);float fr=max(step(.40,a.x),step(.47,a.y));col*=mix(mix(.58,1.1,smoothstep(.1,.7,fract(uv.y*24.))),1.,fr);
        }else if(code<3.5){                                       // clay tiles, uv in metres
          col*=(.68+.46*cos((fract(uv.x/.24)-.5)*6.283))*(.84+.2*fract(uv.y/.42))*(.86+.3*g2);surf=.4;
        }else if(code<6.5){                                       // slate, uv in metres
          col*=.84+.26*fract(uv.y/.36);metal=.22;surf=.3;
        }else if(code<7.5){                                       // rows of books, uv in metres
          float row=floor(uv.y/.38),y=fract(uv.y/.38),x=uv.x/.064+row*3.7,id=floor(x),fx=fract(x);
          float h=fract(sin(id*12.9898+row*78.233)*43758.5453),h2=fract(h*17.3),top=.66+.26*h;
          vec3 sp=mix(${g3(PEREZ_ROJAS.door)},${g3(PEREZ_ROJAS.doorLit)},step(.55,h2));sp=mix(sp*vec3(.8,.8,.62),vec3(.60,.57,.50),step(.74,h2));
          float band=max(step(abs(y-top*.80),.016),step(abs(y-.26),.012));sp=mix(sp,${g3(PEREZ_ROJAS.brass)},band*step(.2,h2));
          float book=step(.10,y)*step(y,top)*step(.09,fx);
          col=y<.10?col*1.9:mix(col*.3,sp*.9+.008,book);surf=0.;
        }else if(code<9.5){                                       // a far house front: windows drawn on, uv in metres from the pavement
          float fy=(uv.y-${GH.toFixed(2)})/${FH.toFixed(2)},up=step(0.,fy);vec2 q=vec2(fract(uv.x/3.1),fract(fy)),d=abs(q-vec2(.5,.45))*vec2(3.1,${FH.toFixed(2)});
          float win=(1.-smoothstep(.56-fq.x,.56+fq.x,d.x))*(1.-smoothstep(1.12-fq.y,1.12+fq.y,d.y))*up;
          float sur=(1.-smoothstep(.74-fq.x,.74+fq.x,d.x))*(1.-smoothstep(1.30-fq.y,1.30+fq.y,d.y))*up;
          float gw=(1.-smoothstep(.9-fq.x,.9+fq.x,abs(q.x-.5)*3.1))*step(uv.y,3.5)*step(.5,uv.y)*(1.-up);
          float bal=(1.-smoothstep(.95-fq.x,.95+fq.x,d.x))*step(abs(d.y-.0)-1.2,.0)*0.;
          col=mix(col,col*1.14,sur*(1.-win));float dk=max(win,gw);
          float h=fract(sin(dot(floor(vec2(uv.x/3.1,fy)),vec2(12.99,78.23)))*43758.5),bld=step(.68,h)*step(.45+.3*h,q.y)*win;
          col=mix(col,mix(vec3(.035,.05,.065),vec3(.42,.45,.40),bld),dk);metal=dk*(1.-bld)*.22;
          float rail=step(abs((q.y-.13)*${FH.toFixed(2)}),.07)*(1.-smoothstep(.95,1.0,d.x))*up;col=mix(col,vec3(.05),rail*.75);
          surf*=1.-dk;
        }else if(code<11.5){                                      // wood panelling, uv in metres
          col*=(1.-.3*smoothstep(.46,.5,abs(fract(uv.x/.6)-.5)))*(.9+.2*g);surf=.5;
        }
      }else if(code>7.5&&code<8.5){                               // the mottled bark of a plane tree
        float m1=texture2D(uN,vec2(w.x*.9+w.z*.7,w.y*.33)).b,m2=texture2D(uN,vec2(w.z*1.1-w.x*.8,w.y*.47)+.37).b;
        col=mix(col,vec3(.42,.43,.30),smoothstep(.50,.54,m1));col=mix(col,vec3(.20,.18,.14),smoothstep(.63,.67,m2));surf=.5;
      }else if(code>11.5&&code<13.5){                             // dressed stone in courses (12), or slates on a dome (13)
        vec2 tg=normalize(vec2(-n.z,n.x)+1e-5);float cs=code<12.5?.78:.42,wd=code<12.5?1.7:.5,ry=w.y/cs,rw=floor(ry),fw=fwidth(ry),up=step(abs(n.y),.6);
        float a=dot(w.xz,tg)/wd+.5*mod(rw,2.),fa=fwidth(a),h=fract(sin(rw*12.9898+floor(a)*78.233)*43758.5453);
        float j=max((1.-smoothstep(.018,.018+fw*1.5,abs(fract(ry+.5)-.5)))*(1.-smoothstep(.15,.5,fw)),(1.-smoothstep(.010,.010+fa*1.5,abs(fract(a+.5)-.5)))*(1.-smoothstep(.15,.5,fa)));
        if(code<12.5)col*=mix(1.,(1.-.24*j)*(.93+.14*h*(1.-smoothstep(.2,.6,fw))),up);else{col*=(.74+.4*fract(ry))*(.86+.28*h*(1.-smoothstep(.2,.6,fw)));metal=.25;}
        surf=.35;
      }`});
    // balcony railings (bars drawn on a sheet) and the panes of the shop windows
    const M2=k.material({transparent:true,look:`if(v>.49){float hh=(v-.5)*2.;vec2 tg=normalize(vec2(-n.z,n.x)+1e-5);float a=dot(w.xz,tg)*7.2,fa=fwidth(a);
      float bar=1.-smoothstep(.10-fa,.10+fa,abs(fract(a)-.5));bar=mix(bar,.22,smoothstep(.25,.6,fa));
      float rl=step(.945,hh)+step(hh,.045)+step(abs(hh-.86),.014)+step(abs(hh-.14),.012);alpha=clamp(bar+rl,0.,1.);if(alpha<.03)discard;}
      else{float f=pow(1.-abs(dot(n,rd)),2.5);alpha=.04+.42*f;metal=.9;}`});
    // the flag of Spain: red, yellow, red in bands of 1:2:1, the plain form
    const flagTex=k.canvas(384,256,(x,W,H)=>{x.fillStyle='#AD1519';x.fillRect(0,0,W,H);x.fillStyle='#FABD00';x.fillRect(0,H/4,W,H/2)});
    const M4=k.material({tex:flagTex,thin:.2,look:'float gu=step(.12,col.g);col*=mix(vec3(.62,.5,.9),vec3(.86,.60,1.),gu);if(v>.5)col*=mix(vec3(.52,.3,1.),vec3(.92,.84,1.),gu);',uniforms:{uFly:[.944,0,-.33]},
      move:`vec3 fl=v>.5?vec3(0.,-1.,0.):uFly;float am=v>.5?.04:.30,sp=v>.5?2.4:5.0,kk=v>.5?5.:8.5,ph=uT*sp-sway*kk+dot(p.xz,vec2(.31,.17));
      p+=n*(sin(ph)+.45*sin(ph*1.83+1.3))*am*sway;if(v<.5)p.y+=.2*sway*sin(uT*1.1+sway*2.);
      n=normalize(n+fl*(cos(ph)+.8*cos(ph*1.83+1.3))*am*kk*.35*sway);`});

    /* ---- the joiner's helpers ---- */
    const Lf=new Bench, Bd=new Bench, S=new Bench, Dm=new Bench, R=new Bench, Fg=new Bench; Bd.vary=0;Lf.vary=0;S.vary=.03;Dm.vary=0;R.vary=0;Fg.vary=0;
    const M4x=()=>new T.Matrix4(), noUV=b=>b.quad(v3(0,-3,0),v3(.01,-3,0),v3(.01,-2.99,0),v3(0,-2.99,0),IRON,{uv:[-1,-1,-1,-1]});noUV(Dm);
    const frame=(b,A,Bq,y=0)=>{const dx=Bq.x-A.x,dz=Bq.z-A.z,l=Math.hypot(dx,dz);b.m.set(dx/l,0,-dz/l,A.x, 0,1,0,y, dz/l,0,dx/l,A.z, 0,0,0,1);return l};   // x along a wall, z out of it
    const face=(b,Cw,Tw,y=0)=>{const zx=Tw.x-Cw.x,zz=Tw.z-Cw.z,l=Math.hypot(zx,zz);b.m.set(zz/l,0,zx/l,Cw.x, 0,1,0,y, -zx/l,0,zz/l,Cw.z, 0,0,0,1)};         // z looks at a point
    const within=(b,x,y,z,ry,fn)=>{const keep=b.m.clone();b.m.multiply(M4x().makeTranslation(x,y,z)).multiply(M4x().makeRotationY(ry));fn();b.m.copy(keep)};
    const rect=(x0,y0,x1,y1)=>[[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
    const archP=(cx,w,hs,y0=0,n=12)=>{const P=[[cx-w/2,y0],[cx+w/2,y0],[cx+w/2,hs]];for(let i=1;i<n;i++){const t=Math.PI*i/n;P.push([cx+Math.cos(t)*w/2,hs+Math.sin(t)*w/2])}P.push([cx-w/2,hs]);return P};
    const ball=(cy,r,n=8,flat=1)=>Array.from({length:n+1},(_,i)=>[cy-Math.cos(Math.PI*i/n)*r*flat,Math.sin(Math.PI*i/n)*r]);
    // a profile [height, radius] turned round the y axis, bottom to top, faces outward, round about and crisp along
    const turn=(b,P,seg,col,o={})=>{const ox=o.x||0,oz=o.z||0;
      for(let i=0;i<P.length-1;i++){const [y0,r0]=P[i],[y1,r1]=P[i+1],dy=y1-y0,dr=r1-r0,l=Math.hypot(dy,dr)||1,ny=-dr/l,nr=dy/l;
        for(let j=0;j<seg;j++){const t0=j/seg*TAU,t1=(j+1)/seg*TAU,c0=Math.cos(t0),s0=Math.sin(t0),c1=Math.cos(t1),s1=Math.sin(t1);
          const a=v3(ox+c0*r0,y0,oz+s0*r0),bq=v3(ox+c1*r0,y0,oz+s1*r0),c=v3(ox+c1*r1,y1,oz+s1*r1),d=v3(ox+c0*r1,y1,oz+s0*r1),n0=v3(c0*nr,ny,s0*nr),n1=v3(c1*nr,ny,s1*nr);
          if(r0>1e-4)b.tri(a,c,bq,col,o,n0,n1,n1);if(r1>1e-4)b.tri(a,d,c,col,o,n0,n0,n1)}}};
    const rail=(x0,x1,y,z)=>{const sh=(a,b)=>R.sheet((i,j)=>[mix(a[0],b[0],i),y+j,mix(a[1],b[1],i)],1,1,IRON,{v:(i,j)=>.5+.5*j});sh([x0,z],[x1,z]);sh([x0,.02],[x0,z]);sh([x1,z],[x1,.02])};
    const awning=(x,y,w,out,drop,col,val,stripe)=>{const a=x-w/2,b=x+w/2,y1=y-drop;
      Bd.quad(v3(a,y1,out),v3(b,y1,out),v3(b,y,.03),v3(a,y,.03),col);Bd.quad(v3(a,y1-.2,out),v3(b,y1-.2,out),v3(b,y1,out),v3(a,y1,out),val);
      Bd.tri(v3(a,y1,out),v3(a,y,.03),v3(a,y1,.03),col,{k:.85});Bd.tri(v3(b,y1,out),v3(b,y1,.03),v3(b,y,.03),col,{k:.85});
      if(stripe)Bd.quad(v3(a,y1-.14,out+.005),v3(b,y1-.14,out+.005),v3(b,y1-.09,out+.005),v3(a,y1-.09,out+.005),stripe,{e:.2});
      for(const q of[a+.03,b-.03])Bd.beam([q,y1,.03],[q,y1,out],.025,.025,IRON)};
    const flagOn=(x,top,z)=>Fg.sheet((i,j)=>[x-.72+1.44*i,top-.96*j,z+.11+.03*Math.sin(i*7+j*2)*j],6,4,[1,1,1],{uv:[0,1,1,0],sway:(i,j)=>j,v:1});
    const lit=[];                                                    // the glows that belong to a shop: [glow, its colour, which shop]
    const shine=(i,p,size,col,kk,o={})=>{const g=k.glow(p,size,col,kk,{...o,live:true});lit.push([g,g.c.slice(),i]);return g};

    /* ---- house fronts ---- */
    function facade(A,Bq,st,o={}){
      const F=o.F??st.F,H=GH+F*FH,len=frame(Bd,A,Bq,o.y??PAVE),wall=st.wall,trim=st.trim;R.m.copy(Bd.m);Fg.m.copy(Bd.m);S.m.copy(Bd.m);
      const crown=()=>{Bd.box(len/2,GH-.02,.09,len+.18,.3,.22,trim);Bd.box(len/2,H+.18,.3,len+.6,.36,.66,trim);Bd.box(len/2,H-.16,.13,len+.26,.32,.28,trim,{k:.93})};
      if(o.mode==='plain'||len<2.4){const n=Math.max(1,Math.round(len/3.1)),cv=len<2.4?0:9/16,lo=o.deep||.4;
        Bd.quad(v3(0,-lo,0),v3(len,-lo,0),v3(len,GH,0),v3(0,GH,0),st.base,{uv:[0,-lo,n*3.1,GH],v:cv});Bd.quad(v3(0,GH,0),v3(len,GH,0),v3(len,H,0),v3(0,H,0),wall,{uv:[0,GH,n*3.1,H],v:cv});
        if(o.bands)for(let f=1;f<F;f++)Bd.box(len/2,GH+f*FH-.02,.06,len+.1,.22,.14,trim);
        if(o.sills)for(let f=0;f<F;f++)for(let j=0;j<n;j++)Bd.box((j+.5)*len/n,GH+(f+.45)*FH-1.2,.1,1.5*len/(n*3.1),.11,.2,trim);   // sills under the drawn windows
    if(o.piers)for(let j=0;j<=n;j++)Bd.box(clamp(j*len/n,.45,len-.45),(GH+H)/2,.05,.5,H-GH,.22,trim);
        crown();return H}
      const n=o.bays||Math.max(1,Math.round((len-1)/3.1)),bw=(len-1)/n,X=j=>.5+bw*(j+.5),ww=1.12,TH=.34;
      // the ground floor: a shop furnishes its own, the others have arched openings and one door
      let gh;
      if(o.ground)gh=o.ground(len);
      else{gh=[];const door=o.door??(n>>1);
        for(let j=0;j<n;j++){const x=X(j),d=j===door,yb=d?.03:.78,P=archP(x,1.7,2.55,yb);gh.push(P);
          Bd.cut(P,-.27,0,d?(st.door||L('#75522f')):[.035,.05,.065],d?{}:{metal:.78});
          if(d){Bd.box(x,1.3,-.25,.05,2.5,.05,L('#1c1410'));Bd.box(x,.06,.1,2.1,.12,.5,GRAN)}else{Bd.box(x,.7,.04,2.0,.12,.2,trim);Bd.box(x,2.0,-.25,.05,2.5,.05,L('#22201c'));Bd.box(x,2.55,-.25,1.7,.05,.05,L('#22201c'))}}}
      Bd.cut(rect(0,-.4,len,GH),-TH,TH,st.base,o.ground?{}:{v:12/16},gh);
      const holes=[];
      for(let f=0;f<F;f++){const top=f===F-1,fy=GH+f*FH,wy=fy+(top?.95:.2),wh=top?1.6:2.35,long=st.long&&f===0,by=wy-.1,z=long?.86:.8;
        if(long){Bd.box(len/2,by-.02,.45,len-.5,.1,.9,trim,{k:.92});Bd.box(len/2,by-.14,.3,len-.9,.14,.6,trim,{k:.85});rail(.28,len-.28,by+.03,z)}
        for(let j=0;j<n;j++){const x=X(j),id=rnd()*16|0,hw=ww/2+.42;holes.push(rect(x-ww/2,wy,x+ww/2,wy+wh));
          Bd.quad(v3(x-ww/2,wy,-.26),v3(x+ww/2,wy,-.26),v3(x+ww/2,wy+wh,-.26),v3(x-ww/2,wy+wh,-.26),st.frame,{uv:[id+.002,0,id+.998,1],v:1/16});
          Bd.box(x,wy+wh+.13,.05,ww+.4,.2,.12,trim);if(!st.shut||len<=4)for(const q of[-1,1])Bd.box(x+q*(ww/2+.08),wy+wh/2,.03,.14,wh,.07,trim);
          if(top)Bd.box(x,wy-.07,.07,ww+.44,.12,.18,trim);
          if(st.shut&&!top&&len>4&&rnd()<.85)for(const q of[-1,1])Bd.box(x+q*(ww/2+.46),wy+wh/2,.045,.56,wh,.05,st.shut,{uv:[0,0,1,1],v:2/16,k:rr(.85,1.12)});
          if(top)continue;
          if(!long){Bd.box(x,by-.02,.42,hw*2,.1,.84,trim,{k:.92});Bd.box(x,by-.13,.3,hw*2-.3,.12,.55,trim,{k:.85});rail(x-hw+.03,x+hw-.03,by+.03,z)}
          if(rnd()<(st.flowers||0)){Bd.box(x,by+.2,z-.14,hw*1.5,.2,.22,L('#3c5a30',.8),{k:rr(.85,1.1)});Bd.box(x,by+.36,z-.12,hw*1.35,.14,.2,rnd()<.7?L('#c2272d',.9):L('#d8527c',.9))}
          if(o.flags&&o.flags.some(q=>q[0]===f&&q[1]===j))flagOn(x,by+1.02,z)}}
      Bd.cut(rect(0,GH,len,H),-TH,TH,wall,{},holes);
      crown();if(len>4)for(const x of[.25,len-.25])Bd.box(x,(GH+H)/2,.035,.5,H-GH,.09,trim,{k:.97});
      return H}
    const inset=(W,d)=>W.map((p,i)=>{const n=W.length,a=W[(i+n-1)%n],b=W[(i+1)%n],e1=[p.x-a.x,p.z-a.z],e2=[b.x-p.x,b.z-p.z],l1=Math.hypot(...e1),l2=Math.hypot(...e2);
      const n1=[e1[1]/l1,-e1[0]/l1],n2=[e2[1]/l2,-e2[0]/l2],q=d/(1+n1[0]*n2[0]+n1[1]*n2[1]);return v3(p.x+(n1[0]+n2[0])*q,0,p.z+(n1[1]+n2[1])*q)});
    const roofOn=(W,H,st,y0=PAVE)=>{Bd.own();const n=W.length,yb=y0+H+.36,yt=yb+1.5,I=inset(W,1.2),code=st.roof===TILE?3:6;
      for(let i=0;i<n;i++){const a=W[i],b=W[(i+1)%n],c=I[(i+1)%n],d=I[i],l=Math.hypot(b.x-a.x,b.z-a.z);
        Bd.quad(v3(a.x,yb,a.z),v3(b.x,yb,b.z),v3(c.x,yt,c.z),v3(d.x,yt,d.z),st.roof,{uv:[0,0,l,1.9],v:code/16})}
      const cx=I.reduce((s,p)=>s+p.x,0)/n,cz=I.reduce((s,p)=>s+p.z,0)/n,flat=L('#6a625a',.8);
      for(let i=0;i<n;i++){const a=I[i],b=I[(i+1)%n];Bd.tri(v3(cx,yt,cz),v3(a.x,yt,a.z),v3(b.x,yt,b.z),flat)}
      for(const[dx,dz,w]of[[1.2,.6,.9],[-1.6,-.4,1.3]]){Bd.box(cx+dx,yt+.7,cz+dz,w,1.4,.6,L('#b9a48c',.8));Bd.box(cx+dx,yt+1.45,cz+dz,w+.16,.1,.76,L('#8a7a68',.8))}};
    const block=(pts,st,modes,o={})=>{const W=pts.map(p=>p.isVector3?p:at(p[0],p[1]));
      W.forEach((a,i)=>{const m=modes[i];if(m===null)return;facade(a,W[(i+1)%W.length],st,typeof m==='string'?{...o,mode:m}:{...o,...m})});
      roofOn(W,GH+(o.F??st.F)*FH,st,o.y);return W};

    /* ---- what stands in the three shops ---- */
    const room=(x0,x1,dep,hgt,back,side,floor,ceil,e)=>{
      S.quad(v3(x0,0,-dep),v3(x1,0,-dep),v3(x1,hgt,-dep),v3(x0,hgt,-dep),back,{e});
      S.quad(v3(x0,0,-.34),v3(x0,0,-dep),v3(x0,hgt,-dep),v3(x0,hgt,-.34),side,{e:e*.8});S.quad(v3(x1,0,-dep),v3(x1,0,-.34),v3(x1,hgt,-.34),v3(x1,hgt,-dep),side,{e:e*.8});
      S.quad(v3(x0,.02,-.34),v3(x1,.02,-.34),v3(x1,.02,-dep),v3(x0,.02,-dep),floor,{e:e*.45});S.quad(v3(x0,hgt,-dep),v3(x1,hgt,-dep),v3(x1,hgt,-.34),v3(x0,hgt,-.34),ceil,{e:e*.9})};
    const pot=(x,z,r,h,col,e=0)=>turn(S,[[.02,r*.72],[h*.9,r],[h,r*1.04],[h,r*.84],[h-.06,r*.8]],12,col,{x,z,e});
    const plant=(x,z,y,h,spread,n,col,e=0)=>{for(let q=0;q<n;q++){const a=q/n*TAU+rr(-.3,.3),r=rr(.55,1)*spread,c=Math.cos(a),s=Math.sin(a),top=rr(.6,1)*h,wd=rr(.10,.16)*(1+h*.25);
      S.sheet((i,j)=>{const ww=wd*Math.sin(Math.PI*Math.min(1,j*1.05+.06));return[x+c*r*j*j-s*ww*(i-.5)*2,y+top*Math.sin(j*1.75)*.8,z+s*r*j*j+c*ww*(i-.5)*2]},1,4,col,{k:rr(.8,1.2),e})}};
    const box=(x,y,z,r)=>{Lf.m.copy(S.m);Lf.leaves(x,y,z,r,L('#6f8450',.62),{col2:L('#2f4424',.7),h:r,n:150,leaf:.06,lumps:1,sides:12,rings:7,sway:.12})};
    const glassPane=(P)=>R.cut(P,-.2,0,[.03,.04,.055],{v:.2});
    const bracket=(i,x,y)=>{Bd.beam([x,y+.25,.02],[x,y+.25,.5],.03,.03,IRON);Bd.tube([x,y-.22,.5],[x,y+.18,.5],.09,.14,4,[1.5,1.05,.55],{e:.9,cap:false});Bd.tube([x,y+.18,.5],[x,y+.36,.5],.17,.03,4,IRON);
      Bd.tube([x,y-.3,.5],[x,y-.22,.5],.05,.1,4,IRON);shine(i,Bd.pt(x,y,.5),1.0,[1,.7,.4],.55)};

    // 1. the wellbeing studio: cream, wood and one terracotta door; an arch, a niche, a singing bowl, cushions, plants, a candle
    const shopAmarhte=len=>{const A=AMARHTE,CLAY=A.lamp.map(c=>c*.62),cx=2.75,dx=5.62,WA=archP(cx,3.4,2.0,.32,16),DA=archP(dx,1.3,2.2,.03,10);
      S.sway=.25;room(.25,len-.25,3.7,4.3,CLAY,CLAY,L('#8a6a48',.8),A.shade,.5);
      S.cut(rect(.25,0,len-.25,4.3),-3.45,.2,CLAY,{e:.5},[archP(cx,1.8,2.15,.95,14)]);                              // the back wall with its arched niche
      S.quad(v3(cx-.95,.9,-3.68),v3(cx+.95,.9,-3.68),v3(cx+.95,3.1,-3.68),v3(cx-.95,3.1,-3.68),[1.0,.70,.42],{e:.8});
      S.box(cx,.92,-3.5,1.8,.06,.34,A.trim,{e:.4});
      turn(S,[[.95,.14],[.99,.19],[1.02,.14]],12,A.shade,{x:cx,z:-3.5,e:.5});                                          // the bowl on its ring cushion
      turn(S,[[1.01,.11],[1.05,.22],[1.18,.3],[1.25,.31],[1.25,.285],[1.18,.27],[1.07,.19]],16,L('#7a5a26'),{x:cx,z:-3.5,metal:.5,e:.3});
      S.tube([cx+.45,.98,-3.5],[cx+.68,1.0,-3.4],.02,.03,6,A.trim,{e:.3});
      shine(0,S.pt(cx,2.1,-3.5),2.6,A.glow,.75);
      S.box(cx-1.05,.3,-1.2,.6,.56,.6,A.trim,{e:.25});for(const[q,h]of[[-.14,.42],[.1,.3],[.0,.2]])turn(S,[[.58,.07],[.58+h,.07],[.58+h,0]],10,A.wall,{x:cx-1.05+q,z:-1.2+q*.6,e:.8});     // candles on a stool
      shine(0,S.pt(cx-1.19,1.1,-1.28),.5,[1,.62,.25],1.7,{beat:[1.3,.22,2]});shine(0,S.pt(cx-.95,.98,-1.14),.4,[1,.62,.25],1.5,{beat:[1.1,.2,1.3]});
      S.box(cx+.4,.2,-1.7,2.4,.36,1.2,A.trim,{e:.3});S.box(cx+.4,.395,-1.7,2.3,.03,1.1,A.shade,{e:.45});                   // a low platform, a mat and two cushions
      for(const[x,c]of[[cx-.1,A.door],[cx+.9,A.lamp]])turn(S,ball(.6,.19,6).map(([y,r])=>[y,r*2.2]),14,c,{x,z:-1.7,e:.45});
      pot(cx+1.25,-2.7,.26,.5,A.iron,.2);plant(cx+1.25,-2.7,.5,1.9,.75,12,LEAF,.35);pot(cx-1.45,-2.9,.2,.4,A.iron,.2);plant(cx-1.45,-2.9,.4,1.3,.55,9,LEAF,.35);
      pot(cx+1.3,-.8,.17,.34,A.iron,.2);plant(cx+1.3,-.8,.34,.8,.45,9,LEAF,.35);
      turn(S,ball(3.25,.42,8),16,A.lamp,{x:cx-.95,z:-2.0,e:1.3});S.tube([cx-.95,3.66,-2.0],[cx-.95,4.3,-2.0],.012,.012,4,A.iron);   // the round paper lamp
      shine(0,S.pt(cx-.95,3.25,-2.0),2.2,A.glow,.7);S.sway=0;
      Bd.cut(WA,-.24,.08,A.trim,{},[archP(cx,3.22,2.0,.41,16)]);Bd.box(cx,2.0,-.2,3.3,.05,.06,A.trim);glassPane(archP(cx,3.3,2.0,.37,16));Bd.box(cx,.27,.04,3.9,.12,.2,A.shade);
      Bd.cut(DA,-.3,.06,A.door);for(const y of[.75,1.75])Bd.box(dx,y,-.235,.9,y<1?.9:.8,.02,A.door,{k:.84});Bd.box(dx+.45,1.15,-.2,.04,.22,.05,BRASS,{metal:.6});Bd.box(dx,.06,.1,1.7,.12,.5,GRAN);
      Bd.box(cx,4.14,.05,2.8,.46,.07,A.board);Bd.box(cx,4.14,.09,2.62,.3,.02,A.board,{k:1.3});                         // the blank sign board
      awning(dx,3.6,1.9,.95,.5,A.awning,A.awning,A.trim);
      S.vary=0;for(const x of[dx-1.0,dx+.98]){pot(x,.5,.24,.5,A.iron);S.tube([x,.5,.5],[x,1.25,.5],.035,.03,6,L('#5a4a3a'));box(x,1.6,.5,.42)}S.vary=.03;
      bracket(0,.5,3.2);
      Bd.tube([len-.9,GH+1.15,.75],[len-.9,GH+3.5,2.6],.035,.025,6,L('#d8d4cc',.7));turn(Bd,ball(GH+3.56,.06,4),8,GOLD,{x:len-.9,z:2.63,metal:.5});
      Fg.sheet((i,j)=>{const t=.28+.66*j;return[len-.9-.04-2.1*i*(1-.12*j),GH+1.15+2.35*t-1.4*i-.25*i*i,.75+1.85*t+.1*Math.sin(i*5)*i]},8,5,[1,1,1],{uv:[1,0,0,1],sway:(i,j)=>i*.6,v:1});
      return[WA,DA]};

    // 2. the law office: white stone, navy and brass; books, a desk with the green lamp, the scales in the window
    const shopPerez=len=>{const Pz=PEREZ_ROJAS,wx0=.95,wx1=4.55,cx=(wx0+wx1)/2,dx=5.72,WOOD=L('#3a2619'),WOOD2=L('#52361f'),br={metal:.55,e:.16};
      S.sway=.5;room(.25,len-.25,3.7,4.3,WOOD,WOOD,L('#4a3526'),L('#d9d4c8',.8),.55);
      S.quad(v3(.25,0,-3.62),v3(len-.25,0,-3.62),v3(len-.25,3.8,-3.62),v3(.25,3.8,-3.62),WOOD,{uv:[0,0,len-.5,3.8],v:7/16,e:.3});      // the books
      for(let x=.25;x<len;x+=1.64)S.box(x,1.9,-3.5,.09,3.8,.28,WOOD2,{e:.3});S.box(len/2,3.88,-3.5,len-.5,.16,.3,WOOD2,{e:.3});
      S.box(cx+.5,.4,-2.0,1.9,.78,.85,WOOD2,{e:.22});S.box(cx+.5,.81,-2.0,2.04,.05,.96,WOOD,{e:.25});                                    // the desk
      S.box(cx+.5,.95,-2.75,.62,1.5,.12,Pz.door,{e:.3});S.box(cx+.5,.5,-2.5,.6,.1,.55,Pz.door,{e:.3});
      { const x=cx+1.05,y=.835,z=-1.8;turn(S,[[y,.12],[y+.025,.12],[y+.04,.03]],10,Pz.brass,{x,z,...br});S.tube([x,y+.03,z],[x,y+.32,z],.015,.015,6,Pz.brass,br);
        S.tube([x-.22,y+.36,z],[x+.22,y+.36,z],.09,.09,10,[.08,.85,.32],{e:1.1});shine(1,S.pt(x,y+.22,z+.1),1.3,[1,.8,.45],.8) }             // the lamp with its green shade
      S.box(cx+.15,.845,-1.9,.42,.02,.3,L('#e8e4d8'),{e:.5});S.box(cx-.15,.875,-2.1,.3,.07,.22,Pz.doorLit,{e:.35});
      { const x=wx0+.8,z=-.95,y0=1.045,h=1.2,w=.46,by=y0+h-.07,tl=.06;                                                               // the scales on a pedestal
        S.box(x,.5,z,.5,1.0,.5,WOOD2,{e:.3});S.box(x,1.02,z,.62,.05,.62,WOOD,{e:.3});
        turn(S,[[y0,.2],[y0+.04,.2],[y0+.08,.07],[y0+.13,.035]],12,Pz.brass,{x,z,...br});S.tube([x,y0+.1,z],[x,y0+h,z],.024,.02,8,Pz.brass,br);turn(S,ball(y0+h+.05,.055,5),8,Pz.brass,{x,z,...br});
        S.beam([x-w,by+tl,z],[x+w,by-tl,z],.035,.03,Pz.brass,br);
        for(const q of[-1,1]){const px=x+q*w,py=by-q*tl,pan=py-.46;turn(S,[[pan,0],[pan+.012,.11],[pan+.05,.19],[pan+.065,.2]],12,Pz.brass,{x:px,z,...br});
          for(let i=0;i<3;i++){const a=i*TAU/3+.5;S.tube([px,py,z],[px+Math.cos(a)*.19,pan+.06,z+Math.sin(a)*.19],.006,.006,4,Pz.brass,br)}} }
      shine(1,S.pt(cx,3.4,-2.4),3.0,Pz.glow,.5);S.sway=0;
      for(const x of[.3,4.82,len-.3]){Bd.box(x,2.0,.07,.48,3.9,.14,Pz.wall,{k:1.04});Bd.box(x,.3,.1,.58,.6,.2,GRAN);Bd.box(x,3.86,.1,.6,.18,.2,Pz.wall)}
      Bd.box(len/2,4.22,.09,len-.2,.56,.12,Pz.board);Bd.box(len/2,3.92,.12,len-.2,.035,.1,Pz.brass,{metal:.6});                              // the blank navy fascia
      Bd.cut(rect(wx0,.8,wx1,3.3),-.24,.08,Pz.door,{},[rect(wx0+.07,.87,wx1-.07,3.23)]);Bd.box(cx,2.72,-.2,wx1-wx0,.05,.06,Pz.door);for(const x of[wx0+1.2,wx1-1.2])Bd.box(x,2.05,-.2,.05,2.5,.06,Pz.door);
      glassPane(rect(wx0,.8,wx1,3.3));Bd.box(cx,.74,.05,wx1-wx0+.3,.12,.22,Pz.wall);
      Bd.box(dx,1.36,-.27,1.24,2.68,.06,Pz.door);for(const y of[.74,1.88])Bd.box(dx,y,-.235,.84,y<1?.84:1.1,.02,Pz.doorLit);
      Bd.box(dx,.15,-.233,1.1,.2,.02,Pz.brass,{metal:.6});turn(Bd,ball(1.25,.05,4),8,Pz.brass,{x:dx+.45,z:-.2,metal:.7});Bd.box(dx,2.78,-.26,1.24,.16,.1,Pz.door);glassPane(rect(dx-.62,2.86,dx+.62,3.3));
      Bd.box(4.82,1.62,.15,.3,.42,.02,Pz.brass,{metal:.65});Bd.box(dx,.06,.12,1.7,.12,.5,GRAN);                                              // the blank brass plate
      awning(cx,3.74,wx1-wx0+.3,.85,.32,Pz.awning,Pz.awning,Pz.accent);
      bracket(1,len-.3,3.1);return[rect(wx0,.8,wx1,3.3),rect(dx-.62,.03,dx+.62,2.7),rect(dx-.62,2.86,dx+.62,3.3)]};

    // 3. the beauty salon: ivory, black and gold lines, olive; the mirror ringed with bulbs, the chair, the bottles
    const shopTina=len=>{const Tc=TINA_CABRERA,wx0=.75,wx1=4.6,cx=(wx0+wx1)/2,dx=5.7,BLK=L('#1c1b18'),HIDE=L('#8a5a34',.8),CH=[.62,.64,.68],mx=cx-.45,my=1.98,mw=1.5,mh=1.9;
      const BOT=[L('#b8742a'),Tc.awning,L('#efe7d6',.85),BLK,Tc.line,L('#7a3d22')];
      S.sway=.75;room(.25,len-.25,3.7,4.3,Tc.under,Tc.wall,L('#a39a8a',.8),Tc.wall,.5);
      S.box(mx,my,-3.62,mw+.4,mh+.4,.1,Tc.metal,{metal:.4,e:.4});S.quad(v3(mx-mw/2,my-mh/2,-3.56),v3(mx+mw/2,my-mh/2,-3.56),v3(mx+mw/2,my+mh/2,-3.56),v3(mx-mw/2,my+mh/2,-3.56),[.42,.48,.54],{metal:.6,e:.14});
      { const pts=[],a=mw/2+.1,b=mh/2+.1;for(let i=0;i<5;i++){pts.push([-a+2*a*i/4,b])}for(let i=1;i<5;i++)pts.push([a,b-2*b*i/5]);for(let i=0;i<5;i++)pts.push([a-2*a*i/4,-b]);for(let i=1;i<5;i++)pts.push([-a,-b+2*b*i/5]);
        pts.forEach(([x,y],i)=>turn(S,ball(my+y,.08,3),6,[1.9,1.6,1.15],{x:mx+x,z:-3.54,e:1.7,sway:1,v:i/pts.length*.9})) }
      shine(2,S.pt(mx,my,-3.2),2.8,Tc.glow,.8);
      within(S,mx+.1,0,-2.05,-.55,()=>{turn(S,[[.02,.32],[.05,.32],[.08,.06],[.44,.05]],14,CH,{metal:.8,e:.2});S.block(0,.53,0,.6,.17,.58,HIDE,{r:.07,e:.3});S.block(0,1.0,-.28,.56,.78,.15,HIDE,{r:.07,rx:-.12,e:.3});
        S.block(0,1.5,-.345,.32,.2,.13,HIDE,{r:.06,rx:-.12,e:.3});for(const q of[-1,1]){S.block(q*.34,.76,-.02,.09,.07,.5,HIDE,{r:.03,e:.3});S.box(q*.32,.63,.17,.04,.2,.04,CH,{metal:.8})}
        S.box(0,.22,.38,.38,.03,.14,CH,{metal:.8});S.box(0,.3,.22,.05,.2,.05,CH,{metal:.8})});
      S.box(mx,.9,-3.42,1.9,.05,.36,Tc.frame,{e:.3});S.box(mx,.45,-3.46,1.8,.86,.3,Tc.wall,{e:.3});                                        // the console under the mirror
      for(let i=0;i<8;i++){const x=mx-.8+i*.23+rr(-.02,.02),h=rr(.2,.36),r=rr(.045,.065),y=.93;turn(S,[[y,r],[y+h*.66,r],[y+h*.8,r*.4],[y+h,r*.4],[y+h,0]],6,BOT[i%BOT.length],{x,z:-3.4,e:.5})}
      for(const y of[1.25,1.85,2.45]){S.box(3.9,y,-3.5,1.16,.05,.26,Tc.line,{metal:.3,e:.35});
        for(let i=0;i<5;i++){const x=3.46+i*.22+rr(-.02,.02),h=rr(.18,.32),r=rr(.04,.06);turn(S,[[y+.02,r],[y+.02+h*.66,r],[y+.02+h*.8,r*.4],[y+.02+h,r*.4],[y+.02+h,0]],6,BOT[(i*5+(y*4|0))%BOT.length],{x,z:-3.5,e:.5})}}
      for(const x of[mx-1.3,mx+1.3]){S.tube([x,3.5,-2.6],[x,4.3,-2.6],.01,.01,4,BLK);S.tube([x,3.2,-2.6],[x,3.5,-2.6],.2,.04,10,Tc.metal,{metal:.5,e:.3,cap:false});turn(S,ball(3.2,.08,4),8,[1.9,1.6,1.15],{x,z:-2.6,e:1.6})}
      S.sway=0;
      Bd.box(len/2,4.22,.09,len-.2,.6,.12,Tc.board);for(const y of[3.96,4.48])Bd.box(len/2,y,.155,len-.2,.03,.02,Tc.line,{metal:.5,e:.08});   // the blank fascia with its two gold lines
      Bd.cut(rect(wx0,.6,wx1,3.25),-.24,.08,BLK,{},[rect(wx0+.06,.66,wx1-.06,3.19)]);glassPane(rect(wx0,.6,wx1,3.25));Bd.box(cx,.54,.05,wx1-wx0+.3,.12,.22,Tc.wall);
      Bd.cut(rect(dx-.62,.03,dx+.62,3.25),-.26,.1,Tc.frame,{},[rect(dx-.54,.05,dx+.54,2.7),rect(dx-.54,2.84,dx+.54,3.17)]);
      Bd.box(dx,1.37,-.27,1.08,2.66,.06,Tc.door);Bd.box(dx,1.9,-.235,.7,1.2,.02,Tc.under);Bd.tube([dx+.4,.95,-.2],[dx+.4,1.75,-.2],.016,.016,6,Tc.line,{metal:.6});glassPane(rect(dx-.54,2.84,dx+.54,3.17));
      Bd.box(dx,.06,.12,1.7,.12,.5,GRAN);
      awning(cx,3.86,wx1-wx0+.5,1.2,.55,Tc.awning,Tc.awning);
      S.vary=0;for(const x of[wx0-.2,wx1+.22]){S.box(x,.3,.42,.5,.6,.5,Tc.under);box(x,.98,.42,.42)}S.vary=.03;
      bracket(2,.38,3.2);return[rect(wx0,.6,wx1,3.25),rect(dx-.62,.03,dx+.62,3.25)]};

    /* ---- the houses ---- */
    const ST=[
      {F:4,wall:L('#d9a55c',.82),base:L('#bfb4a2',.7),trim:L('#eee6d4',.64),frame:L('#e9e4d8',.7),shut:L('#3f5a48',.85),roof:TILE,long:true,flowers:.5},
      {F:4,wall:L('#dba58c',.74),base:AMARHTE.wall,trim:L('#f3ece0',.62),frame:L('#efe9dc',.7),shut:L('#6b4a36',.85),roof:TILE,flowers:.35},
      {F:5,wall:seen('#a5563e',.55,.70,1.0),base:PEREZ_ROJAS.wall,trim:L('#f1f0ec',.6),frame:L('#f1f0ec',.7),shut:null,roof:SLATE,long:true,flowers:0},
      {F:4,wall:L('#ead9aa',.70),base:TINA_CABRERA.wall,trim:L('#f5f0e6',.62),frame:L('#2c2c28'),shut:L('#4c5a3a',.85),roof:TILE,flowers:.4}];
    block([[74,-8.6],[98,-8.6],[98,-20],[74,-20]],ST[0],[{flags:[[1,2],[0,5]]},'plain','plain',{flags:[[1,1]],door:1}]);yield;
    const SHOP=[shopAmarhte,shopPerez,shopTina], FL=[[[1,0]],[[2,1]],[[1,1]]];
    for(let i=0;i<3;i++){const d=NEXT*i;
      block([[124+d,-12.4],[126.6+d,-5.85],[127.9+d,-5.75],[139.8+d,-21.9],[137+d,-30.4],[131.2+d,-22.4]],ST[i+1],[{ground:SHOP[i],bays:2,flags:FL[i]},'plain','plain','plain','plain',{flags:i===2?[[0,2]]:null}]);yield}
    block([[104,-34],[132,-34],[132,-46],[104,-46]],{...ST[3],F:5,base:L('#cfc6b4',.8)},[{mode:'plain',bands:true,sills:true},{mode:'plain',bands:true},'plain',{mode:'plain',bands:true}]);
    block([[132,-34],[160,-34],[160,-46],[132,-46]],{...ST[0],F:4},[{mode:'plain',bands:true,sills:true},'plain','plain','plain']);
    block([[160,-34],[192,-34],[192,-46],[160,-46]],{...ST[1],F:5,base:L('#cfc6b4',.8)},[{mode:'plain',bands:true},'plain','plain','plain']);yield;

    /* ---- the white corner building with the slate dome and the winged statue ---- */
    { const DS=237.4,DU=39.5,C0=at(DS,DU),gy=Math.min(k.ground(DS,DU),k.ground(DS-8,DU-6),k.ground(DS-6,DU+14));face(Dm,C0,at(118,0),gy);
      const M0=Dm.m.clone(),Wp=(x,z)=>v3(x,0,z).applyMatrix4(M0),WHT=L('#efeadf',.66),DST={F:5,wall:L('#ece5d8',.6),base:L('#e4ded2',.62),trim:L('#f4f0e6',.7),roof:SLATE};
      const wing=(ax,az,dx,dz,len,rev)=>{const zx=-dz,zz=dx,A=[ax,az],Bq=[ax+dx*len,az+dz*len],P=rev?[Bq,A,[A[0]-zx*12,A[1]-zz*12],[Bq[0]-zx*12,Bq[1]-zz*12]]:[A,Bq,[Bq[0]-zx*12,Bq[1]-zz*12],[A[0]-zx*12,A[1]-zz*12]];
        block(P.map(p=>Wp(p[0],p[1])),DST,['plain','plain','plain','plain'],{y:gy,deep:5,bands:true,piers:true})};
      wing(3.4,-1.2,.766,-.643,26,false);wing(-3.4-.259*24,-1.2-.966*24,.259,.966,24,false);
      Dm.m.copy(M0);const GL=[.035,.05,.065],gd={metal:.5,e:.1};
      turn(Dm,[[-5,4.75],[1.1,4.75],[1.2,4.6],[4.6,4.6],[4.7,4.85],[4.95,4.85],[5.0,4.6],[14.6,4.6],[14.7,4.9],[15.1,5.05],[15.2,3.85],[20.4,3.85],[20.45,4.7],[20.7,4.75],[20.8,5.1],[21.2,5.2],[21.3,4.5],[23.3,4.5],[23.4,4.95],[23.8,5.05],[23.9,4.8]],32,WHT);
      for(let f=0;f<3;f++)for(let i=0;i<7;i++){const t=Math.PI/2-1.32+i*.44,c=Math.cos(t),s=Math.sin(t),y=6.6+f*3.2;Dm.box(c*4.57,y,s*4.57,1.05,1.9,.12,GL,{ry:Math.PI/2-t,metal:.75});Dm.box(c*4.62,y+1.1,s*4.62,1.4,.2,.14,WHT,{ry:Math.PI/2-t});Dm.box(c*4.62,y-1.05,s*4.62,1.3,.14,.3,WHT,{ry:Math.PI/2-t})}
      for(let i=0;i<8;i++)for(const q of[-.13,.13]){const t=i*TAU/8+q,c=Math.cos(t)*4.42,s=Math.sin(t)*4.42;Dm.tube([c,15.2,s],[c,20.4,s],.3,.26,10,WHT,{cap:false});Dm.box(c,20.25,s,.72,.3,.72,WHT,{ry:-t})}
      for(let i=0;i<8;i++){const t=(i+.5)*TAU/8,c=Math.cos(t),s=Math.sin(t);Dm.box(c*3.86,17.7,s*3.86,1.3,3.6,.1,GL,{ry:Math.PI/2-t,metal:.75})}
      // the dome: round and dark, slates in rows, gilded ribs, a gilded garland, round windows at its foot
      const DY=23.9,DR=4.75,dr=y=>DR*Math.sqrt(Math.max(0,1-Math.pow((y-DY-.7)/6.0,2))),SL=L('#3b4046',.9),domeP=Array.from({length:12},(_,i)=>{const y=DY+5.75*Math.sin(i/11*Math.PI/2);return[y,dr(y)]});
      turn(Dm,domeP,32,SL,{v:13/16});turn(Dm,[[DY-.05,DR+.12],[DY+.3,DR+.16],[DY+.36,DR]],32,GOLD,gd);
      for(let i=0;i<8;i++){const t=i*TAU/8+.39;Dm.pipe(domeP.map(([y,r])=>[Math.cos(t)*(r+.03),y,Math.sin(t)*(r+.03)]),.13,5,GOLD,{...gd,cap:false});
        const a=t+TAU/16,c=Math.cos(a),s=Math.sin(a),disc=(r,z,h,col,o)=>within(Dm,c*(dr(DY+1.7)-.1),DY+1.7,s*(dr(DY+1.7)-.1),Math.PI/2-a,()=>Dm.cut(Array.from({length:12},(_,q)=>[Math.cos(q/12*TAU)*r,Math.sin(q/12*TAU)*r]),z,h,col,o));
        disc(.85,0,.34,GOLD,gd);disc(.56,.3,.08,GL,{metal:.6})}
      { const P=[];for(let i=0;i<=48;i++){const t=i/48*TAU+.39,y=DY+4.15-.62*Math.abs(Math.sin((t-.39)*4)),r=dr(y)+.08;P.push([Math.cos(t)*r,y,Math.sin(t)*r])}Dm.pipe(P,.15,5,GOLD,{...gd,cap:false}) }
      const TY=DY+5.7;turn(Dm,[[TY-.25,1.75],[TY,1.8],[TY+.15,1.45],[TY+.75,1.35]],20,SL);turn(Dm,[[TY-.05,1.86],[TY+.16,1.86]],20,GOLD,gd);turn(Dm,[[TY+.75,1.55],[TY+1.0,1.6],[TY+1.05,1.3]],20,GOLD,gd);
      turn(Dm,[[TY+1.0,1.3],[TY+1.5,1.15],[TY+1.95,.75],[TY+2.1,.7],[TY+2.6,.62],[TY+2.6,0]],16,SL);
      // the winged Victory: a long gown, one arm raised, wings wide open
      const sy=TY+2.55,BRZ=L('#23282a'),bz={metal:.2};
      turn(Dm,[[sy,.66],[sy+.3,.62],[sy+1.7,.36],[sy+2.4,.3],[sy+2.75,.4],[sy+3.05,.34],[sy+3.2,.15],[sy+3.3,.18],[sy+3.5,.22],[sy+3.7,.16],[sy+3.78,0]],12,BRZ,bz);
      Dm.tube([.3,sy+2.95,.05],[.75,sy+4.2,.35],.11,.07,6,BRZ,bz);Dm.tube([-.3,sy+2.95,.05],[-1.1,sy+2.5,.5],.11,.07,6,BRZ,bz);
      const wg=[[.12,2.3],[.35,3.05],[.9,3.45],[1.7,3.95],[2.6,4.75],[3.35,5.75],[3.3,5.0],[3.05,4.4],[2.95,3.95],[2.6,3.75],[2.35,3.3],[1.95,3.2],[1.7,2.75],[1.3,2.75],[1.0,2.35],[.6,2.4]];
      for(const q of[-1,1])Dm.cut(wg.map(([x,y])=>[q*x,sy+y]),-.42,.12,BRZ,bz); }
    yield;

    /* ---- the granite gate with five openings (three round arches, two square ones outside them), level with the square, at the end of its avenue ----
       Shares of its width taken from the real one: body .32 high, attic .32 wide and .44 high, top of the pediment .50 */
    const O0=at(75,0),av=(f,r,y=0)=>v3(O0.x+AV.d[0]*f-AV.d[1]*r,y,O0.z+AV.d[1]*f+AV.d[0]*r);          // a point of the avenue
    { const W=38,gy=STREET-.02,MP=at(MAST[0],MAST[1]),A=av(AV.len,-W/2),Bq=av(AV.len,W/2);frame(Dm,A,Bq,gy);Dm.m.multiply(M4x().makeTranslation(W/2,0,0));   // x from the middle, z towards the wagon
      const G=L('#c3c3bf',.86),GD=L('#b1b0ab',.84),WS=L('#f4eee2',.9),st={v:12/16},sq=[-14.5,14.5],ro=[-8.95,0,8.95],B0=11.0,B1=12.4,AX=6.1;
      const hole=x=>x===0?archP(0,4.5,6.4,.05,14):archP(x,4.3,5.95,.05,14);
      Dm.cut([[-W/2,-2],[W/2,-2],[W/2,B0],[-W/2,B0]],-2.2,4.4,G,st,[...sq.map(x=>rect(x-1.35,.05,x+1.35,5.5)),...ro.map(hole)]);          // the body
      Dm.cut([[-AX,-2],[AX,-2],[AX,B0],[-AX,B0]],2.2,.75,G,st,[hole(0)]);                                                                 // its middle stands forward
      const band=(x0,x1,z,y,h,out,c)=>{Dm.box((x0+x1)/2,y+h/2,(z-2.2)/2,x1-x0+2*out,h,z+2.2+2*out,c)};
      for(const[x0,x1,z]of[[-W/2,W/2,2.2],[-AX,AX,2.95]]){band(x0,x1,z,B0-1.05,.4,.1,GD);band(x0,x1,z,B0-.65,.65,.02,G);band(x0,x1,z,B0,.45,.28,G);band(x0,x1,z,B0+.45,.4,.62,G);band(x0,x1,z,B0+.85,.18,.75,GD)}
      Dm.box(0,B1-.2,0,W-.6,1.1,3.9,G);                                                                                                 // the low wall over the cornice
      Dm.cut([[-AX+.1,B1-.5],[AX-.1,B1-.5],[AX-.1,16.3],[-AX+.1,16.3]],-2.1,4.7,G,st);band(-AX+.1,AX-.1,2.6,16.2,.35,.3,G);band(-AX+.1,AX-.1,2.6,16.55,.25,.6,GD);   // the attic
      { const seg=(w,h,y)=>{const P=[[-w/2,y]];for(let i=0;i<=14;i++){const q=i/14*2-1;P.push([q*w/2,y+h*(1-q*q)+.02])}P.push([w/2,y]);return P};
        Dm.cut(seg(12.9,2.15,16.8),-2.5,5.5,GD);Dm.cut(seg(11.4,1.6,16.85),3.0,.06,L('#8f897e',.8)) }                                       // its rounded pediment
      for(const x of[-5.35,-4.05,4.05,5.35]){Dm.box(x,14.4,2.7,.8,3.4,.34,G,{k:1.05});Dm.box(x,16.0,2.74,1.0,.3,.44,WS);Dm.box(x,12.75,2.74,1.0,.35,.44,G)}
      Dm.box(0,14.5,2.66,5.4,2.7,.2,WS);Dm.box(0,14.5,2.78,4.8,2.1,.06,WS,{k:.88});                                                       // the pale tablet, left blank
      for(const x of[-17.9,-11.95,-5.75,-4.75,-3.35,3.35,4.75,5.75,11.95,17.9]){const z=Math.abs(x)<AX?3.35:2.6;                           // ten columns on their pedestals
        Dm.box(x,.7,z,1.25,1.4,1.15,GD);Dm.tube([x,1.4,z],[x,8.95,z],.46,.4,14,G,{cap:false,k:1.08});Dm.box(x,1.52,z,1.1,.24,1.05,WS,{k:.95});
        Dm.box(x,9.28,z,1.05,.5,1.0,WS);Dm.box(x,9.62,z,1.25,.2,1.15,WS);for(const q of[-1,1])Dm.tube([x+q*.5,9.3,z-.45],[x+q*.5,9.3,z+.5],.2,.2,7,WS,{exact:true})}
      for(const x of ro){const z=x?2.2:2.95,top=x?8.1:8.65;Dm.cut([[x-.36,top-.35],[x+.36,top-.35],[x+.62,top+1.05],[x-.62,top+1.05]],z,.42,WS);turn(Dm,ball(top+.45,.42,5),8,WS,{x,z:z+.4})      // the carved keystones
        const w=x?4.3:4.5,hs=x?5.95:6.4,P=[],Q=[];for(let i=0;i<=14;i++){const t=Math.PI*i/14;P.push([x+Math.cos(t)*(w/2+.42),hs+Math.sin(t)*(w/2+.42)]);Q.unshift([x+Math.cos(t)*w/2,hs+Math.sin(t)*w/2])}
        Dm.cut([...P,...Q],z,.12,GD);for(const s of[-1,1])Dm.box(x+s*(w/2+.1),hs-.18,z-.6,1.0,.34,1.6,GD)}
      for(const x of sq){Dm.box(x,7.7,2.24,3.5,1.7,.12,WS);for(const q of[-1,1])Dm.pipe(Array.from({length:7},(_,i)=>[x+q*(.08+1.32*i/6),8.2-.95*Math.sin(Math.PI*i/6),2.42]),t=>.12+.16*Math.sin(Math.PI*t),6,GD,{});for(const q of[-1.45,0,1.45])turn(Dm,ball(8.2,.26,4),7,GD,{x:x+q,z:2.4});Dm.box(x,5.75,2.3,3.5,.4,.3,GD)}   // garlands over the square openings
      const fig=(x,y,z,h,q=1)=>{turn(Dm,[[y,h*.36],[y+h*.16,h*.34],[y+h*.3,h*.22],[y+h*.5,h*.14],[y+h*.68,h*.18],[y+h*.75,h*.07],[y+h*.79,h*.1],[y+h*.92,h*.1],[y+h,0]],9,WS,{x,z});   // the white stone children and trophies along the top
        Dm.tube([x,y+h*.66,z],[x+q*h*.3,y+h*.98,z+.1],h*.07,h*.04,6,WS);Dm.tube([x,y+h*.64,z],[x-q*h*.3,y+h*.4,z+.15],h*.07,h*.05,6,WS);Dm.tube([x,y+h*.2,z],[x-q*h*.5,y+h*.12,z+.1],h*.14,h*.08,6,WS)};
      for(const[x,q]of[[-17.9,-1],[-11.95,1],[11.95,-1],[17.9,1]])fig(x,B1+.3,.6,2.3,q);
      fig(-1.5,18.6,1.8,2.4,-1);fig(1.5,18.6,1.8,2.4,1);Dm.cut([[-.95,19.4],[-.6,18.8],[0,18.5],[.6,18.8],[.95,19.4],[1.0,20.5],[.6,20.9],[-.6,20.9],[-1.0,20.5]],1.6,.6,WS);turn(Dm,[[20.9,.62],[21.1,.7],[21.5,.78],[21.8,.45],[21.95,.12],[22.2,.14],[22.3,0]],10,WS,{x:0,z:1.9});   // the arms between two figures, under a crown
      // the avenue's kerbs and the low hedges before the gate
      for(const q of[-1,1]){const box=(f0,f1,r,w,y,h,c)=>{const a=av(f0,r),b=av(f1,r);frame(Dm,a,b);const l=a.distanceTo(b);Dm.box(l/2,y+h/2,0,l,h,w,c)};
        let f0=30;for(;f0<100;f0++){const p=av(f0,q*7.1),[s,u]=k.site.tr.where(p.x,p.z);if(u>6.8&&along(s,u)[0]>0&&Math.hypot(p.x-MP.x,p.z-MP.z)>5)break}box(f0,AV.len+14,q*7.1,.34,-.1,.25,GRAN);box(106,AV.len-8,q*9.6,1.1,0,.75,L('#4c6a34',.8));box(106,AV.len-8,q*25,1.1,0,.75,L('#4c6a34',.8));
        const a=av(105.6,q>0?9.1:-25.5),b=av(105.6,q>0?25.5:-9.1);frame(Dm,a,b);Dm.box(a.distanceTo(b)/2,.37,0,a.distanceTo(b),.75,1.1,L('#4c6a34',.8))} }
    // two rows of houses behind it close the view on the right
    { const far=(f0,r0,f1,r1,st,F)=>block([av(f0,r0),av(f1,r1),av(f1+12,r1+2),av(f0+12,r0+2)],{...st,F},[{mode:'plain',bands:true},'plain','plain','plain']);
      far(178,30,172,56,{...ST[0],wall:L('#d9b98a',.8)},4);far(172,56,164,84,{...ST[3],wall:L('#e0cda6',.8)},5);far(164,84,154,112,{...ST[1],wall:L('#d4a58c',.8)},4) }
    k.put(Bd,M1);k.put(Dm,M1);yield;

    /* ---- the square: the flower bed, the mast and the great flag ---- */
    { const[ms,mu]=MAST;S.vary=0;S.on(ms,mu,0);
      turn(S,[[-.1,3.9],[.4,3.9],[.4,3.56],[.3,3.56]],36,GRAN);turn(S,[[.3,3.56],[.5,3.34],[.58,3.0],[.5,2.6],[.36,2.45]],36,L('#b3201c',.9));
      turn(S,[[.36,2.45],[.56,2.25],[.62,1.95],[.52,1.6],[.36,1.45]],36,L('#e0a81c',.9));turn(S,[[.36,1.45],[.42,.95]],36,L('#4c7032',.8));
      turn(S,[[.3,1.0],[.9,1.0],[.96,.9],[1.5,.74],[1.56,.84],[1.72,.84],[1.78,.3]],20,L('#d6cfc0',.8));
      S.tube([0,1.7,0],[0,14.6,0],.14,.06,12,L('#e8e6e0',.8),{cap:false});turn(S,ball(14.8,.2,6),12,GOLD,{metal:.5,e:.12});S.vary=.03;
      const fl=k.site.def.wind,h=Math.atan2(fl[1],fl[0]);M4.own.uFly.value.set(Math.cos(h),0,Math.sin(h));Fg.on(ms,mu,0,h-k.head(ms));
      Fg.sheet((i,j)=>[.12+4.8*i,14.1-3.2*j-.45*i*i,0],14,8,[1,1,1],{uv:[0,1,1,0],sway:(i,j)=>i,v:0}) }

    /* ---- the street: kerbs, lamp posts, a café terrace, plane trees ---- */
    S.vary=0;k.strip(S,-3.42,57,177,.32,-.1,PAVE+.014,GRAN);k.strip(S,3.42,57,177,.32,-.1,PAVE+.014,GRAN);S.vary=.03;
    { const lp=new Bench;lp.own();lp.vary=0;
      turn(lp,[[0,.23],[.42,.2],[.5,.12],[1.0,.1],[1.06,.14],[1.14,.085]],10,IRON);lp.tube([0,1.14,0],[0,3.55,0],.075,.055,10,IRON,{cap:false});turn(lp,[[3.55,.055],[3.6,.13],[3.68,.13],[3.72,.07]],10,IRON);
      lp.tube([0,3.72,0],[0,4.3,0],.15,.25,4,[1.5,1.05,.55],{e:-1.2,cap:false});for(let i=0;i<4;i++){const a=i*TAU/4,c=Math.cos(a),s=Math.sin(a);lp.beam([s*.15,3.72,c*.15],[s*.25,4.3,c*.25],.03,.03,IRON)}
      lp.tube([0,4.3,0],[0,4.36,0],.29,.29,4,IRON);lp.tube([0,4.36,0],[0,4.62,0],.27,.07,4,IRON,{cap:false});turn(lp,[[4.62,.07],[4.7,.1],[4.76,.04],[4.86,.05],[4.9,0]],8,IRON);
      const posts=[at(144,5,STREET),at(168,5,STREET),...[[60,-9],[84,9],[84,-9],[106,9],[106,-9]].map(([f,r])=>av(f,r,STREET))];
      k.scatter(lp,posts.map(p=>({p,turn:.785})),M1);
      for(const p of posts)k.lamp(p.clone().setY(4.1),1.2,1.0,WARM,.6) }
    const cafe=(s,u,tn,n)=>{S.on(s,u,0,tn);const cane=L('#b08a4a',.85),MAR=L('#e8e4dc',.85);
      turn(S,[[0,.24],[.03,.24],[.05,.035],[.7,.03],[.72,.06]],12,IRON);turn(S,[[.72,.06],[.72,.36],[.75,.36],[.75,0]],16,MAR);
      for(let c=0;c<n;c++){const t=c*TAU/n+.4,x=Math.cos(t)*.72,z=Math.sin(t)*.72;within(S,x,0,z,-t+Math.PI/2,()=>{
        turn(S,[[.44,0],[.44,.2],[.47,.2],[.47,0]],10,cane);for(const[a,b]of[[-.15,-.15],[.15,-.15],[-.15,.15],[.15,.15]])S.tube([a*1.25,0,b*1.25],[a,.45,b],.012,.012,5,IRON);
        const pts=[];for(let i=0;i<=8;i++){const q=i/8*Math.PI;pts.push([-.19*Math.cos(q),.45+.44*Math.sin(q),-.17-.02*Math.sin(q)])}S.pipe(pts,.012,5,IRON)})}
      k.smudge(s,u,1.1,1.1,.18)};
    cafe(167.6,-4.3,.3,2);cafe(170.4,-4.5,1.1,2);
    // plane trees: a pale mottled trunk, a few limbs, a full round crown of leaves the sun comes through
    { const BARK=L('#cfc9b0',.8),SOIL=L('#3a3028'),wood=new Bench,leaf=new Bench,far=new Bench;for(const b of[wood,leaf,far]){b.own();b.vary=0}noUV(wood);
      turn(wood,[[-.05,1.05],[.1,1.05],[.1,.82],[.03,.82]],14,GRAN);turn(wood,[[.04,.82],[.04,0]],12,SOIL);
      wood.pipe([[0,-.1,0],[.06,2.2,.05],[-.05,4.5,.1]],t=>.32-.1*t,10,BARK,{v:8/16});
      for(let i=0;i<4;i++){const a=i/4*TAU+.5,c=Math.cos(a),s=Math.sin(a);wood.pipe([[-.05,4.4,.1],[c*.8,5.3,s*.8],[c*1.5,6.3,s*1.5]],t=>.17-.1*t,6,BARK,{v:8/16})}
      const DK=L('#2c451c',.8),LT=L('#748c3a',.82);
      leaf.leaves(0,7.5,0,4.3,LT,{col2:DK,h:3.6,n:820,leaf:.24,lumps:7});far.leaves(0,7.5,0,4.3,LT,{col2:DK,h:3.6,n:300,leaf:.40,lumps:7});
      const near=[],away=[],T=(p,kk,l)=>l.push({p,turn:rr(0,6),k:kk,seed:rnd(),col:[1,1,1].map(c=>c*rr(.92,1.08))}),onAv=(f,r)=>av(f,r,STREET);
      for(const[f,r]of[[54,17.5],[78,-18]])T(onAv(f,r),rr(.96,1.04),near);
      for(const[f,r]of[[78,18],[101,19],[101,-19],[96,44],[122,46],[124,-34]])T(onAv(f,r),rr(.94,1.06),away);
      const all=[...near,...away];k.scatter(wood,all,M1);k.scatter(leaf,near,k.foliage);k.put(Lf,k.foliage);k.scatter(far,away,k.foliage) }
    k.put(S,M1);yield;
    k.put(R,M2,{shadow:false});k.put(Fg,M4);yield;

    k.flock({n:12,from:[64,-34,27],to:[236,58,35],every:25,speed:13,size:.42,flap:13,glide:.3,spread:[16,8,4]});
    const on=(s,r)=>.5+.5*smooth((s-(r-16))/11);
    return {update(dt,clock,ride){const s=ride.s,a=[on(s,RESTS[0]),on(s,RESTS[1]),on(s,RESTS[2])];
      M1.own.uShop.value.set(a[0],a[1],a[2],clamp((s-133)/11)*1.1);
      for(const[g,c,i]of lit){g.c[0]=c[0]*a[i];g.c[1]=c[1]*a[i];g.c[2]=c[2]*a[i]}}};
  }
});
