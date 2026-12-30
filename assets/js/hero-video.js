(()=>{const fly=document.querySelector('.hero-fly'),w=document.querySelector('.hvw');if(!fly||!w)return;
const hdr=document.querySelector('.header'),setHt=()=>document.documentElement.style.setProperty('--ht',(hdr?hdr.offsetHeight:68)+'px');setHt();addEventListener('resize',setHt);
const c=navigator.connection||{},reduce=matchMedia('(prefers-reduced-motion:reduce)').matches,slow=c.saveData||/^(slow-2g|2g|3g)$/.test(c.effectiveType||''),vs=[...w.querySelectorAll('.hv')],cont=document.querySelector('.hero-content');
let cur=0,sw=false,mx=0,my=0,tk=false,src='',ready2=false;
function start(){src=matchMedia('(max-width:900px)').matches?w.dataset.sm:w.dataset.hd;vs[0].preload='auto';vs[0].src=src;
vs[0].play().then(()=>vs[0].classList.add('on')).catch(()=>{});
(function loop(){const v=vs[cur],n=vs[1-cur];
if(v.duration&&!ready2&&v.currentTime>v.duration-6){ready2=true;n.preload='auto';n.src=src}
if(!sw&&ready2&&v.duration&&v.currentTime>v.duration-1.4){sw=true;n.currentTime=0;n.play().then(()=>{n.classList.add('on');v.classList.remove('on');setTimeout(()=>{v.pause();cur=1-cur;sw=false;ready2=false},1500)}).catch(()=>{sw=false})}
requestAnimationFrame(loop)})()}
if(!reduce&&!slow){const go=()=>setTimeout(start,300);document.readyState==='complete'?go():addEventListener('load',go,{once:true})}
function upd(){tk=false;if(reduce)return;const r=fly.getBoundingClientRect(),p=Math.min(1,Math.max(0,-r.top/(fly.offsetHeight-innerHeight)));
w.style.transform='translate3d('+(-mx*16)+'px,'+(-my*10-p*30)+'px,0) scale('+(1+p*.2)+')';if(cont){cont.style.transform='translateY('+(-p*70)+'px)';cont.style.opacity=Math.max(0,1-p*1.5)}}
const req=()=>{if(!tk){tk=true;requestAnimationFrame(upd)}};
addEventListener('mousemove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5;req()});addEventListener('scroll',req,{passive:true});req();
})();
