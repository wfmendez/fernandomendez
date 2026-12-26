/* ---------- The ride: scroll position becomes distance along the rails ----------
   A place is told in beats. Its first beat is the place itself (the wagon rests at `track.arrive`); every beat after it
   is one project (the wagon rests at `track.rests[k]`). The page holds one section (`.leg`) for each beat:
     <section class="leg place"   data-at="peru">                the place beat of the place 'peru'
     <section class="leg project" data-at="peru" data-rest="0">   its first project beat
   The lake at both ends has one beat each. */
const legs=[...document.querySelectorAll('.leg')], frames=legs.map(l=>l.firstElementChild);
const marks=[...document.querySelectorAll('.line a')], lineFill=$('.line i');
const LAST=LINE.length-1;            // the last place: the engine counts places
const END=legs.length-1;             // the last beat: the ride counts beats

/* A place counts its own metres. The ride counts metres of the whole line, with 0 at the first stop.
   Between two stops the wagon leaves one place at its `out` and enters the next at its `in`: there the places change. */
const STATIONS=LINE.map((key,i)=>{
  const def=PLACES[key]||PLACES.blank, t=def.track||{}, stop=t.stop??100;
  const mine=legs.filter(l=>l.dataset.at===key), opens=mine.some(l=>l.classList.contains('place'));
  const n=Math.max(1,mine.filter(l=>!l.classList.contains('place')).length), rests=(t.rests&&t.rests.length?t.rests:[stop]).slice(0,n);
  while(rests.length<n)rests.push(rests[rests.length-1]+20);            // a place that does not say yet where each project rests
  const arrive=opens?t.arrive??rests[0]-25:rests[0], last=rests[n-1];
  /* a place that opens with its own beat is entered 39 m before that rest, so that the passage has cleared when the wagon stands there */
  return {i,key,def,stop,arrive,rests,last,in:t.in??Math.min(stop-50,arrive-39),out:t.out??last+(PASSES[i]&&PASSES[i].housed?64:46),id:(mine[0]||legs[0]).id};
});
STATIONS.forEach((p,i)=>{                                       // sleepers keep their beat through the passage
  if(i){const q=STATIONS[i-1];p.in-=(((p.in-q.out)%BED)+BED)%BED;p.at=q.at+(q.out-q.stop)+(p.stop-p.in)}else p.at=0;
  p.from=i?p.at-(p.stop-p.in):-1e4; p.to=i<LAST?p.at+(p.out-p.stop):1e4;
  p.far=p.def.track?.end??p.out+30;                             // where its rails end
  p.local=g=>p.stop+g-p.at;                                     // metres of the line into its own metres
});
const stationAt=g=>{let i=0;while(i<LAST&&g>=STATIONS[i+1].from)i++;return i};

/* the beats, in the order of the page */
const BEATS=legs.map((leg,b)=>{
  const st=STATIONS.find(p=>p.key===leg.dataset.at)||STATIONS[b?LAST:0], place=leg.classList.contains('place'), k=place?-1:+(leg.dataset.rest||0);
  const s=place?st.arrive:st.rests[k]??st.last;
  return {b,i:st.i,st,place,k,s,at:st.at+s-st.stop,id:leg.id,leg,panel:!!leg.querySelector('.panel')};
});
const STOPS=BEATS.map(q=>q.at);
const REACH=BEATS.map((q,b)=>b===0?[0,7]:b===END?[-5,0]:q.place?[-3,2.5]:[-3,3]);   // how far the wagon creeps while a beat holds
/* the beat of a place at one of its own metres (nothing given: its first project), or -1 */
const beatAt=(i,s)=>{const p=STATIONS[i];return BEATS.findIndex(q=>q.i===i&&Math.abs(q.s-(s??p.rests[0]))<.01)};

/* ---------- Where the camera looks from each rest ----------
   A place gives one framing in `look` (aim, side, horizon, …) and may give one for each rest in `look.views`:
     views:{place:{aim,side,horizon,…}, project:{…} or projects:[{…},{…},…], leave:{…}}
   The same may be written as look.place:{…} and look.rests:[{…},{…},…] (one per project rest); views wins where both are given.
   Whatever a view leaves out comes from `look`. Without views, the aim of `look` belongs to the first project rest and
   moves along with every further rest, and the place beat looks at the same thing from farther away.
   `view(p, g)` is the framing of place p when the wagon is at metre g of the line, blended while it rolls between two rests. */
const VIEW=['aim','aimNarrow','side','horizon','reach','dim','eye','melt','soft'];
function framings(p){
  const L=p.def.look||{}, W=L.views||{}, base={};VIEW.forEach(k=>{if(L[k]!==undefined)base[k]=L[k]});
  const shift=(a,d)=>a&&d?[a[0]+d,a[1]]:a, own=k=>(W.projects&&W.projects[k])||(k===0&&W.project)||(L.rests&&L.rests[k])||null, list=[];
  const first=own(0)?{...base,...own(0)}:base;
  /* the name of a place is large and stands in the sky: the picture dims a little more behind it than behind a paragraph, unless the place says how much */
  const hush=first.dim?[Math.max(first.dim[0],.6),Math.max(first.dim[1]??first.dim[0],.62)]:[.6,.62];
  if(p.arrive!==p.rests[0])list.push({s:p.arrive,v:{...first,dim:hush,...(W.place||L.place||{})}});
  p.rests.forEach((s,k)=>{const o=own(k),d=s-p.rests[0];list.push({s,v:o?{...base,...o}:{...first,aim:shift(first.aim,d),aimNarrow:shift(first.aimNarrow,d)}})});
  if(W.leave)list.push({s:p.last+38,from:p.last+12,v:{...list[list.length-1].v,...W.leave}});
  return list;
}
function view(p,g){
  const F=p.frm||(p.frm=framings(p)), s=p.local(g);
  if(p.seen&&p.seenAt===s)return p.seen;
  let j=0;while(j<F.length-2&&s>F[j+1].s)j++;
  const a=F[j], b=F[Math.min(F.length-1,j+1)], from=b.from??a.s+2.5, t=b===a?0:smooth((s-from)/Math.max(1,b.s-3-from));
  let out=a.v;
  if(t>=1)out=b.v;else if(t>0){out={};for(const k of VIEW){const x=a.v[k],y=b.v[k];out[k]=x===undefined||y===undefined?(t<.5?x:y):mix(x,y,t)}}
  p.seen=out;p.seenAt=s;return out;
}

/* words stand on the side the picture leaves free */
BEATS.forEach(q=>{if(q.b&&!q.place)q.leg.classList.toggle('right',((view(q.st,q.at).side??[.42])[0])<0)});

/* the marks of the line: one for each project, and for the lake at both ends. A place beat belongs to the mark of its first project */
const markOf=BEATS.map((q,b)=>{let j=b;while(j<END&&BEATS[j].place)j++;return Math.max(0,marks.findIndex(m=>m.getAttribute('href')==='#'+BEATS[j].id))});
const markAt=marks.map(m=>{const q=BEATS.find(q=>'#'+q.id===m.getAttribute('href'));return q?q.at:0});
const whereEl=$('.line .where'), chapters=[...document.querySelectorAll('.chapter')].map(el=>({el,b:BEATS.findIndex(q=>q.id===el.dataset.before)})).filter(c=>c.b>0);

const WING=.24;                      // the part of a screen a frame stays pinned before its beat holds and after it: it comes and goes without being carried by the scroll (--wing in style.css, in hundredths)
let V=1, beat=1, tops=[], pins=[], knots=[], end=1, here=0;
function measure(){
  V=frames[0].offsetHeight||innerHeight;
  tops=legs.map(l=>l.offsetTop); pins=legs.map(l=>Math.max(1,l.offsetHeight-V));
  end=Math.max(1,document.documentElement.scrollHeight-innerHeight);
  knots=[];painted.length=0;
  legs.forEach((l,i)=>{
    const a=i?tops[i]+WING*V:0, b=i===END?Math.max(a+1,end):tops[i]+pins[i]-WING*V;
    const m=(REACH[i][1]-REACH[i][0])/(b-a);
    knots.push([a,STOPS[i]+REACH[i][0],m],[b,STOPS[i]+REACH[i][1],m]);
  });
  beat=(settle(END)-settle(0))/END;                             // the usual distance between two beats
  [...snaps.children].forEach((s,i)=>s.style.top=Math.round(settle(i))+'px');
}
function metres(y){
  y=clamp(y,0,end);
  for(let k=1;k<knots.length;k++){
    const [x1,p1,m1]=knots[k]; if(y>x1&&k<knots.length-1)continue;
    const [x0,p0,m0]=knots[k-1], d=x1-x0, t=clamp((y-x0)/d), t2=t*t, t3=t2*t;
    return (2*t3-3*t2+1)*p0+(t3-2*t2+t)*d*m0+(-2*t3+3*t2)*p1+(t3-t2)*d*m1;
  }
  return knots[knots.length-1][1];
}
const settle=i=>i?mix(knots[i*2][0],knots[i*2+1][0],i===END?1:.45):0;

/* ---------- The pace ----------
   A finger or a wheel can throw the page any distance at once. What is seen does not follow it like that: words and wagon share one position of
   their own, Y, which goes after the scroll with a soft start and a soft end and never rolls faster than PACE metres a second (faster only for
   somebody who is more than a beat ahead). So the words are never there before the picture, and a passage always takes its time.
   And the page never rests between two beats: on a touch screen the browser itself stops at each one (the marks of .snap, in style.css);
   with a wheel or keys, a page left on the way to a beat goes on to it. */
const PACE=58, GRIP=4.4, snaps=document.createElement('div');snaps.className='snaps';snaps.setAttribute('aria-hidden','true');legs.forEach(()=>snaps.append(document.createElement('i')));document.body.append(snaps);
let Y=scrollY, yv=0, heading=1, driven=false;            // driven: the engine's own loop calls follow()
const direct=()=>calm.matches||root.classList.contains('flat');
function follow(dt){
  const to=clamp(scrollY,0,end), d=to-Y;
  if(direct()||Math.abs(d)>2.7*beat){if(!direct())dissolve();Y=to;yv=0;paintWords();return}
  if(Math.abs(d)<.5&&Math.abs(yv)<4){if(Y!==to){Y=to;yv=0;paintWords()}return}
  const e=.01*V, n=Math.max(1,Math.ceil(dt*70)), h=dt/n;                 // a slow machine takes fewer pictures of the roll, not more time for it
  for(let i=0;i<n;i++){
    const d=to-Y, roll=(metres(Y+e)-metres(Y-e))/(2*e), most=Math.min(.6*beat,PACE/Math.max(1e-4,roll))*Math.max(1,Math.abs(d)/(1.25*beat));
    yv=clamp(yv+(GRIP*GRIP*d-2*GRIP*yv)*h,-most,most);
    const step=yv*h; if(Math.abs(step)>=Math.abs(d)&&step*d>=0){Y=to;yv=0;break} Y+=step;
  }
  paintWords();
}
/* before the engine runs (or while it stands still) the words keep the same pace by themselves */
let walk=0,was=0;
function stroll(t){walk=0;if(driven)return;follow(Math.min(.15,(t-was)/1000));was=t;waitFor();if(Math.abs(scrollY-Y)>.5||yv)walk=requestAnimationFrame(stroll)}
function dissolve(){root.classList.add('jump');clearTimeout(dissolve.t);dissolve.t=setTimeout(()=>root.classList.remove('jump'),420)}
let resting=0,touch=false,lastY=scrollY;
function rest(){
  if(touch||direct())return;
  const y=scrollY;for(let i=0;i<END;i++){const b=knots[i*2+1][0],a=knots[i*2+2][0];if(y>b+1&&y<a-1){scrollTo({top:settle(heading>0?i+1:i),behavior:'instant'});return}}
}
function onScroll(){
  if(scrollY!==lastY)heading=Math.sign(scrollY-lastY);lastY=scrollY;
  if(direct())follow(0);else if(!driven&&!walk){was=performance.now();walk=requestAnimationFrame(stroll)}
  clearTimeout(resting);resting=setTimeout(rest,240);
}
addEventListener('touchstart',()=>touch=true,{passive:true});for(const n of['touchend','touchcancel'])addEventListener(n,()=>{touch=false;clearTimeout(resting);resting=setTimeout(rest,320)},{passive:true});

/* ---------- The picture of a beat, while its place is not ready ----------
   A place takes some seconds to be made on a first visit. Until then its still stands there, under the words, and the scene dissolves in over it. */
const STILLS=window.STILLS||{}, tall=()=>innerWidth<innerHeight*.95, stillOf=q=>(tall()&&STILLS['m-'+q.id])||STILLS[q.id];
const pictures={}, picture=q=>{const u=stillOf(q);if(!u)return null;let p=pictures[u];if(!p){p=pictures[u]={u,ok:false,im:new Image};p.im.alt='';p.im.className='still';p.im.src=u;p.im.decode().then(()=>p.ok=true,()=>{})}return p};       // decoded before it is laid down, so that it is there at once
let layer=$('#still'),shownPic=null;
function lay(q){                                          // true once the picture of this beat stands there
  const p=picture(q);if(!p||!p.ok)return false;if(shownPic===p.u)return true;
  const el=p.im, old=layer;el.classList.remove('come');
  const side=q.place||p.u===STILLS['m-'+q.id]?0:(view(q.st,q.at).side??[0])[0];el.style.objectPosition=(q.b?50+side*75:62)+'% 50%';
  old.after(el);layer=el;shownPic=p.u;const gone=()=>{if(layer!==old)old.remove()};
  if(root.classList.contains('live')&&!root.classList.contains('await'))gone();                  // the scene still covers it: nothing to dissolve
  else{void el.offsetWidth;el.classList.add('come');el.addEventListener('animationend',gone,{once:true})}
  return true;
}
const beatIn=i=>BEATS[here].i===i?BEATS[here]:heading>0?BEATS.find(q=>q.i===i):BEATS.filter(q=>q.i===i).pop();
function waitFor(){if(!root.classList.contains('live')&&!direct()&&(here||shownPic))lay(BEATS[here])}   // the engine itself is still loading

/* A beat is fully there while it holds. The roll from one beat to the next is one movement in turns, tied to the scroll and the same backwards:
   first the words that were there go, then (where a chapter opens) its name crosses, then the new ones come. No two are ever there together.
   A name dissolves and rises; a panel is a solid thing and slides whole, in from its own side of the screen (on a phone up from behind the line), so it is never a ghost.
   Each frame is told how far it is from being there (--in before, --out after): the stylesheet turns that into its movement. */
const there=legs.map(()=>0);          // how much of each beat is there now, 0 to 1
function turns(i){                     // the roll from beat i to the next, in pixels: [the old words are gone, the new ones begin]
  const b=knots[i*2+1][0], a=knots[i*2+2][0], G=a-b, ch=chapters.some(c=>c.b===i+1);
  return [b+Math.min(WING*V,(ch?.27:.44)*G), a-Math.min(WING*V,(ch?.27:.52)*G)];
}
const painted=[];
function paintWords(){
  const y=Y, quiet=calm.matches&&!root.classList.contains('flat');
  let best=0, bd=1e9;
  frames.forEach((f,i)=>{const a=knots[i*2][0], b=knots[i*2+1][0], d=y<a?a-y:y>b?y-b:0; if(d<bd){bd=d;best=i}});
  frames.forEach((f,i)=>{
    const a=knots[i*2][0], b=knots[i*2+1][0], from=i?turns(i-1)[1]:0, to=i<END?turns(i)[0]:0, solid=BEATS[i].panel&&!quiet;
    const tin=i?clamp((y-from)/(a-from)):1, tout=i<END?clamp((y-b)/(to-b)):0;
    const o=quiet?+(i===best):solid?+(tin>0&&tout<1):Math.min(smooth(tin),1-smooth(tout));                 // reduced motion: one beat at a time, changed by a dissolve
    const off=quiet?0:(1-tin)*(1-tin), gone=quiet?0:tout*tout; there[i]=quiet?o:solid?1-Math.max(off,gone):o;
    const now=o.toFixed(3)+off.toFixed(4)+gone.toFixed(4)+quiet; if(painted[i]===now)return; painted[i]=now;       // most frames are not there and stay as they are
    f.style.opacity=o.toFixed(3); f.style.willChange=o>0&&!quiet?'opacity':''; f.style.pointerEvents=there[i]<.4?'none':''; f.classList.toggle('on',there[i]>.5);
    f.style.setProperty('--in',off.toFixed(4)); f.style.setProperty('--out',gone.toFixed(4));
  });
  root.classList.toggle('opening',y<.42*V);
  const m=markOf[best];
  if(best!==here||!marks[m].hasAttribute('aria-current')){
    here=best; const place=BEATS[best].place;
    marks.forEach((k,i)=>{i===m?k.setAttribute('aria-current','step'):k.removeAttribute('aria-current');k.classList.toggle('arriving',i===m&&place)});
    if(whereEl){const t=k=>marks[m].querySelector(k)?.textContent||'';whereEl.firstElementChild.textContent=t('span');whereEl.lastElementChild.textContent=t('small');whereEl.classList.toggle('arriving',place)}
    document.querySelectorAll('.line .hop').forEach(h=>h.disabled=here+ +h.dataset.hop<0||here+ +h.dataset.hop>END);
    flatStill();
  }
  const g=metres(y); let k=0; while(k<marks.length-2&&g>markAt[k+1])k++;
  lineFill.style.transform=`scaleX(${clamp((k+(g-markAt[k])/(markAt[k+1]-markAt[k]))/(marks.length-1)).toFixed(4)})`;
  /* the name of a chapter crosses in the passage that opens it, between the words that left and the ones to come */
  for(const c of chapters){const [a,b]=turns(c.b-1), t=(y-(a+b)/2)/((b-a)/2);
    c.el.style.opacity=quiet?0:smooth(1.7-Math.abs(t)*1.7).toFixed(3); c.el.style.setProperty('--x',clamp(t,-1.2,1.2).toFixed(3))}
}
/* the page goes there at once and the picture follows at its pace; to a far beat the words change at once too, and the picture covers the leap with fog */
function goTo(i,focus){
  const flat=root.classList.contains('flat'), far=root.classList.contains('live')&&!calm.matches&&(Math.abs(BEATS[i].i-BEATS[here].i)>1||Math.abs(STOPS[i]-STOPS[here])>150);
  heading=Math.sign(i-here)||heading; if(far)dissolve();
  scrollTo({top:flat?tops[i]:settle(i),behavior:flat&&!calm.matches?'smooth':'instant'});
  if(far){Y=clamp(scrollY,0,end);yv=0;paintWords()}             // the words change with the leap, even while the next place is still being made
  if(focus){const h=legs[i].querySelector('h1,h2,h3');h.tabIndex=-1;h.style.outline='none';h.focus({preventScroll:true})}
}
document.addEventListener('click',e=>{
  const hop=e.target.closest('.hop'); if(hop){goTo(clamp(here+ +hop.dataset.hop,0,END));return}
  const a=e.target.closest('a[href^="#"]'); if(!a)return;
  const i=legs.findIndex(l=>'#'+l.id===a.getAttribute('href')); if(i<0)return;
  e.preventDefault(); goTo(i,true);
});
document.addEventListener('focusin',e=>{
  if(root.classList.contains('flat')||!e.target.matches(':focus-visible'))return;
  const i=frames.findIndex(f=>f.contains(e.target));
  if(i>=0&&i!==here&&!/^H/.test(e.target.tagName))goTo(i);
});

/* Caracas keeps UTC-4 all year */
const caracas=()=>{const d=new Date(Date.now()-4*36e5);return[d.getUTCHours(),d.getUTCMinutes()]};
const tick=()=>{const[h,m]=caracas();$('#now').textContent=`, ${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')} there now`};
tick();setInterval(tick,15e3);

$('#copy').addEventListener('click',async()=>{
  const el=$('#mail'), b=$('#copy'); let ok=false;
  try{await navigator.clipboard.writeText(el.textContent);ok=true}catch{
    const r=document.createRange();r.selectNodeContents(el);const s=getSelection();s.removeAllRanges();s.addRange(r);
    try{ok=document.execCommand('copy')}catch{}
  }
  b.textContent=ok?'Copied':'Selected'; setTimeout(()=>b.textContent='Copy',2200);
});

/* Without WebGL every beat is an ordinary section over one still of its rest (made by stills.mjs, kept by the id of its section) */
let shown=-1;
function flatStill(){
  if(!root.classList.contains('flat'))return;
  let k=here; while(k>0&&!STILLS[BEATS[k].id])k--; if(k===shown||!STILLS[BEATS[k].id])return;
  shown=k; const q=BEATS[k], s=layer.style, u=stillOf(q), side=q.place||u===STILLS['m-'+q.id]?0:(view(q.st,q.at).side??[0])[0]; s.backgroundImage=`url(${u})`; s.backgroundPosition=(k?50+side*75:62)+'% 50%';
}
function goFlat(){driven=false;if(!layer.id){const d=document.createElement('div');d.className='still';d.id='still';layer.replaceWith(d);layer=d}root.classList.remove('live','cut','jump','await');root.classList.add('flat');measure();paintWords();flatStill()}

measure();
if(PREVIEW){try{history.scrollRestoration='manual'}catch{}scrollTo(0,settle(Math.max(0,beatAt(Math.max(0,LINE.indexOf(PREVIEW))))))}   // a preview opens at its own stop
/* An address may name a beat (/#contact): the browser goes there by itself and the stylesheet says where in the beat it stops.
   The home before this one had other names for two of them. */
const NAMED={projects:'miami',hero:'top'}, asked=()=>legs.findIndex(l=>l.id===NAMED[location.hash.slice(1)]);
if(!PREVIEW&&asked()>=0)scrollTo({top:settle(asked()),behavior:'instant'});
Y=clamp(scrollY,0,end);paintWords();
addEventListener('scroll',onScroll,{passive:true});
calm.addEventListener('change',()=>{Y=clamp(scrollY,0,end);yv=0;paintWords()});
/* a page of another size keeps its beat, not its number of pixels: a phone that is turned stays where it was */
let lastW=innerWidth;
addEventListener('resize',()=>{if(innerWidth!==lastW||innerWidth>767){const i=here;lastW=innerWidth;measure();if(!root.classList.contains('flat'))scrollTo({top:settle(i),behavior:'instant'});Y=clamp(scrollY,0,end);yv=0;paintWords()}});
document.fonts?.ready.then(()=>{measure();paintWords()});
document.fonts?.addEventListener?.('loadingdone',()=>{measure();paintWords()});   // the brands' faces come later
