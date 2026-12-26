/* ---------- Small tools everybody uses ---------- */
const root=document.documentElement, $=q=>document.querySelector(q);
const calm=matchMedia('(prefers-reduced-motion: reduce)');
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const smooth=x=>{x=clamp(x);return x*x*(3-2*x)};
const mix=(a,b,t)=>typeof a==='number'?a+(b-a)*t:a.map((v,i)=>v+(b[i]-v)*t);   // numbers, or colours
const TAU=6.28318;

/* colours are written as sRGB hex and used in linear light; k is brightness */
const L=(hex,k=1)=>[1,3,5].map(i=>Math.pow(parseInt(hex.slice(i,i+2),16)/255,2.2)*k);

/* paint pots */
const C={wood:L('#6d6157'),pale:L('#93867a'),dark:L('#3a322d'),rust:L('#754636'),rail:L('#5a463c'),salt:L('#e8ddd3'),teal:L('#4f706b'),cream:L('#c9bfae'),roof:L('#4a4744'),red:L('#a8402c'),iron:L('#2e302f'),
  lit:[2.3,1.05,.34],green:L('#35564c'),bone:L('#b5a897'),slate:L('#5d7175')};
const WARM=[1,.52,.19];

/* The light of a place is a table of rows by distance, as the evening of the lake always was.
   A row is an object, or an array in this order: */
const GRADE=['s','zen','mid','hor','glow','elev','sun','amb','bounce','stars','haze','mist','night','exp','brine','floor','cloud'];
/* what a row may also say, and what it is when nobody says it */
const GRADE0={az:.262,clouds:1,sat:1.05,vig:.5,base:0,brine:[.2,.2,.22],floor:[.3,.3,.32],cloud:[.3,.3,.3],glow:[0,0,0],sun:[0,0,0],elev:.1,stars:0,haze:.0015,mist:.008,night:.5,exp:1.1};
function gradeTable(rows,base={}){
  let last={...GRADE0};for(const k in base)if(base[k]!==undefined)last[k]=base[k];
  return (rows||[{s:0,zen:L('#3a7099',.6),mid:L('#a69297',.44),hor:L('#f3a98d',.5),amb:L('#96929f',.5),bounce:L('#8a7a76',.4)}]).map(r=>{
    const o=Array.isArray(r)?Object.fromEntries(GRADE.map((k,i)=>[k,r[i]])):r; last={...last}; for(const k in o)if(o[k]!==undefined)last[k]=o[k]; return last});
}
function gradeMix(a,b,t,out={}){
  for(const k in a){const x=a[k],y=b[k]??x;out[k]=typeof x==='number'?x+(y-x)*t:x.map((v,j)=>v+(y[j]-v)*t)}return out;
}
function gradeAt(tab,s,out){
  let i=0;while(i<tab.length-2&&s>tab[i+1].s)i++;const a=tab[i],b=tab[Math.min(tab.length-1,i+1)];
  return gradeMix(a,b,b===a?0:clamp((s-a.s)/(b.s-a.s)),out);
}

/* the register of places: one file each, src/places/<key>.js */
const PLACES={}; const place=(key,def)=>{PLACES[key]={key,...def}};
