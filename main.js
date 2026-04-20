document.addEventListener('DOMContentLoaded', () => {
  // Sticky nav
  const nav = document.querySelector('.nav');
  const onScroll = () => nav && nav.classList.toggle('scrolled', window.scrollY > 40);
  window.addEventListener('scroll', onScroll, {passive:true});
  onScroll();

  // Mobile menu
  const burger = document.getElementById('burger');
  const mob = document.getElementById('mobMenu');
  burger && burger.addEventListener('click', () => {
    const o = burger.classList.toggle('open');
    mob.classList.toggle('open', o);
    document.body.style.overflow = o ? 'hidden' : '';
  });
  document.querySelectorAll('.mob-menu a').forEach(a => a.addEventListener('click', () => {
    burger.classList.remove('open');
    mob.classList.remove('open');
    document.body.style.overflow = '';
  }));

  // Active nav link
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mob-menu a').forEach(a => {
    if (a.getAttribute('href') === page || (page === '' && a.getAttribute('href') === 'index.html'))
      a.classList.add('current');
  });

  // Scroll reveal
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
  }, {threshold:.1});
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  // Form submit → success message
  document.querySelectorAll('form[data-v]').forEach(f => {
    f.addEventListener('submit', e => {
      e.preventDefault();
      let ok = true;
      f.querySelectorAll('[required]').forEach(field => {
        field.style.borderColor = field.value.trim() ? '' : '#c0392b';
        if (!field.value.trim()) ok = false;
      });
      if (ok) { f.style.display = 'none'; const s = f.nextElementSibling; if(s) s.style.display = 'block'; }
    });
  });
});
