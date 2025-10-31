// script.js - small interactions
document.addEventListener('DOMContentLoaded', function(){
  // smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(function(a){
    a.addEventListener('click', function(e){
      e.preventDefault();
      var target = document.querySelector(this.getAttribute('href'));
      if(target) target.scrollIntoView({behavior:'smooth', block:'start'});
    });
  });

  // tiny accessibility: focus visible outline for keyboard users
  document.addEventListener('keyup', function(e){
    if(e.key === 'Tab') document.body.classList.add('show-focus');
  });

  // Animate hero blobs slightly based on pointer (mobile fallback ignored)
  const blobs = document.querySelectorAll('.blob');
  document.addEventListener('pointermove', (ev) => {
    const w = window.innerWidth, h = window.innerHeight;
    const x = (ev.clientX/w - 0.5)*20;
    const y = (ev.clientY/h - 0.5)*10;
    blobs.forEach((b, i) => {
      b.style.transform = `translate(${x*(i+1)}px, ${y*(i+1)}px)`;
    });
  }, {passive:true});
});
