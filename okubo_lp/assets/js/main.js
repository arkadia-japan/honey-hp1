// Okubo Apiary — interactions
(function(){
  const $ = (s, ctx=document) => ctx.querySelector(s);
  const $$ = (s, ctx=document) => Array.from(ctx.querySelectorAll(s));

  // Mobile menu
  const burger = $('.hamburger');
  const menu = $('#navmenu');
  if(burger && menu){
    burger.addEventListener('click', ()=>{
      const open = menu.classList.toggle('is-open');
      burger.setAttribute('aria-expanded', open);
    });
  }

  // Smooth scroll for internal anchors
  $$('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', e=>{
      const id = a.getAttribute('href');
      if(id.length > 1){
        const target = $(id);
        if(target){
          e.preventDefault();
          const y = target.getBoundingClientRect().top + window.scrollY - 72;
          window.scrollTo({top:y, behavior:'smooth'});
          menu?.classList.remove('is-open');
          burger?.setAttribute('aria-expanded','false');
        }
      }
    });
  });

  // Reveal on scroll
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(ent=>{
      if(ent.isIntersecting){
        ent.target.classList.add('in');
        io.unobserve(ent.target);
      }
    });
  }, {threshold: 0.15});
  $$('.reveal').forEach(el=>io.observe(el));

  // To top button
  const toTop = $('.to-top');
  if(toTop){
    toTop.addEventListener('click', ()=> window.scrollTo({top:0, behavior:'smooth'}));
    const onScroll = ()=>{
      if(window.scrollY > 600) toTop.classList.add('show'); else toTop.classList.remove('show');
    };
    onScroll();
    window.addEventListener('scroll', onScroll);
  }
})();

