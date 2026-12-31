/* TAIN — ambijentalna muzika. Pali se samo na dodir; fajl se učitava tek tada.
   Za drugu numeru zamenite assets/audio/tain-ambijent.mp3 (isto ime). */
(()=>{const b=document.querySelector('.snd');if(!b)return;const VOL=.55;let a,tm,on=false;
const mem=v=>{try{if(v===undefined)return sessionStorage.getItem('tain-muzika');sessionStorage.setItem('tain-muzika',v)}catch(e){}};
const show=v=>{on=v;b.setAttribute('aria-pressed',v)};
function fade(to,ms,end){clearInterval(tm);const from=a.volume,t0=performance.now();tm=setInterval(()=>{const k=Math.min(1,(performance.now()-t0)/ms);a.volume=from+(to-from)*k;if(k===1){clearInterval(tm);end&&end()}},40)}
function play(at){if(!a){a=new Audio(b.dataset.src);a.loop=true;a.volume=0;if(at)a.currentTime=at}
 return a.play().then(()=>{show(true);fade(VOL,1800)})}
function stop(){show(false);fade(0,500,()=>a.pause())}
b.addEventListener('click',e=>{e.stopPropagation();if(on){stop();mem('0')}else play().then(()=>mem('1')).catch(()=>show(false))});
// na drugoj stranici nastavlja tamo gde je stala (ako pregledač ne dozvoli, na prvi dodir)
addEventListener('pagehide',()=>{if(on&&a)mem(String(Math.max(1,a.currentTime)))});
const m=mem();if(m&&m!=='0'){const go=()=>play(+m>1?+m:0);go().catch(()=>addEventListener('click',e=>{if(!on&&!b.contains(e.target))go().catch(()=>{})},{once:true}))}
// kad se telefon zaključa ili promeni kartica, muzika staje
document.addEventListener('visibilitychange',()=>{if(!a||!on)return;if(document.hidden)a.pause();else a.play().catch(()=>show(false))});
})();
