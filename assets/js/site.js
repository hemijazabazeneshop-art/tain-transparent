const button=document.querySelector('.menu-toggle');const nav=document.querySelector('.navlinks');if(button&&nav){button.addEventListener('click',()=>{const open=nav.classList.toggle('show');button.setAttribute('aria-expanded',String(open));button.setAttribute('aria-label',open?'Zatvori navigaciju':'Otvori navigaciju')});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('show');button.setAttribute('aria-expanded','false')}));}
// Close mobile navigation on Escape and on outside click
if(button&&nav){document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('show')){nav.classList.remove('show');button.setAttribute('aria-expanded','false');button.focus()}});document.addEventListener('click',e=>{if(nav.classList.contains('show')&&!nav.contains(e.target)&&!button.contains(e.target)){nav.classList.remove('show');button.setAttribute('aria-expanded','false')}})}
// Enlarged menu pages; keyboard accessible, no external dependency
(()=>{const links=document.querySelectorAll('.menu-sheet>a');if(!links.length)return;const overlay=document.createElement('div');overlay.className='menu-preview-overlay';overlay.hidden=true;overlay.setAttribute('role','dialog');overlay.setAttribute('aria-modal','true');overlay.setAttribute('aria-label','Uvećana stranica jelovnika');const img=document.createElement('img');img.alt='Uvećana stranica jelovnika';const close=document.createElement('button');close.className='menu-preview-close';close.type='button';close.setAttribute('aria-label','Zatvori uvećani jelovnik');close.textContent='×';overlay.append(close,img);document.body.append(overlay);let last=null;function hide(){overlay.hidden=true;img.removeAttribute('src');document.body.classList.remove('preview-open');if(last)last.focus()}links.forEach(link=>link.addEventListener('click',e=>{e.preventDefault();last=link;img.src=link.getAttribute('href');img.alt=link.querySelector('img')?.alt||'Uvećan jelovnik';overlay.hidden=false;document.body.classList.add('preview-open');close.focus()}));overlay.addEventListener('click',e=>{if(e.target===overlay)hide()});close.addEventListener('click',hide);document.addEventListener('keydown',e=>{if(!overlay.hidden){if(e.key==='Escape')hide();if(e.key==='Tab'){e.preventDefault();close.focus()}}})})();

// Close language selector on outside click and Escape.
(()=>{const boxes=[...document.querySelectorAll('.language-dropdown')];document.addEventListener('click',e=>boxes.forEach(d=>{if(!d.contains(e.target))d.open=false}));document.addEventListener('keydown',e=>{if(e.key==='Escape')boxes.forEach(d=>{if(d.open){d.open=false;d.querySelector('summary').focus()}})});})();

;(() => {
 const studio = document.querySelector('#studio');
 const trigger = document.querySelector('.fb-open');
 if (!studio || !trigger) return;
 trigger.addEventListener('click', () => studio.showModal());
 studio.addEventListener('click', event => {
   if (event.target !== studio) return;
   const rect = studio.getBoundingClientRect();
   if (event.clientX < rect.left || event.clientX > rect.right ||
       event.clientY < rect.top || event.clientY > rect.bottom) studio.close();
 });
})();
