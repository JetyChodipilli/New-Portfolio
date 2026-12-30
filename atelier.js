(() => {
  'use strict';
  const fine = matchMedia('(hover: hover) and (pointer: fine)');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const canMove = () => fine.matches && !reduced.matches;

  // Localized pointer lighting; no global animation loop and no layout writes.
  document.querySelectorAll('#skills .skill-card').forEach(card => {
    let frame, point;
    card.addEventListener('pointermove', event => {
      if (!canMove()) return;
      point = [event.clientX,event.clientY];
      if (frame) return;
      frame=requestAnimationFrame(() => {
        const bounds=card.getBoundingClientRect();
        card.style.setProperty('--px', (point[0]-bounds.left)+'px');
        card.style.setProperty('--py', (point[1]-bounds.top)+'px');
        frame=0;
      });
    },{passive:true});
    card.addEventListener('pointerleave',()=>{ if(frame)cancelAnimationFrame(frame);frame=0;card.style.removeProperty('--px');card.style.removeProperty('--py'); });
  });

  // Request-animation-frame scroll UI, preserving original navigation and carousel behavior.
  const menu=document.getElementById('mobileMenu');
  const menuButton=document.getElementById('mobileMenuButton');
  if(menu && menuButton){
    const sync = () => {const open=menuButton.getAttribute('aria-expanded')==='true';menu.inert=!open;menu.setAttribute('aria-hidden',String(!open));};
    new MutationObserver(sync).observe(menuButton,{attributes:true,attributeFilter:['aria-expanded']});sync();
    document.addEventListener('keydown',event=>{if(event.key==='Escape'&&menuButton.getAttribute('aria-expanded')==='true'){toggleMobileMenu(true);menuButton.focus();}});
  }
  // Active nav is also communicated to screen readers.
  const navLinks=[...document.querySelectorAll('.nav-link')];
  const applyAria=()=>navLinks.forEach(link=>{if(link.classList.contains('active'))link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');});
  navLinks.forEach(link=>new MutationObserver(applyAria).observe(link,{attributes:true,attributeFilter:['class']}));applyAria();
})();
