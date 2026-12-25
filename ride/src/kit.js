/* ---------- The kit: everything a place is built with ---------- */
const BED=.66;                                                  // from sleeper to sleeper
/* smooth chance along a line, for ridges and skylines: 0..1 */
const wave=(x,seed=0)=>{const h=n=>{let q=Math.imul((n|0)^0x5bd1e995,0x27d4eb2f);q^=q>>>15;q=Math.imul(q,0x85ebca6b);q^=q>>>13;return(q>>>0)/4294967296},i=Math.floor(x),f=x-i,t=f*f*(3-2*f),s=seed*7919;return h(i+s)+(h(i+1+s)-h(i+s))*t};
const ridge=(x,seed=0,oct=4)=>{let v=0,a=.5,k=1;for(let i=0;i<oct;i++){v+=a*wave(x*k,seed+i*13);a*=.5;k*=2.03}return v/(1-Math.pow(.5,oct))};

/* a stretch of track: up to two slow bends, and a gentle rise */
function layTrack(def,stop){
  const t=def.track||{}, [a,b]=[...(t.bends||[[6,.014,.4]]),[0,0,0],[0,0,0]];
  const raw=s=>a[0]*Math.sin(s*a[1]+a[2])+b[0]*Math.sin(s*b[1]+b[2]), zero=t.zero??raw(stop);
  const px=s=>raw(s)-zero, dx=s=>a[0]*a[1]*Math.cos(s*a[1]+a[2])+b[0]*b[1]*Math.cos(s*b[1]+b[2]);
  const rail=typeof t.rise==='function'?t.rise:()=>t.rise||0;
  return {a,b,zero,px,dx,rail,head:s=>Math.atan(dx(s)),slope:s=>(rail(s+1)-rail(s-1))/2,
    /* metres along the rails and to the right of them, for any point of the ground */
    where:(x,z)=>{let s=-z;for(let i=0;i<4;i++){const v=x-px(s);s=-z+90*Math.tanh(v/90)*dx(s)}return[s,(x-px(s))*Math.hypot(1,dx(s))]}};
}

/* what a surface is made of says how much of the weathered blotch it keeps: 0 is even, 1 is the full blotch of ground, rock and bark */
const MAT={paint:.12,calm:.12,plaster:.2,metal:.08,glass:0,enamel:.04,cloth:.14,leaf:.3,tile:.3,brick:.42,stone:.68,rough:1,rock:1,wood:1,bark:1,sand:1,ground:1,earth:1,salt:1};
const SHINE={metal:.55,glass:.7,enamel:.18};                    // what such a surface mirrors when nobody says
const POT=new Map([[C.wood,1],[C.pale,1],[C.rust,1],[C.teal,.34],[C.cream,.3],[C.red,.3],[C.green,.3],[C.roof,.4]]);   // the lake's own pots keep their age
const GLASS=L('#1d2a35',.75);
function toolsFor(T,U){
  const v3=(a=0,b=0,c=0)=>new T.Vector3(a,b,c), H=T.DataUtils.toHalfFloat, i8=v=>Math.max(-127,Math.min(127,Math.round(v*127)));
  const grainOf=(col,o,b)=>{const m=o.mat??b.mat;return typeof m==='number'?clamp(m):m?MAT[m]??.12:POT.get(col)??.12};
  const hint=(col,o,b)=>Math.round(grainOf(col,o,b)*31)+((o.mat??b.mat)==='glass'?32:0)+64*Math.min(3,+o.decal||0);
  const mat=(v,f,o={},own)=>{const m=new T.ShaderMaterial({vertexShader:v,fragmentShader:f,...o});m.uniforms=own?{...U,...own}:U;return m};
  const solid=mat(solidV(),solidF(),{side:T.DoubleSide});
  const quadG=n=>{const g=new T.InstancedBufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,1,-1,0,1,1,0,-1,-1,0,1,1,0,-1,1,0],3));g.instanceCount=n;return g};
  const inst=(g,name,arr,n)=>{const a=new T.InstancedBufferAttribute(new Float32Array(arr),n);g.setAttribute(name,a);return a};
  const drop=a=>{a.onUpload(function(){this.array=null});return a};   // the card keeps the numbers; the page need not
  const glowM=mat(GLOW_V,GLOW_F,{transparent:true,depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneFactor,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor});
  const mistM=mat(MIST_V,MIST_F,{transparent:true,depthWrite:false,side:T.DoubleSide}), wireM=mat(WIRE_V,WIRE_F,{transparent:true,depthWrite:false,side:T.DoubleSide});
  const smudgeM=mat(SMUDGE_V,SMUDGE_F,{transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.CustomBlending,blendSrc:T.DstColorFactor,blendDst:T.ZeroFactor,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor});
  const asUniforms=u=>{const own={};for(const[k,v]of Object.entries(u||{})){const q=v&&typeof v==='object'&&'value' in v?v:{value:v};
      if(Array.isArray(q.value))q.value=q.value.length===4?new T.Vector4(...q.value):q.value.length===2?new T.Vector2(...q.value):v3(...q.value);own[k]=q}return own};
  const declare=own=>Object.entries(own).map(([k,{value:v}])=>`uniform ${typeof v==='number'?'float':v.isVector2?'vec2':v.isVector4?'vec4':v.isTexture?'sampler2D':v.isMatrix4?'mat4':'vec3'} ${k};`).join('');
  /* the solid material with an artist's own GLSL added: the light, the fog, the lamps and the passage stay the engine's */
  function material(o={}){
    const own=asUniforms(o.uniforms), head=(o.head||'')+declare(own); if(o.tex)own.uTex={value:o.tex};
    const make=inst=>{const q={...o,head,inst,uv:!!(o.tex||o.uv),tex:!!o.tex,noflip:o.noflip||o.flip===false};return mat(solidV(q),solidF(q),{side:o.side==='front'?T.FrontSide:T.DoubleSide,transparent:!!o.transparent,depthWrite:!o.transparent},own)};
    const m=make(false);m.own=own;m.many=()=>m._many||(m._many=make(true));return m;
  }
  solid.many=()=>solid._many||(solid._many=mat(solidV({inst:true}),solidF({inst:true}),{side:T.DoubleSide}));
  /* the material of leaves: light comes through them, the wind moves them, and a crown is shaded as one round thing */
  const LEAF='float lf=texture2D(uN,vec2(w.x+w.z*.6,w.y*1.2-w.z*.5)*.85).b;col*=.72+.52*smoothstep(.36,.62,lf);';   // the leafy surface of a mass of leaves
  let leafy=null;const foliage=()=>leafy||(leafy=material({thin:.6,flip:false,look:LEAF,wind:'float fl=sin(uT*(2.1+v*3.)+v*40.+w.x*.7);w.xyz+=gust(w.xyz,seed)*sway*.16+vec3(0.,fl*.012*sway,0.);'}));

  /* one place's tools. `sink` collects what is built */
  function makeKit(site,sink,seed0){
    const tr=site.tr, {px,dx,head,rail}=tr;
    let seed=seed0; const rnd=()=>{seed=(seed*16807)%2147483647;return(seed-1)/2147483646}, rr=(a,b)=>a+(b-a)*rnd();
    const at=(s,u=0,y=0)=>{const d=dx(s),l=Math.hypot(1,d);return v3(px(s)+u/l,y,-s+u*d/l)};
    const ground=(s,u)=>site.land?site.land.h(s,u):(site.def.water?.level??0);

    /* a small joiner's bench: boxes, beams, tubes, heaps, sheets */
    class Bench{
      constructor(){this.dry=0;this.ao=1;this.sway=0;this.v=0;this.n=0;this.cap=0;this.m=new T.Matrix4();this.vary=null;this.mat=null;this.round=1;this.P=this.N=this.K=this.O=this.V=null}
      at(s,u=0,y=0,turn=0){const o=at(s,u,y),h=head(s)+turn;this.m.makeRotationY(-h).setPosition(o);return this}
      on(s,u=0,y=0,turn=0){return this.at(s,u,ground(s,u)+y,turn)}
      own(){this.m.identity();return this}
      pt(x,y,z){return v3(x,y,z).applyMatrix4(this.m)}
      get tris(){return this.n/3}
      _room(k){if(this.n+k<=this.cap)return;const c=Math.max(1536,this.cap*2,this.n+k),g=(a,n,A)=>{const b=new A(c*n);if(a)b.set(a.subarray(0,this.n*n));return b};
        this.P=g(this.P,3,Float32Array);this.N=g(this.N,4,Int8Array);this.K=g(this.K,4,Uint16Array);this.O=g(this.O,4,Uint8Array);if(this.V)this.V=g(this.V,2,Float32Array);this.cap=c}
      tri(a,b,c,col,o={},na,nb,nc){
        this._room(3); const e=this.m.elements, k=o.k??1; let fx=0,fy=0,fz=0;
        if(!na){const ax=b.x-a.x,ay=b.y-a.y,az=b.z-a.z,bx=c.x-a.x,by=c.y-a.y,bz=c.z-a.z;fx=ay*bz-az*by;fy=az*bx-ax*bz;fz=ax*by-ay*bx;const l=Math.hypot(fx,fy,fz)||1;fx/=l;fy/=l;fz/=l}
        else{nb=nb||na;nc=nc||na;                                   // the face must look the way its normals say, or the light reads it inside out (a lathe used to)
          if(((b.y-a.y)*(c.z-a.z)-(b.z-a.z)*(c.y-a.y))*(na.x+nb.x+nc.x)+((b.z-a.z)*(c.x-a.x)-(b.x-a.x)*(c.z-a.z))*(na.y+nb.y+nc.y)+((b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x))*(na.z+nb.z+nc.z)<0){
            let t=b;b=c;c=t;t=nb;nb=nc;nc=t;if(o._uv||o.k3){o={...o};if(o._uv)o._uv=[o._uv[0],o._uv[2],o._uv[1]];if(o.k3)o.k3=[o.k3[0],o.k3[2],o.k3[1]]}}}
        const live=typeof col==='function'; let r,g,bl; const gl_=H(o.e||this.dry), hb=hint(col,o,this), mt=i8(o.metal??SHINE[o.mat??this.mat]??0), k3=o.k3;
        if(!live){r=H(Math.min(60000,col[0]*k));g=H(Math.min(60000,col[1]*k));bl=H(Math.min(60000,col[2]*k))}
        for(let i=0;i<3;i++){const p=i?i>1?c:b:a, q=i?i>1?nc:nb:na, j=this.n;
          const nx=na?(q||na).x:fx, ny=na?(q||na).y:fy, nz=na?(q||na).z:fz;
          this.P[j*3]=e[0]*p.x+e[4]*p.y+e[8]*p.z+e[12];this.P[j*3+1]=e[1]*p.x+e[5]*p.y+e[9]*p.z+e[13];this.P[j*3+2]=e[2]*p.x+e[6]*p.y+e[10]*p.z+e[14];
          let x=e[0]*nx+e[4]*ny+e[8]*nz,y=e[1]*nx+e[5]*ny+e[9]*nz,z=e[2]*nx+e[6]*ny+e[10]*nz;const l=Math.hypot(x,y,z)||1;
          this.N[j*4]=i8(x/l);this.N[j*4+1]=i8(y/l);this.N[j*4+2]=i8(z/l);this.N[j*4+3]=mt;
          if(live){const w=col(p.x,p.y,p.z),kk=k3?k*k3[i]:k;r=H(w[0]*kk);g=H(w[1]*kk);bl=H(w[2]*kk)}
          else if(k3){const kk=k*k3[i];r=H(Math.min(60000,col[0]*kk));g=H(Math.min(60000,col[1]*kk));bl=H(Math.min(60000,col[2]*kk))}
          this.K[j*4]=r;this.K[j*4+1]=g;this.K[j*4+2]=bl;this.K[j*4+3]=gl_;
          const f=(v,d)=>{v=v??d;return clamp(typeof v==='function'?v(p.x,p.y,p.z):v)*255};
          this.O[j*4]=f(o.ao,this.ao);this.O[j*4+1]=f(o.sway,this.sway);this.O[j*4+2]=f(o.v,this.v);this.O[j*4+3]=hb;
          if(o._uv||this.V){if(!this.V){this.V=new Float32Array(this.cap*2).fill(-1)}const t=o._uv?o._uv[i]:[-1,-1];this.V[j*2]=t[0];this.V[j*2+1]=t[1]}
          this.n++}}
      quad(a,b,c,d,col,o={}){if(o.uv){const[x0,y0,x1,y1]=o.uv,A=[x0,y0],B=[x1,y0],D=[x1,y1],E=[x0,y1];this.tri(a,b,c,col,{...o,_uv:[A,B,D]});this.tri(a,c,d,col,{...o,_uv:[A,D,E]})}else{this.tri(a,b,c,col,o);this.tri(a,c,d,col,o)}}
      slab(o3,X,Y,Z,col,o={}){ // centre + half axes
        const k=(o.k??1)*(1+(rnd()-.5)*2*this._vary(col,o)), q={...o,k}, P=(i,j,l)=>v3(o3.x+X.x*i+Y.x*j+Z.x*l,o3.y+X.y*i+Y.y*j+Z.y*l,o3.z+X.z*i+Y.z*j+Z.z*l);
        const A=P(-1,-1,1),B=P(1,-1,1),D=P(1,1,1),E=P(-1,1,1),F=P(1,-1,-1),G=P(-1,-1,-1),I=P(-1,1,-1),J=P(1,1,-1), r=o.uv?{...q,uv:null}:q;
        this.quad(A,B,D,E,col,q);this.quad(F,G,I,J,col,r);this.quad(B,F,J,D,col,r);this.quad(G,A,E,I,col,r);this.quad(E,D,J,I,col,r);this.quad(G,F,B,A,col,r)}
      _vary(col,o){return this.vary??(grainOf(col,o,this)>.25?.12:.04)}   // made things are even from piece to piece; wood and stone differ
      _sides(n,r,o){return o.exact||!this.round||n<5||r<.1?n:Math.max(n,r<.45?12:20)}   // round things are round
      box(x,y,z,w,h,d,col,o={}){const e=new T.Euler(o.rx||0,o.ry||0,o.rz||0);
        this.slab(v3(x,y,z),v3(w/2).applyEuler(e),v3(0,h/2).applyEuler(e),v3(0,0,d/2).applyEuler(e),col,o)}
      beam(a,b,w,h,col,o){const A=v3(...a),B=v3(...b),Z=v3().subVectors(B,A),l=Z.length();Z.normalize();
        let X=v3(0,1,0).cross(Z);if(X.lengthSq()<1e-4)X=v3(1,0,0);X.normalize();const Y=v3().crossVectors(Z,X);
        this.slab(A.add(B).multiplyScalar(.5),X.multiplyScalar(w/2),Y.multiplyScalar(h/2),Z.multiplyScalar(l/2),col,o)}
      tube(a,b,r0,r1,seg,col,o={}){seg=this._sides(seg,Math.max(r0,r1),o);const A=v3(...a),B=v3(...b),Z=v3().subVectors(B,A).normalize();let X=Math.abs(Z.y)>.95?v3(1,0,0):v3(0,1,0);X=X.cross(Z).normalize();const Y=v3().crossVectors(Z,X);
        const D=[];for(let i=0;i<=seg;i++){const t=i/seg*TAU;D.push(X.clone().multiplyScalar(Math.cos(t)).addScaledVector(Y,Math.sin(t)))}
        for(let i=0;i<seg;i++){const d0=D[i],d1=D[i+1],a0=A.clone().addScaledVector(d0,r0),a1=A.clone().addScaledVector(d1,r0),b0=B.clone().addScaledVector(d0,r1),b1=B.clone().addScaledVector(d1,r1);
          this.tri(a0,a1,b1,col,o,d0,d1,d1);this.tri(a0,b1,b0,col,o,d0,d1,d0);if(o.cap!==false){this.tri(b0,b1,B,col,o);this.tri(a1,a0,A,col,o)}}}
      lathe(P,seg,col,o={}){ // profile [height, radius, brightness], turned round the y axis through o.x, o.z
        seg=this._sides(seg,Math.max(...P.map(p=>p[1])),o);const ox=o.x||0,oz=o.z||0,N=P.map((p,i)=>{const a=P[Math.max(0,i-1)],b=P[Math.min(P.length-1,i+1)],dy=b[0]-a[0],dr=b[1]-a[1],l=Math.hypot(dy,dr)||1;return[dy/l,-dr/l]});
        const V=(i,t)=>[v3(ox+Math.cos(t)*P[i][1],P[i][0],oz+Math.sin(t)*P[i][1]),v3(Math.cos(t)*N[i][0],N[i][1],Math.sin(t)*N[i][0])];
        for(let i=0;i<P.length-1;i++){const k0=P[i][2]??1,k1=P[i+1][2]??1,q={...o,k3:[k0,k0,k1]},q2={...o,k3:[k0,k1,k1]};   // brightness runs smoothly from ring to ring
          for(let j=0;j<seg;j++){const t=j/seg*TAU,u=(j+1)/seg*TAU,[a,na]=V(i,t),[b,nb]=V(i,u),[c,nc]=V(i+1,u),[d,nd]=V(i+1,t);this.tri(a,b,c,col,q,na,nb,nc);this.tri(a,c,d,col,q2,na,nc,nd)}}}
      pipe(P,r,seg,col,o={}){const R=typeof r==='function'?r:()=>r;for(let i=0;i<P.length-1;i++)this.tube(P[i],P[i+1],R(i/(P.length-1)),R((i+1)/(P.length-1)),seg,col,{...o,cap:i===P.length-2&&o.cap!==false})}
      heap(x,z,r,h,col,o={}){o={mat:1,...o};const R=9,S=26,sd=rnd()*9,sqr=v=>v*v,F=(a,b)=>{const d=Math.hypot(a,b)/r,t=Math.atan2(b,a),e=1+.10*Math.sin(t*3+sd)+.05*Math.sin(t*7+sd*2);const q=clamp(1-d/e);return h*(1-Math.sqrt(sqr(1-q)+.012)+.006)};
        const pt=(i,j)=>{const t=j/S*6.28318,d=r*1.12*i/R,a=Math.cos(t)*d,b=Math.sin(t)*d;return v3(x+a,(o.y||0)+Math.max(-.2,F(a,b)-.05),z+b*(o.sz||1))};
        const nm=(i,j)=>{const t=j/S*6.28318,d=r*1.12*i/R,a=Math.cos(t)*d,b=Math.sin(t)*d,e=.15;return v3(F(a-e,b)-F(a+e,b),e*2,F(a,b-e)-F(a,b+e)).normalize()};
        for(let i=0;i<R;i++)for(let j=0;j<S;j++){const a=pt(i,j),b=pt(i,j+1),c=pt(i+1,j+1),d=pt(i+1,j),na=nm(i,j),nb=nm(i,j+1),nc=nm(i+1,j+1),nd=nm(i+1,j);
          this.tri(a,b,c,col,o,na,nb,nc);this.tri(a,c,d,col,o,na,nc,nd)}}
      /* any smooth surface: f(i 0..1, j 0..1) gives [x,y,z]. o.uv maps it on a texture, o.flat keeps facets.
         ao, sway and v may be functions of (i,j) */
      sheet(f,nu,nv,col,o={}){
        const G=[],N=[],w=nu+1,p=(i,j)=>G[j*w+i];for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++)G.push(v3(...f(i/nu,j/nv)));
        if(!o.flat){const e1=v3(),e2=v3();for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){e1.subVectors(p(Math.min(nu,i+1),j),p(Math.max(0,i-1),j));e2.subVectors(p(i,Math.min(nv,j+1)),p(i,Math.max(0,j-1)));N.push(v3().crossVectors(e1,e2).normalize())}}
        const uv=o.uv,t=(i,j)=>[mix(uv[0],uv[2],i/nu),mix(uv[1],uv[3],j/nv)], per=['ao','sway','v'].filter(k=>typeof o[k]==='function'&&o[k].length===2);
        for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const q=[[i,j],[i+1,j],[i+1,j+1],[i,j+1]];
          for(const s of[[0,1,2],[0,2,3]]){const x={...o,uv:null};if(uv)x._uv=s.map(k=>t(...q[k]));
            for(const k of per){const val=s.map(n=>o[k](q[n][0]/nu,q[n][1]/nv)),pts=s.map(n=>p(...q[n]));x[k]=(X,Y,Z)=>{for(let n=0;n<3;n++)if(pts[n].x===X&&pts[n].y===Y&&pts[n].z===Z)return val[n];return 0}}
            this.tri(...s.map(k=>p(...q[k])),col,x,...(o.flat?[]:s.map(k=>N[q[k][1]*w+q[k][0]])))}}}
      /* a flat board with any outline and holes, standing in x and y, from z to z+thick */
      cut(out,z,thick,col,o={},holes=[]){
        const V=p=>p.map(q=>new T.Vector2(q[0],q[1])), O=V(out), Hs=holes.map(V);if(T.ShapeUtils.isClockWise(O))O.reverse();Hs.forEach(h=>{if(!T.ShapeUtils.isClockWise(h))h.reverse()});
        const all=[O,...Hs].flat(),F=T.ShapeUtils.triangulateShape(O,Hs),P=(q,k)=>v3(q.x,q.y,k),z1=z+thick;
        for(const[a,b,c]of F){this.tri(P(all[a],z1),P(all[b],z1),P(all[c],z1),col,o);if(thick)this.tri(P(all[c],z),P(all[b],z),P(all[a],z),col,o)}
        if(thick)for(const h of[O,...Hs])for(let i=0;i<h.length;i++){const a=h[i],b=h[(i+1)%h.length];this.quad(P(a,z),P(b,z),P(b,z1),P(a,z1),col,o)}}
      /* ---------- version 2: tools for clean modelling ---------- */
      _tn(a,b,c,col,o,na,nb,nc){const x=(b.y-a.y)*(c.z-a.z)-(b.z-a.z)*(c.y-a.y),y=(b.z-a.z)*(c.x-a.x)-(b.x-a.x)*(c.z-a.z),z=(b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x);
        if(x*(na.x+nb.x+nc.x)+y*(na.y+nb.y+nc.y)+z*(na.z+nb.z+nc.z)<0)this.tri(a,c,b,col,o,na,nc,nb);else this.tri(a,b,c,col,o,na,nb,nc)}
      _in(x,y,z,o,f){const keep=this.m.clone();this.m.multiply(new T.Matrix4().makeRotationFromEuler(new T.Euler(o.rx||0,o.ry||0,o.rz||0)).setPosition(x,y,z));try{f()}finally{this.m.copy(keep)}}
      /* a box whose edges are cut and rounded by the light: b.block(0,.5,0, 1,1,1, col, {r:.04}) */
      block(x,y,z,w,h,d,col,o={}){
        const r=Math.max(.002,Math.min(o.r??.03,w*.49,h*.49,d*.49)),q={...o,k:(o.k??1)*(1+(rnd()-.5)*2*this._vary(col,o))};
        this._in(x,y,z,o,()=>{const X=w/2,Y=h/2,Z=d/2,S=[-1,1];
          const px=(a,b,c)=>v3(a*X,b*(Y-r),c*(Z-r)),py=(a,b,c)=>v3(a*(X-r),b*Y,c*(Z-r)),pz=(a,b,c)=>v3(a*(X-r),b*(Y-r),c*Z),nx=a=>v3(a,0,0),ny=b=>v3(0,b,0),nz=c=>v3(0,0,c);
          const Q=(A,B,C_,D,na,nb,nc,nd)=>{this._tn(A,B,C_,col,q,na,nb,nc);this._tn(A,C_,D,col,q,na,nc,nd)};
          for(const a of S){Q(px(a,-1,-1),px(a,1,-1),px(a,1,1),px(a,-1,1),nx(a),nx(a),nx(a),nx(a));Q(py(-1,a,-1),py(1,a,-1),py(1,a,1),py(-1,a,1),ny(a),ny(a),ny(a),ny(a));Q(pz(-1,-1,a),pz(1,-1,a),pz(1,1,a),pz(-1,1,a),nz(a),nz(a),nz(a),nz(a))}
          for(const a of S)for(const b of S){Q(px(a,b,-1),px(a,b,1),py(a,b,1),py(a,b,-1),nx(a),nx(a),ny(b),ny(b));Q(px(a,-1,b),px(a,1,b),pz(a,1,b),pz(a,-1,b),nx(a),nx(a),nz(b),nz(b));Q(py(-1,a,b),py(1,a,b),pz(1,a,b),pz(-1,a,b),ny(a),ny(a),nz(b),nz(b))}
          for(const a of S)for(const b of S)for(const c of S)this._tn(px(a,b,c),py(a,b,c),pz(a,b,c),col,q,nx(a),ny(b),nz(c))})}
      /* a ball, an egg (h: half height) or a dome (from:0): b.ball(0,2,0, .3, col) */
      ball(x,y,z,r,col,o={}){const n=o.rings??(r<.15?5:r<.8?8:12),ry=o.h??r,a=(o.from??-.5)*Math.PI,b=(o.to??.5)*Math.PI,P=[];
        for(let i=0;i<=n;i++){const t=mix(a,b,i/n);P.push([y+Math.sin(t)*ry,Math.max(0,Math.cos(t)*r)])}
        this.lathe(P,o.sides??(r<.15?8:r<.8?14:20),col,{...o,x,z,exact:true})}
      /* a wall with real openings. It stands in x and y with its face at z and its body behind: b.wall(0,3,0, 8,6, col, {thick:.3, holes:[[0,2.6,1.2,2.2],[2.5,1.2,1.1,2.4,'arch']]}) */
      wall(x,y,z,w,h,col,o={}){const t=o.thick??.3,R=(cx,cy,ww,hh,arch)=>{const p=[[cx-ww/2,cy-hh/2],[cx+ww/2,cy-hh/2]];
          if(arch){const r=ww/2,y0=cy+hh/2-r;for(let i=0;i<=10;i++){const a=Math.PI*i/10;p.push([cx+Math.cos(a)*r,y0+Math.sin(a)*r])}}else p.push([cx+ww/2,cy+hh/2],[cx-ww/2,cy+hh/2]);return p};
        this.cut(R(x,y,w,h),z-t,t,col,{mat:'plaster',...o},(o.holes||[]).map(q=>R(...q)))}
      /* a flat thing painted on a face (a poster, a number, a line on the road with flat:true) that never fights the face under it: b.decal(0,2,.2, 1.2,.8, col, {uv:[0,0,1,1]}) */
      decal(x,y,z,w,h,col,o={}){const q={...o,decal:o.layer||1};
        this._in(x,y,z,o.flat?{...o,rx:(o.rx||0)-Math.PI/2}:o,()=>this.quad(v3(-w/2,-h/2,0),v3(w/2,-h/2,0),v3(w/2,h/2,0),v3(-w/2,h/2,0),col,q))}
      /* a window in a wall that faces +z (ry turns it): a surround standing proud, the glass sunk in it, bars, a sill. The glass mirrors the sky and glows as night comes with lit.
         b.window(0,2.6,.2, 1.2,2.2, {col:trim, bars:[2,3], lit:.2})   ·   in a b.wall opening: {inset:.16, frame:0} */
      window(x,y,z,w,h,o={}){
        const f=o.frame??.07,out=o.out??.06,ins=o.inset||0,trim=o.col||C.cream,bar=o.bar??.035,zg=-ins,lit=o.lit===true||(typeof o.lit==='number'&&rnd()<o.lit),P={mat:'paint'};
        this._in(x,y,z,o,()=>{
          if(f>0){const d=out+ins;for(const s of[-1,1]){this.block(s*(w/2+f/2),0,out-d/2,f,h+2*f,d,trim,{...P,r:.012});this.block(0,s*(h/2+f/2),out-d/2,w,f,d,trim,{...P,r:.012})}}
          if(o.sill!==false)this.block(0,-h/2-f-.03,(out+.07-ins)/2,w+2*f+.12,.06,out+.07+ins,trim,{...P,r:.015});
          const G={mat:'glass',metal:o.shine??.7,decal:ins?0:1};
          this.quad(v3(-w/2,-h/2,zg),v3(w/2,-h/2,zg),v3(w/2,h/2,zg),v3(-w/2,h/2,zg),lit?(o.glow||[1.5,.95,.45]):(o.glass||GLASS),lit?{...G,e:-(o.e??.8)}:G);
          if(o.blind){const y0=h/2-h*o.blind;this.quad(v3(-w/2,y0,zg),v3(w/2,y0,zg),v3(w/2,h/2,zg),v3(-w/2,h/2,zg),o.blindCol||L('#d8cdb8',.8),{mat:'cloth',decal:2})}
          const[nc,nr]=o.bars||[2,2],v=this.vary;this.vary=0;
          for(const s of[-1,1]){this.box(s*(w/2-.02),0,zg+.014,.04,h,.028,trim,P);this.box(0,s*(h/2-.02),zg+.014,w,.04,.028,trim,P)}                     // the sash
          for(let i=1;i<nc;i++)this.box(-w/2+w*i/nc,0,zg+.012,bar,h,.024,trim,P);for(let j=1;j<nr;j++)this.box(0,-h/2+h*j/nr,zg+.012,w,bar,.024,trim,P);
          this.vary=v;
          if(o.shut)for(const s of[-1,1]){const sw=w/2,sx=s*(w/2+f+sw/2+.01);this.block(sx,0,.022,sw,h,.04,o.shut,{...P,r:.01});this.decal(sx,0,.0425,sw-.12,h-.14,o.shut,{...P,k:.78})}
        })}
      /* a door in a wall that faces +z: y is the threshold. A surround, a leaf with raised panels, a step, a knob; fan: a glazed light over it.
         b.door(0,0,.2, 1.1,2.3, {leaf:L('#3a2a20'), fan:.2, lit:true}) */
      door(x,y,z,w,h,o={}){
        const f=o.frame??.09,out=o.out??.07,trim=o.col||C.cream,leaf=o.leaf||L('#3a2a20'),fan=o.fan?h*(o.fan===true?.2:o.fan):0,hl=h-fan,P={mat:'paint'},lit=o.lit===true||(typeof o.lit==='number'&&rnd()<o.lit);
        this._in(x,y,z,o,()=>{
          if(f>0){for(const s of[-1,1])this.block(s*(w/2+f/2),(h+f)/2,out/2,f,h+f,out,trim,{...P,r:.014});this.block(0,h+f/2,out/2,w,f,out,trim,{...P,r:.014})}
          if(o.step!==false)this.block(0,-.06,out/2+.12,w+2*f+.2,.12,out+.3,o.stepCol||trim,{mat:'stone',r:.015,k:.85});
          this.quad(v3(-w/2,0,0),v3(w/2,0,0),v3(w/2,hl,0),v3(-w/2,hl,0),leaf,{...P,decal:1,k:.8});
          const[pc,pr]=o.panels||[2,3],gx=w*.1,gy=hl*.065,pw=(w-gx*(pc+1))/pc,ph=(hl-gy*(pr+1))/pr,v=this.vary;this.vary=0;
          for(let i=0;i<pc;i++)for(let j=0;j<pr;j++)this.block(-w/2+gx+pw/2+i*(pw+gx),gy+ph/2+j*(ph+gy),.012,pw,ph,.024,leaf,{...P,r:.012});
          this.vary=v;
          if(fan){this.block(0,hl+.02,out*.4,w,.04,out*.8,trim,P);this.quad(v3(-w/2,hl+.04,0),v3(w/2,hl+.04,0),v3(w/2,h,0),v3(-w/2,h,0),lit?(o.glow||[1.5,.95,.45]):(o.glass||GLASS),{mat:'glass',metal:.7,decal:1,...(lit?{e:-(o.e??.8)}:{})})}
          if(o.knob!==false)this.ball((o.hinge==='right'?-1:1)*(w/2-.09),hl*.47,.05,.03,o.knobCol||[1.0,.62,.20],{mat:'metal',metal:.6});
        })}
      /* a cornice, a string course or any moulding from a to b; it stands out to the right of that way (walk with the wall on your left): b.cornice([-4,6,.2],[4,6,.2], col, {h:.3, out:.22}) */
      cornice(a,b,col,o={}){
        const A=v3(...a),B=v3(...b),D=v3().subVectors(B,A).normalize(),O=v3().crossVectors(D,v3(0,1,0)).normalize(),h=o.h??.3,out=o.out??h*.7;
        const pr=o.profile||[[0,0],[.3,0],[.3,.2],[.58,.36],[.58,.5],[.9,.74],[1,.74],[1,1],[0,1]].map(([u,v])=>[u*out,v*h]),n=pr.length,q={mat:'plaster',...o};
        let ar=0;for(let i=0;i<n;i++){const p=pr[i],r=pr[(i+1)%n];ar+=p[0]*r[1]-r[0]*p[1]}const sg=ar<0?-1:1,P=(E,[u,v])=>v3(E.x+O.x*u,E.y+v,E.z+O.z*u);
        for(let i=0;i<n-(o.back?0:1);i++){const p=pr[i],r=pr[(i+1)%n],N=v3(O.x*(r[1]-p[1])*sg,-(r[0]-p[0])*sg,O.z*(r[1]-p[1])*sg).normalize();this._tn(P(A,p),P(B,p),P(B,r),col,q,N,N,N);this._tn(P(A,p),P(B,r),P(A,r),col,q,N,N,N)}
        if(o.ends!==false){const F=T.ShapeUtils.triangulateShape(pr.map(p=>new T.Vector2(p[0],p[1])),[]),Dn=D.clone().negate();for(const[i,j,k]of F){this._tn(P(A,pr[i]),P(A,pr[j]),P(A,pr[k]),col,q,Dn,Dn,Dn);this._tn(P(B,pr[i]),P(B,pr[j]),P(B,pr[k]),col,q,D,D,D)}}}
      /* an awning on a wall that faces +z: cloth falling outward from (x,y,z), a hanging edge, iron arms. col2 makes stripes: b.awning(0,3.6,.2, 3.2, col, {out:1.3, drop:.5, col2:cream, scallop:true}) */
      awning(x,y,z,w,col,o={}){
        const out=o.out??1.2,drop=o.drop??.45,val=o.valance??.2,n=o.col2?(o.stripes??Math.max(2,Math.round(w/.3))):1,c2=o.col2||col,sag=o.sag??.04,q={mat:'cloth',...o};
        this._in(x,y,z,o,()=>{
          for(let i=0;i<n;i++){const x0=-w/2+w*i/n,x1=x0+w/n,c=i%2?c2:col,nu=o.scallop?(n>1?4:Math.max(4,Math.round(w/.3)*4)):1,sc=u=>o.scallop?.5+.5*Math.abs(Math.sin(u*Math.PI*(n>1?1:Math.round(w/.3)))):1;
            this.sheet((u,v)=>[mix(x0,x1,u),-drop*v-sag*Math.sin(v*Math.PI),out*v],1,4,c,{...q,sway:(u,v)=>.12*v});
            this.sheet((u,v)=>[mix(x0,x1,u),-drop-val*v*sc(u),out+.004],nu,1,c,{...q,k:(q.k??1)*.9,sway:(u,v)=>.2+.8*v})}
          if(o.sides!==false)for(const s of[-1,1])this.tri(v3(s*w/2,0,0),v3(s*w/2,-drop,out),v3(s*w/2,-drop,0),col,{...q,k:(q.k??1)*.8});
          if(o.arms!==false){for(const s of[-1,1])this.beam([s*(w/2-.03),-drop-.02,0],[s*(w/2-.03),-drop-.02,out],.025,.025,C.iron,{mat:'metal'});this.beam([-w/2,-drop-.02,out],[w/2,-drop-.02,out],.025,.025,C.iron,{mat:'metal'})}
        })}
      /* a mass of leaves: a dark heart and many pointed leaves round it, shaded as one round crown. Put it with k.foliage and the light comes through:
         const t=new Bench; t.leaves(0,5,0, 2.4, L('#5e7d2c'), {col2:L('#2f4a1c')}); k.put(t,k.foliage) */
      leaves(x,y,z,r,col,o={}){
        const n=o.n??Math.round(120+170*r*r),ry=o.h??r*.82,ls=o.leaf??clamp(.06*r+.05,.07,.3),c2=o.col2||col.map(v=>v*.5),lumps=o.lumps??(r>1?6:3),Ls=[],sw=o.sway??1;
        for(let i=0;i<lumps;i++){const a=i/lumps*TAU+rnd()*.9,e=i?.3+.16*rnd():0;Ls.push([x+Math.cos(a)*r*e,y+(i?(rnd()-.45)*ry*.5:ry*.16),z+Math.sin(a)*r*e,r*(lumps>1?(i?.48+.12*rnd():.6):1)])}
        const hgt=py=>clamp((py-y+ry)/(2*ry)),tone=(px,py)=>{const t=hgt(py);return[0,1,2].map(j=>mix(c2[j],col[j],t*t*(3-2*t)))};
        const nm=(p,cx,cy,cz,lr)=>v3((p.x-cx)/lr*.55+(p.x-x)/r*.5,(p.y-cy)/(lr*ry/r)*.55+(p.y-y)/ry*.5+.22,(p.z-cz)/lr*.55+(p.z-z)/r*.5).normalize();
        if(o.core!==false)for(const[cx,cy,cz,lr]of Ls){const S=o.sides??9,G=o.rings??5,rh=lr*ry/r,ph=rnd()*9,q={mat:'leaf',k:o.k??1,ao:(px,py)=>.5+.5*hgt(py),sway:(px,py)=>sw*(.25+.4*hgt(py))};   // the body of the crown: lumps lit as one round mass
          const pt=(i,j)=>{const t=(j/G-.5)*Math.PI,a=i/S*TAU,wb=.84+.16*Math.sin(a*3+ph+j*1.7);return v3(cx+Math.cos(a)*Math.cos(t)*lr*wb,cy+Math.sin(t)*rh*.94,cz+Math.sin(a)*Math.cos(t)*lr*wb)};
          for(let j=0;j<G;j++)for(let i=0;i<S;i++){const A=pt(i,j),B=pt(i+1,j),C_=pt(i+1,j+1),D=pt(i,j+1),nA=nm(A,cx,cy,cz,lr),nB=nm(B,cx,cy,cz,lr),nC=nm(C_,cx,cy,cz,lr),nD=nm(D,cx,cy,cz,lr);
            if(j)this._tn(A,B,C_,tone,q,nA,nB,nC);if(j<G-1)this._tn(A,C_,D,tone,q,nA,nC,nD)}}
        const N=v3(),Tn=v3(),B=v3(),p=v3();
        for(let i=0;i<n;i++){const[cx,cy,cz,lr]=Ls[i%lumps],u=rnd()*2-1,a=rnd()*TAU,s=Math.sqrt(1-u*u),dy=u<-.5?-.5+(u+.5)*.35:u;                    // few leaves hang under the crown
          N.set(Math.cos(a)*s,dy,Math.sin(a)*s).normalize();const d=lr*(o.core===false?.25+.85*rnd():.95+.17*rnd());p.set(cx+N.x*d,cy+N.y*d*ry/r,cz+N.z*d);
          let hid=false;for(const[ax,ay,az,ar]of Ls)if(ar!==lr&&Math.hypot(p.x-ax,(p.y-ay)*r/ry,p.z-az)<ar*.9){hid=true;break}if(hid)continue;                // not inside a neighbour
          const sz=ls*(.75+.5*rnd());Tn.set(rnd()-.5,rnd()*.6-.55,rnd()-.5).cross(N);if(Tn.lengthSq()<1e-4)Tn.set(1,0,0).cross(N);Tn.normalize();B.crossVectors(N,Tn);
          const tilt=(rnd()-.5)*1.0,Bx=B.clone().multiplyScalar(Math.cos(tilt)).addScaledVector(N,Math.sin(tilt)),Tx=Tn.clone().addScaledVector(N,.25+.3*rnd()).normalize();
          const tip=p.clone().addScaledVector(Tx,sz*1.15),tail=p.clone().addScaledVector(Tx,-sz*.75),l=p.clone().addScaledVector(Bx,sz*.4).addScaledVector(Tx,-sz*.1),rg=p.clone().addScaledVector(Bx,-sz*.4).addScaledVector(Tx,-sz*.1);
          const n1=nm(p,cx,cy,cz,lr),w=(rnd()<.14?1.22:.9+.2*rnd())*(o.k??1),c=tone(p.x,p.y).map(v=>v*w),h=hgt(p.y),q={mat:'leaf',ao:.5+.5*h,sway:sw*(.45+.55*rnd()),v:rnd()};
          this.tri(tail,rg,tip,c,q,n1,n1,n1);this.tri(tail,tip,l,c,q,n1,n1,n1)}}
      geometry(){
        const g=new T.BufferGeometry(),n=this.n,S=(a,k)=>a.slice(0,n*k); if(!n)this._room(3);
        g.setAttribute('position',new T.BufferAttribute(S(this.P,3),3));g.setAttribute('aN',new T.BufferAttribute(S(this.N,4),4,true));g.setAttribute('aC',new T.Float16BufferAttribute(S(this.K,4),4));g.setAttribute('aO',new T.BufferAttribute(S(this.O,4),4,true));
        if(this.V)g.setAttribute('uv',new T.BufferAttribute(S(this.V,2),2));g.computeBoundingSphere();return g}
      mesh(m=solid){const g=this.geometry();if(m.uniforms.uTex&&!g.attributes.uv)g.setAttribute('uv',new T.BufferAttribute(new Float32Array(this.n*2).fill(-1),2));for(const k in g.attributes)drop(g.attributes[k]);const o=new T.Mesh(g,m);o.userData.tris=this.n/3;return o}
    }

    const add=(o,opt={})=>{if(opt.mirror===false)o.traverse(q=>q.layers.set(1));if(opt.shadow===false)o.traverse(q=>q.userData.noShadow=true);
      else o.traverse(q=>{if(q.isMesh&&!q.userData.noShadow&&(opt.shadow===true||!(q.material?.transparent&&q.material.depthWrite===false)))q.layers.enable(2)});   // layer 2 is what the sun sees: whatever is on it casts a shadow
      if(opt.crease!==false)o.traverse(q=>{if(q.isMesh&&q.material&&!q.material.transparent&&q.material.depthWrite!==false)q.layers.enable(3)});                                   // layer 3 is what is solid: the darkness in creases is read from it
      if(opt.order)o.renderOrder=opt.order;sink.group.add(o);return o};
    const put=(b,m,opt)=>add(b.mesh(m||solid),opt);
    const lamp=(p,k=3,size=1.6,col=WARM,g=1)=>{const l={p,c:v3(...col).multiplyScalar(k)};sink.lamps.push(l);if(g&&size)l.glow=glow(p,size,col,g);return l};
    const glow=(p,size,col=WARM,k=1,o={})=>{const g={p,c:col.map(c=>c*k),size,beat:o.beat||[0,0,0],live:!!o.live};sink.glows.push(g);return g};
    const wire=(a,b,sag=0,n=12,o={})=>{const W=sink.wires,r=o.r??.011,ink=[...(o.col||[0,0,0]),o.flow||0],q=t=>v3().lerpVectors(a,b,t).add(v3(0,-sag*4*t*(1-t)));let len=W.len;for(let i=0;i<n;i++){const A=q(i/n),B=q((i+1)/n),d=v3().subVectors(B,A),l=d.length();d.normalize();
      for(const[p,s,x]of[[A,-1,len],[A,1,len],[B,1,len+l],[A,-1,len],[B,1,len+l],[B,-1,len+l]]){W.p.push(p.x,p.y,p.z);W.d.push(d.x,d.y,d.z);W.s.push(s,x,r);W.k.push(...ink)}len+=l}W.len=o.flow?len:0};
    /* a thread of light through many points: colour numbers above 1 shine; flow makes pulses run along it */
    const thread=(pts,o={})=>{const q=pts.map(p=>p.isVector3?p:v3(...p));for(let i=0;i<q.length-1;i++)wire(q[i],q[i+1],o.sag||0,o.sag?8:1,{r:o.r??.03,col:o.col||[2.4,1.2,.45],flow:o.flow||0})};
    const mist=(s,u,y,w,h,o={})=>{const p=at(s,u,y);sink.mists.push([p.x,p.y,p.z,w,h,o.seed??rnd(),o.veil||0])};
    const smudge=(s,u,rx,rz,k=.5,turn=0,y)=>{const p=at(s,u,(y??ground(s,u))+.03);sink.smudges.push([p.x,p.y,p.z,k,head(s)+turn,rx,rz,0])};

    /* one thing many times: b is a Bench built round its own origin (b.own()), spots say where.
       A spot: {s,u,y (above the ground),turn,k (size),lean,seed,col (tint)} or {p:Vector3,...} */
    function scatter(b,spots,m=solid,opt={}){
      const g=b.geometry(),I=new T.InstancedBufferGeometry(),P=[],R=[],K=[],box=new T.Box3();for(const k in g.attributes)I.setAttribute(k,drop(g.attributes[k]));
      if(m.uniforms.uTex&&!I.attributes.uv)I.setAttribute('uv',new T.BufferAttribute(new Float32Array(b.n*2).fill(-1),2));let big=0;
      for(const q of spots){const p=q.p||at(q.s,q.u,(q.y??0)+(q.abs?0:ground(q.s,q.u))),k=q.k??1;P.push(p.x,p.y,p.z,k);R.push((q.p?0:head(q.s))+(q.turn||0),q.seed??rnd(),q.lean||0,0);K.push(...(q.col||[1,1,1]));box.expandByPoint(p);big=Math.max(big,k)}
      inst(I,'iPos',P,4);inst(I,'iRot',R,4);inst(I,'iCol',K,3);I.instanceCount=spots.length;
      const s=box.getBoundingSphere(new T.Sphere());s.radius+=(g.boundingSphere.radius+g.boundingSphere.center.length()+(opt.reach||0))*big;I.boundingSphere=s;
      const o=new T.Mesh(I,m.many());o.userData.tris=b.n/3*spots.length;if(opt.reach===Infinity)o.frustumCulled=false;return add(o,opt);
    }
    /* a picture painted on a canvas, for signs, awnings, posters, patterned cloth. Three small ones a place, please */
    function canvas(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');draw(x,w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.NoColorSpace;t.generateMipmaps=true;t.minFilter=T.LinearMipmapLinearFilter;t.anisotropy=16;
      t.again=()=>{x.clearRect(0,0,w,h);draw(x,w,h);t.needsUpdate=true};return t}
    /* small things in the air, a box of them round the eye: rain, snow, dust, leaves, petals, sparks */
    function drift(o){
      const n=o.n||400,g=quadG(n),R=[];for(let i=0;i<n;i++)R.push(rnd(),rnd(),rnd(),rnd());inst(g,'iR',R,4);
      const shape={dot:0,leaf:1,streak:2}[o.shape||'dot'],c=o.col||[.9,.9,.9],c2=o.col2||c;
      const own={uBox:{value:v3(...(o.box||[26,12,34]))},uVel:{value:v3(...(o.vel||[.3,-.4,.1]))},uBit:{value:new T.Vector4(o.size||.02,o.long||1,shape,o.glow||0)},uInk:{value:new T.Vector4(...c,o.alpha??1)},uInk2:{value:v3(...c2)},uAmt:{value:o.amount??1},uTurb:{value:o.turb??.25}};
      const m=new T.Mesh(g,mat(DRIFT_V,DRIFT_F,{transparent:true,depthWrite:false,side:T.DoubleSide},own));m.frustumCulled=false;m.renderOrder=o.order||8;m.userData.tris=n*2;m.amount=v=>{own.uAmt.value=v;m.visible=v>.002};m.vel=own.uVel.value;add(m,{mirror:false,shadow:false});return m;
    }
    /* birds that cross the place: they fly from one point to another and come round again.
       {n, from:[s,u,y], to:[s,u,y], every (seconds between passes), speed (m/s), spread:[along,side,up], size, col:[body,wing,tip], tints:[[r,g,b],...], flap, glide} */
    function flock(o={}){
      const n=o.n||7,A=at(...o.from),B=at(...o.to),D=v3().subVectors(B,A),len=D.length(),sp=o.speed||9,every=Math.max(o.every||16,len/sp+1),z=o.size||1,[cb,cw,ct]=o.col||[L('#2a2622'),L('#3a3430'),L('#161412')],[sa,ss,su]=o.spread||[14,5,2.5];
      const b=new Bench;b.own();b.vary=0;
      b.tube([0,0,.26*z],[0,.01*z,-.05*z],.012*z,.062*z,6,cb,{cap:false});b.tube([0,.01*z,-.05*z],[0,.03*z,-.30*z],.062*z,.03*z,6,cb,{cap:false});b.tube([0,.03*z,-.30*z],[0,.02*z,-.40*z],.034*z,.0,5,cb,{cap:false});
      b.tri(v3(-.07*z,0,.20*z),v3(.07*z,0,.20*z),v3(0,0,.50*z),cb,{k:.8});                                                       // tail
      for(const q of[-1,1]){const P=(x,zz)=>v3(q*x*z,.02*z,zz*z),w=x=>({v:x});
        b.tri(P(.04,-.20),P(.04,.12),P(.42,.10),cw,w(0),v3(0,1,0),v3(0,1,0),v3(0,1,0));b.tri(P(.04,-.20),P(.42,.10),P(.44,-.16),cw,w(0),v3(0,1,0),v3(0,1,0),v3(0,1,0));
        b.tri(P(.44,-.16),P(.42,.10),P(.98,.14),ct,w(0),v3(0,1,0),v3(0,1,0),v3(0,1,0));b.tri(P(.44,-.16),P(.98,.14),P(.86,-.05),ct,w(0),v3(0,1,0),v3(0,1,0),v3(0,1,0))}
      for(let i=0;i<b.n;i++)b.O[i*4+2]=Math.min(255,Math.abs(b.P[i*3])/z*255);                                                     // how far out on the wing
      const yaw=Math.atan2(D.x,-D.z),spots=[];for(let i=0;i<n;i++)spots.push({p:A.clone().add(v3(rr(-ss,ss),rr(-su,su),0).applyAxisAngle(v3(0,1,0),-yaw)),turn:yaw,k:rr(.85,1.15),seed:(i/n)*sa/len*(len/sp/every)+rr(0,.02),col:o.tints?o.tints[i%o.tints.length]:[1,1,1]});
      const m=material({uniforms:{uFly:[D.x,D.y,D.z],uGo:[every,every*sp/len,o.flap||9,o.glide??.35]},thin:.25,
        move:'float fl=sin(uT*uGo.z*(.9+.2*fract(seed*91.))+seed*400.-v*1.3),gl=smoothstep(uGo.w-.25,uGo.w+.25,.5+.5*sin(uT*.4+seed*300.));float an=(fl*.8+.12)*mix(.14,1.,gl);p.y+=v*an*.55;p.x*=1.-.2*abs(an)*v;',
        wind:'float go=fract(uT/uGo.x+seed)*uGo.y;w.xyz+=uFly*min(go,1.)+vec3(0.,sin(uT*1.3+seed*200.)*.25,0.);if(go>1.)w.xyz=vec3(0.,-9999.,0.);'});
      return scatter(b,spots,m,{reach:Infinity,mirror:o.mirror,shadow:false});
    }
    /* telegraph poles with four wires, on the left of the track. The wires run on a little past the first and the last */
    function poles(list,o={}){
      const b=o.bench||new Bench,U0=o.u??-7.6,h=o.h??6.5;const heads=[];
      for(const s of list){b.at(s,U0,o.ground===false?0:ground(s,U0));heads.push(pole(b,h,o.col||C.wood))}
      heads.forEach((p,i)=>{if(i)p.forEach((e,k)=>wire(heads[i-1][k],e,.55+.12*k))});
      if(o.loose!==false&&heads.length>1)for(const[a,z]of[[0,1],[heads.length-1,heads.length-2]])heads[a].forEach((e,k)=>{const d=e.clone().sub(heads[z][k]).multiplyScalar(.5);wire(e,e.clone().add(d).setY(e.y-.4),.2,6)});
      if(!o.bench)put(b);return heads;
    }
    function pole(b,h=6.5,W=C.wood){const a=rr(-.035,.035),f=rr(-.03,.03),top=[a*h,h,f*h];
      b.tube([0,-.3,0],top,.13,.09,7,W,{k:.75});
      for(const y of[.35,.85]){const q=[a*(h-y),h-y,f*(h-y)];b.box(q[0],q[1],q[2],1.75,.10,.09,W,{k:.7});
        for(const x of[-.72,.72])b.tube([q[0]+x,q[1]+.05,q[2]],[q[0]+x,q[1]+.2,q[2]],.045,.03,5,C.bone)}
      b.beam([a*(h-1.5),h-1.5,f*(h-1.5)],[a*(h-.4)+.55,h-.42,f*(h-.4)],.04,.04,W);
      return[-.72,.72].flatMap(x=>[.35,.85].map(y=>b.pt(a*(h-y)+x,h-y+.2,f*(h-y))))}
    /* a rail head or any long ribbon that follows the track */
    function strip(b,u,s0,s1,w,y0,y1,col,o={}){const st=2.2;for(let s=s0;s<s1;s+=st){const e=Math.min(s1,s+st),A=(k,q,y)=>at(k,u+q*w/2,y+rail(k));
      b.quad(A(s,-1,y1),A(s,1,y1),A(e,1,y1),A(e,-1,y1),col,o);b.quad(A(s,-1,y0),A(s,-1,y1),A(e,-1,y1),A(e,-1,y0),col,{...o,metal:.1});b.quad(A(s,1,y1),A(s,1,y0),A(e,1,y0),A(e,1,y1),col,{...o,metal:.1})}}
    /* sleepers whose chance is counted from the nearest end of the place, so that both sides of a passage lay the same ones */
    const hashN=n=>{let x=Math.imul((n|0)^0x5bd1e995,0x27d4eb2f);x^=x>>>15;x=Math.imul(x,0x85ebca6b);x^=x>>>13;return(x>>>0)/4294967296};
    function sleepers(b,s0,s1,gaps=0,lift=0){const v=b.vary;b.vary=0;
      for(let n=Math.ceil(s0/BED-1e-6);n*BED<s1-1e-6;n++){const s=n*BED,o=n-Math.round((Math.abs(s-site.in)<Math.abs(s-site.out)?site.in:site.out)/BED),j=o*7,g=(a,z,i)=>a+(z-a)*hashN(j+i);
        if(hashN(j)<gaps*smooth((Math.abs(o)*BED-9)/8))continue;
        b.at(s,g(-.05,.05,1),rail(s),g(-.03,.03,2));b.box(0,g(-.055,-.012,3)+lift,0,2.56,.11,.24,C.pale,{rz:g(-.012,.012,4),k:g(.6,1,5)*g(.72,1.28,6)})}
      b.vary=v}
    /* an enamel station sign on two posts. Its face looks at the coming wagon */
    function sign(text,o={}){
      const s=o.s??site.stop+12,u=o.u??(((site.def.look?.side||[1])[0]<0)?-3.4:3.4),Z=o.size||1,H0=o.h??2.35,w=(o.w??Math.max(1.5,.36*text.length+.7))*Z,h=.56*Z,b=new Bench,F=o.face||'#17364a',I=o.ink||'#f1e6d2',post=o.post||C.iron,sd=seed;b.vary=.05;
      b.on(s,u,o.y||0,o.turn??(u>0?.22:-.22));
      const t=canvas(2048,Math.round(2048*h/w/4)*4,(x,W,Hh)=>{const keep=seed;seed=sd;x.fillStyle=F;x.fillRect(0,0,W,Hh);x.strokeStyle=I;x.lineWidth=Hh*.045;const m=Hh*.085;x.strokeRect(m,m,W-2*m,Hh-2*m);
        x.fillStyle=I;x.textAlign='center';x.textBaseline='alphabetic';let z=Hh*.60;x.font=`600 ${z}px Ysabeau, Optima, Candara, sans-serif`;try{x.letterSpacing=z*.05+'px'}catch{};const tw=x.measureText(text).width;if(tw>W*.84){z*=W*.84/tw;x.font=`600 ${z}px Ysabeau, Optima, Candara, sans-serif`}
        x.fillText(text,W/2,Hh*.5+z*.335);
        const g=x.createLinearGradient(0,0,0,Hh);g.addColorStop(0,'rgba(255,255,255,.10)');g.addColorStop(.5,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(20,10,0,.22)');x.fillStyle=g;x.fillRect(0,0,W,Hh);
        for(let i=0;i<9;i++){const e=rnd(),px_=rnd()<.5?rnd()*W:(rnd()<.5?rnd()*m:W-rnd()*m),py_=e<.5?rnd()*m*.8:Hh-rnd()*m*.8,r=(2+rnd()*rnd()*13)*W/1024;x.fillStyle='rgba(66,38,26,.92)';x.beginPath();x.ellipse(px_,py_,r*1.3,r,rnd()*3,0,7);x.fill()}
        for(const X of[.035,.965]){x.fillStyle='rgba(30,24,20,.85)';x.beginPath();x.arc(W*X,Hh/2,Hh*.035,0,7);x.fill()}seed=keep});
      document.fonts?.load('600 40px Ysabeau').then(()=>t.again(),()=>{});                      // the letters wait for the type
      const y=H0;for(const x of[-w*.36,w*.36]){b.tube([x,-.2,-.05],[x,y+h*.5+.12,-.05],.045,.04,8,post);b.lathe([[y+h*.5+.12,.045],[y+h*.5+.17,.07],[y+h*.5+.24,.035],[y+h*.5+.27,0]],8,post,{x,z:-.05})}
      b.box(0,y,0,w+.06,h+.06,.035,post);
      const q=[v3(-w/2,y-h/2,.021),v3(w/2,y-h/2,.021),v3(w/2,y+h/2,.021),v3(-w/2,y+h/2,.021)],r=[v3(w/2,y-h/2,-.021),v3(-w/2,y-h/2,-.021),v3(-w/2,y+h/2,-.021),v3(w/2,y+h/2,-.021)];
      b.quad(...q,[1,1,1],{uv:[0,0,1,1],metal:.16,mat:'enamel',e:o.glow||1e-4});b.quad(...r,[1,1,1],{uv:[0,0,1,1],metal:.16,mat:'enamel',e:1e-4});
      if(o.lamp){b.pipe([[0,y+h/2,-.03],[0,y+h/2+.42,-.03],[0,y+h/2+.52,.12],[0,y+h/2+.48,.34]],.014,6,post);b.tube([0,y+h/2+.50,.34],[0,y+h/2+.38,.38],.03,.13,12,post,{cap:false});b.tube([0,y+h/2+.41,.37],[0,y+h/2+.36,.38],.05,.04,8,C.lit,{e:2});lamp(b.pt(0,y+h/2+.28,.55),o.lamp===true?1.3:o.lamp,.9,WARM,.5)}
      const m=put(b,material({tex:t}));if(site.land)smudge(s,u,w*.6,.35,.4);return m;
    }
    return {T,C,L,WARM,TAU,clamp,smooth,mix,wave,ridge,v3,rnd,rr,site,tr,stop:site.stop,in:site.in,out:site.out,far:site.far,at,head,rail,ground,on:(s,u,y=0)=>at(s,u,ground(s,u)+y),where:tr.where,
      Bench,add,put,lamp,glow,wire,thread,mist,smudge,scatter,canvas,drift,flock,poles,pole,strip,sleepers,sign,material,mat,solid,get foliage(){return foliage()},LEAF,MAT,AIR,SHADE,U,quadG,inst,sink,reseed:n=>{seed=n},seed:()=>seed};
  }

  /* what a kit fills, and how it becomes meshes */
  const makeSink=()=>({group:new T.Group(),lamps:[],glows:[],wires:{p:[],d:[],s:[],k:[],len:0},mists:[],smudges:[],glowG:null});
  function setGlows(S){const G=S.glows,g=S.glowG;inst(g,'aC',G.flatMap(q=>[q.p.x,q.p.y,q.p.z]),3);inst(g,'aCol',G.flatMap(q=>q.c),3);inst(g,'aSize',G.map(q=>q.size),1);inst(g,'aBeat',G.flatMap(q=>q.beat),3);g.instanceCount=G.length}
  function finish(S){
    if(S.wires.p.length){const W=S.wires,g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(W.p,3));g.setAttribute('aDir',new T.Float32BufferAttribute(W.d,3));g.setAttribute('aSide',new T.Float32BufferAttribute(W.s,3));g.setAttribute('aInk',new T.Float32BufferAttribute(W.k,4));
      const m=new T.Mesh(g,wireM);m.renderOrder=5;m.frustumCulled=false;m.userData={tris:W.p.length/9,noShadow:true};S.group.add(m)}S.wires=null;
    if(S.smudges.length){const g=quadG(S.smudges.length);inst(g,'iPos',S.smudges.flatMap(q=>q.slice(0,4)),4);inst(g,'iRot',S.smudges.flatMap(q=>q.slice(4)),4);const m=new T.Mesh(g,smudgeM);m.frustumCulled=false;m.renderOrder=1.5;m.layers.set(1);m.userData={tris:S.smudges.length*2,noShadow:true};S.group.add(m)}
    if(S.mists.length){const M=S.mists,g=quadG(M.length);inst(g,'aC',M.flatMap(q=>q.slice(0,3)),3);inst(g,'aSize',M.flatMap(q=>q.slice(3,5)),2);inst(g,'aR',M.flatMap(q=>q.slice(5)),2);const m=new T.Mesh(g,mistM);m.frustumCulled=false;m.renderOrder=6;m.layers.set(1);m.userData={tris:M.length*2,noShadow:true};S.group.add(m)}
    if(S.glows.length){S.glowG=quadG(0);setGlows(S);const m=new T.Mesh(S.glowG,glowM);m.frustumCulled=false;m.renderOrder=7;m.userData={tris:S.glows.length*2,noShadow:true};S.group.add(m);S.live=S.glows.some(g=>g.live)}
  }
  /* glows that move or change keep their list fresh */
  function freshGlows(S){const G=S.glows,a=S.glowG.attributes;G.forEach((q,i)=>{if(!q.live)return;a.aC.setXYZ(i,q.p.x,q.p.y,q.p.z);a.aCol.setXYZ(i,...q.c);a.aSize.setX(i,q.size)});a.aC.needsUpdate=a.aCol.needsUpdate=a.aSize.needsUpdate=true}

  /* a place's own horizon: up to four painted layers, farthest first, each a height by direction.
     a is the direction in radians, 0 where the track points at the stop and growing to the right; h gives height over distance */
  function horizon(hz,head0){
    const n=4096,d=new Uint16Array(n*4),Ls=(hz.layers||[]).slice(0,4),V=(a,b,c,e)=>new T.Vector4(a,b,c,e);
    for(let i=0;i<n;i++){const a=(i+.5)/n*TAU-Math.PI;for(let j=0;j<4;j++)d[i*4+j]=H(Ls[j]?Math.max(-1,Ls[j].h(a)):-1)}
    const t=new T.DataTexture(d,n,1,T.RGBAFormat,T.HalfFloatType);t.wrapS=T.RepeatWrapping;t.magFilter=t.minFilter=T.LinearFilter;t.needsUpdate=true;
    const pad=f=>[0,1,2,3].map(i=>f(Ls[i]));
    return {tex:t,A:new T.Vector2(head0-Math.PI,1/TAU),C:pad(l=>l?V(...l.col,l.haze??.5):V(0,0,0,-1)),L:pad(l=>V(...(l?.lights||[0,60,1,0]))),S:pad(l=>V(l?.relief??.5,l?.snow||0,0,0)),G:v3(...(hz.glow||[1.6,1.0,.5]))};
  }

  /* the ground: a sheet of land that follows the track, fine near it and coarse far away */
  function* layLand(site,k){
    const D=site.def.land,tr=site.tr,cell=D.cell||1.4,far=D.far||700,wide=D.wide||460,bed=D.bed===false?null:{w:1.75,y:-.06,blend:1.8,...D.bed};
    const S=[],O=[];{let s=(D.from??site.in-16),st=cell;const flat=site.out+(D.fine??30);while(s<site.stop+far){S.push(s);if(s>flat)st*=1.08;s+=st}
      let o=0,t=.6;const half=[0];while(o<wide){o+=t;half.push(o);t*=o<3?1:1.14}O.push(...half.slice(1).reverse().map(v=>-v),...half)}
    const nr=S.length,nc=O.length,Y=new Float32Array(nr*nc),W=new Float32Array(nr*nc*2);
    const ends=[[site.in,PASSES[site.i-1]],[site.out,PASSES[site.i]]].filter(q=>q[1]&&q[1].housed);
    const Hf=D.height||(()=>0);
    const height=(s,u)=>{let y=Hf(s,u);if(!bed)return y;let w=bed.w,b=bed.blend;for(const[e]of ends){const z=1-smooth((Math.abs(s-e)-25)/9);w=mix(w,5.2,z);b=mix(b,3,z)}const r=tr.rail(s)+bed.y;return mix(r,y,smooth((Math.abs(u)-w)/b))};
    for(let i=0;i<nr;i++){const x0=tr.px(S[i]);for(let j=0;j<nc;j++){const[s,u]=tr.where(x0+O[j],-S[i]),q=i*nc+j;W[q*2]=s;W[q*2+1]=u;Y[q]=height(s,u)}if(i%6===5)yield}
    const find=(a,v)=>{let lo=0,hi=a.length-2;while(lo<hi){const m=(lo+hi+1)>>1;if(a[m]<=v)lo=m;else hi=m-1}return lo};
    site.land={Y,S,O,height,h(s,u){const p=k.at(s,u),z=-p.z,i=find(S,z),x=p.x-tr.px(z),j=find(O,x);const f=clamp((z-S[i])/(S[i+1]-S[i])),g=clamp((x-O[j])/(O[j+1]-O[j])),y=(a,b)=>Y[(i+a)*nc+j+b];
      return f>g?y(0,0)+(y(1,0)-y(0,0))*f+(y(1,1)-y(1,0))*g:y(0,0)+(y(0,1)-y(0,0))*g+(y(1,1)-y(0,1))*f}};
    const n=nr*nc,P=new Float32Array(n*3),N=new Int8Array(n*4),K=new Uint16Array(n*4),G=new Uint8Array(n*4),I=new Uint32Array((nr-1)*(nc-1)*6);
    const col=typeof D.col==='function'?D.col:()=>D.col||[.3,.27,.22], wet=typeof D.wet==='function'?D.wet:()=>D.wet||0, rough=typeof D.rough==='function'?D.rough:()=>D.rough??.6, calm=typeof D.calm==='function'?D.calm:()=>D.calm||0, pave=D.pave?(typeof D.pave.where==='function'?D.pave.where:()=>1):null;
    for(let i=0;i<nr;i++){for(let j=0;j<nc;j++){const q=i*nc+j,s=W[q*2],u=W[q*2+1],y=Y[q],x=tr.px(S[i])+O[j];P[q*3]=x;P[q*3+1]=y;P[q*3+2]=-S[i];
        const i0=Math.max(0,i-1),i1=Math.min(nr-1,i+1),j0=Math.max(0,j-1),j1=Math.min(nc-1,j+1);
        const gx=(Y[i*nc+j1]-Y[i*nc+j0])/(O[j1]-O[j0]), xs=(tr.px(S[i1])-tr.px(S[i0]))/(S[i1]-S[i0]), gs=(Y[i1*nc+j]-Y[i0*nc+j])/(S[i1]-S[i0])-gx*xs, l=Math.hypot(gx,1,gs);
        const up=1/l;N[q*4]=i8(-gx/l);N[q*4+1]=i8(up);N[q*4+2]=i8(gs/l);
        const c=col(s,u,y,up);K[q*4]=H(c[0]);K[q*4+1]=H(c[1]);K[q*4+2]=H(c[2]);K[q*4+3]=H(clamp(c[3]??wet(s,u,y,up)));
        let bw=bed?bed.w:0;if(bed)for(const[e]of ends)bw=mix(bw,3.4,1-smooth((Math.abs(s-e)-25)/9));
        G[q*4]=clamp(rough(s,u,y,up)/2)*255;G[q*4+3]=clamp(calm(s,u,y,up))*255;G[q*4+2]=pave?clamp(pave(s,u,y,up))*255:0;G[q*4+1]=bed&&bed.stone!==false?255*(1-smooth((Math.abs(u)-bw*.86)/(bed.blend*.55))):0}
      if(i%5===4)yield}
    let w=0;for(let i=0;i<nr-1;i++)for(let j=0;j<nc-1;j++){const a=i*nc+j;I[w++]=a;I[w++]=a+1;I[w++]=a+nc+1;I[w++]=a;I[w++]=a+nc+1;I[w++]=a+nc}
    const g=new T.BufferGeometry();g.setAttribute('position',drop(new T.BufferAttribute(P,3)));g.setAttribute('aN',drop(new T.BufferAttribute(N,4,true)));g.setAttribute('aC',drop(new T.Float16BufferAttribute(K,4)));g.setAttribute('aG',drop(new T.BufferAttribute(G,4,true)));g.setIndex(drop(new T.BufferAttribute(I,1)));
    g.boundingSphere=new T.Sphere(v3(),1e5);
    const m=new T.Mesh(g,landM);m.renderOrder=1;m.frustumCulled=false;m.userData.tris=I.length/3;if(!site.def.water)m.layers.set(1);k.add(m);site.land.mesh=m;
    { let lo=1e9,hi=-1e9;for(let q=0;q<n;q++)if(Math.abs(W[q*2]-site.stop)<170&&Math.abs(W[q*2+1])<130){lo=Math.min(lo,Y[q]);hi=Math.max(hi,Y[q])}   // flat ground casts nothing: only hills and dunes are shown to the sun
      if(!(site.def.shadow?.land??hi-lo>3))m.layers.disable(2) }
    yield;
  }
  const landM=mat(LAND_V.replace('vG=vec4(aC.a,aG.xyz)','vG=vec4(aC.a,aG.x*2.,aG.yz)'),LAND_F,{side:T.DoubleSide});

  /* rails and sleepers for a place that does not lay its own */
  function* layRails(site,k){
    const R=site.def.track?.rails||{},s0=site.in-13,s1=site.far;
    for(let c=s0;c<s1;c+=84){const b=new k.Bench,e=Math.min(s1,c+84);b.vary=.3;
      for(const u of[-.76,.76]){k.strip(b,u,c,e,.075,-.05,.105,C.rail,{metal:.95});k.strip(b,u,c,e,.17,-.05,.02,C.rust,{metal:.05})}
      k.sleepers(b,c,e,R.gaps??0,R.lift||0);k.put(b);yield}
  }
  return {v3,mat,solid,quadG,inst,makeKit,makeSink,finish,setGlows,freshGlows,horizon,layLand,layRails,material,glowM};
}
