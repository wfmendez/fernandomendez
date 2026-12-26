/* ---------- Cambridge, England: the stop of Cíl ----------
   A cool autumn morning on the river. The wagon comes out of the mountain with the low sun behind its left shoulder:
   golden trees and an iron railing with bicycles and a red pillar box on the left; on the right the river, a stone bridge
   of three arches, and beyond a wide lawn the great chapel, the Union Flag flying beside it. That is the first rest
   (stop − 25): the name of the place stands in the sky above.
   At the stop, on a paved terrace that reaches from the rails to the water, a writing table: a lamp still lit, books, a cup,
   and the written pages, which lift one by one when the wagon stops and drift over the punts to the river.

   The project's colours, from its checked kit: paper, ink and gold. They change here and nowhere else. */
const CIL_PAPER=L('#faf7f0');    // the written pages, the open book, one book of the stack
const CIL_INK=L('#12203a');      // the rug, the desk pad, the covers of the books, the cushions of the punts, the handwriting
const CIL_GOLD=L('#e3a72f');     // the shade of the lamp, the border of the rug, the bands of the books, the piping of the cushions, the marked line of a page
const CIL_PALE=L('#f7e6c4');     // one book of the stack, the ribbon

const camRiver=(s,u)=>smooth((s-58)/10)*smooth((u-8.9)/1.45)*(1-smooth((u-21.65)/3.2));      // 1 in the bed of the river
const camLawn=u=>smooth((u-21.65)/3.2);
const CAM_C={grass:L('#55693a',.82),grass2:L('#6c7a3d',.84),lawn:L('#5c7c3e',.9),litter:L('#a37a32',.8),mud:L('#3b382a',.8),bank:L('#49562f',.75)};
const CAM_DESK=[110,4.2];                                         // where the writing table stands: metre of the line, metres to the right of it
/* a pointed window: sill y0, springing ys. Its outline, from the left end of the sill */
const camArch=(cx,w,y0,ys,c=.12,n=7)=>{const R=w/2+c*w,P=[[cx-w/2,y0],[cx+w/2,y0]],a1=Math.acos(c*w/R);
  for(let i=0;i<=n;i++){const a=a1*i/n;P.push([cx-c*w+R*Math.cos(a),ys+R*Math.sin(a)])}
  for(let i=n-1;i>=0;i--){const a=a1*i/n;P.push([cx+c*w-R*Math.cos(a),ys+R*Math.sin(a)])}
  return P};

place('cambridge',{
  track:{stop:100,bends:[[5,.012,4]],poles:false},
  grade:[
    {s:50, zen:L('#547dab',.62),mid:L('#9fbad0',.56),hor:L('#d6dde0',.58),glow:[.30,.26,.20],elev:.31,sun:[1.34,1.02,.68],amb:L('#8ea6c8',.58),bounce:L('#8f9462',.4),
      stars:0,haze:.0021,mist:.009,night:.06,exp:.98,brine:L('#35443a'),floor:L('#6f7a66'),cloud:L('#f0ece2',.55),az:-2.5,clouds:.55,sat:1.05},
    {s:150,haze:.0019,mist:.008}
  ],
  sky:{disc:.8,horizon:{layers:[
    {h:a=>.004+.007*ridge(a*9,5,3),col:L('#8ea2b0',.62),haze:.8,relief:.2},
    {h:a=>.008+.024*Math.pow(ridge(a*26,9,3),1.5),col:L('#75804f',.6),haze:.6,relief:.4}]}},
  water:{level:-.5,ripple:.28,wake:0,flow:[0,.25]},
  land:{far:520,wide:380,cell:2.5,
    height:(s,u)=>{let base=.16+.08*ridge(s*.06+u*.05,3,2)+(u<0?.45*smooth((-u-14)/50):0);if(u>0)base=mix(base,-.22-.14*smooth((s-104)/4)*(1-smooth((s-127)/4)),smooth((u-4.6)/3.6));const t=smooth((s-102)/3)*(1-smooth((s-116)/5))*(1-smooth((u-9)/2));base=mix(base,Math.min(base,-.02),t*smooth((u-1.6)/.8));return mix(mix(base,.6,camLawn(u)),-1.6,camRiver(s,u))},
    col:(s,u,y)=>{const n=ridge(s*.13+u*.09,7,3),m=ridge(s*.033-u*.047,11,2),K=CAM_C;if(y<-.45)return K.mud;
      let c=mix(K.grass,K.grass2,n);
      if(u<0)c=mix(c,K.litter,smooth((m-.42)/.3)*.55*smooth((-u-5)/6));
      else c=mix(c,K.lawn,camLawn(u));
      return mix(c,K.bank,smooth((-.12-y)/.3))},
    rough:(s,u)=>u>24?.5:.85, wet:(s,u,y)=>smooth((-.3-y)/.2)},
  wind:[1,0,.7],
  shadow:{k:.84},
  look:{aim:CAM_DESK,side:[.41,0],reach:[.75,.52],horizon:[-.05,.72],soft:.22,views:{
    place:{aim:[116.5,7.95],aimNarrow:[125,17],side:[.385,0],horizon:[-.25,.04]},
    project:{aim:CAM_DESK,side:[.41,0],horizon:[-.05,.72]}}},
  sound:{wind:[300,.1],calls:[{notes:[[2300,0,.09,.03,2700],[2500,.13,.08,.025,2100]],every:[4,11],type:'sine',vary:.12}]},

  *build(k){
    const {Bench,T,v3,rr,rnd,at}=k, M4=T.Matrix4, PI=Math.PI;
    const rect=(x0,y0,x1,y1)=>[[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
    const ball=(cy,r,n=6)=>Array.from({length:n+1},(_,i)=>[cy-Math.cos(PI*i/n)*r,Math.sin(PI*i/n)*r]);
    const sub=(b,base,x,y,z,ry=0)=>{b.m.copy(base).multiply(new M4().makeRotationY(ry).setPosition(x,y,z));return b};
    /* a column of flat faces, capped */
    const prism=(b,cx,cz,r,y0,y1,n,col,o={},rot=PI/8)=>{const P=(i,y)=>{const a=rot+i/n*TAU;return v3(cx+Math.cos(a)*r,y,cz+Math.sin(a)*r)};
      for(let i=0;i<n;i++){b.quad(P(i+1,y0),P(i,y0),P(i,y1),P(i+1,y1),col,o);b.tri(P(i,y1),v3(cx,y1,cz),P(i+1,y1),col,o);b.tri(P(i+1,y0),v3(cx,y0,cz),P(i,y0),col,o)}};
    /* a long box that follows the rails, closed at both ends. Positions are the world's */
    const ribbon=(b,u0,u1,s0,s1,y0,y1,col,o={},st=6)=>{
      for(let s=s0;s<s1-1e-3;s+=st){const e=Math.min(s1,s+st);b.quad(at(s,u0,y1),at(s,u1,y1),at(e,u1,y1),at(e,u0,y1),col,o);b.quad(at(s,u0,y0),at(s,u0,y1),at(e,u0,y1),at(e,u0,y0),col,o);b.quad(at(s,u1,y1),at(s,u1,y0),at(e,u1,y0),at(e,u1,y1),col,o)}
      for(const s of[s0,s1])b.quad(at(s,u0,y0),at(s,u1,y0),at(s,u1,y1),at(s,u0,y1),col,o)};

    const STONE=L('#cdbb90',.86),STONE_W=L('#bfae86',.82),STONE_D=L('#8f866f',.7),STONE_Q=L('#8f8672',.8),BRIDGE=L('#aba189',.70),BRIDGE_L=L('#c0b596',.76),TIDE=L('#5d5a44',.8),LEAD=L('#77848c',.8),OAK=L('#6f4d2c',.9),OAK_D=L('#3a2717',.9),IRON=L('#1c1f21'),BRASS=L('#c9a045'),
      GRAVEL=L('#9c8c6a',.78),PAVE=L('#a39a84',.88),PAVE2=L('#8f8b82',.86),WHITE=L('#f1efe8',.95),GOLD=CIL_GOLD.map(v=>v*.6),RED=L('#a81c17',.86),BARK=L('#4a4037',.9),PAPER=CIL_PAPER.map(v=>v*.95),CREAM=L('#e6dcc2'),KERB=L('#b3a88f',.88),PUNT=L('#522d1b',.9),PUNT_IN=L('#b07a42',.95),PUNT_RIM=L('#7d4a24',.95),POLE=L('#b89a62');

    /* ---- the materials: calm stone and paint (with glass and tracery where a window is), leaves, cloth, paper ---- */
    const calm=k.material({uv:true,look:`if(uv.x<0.&&v>.5&&abs(n.y)<.6){vec2 tg=normalize(vec2(-n.z,n.x)+1e-5);float hy=w.y/.34,r_=floor(hy),ax=dot(w.xz,tg)/.78+.5*mod(r_,2.)+.17*sin(r_*2.7),b_=floor(ax);
        float jy=abs(fract(hy)-.5),jx=abs(fract(ax)-.5),fy=fwidth(hy),fx=fwidth(ax),jt=max(smoothstep(.462-fy,.462+fy*.5,jy)*clamp(.09/fy,0.,1.),smoothstep(.482-fx,.482+fx*.5,jx)*clamp(.05/fx,0.,1.));
        float h_=fract(sin(r_*12.9898+b_*78.233)*43758.5);col*=(.93+.14*h_)*(1.-.40*jt);}
      if(uv.x>=0.){float nl=floor(v*10.+.5);vec2 q=uv;float fx=fwidth(q.x)*nl,fy=fwidth(q.y),lx=fract(q.x*nl)-.5;
        float bar=smoothstep(.38-fx,.38+fx,abs(lx));
        bar=max(bar,1.-smoothstep(.010,.010+fy,abs(q.y-.47)));bar=max(bar,1.-smoothstep(.007,.007+fy,abs(q.y-.84)));
        float l1=(.47-q.y)*16.,l2=(.84-q.y)*16.,hd=.62*pow(abs(lx)*2.,2.);bar=max(bar,max(step(0.,l1)*step(l1,hd),step(0.,l2)*step(l2,hd)));
        float pane=texture2D(uN,(floor(vec2(q.x*nl,q.y*24.))+.5)*.173).r;
        vec3 gl=mix(vec3(.026,.040,.066),vec3(.070,.046,.052),pane)*(.65+.9*pane);
        col=mix(gl,col,bar);metal=mix(.6,0.,bar);ao*=mix(.75,1.,bar);}`});
    /* leaves: one picture, used twice. Left, a round spray of leaves for the crowns; right, hanging fronds for the willows */
    const leafT=k.canvas(1024,1024,x=>{let q=20251;const r=()=>{q=(q*16807)%2147483647;return q/2147483647},R=(a,b)=>a+(b-a)*r();
      const leaf=(cx,cy,l,w,a,col,vein)=>{x.save();x.translate(cx,cy);x.rotate(a);x.fillStyle=col;x.beginPath();x.moveTo(-l/2,0);x.quadraticCurveTo(-l*.1,-w,l/2,0);x.quadraticCurveTo(-l*.1,w,-l/2,0);x.fill();
        if(vein){x.strokeStyle='rgba(60,40,10,.28)';x.lineWidth=1.6;x.beginPath();x.moveTo(-l/2,0);x.lineTo(l*.42,0);x.stroke()}x.restore()};
      const TINT=['#8f8a80','#a39a88','#c9b99a','#e8d6ae','#fff3d2','#ffffff','#f6dfae','#e9c98e','#dfe3b4','#ffe9b8'];
      for(let i=0;i<210;i++){const t=i/210,rad=292*Math.sqrt(r())*(.45+.55*r()),a=R(0,TAU),l=R(44,68);
        leaf(320+Math.cos(a)*rad,320+Math.sin(a)*rad,l,l*R(.36,.46),a+R(-1.1,1.1),TINT[Math.min(TINT.length-1,(t*6+r()*4)|0)],1)}
      const WT=['#9a9c7a','#c8cc98','#e6e8b4','#fff8c8','#ffffff','#eef0c0'];
      for(let i=0;i<15;i++){const x0=664+i*23.4+R(-5,5),len=R(.5,1)*1008,ph=R(0,6),am=R(5,11),X=y=>x0+Math.sin(y*.011+ph)*am;
        x.strokeStyle='#8a8460';x.lineWidth=2.2;x.beginPath();for(let y=0;y<=len;y+=16)x.lineTo(X(y),y);x.stroke();
        for(let y=6;y<len;y+=R(11,17)){const sd=r()<.5?-1:1;leaf(X(y)+sd*10,y+9,R(30,40),R(4.2,6),PI/2-sd*R(.5,.95),WT[(r()*WT.length)|0],0)}}});
    /* sprays of leaves fixed on the crown they belong to: they stay where they are while the wagon passes, and the light falls on them as on one round mass */
    const leafM=k.material({thin:.6,uv:true,flip:false,uniforms:{uLeaf:leafT},
      wind:`{vec3 cr=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]);
        if(uv.x>1.5){w.xyz+=gust(w.xyz,seed+uv.x)*sway*.3+normalize(vec3(cr.x,0.,cr.z))*(uv.x-2.5)*v*4.;}
        else w.xyz+=gust(w.xyz,seed)*.12+vec3(0.,.03*sin(uT*1.3+w.x*.9+w.z*.7+v*30.),0.);}`,
      look:`if(uv.x<1.5&&uShP<.5&&abs(dot(normalize(cross(dFdx(w),dFdy(w))),rd))<.2)discard;                                  // a spray seen on its edge is not drawn
        {vec2 t_=uv.x>1.5?vec2(.645+(uv.x-2.)*.355,uv.y):vec2(uv.x*.625,.375+uv.y*.625);vec4 k_=texture2D(uLeaf,t_);if(k_.a<.4)discard;col*=pow(k_.rgb/max(k_.a,.4),vec3(2.2))*1.25;}`});

    /* =============== the chapel, beyond the lawn =============== */
    let A=new Bench;A.vary=0;const CH=A;
    { const Lh=29.4,Wh=7,BAY=4.9,WALL={k:.8};A.at(311.4,64.8,.5,-.25);const base=A.m.clone(),holes=[],low=[];
      for(let i=0;i<12;i++){const cx=-Lh+BAY*(i+.5);holes.push(camArch(cx,3.3,7.4,17.1));low.push(camArch(cx,2.5,2.3,4.3,.12,4));
        A.quad(v3(cx-1.65,7.4,6.3),v3(cx+1.65,7.4,6.3),v3(cx+1.65,19.15,6.3),v3(cx-1.65,19.15,6.3),STONE,{uv:[0,0,1,1],v:.5});
        A.quad(v3(cx-1.25,2.3,8.82),v3(cx+1.25,2.3,8.82),v3(cx+1.25,5.85,8.82),v3(cx-1.25,5.85,8.82),STONE,{uv:[0,0,1,1],v:.3});
        A.box(cx,7.3,7.1,3.8,.2,.36,STONE);A.box(cx,2.22,9.26,2.9,.16,.2,STONE)}
      A.cut(rect(-Lh,0,Lh,22),6.1,.9,STONE,WALL,holes);                                                  // the south wall and its twelve great windows
      A.cut(rect(-Lh,0,Lh,6.6),8.7,.5,STONE_W,{k:.86},low);                                                 // the low side chapels between the buttresses
      A.quad(v3(-Lh,6.6,9.2),v3(Lh,6.6,9.2),v3(Lh,7.25,7.0),v3(-Lh,7.25,7.0),LEAD,{metal:.2});A.box(0,6.72,9.24,2*Lh,.24,.2,STONE);
      A.box(0,22.12,7.12,2*Lh+.4,.3,.5,STONE);A.box(0,22.72,7.05,2*Lh,.9,.3,STONE);
      for(let x=-Lh+1.2;x<Lh-.6;x+=1.63)A.box(x,23.56,7.05,.92,.8,.3,STONE);                           // battlements
      A.box(0,11,-6.55,2*Lh,22,.9,STONE_W);A.box(Lh-.45,11,0,.9,22,12.2,STONE_W);A.tri(v3(Lh,22,-7),v3(Lh,22,7),v3(Lh,24.1,0),STONE_W);
      A.quad(v3(-Lh,22.3,6.9),v3(Lh,22.3,6.9),v3(Lh,24.1,0),v3(-Lh,24.1,0),LEAD,{metal:.25});A.quad(v3(Lh,22.3,-6.9),v3(-Lh,22.3,-6.9),v3(-Lh,24.1,0),v3(Lh,24.1,0),LEAD,{metal:.25});
      for(let i=1;i<12;i++){const x=-Lh+BAY*i;                                                         // buttresses in three stages, each with its weathering, and a pinnacle
        A.box(x,4.5,8.5,1.0,9,3.0,STONE);A.box(x,12.25,8.0,.94,6.5,2.0,STONE);A.box(x,18.3,7.65,.88,5.6,1.3,STONE);
        for(const[y0,z0,y1,z1,w]of[[9,10,10.2,9,.5],[15.5,9,16.6,8.3,.47],[21.1,8.3,22.3,7.3,.44]]){
          A.quad(v3(x-w,y0,z0),v3(x+w,y0,z0),v3(x+w,y1,z1),v3(x-w,y1,z1),STONE_W);for(const q of[-1,1])A.tri(v3(x+q*w,y0,z0),v3(x+q*w,y1,z1),v3(x+q*w,y0,z1),STONE_W)}
        A.box(x,23.5,7.55,.62,3.2,.62,STONE);A.box(x,25.12,7.55,.8,.16,.8,STONE);
        for(let q=0;q<4;q++){const a=q*PI/2+PI/4,c=a+PI/2,r=.44;A.tri(v3(x+Math.cos(a)*r,25.2,7.55+Math.sin(a)*r),v3(x+Math.cos(c)*r,25.2,7.55+Math.sin(c)*r),v3(x,27.5,7.55),STONE)}}
      sub(A,base,-Lh,0,0,-PI/2);                                                                       // the west front: the great window over the door
      A.cut([[-7,0],[7,0],[7,22],[0,24.2],[-7,22]],-.9,.9,STONE,{},[camArch(0,7.4,8.6,17.4,.12,9),camArch(0,3.0,.3,3.6,.2,6)]);
      A.quad(v3(-3.7,8.6,-.55),v3(3.7,8.6,-.55),v3(3.7,21.95,-.55),v3(-3.7,21.95,-.55),STONE,{uv:[0,0,1,1],v:.9});
      A.quad(v3(-1.5,.3,-.5),v3(1.5,.3,-.5),v3(1.5,5.7,-.5),v3(-1.5,5.7,-.5),OAK_D);
      A.box(0,.15,.55,5.4,.3,1.1,STONE_W);A.box(0,8.2,.07,14,.26,.14,STONE);A.box(0,8.5,0,7.9,.2,.3,STONE);
      for(const q of[-1,1])A.beam([q*7.2,22.0,-.45],[0,24.35,-.45],1.0,.3,STONE);
      A.m.copy(base);
      for(const[tx,tz]of[[-Lh-.5,Wh+.5],[-Lh-.5,-Wh-.5],[Lh+.5,Wh+.5],[Lh+.5,-Wh-.5]]){               // four corner turrets: a shaft with bands, an open stage, an ogee cap
        prism(A,tx,tz,2.0,0,23.3,8,STONE);for(const y of[7.6,15.2,22.4])prism(A,tx,tz,2.17,y,y+.36,8,STONE);
        prism(A,tx,tz,1.42,23.3,28.4,8,STONE_D,{k:.55});
        for(let i=0;i<8;i++){const a=PI/8+i/8*TAU;A.box(tx+Math.cos(a)*1.72,25.85,tz+Math.sin(a)*1.72,.5,5.1,.5,STONE,{ry:-a})}
        prism(A,tx,tz,2.1,28.4,28.85,8,STONE);
        A.lathe([[28.85,1.9],[29.3,1.86],[30.0,1.6],[30.6,1.12],[31.2,.62],[31.8,.32],[32.3,.2],[32.55,.26],[32.7,.12],[33.2,.02]],8,STONE,{x:tx,z:tz,exact:true})}
    }
    k.put(CH,calm,{shadow:false});A=new Bench;A.vary=0;{const o=v3(0,-3,-120),q=[-1,-1];A.tri(o,o,o,STONE,{_uv:[q,q,q]})}      // the new bench must carry (empty) places on the picture, or its stone would be read as window
    yield;

    /* =============== the bridge of three arches =============== */
    { A.at(131.75,9.0,0);const road=x=>1.5+1.25*(1-Math.pow((x-7.1)/7.1,2)),ys=-.15,AR=[[.7,3.5,1.55],[5.0,4.2,1.9],[10.0,3.5,1.55]],n=14,out=[[0,-1.4]];
      const arc=(x0,w,r,d=0)=>{const P=[];for(let i=0;i<=n;i++){const t=PI-PI*i/n;P.push([x0+w/2+(w/2+d)*Math.cos(t),ys+(r+d)*Math.sin(t)])}return P};
      for(const[x0,w,r]of AR)out.push([x0,-1.4],...arc(x0,w,r),[x0+w,-1.4]);
      out.push([14.2,-1.4]);for(let i=0;i<=12;i++){const x=14.2-14.2*i/12;out.push([x,road(x)])}
      A.mat='stone';A.cut(out,-2.2,4.4,BRIDGE,{v:1});
      for(const[x,w]of[[.36,.74],[4.6,.86],[9.6,.86],[13.84,.74]])A.box(x,-.36,0,w,.42,4.47,TIDE);                                   // where the water has stood
      for(const[x0,w,r]of AR){{const N=11,V=(t,d)=>[x0+w/2+(w/2+d)*Math.cos(t),ys+(r+d)*Math.sin(t)];for(let i=0;i<N;i++){const a=PI*i/N+.012,b=PI*(i+1)/N-.012,m=(a+b)/2,h=i%2?.36:.44;A.cut([V(a,0),V(a,h),V(m,h),V(b,h),V(b,0),V(m,0)],2.19,.07,BRIDGE_L,{k:i%2?.93:1.02})}}A.box(x0+w/2,ys+r+.17,2.3,.34,.46,.14,BRIDGE_L)}   // the ring of each arch and its keystone
      for(let i=0;i<12;i++){const x0=14.2*i/12,x1=14.2*(i+1)/12;A.beam([x0,road(x0)+.08,0],[x1,road(x1)+.08,0],4.72,.2,BRIDGE_L)}                // the cornice under the balustrade
      const ST=[.32,2.45,4.6,7.1,9.6,11.75,13.88];
      for(const q of[-1,1]){const z=q*2.1;
        for(let i=0;i<12;i++){const x0=14.2*i/12,x1=14.2*(i+1)/12;A.beam([x0,road(x0)+.26,z],[x1,road(x1)+.26,z],.32,.16,BRIDGE_L);A.beam([x0,road(x0)+1.1,z],[x1,road(x1)+1.1,z],.36,.14,BRIDGE_L)}
        for(const x of ST){const y=road(x);A.box(x,y+.72,z,.52,1.1,.52,BRIDGE_L);A.box(x,y+1.3,z,.62,.1,.62,BRIDGE_L);A.lathe([[y+1.35,.1],[y+1.43,.09],...ball(y+1.7,.27,6)],10,BRIDGE_L,{x,z})}   // the stone balls
        for(let j=0;j<ST.length-1;j++){const a=ST[j]+.26,b=ST[j+1]-.26,m=Math.round((b-a)/.33);for(let i=0;i<m;i++){const x=a+(b-a)*(i+.5)/m;A.box(x,road(x)+.68,z,.14,.72,.14,BRIDGE_L)}}}
      for(const xc of[4.6,9.6]){const t=ys+.45;                                                                                            // cutwaters, and the pilaster over each
        A.quad(v3(xc-.4,-1.4,2.2),v3(xc,-1.4,3.15),v3(xc,t,3.15),v3(xc-.4,t,2.2),BRIDGE);A.quad(v3(xc,-1.4,3.15),v3(xc+.4,-1.4,2.2),v3(xc+.4,t,2.2),v3(xc,t,3.15),BRIDGE);
        A.tri(v3(xc-.4,t,2.2),v3(xc,t,3.15),v3(xc,t+.7,2.2),BRIDGE_L);A.tri(v3(xc,t,3.15),v3(xc+.4,t,2.2),v3(xc,t+.7,2.2),BRIDGE_L);
        A.box(xc,(t+.5+road(xc))/2,2.26,.5,road(xc)-t-.5,.12,BRIDGE_L)}
      /* steps down to each bank, between two low walls */
      const stairs=(x0,d,n,g)=>{for(let i=0;i<n;i++){const top=1.5-.19*(i+1),x=x0+d*(.16+.32*i);A.box(x,(top+g-.3)/2-.02,0,.32,top-g+.26,3.56,BRIDGE,{k:.86});A.box(x-d*.015,top-.02,0,.35,.04,3.56,BRIDGE_L)}
        const e=x0+d*(.32*n+.25),yt=1.5-.19*n+1.0,P=[[x0,g-.3],[x0,2.62],[x0+d*.4,2.62],[e,yt],[e,g-.3]];
        for(const z of[1.78,-2.12]){const zc=z+.17,xe=e+d*.27;A.cut(P,z,.34,BRIDGE,{v:1});
          A.beam([x0-d*.02,2.66,zc],[x0+d*.42,2.66,zc],.46,.09,BRIDGE_L);A.beam([x0+d*.4,2.66,zc],[e,yt+.04,zc],.46,.09,BRIDGE_L);A.beam([x0+d*.4,g+.02,zc+(z>0?.2:-.2)],[e,g+.02,zc+(z>0?.2:-.2)],.08,.3,BRIDGE_L);
          A.box(xe,(yt+.2+g-.3)/2,zc,.54,yt+.2-g+.3,.54,BRIDGE_L);A.box(xe,yt+.34,zc,.64,.1,.64,BRIDGE_L);A.lathe([[yt+.39,.1],[yt+.47,.09],...ball(yt+.72,.25,6)],10,BRIDGE_L,{x:xe,z:zc})}};
      stairs(0,-1,8,-.3);stairs(14.2,1,4,.66);A.mat=null;
    }
    /* the far bank: the quay wall and the gravel walk behind it; on the near bank, a gravel path from the terrace to the steps of the bridge */
    A.own();{const U=s=>5.2+.5*smooth((s-116)/10),P=(s,u)=>at(s,u,k.ground(s,u)+.085);for(let s=112.2;s<131.3;s+=1.4){const e=Math.min(131.3,s+1.4);A.quad(P(s,U(s)-.62),P(s,U(s)+.62),P(e,U(e)+.62),P(e,U(e)-.62),GRAVEL,{mat:'sand'})}}
    A.own();for(const[a,b]of[[80,143],[185,320]]){ribbon(A,22.5,23.0,a,b,-1.5,.80,STONE_Q,{v:1});ribbon(A,22.42,23.08,a,b,.78,.88,KERB);ribbon(A,23.0,25.9,a,b,.1,.66,GRAVEL)}       // it stops short of the point where the places change
    yield;

    /* =============== the terrace, the punts, the writing table =============== */
    const PG=new Bench;PG.vary=0;let p0;                                             // paper that lies still, and where the pages lift from
    { const Y0=.17,TS=109.3,TU=4.85;A.at(TS,TU,Y0);A.mat='stone';
      A.box(0,-.93,0,5.1,1.7,5.9,STONE_Q,{v:1});A.box(0,-.062,0,4.8,.05,5.8,L('#2b261d'));                                                                                          // the body of the terrace: grass on one side of it, the river on the other
      for(let j=0;j<5;j++){const z=-2.36+1.18*j;let x=-2.2;while(x<2.15){const w=Math.min(j%2&&x<-2.1?.62:rr(.95,1.45),2.2-x),W=2.2-x-w<.45?2.2-x:w;A.box(x+W/2,-.035,z,W-.04,.09,1.14,rnd()<.3?PAVE2:PAVE,{k:rr(.82,1.12)});x+=W}}   // flags of many widths, laid in rows, a joint round each
      for(const q of[-1,1])for(let i=0;i<4;i++)A.block(-1.905+1.27*i,-.07,q*3.06,1.25,.24,.34,KERB,{r:.022,k:rr(.93,1.05)});                   // the kerb round it
      for(const q of[-1,1])for(let i=0;i<5;i++)A.block(q*2.4,-.07,-2.48+1.24*i,.38,.24,1.22,KERB,{r:.022,k:rr(.93,1.05)});
      A.own();{const a=109,b=129.5;ribbon(A,8.5,9.8,a,b,-.8,-.29,PAVE,{},3.3);ribbon(A,9.8,10.2,a,b,-1.7,-.30,STONE_Q,{v:1},3.3);ribbon(A,9.72,10.26,a,b,-.31,-.24,KERB,{},1.63)}   // the quay from the terrace to the bridge
      A.mat=null;
      /* four punts, their sterns at the quay, fanned a little down the river: flat wooden boats with a deck at one end, slatted floors and cushions */
      const posts=[],TURN=.66;
      for(let i=0;i<5;i++){const s=114.3+1.42*i;A.at(s,10.42+rr(-.04,.1),-.5,TURN+rr(-.05,.05));A.mat='metal';
        const w={metal:.1,mat:.3},side=[[0,.33],[0,.14],[1.0,-.10],[5.7,-.10],[6.7,.16],[6.7,.33]];A.cut(side,.42,.035,PUNT,w);A.cut(side,-.455,.035,PUNT,w);
        A.quad(v3(0,.14,-.43),v3(1,-.1,-.43),v3(1,-.1,.43),v3(0,.14,.43),PUNT,w);A.quad(v3(5.7,-.1,-.43),v3(6.7,.16,-.43),v3(6.7,.16,.43),v3(5.7,-.1,.43),PUNT,w);A.box(3.35,-.09,0,4.7,.02,.86,PUNT_IN,{...w,k:.62});
        A.box(.018,.235,0,.036,.2,.88,PUNT,w);A.box(6.682,.245,0,.036,.18,.88,PUNT,w);
        for(let j=0;j<9;j++)A.box(1.42+.46*j,-.062,0,.36,.02,.76,PUNT_IN,{...w,k:j%2?.96:1.04});                                                 // the slats of the floor
        for(let j=0;j<5;j++)A.box(.68,.318,-.34+.17*j,1.32,.03,.16,PUNT_IN,{...w,k:j%2?1.02:1.12});                                              // the deck the boatman stands on
        A.box(6.35,.318,0,.66,.03,.84,PUNT_IN,{...w,k:1.06});
        for(const z of[-.44,.44])A.box(3.35,.345,z,6.72,.04,.085,PUNT_RIM,w);
        A.mat='cloth';for(const[x,q]of[[2.15,1],[5.05,-1]]){A.box(x-q*.06,.15,0,.035,.44,.82,PUNT_IN,{rz:q*.24,mat:.3});A.block(x+q*.03,.2,0,.11,.4,.7,CIL_INK,{rz:q*.24,r:.035});A.box(x+q*.035,.405,0,.05,.026,.7,CIL_GOLD,{rz:q*.24});   // a back rest, its cushion and the gold piping
          A.block(x+q*.62,.0,0,1.05,.13,.72,CIL_INK,{r:.04});for(const z of[-.36,.36])A.box(x+q*.62,.045,z,1.05,.026,.026,CIL_GOLD)}
        A.mat=null;if(i%2)A.tube([.7,.39,-.24],[5.6,.38,.2],.026,.02,6,POLE);
        posts.push(A.pt(.04,.33,0))}
      posts.forEach((p,i)=>{if(i%2)return;A.at(114.3+1.42*i-.2,9.98,0);A.tube([0,-.3,0],[0,.24,0],.07,.06,10,OAK_D,{mat:'wood'});A.tube([0,.24,0],[0,.29,0],.08,.055,10,BRASS,{metal:.5});k.wire(A.pt(.04,.14,0),p,.05,6,{r:.013,col:[.5,.42,.3]})});
      A.at(121.6,14.6,0);A.tube([0,-1.7,0],[.2,2.9,.1],.03,.022,7,POLE);                                                                   // one pole left standing in the river bed

      /* the writing table, on a rug of ink with a border of gold */
      A.at(...CAM_DESK,Y0+.012,.36);A.m.multiply(new M4().makeScale(1.2,1.2,1.2));const tb=A.m.clone(),ly=.785;PG.m.copy(tb);
      A.mat='cloth';A.box(0,.004,.02,2.62,.012,1.94,CIL_INK,{k:1.25});for(const[x,z,w,d]of[[0,.86,2.38,.05],[0,-.82,2.38,.05],[1.165,.02,.05,1.73],[-1.165,.02,.05,1.73]])A.box(x,.0125,z,w,.008,d,CIL_GOLD);
      const wd={mat:.4};A.block(0,.76,0,1.86,.05,.94,OAK,{...wd,r:.014});A.box(0,.725,0,1.76,.02,.84,OAK_D,wd);
      A.box(0,.65,.36,1.6,.14,.03,OAK,wd);A.box(0,.65,-.36,1.6,.14,.03,OAK,wd);for(const x of[-.8,.8])A.box(x,.65,0,.03,.14,.72,OAK,wd);
      for(const x of[-.53,0,.53]){A.block(x,.648,.378,.47,.105,.022,OAK,{...wd,r:.008,k:1.12});A.ball(x,.648,.402,.014,BRASS,{metal:.45,k:.55})}         // three drawers
      for(const x of[-.8,.8])for(const z of[-.36,.36]){A.block(x,.63,z,.085,.21,.085,OAK,{...wd,r:.01});A.lathe([[0,.024],[.03,.036],[.06,.026],[.12,.03],[.42,.042],[.47,.034],[.5,.046],[.53,.034]],10,OAK,{...wd,x,z})}   // turned legs
      // the lamp: a brass foot and neck, a shade of gold glass, the light under it
      const lx=-.62,lz=-.10;
      A.lathe([[ly,.15],[ly+.014,.15],[ly+.034,.10],[ly+.055,.035],[ly+.08,.024]],20,BRASS,{x:lx,z:lz,metal:.45,k:.55});
      A.pipe([[lx,ly+.06,lz],[lx,ly+.32,lz],[lx,ly+.44,lz+.03],[lx,ly+.49,lz+.09]],.015,8,BRASS,{metal:.45,k:.55});
      A.sheet((i,j)=>{const a=PI*i;return[lx+(j-.5)*.52,ly+.48+Math.sin(a)*.125,lz+.10+Math.cos(a)*.14]},12,1,CIL_GOLD,{e:.10,k:.5,metal:.12});
      for(const q of[-1,1])for(let i=0;i<12;i++){const a=PI*i/12,b=PI*(i+1)/12,x=lx+q*.26;A.tri(v3(x,ly+.48,lz+.1),v3(x,ly+.48+Math.sin(a)*.125,lz+.1+Math.cos(a)*.14),v3(x,ly+.48+Math.sin(b)*.125,lz+.1+Math.cos(b)*.14),BRASS,{metal:.45,k:.55})}
      A.box(lx,ly+.612,lz+.1,.5,.012,.03,BRASS,{metal:.45,k:.55});A.box(lx,ly+.47,lz+.1,.46,.012,.2,[2.6,1.9,1.0],{e:1.7});k.lamp(A.pt(lx,ly+.34,lz+.16),1.1,1.3,WARM,1.0);
      // books: a stack in the project's colours, and one open on a stand
      const book=(x,y,z,w,d,h,col,ry,band)=>{A.box(x,y+h/2,z,w-.014,h-.014,d-.014,CREAM,{ry});A.box(x,y+.004,z,w,.009,d,col,{ry});A.box(x,y+h-.004,z,w,.009,d,col,{ry});
        const c=Math.cos(ry),s_=Math.sin(ry);A.box(x+(d/2-.004)*s_,y+h/2,z+(d/2-.004)*c,w,h,.01,col,{ry});if(band)for(const q of[-.32,.32])A.box(x+(d/2+.002)*s_+q*w*c,y+h/2,z+(d/2+.002)*c-q*w*s_,.022,h+.002,.004,band,{ry})};   // the spine looks at the wagon
      book(.66,ly,-.12,.38,.27,.066,CIL_INK,.12,GOLD);book(.65,ly+.066,-.11,.36,.25,.05,GOLD,-.10,CIL_INK);book(.67,ly+.116,-.12,.33,.24,.058,CIL_INK,.22,GOLD);book(.655,ly+.174,-.12,.29,.21,.036,CIL_PALE,-.02,CIL_INK);
      { const c=Math.cos(.62),s=Math.sin(.62),O=[.04,ly+.02,-.14],S=1.28,P=(x,u_,n_)=>v3(O[0]+x*S,O[1]+(u_*c+n_*s)*S,O[2]+(-u_*s+n_*c)*S);
        A.box(O[0],O[1]+(.17*c-.012*s)*S,O[2]+(-.17*s-.012*c)*S,.56*S,.36*S,.018,OAK,{rx:-.62,k:.9,mat:.4});A.box(O[0],O[1]-.01,O[2]+.03,.56*S,.03,.08,OAK,wd);A.box(O[0],O[1]+.12,O[2]-.26,.04,.3,.03,OAK,{rx:.5,k:.8});
        A.box(O[0],O[1]+(.165*c+.012*s)*S,O[2]+(-.165*s+.012*c)*S,.48*S,.32*S,.016,CIL_INK,{rx:-.62});
        A.quad(P(-.004,.3,.024),P(.004,.3,.024),P(.004,-.05,.032),P(-.004,-.05,.032),GOLD);
        for(const q of[-1,1])PG.sheet((i,j)=>{const p=P(q*(.008+.215*i),.02+.29*j,.024+.016*Math.sin(PI*Math.min(1,i*1.15)));return[p.x,p.y,p.z]},5,1,PAPER,{uv:q<0?[1,0,0,1]:[0,0,1,1]}) }
      // the cup, the ink, the pen, the pages just written on their pad
      A.lathe([[ly,.035],[ly+.008,.078],[ly+.014,.082]],16,WHITE,{x:-.30,z:.27});A.lathe([[ly+.012,.028],[ly+.022,.038],[ly+.08,.047],[ly+.083,.049]],16,WHITE,{x:-.30,z:.27});A.lathe([[ly+.069,0],[ly+.069,.045]],14,L('#2a1a10'),{x:-.30,z:.27});
      A.lathe([[ly,.03],[ly+.045,.03],[ly+.055,.017],[ly+.07,.017]],10,CIL_INK,{x:-.12,z:.33,metal:.4});A.tube([-.06,ly+.008,.36],[.07,ly+.008,.29],.007,.004,5,OAK_D);
      A.block(.40,ly+.006,.2,.62,.012,.44,CIL_INK,{ry:.14,r:.004,mat:'cloth'});A.box(.40,ly+.035,.2,.30,.045,.42,PAPER,{ry:.14});
      { const c=Math.cos(.14),s=Math.sin(.14),R=(x,z,r,y)=>{const X=.40+x*c+z*s,Z=.2-x*s+z*c,cc=Math.cos(r),ss=Math.sin(r),W=(a,b)=>v3(X+a*cc+b*ss,ly+y,Z-a*ss+b*cc);PG.quad(W(-.15,.21),W(.15,.21),W(.15,-.21),W(-.15,-.21),PAPER,{uv:[0,0,1,1]})};
        R(0,0,.14,.0585);R(-.21,.05,-.4,.014);R(.02,-.02,.5,.0605) }
      // the chair, pushed back, its cushion of gold, and a satchel against the leg
      sub(A,tb,.30,0,-.98,.4);A.block(0,.45,0,.46,.045,.44,OAK,{...wd,r:.012});A.block(0,.49,0,.40,.05,.38,GOLD,{r:.02,mat:'cloth'});for(const x of[-.2,.2]){A.box(x,.225,.19,.042,.45,.042,OAK,wd);A.box(x,.54,-.2,.042,1.08,.042,OAK,wd)}
      A.block(0,1.03,-.2,.46,.10,.03,OAK,{...wd,r:.01});A.box(0,.62,-.2,.38,.04,.025,OAK,wd);for(const x of[-.12,-.04,.04,.12])A.box(x,.80,-.2,.03,.36,.02,OAK,wd);
      A.m.copy(tb);A.block(1.02,.18,.16,.14,.34,.44,L('#6a4424'),{rz:-.14,r:.025});A.box(.985,.26,.16,.09,.02,.45,L('#4a2e18'),{rz:-.14});A.box(1.08,.2,.16,.02,.05,.06,BRASS,{rz:-.14,metal:.6});
      p0=PG.pt(.40,ly+.07,.2);
    }
    yield;

    /* =============== the left of the line: the pillar box, the iron railing, three bicycles =============== */
    { const g=k.ground(94,-3.9);A.at(94,-3.9,g-.03);
      A.lathe([[0,.285],[.2,.285],[.215,.25]],20,IRON,{metal:.1});
      A.lathe([[.215,.245],[1.28,.245],[1.3,.272],[1.36,.272],[1.38,.315],[1.44,.315],[1.475,.27],[1.56,.15],[1.6,.02]],20,RED,{metal:.12});
      A.box(0,1.12,.235,.3,.13,.05,RED,{metal:.12});A.box(0,1.125,.262,.22,.034,.012,IRON);A.box(0,.9,.243,.13,.17,.014,WHITE);
      A.own();const U0=-4.7;for(const y of[.55,.81,1.07,1.33])ribbon(A,U0-.011,U0+.011,88,131.5,y,y+.045,IRON,{},3.1);
      for(let s=88;s<131.6;s+=3.107){A.at(s,U0,0);const gy=k.ground(s,U0);A.box(0,(gy+1.4)/2-.1,0,.05,1.4-gy+.2,.03,IRON);A.lathe(ball(1.44,.035,4),6,IRON)}
      const ring=(cx,cy,r,n=14)=>Array.from({length:n+1},(_,i)=>[cx+Math.cos(i/n*TAU)*r,cy+Math.sin(i/n*TAU)*r,0]);
      [[90.2,L('#22443a'),-.19,1],[101.5,L('#15181a'),-.2,0],[107,L('#5a1f1c'),-.17,1],[113.2,L('#15181a'),-.21,0]].forEach(([s,col,lean,basket])=>{
        A.at(s,U0+.34,k.ground(s,U0+.34),-PI/2+rr(-.05,.05));A.m.multiply(new M4().makeRotationX(lean));
        for(const x of[-.52,.52]){A.pipe(ring(x,.33,.31),.021,5,IRON,{cap:false});A.tube([x,.33,-.03],[x,.33,.03],.03,.03,6,IRON)}
        const tb_=(a,b,r=.016)=>A.tube([a[0],a[1],0],[b[0],b[1],0],r,r,5,col,{metal:.2});
        tb_([-.05,.30],[-.18,.84]);tb_([-.17,.80],[.40,.82]);tb_([-.05,.30],[.38,.64]);tb_([-.05,.30],[-.52,.33],.011);tb_([-.17,.78],[-.52,.33],.011);tb_([.36,.60],[.42,.88],.019);tb_([.37,.62],[.52,.33],.013);tb_([.42,.88],[.40,1.0],.012);
        A.tube([.39,1.0,-.26],[.39,1.0,.26],.012,.012,5,IRON,{metal:.4});A.box(-.2,.9,0,.26,.05,.14,L('#5a3a22'));A.tube([-.05,.30,-.035],[-.05,.30,.035],.085,.085,10,IRON,{metal:.3});
        if(basket){A.box(.62,.84,0,.26,.2,.34,L('#b08a4c'));A.box(.62,.945,0,.28,.02,.36,L('#9a7438'))}})
    }
    /* the flagpole on the lawn, beyond the bridge */
    const FP=[152.9,32.4],fg=k.ground(...FP);A.at(...FP,fg-.05);
    A.lathe([[0,.52],[.28,.52],[.34,.36],[.56,.3]],10,STONE);A.tube([0,.5,0],[0,13.3,0],.085,.05,10,WHITE,{metal:.1});A.lathe(ball(13.42,.12,5),8,BRASS,{metal:.7});
    k.put(A,calm);
    yield;

    /* =============== the Union Flag =============== */
    { const tex=k.canvas(1024,512,(x,W,H)=>{const q=W/60;x.setTransform(q,0,0,q,0,0);
        x.fillStyle='#012169';x.fillRect(0,0,60,30);
        x.strokeStyle='#ffffff';x.lineWidth=6;x.beginPath();x.moveTo(-6,-3);x.lineTo(66,33);x.moveTo(-6,33);x.lineTo(66,-3);x.stroke();           // St Andrew
        x.fillStyle='#C8102E';const C0=[30,15],h=1/Math.hypot(2,1);                                                                              // St Patrick, counterchanged: in the hoist the broad white is uppermost
        for(const[dx,dy,px,py]of[[-2,-1,-1,2],[2,-1,-1,-2],[2,1,1,-2],[-2,1,1,2]]){const d=[dx*h,dy*h],p=[px*h*2,py*h*2];
          x.beginPath();x.moveTo(C0[0],C0[1]);x.lineTo(C0[0]+d[0]*40,C0[1]+d[1]*40);x.lineTo(C0[0]+d[0]*40+p[0],C0[1]+d[1]*40+p[1]);x.lineTo(C0[0]+p[0],C0[1]+p[1]);x.closePath();x.fill()}
        x.fillStyle='#ffffff';x.fillRect(25,0,10,30);x.fillRect(0,10,60,10);                                                                    // St George, and its white border
        x.fillStyle='#C8102E';x.fillRect(27,0,6,30);x.fillRect(0,12,60,6);x.setTransform(1,0,0,1,0,0)});
      const F=new Bench;F.own();F.vary=0;const P=at(...FP,fg-.05),LEN=5.4,TOP=13.2,HT=2.7,wx=1,wz=0;
      F.sheet((i,j)=>[P.x+wx*(.09+i*LEN),P.y+TOP-j*HT,P.z+wz*(.09+i*LEN)],18,6,[1,1,1],{uv:[0,1,1,0],sway:(i,j)=>i,v:(i,j)=>j});
      k.put(F,k.material({tex,thin:.3,move:`{vec3 al=vec3(uWind.x,0.,uWind.y),pr=vec3(-uWind.y,0.,uWind.x);float d=sway,x_=d*5.4,ph=uT*4.4-x_*2.0,A_=(.04+.27*d)*uWind.z*1.3;
        float D=A_*sin(ph)+.45*A_*sin(ph*1.83+1.7+v*2.2),dD=-2.0*(A_*cos(ph)+.45*A_*1.83*cos(ph*1.83+1.7+v*2.2));
        float sg=dot(n,pr)>=0.?1.:-1.;p+=pr*D-al*d*d*.3;p.y-=d*d*(.5+.12*sin(uT*.7))+d*v*.12*sin(ph*.7);n=normalize(n-al*dD*sg);}`})) }
    yield;

    /* =============== paper: the pages that lift from the table, one after another, and come down on the river =============== */
    const fly={value:0}, GAP=1.35, NP=20;
    const WAY=at(120.5,14.2).sub(p0).setY(0);                                       // where they come down: past the bows of the punts
    const pageM=k.material({uv:true,thin:.45,uniforms:{uFly:fly,uGo:[GAP,GAP*NP,GAP*NP-1,20],uLift:[1.75,-.5-(p0.y),WAY.length()/18.4],uDir:[WAY.x/WAY.length(),WAY.z/WAY.length()],uInk:CIL_INK,uMark:CIL_GOLD},
      move:`float tau=0.,fl=0.;
        if(sway>.5){float ph=uFly/uGo.y-seed;tau=fract(ph)*uGo.y;float act=step(0.,ph)*step(tau,uGo.z)*(1.-smoothstep(uGo.z-1.5,uGo.z,tau));
          fl=smoothstep(.15,2.,tau)*(1.-smoothstep(uGo.w-2.5,uGo.w,tau));
          float ax=fl*(1.05*sin(tau*1.9+seed*31.)+.5*sin(tau*.83+seed*77.)),az=fl*(.8*sin(tau*1.37+seed*53.)+.25);
          float bx=fl*2.6*sin(tau*2.3+seed*20.),bz=fl*1.6*cos(tau*1.7+seed*9.);p.y+=bx*p.x*p.x+bz*p.z*p.z;n=normalize(n-vec3(2.*bx*p.x,0.,2.*bz*p.z));
          {float c_=cos(ax),s_=sin(ax);p=vec3(p.x,p.y*c_-p.z*s_,p.y*s_+p.z*c_);n=vec3(n.x,n.y*c_-n.z*s_,n.y*s_+n.z*c_);}
          {float c_=cos(az),s_=sin(az);p=vec3(p.x*c_-p.y*s_,p.x*s_+p.y*c_,p.z);n=vec3(n.x*c_-n.y*s_,n.x*s_+n.y*c_,n.z);}
          p*=act;}`,
      wind:`if(sway>.5){float t_=min(tau,uGo.w);vec3 al=vec3(uDir.x,0.,uDir.y),pr=vec3(-uDir.y,0.,uDir.x);
          float up=uLift.x*sin(min(tau/7.,1.)*1.5708);up=mix(up,uLift.y+.012,smoothstep(7.,uGo.w,tau));
          float d=uLift.z*(t_-1.6*(1.-exp(-t_/1.6)));
          w.xyz+=al*d+vec3(0.,up,0.)+pr*1.2*sin(3.1416*pow(t_/uGo.w,.8))*fl+pr*sin(tau*.55+seed*20.)*(.2+.04*t_)*fl+vec3(0.,.16*sin(tau*2.1+seed*33.),0.)*fl+gust(w.xyz,seed)*.25*fl;
          w.z+=max(tau-uGo.w,0.)*.25;}
        else if(v>.5){float z_=mod(uT*.25+seed*28.,28.);w.z+=z_-14.;w.y+=.004*sin(uT*1.7+seed*40.);}`,
      look:`if(uv.x>=0.){float row=floor(uv.y*13.),ln=fract(uv.y*13.),fy=fwidth(uv.y)*13.;
          float lk=smoothstep(.30-fy,.30+fy,ln)*(1.-smoothstep(.64-fy,.64+fy,ln));
          float wd=texture2D(uN,vec2(uv.x*2.3+row*.37+seed*3.,row*.211+seed)).b,ex=.55+.38*fract(sin(row*12.99+seed*78.2)*43758.5);
          float ink=lk*step(.1,uv.x)*step(uv.x,ex)*smoothstep(.36,.48,wd)*step(1.,row)*step(row,11.);
          float mk=step(abs(row-3.-floor(seed*6.9)),.1)*step(.1,uv.x)*step(uv.x,.8)*smoothstep(.12-fy,.12+fy,ln)*(1.-smoothstep(.86-fy,.86+fy,ln));col=mix(col,uMark,mk*.75);
          col=mix(col,uInk,ink*.9*clamp(1.3-fy*1.2,.25,1.));}`});
    k.put(PG,pageM);
    { const sh=new Bench;sh.own();sh.vary=0;sh.sheet((i,j)=>[(i-.5)*.30,0,(j-.5)*.42],3,4,PAPER,{uv:[0,0,1,1],sway:1});
      const spots=[],h0=k.head(116.5)+.62;for(let i=0;i<NP;i++)spots.push({p:p0.clone(),turn:h0+rr(-.5,.5),seed:i/NP,k:1.18});
      k.scatter(sh,spots,pageM,{reach:40});
      const lf=new Bench;lf.own();lf.vary=0;lf.quad(v3(-.07,0,0),v3(0,0,.035),v3(.08,0,0),v3(0,0,-.035),[1,1,1],{v:1});                    // leaves afloat, carried by the stream
      const fl=[];for(let i=0;i<46;i++){const s=rr(104,122),u=rr(11.4,20.6);fl.push({p:at(s,u,-.488),turn:rr(0,TAU),seed:rnd(),k:rr(.8,1.5),col:mix(L('#c8962a'),L('#8a5a1e'),rnd())})}
      k.scatter(lf,fl,pageM,{reach:40,shadow:false}) }
    yield;

    /* =============== trees: golden crowns in masses, and two willows over the water =============== */
    const TR=new Bench;TR.vary=.1;const WL=new Bench;WL.vary=0;const leaves=[];
    const PAL=[L('#d6a02c',.9),L('#c88a22',.88),L('#e2b93e',.92),L('#b97a20',.85),L('#a59a38',.85),L('#cf9426',.9)],PALG=[L('#8f9a34',.85),L('#a8a83a',.88),L('#7d8a30',.8),L('#c2b440',.9)];
    const tree=(s,u,H,R,n,o={})=>{const g=k.ground(s,u),lean=rr(-.18,.18),pal=o.pal||PAL,tint=o.tint||1;TR.at(s,u,g-.2,rr(0,TAU));
      const top=[lean*H*.25,H*.46,rr(-.3,.3)];TR.pipe([[0,0,0],[lean*H*.1,H*.22,0],top],t=>R*.075*(1-.5*t)+.06,o.far?5:n<18?7:10,BARK,{k:rr(.85,1.1),mat:'bark',exact:n<18});
      if(!o.far)for(let i=0;i<4;i++){const a=i/4*TAU+rr(-.4,.4),r=R*rr(.5,.75);TR.pipe([top,[top[0]+Math.cos(a)*r*.5,H*.6,top[2]+Math.sin(a)*r*.5],[top[0]+Math.cos(a)*r,H*rr(.72,.84),top[2]+Math.sin(a)*r]],t=>R*.035*(1-.6*t)+.03,5,BARK,{k:rr(.8,1.05),mat:'bark',exact:true})}
      const cy=H*.66,ry=H*.36,f=o.far?.5:.62;
      for(let i=0;i<n;i++){const t=(i+.5)/n,yv=1-1.72*t,rad=Math.sqrt(1-yv*yv),a=i*2.39996+rr(-.25,.25),sh=(.78+.22*clamp(yv+.6))*rr(.9,1.08)*tint;
        leaves.push({p:TR.pt(lean*H*.25+Math.cos(a)*rad*R*f,cy+yv*ry*f,Math.sin(a)*rad*R*f),k:R*rr(.44,.56)*(o.far?1.25:o.small||1),turn:rr(0,TAU),lean:rr(-.25,.25),seed:rnd(),col:pal[rnd()*pal.length|0].map(v=>v*sh)})}};
    for(const[s,u,H,R]of[[104,-14,12.6,5],[117,-17,13,5.2],[130,-18.5,12.2,5],[138,-24,12,4.8]])tree(s,u,H,R,34,{small:.78,tint:1.12});
    for(const[s,u,H,R]of[[99,-27,11,4.6],[114,-30,12,5],[128,-33,11,4.6],[142,-31,11.5,4.8],[156,-36,11,4.6],[172,-38,12,5],[188,-30,11,4.6],[200,-16,12,5],[178,56,12,5],[196,74,12,5]])tree(s,u,H,R,11,{pal:rnd()<.3?PALG:PAL});
    for(const[s,u]of[[112,-56],[134,-62],[158,-58],[182,-66],[206,-52],[226,-34],[214,-13],[238,-12],[250,-40],[262,18],[298,20],[314,6],[334,106],[304,138],[270,-4],[168,70],[214,98],[150,-84],[196,-92]])tree(s,u,rr(10,13),rr(4.4,5.4),5,{far:1,tint:.92,pal:rnd()<.4?PALG:PAL});
    yield;
    const willow=(s,u,H,R)=>{const g=k.ground(s,u);TR.at(s,u,g-.2,rr(0,6));TR.pipe([[0,0,0],[.3,H*.3,.15],[.15,H*.56,0]],t=>.44-.2*t,8,BARK,{k:.9});
      for(let i=0;i<3;i++){const a=i/3*TAU+rr(-.5,.5);TR.pipe([[.15,H*.56,0],[Math.cos(a)*R*.22,H*.74,Math.sin(a)*R*.22],[Math.cos(a)*R*.42,H*.86,Math.sin(a)*R*.42]],t=>.2-.12*t,6,BARK,{k:.85})}
      WL.at(s,u,g,0);
      for(let c=0;c<170;c++){const a=rr(0,TAU),f=Math.sqrt(rr(.06,1)),rho=R*f,yt=H*(1-.26*f*f)+rr(-.3,.3),x=Math.cos(a)*rho,z=Math.sin(a)*rho,wet=camRiver(s-z,u+x)>.5;
        const ye=wet?-.52-g+rr(-.04,.12):rr(.5,1.3)+(1-f)*2.6,len=f>.72?yt-ye:Math.min(yt-ye,rr(3.4,6)),wd=rr(1.7,2.4),col=PALG[rnd()*PALG.length|0].map(v=>v*(.6+.4*f)*rr(.9,1.08));
        const N=v3(x*.7,R*.55,z*.7).normalize(),T0=v3(x,yt,z),B0=v3(x,yt-len,z),o={v:wd/4,ao:.6+.4*f,sway:(X,Y)=>clamp((yt-Y)/len)};
        WL.tri(B0,B0,T0,col,{...o,_uv:[[2,0],[3,0],[3,1]]},N,N,N);WL.tri(B0,T0,T0,col,{...o,_uv:[[2,0],[3,1],[2,1]]},N,N,N)}
      for(let i=0;i<4;i++)leaves.push({p:WL.pt(rr(-1.4,1.4),H*.92,rr(-1.4,1.4)),k:R*.34,turn:rr(0,6),seed:rnd(),col:PALG[i].map(v=>v*.9)})};
    willow(115,28,9.6,5.8);willow(196,8.6,9.2,5.4);
    k.put(TR);k.put(WL,leafM).frustumCulled=false;
    { const cl=new Bench;cl.own();cl.vary=0;let q=977;const lr=()=>{q=(q*16807)%2147483647;return q/2147483647};
      const NC=17;for(let i=0;i<NC;i++){const t=(i+.5)/NC,yv=1-1.9*t,rad=Math.sqrt(1-yv*yv),a=i*2.39996,r=.62+.2*lr(),O=v3(Math.cos(a)*rad*r,yv*.78*r,Math.sin(a)*rad*r),N=O.clone().normalize();
        const F=N.clone().add(v3(lr()-.5,lr()*.7-.35,lr()-.5).multiplyScalar(1.5)).normalize(),X=v3(0,1,0).cross(F).normalize(),Y=v3().crossVectors(F,X),w=lr()*TAU,h=(.60+.2*lr()),c=[1,1,1];           // a spray lies on the crown, tipped a little this way and that
        const Q=(x,y)=>v3(O.x,O.y,O.z).addScaledVector(X,(x*Math.cos(w)-y*Math.sin(w))*h).addScaledVector(Y,(x*Math.sin(w)+y*Math.cos(w))*h),M=p=>p.clone().normalize().lerp(N,.35).add(v3(0,.12,0)).normalize();
        const p0_=Q(-1,-1),p1_=Q(1,-1),p2_=Q(1,1),p3_=Q(-1,1),o={sway:.5,v:lr(),ao:.74+.26*clamp(yv*.8+.6)};
        cl.tri(p0_,p1_,p2_,c,{...o,_uv:[[0,0],[1,0],[1,1]]},M(p0_),M(p1_),M(p2_));cl.tri(p0_,p2_,p3_,c,{...o,_uv:[[0,0],[1,1],[0,1]]},M(p0_),M(p2_),M(p3_))}
      k.scatter(cl,leaves,leafM,{reach:4}) }
    yield;

    /* =============== the sign, the mist far away, leaves in the air, a few birds =============== */
    k.sign('Cambridge',{s:102,u:-3.3});                                          // passed before the stop, so that no panel cuts it
    for(let i=0;i<16;i++){const s=rr(196,330);k.mist(s,i%3?rr(8,60):rr(-80,-24),-.2+(i%3?0:.5),rr(16,30),rr(1.4,3.0))}
    const fall=k.drift({n:70,shape:'leaf',size:.055,col:L('#c9992c'),col2:L('#9a6a22'),vel:[.45,-.5,-.3],turb:.7,box:[26,11,34],alpha:1});
    k.flock({n:5,from:[70,-95,15],to:[310,-34,22],every:33,speed:11,size:.5,flap:10,glide:.3,spread:[14,6,3]});
    let t=0;
    return {update(dt,clock,ride){
      if(ride.still)t=ride.s>k.stop-12?19:0;else if(ride.s>k.stop-2.5)t+=dt;else if(ride.s<k.stop-10)t=Math.max(0,t-dt*8);   // the pages wait for the wagon; in a still they are caught in the air
      fly.value=t;fall.amount(.35+.65*ride.rush)}};
  }
});
