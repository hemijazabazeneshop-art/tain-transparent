/* TAIN — zaglavlje postepeno dobija boju dok hero sekcija izlazi sa ekrana */
(()=>{const fly=document.querySelector('.hero-fly'),hdr=document.querySelector('.header');if(!fly||!hdr)return;
const root=document.documentElement,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let now=-1,last=0,run=false;
// 0 = hero još ispunjava ekran, 1 = hero je stigao do zaglavlja
const target=()=>{const b=fly.getBoundingClientRect().bottom,end=hdr.getBoundingClientRect().bottom,start=innerHeight*.97;
 return Math.min(1,Math.max(0,(start-b)/(start-end)))};
function paint(p){root.style.setProperty('--ha',Math.pow(p,1.3).toFixed(3));root.style.setProperty('--hb',Math.pow(p,1.7).toFixed(3));let x=Math.min(1,Math.max(0,(p-.54)/.14));root.style.setProperty('--tx',(x*x*(3-2*x)).toFixed(3))}
function step(t){const goal=target(),dt=Math.min(50,t-last);last=t;
 // blago kašnjenje, da prelaz bude gladak i kad točkić miša skače
 now=calm||now<0?goal:now+(goal-now)*(1-Math.exp(-dt/140));
 if(Math.abs(goal-now)<.002)now=goal;paint(now);
 if(now!==goal)requestAnimationFrame(step);else run=false}
const go=()=>{if(!run){run=true;last=performance.now();requestAnimationFrame(step)}};
addEventListener('scroll',go,{passive:true});addEventListener('resize',go);addEventListener('load',go);go();
})();
