/* ---------- Sound, only when asked for: air, water, wheels over rail joints, and each place's own voices ---------- */
let hear=null;
(()=>{
  const b=$('#snd'), AC=window.AudioContext||window.webkitAudioContext; if(!AC)return;
  let ac,out,wet,wind,wash,roll,noise,on=false,metre=0,next=0,now=null,voices=[],calls=[];
  const TYPE={low:'lowpass',band:'bandpass',high:'highpass'};
  const band=(type,f,q,g,to=wet)=>{const s=ac.createBufferSource();s.buffer=noise;s.loop=true;s.playbackRate.value=.7+Math.random()*.5;const k=ac.createBiquadFilter();k.type=type;k.frequency.value=f;k.Q.value=q;const v=ac.createGain();v.gain.value=g;s.connect(k).connect(v).connect(to);s.start(0,Math.random()*3);v.src=s;v.k=k;return v};
  const sway=(target,f,g)=>{const o=ac.createOscillator(),k=ac.createGain();o.frequency.value=f;k.gain.value=g;o.connect(k).connect(target);o.start();return o};
  function open(){
    ac=new AC();out=ac.createGain();out.gain.value=0;out.connect(ac.destination);
    wet=ac.createBiquadFilter();wet.type='lowpass';wet.frequency.value=18000;wet.Q.value=.3;wet.connect(out);
    noise=ac.createBuffer(1,ac.sampleRate*4,ac.sampleRate);const d=noise.getChannelData(0);let l=0;for(let i=0;i<d.length;i++){l=.97*l+.03*(Math.random()*2-1);d[i]=l*4.5+(Math.random()*2-1)*.12}
    wind=band('lowpass',380,.4,.16);wash=band('bandpass',950,.7,0);roll=band('lowpass',120,.8,0,out);sway(wind.gain,.07,.07);
  }
  /* a place may bring steady voices (filtered noise that breathes) and calls (short notes at random moments) */
  function enter(p){
    now=p;const t=ac.currentTime,z=p?.sound||{};
    wind.k.frequency.setTargetAtTime(z.wind?.[0]??380,t,.8);wind.gain.setTargetAtTime(z.wind?.[1]??.16,t,.8);
    for(const v of voices){v.gain.setTargetAtTime(0,t,.5);v.src.stop(t+3);v.lfo?.stop(t+3)} voices=[];
    for(const q of z.bed||[]){const v=band(TYPE[q.type]||q.type||'bandpass',q.f||900,q.q??.8,0);v.gain.setTargetAtTime(q.g??.05,t,1.2);if(q.breath)v.lfo=sway(v.gain,q.breath[0],q.breath[1]);voices.push(v)}
    calls=(z.calls||[]).map(c=>({c,at:t+2+Math.random()*(c.every?.[1]??9)}));
  }
  function call(c,t){for(const[f,at=0,dur=.12,g=.05,to]of c.notes){const o=ac.createOscillator(),v=ac.createGain();o.type=c.type||'sine';const k=1+(Math.random()-.5)*(c.vary??.06);o.frequency.setValueAtTime(f*k,t+at);if(to)o.frequency.exponentialRampToValueAtTime(to*k,t+at+dur);
    v.gain.setValueAtTime(.0001,t+at);v.gain.exponentialRampToValueAtTime(g,t+at+Math.min(.02,dur*.3));v.gain.exponentialRampToValueAtTime(.0001,t+at+dur);o.connect(v).connect(wet);o.start(t+at);o.stop(t+at+dur+.03)}}
  const knock=(t,k)=>{const s=ac.createBufferSource();s.buffer=noise;const f=ac.createBiquadFilter();f.type='bandpass';f.frequency.value=420+Math.random()*90;f.Q.value=2.4;const v=ac.createGain();v.gain.setValueAtTime(.42*k,t);v.gain.exponentialRampToValueAtTime(.001,t+.11);s.connect(f).connect(v).connect(out);s.start(t,Math.random()*3,.13);
    const o=ac.createOscillator(),w=ac.createGain();o.frequency.setValueAtTime(96,t);o.frequency.exponentialRampToValueAtTime(52,t+.09);w.gain.setValueAtTime(.22*k,t);w.gain.exponentialRampToValueAtTime(.001,t+.12);o.connect(w).connect(out);o.start(t);o.stop(t+.13)};
  b.hidden=false;
  b.addEventListener('click',()=>{on=!on;try{if(!ac)open();if(on)ac.resume();out.gain.setTargetAtTime(on?.8:0,ac.currentTime,.4)}catch{on=false}
    b.setAttribute('aria-pressed',on);b.textContent=on?'Sound: on':'Sound: off'});
  document.addEventListener('visibilitychange',()=>{if(ac)document.hidden?ac.suspend():on&&ac.resume()});
  hear=(v,rush,dt,p,cover,housed)=>{
    if(!on)return;const t=ac.currentTime,s=Math.abs(v),z=p?.sound||{};
    if(p!==now)enter(p);
    wet.frequency.setTargetAtTime(mix(18000,520,cover),t,.12);                              // the passage closes over the ears
    wash.gain.setTargetAtTime(rush*.20*(z.wash??(p?.water?1:.25)),t,.15);
    roll.gain.setTargetAtTime(clamp(s/40)*.55*(z.roll??1)*(1+(housed?.9:0)*cover),t,.12);
    for(const q of calls)if(t>q.at){const[a,e]=q.c.every||[4,12];q.at=t+a+Math.random()*(e-a);if(cover<.5)call(q.c,t+.02)}
    metre+=s*dt;if(metre>12&&t>next){metre=0;next=t+.17;const k=clamp(.35+s/50)*(1+(housed?.5:0)*cover),gap=clamp(2.4/Math.max(s,8),.06,.16);knock(t,k);knock(t+gap,k*.75)}
  };
})();
