(function () {
  const nav = document.querySelector('.nav');
  if (!nav) return;

  const links = Array.from(nav.querySelectorAll('a[href^="#"]'));
  const targets = links
    .map(a => {
      const id = a.getAttribute('href').slice(1);
      const el = document.getElementById(id);
      return el ? { link: a, el } : null;
    })
    .filter(Boolean);

  if (!('IntersectionObserver' in window) || targets.length === 0) return;

  const topOffset = (nav.offsetHeight || 56) + 20;

  const io = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          links.forEach(l => {
            l.classList.toggle('is-active', l.getAttribute('href') === '#' + id);
          });
          const active = nav.querySelector('.is-active');
          if (active && nav.scrollWidth > nav.clientWidth) {
            active.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
          }
        }
      });
    },
    { rootMargin: `-${topOffset}px 0px -70% 0px`, threshold: 0 }
  );

  targets.forEach(t => io.observe(t.el));
})();
