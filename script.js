document.addEventListener('DOMContentLoaded', () => {
  // Progress
  const progress = document.querySelector('.progress span');
  window.addEventListener('scroll', () => {
    const s = window.scrollY; const h = document.body.scrollHeight - window.innerHeight;
    progress.style.width = `${(s/h)*100}%`;
  });

  // Mobile nav
  const toggle = document.querySelector('.nav__toggle');
  const navlist = document.querySelector('#navlist');
  if (toggle){ toggle.addEventListener('click',()=>{ const open = navlist.classList.toggle('open'); toggle.setAttribute('aria-expanded', String(open)); }); }

  // Reveal
  const io = new IntersectionObserver((entries)=>{ entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('visible'); io.unobserve(e.target);} }); },{threshold:.15});
  document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

  // Typing
  const typing = document.querySelector('.typing');
  if(typing){ const words = ['contenu percutant','contenu qui convertit','contenu authentique']; let i=0; setInterval(()=>{ i=(i+1)%words.length; typing.textContent = words[i]; }, 2200); }

  // KPIs
  function animateCount(el){ const target = parseFloat(el.dataset.count); const isFloat = !Number.isInteger(target); const dur = 1600; const start = performance.now(); function tick(now){ const p = Math.min(1, (now-start)/dur); let val = target * p; el.textContent = isFloat ? val.toFixed(1) : Math.floor(val); if (p < 1) requestAnimationFrame(tick); } requestAnimationFrame(tick); }
  document.querySelectorAll('.num').forEach(el=>{ const obs = new IntersectionObserver((ents)=>{ ents.forEach(en=>{ if(en.isIntersecting){ animateCount(el); obs.unobserve(el); } }); }); obs.observe(el); });

  // Testimonials
  (function(){ const slides = document.querySelectorAll('.carousel .slide'); if(!slides.length) return; let idx=0; slides[idx].classList.add('active'); const prev = document.querySelector('.carousel .prev'); const next = document.querySelector('.carousel .next'); function show(i){ slides[idx].classList.remove('active'); idx = (i+slides.length)%slides.length; slides[idx].classList.add('active'); } prev?.addEventListener('click',()=>show(idx-1)); next?.addEventListener('click',()=>show(idx+1)); setInterval(()=>show(idx+1), 5000); })();

  
// Portfolio carousel (same size as grid tile) — pixel-based translateX
(function(){
  const root = document.querySelector('[data-carousel="reels"]'); if(!root) return;
  const viewport = root.querySelector('.reel-viewport');
  const track = root.querySelector('.reel-track');
  const prev = root.querySelector('.reel-nav.prev');
  const next = root.querySelector('.reel-nav.next');
  if(!track||!viewport||!prev||!next) return;
  const slides = Array.from(track.children);

  let idx=0, w=viewport.clientWidth;
  function measure(){ w = viewport.clientWidth; }
  function apply(){ track.style.transform = `translateX(${-idx*w}px)`; }
  function show(i){ idx=(i+slides.length)%slides.length; apply(); }

  // Init
  measure(); apply();

  // Interactions
  prev.addEventListener('click', ()=> show(idx-1));
  next.addEventListener('click', ()=> show(idx+1));

  // keyboard
  root.tabIndex=0; root.addEventListener('keydown',(e)=>{ if(e.key==='ArrowRight'){ show(idx+1);} else if(e.key==='ArrowLeft'){ show(idx-1);} });

  // swipe
  let startX=null, dx=0;
  root.addEventListener('pointerdown',e=>{ startX=e.clientX; root.setPointerCapture(e.pointerId); });
  root.addEventListener('pointermove',e=>{ if(startX!=null){ dx=e.clientX-startX; }});
  root.addEventListener('pointerup',e=>{ if(startX!=null){ if(dx<-30) show(idx+1); else if(dx>30) show(idx-1); startX=null; dx=0; }});

  // Resize handling (debounced)
  let t; window.addEventListener('resize', ()=>{ clearTimeout(t); t=setTimeout(()=>{ const prevW = w; measure(); /* keep current slide aligned */ apply(); }, 80); });
})();
 closeBtn?.addEventListener('click', ()=> modal.close()); modal?.addEventListener('click', (e)=>{ if(e.target === modal) modal.close(); });

  // Year
  document.getElementById('year').textContent = new Date().getFullYear();
});
