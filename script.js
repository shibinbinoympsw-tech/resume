const menu=document.querySelector('.menu-toggle'), nav=document.getElementById('nav');
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')==='true';menu.setAttribute('aria-expanded',String(!open));nav.classList.toggle('open',!open);menu.textContent=open?'Menu':'Close';});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{menu.setAttribute('aria-expanded','false');nav.classList.remove('open');menu.textContent='Menu';}));
const dialog=document.getElementById('certificate-dialog');
let previousFocus;
['open-cert','open-cert-2'].forEach(id=>document.getElementById(id).addEventListener('click',()=>{previousFocus=document.activeElement;dialog.showModal();}));
['close-cert','close-cert-bottom'].forEach(id=>document.getElementById(id).addEventListener('click',()=>dialog.close()));
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
dialog.addEventListener('close',()=>previousFocus?.focus());

// Scroll-driven section accents and subtle one-time entrances.
(() => {
 const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
 const sections = [...document.querySelectorAll('main section[id]')];
 const navLinks = [...document.querySelectorAll('#nav a[href^="#"]')];
 const header = document.querySelector('.header');
 let scheduled = false;
 function updatePosition() {
   const marker = window.scrollY + Math.min(window.innerHeight * .40, 310);
   let active = sections[0]?.id || 'home';
   for (const section of sections) if (section.offsetTop <= marker) active = section.id;
   if (document.body.dataset.activeSection !== active) {
     document.body.dataset.activeSection = active;
     navLinks.forEach(link => {
       if (link.getAttribute('href') === '#' + active) link.setAttribute('aria-current','location');
       else link.removeAttribute('aria-current');
     });
   }
   const max = document.documentElement.scrollHeight - innerHeight;
   header.style.setProperty('--scroll-progress', String(max > 0 ? Math.max(0,Math.min(1,scrollY/max)) : 0));
   scheduled = false;
 }
 function schedule() { if (!scheduled) { scheduled=true; requestAnimationFrame(updatePosition); } }
 addEventListener('scroll',schedule,{passive:true});
 addEventListener('resize',schedule,{passive:true});
 updatePosition();
 if (!('IntersectionObserver' in window) || motion.matches) return;
 const targets = [...document.querySelectorAll('.about-grid > *, .section-heading, .timeline article, .portfolio-feature, .portfolio-heading-sub, .case-card, .skills-grid article, .degrees article, .cert, .contact-grid > *')];
 const observer = new IntersectionObserver(entries => {
   for (const entry of entries) if(entry.isIntersecting) {
     entry.target.classList.add('is-visible');
     observer.unobserve(entry.target);
   }
 },{threshold:0.05,rootMargin:'0px 0px 120px 0px'});
 targets.forEach((target,i) => {
   target.classList.add('reveal');
   target.style.setProperty('--reveal-delay',String((i%3)*45)+'ms');
   if(target.getBoundingClientRect().top < innerHeight && target.getBoundingClientRect().bottom > 0) target.classList.add('is-visible');
   else observer.observe(target);
 });
 document.documentElement.classList.add('motion-ready');
 motion.addEventListener?.('change',event=>{if(event.matches){observer.disconnect();document.documentElement.classList.remove('motion-ready');targets.forEach(t=>t.classList.add('is-visible'));}});
})();
