(()=>{'use strict';
const $=(s,p=document)=>p.querySelector(s),$$=(s,p=document)=>[...p.querySelectorAll(s)];
const toggle=$('.menu-toggle'),menu=$('#mobile-menu');
function setMenu(open){if(!menu)return;menu.hidden=!open;toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Stäng meny':'Öppna meny');document.body.classList.toggle('menu-open',open);if(open)$('a',menu)?.focus();else toggle.focus();}
toggle?.addEventListener('click',()=>setMenu(menu.hidden));
menu?.addEventListener('click',e=>{if(e.target.closest('a'))setMenu(false)});
document.addEventListener('keydown',e=>{if(menu&&!menu.hidden){if(e.key==='Escape')setMenu(false);if(e.key==='Tab'){const fs=[toggle,...$$('a,button',menu)],first=fs[0],last=fs.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}}});
matchMedia('(min-width:851px)').addEventListener('change',e=>{if(e.matches&&menu&&!menu.hidden)setMenu(false)});
$$('[data-slide]').forEach(button=>button.addEventListener('click',()=>{const target=button.dataset.slide;$$('[data-slide]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));$$('.hero-slide').forEach(slide=>{slide.hidden=slide.id!==target;slide.classList.toggle('is-active',slide.id===target)});}));
let ticking=false;function scrolled(){document.body.classList.toggle('scrolled',scrollY>15);ticking=false}addEventListener('scroll',()=>{if(!ticking){requestAnimationFrame(scrolled);ticking=true}},{passive:true});scrolled();
const dialog=$('.lightbox'),links=$$('.gallery-open');let current=0,opener;
function showImage(){const l=links[current],img=$('img',dialog);img.src=l.href;img.alt=l.dataset.caption;$('.lightbox-caption',dialog).textContent=l.dataset.caption;$('.lightbox-counter',dialog).textContent=(current+1)+' / '+links.length;}
links.forEach((a,i)=>a.addEventListener('click',e=>{if(!dialog?.showModal)return;e.preventDefault();current=i;opener=a;showImage();dialog.showModal();document.body.style.overflow='hidden'}));
$('.lightbox-close')?.addEventListener('click',()=>dialog.close());$$('[data-dir]',dialog||document).forEach(b=>b.addEventListener('click',()=>{current=(current+Number(b.dataset.dir)+links.length)%links.length;showImage()}));dialog?.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){current=(current+(e.key==='ArrowRight'?1:links.length-1))%links.length;showImage()}});dialog?.addEventListener('close',()=>{document.body.style.overflow='';opener?.focus()});
const hero=$('.hero'),dock=$('.mobile-dock');if(hero&&dock&&'IntersectionObserver' in window){new IntersectionObserver(([entry])=>dock.classList.toggle('visible',!entry.isIntersecting),{threshold:0}).observe(hero)}
})();