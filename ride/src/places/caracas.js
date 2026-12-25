/* Caracas, at the blue hour. Home.
   The wagon comes out of the tunnel of trees onto a terrace over the valley, and the rails swing out to its edge. Ahead stands El Ávila, worn into spurs
   and ravines, with the round hotel on its summit and the cable car climbing a spur to it, and to the right the two peaks and the saddle of La Silla.
   Under it the twin towers of the centre with their long blocks of flats, the orange sphere of hanging rods in its white frame by the motorway,
   the flag on a tall mast, royal palms on the slope, and a hillside so full of house lights that it reads as a sky.
   Then the wagon stops at a small lookout: a low wall, a bench that faces the mountain, a street lamp, and an araguaney in full bloom,
   from which blue and yellow macaws take off in pairs and go round over the valley. */

/* ---- the colours of "About me": this page's own. The things that stand for home wear them ---- */
const BRAND={
  iron:L('#2c4a44'),          // the bench's cast ends, the lamp post, the ring round the tree, the foot of the mast
  wood:L('#8a735c'),          // the slats of the bench
  stone:L('#a69c8c',.9),      // the low wall and its coping, the paving of the lookout, the block under the mast
  light:[1,.60,.26],          // the street lamp's globe and the light it throws
  cabin:L('#a8323e',.7)       // the band on the cable car's cabins
};

const FLOOR=-16, MIST=FLOOR+3, RC=2700;                           // the valley under the terrace, the top of its mist, how far the crest is
const bump=(a,c,w,h=1)=>h*Math.exp(-((a-c)/w)*((a-c)/w));
/* the bend: the rails are nearest the valley at 80 m and turn right again, towards the hill of lights */
const TA=22, TF=.011, TS=80, bendX=s=>TA*(Math.cos(TF*(100-TS))-Math.cos(TF*(s-TS))), bendD=s=>TA*TF*Math.sin(TF*(s-TS)), H0=Math.atan(bendD(100));
/* metres to the right of the stop and ahead of it, as on a map; the way back; and a direction on that map (0 is straight ahead on the map, not along the rails) */
const chart=(s,u)=>{const d=bendD(s),l=Math.hypot(1,d);return[bendX(s)+u/l,s-100-u*d/l]};
const unchart=(X,Z)=>{let s=Z+100,u=0;for(let i=0;i<10;i++){const d=bendD(s),l=Math.hypot(1,d);u=(X-bendX(s))*l;s=Z+100+u*d/l}return[s,u]};
const cityY=(X,Z)=>FLOOR+38*smooth((Math.hypot(X,Z)-600)/1050);    // the city climbs gently towards the foot of the mountain
const hill=(X,Z)=>smooth(1-Math.hypot((Z-790)/430,(X-431)/330));  // the hill of house lights, ahead on the right
const hillY=(X,Z)=>hill(X,Z)*72*(.78+.44*ridge(Z*.006+X*.0045,3,3));
/* El Ávila by direction: the summit with the hotel almost straight ahead, La Silla to the right of it */
const SP0=.045, SP1=.03, SR=940;                                   // where the spur of the cable car begins, where the summit is, how far the spur's toe
const SX=SR*Math.sin(SP0), SZ=SR*Math.cos(SP0), TX=RC*Math.sin(SP1), TZ=RC*Math.cos(SP1), SL=Math.hypot(TX-SX,TZ-SZ), EX=(TX-SX)/SL, EZ=(TZ-SZ)/SL;
const foot=b=>1500-560*bump(b,SP0,.06);
/* the skyline as the city sees it: the summit with the hotel, the gap beside it, and to the right (east) La Silla: a peak, the saddle, a higher peak */
const SKY=[[-1.1,.110],[-.80,.116],[-.62,.128],[-.49,.147],[-.40,.141],[-.29,.152],[-.17,.163],[-.07,.175],[.0,.1815],[.03,.183],[.07,.1785],[.115,.160],[.150,.1485],[.180,.158],[.215,.189],[.250,.2170],[.268,.2262],[.292,.2185],[.338,.2010],[.366,.2125],[.392,.2375],[.409,.2480],[.436,.2405],[.485,.2150],[.545,.1960],[.61,.1890],[.69,.1960],[.79,.1870],[.95,.170],[1.3,.150]];
const crest=b=>{let i=1;while(i<SKY.length-3&&SKY[i+1][0]<b)i++;const P=SKY[i-1],A=SKY[i],B=SKY[i+1],Q=SKY[i+2],w=B[0]-A[0],f=clamp((b-A[0])/w),ma=(B[1]-P[1])/(B[0]-P[0])*w,mb=(Q[1]-A[1])/(Q[0]-A[0])*w,g=f*f,q=g*f;
  return(2*q-3*g+1)*A[1]+(q-2*g+f)*ma+(3*g-2*q)*B[1]+(q-g)*mb+(ridge(b*34+3,14,3)-.5)*.0042};
/* the face of the mountain, worn by water: rain runs down a rough slope and cuts ravines, and what is left between them are the spurs.
   A grid of heights, b along it and t from the foot (0) to the crest (1), and the picture of how it takes the light */
const MB0=-.64, MB1=.88, MW=400, MH=136, HF=new Float32Array(MW*MH);
const lat=(x,y)=>{let q=Math.imul(x|0,0x27d4eb2f)^Math.imul(y|0,0x165667b1);q^=q>>>15;q=Math.imul(q,0x85ebca6b);q^=q>>>13;return(q>>>0)/4294967296};
const vn=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),f=smooth(x-i),g=smooth(y-j);return mix(mix(lat(i,j),lat(i+1,j),f),mix(lat(i,j+1),lat(i+1,j+1),f),g)-.5};
const onSpur=(X,Z,t)=>Math.exp(-Math.pow(((X-SX)*EZ-(Z-SZ)*EX)/(52+40*t),2));        // 1 on the back of the spur that carries the cable car
function* wearDown(){
  const n=MW*MH,h=HF,soft=new Float32Array(n),rcv=new Int32Array(n),cnt=new Uint8Array(n),A=new Float32Array(n),Q=new Int32Array(n),lap=new Float32Array(n),dx=8,dy=9,dg=Math.hypot(dx,dy);
  for(let i=0;i<MW;i++){const b=mix(MB0,MB1,i/(MW-1)),f=foot(b),yC=1.78+crest(b)*RC;
    for(let j=0;j<MH;j++){const t=j/(MH-1),R=f+(RC-f)*t,X=R*Math.sin(b),Z=R*Math.cos(b),yF=cityY(X,Z)-4,on=onSpur(X,Z,t),x=b*2100,y=t*1200;
      const P=mix(.42*t+.58*Math.pow(t,1.7),.22*t+.78*Math.sqrt(t),on*(1-t)*(1-t)*.9), e=Math.sin(Math.PI*Math.min(1,t*1.02));
      h[j*MW+i]=yF+(yC-yF)*P+(1-.62*on)*e*(vn(x/310,y/520+7)*150+vn(x/130+9,y/210)*70+vn(x/55,y/70+3)*26+vn(x/22,y/26)*9);soft[j*MW+i]=1-.45*on}}
  yield;
  for(let it=0;it<20;it++){cnt.fill(0);A.fill(dx*dy);let q=0;
    for(let j=1;j<MH-1;j++)for(let i=0;i<MW;i++){const c=j*MW+i;let best=0,to=c;
      for(let v=-1;v<2;v++)for(let u=-1;u<2;u++){if(!u&&!v||i+u<0||i+u>=MW)continue;const r=c+v*MW+u,s=(h[c]-h[r])/(u&&v?dg:u?dx:dy);if(s>best){best=s;to=r}}
      rcv[c]=to;if(to!==c)cnt[to]++}
    for(let c=MW;c<n-MW;c++)if(!cnt[c])Q[q++]=c;
    for(let k=0;k<q;k++){const c=Q[k],r=rcv[c];if(r===c)continue;A[r]+=A[c];if(r>=MW&&r<n-MW&&!--cnt[r])Q[q++]=r}
    for(let k=q-1;k>=0;k--){const c=Q[k],r=rcv[c];if(r===c)continue;const F=.060*soft[c]*Math.pow(A[c],.47)/8;h[c]=(h[c]+.8+F*h[r])/(1+F)}
    for(let j=1;j<MH-1;j++)for(let i=0;i<MW;i++){const c=j*MW+i;lap[c]=h[j*MW+Math.max(0,i-1)]+h[j*MW+Math.min(MW-1,i+1)]+h[c-MW]+h[c+MW]-4*h[c]}
    for(let c=MW;c<n-MW;c++)h[c]+=.085*lap[c];
    yield}
  // how it takes the light: the lie of each place, how deep it sits among its neighbours, and whether a spur to the west keeps the last light from it
  const px=new Uint8Array(n*4),w1=new Float32Array(n),w2=new Float32Array(n),rad=9;
  for(let j=0;j<MH;j++){let s=0;for(let i=-rad;i<MW+rad;i++){s+=h[j*MW+clamp(i+rad,0,MW-1)];if(i-rad-1>=-rad)s-=h[j*MW+clamp(i-rad-1,0,MW-1)];if(i>=0&&i<MW)w1[j*MW+i]=s}}
  for(let j=0;j<MH;j++)for(let i=0;i<MW;i++){let v=0;for(let k=-rad;k<=rad;k++)v+=w1[clamp(j+k,0,MH-1)*MW+i];w2[j*MW+i]=v}
  // (w1 holds sums whose width differs near the west edge; they are set right here)
  for(let j=0;j<MH;j++){let sh=-1e9;for(let i=0;i<MW;i++){const c=j*MW+i,a=h[c],gx=(h[j*MW+Math.min(MW-1,i+1)]-h[j*MW+Math.max(0,i-1)])/(2*dx),gy=(h[Math.min(MH-1,j+1)*MW+i]-h[Math.max(0,j-1)*MW+i])/((j&&j<MH-1?2:1)*dy),l=Math.hypot(gx,1,gy);
      sh=Math.max(sh-dx*.50,a);const mean=w2[c]/((2*rad+1)*(2*rad+1));
      px[c*4]=clamp(.5-gx/l*.5)*255;px[c*4+1]=clamp(.5+gy/l*.5)*255;px[c*4+2]=clamp(.5+(a-mean)/70)*255;px[c*4+3]=255*(1-smooth((sh-a)/16))}}
  return px;
}
const field=(b,t)=>{const x=clamp((b-MB0)/(MB1-MB0))*(MW-1),y=clamp(t)*(MH-1),i=Math.min(MW-2,x|0),j=Math.min(MH-2,y|0),f=x-i,g=y-j,c=j*MW+i;return mix(mix(HF[c],HF[c+1],f),mix(HF[c+MW],HF[c+MW+1],f),g)};
/* b a direction, t from 0 at the foot to 1 on the crest: the height there and the distance */
const face=(b,t)=>[field(b,t),foot(b)+(RC-foot(b))*t];
const faceAt=(X,Z)=>{const b=Math.atan2(X,Z),R=Math.hypot(X,Z),f=foot(b),t=(R-f)/(RC-f);return t<0||t>1?null:face(b,t)};
/* the ground. Left of the rails the terrace ends in a brow and falls to a shelf, where the motorway runs and the sphere stands; beyond it the valley.
   The lookout pushes the brow out; on the right the land rises towards the hill of lights */
const brow=s=>9+8.5*smooth((s-97)/6)-12.5*smooth((s-136)/7);
const lie=(s,u)=>{
  const [X,Z]=chart(s,u), R=Math.hypot(X,Z), l=Math.max(0,-u), r=Math.max(0,u), cy=cityY(X,Z);
  const paved=smooth((s-96)/3)*(1-smooth((s-136)/3))*(1-smooth((l-17)/1.5))*smooth((l-3)/1.5);       // level under the paving of the lookout
  const top=(-.08+.20*ridge(s*.05+u*.07,5,3))*(1-paved)+2.4*smooth((r-5)/26)+11*smooth((r-34)/150)
    +3.4*bump(s,203,17)*bump(u,6.5,4.2)*smooth((u-2.6)/2);                                           // a knoll inside the curve, which hides where the rails stop
  const near=mix(top,mix(-6.5,cy,smooth((R-335)/130)),smooth((l-brow(s))/30));
  /* far away the map rules: the valley, the hill of lights, and the high ground that joins the terrace to it */
  const join=smooth((X+40-Z*.10)/90)*(1-smooth((Z-520)/260))*7;
  return mix(near,Math.max(cy+hillY(X,Z)+join,cy),smooth((R-240)/260));
};
/* where the eye rests: on the summit, so the mountain holds still while the lookout slides in under it */
const AIM=unchart(RC*Math.sin(SP1),RC*Math.cos(SP1));

place('caracas',{
  track:{stop:100,arrive:75,end:252,bends:[[TA,TF,-TF*TS-Math.PI/2]],poles:false,rise:s=>smooth((s-262)/60)*lie(s,6)},
  grade:[
    {s:58, zen:L('#1a3672',.56),mid:L('#3d5c9e',.47),hor:L('#8a90c6',.52),glow:[.10,.08,.12],az:-1.22,elev:.34,sun:[.10,.125,.20],amb:L('#5873aa',.48),bounce:L('#2c3f56',.34),
      stars:.10,haze:.00008,mist:.005,base:MIST,night:.62,exp:1.26,brine:L('#28364a'),floor:L('#4c5a6c'),cloud:L('#6a78ae',.36),clouds:.5,sat:1.08,vig:.50},
    {s:100,zen:L('#142e68',.54),mid:L('#31549a',.45),hor:L('#7c84be',.50),amb:L('#4d68a0',.46),stars:.28,night:.88,exp:1.34},
    {s:140,zen:L('#0d2250',.5),mid:L('#243f76',.4),hor:L('#4e5a92',.36),glow:[.06,.05,.09],amb:L('#3c5488',.40),stars:.95,night:1,exp:1.46}
  ],
  /* behind the mountain that is built, the same wall painted: it is what shows where the words quieten the picture */
  sky:{disc:0,horizon:{glow:[1.75,1.02,.44],layers:[
    {h:a=>crest(a+H0)-.0015,col:[.05,.10,.055],haze:.24,relief:.2},
    {h:a=>.006+.018*ridge(a*3.1+1,24,4),col:L('#182434',.55),haze:.30,relief:.3,lights:[.30,600,1.0,.7]}]}},
  land:{height:lie,far:1750,wide:1000,cell:2.7,fine:0,rough:(s,u,y)=>y<-4?.35:.8,relief:.9,
    col:(s,u,y,up)=>{
      const [X,Z]=chart(s,u), R=Math.hypot(X,Z), g=wave(s*.15+u*.2,9);
      const grass=mix(L('#365f34',.9),L('#5d7038',.9),g), town=mix(L('#161c26',.7),L('#262a36',.7),wave(X*.013+Z*.019,4));
      let c=mix(grass,town,smooth((-8-y)/6)*smooth((R-300)/160));
      c=mix(c,mix(L('#181e28',.7),L('#24282e',.7),wave(X*.02+Z*.03,7)),smooth(hill(X,Z)*5));
      return c.map(v=>v*(up<.9?.74:1))}},
  shadow:{k:.85},
  wind:[.85,.5,.6],
  look:{aim:AIM,side:[-.12,-1.12],aimNarrow:[108,-4],horizon:[-.37,-.02],dim:[.46,.5],
    views:{place:{aimNarrow:AIM,side:[-.12,-.58],horizon:[-.37,.06],reach:[.75,.75]}}},
  sound:{wind:[300,.1],calls:[{notes:[[1900,0,.07,.02,1700],[1900,.5,.07,.02,1700]],every:[3,7],type:'sine',vary:.03},
    {notes:[[780,0,.15,.010,610],[840,.21,.19,.010,630]],every:[11,24],type:'sawtooth',vary:.08}]},

  *build(k){
    const {Bench,C,v3,rr,rnd,T}=k, O=k.at(100,0,0);
    const W=(b,d,y=0)=>v3(O.x+d*Math.sin(b),y,O.z-d*Math.cos(b));                       // a point by its direction on the map and its distance from the stop
    const XZ=(X,Z,y=0)=>v3(O.x+X,y,O.z-Z), turnTo=(bn,p,yaw=0)=>{bn.m.makeRotationY(-yaw).setPosition(p);return bn};
    /* a profile turned round an upright axis, like the kit's, but wound so that its outside is its front (the kit's faces look inwards, and the light then falls on the wrong side); it also leaves out the faces that close to nothing at a pole */
    const lathe=(B,P,seg,col,o={})=>{const ox=o.x||0,oz=o.z||0,N=P.map((p,i)=>{const a=P[Math.max(0,i-1)],b=P[Math.min(P.length-1,i+1)],dy=b[0]-a[0],dr=b[1]-a[1],l=Math.hypot(dy,dr)||1;return[dy/l,-dr/l]});
      const tw=o.turn||0,V=(i,t)=>[v3(ox+Math.cos(t+=tw)*P[i][1],P[i][0],oz+Math.sin(t)*P[i][1]),v3(Math.cos(t)*N[i][0],N[i][1],Math.sin(t)*N[i][0])];
      for(let i=0;i<P.length-1;i++){const kk=((P[i][2]??1)+(P[i+1][2]??1))/2,q={...o,k:(o.k??1)*kk};for(let j=0;j<seg;j++){const t=j/seg*TAU,u=(j+1)/seg*TAU,[a,na]=V(i,t),[b,nb]=V(i,u),[c,nc]=V(i+1,u),[d,nd]=V(i+1,t);
        if(P[i][1]>1e-4)B.tri(a,c,b,col,q,na,nc,nb);if(P[i+1][1]>1e-4)B.tri(a,d,c,col,q,na,nd,nc)}}};
    const marks=k.site.marks={};                                                        // a few named points, for whoever frames the place
    k.sign('Caracas',{s:95,u:-7.15,w:2.0,lamp:1.0});yield;

    /* =====================================================================================================================
       FAR: the mountain, the city under it, the lights
       ===================================================================================================================== */
    /* one material for everything that is city: it lights windows one by one, and it carries the cabins of the cable car along their line */
    const TOP=W(SP1,RC-16,1.78+crest(SP1)*RC+3), B0=XZ(SX,SZ,face(SP0,(SR-foot(SP0))/(RC-foot(SP0)))[0]+13), CL=Math.hypot(TOP.x-B0.x,TOP.z-B0.z), CE=[(TOP.x-B0.x)/CL,(TOP.z-B0.z)/CL];
    const PZ=120, pb=new Bench;pb.at(PZ,0,0,0);pb.vary=0;const base=pb.m.clone(), loc=(x,y,z)=>v3(x,y,z).applyMatrix4(base);     // the frame of the lookout, which its paving needs to know
    const X0=-15.2,X1=-4.4,Z0=-14,Z1=14,FL=.10,pO=loc(0,0,0),pX=loc(1,0,0).sub(pO),pZ=loc(0,0,1).sub(pO);
    const city=k.material({uniforms:{uOn:1,uA:[B0.x,B0.y,B0.z],uB:[TOP.x-B0.x,TOP.y-B0.y,TOP.z-B0.z],uSide:[-CE[1]*3.2,0,CE[0]*3.2],uGo:.0019,uPo:[pO.x,pO.z],uPx:[pX.x,pX.z],uPz:[pZ.x,pZ.z],uPe:[X0,X1,Z0,Z1]},
      wind:'if(sway>.5){float dn=step(.5,seed),f=fract(seed*2.+uT*uGo);f=mix(f,1.-f,dn);w.xyz+=uA+uB*f+uSide*(dn*2.-1.);}',
      look:`
      if(v>.97){if(n.y>.9){                                     // the paving of the lookout: square stones in courses, a darker band round the edge
        vec2 pl=vec2(dot(w.xz-uPo,uPx),dot(w.xz-uPo,uPz)), q=pl/.62; q.x+=.5*mod(floor(q.y),2.);
        float edge=min(min(pl.x-uPe.x,uPe.y-pl.x),min(pl.y-uPe.z,uPe.w-pl.y)), band=smoothstep(.62,.58,edge);
        vec2 id=floor(q), f=abs(fract(q)-.5), fw=fwidth(q); float lod=1.-smoothstep(.25,.7,max(fw.x,fw.y)), r=hash(vec3(id,7.));
        float joint=max(smoothstep(.5-.035-fw.x,.5,f.x),smoothstep(.5-.035-fw.y,.5,f.y))*lod;
        joint=max(joint*(1.-band),smoothstep(.035+fwidth(edge),.0,abs(edge-.6))*.8);
        col*=mix((.80+.34*r),.70,band)*(1.-.5*joint);}}
      else if(v>.002&&abs(n.y)<.6){
        float id=floor(v*255.+.5)+floor(seed*977.), office=step(.3,metal); metal=0.;
        vec2 tg=normalize(vec2(-n.z,n.x)+1e-5), cell=mix(vec2(2.7,3.3),vec2(2.1,3.7),office);
        vec2 q=vec2(dot(w.xz,tg),w.y+60.)/cell+vec2(fract(id*.618),0.), fw=fwidth(q)*1.1, ci=floor(q), f=fract(q);
        float r=hash(vec3(ci,id)), r2=hash(vec3(ci.yx+7.,id+3.)), lod=smoothstep(.45,1.1,max(fw.x,fw.y));
        float home=mix(.07+.30*fract(id*.37),.07+.12*fract(id*.37),office);
        float on=max(step(1.-home,r),office*step(.94,hash(vec3(ci.y,id,5.)))*step(.2,r))*step(fract(r2*7.3),uOn);
        vec2 lo=mix(vec2(.17,.24),vec2(.08,.13),office), hi=mix(vec2(.83,.80),vec2(.92,.87),office);
        float pane=smoothstep(lo.x,lo.x+fw.x,f.x)*smoothstep(hi.x,hi.x-fw.x,f.x)*smoothstep(lo.y,lo.y+fw.y,f.y)*smoothstep(hi.y,hi.y-fw.y,f.y);
        float rb=office*smoothstep(.16,.10,abs(fract(q.x*.5)-.5)); pane*=1.-rb;
        pane=mix(pane,.42,lod); on=mix(on,home*uOn,lod);
        vec3 lampc=mix(vec3(1.,.56,.21),vec3(.78,.90,.82),step(.88,r2)); lampc=mix(lampc,vec3(1.,.42,.16),step(r2,.14));
        col=mix(col,col*.30+vec3(.010,.016,.030),pane);
        metal=.16*pane*(1.-on);
        col=mix(col,lampc,on*pane);
        glow=(.25+.75*uNight)*on*pane*(.5+1.1*fract(r*13.))*(.93+.07*sin(uT*(.5+r2*2.)+r*40.))*1.25;
      }`});

    /* ---- El Ávila: one sheet over the worn heights, and a picture of the slopes at four times the detail, which gives each spur its lit side and its dark one ---- */
    const relief=yield* wearDown();
    const relT=new T.DataTexture(relief,MW,MH,T.RGBAFormat);relT.magFilter=T.LinearFilter;relT.minFilter=T.LinearMipmapLinearFilter;relT.generateMipmaps=true;relT.anisotropy=8;relT.colorSpace=T.NoColorSpace;relT.needsUpdate=true;
    const mountain=k.material({uv:true,noflip:true,uniforms:{uRel:relT,uEye:[O.x,O.z]},look:`
      vec4 q=texture2D(uRel,uv,-.5); vec2 dv=normalize(w.xz-uEye); vec3 ea=vec3(-dv.y,0.,dv.x), to=vec3(-dv.x,0.,-dv.y);
      vec2 g2=q.xy*2.-1.+(texture2D(uN,uv*vec2(41.,17.)+.2).rg-.5)*.34+(texture2D(uN,uv*vec2(127.,52.)+.6).rg-.5)*.40; n=normalize(ea*g2.x+to*g2.y+vec3(0.,sqrt(max(.02,1.-dot(g2,g2))),0.));
      float hollow=q.z, west=q.w, t0=uv.y;
      float a1=texture2D(uN,uv*vec2(23.,9.)).b, a2=texture2D(uN,uv*vec2(83.,34.)+.3).b, a3=texture2D(uN,uv*vec2(211.,86.)+.7).b, crowns=a1*.25+a2*.35+a3*.40;           // the canopy of the forest, tree by tree
      float grass=smoothstep(.60,.86,t0*.80+hollow*.42+(a1-.5)*.34);                                                  // high up and on the backs of the spurs the forest gives way to grass
      vec3 alb=mix(vec3(.027,.057,.024)*(.30+1.40*crowns),vec3(.070,.088,.036)*(.80+.40*a1),grass);
      float sun=max(dot(n,normalize(ea*-.80+to*.46+vec3(0.,.40,0.))),0.)*mix(.16,1.,west);
      col=alb*(vec3(.17,.27,.50)*(.10+.95*hollow)+vec3(1.55,1.18,.96)*sun*(1.12-.62*uNight)+vec3(.95,.52,.20)*.55*exp(-t0*11.)*uNight);
      glow=-1.; metal=0.; ao=.35+.65*hollow; surf=0.;`});
    const mt=new Bench;mt.own();mt.vary=0;
    mt.sheet((i,j)=>{const b=mix(MB0,MB1,i),[y,R]=face(b,j);return[O.x+R*Math.sin(b),y,O.z-R*Math.cos(b)]},168,13,[1,1,1],{uv:[0,0,1,1]});
    k.put(mt,mountain,{shadow:false,crease:false});yield;

    /* ---- the city: boxes with windows ---- */
    let nid=0;const next=()=>(nid++%240+1)/255, wall=[L('#8f9298',.5),L('#a39c8c',.5),L('#8a8f9c',.5),L('#9a8f88',.5),L('#7e8690',.5)];
    const b=new Bench;b.vary=.08;const GRID=.38, free=(X,Z)=>hill(X,Z)<.02&&!faceAt(X,Z);
    const block=(be,d,w,dp,h,o={})=>{const X=d*Math.sin(be),Z=d*Math.cos(be);if(!free(X,Z))return;const id=next(),c=o.col||wall[nid%wall.length];turnTo(b,XZ(X,Z,cityY(X,Z)-2),o.turn??GRID);
      b.box(0,h/2,0,w,h,dp,c,{v:id,metal:o.office?.5:0});b.box(0,h+.5,0,w+.6,1,dp+.6,c,{k:.8});
      if(o.top!==false)b.box(w*.18,h+2.6,-dp*.12,w*.3,3.2,dp*.34,c,{k:.7})};
    /* the twins of the centre: eight-sided shafts of dark glass between pale concrete piers that run from the street to the sky, tied by three belts,
       with the piers standing free over the roof. One carries the mast. At their feet, the long pale slabs of flats that belong to them */
    {const conc=L('#cfc9bb',.62), LIT={e:-.12}, A8=TAU/8, H=118, R8=10.4;
      for(const[i,be]of[[0,.085],[1,.142]]){const id=next(),g=L('#3d5570',.62),p=W(be,752,cityY(752*Math.sin(be),752*Math.cos(be))-2);turnTo(b,p,.10);
        const at8=(j,r)=>v3(Math.cos((j+.5)*A8)*r,0,Math.sin((j+.5)*A8)*r), up=(q,y)=>v3(q.x,y,q.z);
        for(let j=0;j<8;j++){const a=at8(j,R8),c=at8(j+1,R8),n=v3(Math.cos((j+1)*A8),0,Math.sin((j+1)*A8)),q={v:id,metal:.5};
          b.tri(up(a,0),up(a,H),up(c,H),g,q,n,n,n);b.tri(up(a,0),up(c,H),up(c,0),g,q,n,n,n);
          const e=at8(j,R8+.35),ry=-(j+.5)*A8;b.box(e.x,(H+7)/2,e.z,1.25,H+7,1.25,conc,{...LIT,ry});
          {const m=a.clone().lerp(c,.5).addScaledVector(n,.2);b.box(m.x,H/2,m.z,.6,H,.6,conc,{e:-.08,k:.7,ry:-(j+1)*A8})}}
        for(const[y,h]of[[0,7],[H*.345,2.6],[H*.675,2.6],[H-1.6,2.8],[H+5.2,2.2]])lathe(b,[[y,R8+.2],[y,R8+1.0],[y+h,R8+1.0],[y+h,R8+.2]],8,conc,{...LIT,turn:.5*A8});
        lathe(b,[[H,R8,.4],[H+.1,6.4,.4],[H+8.5,6.4],[H+8.5,0,.5]],8,L('#6d7480',.55),{turn:.5*A8});
        if(i)b.tube([0,H+8,0],[0,H+34,0],.55,.16,6,conc,{...LIT});
        k.glow(b.pt(0,H+(i?34.5:10),0),7,[1,.10,.05],30,{beat:[1.6,.75,be*40]});marks['tower'+(i+1)]=b.pt(0,H,0)}
      for(const[be,d,w,h]of[[.1135,800,30,56],[.170,786,34,50],[.052,820,26,48]]){const X=d*Math.sin(be),Z=d*Math.cos(be),id=next();turnTo(b,XZ(X,Z,cityY(X,Z)-2),.10);
        b.box(0,h/2,0,w,h,11,conc,{v:id,e:-.04});for(let i=0;i<5;i++)b.box(-w/2+w*(i+.5)/5,h+1.2+i*1.5,0,w/5-.5,2.4+i*3,9,conc,{...LIT,k:.8});for(let i=1;i<11;i++)b.box(0,h*i/11,5.6,w+.4,1.0,.5,conc,{...LIT,k:.9})}}
    const tall=[[-.44,900,18,22,52],[-.40,1180,20,16,60],[-.36,760,14,24,46],[-.33,1040,16,20,66],[-.29,830,15,22,56],[-.26,1250,20,17,58],[-.235,720,14,22,40],
      [-.20,980,22,15,52],[-.17,1150,18,18,62],[-.14,860,16,24,44],[-.105,1300,20,18,50],[-.06,900,15,20,42],[-.02,1180,18,16,54],[.185,930,18,16,58],[.20,1150,16,20,50],[.17,1320,20,16,46],[.215,780,13,18,34],[.060,700,12,12,24]];
    for(const[be,d,w,dp,h]of tall)block(be,d,w,dp,h,{office:rnd()<.3});
    k.put(b,city,{shadow:false,crease:false});yield;
    // the lower town between them: one box many times
    const one=new Bench;one.own();one.vary=0;one.box(0,.5,0,1,1,1,[1,1,1],{v:1/255});
    const low=[];for(let i=0;i<410;i++){const be=rr(-.5,.26),d=rr(640,1480),X=d*Math.sin(be),Z=d*Math.cos(be);if(!free(X,Z))continue;
      low.push({p:XZ(X,Z,cityY(X,Z)-1),turn:GRID+(rnd()<.2?.6:0),k:rr(7,15)*(1+.9*rnd()*rnd()),seed:rnd(),col:wall[i%5].map(v=>v*rr(.7,1.15))})}
    k.scatter(one,low,city,{shadow:false,crease:false});yield;

    /* ---- lights. A glow fades with distance, so each is given the strength it needs to arrive ---- */
    const AMBER=[1,.54,.17], PALE=[1,.80,.52], TUBE=[.74,.95,.86];
    const lightAt=(p,size,col,pow,beat,o)=>{const d=p.distanceTo(O);return k.glow(p,Math.max(size,d*.0034),col,pow*Math.exp(.006*d),beat?{beat,...o}:{...o})};
    // the streets of the valley, lamp after lamp
    {const c=Math.cos(GRID),sn=Math.sin(GRID),put=(gx,gz)=>{const X=gx*c+gz*sn,Z=-gx*sn+gz*c,d=Math.hypot(X,Z),be=Math.atan2(X,Z);
        if(d<560||d>1560||be<-.56||be>.30||!free(X,Z)||rnd()<.2)return;lightAt(XZ(X+rr(-2,2),Z+rr(-2,2),cityY(X,Z)+rr(4,7)),.9,rnd()<.82?AMBER:PALE,rr(.5,1.0),[rr(.5,1.4),.22,rnd()*9])};
      for(let gx=-1000;gx<700;gx+=78)for(let gz=300;gz<1700;gz+=26)put(gx+rr(-3,3),gz);
      for(let gz=300;gz<1700;gz+=104)for(let gx=-1000;gx<700;gx+=26)put(gx,gz+rr(-3,3))}
    yield;
    // where the city stops: the avenue along the foot of the mountain, and the last houses under it. Above them the mountain is dark
    {const toEye=(p,m)=>p.add(v3(O.x-p.x,0,O.z-p.z).normalize().multiplyScalar(m));
      for(let be=-.62;be<.86;be+=.0042){const[y,R]=face(be,.012);lightAt(toEye(W(be,R,y+7),10),.7,AMBER,.62,[.6,.12,be*90])}
      for(let i=0;i<1500;i++){const be=rr(-.62,.86),t=Math.pow(rnd(),1.6)*.07,[y,R]=face(be,t);if(rnd()>.62)continue;
        const r=rnd();lightAt(toEye(W(be,R,y+5),9),.6,r<.72?AMBER:r<.92?PALE:TUBE,rr(.28,.75),[rr(.5,1.7),rr(.2,.5),rnd()*9])}}
    yield;
    // the hill ahead on the right: houses one over another, each with its lamp
    for(let i=0;i<5200;i++){const X=rr(60,800),Z=rr(330,1250),h=hill(X,Z);if(h<.03||rnd()>.20+h*1.5)continue;
      const r=rnd();lightAt(XZ(X,Z,cityY(X,Z)+hillY(X,Z)+7+rr(1.5,3.5)),.6,r<.7?AMBER:r<.9?PALE:TUBE,rr(.30,.90)*(r<.9?1:.7),[rr(.5,1.7),rr(.2,.5),rnd()*9]);if(i%1300===1299)yield}
    yield;

    /* ---- the hotel on the summit, the cable car and its stations ---- */
    const far=new Bench;far.own();far.vary=0;const along=Math.atan2(-CE[0],-CE[1]), onLine=(d,x=0,y=0)=>v3(B0.x+CE[0]*d-CE[1]*x,B0.y+(TOP.y-B0.y)*d/CL+y,B0.z+CE[1]*d+CE[0]*x);
    {const sum=W(SP1,RC,1.78+crest(SP1)*RC), white=L('#e6e2d6',.72), band=L('#26303c',.6), z=1.5, GL={e:-.42};
      /* the round hotel: fourteen floors of white rings and dark glass, a stack of balconies on the side of the city, a slab for the lifts at its back,
         a roof that floats over the glazed top floor, a mast; at its foot the green vaults with their white ribs */
      far.m.makeScale(z,z,z).setPosition(sum.x,sum.y-9,sum.z+4);
      const prof=[[0,10.5,.8],[8,10.5]];for(let f=0;f<14;f++){const y=8+f*4.3;prof.push([y,10.9],[y+2.0,10.9],[y+2.0,10.0,.10],[y+4.3,10.0,.10])}
      lathe(far,prof,22,white,GL);
      lathe(far,[[68.2,10.0],[68.2,11.6],[69.6,11.6],[69.6,8.4]],22,white,GL);lathe(far,[[69.6,8.4],[73.4,8.4]],22,C.lit,{e:-.55});lathe(far,[[73.4,8.4],[73.4,12.2],[74.8,12.2],[75.2,0]],22,white,GL);
      far.box(-9.2,38,-3.5,5.5,80,9,white,{...GL,k:.62});
      for(let f=0;f<14;f++)far.box(3.2,9+f*4.3,10.6,8.5,.9,3.0,white,{e:-.55});for(const x of[-1.0,7.4])far.box(x,38,11.6,.7,60,1.0,white,{...GL,k:.9});
      for(let i=0;i<12;i++){const f=Math.floor(rnd()*14),a=TAU*(.29+.24*rnd());far.box(Math.cos(a)*9.9,8+f*4.3+3.2,Math.sin(a)*9.9,1.9,1.7,1.0,C.lit,{e:-1.0,ry:Math.PI/2-a})}
      far.tube([0,75,0],[0,101,0],.55,.18,6,white,{...GL,exact:true});
      for(const[x0,w]of[[-34,22],[13,24]]){far.sheet((i,j)=>{const t=Math.PI*j;return[x0+w*i,1+Math.sin(t)*8.5,9+Math.cos(t)*9]},1,8,L('#4f8258',.8),{e:-.22});
        for(const f of[0,.5,1])far.sheet((i,j)=>{const t=Math.PI*j;return[x0+w*f-1+2*i,1.4+Math.sin(t)*8.9,9+Math.cos(t)*9.4]},1,8,white,GL)}
      marks.hotel=far.pt(0,76,0);far.m.identity();
      lightAt(v3(sum.x,sum.y+100,sum.z+4),10,[1,.88,.66],.5,[.9,.1,2]);lightAt(v3(sum.x,sum.y+143,sum.z+4),5,[1,.1,.05],1.4,[1.6,.7,1]);
      // the station in the valley: a lit hall where the cables leave
      turnTo(far,v3(B0.x,B0.y-13,B0.z),along);far.box(0,5,5,20,10,16,L('#70757d',.5));far.box(0,11,5,22,2,18,band);far.box(0,12.3,4,23,.6,20,C.roof);
      far.box(0,7,-3.1,15,3.4,.3,C.lit,{e:-.9});far.box(-10.1,7,5,.3,3.4,11,C.lit,{e:-.9});far.box(10.1,7,5,.3,3.4,11,C.lit,{e:-.9});far.m.identity();
      lightAt(v3(B0.x,B0.y-4,B0.z),6,PALE,1.2);marks.station=B0.clone();marks.summit=sum}
    // pylons on the back of the spur, each a slender frame; two cables up, two down
    const posts=[B0.clone()],PY=[180,400,640,900,1180,1470];
    for(const d of PY){const c=onLine(d),g=(faceAt(c.x-O.x,-(c.z-O.z))||[c.y-14])[0];turnTo(far,v3(c.x,g,c.z),along);const h=c.y-g,z=1+d*.0007,st=L('#55606c',.7);
      for(const e of[-1,1]){far.beam([e*2.4*z,-1,0],[e*.7*z,h,0],.5*z,.5*z,st)}far.beam([-4.4*z,h,0],[4.4*z,h,0],.6*z,.6*z,st);far.beam([-1.7*z,h*.5,0],[1.7*z,h*.5,0],.3*z,.3*z,st);
      far.m.identity();posts.push(c)}
    posts.push(TOP.clone());
    for(let i=0;i<posts.length-1;i++)for(const e of[-3.2,3.2]){const A=posts[i],B=posts[i+1],o=v3(-CE[1]*e,0,CE[0]*e);k.wire(A.clone().add(o),B.clone().add(o),2.5,5,{r:.11,col:[.30,.36,.48]})}
    k.put(far,city,{shadow:false,crease:false});yield;
    /* the cabins: small lit boxes that go up one cable and come down the other */
    const cab=new Bench;cab.own();cab.vary=0;cab.sway=1;{const s=1.5;
      cab.box(0,-4.6*s,0,2.3*s,2.5*s,2.5*s,L('#b9bcc0',.55));cab.box(0,-3.25*s,0,2.1*s,.3*s,2.3*s,L('#3a4048',.6));cab.box(0,-5.95*s,0,2.36*s,.5*s,2.56*s,BRAND.cabin);
      for(const e of[-1,1]){cab.box(e*1.16*s,-4.3*s,0,.04,1.25*s,2.0*s,C.lit,{e:1.1});cab.box(0,-4.3*s,e*1.26*s,1.8*s,1.25*s,.04,C.lit,{e:1.1})}
      cab.beam([0,-3.2*s,0],[0,-.2,0],.16*s,.16*s,C.iron);cab.box(0,0,0,.5*s,.4*s,1.4*s,C.iron)}
    const NC=8,cs=[],cl=[];for(let i=0;i<NC*2;i++){cs.push({p:v3(0,0,0),seed:(i+.5)/(NC*2)});cl.push(k.glow(B0.clone(),3,[1,.74,.42],1,{live:true}))}
    k.scatter(cab,cs,city,{reach:Infinity,shadow:false,crease:false});
    const cabAt=(i,clock,out)=>{const seed=(i+.5)/(NC*2),dn=seed>=.5?1:0;let f=(seed*2+clock*.0019)%1;if(dn)f=1-f;const e=3.2*(dn*2-1);return out.set(B0.x+(TOP.x-B0.x)*f-CE[1]*e,B0.y+(TOP.y-B0.y)*f-6.6,B0.z+(TOP.z-B0.z)*f+CE[0]*e)};
    yield;

    /* ---- cloud on the shoulder of the mountain: one long soft band that follows the crest, and leaves the summit clear ---- */
    {const N=60,R=1880,pos=[],uv=[],idx=[],a0=-.50,a1=.80;
      for(let i=0;i<=N;i++){const a=mix(a0,a1,i/N),c=crest(a);for(const[j,f]of[[0,.40],[1,1.06]]){const p=W(a,R,1.78+R*c*f);pos.push(p.x,p.y,p.z);uv.push(i/N,j)}
        if(i<N){const q=i*2;idx.push(q,q+2,q+3,q,q+3,q+1)}}
      const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);
      const m=new T.Mesh(g,k.mat(`varying vec3 vW;varying vec2 vU;void main(){vU=uv;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
        k.AIR+`varying vec3 vW;varying vec2 vU;void main(){vec3 rd=vW-cameraPosition;float t=length(rd);rd/=t;
          float x=vU.x*7.+uT*.0016, n=texture2D(uN,vec2(x*.15,vU.y*.42+.1)).b*.62+texture2D(uN,vec2(x*.37+.3,vU.y*1.1+.5)).b*.38, torn=texture2D(uN,vec2(vU.x*1.7+.63,.31)).b;
          float be=mix(${a0.toFixed(2)},${a1.toFixed(2)},vU.x), clear=(1.-.96*exp(-pow((be-${SP1.toFixed(3)})/.11,2.)))*(1.-.90*exp(-pow((be-.34)/.15,2.)));                      // none round the hotel, little over La Silla
          float body=n+.55*(torn-.5)-.62*abs(vU.y-.50)*1.7-(1.-clear)*.7;
          float a=smoothstep(.22,.50,body)*smoothstep(0.,.2,vU.y)*smoothstep(1.,.70,vU.y)*smoothstep(0.,.10,vU.x)*smoothstep(1.,.82,vU.x);
          vec3 top=uHor*.62+uCloud*.9, under=uMid*.36+vec3(.30,.17,.08)*.10*(.3+.7*uNight);
          vec3 c=mix(under,top,smoothstep(.2,.95,vU.y+(n-.5)*.9));
          c=mix(c,veilCol(rd),veilOf(t));
          gl_FragColor=vec4(c,a*.60*(1.-smoothstep(.2,.8,uVeilK)));}`,{transparent:true,depthWrite:false,side:T.DoubleSide}));
      m.frustumCulled=false;m.userData.tris=N*2;k.add(m,{mirror:false,order:4,shadow:false});}
    yield;

    /* ---- the orange sphere of hanging rods, on the shelf by the motorway. Rods hang from a square frame on four posts; each is orange only inside the sphere.
            A rod has one colour, so the round is given by which rods are bright: those towards the eye and towards the west ---- */
    {const SB=-.262,SD=215,Rr=7.6,gy=lie(...unchart(SD*Math.sin(SB),SD*Math.cos(SB))),c=W(SB,SD,gy+4.2+Rr),turn=SB,fr=new Bench,wh=L('#e4e3dc',.70),FL_={e:-.30};turnTo(fr,v3(c.x,c.y,c.z),turn);fr.vary=0;
      // two tall white frames, one on each side of the middle; a flat lattice hangs from them, wider than the sphere, and the rods hang from the lattice
      const roof=Rr*1.24, topY=Rr*1.72;
      for(const x of[-Rr*.56,Rr*.56]){for(const z of[-Rr-1.0,Rr+1.0])fr.box(x,(topY-Rr-4)/2,z,.85,topY+Rr+4,.85,wh,FL_);fr.box(x,topY,0,.85,1.0,Rr*2+2.85,wh,FL_);
        for(const z of[-.6,-.2,.2,.6])fr.box(x,(roof+topY)/2,z*Rr,.12,topY-roof,.12,wh,FL_)}
      for(const e of[-1,1]){fr.box(e*Rr*1.42,roof,0,.4,.55,Rr*2.12,wh,FL_);fr.box(0,roof,e*Rr*1.06,Rr*2.84+.4,.55,.4,wh,FL_)}
      for(let i=-4;i<=4;i++){fr.box(i*Rr*.284,roof,0,.16,.3,Rr*2.1,wh,{e:-.2});if(i%2===0)fr.box(0,roof,i*Rr*.26,Rr*2.8,.3,.16,wh,{e:-.2})}
      fr.box(0,-Rr-3.6,0,Rr*3.2,1.4,Rr*2.9,L('#9a968c',.7),{e:-.10});fr.box(0,-Rr-2.7,0,Rr*2.7,.7,Rr*2.5,L('#b4afa3',.7),{e:-.14});
      k.put(fr,k.solid,{shadow:false,crease:false});
      const N=23,st=Rr*2/(N-1),org=[.70,.105,.010],cc=Math.cos(turn),ss=Math.sin(turn),tv=[O.x-c.x,O.z-c.z].map(v=>v/Math.hypot(O.x-c.x,O.z-c.z));
      for(let i=0;i<N;i++)for(let j=0;j<N;j++){const x=-Rr+i*st+((j%2)?.17:-.17),z=-Rr+j*st,q=Rr*Rr-x*x-z*z;if(q<=.3)continue;const h=Math.sqrt(q),dx=x*cc+z*ss,dz=-x*ss+z*cc,wx=c.x+dx,wz=c.z+dz,to=(dx*tv[0]+dz*tv[1])/Rr;
        if(to<-.35&&h>Rr*.5)continue;                                                       // the rods behind the heart of it are never seen
        const sh=clamp(.62+.42*to-.20*dx/Rr,.22,1.1)*(i%2?.70:1.06), cuts=h>Rr*.45?[1,.45,-.1,-.6,-1]:[1,0,-1];                  // the floodlights stand at its foot: a rod is brighter towards the ground
        for(let m=0;m<cuts.length-1;m++)k.wire(v3(wx,c.y+h*cuts[m+1],wz),v3(wx,c.y+h*cuts[m],wz),0,1,{r:.085,col:org.map((v,n)=>v*sh*(.86+.16*(1-cuts[m+1])*(n===1?1.25:1)))});
        if((i+j)%2===0&&to>-.1)k.wire(v3(wx,c.y+h,wz),v3(wx,c.y+roof,wz),0,1,{r:.012,col:[.30,.29,.27]})}
      lightAt(c.clone().add(v3(tv[0]*9,-Rr-1.5,tv[1]*9)),3.5,[1,.80,.52],.5);marks.sphere=c;
      // the motorway behind it: two lines of lights that travel
      const road=d=>{const pts=[];for(let i=0;i<=30;i++){const be=mix(-.80,.02,i/30),R=292+d+26*Math.sin(i*.33+.4)+130*smooth((be+.10)/.12),X=R*Math.sin(be),Z=R*Math.cos(be);pts.push(XZ(X,Z,lie(...unchart(X,Z))+.9))}return pts};
      k.thread(road(0),{col:[1.5,1.25,.9],flow:7.5,r:.16});k.thread(road(8),{col:[1.3,.16,.08],flow:-6.2,r:.16});}
    yield;

    /* =====================================================================================================================
       NEAR: the lookout. Everything here is built square to one frame, so that straight things are straight
       ===================================================================================================================== */
    const ST=BRAND.stone,IR=BRAND.iron;
    // paving: one slab, whose stones are drawn on it (in the city's material, which knows the frame of the lookout), with a kerb round it
    {const pf=new Bench;pf.m.copy(base);pf.vary=0;pf.box((X0+X1)/2,FL-.2,0,X1-X0-.1,.4,Z1-Z0-.1,ST,{k:.66,v:1});k.put(pf,city)}
    pb.box(X1-.02,FL-.21,0,.26,.46,Z1-Z0+.3,ST,{k:.74});pb.box((X0+X1)/2,FL-.21,Z1+.02,X1-X0,.46,.26,ST,{k:.74});
    // the low wall on the valley side and across the far end: a plinth, the wall, a coping that oversails it, and a pier every few metres
    {const wy=.62,wall=(x,z,w,d)=>{pb.box(x,FL+.05,z,w+.10,.10,d+.10,ST,{k:.62});pb.box(x,FL+.10+wy/2-.05,z,w,wy-.10,d,ST,{k:.70});pb.box(x,FL+wy+.03,z,w+.12,.07,d+.12,ST,{k:.92})};
      const pier=(x,z)=>{pb.box(x,FL+.40,z,.50,.80,.50,ST,{k:.74});pb.box(x,FL+.84,z,.62,.08,.62,ST,{k:.95});pb.box(x,FL+.06,z,.60,.12,.60,ST,{k:.62})};
      const zs=[];for(let i=0;i<=6;i++)zs.push(mix(Z0+.25,Z1-.25,i/6));
      for(let i=0;i<6;i++)wall(X0+.2,(zs[i]+zs[i+1])/2,.36,zs[i+1]-zs[i]-.5);for(const z of zs)pier(X0+.2,z);
      const xs=[X0+.2,X0+4.9,X0+9.6];for(let i=0;i<2;i++)wall((xs[i]+xs[i+1])/2,Z0+.25,xs[i+1]-xs[i]-.5,.36);for(const x of xs.slice(1))pier(x,Z0+.25)}
    k.smudge(PZ,X0+.6,.9,14,.18,0);

    /* the araguaney: a short pale trunk, boughs that open like a hand, and bare boughs on the side of the rails where the macaws sit */
    const TX_=-8.3,TZ_=-6.2,P=a=>[TX_+a[0],FL+a[1],TZ_+a[2]],bark=L('#6a6056',.85),masses=[],perch=[];
    lathe(pb,[[FL-.02,1.25],[FL+.07,1.25],[FL+.07,1.10],[FL+.01,1.10]],20,IR,{x:TX_,z:TZ_});lathe(pb,[[FL+.012,1.10,.5],[FL+.014,0,.5]],20,L('#2a2018',.8),{x:TX_,z:TZ_});
    {lathe(pb,[[FL,.38],[FL+.10,.29],[FL+.35,.225],[FL+.8,.195]],12,bark,{x:TX_,z:TZ_,k:.9});
      pb.pipe([P([0,.75,0]),P([.09,1.5,.04]),P([-.05,2.3,-.03]),P([.04,3.0,.05])],t=>.195-.045*t,12,bark);
      const limb=(from,dir,len,r,sides,rise,n=3)=>{const pts=[v3(...from)],d=v3(...dir).normalize();
        for(let i=1;i<=n;i++){d.y+=rise;d.x+=rr(-.14,.14);d.z+=rr(-.14,.14);d.normalize();pts.push(pts[i-1].clone().addScaledVector(d,len/n))}
        pb.pipe(pts.map(p=>P([p.x,p.y,p.z])),t=>r*(1-.6*t),sides,bark);return pts};
      for(let i=0;i<6;i++){const a=i*TAU/6+.4+rr(-.2,.2),m=limb([0,2.8+rr(-.1,.25),0],[Math.cos(a),.62,Math.sin(a)],rr(3.0,3.5),.125,8,.10);
        masses.push({c:m[3],r:1.25,n:13});
        for(let j=1;j<=3;j++)for(let q=0;q<2;q++){const be=a+(q?1:-1)*rr(.6,1.2),t=limb([m[j].x,m[j].y,m[j].z],[Math.cos(be),rr(.45,.9),Math.sin(be)],rr(1.0,1.6),.045,5,.02,2);masses.push({c:t[2],r:.72,n:5})}}
      const top=limb([0,2.95,0],[.05,1,.03],3.3,.11,8,0);masses.push({c:top[3],r:1.3,n:13},{c:top[2],r:1.0,n:7});
      // bare boughs: [direction round the trunk (0 is towards the rails, a quarter turn is towards the wagon), height at the tip, reach]
      for(const[a,y,R]of[[.15,4.35,4.1],[.85,3.95,4.4],[-.55,4.9,4.4],[.45,6.2,3.9],[2.5,4.5,4.8],[-1.25,4.2,4.7]]){const c=Math.cos(a),s=Math.sin(a),A1=[c*R*.5,y-.28,s*R*.5],A2=[c*R,y+.16,s*R];
        pb.pipe([P([c*.4,3.0,s*.4]),P(A1),P(A2)],t=>.075-.04*t,6,bark);perch.push({a:loc(...P(A1)),b:loc(...P(A2))})}}
    marks.tree=loc(TX_,FL+5.2,TZ_);marks.foot=loc(TX_,FL,TZ_);
    k.smudge(PZ-TZ_,TX_,3.6,3.6,.14,0);yield;

    /* the bench: two cast ends, slats for the seat and the back. It looks at the mountain, with its back to the wagon */
    {const bx=-6.2,bz=-9.6,wd=1.9,end=[[-.30,0],[-.26,.40],[-.30,.44],[-.30,.60],[-.24,.64],[.20,.60],[.26,.50],[.30,.86],[.36,.86],[.33,.44],[.30,0],[.24,0],[.25,.36],[-.20,.38],[-.24,0]];
      pb.m.copy(base).multiply(new T.Matrix4().makeTranslation(bx,FL,bz)).multiply(new T.Matrix4().makeRotationY(-Math.PI/2));                   // its side boards stand across the lookout
      for(const e of[-wd/2+.12,wd/2-.165])pb.cut(end,e,.045,IR);
      pb.m.copy(base).multiply(new T.Matrix4().makeTranslation(bx,FL,bz));
      for(let i=0;i<5;i++)pb.box(0,.445+.004*i,-.20+i*.095,wd,.028,.075,BRAND.wood,{k:.9+.05*(i%2)});          // seat
      for(let i=0;i<4;i++)pb.box(0,.56+i*.085,.275+i*.012,wd,.065,.026,BRAND.wood,{k:.95+.05*(i%2),rx:-.14});   // back
      pb.box(0,.20,.02,wd-.3,.03,.03,IR);pb.m.copy(base);marks.bench=loc(bx,FL+.5,bz);
      k.smudge(PZ-bz,bx,1.3,.6,.2,0)}

    /* the street lamp: a foot, a tapered shaft, a collar, and a globe under a cap */
    const LX=-6.4,LZ=-2.6,LH=3.45;
    {lathe(pb,[[FL,.20],[FL+.10,.20],[FL+.14,.15],[FL+.52,.115],[FL+.60,.085],[FL+.70,.070]],14,IR,{x:LX,z:LZ});
      pb.tube([LX,FL+.7,LZ],[LX,FL+LH-.42,LZ],.070,.052,14,IR);lathe(pb,[[FL+LH-.46,.052],[FL+LH-.42,.085],[FL+LH-.36,.085],[FL+LH-.30,.05]],14,IR,{x:LX,z:LZ});
      lathe(pb,[[FL+LH-.30,.05],[FL+LH-.26,.11],[FL+LH-.23,.12]],14,IR,{x:LX,z:LZ});
      lathe(pb,[[FL+LH-.23,.115,.9],[FL+LH-.12,.185,1.25],[FL+LH+.02,.20,1.35],[FL+LH+.15,.165,1.1],[FL+LH+.22,.10,.8]],18,BRAND.light.map(v=>v*2.2),{x:LX,z:LZ,e:.75,metal:-1});
      lathe(pb,[[FL+LH+.21,.125],[FL+LH+.25,.19],[FL+LH+.29,.17],[FL+LH+.36,.06],[FL+LH+.44,.03],[FL+LH+.47,0]],14,IR,{x:LX,z:LZ});
      k.lamp(loc(LX,FL+LH,LZ),5.0,1.9,BRAND.light,.7);k.smudge(PZ-LZ,LX,.5,.5,.18,0);marks.lamp=loc(LX,FL+LH,LZ)}

    /* the flag: a great one on a tall mast, down on the shelf by the motorway, so that it flies between the tree and the hotel at both rests */
    const fp=new Bench, FM=W(-.067,190), FB=lie(...unchart(FM.x-O.x,O.z-FM.z)), FTOP=36.6, FW=15, FT=10;fp.m.makeTranslation(FM.x,0,FM.z);fp.vary=0;
    {const mw=L('#dedcd4',.8);fp.box(0,FB+.6,0,5,1.6,5,ST,{k:.8,mat:'stone'});lathe(fp,[[FB+1.4,.9],[FB+2.2,.62],[FB+3,.42]],16,IR);
      fp.tube([0,FB+1.4,0],[0,FTOP,0],.36,.17,14,mw,{metal:.2,e:-.16});lathe(fp,[[FTOP,.17],[FTOP+.1,.36],[FTOP+.5,.55],[FTOP+.9,.40],[FTOP+1.05,0]],14,L('#e0b040'),{metal:.5,e:-.3});
      const p=v3(FM.x,FB+2,FM.z+3);k.glow(p,4,[1,.93,.8],.5*Math.exp(.006*190));marks.flag=v3(FM.x+FW/2,FTOP-FT/2,FM.z)}
    k.put(fp);k.put(pb);yield;

    /* ---- cloth and leaves share one material: the flag (drawn on a canvas, flying down the wind), the blossom, the grass.
            Blossom is shaded as one round crown, not as many small balls, and keeps a little light of its own in the dusk ---- */
    const flagT=k.canvas(1536,1024,(x,w,h)=>{const b=h/3;x.fillStyle='#FFCC00';x.fillRect(0,0,w,b+1);x.fillStyle='#00247D';x.fillRect(0,b,w,b+1);x.fillStyle='#CF142B';x.fillRect(0,2*b,w,h-2*b);
      x.fillStyle='#FFFFFF';const cx=w/2,cy=h*.70,R=h*.30,ro=h*.0445,ri=ro*.382;                   // eight stars on an arc, each turned to point away from its centre
      for(let i=0;i<8;i++){const a=(-70+i*20)*Math.PI/180;x.save();x.translate(cx+R*Math.sin(a),cy-R*Math.cos(a));x.rotate(a);x.beginPath();
        for(let j=0;j<10;j++){const r=j%2?ri:ro,t=j*Math.PI/5;x.lineTo(r*Math.sin(t),-r*Math.cos(t))}x.closePath();x.fill();x.restore()}});
    const FLY=[.975,.222];                                                                             // the way the flag flies: nearly square to the eye
    const leaf=k.material({tex:flagT,thin:.45,uniforms:{uFly:FLY},
      wind:`if(v>.5){float ph=sway*7.4-uT*2.6+w.y*.22,q2=ph*1.9+1.7+uT*.7,a1=sin(ph),a2=sin(q2),amp=(.12+.88*sway)*min(1.,sway*6.)*(.74+.20*sin(uT*.5+1.));
          vec3 al=vec3(uFly.x,0.,uFly.y),pr=vec3(-al.z,0.,al.x);
          w.xyz+=pr*(a1*.9+a2*.35)*amp+vec3(0.,-.55*sway*sway-.14*amp*a2,0.)-al*.35*sway*sway;
          n=normalize(pr-al*(cos(ph)*.9+cos(q2)*.66)*amp*.85);}
        else w.xyz+=gust(w.xyz,seed)*sway*.42;`});
    {const cl=new Bench;cl.own();cl.vary=0;
      cl.sheet((i,j)=>[FM.x+FLY[0]*(.3+i*FW),FTOP-.5-FT+j*FT,FM.z+FLY[1]*(.3+i*FW)],26,12,[1,1,1],{uv:[0,0,1,1],sway:(i,j)=>i,v:(i,j)=>1,e:-.66});
      k.put(cl,leaf,{shadow:false,crease:false})}
    yield;
    // blossom: a full, darker heart at the end of every bough, and all over it open flowers, golden on top and deeper underneath; a little light of its own in the dusk
    const seats=[];                                                                                     // where each macaw sits
    for(const t of perch)for(const f of[.55,.82])seats.push(t.a.clone().lerp(t.b,f));
    {const HI=L('#ffd11a'),LO=L('#c9780c',.9),bl=new Bench,bh=new Bench;for(const q of[bl,bh]){q.m.copy(base);q.dry=-.20}
      const heads=[];masses.forEach(m=>{const c=v3(TX_+m.c.x,FL+m.c.y,TZ_+m.c.z),p=loc(c.x,c.y,c.z);let r=m.r*(m.r>1?.98:1.14);for(const q of seats)r=Math.min(r,q.distanceTo(p)*1.05-.15);
        if(r<.45||heads.some(q=>q.c.distanceTo(c)<(q.r+r)*.40))return;heads.push({c,r,h:r*.74})});
      const mid=v3(TX_,FL+4.2,TZ_),dir=v3(),e1=v3(),e2=v3(),nn=v3(),A=v3(),B=v3();
      for(const{c,r,h}of heads){
        bh.leaves(c.x,c.y,c.z,r*.80,L('#d3a013',.9),{col2:L('#8c6408',.9),h:h*.80,lumps:1,n:0,sides:8,rings:4,k:.95+.1*rnd()});
        const n=Math.round(112*r*r+14);for(let i=0;i<n;i++){const y=1-2*(i+.5)/n,a=i*2.39996+rnd()*.5,l=Math.sqrt(1-y*y);dir.set(Math.cos(a)*l,y,Math.sin(a)*l);
          const d=.94+.20*rnd(),p=v3(c.x+dir.x*r*d,c.y+dir.y*h*d,c.z+dir.z*r*d);if(heads.some(q=>q.c!==c&&Math.hypot(p.x-q.c.x,(p.y-q.c.y)*q.r/q.h,p.z-q.c.z)<q.r*.84))continue;
          dir.x+=rr(-.35,.35);dir.y+=rr(-.2,.4);dir.z+=rr(-.35,.35);dir.normalize();e1.set(-dir.z,.001,dir.x).normalize();e2.crossVectors(dir,e1);
          nn.copy(dir).multiplyScalar(.55).add(A.copy(p).sub(mid).normalize().multiplyScalar(.6));nn.y+=.18;nn.normalize();
          const up=clamp((p.y-FL-3.0)/3.6)*.6+clamp(.5+.5*(p.y-c.y)/h)*.4,cl=mix(LO,HI,up).map(q=>q*rr(.84,1.14)),R=rr(.13,.19),o={mat:'leaf',ao:.55+.45*up,sway:.5+.4*rnd(),v:rnd()},t0=rnd()*3;
          const tip=(t,k_,lift)=>p.clone().addScaledVector(e1,Math.cos(t)*R*k_).addScaledVector(e2,Math.sin(t)*R*k_).addScaledVector(dir,lift*R);
          for(let j=0;j<4;j++){const t=t0+j*TAU/4;bl.tri(p,tip(t-.52,1,.42),tip(t+.52,1,.30),j%2?cl:cl.map(q=>q*.90),o,nn,nn,nn)}}}
      k.put(bh,k.foliage);k.put(bl,k.foliage,{shadow:false,crease:false});                    // the hearts alone throw the shadow: three passes less over ten thousand petals
      // what has fallen lies under it: petals on the paving
      const pet=new Bench;pet.own();pet.vary=0;pet.quad(v3(-.07,0,0),v3(0,0,.045),v3(.07,0,0),v3(0,0,-.045),[1,1,1]);
      const fl=[];for(let i=0;i<230;i++){const a=rnd()*TAU,d=Math.sqrt(rnd())*4.6,x=TX_+Math.cos(a)*d,z=TZ_+Math.sin(a)*d;if(x<X0+.5||x>X1-.1||z<Z0+.5)continue;fl.push({p:loc(x,FL+.012,z),turn:rnd()*6,k:rr(.7,1.5),col:HI.map(v=>v*rr(.6,.9))})}
      k.scatter(pet,fl,leaf,{shadow:false,crease:false});
      /* chaguaramos, the royal palms of the city's avenues, on the rising ground across the rails: a pale trunk, a smooth green neck, a round head of feathers */
      const pm=new Bench;pm.own();pm.vary=0;const TR=L('#b9b2a4',.8),NK=L('#5f8f3c',.8),F1=L('#5c8a3a',.9),F2=L('#23431f',.9);
      pm.tube([0,-.4,0],[0,3.4,0],.30,.25,9,TR,{exact:true,cap:false,ao:.8});pm.tube([0,3.4,0],[0,8.2,0],.25,.17,9,TR,{exact:true,cap:false});pm.tube([0,8.2,0],[0,9.6,0],.21,.10,9,NK,{exact:true,cap:false});
      for(let i=0;i<13;i++){const a=i*2.4+.3,ri=i/12,up0=1.25-1.45*ri,len=2.9+.35*Math.sin(i*2.1),c=Math.cos(a),sn=Math.sin(a),P=[],n_=5;let r=0,y=9.5,e=up0;
        for(let j=0;j<=n_;j++){P.push([r,y]);r+=Math.cos(e)*len/n_;y+=Math.sin(e)*len/n_;e-=.42}
        for(let j=0;j<n_;j++)for(const q of[-1,1]){const wd=t=>(.60-.22*ri)*Math.sin(Math.PI*Math.min(1,.12+t*.92)),w0=wd(j/n_),w1=wd((j+1)/n_),pt=(k_,w)=>v3(c*P[k_][0]-sn*q*w,P[k_][1]-w*.55,sn*P[k_][0]+c*q*w),u=v3(-sn*q*.5+c*.2,.8,c*q*.5+sn*.2).normalize(),t0=pt(j,0),t1=pt(j+1,0),o0=pt(j,w0),o1=pt(j+1,w1);
          const o_={sway:(x,yy,z)=>.25+.7*Math.hypot(x,z)/3,v:rnd()},cc=j<2?F1:mix(F1,F2,.35);pm.tri(t0,t1,o1,cc,o_,u,u,u);pm.tri(t0,o1,o0,mix(cc,F2,.4),o_,u,u,u)}}
      const pl=[];for(const[be,d,z]of[[.352,128,1.0],[.395,121,1.07],[.436,113,1.0],[.474,106,1.06],[.515,98,.98]]){const X=d*Math.sin(be),Z=d*Math.cos(be),[s_,u_]=unchart(X,Z);pl.push({p:XZ(X,Z,k.ground(s_,u_)),k:z,turn:rnd()*6,seed:rnd(),lean:rr(-.02,.02)})}
      k.scatter(pm,pl,k.foliage,{shadow:false,crease:false});
      /* trinitarias, the magenta bushes that hang over every garden wall in the city, along the same slope */
      const tn=new Bench;tn.own();tn.vary=0;tn.dry=-.10;tn.leaves(0,.34,0,1.08,L('#3f6a30',.8),{col2:L('#16281a',.8),h:.72,lumps:3,n:70,sides:7,rings:4,leaf:.15});
      tn.dry=-.22;tn.leaves(0,.50,0,1.16,L('#d4308c',.9),{core:false,col2:L('#8c1a62',.9),h:.84,lumps:3,n:230,leaf:.13});
      const bs=[];for(const[s_,u_,z]of[[112,8.6,.85],[115.5,11.2,1.25],[121,13.6,1.0],[127,17.5,1.3],[134,19,1.05],[141,24,1.35],[150,27,1.2]])bs.push({s:s_,u:u_,y:-.1,k:z,turn:rnd()*6,seed:rnd(),col:[1,rr(.8,1.2),rr(.9,1.1)]});
      for(const[be,d,z]of[[.315,84,1.25],[.355,78,.95],[.445,70,1.3]]){const X=d*Math.sin(be),Z=d*Math.cos(be);bs.push({p:XZ(X,Z,k.ground(...unchart(X,Z))-.1),k:z,turn:rnd()*6,seed:rnd()})}
      k.scatter(tn,bs,k.foliage,{shadow:false,crease:false});}
    yield;
    // grass on the verges and the brow: tufts of fine blades that lean with the wind
    {const tuft=new Bench;tuft.own();tuft.vary=0;const g0=L('#2f5a2a',.8),g1=L('#86a348',.9);
      for(let i=0;i<7;i++){const a=i*.9+rr(-.3,.3),r=rr(.02,.10),h=rr(.16,.36),bx=Math.cos(a)*r,bz=Math.sin(a)*r,tx=Math.cos(a)*(r+h*.5),tz=Math.sin(a)*(r+h*.5),px=-Math.sin(a)*.016,pz=Math.cos(a)*.016;
        tuft.tri(v3(bx-px,0,bz-pz),v3(bx+px,0,bz+pz),v3(tx,h,tz),(x,y)=>y>.1?g1:g0,{sway:(x,y)=>y>.1?1:0})}
      const sp=[],paved=(s,u)=>s>105.6&&s<134.6&&u<-4&&u>-15.8;
      for(let i=0;i<1300&&sp.length<560;i++){const s=rr(77,160),side=rnd()<.52?-1:1,u=side*(2.3+Math.pow(rnd(),1.7)*(side<0?15:12));if(paved(s,u)||(side<0&&-u>brow(s)+4))continue;
        sp.push({s,u,turn:rnd()*6,k:rr(.7,1.35),seed:rnd(),col:[rr(.8,1.15),rr(.85,1.1),rr(.7,1)]})}
      k.scatter(tuft,sp,leaf,{shadow:false,crease:false});}
    yield;

    /* ---- macaws, blue and yellow. One body in two poses: folded on a bough, and flying. They leave in pairs, cross the rails ahead of the train,
            go round it and come home to the tree across its bows ---- */
    const fly={value:0};
    {const pos=[],fl=[],nor=[],c1=[],c2=[],aw=[];
      const BLUE=L('#1c66cc'),DEEP=L('#103c98'),TURQ=L('#2c93d2'),YEL=L('#f6b90c'),OLIVE=L('#b08a14'),GRN=L('#4e9c3c'),WHT=L('#ece8dc'),BLK=L('#141416');
      const emit=q=>{pos.push(...q.p);fl.push(...q.f);nor.push(...q.n);c1.push(...q.a);c2.push(...q.b);aw.push(q.w||0)};
      const tri3=(A,B,D)=>{const e=[B.f[0]-A.f[0],B.f[1]-A.f[1],B.f[2]-A.f[2]],g=[D.f[0]-A.f[0],D.f[1]-A.f[1],D.f[2]-A.f[2]],c=[e[1]*g[2]-e[2]*g[1],e[2]*g[0]-e[0]*g[2],e[0]*g[1]-e[1]*g[0]];
        const s=c[0]*(A.n[0]+B.n[0]+D.n[0])+c[1]*(A.n[1]+B.n[1]+D.n[1])+c[2]*(A.n[2]+B.n[2]+D.n[2]);for(const q of s<0?[A,D,B]:[A,B,D])emit(q)};   // the front of a face is the side its normals look to
      const quad3=(A,B,D,E)=>{tri3(A,B,D);tri3(A,D,E)};
      // body: rings along the spine. Forward is -z
      const ring=[[-.240,.004,-.036],[-.195,.030,-.004],[-.150,.054,.012],[-.085,.052,.008],[.0,.074,0],[.12,.067,-.005],[.23,.042,0],[.305,.022,.002]],K=10;
      const inkOf=(j,sn)=>j<2?BLK:j===2?(sn>.38?GRN:sn>-.5?WHT:BLK):j===3?(sn>-.12?BLUE:sn>-.6?YEL:BLK):j>5?(sn>-.1?TURQ:YEL):(sn>-.08?BLUE:YEL);
      const vert=(j,i)=>{const[z,r,y0]=ring[j],a=i/K*TAU,cs_=Math.cos(a),sn=Math.sin(a),p=[r*cs_,y0+r*sn*1.06,z],a_=ring[Math.max(0,j-1)],b_=ring[Math.min(ring.length-1,j+1)],sl=-(b_[1]-a_[1])/(b_[0]-a_[0]),l=Math.hypot(1,sl);
        const ink=inkOf(j,sn);return{p,f:p,n:[cs_/l,sn/l,sl/l],a:ink,b:ink,w:0}};
      for(let j=0;j<ring.length-1;j++)for(let i=0;i<K;i++)quad3(vert(j,i),vert(j,i+1),vert(j+1,i+1),vert(j+1,i));
      // tail: a long tapered blade with a low ridge, blue above and yellow beneath
      {const st=[[.27,.040,.004],[.50,.034,-.008],[.80,.006,-.022]],up=[0,1,0],tv=(i,e)=>{const[z,w,y]=st[i],p=[e*w,y+(e?0:.012),z],t=i/2;return{p,f:p,n:up,a:mix(BLUE,DEEP,t),b:mix(YEL,OLIVE,t),w:0}};
        for(let i=0;i<2;i++)for(const e of[-1,1])quad3(tv(i,0),tv(i,e),tv(i+1,e),tv(i+1,0))}
      // wings: flying they reach out, folded they lie along the flank with the leading edge low
      {const xs=[.058,.22,.40,.57],le=[-.078,-.108,-.072,.035],te=[.170,.165,.128,.090],ys=[.036,.042,.036,.03],top=[TURQ,BLUE,DEEP],und=[YEL,YEL.map(v=>v*.9),OLIVE];
        for(const q of[-1,1]){const wv=(i,c)=>{const z=le[i]+(te[i]-le[i])*[0,.42,1][c];
            return{f:[q*xs[i],ys[i],z],p:[q*(.064-.010*i/3+.005*c),-.040+.046*c,-.035+.126*i],n:[0,1,0],a:mix(top[c],DEEP,i===3?.5:0),b:und[c],w:q*(xs[i]-xs[0]+.003)}};
          for(let i=0;i<3;i++)for(let c=0;c<2;c++)quad3(wv(i,c),wv(i+1,c),wv(i+1,c+1),wv(i,c+1))}}
      const g=new T.InstancedBufferGeometry();for(const[n,a,z]of[['position',pos,3],['aFly',fl,3],['normal',nor,3],['color',c1,3],['aUnder',c2,3],['aW',aw,1]])g.setAttribute(n,new T.Float32BufferAttribute(a,z));
      /* who sits where, and the round each pair flies: [bough, the far point of the round (metres along the rails, to the right), its half-width (the sign says which way it turns),
         seconds in the air, seconds from one leaving to the next, the wait before the first]. A pair without a round stays */
      const rounds=[[0,[134,-6],-7,11.5,24,0],[1,[150,-11],-8,13,31,1.2],[2,[162,-30],12,14,36,5.5],[3,[146,-24],-9,15,43,9],[4],[5]];
      const ip=[],im=[],ih=[];
      rounds.forEach(([bi,Q,ry,dur,per,wait])=>{const t=perch[bi],dx=t.b.x-t.a.x,dz=t.b.z-t.a.z,yawT=Math.atan2(dx,-dz);
        for(let q=0;q<2;q++){const p=seats[bi*2+q];let ang=0,rx=1;if(Q){const far_=k.at(Q[0],Q[1],0),ex=far_.x-p.x,ez=far_.z-p.z;ang=Math.atan2(ez,ex);rx=Math.hypot(ex,ez)/2}
          ip.push(p.x,p.y+.125,p.z,1.15+.05*q);im.push(rnd(),Q?wait+q*.38:1e9,yawT+q*Math.PI+rr(-.45,.45),per||1);ih.push(ang,rx,(ry||1)*(1+.06*q),dur||1)}});
      marks.macaws=seats[0].clone();
      g.setAttribute('iPos',new T.InstancedBufferAttribute(new Float32Array(ip),4));g.setAttribute('iMix',new T.InstancedBufferAttribute(new Float32Array(im),4));g.setAttribute('iPath',new T.InstancedBufferAttribute(new Float32Array(ih),4));g.instanceCount=ip.length/4;
      const m=new T.Mesh(g,k.mat(`
        attribute vec3 aFly,color,aUnder; attribute float aW; attribute vec4 iPos,iMix,iPath; uniform float uFlight,uT; varying vec3 vW,vN,vC,vC2;
        void main(){
          float Tm=uFlight-iMix.y, tau=Tm>0.?clamp(mod(Tm,iMix.w)/iPath.w,0.,1.):0.;
          float u=mix(tau,tau*tau*(3.-2.*tau),.6), th=6.28318*u, m=smoothstep(0.,.045,tau)*(1.-smoothstep(.955,1.,tau));
          float hand=sign(iPath.z), rx=iPath.y, ry=abs(iPath.z);
          vec2 ex=vec2(cos(iPath.x),sin(iPath.x)), ey=vec2(-ex.y,ex.x)*hand;
          vec2 off=ex*rx*(1.-cos(th))+ey*ry*sin(th), tg=ex*rx*sin(th)+ey*ry*cos(th);
          float lift=(2.6+1.0*fract(iMix.x*7.))*pow(sin(th*.5),1.2)-2.2*pow(max(0.,-sin(th)),2.)-.45*exp(-pow((u-.04)/.03,2.));
          vec2 pd=vec2(sin(iMix.z),-cos(iMix.z)), d2=normalize(mix(pd,normalize(tg+1e-4),m));
          vec3 fw=vec3(d2.x,0.,d2.y), up=vec3(0.,1.,0.), rt=normalize(cross(fw,up));
          float bank=.45*m*clamp(dot(ex*rx-off,rt.xz)/8.,-1.,1.);
          vec3 r2=rt*cos(bank)-up*sin(bank), u2=up*cos(bank)+rt*sin(bank);
          vec3 a=position, b=aFly, na=normal, nb=normal; float w=abs(aW), sg=sign(aW);
          float cp=cos(1.08), sp=sin(1.08);
          a=vec3(a.x,a.y*cp-a.z*sp,a.y*sp+a.z*cp); na=vec3(na.x,na.y*cp-na.z*sp,na.y*sp+na.z*cp); if(w>0.)na=vec3(sg,.25,0.);
          a.x+=sin(uT*.9+iMix.x*30.)*.014*(a.y+.25);
          float beat=uT*19.+iMix.x*40., ang=(sin(beat-w*2.4)*.62+.10)*step(.0001,w);
          b.x-=sg*w*(1.-cos(ang)); b.y+=w*sin(ang)-sin(beat+.5)*.02; if(w>0.)nb=vec3(-sg*sin(ang),cos(ang),0.);
          vec3 l=mix(a,b,m)*iPos.w, n=normalize(mix(na,nb,m));
          vec3 wp=iPos.xyz+vec3(off.x,lift,off.y)+r2*l.x+u2*l.y-fw*l.z;
          vW=wp; vN=r2*n.x+u2*n.y-fw*n.z; vC=color; vC2=aUnder;
          gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
        }`,k.AIR+`varying vec3 vW,vN,vC,vC2;`+k.SHADE+`void main(){vec3 n=normalize(vN);if(!gl_FrontFacing)n=-n;vec3 col=gl_FrontFacing?vC:vC2;
          vec3 rd=vW-cameraPosition;float t=length(rd);rd/=t;
          gl_FragColor=vec4(hush(air(lit(vW,n,rd,col,vec2(.16,0.),0.,1.),rd,t),vW),1.);}`,{side:T.DoubleSide},{uFlight:fly}));
      m.frustumCulled=false;m.userData.tris=pos.length/9*g.instanceCount;k.add(m,{mirror:false,shadow:false});}
    yield;
    /* petals let go by the tree, in the air round the wagon as it comes near */
    const petals=k.drift({n:80,shape:'leaf',size:.026,glow:.35,col:L('#f2c21a'),col2:L('#e0a010'),vel:[.5,-.42,.28],turb:.5,box:[26,9,30],alpha:.95,amount:0});petals.amount(0);

    let on=1,F=0;
    return {update(dt,clock,ride){
      on=ride.still?1:clamp(on+dt*(ride.s>91?.16:-.6),.22,1);city.own.uOn.value=on;      // the windows come on as the wagon arrives
      for(let i=0;i<cl.length;i++){const g=cl[i];cabAt(i,clock,g.p);const d=g.p.distanceTo(O);g.size=Math.max(2,d*.0024);const c=.5*Math.exp(.006*d);g.c[0]=c;g.c[1]=c*.72;g.c[2]=c*.40}
      if(ride.still)F=ride.s>92?Math.max(0,clock-9.45):0;else if(ride.s>84)F+=dt;else if(ride.cover>.5)F=0; // the first pair leaves as the wagon comes out to the lookout; in a held frame the clock chooses the moment
      fly.value=F;petals.amount(ride.still?(ride.s>92?.4:.15):smooth((ride.s-80)/16)*(.30+.55*ride.rush));
    }};
  }
});
