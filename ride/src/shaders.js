/* ---------- Light and air: one sky, one fog, one set of lamps for everything that is drawn ---------- */
const AIR=/* glsl */`
precision highp float; precision highp sampler2DShadow;
uniform float uT,uStar,uHaze,uMist,uNight,uBase,uCl,uShore,uCrust;
uniform vec3 uSun,uSunCol,uZen,uMid,uHor,uGlow,uAmb,uBounce,uCloud;
uniform sampler2D uN;
uniform vec3 uLP[6]; uniform vec3 uLC[6];
uniform vec4 uDisc;                                            // sun or moon: cos of the rim, cos of the edge, 1/radius, moon
uniform float uDiscK;
uniform sampler2D uHzT; uniform vec2 uHzA; uniform vec4 uHzC[4]; uniform vec4 uHzL[4]; uniform vec4 uHzS[4]; uniform vec3 uHzG; // own horizon
uniform float uVeil,uVeil0,uVeilK,uVeilS,uVeilA,uVeilY; uniform vec3 uVeilC,uVeilW,uVeilF; // the passage between two places
uniform sampler2DShadow uShT,uShU; uniform mat4 uShM,uShN; uniform float uShK,uShB,uShP; uniform vec4 uShQ; // shadows of the sun or moon: near map, far map and their matrices; strength, depth bias, 1 while a map is being drawn; 1/size of the maps, metres to a grain of each
float hash(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
vec3 skyBase(vec3 d){
  float h=max(d.y,0.);
  vec3 c=mix(uHor,uMid,smoothstep(0.,.17,h));
  c=mix(c,uZen,smoothstep(.09,.55,h));
  float s=max(dot(d,uSun),0.), az=max(dot(normalize(d.xz+1e-5),normalize(uSun.xz)),0.);
  c+=uGlow*(.20*pow(s,9.)+.5*pow(s,70.)+.34*pow(az,6.)*exp(-h*12.));
  return c;
}
uniform vec4 uW; uniform float uWk,uWs; uniform vec2 uInv; // where the words are: nothing thin or tall crosses them
float words(){vec2 q=(gl_FragCoord.xy*uInv-uW.xy)/uW.zw;return 1.-smoothstep(.72,1.12,max(abs(q.x),abs(q.y)));}
float puff(vec2 p){return texture2D(uN,p).b*.55+texture2D(uN,p*2.3+.31).b*.29+texture2D(uN,p*5.1+.7).b*.16;}
// inside a passage: a moving, nearly even bank, warm round the lantern
float veilOf(float t){return uVeilK>0.?1.-exp(-uVeil*max(0.,t-uVeil0)):0.;}
// thin along the ground, so that the rails lead a few metres into it; thick over it, so that nothing standing shows through
float veilAt(vec3 rd,float t){if(uVeilK<=0.)return 0.;float h=cameraPosition.y+rd.y*t-uVeilY;return 1.-exp(-uVeil*mix(.42,2.4,smoothstep(.2,1.,h))*max(0.,t-uVeil0));}
vec3 veilCol(vec3 rd){
  float a=atan(rd.x,-rd.z)-uVeilA, e=rd.y;
  float n=texture2D(uN,vec2(a*.34+uT*(.006+.05*uVeilS),e*(.55-.40*uVeilS)-uT*.004)).b*.62+texture2D(uN,vec2(a*.95-uT*.011+uT*.09*uVeilS,e*(1.5-1.2*uVeilS)+.3)).b*.38;
  float h=max(dot(rd,normalize(uLP[0]-cameraPosition)),0.);
  return uVeilC*(.70+.60*n)*(1.+.35*e)+uVeilW*(.05*pow(h,5.)+.22*pow(h,42.)+.5*pow(h,420.));
}
vec3 sky(vec3 d){
  vec3 c=skyBase(d);
  float h=max(d.y,0.);
  // thin evening cloud, lit from below on the sun side
  float den=0.;
  if(uCl>.01){
  vec2 q=d.xz/(h+.16); q=vec2(q.x*.066+q.y*.02,q.y*.105-q.x*.03)+vec2(uT*.00042,.13);
  vec2 wv=texture2D(uN,q*.8+.17).rg-.5; vec2 e=q+wv*.05;
  vec2 to=normalize(vec2(uSun.x*.066+uSun.z*.02,uSun.z*.105-uSun.x*.03))*.020;
  float bank=texture2D(uN,e*.62+.06).b, n=puff(e), n2=puff(e+to);
  float flake=smoothstep(.02,.42,texture2D(uN,e*1.25+wv*.10).a);           // the rippled, fish-scale part of the bank
  float body=n*.72+bank*.42+(flake-.55)*.15*smoothstep(.10,.30,h)+(uCl-1.)*.20;
  den=smoothstep(.55,.80,body)*smoothstep(.012,.10,h)*min(1.,uCl*4.);
  float s=max(dot(d,uSun),0.), edge=clamp(.42+(n-n2)*4.6,0.,1.);
  float thick=smoothstep(.62,.98,body);
  vec3 lit=uCloud*(.55+.75*edge)+uGlow*(.05+.75*pow(s,6.))*(.35+.9*edge);
  vec3 dim=mix(uMid,uZen,.62)*.80+uCloud*.10;
  lit*=1.-.42*smoothstep(.13,.34,h);
  c=mix(c,mix(lit,dim,thick*(.92-.55*edge)),den*.86*(1.-.86*clamp(uStar,0.,1.)));
  }
  // sun, warmer towards its lower edge, veiled where cloud passes; or the moon
  float sd=dot(d,uSun); if(uDiscK>0.&&sd>uDisc.x-.001&&uSun.y>-.06){
    if(uDisc.w<.5){float low=clamp((d.y-uSun.y)*uDisc.z*1.0188,-1.,1.);
    c+=uDiscK*uSunCol*mix(vec3(2.5,1.75,1.0),vec3(3.4,3.5,3.4),low*.5+.5)*smoothstep(uDisc.x,uDisc.y,sd)*smoothstep(-.012,.004,d.y)*(1.-.80*den);}
    else{vec3 r=normalize(cross(vec3(0.,1.,0.),uSun)),u=cross(uSun,r); vec2 m=vec2(dot(d,r),dot(d,u))*uDisc.z;
    float sea=smoothstep(.42,.68,texture2D(uN,m*.13+vec2(.31,.62)).b*.75+texture2D(uN,m*.31+.2).b*.25);
    float on=smoothstep(uDisc.x,uDisc.y,sd); c=mix(c,c*.3+uDiscK*uSunCol*vec3(3.1,3.0,2.8)*(1.-.42*sea)*(1.-.25*dot(m,m)),on*(1.-.8*den));}}
  // stars and a faint band
  if(uStar>.001){
    float dark=smoothstep(.0,.15,h)*uStar*(1.-den*.8)*(1.-.88*uWk*words());
    float b=dot(d,vec3(-.697,-.709,-.106)), along=atan(dot(d,vec3(.703,-.705,.098)),dot(d,vec3(.144,.006,-.99))); float mw=exp(-b*b*26.);
    vec3 p=d*96., id=floor(p), f=fract(p)-.5; float r=hash(id);
    vec3 j=vec3(hash(id+7.1),hash(id+3.7),hash(id+9.2))-.5;
    float l=length(f-j*.6), tw=.75+.25*sin(uT*1.7+r*90.);
    c+=vec3(.95,.97,1.)*smoothstep(.115,.0,l)*step(.84-.26*mw,r)*(.05+pow(fract(r*57.),4.))*4.2*tw*dark;
    p=d*42.;id=floor(p);f=fract(p)-.5;r=hash(id+21.);j=vec3(hash(id+1.1),hash(id+2.7),hash(id+5.2))-.5;l=length(f-j*.6);
    c+=mix(vec3(1.,.86,.7),vec3(.8,.92,1.),fract(r*91.))*smoothstep(.062,.0,l)*step(.94,r)*(.6+3.*fract(r*131.))*1.5*dark;
    if(mw>.02){
      p=d*205.;id=floor(p);f=fract(p)-.5;r=hash(id+5.);j=vec3(hash(id+4.3),hash(id+8.9),hash(id+6.1))-.5;c+=vec3(.80,.90,1.)*smoothstep(.30,.0,length(f-j*.7))*step(.86-.10*mw,r)*(.12+.88*pow(fract(r*77.),2.))*.60*mw*dark;
      float m1=puff(vec2(along*.42,b*.50+.1)), m2=puff(vec2(along*1.15+.3,b*1.5+.4));
      float lane=exp(-pow((b+.02+.34*(m1-.5))/.085,2.))*smoothstep(.34,.66,m2);
      float band=mw*(.55+1.5*(m1-.5)+.9*(m2-.5))*(1.-.80*lane);
      c+=mix(vec3(.036,.058,.090),vec3(.092,.084,.086),exp(-b*b*70.)*smoothstep(.30,.70,m1))*max(band,0.)*1.15*dark;
    }
  }
  // far shore
  float a=atan(d.x,-d.z);
  if(uShore>.5&&uShore<1.5){
    float r1=.006+.026*texture2D(uN,vec2(a*.21,.37)).b*smoothstep(.3,.7,texture2D(uN,vec2(a*.06+.2,.77)).b+.12), r2=.002+.013*texture2D(uN,vec2(a*.55+.3,.12)).b;
    vec3 hz=skyBase(normalize(vec3(d.x,.012,d.z)));
    c=mix(c,mix(hz,uZen*.8+uMid*.2,.38),smoothstep(.0012,-.0012,d.y-r1));
    c=mix(c,mix(hz,uZen*.6,.55),smoothstep(.001,-.001,d.y-r2));
  }
  // a place's own horizon: up to four painted layers, farthest first
  if(uShore>1.5&&d.y<.75){
    float el=d.y/length(d.xz), dx=1./(uHzA.y*4096.); vec2 hu=vec2((a-uHzA.x)*uHzA.y,.5);
    vec4 H=texture2D(uHzT,hu), Ha=texture2D(uHzT,hu-vec2(.0012,0.)), Hb=texture2D(uHzT,hu+vec2(.0012,0.));
    vec3 hz=skyBase(normalize(vec3(d.x,.012,d.z))); float sx=sin(atan(uSun.x,-uSun.z)-a);
    for(int i=0;i<4;i++){
      float top=i==0?H.x:i==1?H.y:i==2?H.z:H.w, m=uHzC[i].a<-.5||top<-.5?0.:smoothstep(.0012,-.0010,el-top);
      if(m>0.){
      float sl=(i==0?Hb.x-Ha.x:i==1?Hb.y-Ha.y:i==2?Hb.z-Ha.z:Hb.w-Ha.w)*uHzA.y*420.;
      float fi=float(i), depth=top-el; vec4 g=textureLod(uN,vec2(a*5.+fi*.37,el*7.+a*2.),0.);
      float rel=uHzS[i].x; vec3 col=uHzC[i].rgb;
      float face=clamp(.5+((g.r-.5)*1.7+clamp(-sl,-1.,1.)*.45*exp(-depth*14.))*sign(sx+.001)*rel,0.,1.);
      if(uHzS[i].y>0.){float sn=smoothstep(uHzS[i].y-.02,uHzS[i].y+.035,el+(g.b-.5)*.09+(textureLod(uN,vec2(a*17.,el*23.),0.).b-.5)*.05);col=mix(col,vec3(.80,.86,.94),sn);}
      vec3 k=col*(mix(uBounce,uAmb,.75)+uSunCol*rel*face*face*1.1+uAmb*(face-.5)*rel);
      k=mix(k,hz,uHzC[i].a*(1.-.35*smoothstep(0.,.10,depth)*step(.02,top)));
      if(uHzL[i].x>0.){vec2 q=vec2(a,el)*uHzL[i].y;vec2 id=floor(q),f=fract(q)-.5;float r=hash(vec3(id,fi+3.));vec2 j=vec2(hash(vec3(id,9.)),hash(vec3(id,17.)))-.5;
        float dens=uHzL[i].x*smoothstep(.0,.004,depth)*mix(1.,smoothstep(.35,.62,textureLod(uN,vec2(a*2.2,el*4.),0.).b)*1.6,uHzL[i].w);
        k+=uHzG*uHzL[i].z*step(1.-dens,r)*smoothstep(.42,.10,length(f-j*.5))*(.45+.9*fract(r*71.))*(.86+.14*sin(uT*(1.+r*3.)+r*60.))*(.2+.8*uNight);}
      c=mix(c,k,m);
      }
    }
  }
  if(uVeilK>0.)c=mix(c,veilCol(d),veilOf(620.));
  return c;
}
float fogOf(vec3 ro,vec3 rd,float t){
  float a=max(ro.y-uBase,0.)*.62, b=max(ro.y+rd.y*t-uBase,0.)*.62;
  float e=b-a, m=abs(e)<1e-3?exp(-a):(exp(-a)-exp(-b))/e;
  float c=max(t-34.,0.); c=c*c/(c+52.);                          // haze is for depth: the first sixty metres stand in clear air
  return 1.-exp(-c*uHaze-mix(c,t,.22)*uMist*m);
}
vec3 fogCol(vec3 rd){return skyBase(normalize(vec3(rd.x,abs(rd.y)*.5+.012,rd.z)));}
// everything that is drawn ends with this: the air between the eye and the thing
vec3 air(vec3 c,vec3 rd,float t){
  c=mix(c,fogCol(rd),fogOf(cameraPosition,rd,t));
  return uVeilK>0.?mix(c,veilCol(rd),veilAt(rd,t)):c;
}
vec3 lamps(vec3 p,vec3 n){
  vec3 c=vec3(0.);
  for(int i=0;i<6;i++){vec3 l=uLP[i]-p;float d2=dot(l,l);c+=uLC[i]*max(0.,dot(n,l)/sqrt(d2)*.75+.25)/(1.+d2*.55);}
  return c;
}
// lamps seen in something wet: long soft streaks towards the eye
vec3 lampShine(vec3 p,vec3 r){
  vec3 c=vec3(0.);
  for(int i=0;i<6;i++){vec3 l=uLP[i]-p;float d2=dot(l,l);vec3 q=normalize(l);float side=dot(cross(r,vec3(0.,1.,0.)),q),up=dot(r,q);c+=uLC[i]*step(0.,up)*exp(-side*side*60.)*pow(max(up,0.),7.)/(1.+d2*.10);}
  return c;
}
// 1 in the sun, 0 in shadow. Four soft readings of a map on its own grid: an even edge three grains wide, with no noise to crawl
float shTap(sampler2DShadow T,vec3 p,float px){vec2 o=vec2(px,-px)*.72;
  return (textureLod(T,vec3(p.xy+o.xx,p.z),0.)+textureLod(T,vec3(p.xy+o.xy,p.z),0.)+textureLod(T,vec3(p.xy+o.yx,p.z),0.)+textureLod(T,vec3(p.xy+o.yy,p.z),0.))*.25;}
float sunlit(vec3 w,vec3 n){
  if(uShK<.01)return 1.;
  float s=1.,k=0.;
  vec3 p=(uShM*vec4(w+n*uShQ.z*.9,1.)).xyz; vec2 b=min(p.xy,1.-p.xy); k=clamp(min(b.x,b.y)*14.,0.,1.)*step(p.z,1.);
  if(k>0.)s=shTap(uShT,vec3(p.xy,p.z-uShB),uShQ.x);
  if(k<1.){vec3 q=(uShN*vec4(w+n*uShQ.w*.9,1.)).xyz; b=min(q.xy,1.-q.xy); float f=clamp(min(b.x,b.y)*9.,0.,1.)*step(q.z,1.);
    float s1=1.; if(f>0.)s1=mix(1.,shTap(uShU,vec3(q.xy,q.z-uShB*2.5),uShQ.y),f); s=mix(s1,s,k);}
  return 1.-(1.-s)*uShK;
}`;

/* surface light. x: glow, metal. ao darkens the sky and the sun, never the lamps */
const SHADE=`
float gGrain=1.,gGlass=0.,gSun=1.;vec3 gSunN=vec3(0.);                                        // how much of the weathered blotch a surface keeps (the solid material sets it from the artist's hint); 1 for a pane of glass
vec3 lit(vec3 w,vec3 n,vec3 rd,vec3 col,vec2 x,float crust,float ao){
  float g=mix(.5,texture2D(uN,vec2(w.x+w.z,w.y*3.)*.23).b,gGrain), g2=mix(.5,texture2D(uN,vec2(w.x-w.z,w.y)*1.1).b,gGrain);
  vec3 a=col*(.62+.5*g+.34*g2);
  float salt=smoothstep(.62,.05,w.y+(g2-.5)*.9)*crust*uCrust;
  a=mix(a,vec3(.74,.66,.61),salt*.8);
  vec3 amb=mix(uBounce,uAmb,n.y*.5+.5);
  gSun=sunlit(w,dot(gSunN,gSunN)>0.?gSunN:n);
  vec3 L=amb*ao+uSunCol*max(0.,dot(n,uSun)*.85+.15)*ao*gSun+lamps(w,n);
  float rim=pow(1.-abs(dot(n,rd)),3.);
  vec3 c=a*L+rim*skyBase(normalize(reflect(rd,n)+vec3(0.,.02,0.)))*.13*ao;
  if(x.y>.01){vec3 r=reflect(rd,n);r.y=abs(r.y);
    if(gGlass>.5){float F=(.11+.89*pow(1.-max(dot(-rd,n),0.),4.))*(.3+.7*x.y);c=c*(1.-F)+(sky(normalize(r))*(.6+.4*ao)+lamps(w,r)*.5)*F;}   // a pane: dark within, the sky and its clouds on it
    else c=mix(c,(skyBase(r)*ao+lamps(w,r)*.6)*vec3(.92,.86,.80),x.y*(.45+.5*g));}
  c+=x.y<-.5?col*x.x*mix(.30,1.45,pow(abs(dot(n,rd)),2.2)):col*x.x;
  return c;
}
vec3 shade(vec3 w,vec3 n,vec3 col,vec2 x,float crust){
  vec3 rd=w-cameraPosition; float t=length(rd); rd/=t;
  return air(lit(w,n,rd,col,x,crust,1.),rd,t);
}
// tall things melt into the sky behind the words
vec3 hush(vec3 c,vec3 w){
  if(uWs>.01){float k=uWs*words();vec3 rd=normalize(w-cameraPosition);if(k>.01&&rd.y>.0)c=mix(c,sky(rd),k);}
  return c;
}`;

/* The one material of all solid things. An artist may add three pieces of GLSL:
   move  (vertex, before the thing is placed), wind (vertex, in world metres) and look (fragment, before the light), after (fragment, before the air). */
const solidV=(o={})=>`
attribute vec4 aN; attribute vec4 aC; attribute vec4 aO;
${o.inst?'attribute vec4 iPos; attribute vec4 iRot; attribute vec3 iCol;':''}
uniform float uT; uniform vec3 uWind;
varying vec3 vW,vN,vC; varying vec4 vX; varying vec2 vUv,vY; varying float vSeed;
// how far a loose thing is carried at this point and moment, in metres: multiply by sway
vec3 gust(vec3 p,float seed){float t=uT*(1.5+.5*seed),ph=dot(p.xz,uWind.xy)*.55+seed*17.;float a=sin(t*1.7-ph)+.5*sin(t*3.1-ph*1.9+1.3),lull=.5+.5*sin(t*.31+p.x*.05+seed*5.);
 vec3 al=vec3(uWind.x,0.,uWind.y);return(al*(.55+.45*a)+vec3(0.,.22*sin(t*2.3-ph*1.4),0.)+vec3(-al.z,0.,al.x)*.25*sin(t*1.3+ph))*uWind.z*(.45+.55*lull);}
${o.head||''}
void main(){
  vec3 p=position,n=aN.xyz,c=aC.rgb; float glow=aC.a,metal=aN.w,ao=aO.x,sway=aO.y,v=aO.z,seed=0.;
  ${o.inst?'seed=iRot.y; c*=iCol; vec3 root=iPos.xyz;':'vec3 root=vec3(0.);'}
  ${o.move||''}
  ${o.inst?`p*=iPos.w; {float q=iRot.z,cq=cos(q),sq=sin(q);p=vec3(p.x*cq-p.y*sq,p.x*sq+p.y*cq,p.z);n=vec3(n.x*cq-n.y*sq,n.x*sq+n.y*cq,n.z);}
  {float cq=cos(iRot.x),sq=sin(iRot.x);p=vec3(p.x*cq-p.z*sq,p.y,p.x*sq+p.z*cq);n=vec3(n.x*cq-n.z*sq,n.y,n.x*sq+n.z*cq);} p+=iPos.xyz;`:''}
  vec4 w=modelMatrix*vec4(p,1.); n=mat3(modelMatrix)*n;
  ${o.wind||''}
  float kHint=floor(aO.w*255.+.5),kTop=floor(kHint/32.);                  // what the surface is made of: grain 0..31, then glass, then how many hairs a decal stands off its wall
  vW=w.xyz;vN=n;vC=c;vX=vec4(glow,metal,ao,v);vUv=${o.uv?'uv':'vec2(-1.)'};vSeed=seed;vY=vec2(mod(kHint,32.)/31.,mod(kTop,2.));
  gl_Position=projectionMatrix*viewMatrix*w;
  gl_Position.z-=floor(kTop*.5)*6e-6*gl_Position.w;
}`;
const solidF=(o={})=>AIR+`
uniform float uClip; varying vec3 vW,vN,vC; varying vec4 vX; varying vec2 vUv,vY; varying float vSeed;
${o.tex?'uniform sampler2D uTex;':''}
${o.head||''}`+SHADE+`
void main(){
  if(vW.y<uClip)discard;
  ${/alpha/.test((o.look||'')+(o.head||''))?'':'if(uShP>.5){gl_FragColor=vec4(0.);return;}'}
  vec3 n=normalize(vN); ${o.noflip?'':'if(!gl_FrontFacing)n=-n;'}
  vec3 w=vW,col=vC,rd=vW-cameraPosition; float t=length(rd); rd/=t;
  float glow=vX.x,metal=vX.y,ao=vX.z,v=vX.w,seed=vSeed,alpha=1.,thin=${(o.thin||0).toFixed(3)},surf=vY.x; vec2 uv=vUv;
  ${o.tex?'if(uv.x>=0.){vec4 k=texture2D(uTex,uv,-.75);col=mix(col,pow(k.rgb,vec3(2.2)),k.a);}':''}
  ${o.look||''}
  if(uShP>.5){if(alpha<.5)discard;gl_FragColor=vec4(0.);return;}   // the sun's own view of the place wants the shape and nothing else
  gGrain=surf;gGlass=vY.y;
  float e=glow; if(e<0.){float on=.35+.65*uNight;if(gGlass>.5){on=smoothstep(.04,.5,uNight);col=mix(vec3(.014,.022,.03),col,on);}e=-e*on;}   // a lit pane is dark glass by day, and it mirrors the sky
  if(thin>0.)gSunN=uSun*4.;                                      // a thin thing is read from its sunny side, so that it does not shade itself
  vec3 c=lit(w,n,rd,col,vec2(e,metal),e>0.?0.:1.,ao);
  if(thin>0.)c+=col*uSunCol*thin*gSun*(max(0.,-dot(n,uSun))*.8+.9*pow(max(dot(rd,uSun),0.),3.));
  ${o.after||''}
  c=hush(air(c,rd,t),w);
  gl_FragColor=vec4(c,alpha);
}`;

const WATER_V=`varying vec3 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`;
const WATER_F=AIR+`
uniform sampler2D uRef; uniform mat4 uTM; uniform float uRush,uS; uniform vec3 uBrine,uFloor;
uniform vec4 uTkA,uTkB; uniform vec2 uTkR;                     // the bends of the track, where it begins and ends
uniform vec4 uWa,uWb,uWc,uWd;                                    // salt, ripple, sleepers seen under water, wake | flow x z, swell, foam | swell direction x z, 2pi/length, speed
varying vec3 vW;
float px(float s){return uTkA.x*sin(s*uTkA.y+uTkA.z)+uTkB.x*sin(s*uTkB.y+uTkB.z)-uTkA.w;}
float dx(float s){return uTkA.x*uTkA.y*cos(s*uTkA.y+uTkA.z)+uTkB.x*uTkB.y*cos(s*uTkB.y+uTkB.z);}
void main(){
  if(uShP>.5){gl_FragColor=vec4(0.);return;}                    // a picture of depths alone wants no colour
  vec3 rd=vW-cameraPosition; float t=length(rd); rd/=t;
  vec2 p=vW.xz; float s=-p.y, u=(p.x-px(s))/sqrt(1.+dx(s)*dx(s)), ds=s-uS;
  // surface: nearly still, ruffled by the wagon
  vec2 pf=p-uWb.xy*uT;
  vec2 n1=texture2D(uN,pf*.021+uT*vec2(.0021,.0013)).rg-.5, n2=texture2D(uN,pf.yx*.083-uT*vec2(.0032,.0041)).rg-.5, n3=texture2D(uN,pf*.31+uT*vec2(.012,-.009)).rg-.5;
  float near=exp(-t*.045);
  vec2 g=(n1*.055+n2*.045+n3*.05*near)*((.34-.305*min(uStar,1.))*uWa.y+1.5*uRush*uWa.w);
  float wake=uRush*exp(-abs(u)*.16)*exp(-max(ds-2.,0.)*.10)*uWa.w;
  float ph=abs(u)*3.1-ds*1.4; g+=vec2(sign(u),.55)*cos(ph-uT*5.)*wake*.055;
  float foam=0.;
  if(uWb.z>0.){ // swell rolling in from the open sea, white where it breaks
    float w1=texture2D(uN,p*.0031+uT*.0009).b, w2=texture2D(uN,p*.012).b, q=dot(p,uWc.xy)*uWc.z-uT*uWc.w+w1*9., k=sin(q);
    g+=uWc.xy*(cos(q)*.8+cos(q*2.3+w2*6.)*.35)*uWb.z*.16/(1.+t*.004);
    float cr=pow(max(k,0.),6.); foam=uWb.w*smoothstep(.55,.95,cr*(.55+.9*w2))*smoothstep(.28,.62,texture2D(uN,p*.11+uWc.xy*uT*.05).b)*(.55+.45*texture2D(uN,p*.7).a);
  }
  vec3 N=normalize(vec3(-g.x,1.,-g.y));
  vec3 R=reflect(rd,N); R.y=abs(R.y)+.0015; R=normalize(R);
  // what stands in the water, mirrored
  vec4 q=uTM*vec4(vW,1.); vec2 uv=q.xy/q.w;
  vec2 off=vec2(g.x*.7,g.y*1.1); float str=(.004+.05*uRush*uWa.w)/(1.+t*.02);
  vec4 m=texture2D(uRef,uv+off)*.4+texture2D(uRef,uv+off*1.7+vec2(0.,str))*.3+texture2D(uRef,uv+off*.4-vec2(0.,str))*.3;
  vec3 mir=m.rgb+sky(R)*(1.-m.a);
  float F=.025+.975*pow(1.-max(dot(-rd,N),0.),4.4);
  // the floor of the lake: brine over a skin of salt
  float blot=texture2D(uN,p*.009+.2).b, fine=texture2D(uN,p*.19).b;
  float cell=texture2D(uN,p*.105+n2*.04).a;
  float ridge=smoothstep(.17,.02,cell);
  float sh=sunlit(vW,vec3(0.,1.,0.));                             // a mirror shows little shadow: the bed under it and the dry salt on it show it
  vec3 amb=mix(uBounce,uAmb,.72)+uSunCol*(.10+uSun.y)*sh;
  vec3 lm=lamps(vW,vec3(0.,1.,0.));
  vec3 fl=mix(uBrine,uFloor,clamp(ridge*.55*(.4+fine)*uWa.x+smoothstep(.5,.8,blot)*.35,0.,1.));
  float sl=smoothstep(.17,.22,abs(fract(s/.66)-.5)); // sleepers under the surface
  fl=mix(fl,fl*.34,(1.-sl)*smoothstep(1.36,1.28,abs(u))*.8*step(uTkR.x,s)*step(s,uTkR.y)*uWa.z);
  vec3 body=fl*(amb*(.84+.16*sh)+lm);
  F*=1.-uWd.x*(1.-.6*pow(max(dot(R,uSun),0.),24.)); // an open sea is darker than the sky it mirrors, except under the sun
  vec3 col=body*(1.-F)+mir*F;
  if(uWa.x>.01){ // dry skin of salt breaking the mirror
  float bank=exp(-pow((abs(u)-2.0)/.75,2.));
  float cr=blot*.62+fine*.30+ridge*.05+bank*.13-.02*smoothstep(3.,14.,t);
  float dry=smoothstep(.655,.70,cr)*uWa.x;
  float edge=smoothstep(.60,.655,cr)*(1.-dry)*uWa.x;
  vec3 sn=normalize(vec3((n3.x+n2.x)*.9,1.,(n3.y+n2.y)*.9));
  vec3 sc=mix(vec3(.66,.52,.47),vec3(.86,.79,.74),fine*.6+ridge*.5)*(amb*1.05+uSunCol*max(0.,dot(sn,uSun))*1.3*sh+lamps(vW,sn));
  col=mix(col,sc+mir*F*.16,dry*.92);
  col=mix(col,col*.72+sc*.10,edge*.5);
  }
  if(foam>.003)col=mix(col,vec3(.86,.88,.88)*(amb*1.15+uSunCol*.35+lm),clamp(foam,0.,1.)*.9);
  float f=fogOf(cameraPosition,rd,t);
  col=mix(col,fogCol(rd),f*.94);
  if(uVeilK>0.){float gk=smoothstep(.45,.95,uVeilK);col=mix(col,uVeilF*(mix(uBounce,uAmb,.8)+lm),gk);col=mix(col,veilCol(rd),veilAt(rd,t));}
  gl_FragColor=vec4(col,1.);
}`;

/* Ground: sand, grass, snow, street. Colour and wetness come from the place, the grain from here */
const LAND_V=`attribute vec4 aN,aC,aG; varying vec3 vW,vN,vC; varying vec4 vG; varying float vH;
void main(){vH=aG.w;vW=position;vN=aN.xyz;vC=aC.rgb;vG=vec4(aC.a,aG.xyz);gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`;
const LAND_F=AIR+`
uniform float uClip; uniform sampler2D uRef; uniform mat4 uTM; uniform float uMir;
uniform vec4 uGr; uniform vec4 uGs; uniform vec3 uBedC,uBrine,uFloor; // grain size, relief, sparkle, far edge | surf height, water level, paving, 0
varying vec3 vW,vN,vC; varying vec4 vG; varying float vH; // wet, rough, bed, paving; how calm the ground is
void main(){
  if(vW.y<uClip)discard;
  if(uShP>.5){gl_FragColor=vec4(0.);return;}
  vec3 rd=vW-cameraPosition; float t=length(rd); rd/=t; vec2 p=vW.xz; vec3 n0=normalize(vN);
  float near=exp(-t*.045);
  vec4 a=texture2D(uN,p*.037*uGr.x+.11), b=texture2D(uN,p.yx*.27*uGr.x+.4), fi=texture2D(uN,p*1.55*uGr.x);
  vec2 bmp=((a.rg-.5)*.7+(b.rg-.5)*.7+(fi.rg-.5)*.6*near)*vG.y*uGr.y;
  float calm=1.-.8*max(vG.w*.6,vH);                               // made ground (a street, a terrace, laid stone) keeps little of the blotch
  vec3 col=vC*mix(1.,.60+.44*a.b+.36*b.b,calm)*(1.+(fi.b-.5)*.5*near*vG.y);
  if(vG.w>.01&&uGs.z>0.){ // paving: stones laid along the line
    float ca=cos(uGs.w),sa=sin(uGs.w); vec2 q=vec2((p.x*ca+p.y*sa)/(uGs.z*1.7),(p.x*sa-p.y*ca)/uGs.z); q.x+=.5*mod(floor(q.y),2.);
    vec2 id=floor(q),f=abs(fract(q)-.5),fw=fwidth(q); float lod=1.-smoothstep(.25,.7,max(fw.x,fw.y)),r=hash(vec3(id,7.));
    float joint=max(smoothstep(.5-.035-fw.x,.5,f.x),smoothstep(.5-.06-fw.y,.5,f.y))*lod;
    col*=mix(1.,(.84+.32*r)*(1.-.5*joint),vG.w); bmp=mix(bmp,bmp*.35+(vec2(r,fract(r*17.))-.5)*.05*lod,vG.w);}
  // the bed of the track: broken stone
  if(vG.z>.01){vec4 st=texture2D(uN,p*.55), s2=texture2D(uN,p.yx*.83+.3);float h=st.a*.6+s2.a*.4;col=mix(col,uBedC*(.35+1.25*h)*(.75+.5*st.b),vG.z);bmp=mix(bmp,((st.rg-.5)+(s2.rg-.5))*1.3*(near+.1),vG.z);}
  vec3 n=normalize(n0+vec3(-bmp.x,0.,-bmp.y));
  float wet=vG.x*(1.-.7*vG.z), thinw=0., foam=0.;
  if(uGs.x>0.){ // the sea running up the sand and leaving it dark
    float w1=texture2D(uN,p*.017).b, w2=texture2D(uN,p*.10+uT*.004).b, run=uGs.y+uGs.x*(.25+.75*(.5+.5*sin(uT*.55+w1*14.)))*(.7+.6*w2), top=uGs.y+uGs.x*1.55;
    wet=max(wet,smoothstep(top+uGs.x*.35,top-uGs.x*.2,vW.y)); thinw=smoothstep(run+.012,run-.006,vW.y);
    foam=smoothstep(uGs.x*.34,0.,abs(vW.y-run))*smoothstep(.30,.60,texture2D(uN,p*.33+uT*.01).b)*(.4+.6*texture2D(uN,p*1.1).a); foam=max(foam,thinw*smoothstep(.10,.0,texture2D(uN,p*.42+uT*.006).a)*.5);
  }
  vec3 lm=lamps(vW,n), amb=mix(uBounce,uAmb,n.y*.5+.5);
  float sun=sunlit(vW,n0);
  vec3 L=amb+uSunCol*max(0.,dot(n,uSun)*.93+.07)*sun+lm;
  vec3 c=col*mix(1.,.50,wet)*L;
  if(wet>.01){
    vec3 N=normalize(mix(n,vec3(0.,1.,0.),.55+.4*thinw)), R=reflect(rd,N); R.y=abs(R.y)+.002; R=normalize(R);
    float F=.03+.97*pow(1.-max(dot(-rd,N),0.),4.6);
    vec3 m=skyBase(R); if(uMir>.5){vec4 q=uTM*vec4(vW,1.);vec4 k=texture2D(uRef,q.xy/q.w+(N.xz-n0.xz)*.35);m=mix(m,k.rgb+m*(1.-k.a),smoothstep(.5,.08,abs(vW.y-uGs.y)));}
    c=mix(c,mix(uBrine,uFloor,.6)*L,thinw*.45);
    c+=(m*F+lampShine(vW,R)*.30)*wet;
  }
  c=mix(c,vec3(.86,.87,.86)*(L*.95),clamp(foam,0.,1.)*.85);
  if(uGr.z>0.){vec2 q=p*34.;vec2 id=floor(q);float r=hash(vec3(id,2.));vec3 h=normalize(vec3(r-.5,1.1,fract(r*37.)-.5));float g=pow(max(dot(reflect(rd,h),uSun),0.),40.)+.03*fract(r*91.);c+=(uSunCol*2.+uAmb)*step(.965,r)*smoothstep(.45,.1,length(fract(q)-.5))*g*uGr.z*near*3.;}
  float f=max(fogOf(cameraPosition,rd,t),smoothstep(.62,.98,t/uGr.w));
  c=mix(c,fogCol(rd),f);
  if(uVeilK>0.){float gk=smoothstep(.45,.95,uVeilK);c=mix(c,uVeilF*(mix(uBounce,uAmb,.8)+lamps(vW,vec3(0.,1.,0.))),gk*(1.-.55*vG.z));c=mix(c,veilCol(rd),veilAt(rd,t));}
  gl_FragColor=vec4(c,1.);
}`;

const SKY_V=`varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);gl_Position=p.xyww;}`;
const SKY_F=AIR+`varying vec3 vD;void main(){gl_FragColor=vec4(sky(normalize(vD)),1.);}`;

/* wires, and threads of light */
const WIRE_V=`
attribute vec3 aDir; attribute vec3 aSide; attribute vec4 aInk; uniform float uPx; varying float vA,vL; varying vec3 vW; varying vec4 vK;
void main(){vec4 w=modelMatrix*vec4(position,1.);vec3 v=cameraPosition-w.xyz;float d=length(v);
 float r=aSide.z, px=uPx*d*.62, k=max(r,px); vA=r/k; vL=aSide.y; vK=aInk; w.xyz+=normalize(cross(aDir,v))*aSide.x*k; vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w;}`;
const WIRE_F=AIR+`uniform float uClip;varying float vA,vL;varying vec3 vW;varying vec4 vK;void main(){if(vW.y<uClip)discard;vec3 rd=vW-cameraPosition;float t=length(rd);rd/=t;
 float lum=max(vK.r,max(vK.g,vK.b)); vec3 c=lum>0.?vK.rgb*(vK.a==0.?1.:.30+1.5*pow(.5+.5*sin(vL*1.6-uT*vK.a),6.)):uZen*.12+uAmb*.03; vec3 k=air(c,rd,t); if(lum>0.)k=mix(k,c,.35*exp(-t*.006)*(1.-veilOf(t)));
 gl_FragColor=vec4(k,min(1.,vA*(lum>0.?2.6:1.6))*(1.-.94*uWk*words()));}`;

const GLOW_V=`
attribute vec3 aC; attribute vec3 aCol; attribute float aSize; attribute vec3 aBeat; uniform float uNight,uT,uVeil,uVeil0; varying vec2 vU; varying vec3 vC;
void main(){vU=position.xy; vec4 c=viewMatrix*vec4(aC,1.); float d=length(c.xyz); vC=aCol*exp(-d*.006-uVeil*max(0.,d-uVeil0))*(.25+.75*uNight)*(1.-aBeat.y*(.5+.5*sin(uT*aBeat.x+aBeat.z)));
 c.xyz*=1.-min(.5,.35/d); c.xy+=position.xy*aSize*(1.-min(.5,.35/d)); gl_Position=projectionMatrix*c;}`;
const GLOW_F=`precision highp float;varying vec2 vU;varying vec3 vC;void main(){float r=length(vU);if(r>1.)discard;float a=pow(1.-r,3.8)*.36+pow(1.-r,13.)*1.22;gl_FragColor=vec4(vC*a,0.);}`;

const MIST_V=`
attribute vec3 aC; attribute vec2 aSize; attribute vec2 aR; varying vec2 vU; varying vec2 vR; varying vec3 vW;
void main(){vU=position.xy;vR=aR;vec3 v=cameraPosition-aC;v.y=0.;vec3 r=normalize(vec3(v.z,0.,-v.x));
 vec3 w=aC+r*position.x*aSize.x+vec3(0.,(position.y*.5+.5)*aSize.y,0.);vW=w;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`;
const MIST_F=AIR+`varying vec2 vU;varying vec2 vR;varying vec3 vW;void main(){
 vec3 rd=vW-cameraPosition;float t=length(rd);rd/=t;
 float n=texture2D(uN,vec2(vU.x*.16+vR.x+uT*.0016,vU.y*.10+vR.x*3.)).b*.65+texture2D(uN,vec2(vU.x*.42+vR.x-uT*.0022,vU.y*.22)).b*.35;
 float a=smoothstep(.40,.72,n)*(1.-smoothstep(.35,1.,abs(vU.x)))*smoothstep(1.,-.55,vU.y)*smoothstep(-1.,-.82,vU.y);
 a*=smoothstep(6.,20.,t)*min(1.,uMist*34.);
 vec3 c=fogCol(rd)*1.06; float k=.5;
 if(vR.y>0.){a=smoothstep(.34,.70,n)*(1.-smoothstep(.30,1.,abs(vU.x)))*smoothstep(1.,-.2,vU.y)*smoothstep(-1.,-.75,vU.y)*smoothstep(3.,10.,t)*smoothstep(.03,.45,uVeilK)*(1.-smoothstep(.75,1.,uVeilK));c=veilCol(rd)*1.12;k=vR.y;}
 else if(uVeilK>0.)a*=1.-veilOf(t);
 gl_FragColor=vec4(c+lamps(vW,vec3(0.,1.,0.))*.10,a*k);}`;

/* small things carried by the air: rain, snow, dust, leaves, petals, sparks. A box of them travels with the eye */
const DRIFT_V=`
attribute vec4 iR; uniform vec3 uBox,uVel; uniform vec4 uBit; uniform float uT,uAmt,uTurb; varying vec2 vU; varying vec3 vW; varying float vS,vF;
void main(){vU=position.xy;vS=iR.w;
 vec3 v=uVel*(.75+.5*iR.w); vec3 o=iR.xyz*uBox+v*uT+uTurb*vec3(sin(uT*(.6+iR.w)+iR.x*40.),sin(uT*(.8+iR.x)+iR.y*40.)*.6,cos(uT*(.5+iR.y)+iR.z*40.));
 vec3 mid=cameraPosition+vec3(-viewMatrix[0][2],0.,-viewMatrix[2][2])*uBox.z*.42; vec3 c=mod(o-mid+uBox*.5,uBox)-uBox*.5+mid;
 vec3 e=(cameraPosition-c); float d=length(e); vF=smoothstep(.7,2.2,d)*smoothstep(uBox.z*.92,uBox.z*.55,d)*step(iR.w*.999,uAmt);
 vec3 up,ri; float k=max(uBit.x,.0009*d);
 if(uBit.z>1.5){up=normalize(v);ri=normalize(cross(up,e));}
 else if(uBit.z>.5){float q=uT*(1.4+2.*iR.w)+iR.x*60.;vec3 a=normalize(vec3(sin(q),.6*sin(q*.7+iR.y*9.),cos(q*.8)));ri=normalize(cross(a,vec3(.3,1.,.2)));up=cross(ri,a);}
 else{ri=normalize(cross(vec3(0.,1.,0.),e));up=normalize(cross(e,ri));}
 vec3 w=c+ri*position.x*k+up*position.y*k*uBit.y;vW=w;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`;
const DRIFT_F=AIR+`uniform vec4 uBit,uInk;uniform vec3 uInk2;varying vec2 vU;varying vec3 vW;varying float vS,vF;void main(){
 vec3 rd=vW-cameraPosition;float t=length(rd);rd/=t;float a;
 if(uBit.z>1.5)a=(1.-abs(vU.x))*(1.-vU.y*vU.y)*.8;else if(uBit.z>.5)a=step(abs(vU.x),(1.-vU.y*vU.y)*.62);else a=pow(max(0.,1.-length(vU)),1.4);
 a*=vF*uInk.a;if(a<.004)discard;
 vec3 col=mix(uInk.rgb,uInk2,step(.5,fract(vS*17.)));
 vec3 c=uBit.w>0.?col*uBit.w:col*(mix(uBounce,uAmb,.6)+uSunCol*(.35+1.2*pow(max(dot(rd,uSun),0.),4.))+lamps(vW,vec3(0.,1.,0.))*1.6);
 gl_FragColor=vec4(air(c,rd,t),a);}`;

/* soft dark patches that seat things on the ground */
const SMUDGE_V=`attribute vec4 iPos; attribute vec4 iRot; uniform float uVeilK; varying vec2 vU; varying float vK;
void main(){vU=position.xy;vK=iPos.w*(1.-uVeilK);float c=cos(iRot.x),s=sin(iRot.x);vec2 q=position.xy*iRot.yz;vec4 p=viewMatrix*vec4(iPos.xyz+vec3(q.x*c-q.y*s,0.,q.x*s+q.y*c),1.);p.xyz*=.997;gl_Position=projectionMatrix*p;}`;
const SMUDGE_F=`precision highp float;varying vec2 vU;varying float vK;void main(){float r=length(vU);gl_FragColor=vec4(vec3(1.-vK*smoothstep(1.,.25,r)),1.);}`;

const PASS_V=`varying vec2 vUv;void main(){vUv=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}`;
const DOWN_F=`precision highp float;varying vec2 vUv;uniform sampler2D uA;uniform vec2 uPxl;uniform float uCut;
void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(float(i/2)*2.-1.,float(i-(i/2)*2)*2.-1.);vec3 k=min(texture2D(uA,vUv+o*uPxl).rgb,vec3(14.));c+=k;}
 c*=.25;float l=max(c.r,max(c.g,c.b));c*=smoothstep(uCut,uCut*2.4+.001,l);gl_FragColor=vec4(c,1.);}`;
const BLUR_F=`precision highp float;varying vec2 vUv;uniform sampler2D uA;uniform vec2 uDir;
void main(){vec3 c=texture2D(uA,vUv).rgb*.227;c+=(texture2D(uA,vUv+uDir*1.385).rgb+texture2D(uA,vUv-uDir*1.385).rgb)*.316;c+=(texture2D(uA,vUv+uDir*3.231).rgb+texture2D(uA,vUv-uDir*3.231).rgb)*.0703;gl_FragColor=vec4(c,1.);}`;
/* darkness in creases and under things: for every pixel, how much of the half-sphere over its face is closed by what stands near (half a metre) */
const AO_F=`precision highp float;varying vec2 vUv;uniform sampler2D uD;uniform vec4 uPr;uniform vec2 uPxl;uniform float uRad;
float zOf(vec2 p){float d=texture2D(uD,p).r;return uPr.x*uPr.y/(uPr.y-d*(uPr.y-uPr.x));}
vec3 pOf(vec2 p,float z){return vec3((p*2.-1.)*uPr.zw*z,-z);}
void main(){
 float z=zOf(vUv);if(z>110.){gl_FragColor=vec4(1.,1.,0.,1.);return;}
 vec3 p=pOf(vUv,z);vec2 dx=vec2(uPxl.x,0.),dy=vec2(0.,uPxl.y);
 float zl=zOf(vUv-dx),zr=zOf(vUv+dx),zd=zOf(vUv-dy),zu=zOf(vUv+dy);
 vec3 ex=abs(zr-z)<abs(z-zl)?pOf(vUv+dx,zr)-p:p-pOf(vUv-dx,zl),ey=abs(zu-z)<abs(z-zd)?pOf(vUv+dy,zu)-p:p-pOf(vUv-dy,zd);
 vec3 n=normalize(cross(ex,ey));
 float r0=min(uRad/(z*uPr.w*2.),.11),rot=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2832,s=0.;
 for(int i=0;i<8;i++){float f=(float(i)+.5)/8.,a=rot+f*15.08;vec2 q=vUv+vec2(cos(a)*uPr.w/uPr.z,sin(a))*r0*sqrt(f);
  float zq=zOf(q);vec3 v=pOf(q,zq)-p;float d2=dot(v,v);
  s+=max(0.,dot(v,n)-.02*z-.006)/(d2+.004)*max(0.,1.-d2/(uRad*uRad));}
 float o=clamp(1.-s*uRad*.42,0.,1.);o=mix(1.,o*o,smoothstep(105.,40.,z)*smoothstep(.7,2.,r0/uPxl.y));
 gl_FragColor=vec4(o,min(z/128.,1.),0.,1.);
}`;
const AOB_F=`precision highp float;varying vec2 vUv;uniform sampler2D uA;uniform vec2 uDir;
void main(){vec2 c=texture2D(uA,vUv).rg;float s=c.r*1.2,k=1.2;
 for(int i=-2;i<=2;i++){if(i==0)continue;vec2 q=texture2D(uA,vUv+uDir*float(i)).rg;float w=max(0.,1.-abs(q.g-c.g)/(.035*c.g+.0006));s+=q.r*w;k+=w;}
 gl_FragColor=vec4(s/k,c.g,0.,1.);}`;
const FILM_F=`precision highp float;varying vec2 vUv;uniform sampler2D uA,uB,uC,uE,uO;uniform float uExp,uSeed,uGrain,uAsp,uHalo,uAA,uDim,uFoot,uHead,uTop,uSoft,uSat,uVig,uAO,uCrisp;uniform vec2 uPxl;uniform vec4 uCard;
vec3 raw(vec2 p){return min(texture2D(uA,p).rgb,vec3(30.));}
float lu(vec3 c){float l=dot(c,vec3(.3,.59,.11))*uExp;return l/(1.+l);}
vec3 soft(vec2 p){ // edge smoothing for machines that skip multisampling
 vec3 m=raw(p);                                              // where the picture is multisampled, only the hardest steps are left to it (a dark wire on a bright sky)
 float a=lu(raw(p+uPxl*vec2(-1.,-1.))),b=lu(raw(p+uPxl*vec2(1.,-1.))),c=lu(raw(p+uPxl*vec2(-1.,1.))),d=lu(raw(p+uPxl)),e=lu(m);
 float lo=min(e,min(min(a,b),min(c,d))),hi=max(e,max(max(a,b),max(c,d)));if(hi-lo<mix(.13,.035,uAA))return m;float md=.5*(lo+hi);if(step(md,a)+step(md,b)+step(md,c)+step(md,d)<1.5)return m; // leave stars as points
 vec2 g=vec2(-((a+b)-(c+d)),(a+c)-(b+d));g=clamp(g/(min(abs(g.x),abs(g.y))+max((a+b+c+d)*.03,.008)),-6.,6.)*uPxl;
 vec3 A=.5*(raw(p-g/6.)+raw(p+g/6.)),B=A*.5+.25*(raw(p-g*.5)+raw(p+g*.5));float l=lu(B);return l<lo||l>hi?A:B;}
float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
void main(){
 vec3 c=soft(vUv);
 if(uCrisp>0.){ // a little definition, held between the pixel's neighbours so that no edge gets a halo
  vec3 n=raw(vUv+vec2(0.,uPxl.y)),s=raw(vUv-vec2(0.,uPxl.y)),e=raw(vUv+vec2(uPxl.x,0.)),w=raw(vUv-vec2(uPxl.x,0.));
  vec3 lo=min(c,min(min(n,s),min(e,w))),hi=max(c,max(max(n,s),max(e,w)));
  c=clamp(c+(c*4.-n-s-e-w)*uCrisp*(1.-smoothstep(.05,.2,lu(hi)-lu(lo))),lo,hi);}                 // grain of a surface, yes; an outline, no: it is smooth already
 if(uAO>0.){float o=texture2D(uO,vUv).r;c*=mix(1.,o,uAO*clamp(1.7-lu(c)*2.2,0.,1.));}   // darkness in creases and under things; never on what shines
 // a street behind the words goes out of focus, as with a long lens
 if(uSoft>.01){vec2 z=abs((vUv-uCard.xy)/uCard.zw);float k=uSoft*(1.-smoothstep(.62,1.25,max(z.x,z.y)));c=mix(c,texture2D(uE,vUv).rgb,k);}
 c+=uHalo*(texture2D(uB,vUv).rgb*vec3(.30,.25,.21)+texture2D(uC,vUv).rgb*vec3(.20,.14,.10));
 // graduated filter: the exposure falls off behind the words, so the light keeps its colour
 vec2 w=(vUv-uCard.xy)/uCard.zw; float nd=uDim*(1.-smoothstep(.45,2.15,length(w)));
 nd=1.-(1.-nd)*(1.-uFoot*smoothstep(.27,.02,vUv.y))*(1.-uHead*smoothstep(.86,1.,vUv.y))*(1.-uTop*smoothstep(.55,.72,vUv.y)); c*=1.-nd;
 c*=uExp; c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14); c=clamp(c,0.,1.);
 float l=dot(c,vec3(.2126,.7152,.0722));
 c=mix(vec3(l),c,uSat);
 c*=mix(vec3(.97,.985,1.06),vec3(1.02,1.,.97),smoothstep(.02,.5,l));
 vec2 v=(vUv-.5)*vec2(mix(1.,uAsp,.35),1.); c*=1.-uVig*.62*smoothstep(.36,1.02,length(v));
 c=pow(max(c,0.),vec3(1./2.2));
 c=mix(c,c*c*(3.-2.*c),.20); c=c*.990+vec3(.005,.006,.010);
 float g=h(gl_FragCoord.xy+uSeed*91.)+h(gl_FragCoord.xy*1.31+uSeed*37.+5.)-1.;
 c+=g*uGrain*(1.-.55*l);
 gl_FragColor=vec4(c,1.);
}`;
