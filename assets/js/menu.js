(()=>{const c=document.querySelector('.cs');if(!c)return;const tr=c.querySelector('.cs-tr'),sl=[...tr.children],dots=c.querySelector('.cs-dots'),cnt=c.querySelector('.cs-n');let i=0;
const go=k=>{i=(k+sl.length)%sl.length;tr.style.transform='translateX('+(-i*100)+'%)';[...dots.children].forEach((d,x)=>d.setAttribute('aria-current',x===i));cnt.textContent=String(i+1).padStart(2,'0')+' / '+String(sl.length).padStart(2,'0');sl.forEach((s,x)=>s.setAttribute('aria-hidden',x!==i))};
dots.innerHTML=sl.map((_,x)=>'<button type="button" aria-label="'+(x+1)+'"></button>').join('');
dots.addEventListener('click',e=>{const b=e.target.closest('button');if(b)go([...dots.children].indexOf(b))});
c.querySelector('.cs-prev').addEventListener('click',()=>go(i-1));c.querySelector('.cs-next').addEventListener('click',()=>go(i+1));
c.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')go(i-1);if(e.key==='ArrowRight')go(i+1)});
let x0=null;tr.addEventListener('pointerdown',e=>{x0=e.clientX});addEventListener('pointerup',e=>{if(x0==null)return;const d=e.clientX-x0;x0=null;if(Math.abs(d)>50)go(i+(d<0?1:-1))});
document.addEventListener('click',e=>{const b=e.target.closest('[data-slide]');if(b){go(+b.dataset.slide);c.scrollIntoView({behavior:'smooth',block:'center'})}});
go(0)})();
