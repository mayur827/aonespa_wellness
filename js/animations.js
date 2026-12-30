// Page enhancements. Everything stays visible if this script does not run.
(() => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)');

  // Scroll reveal: each element animates once, when it enters the viewport
  if ('IntersectionObserver' in window && !calm.matches) {
    const targets = document.querySelectorAll([
      '.container > .row > div:not(:has(> .price-card))', '.price-card', '.blog-card',
      '.container > h1', '.container > h2', '.container > p',
      'section > h1', 'section > p', '.slider', '.footer-main .row > div'
    ].join(','));

    const done = el => {
      el.classList.remove('fx-reveal', 'fx-in'); // hand back to normal hover styles
      if (el.querySelector(':scope > img[width="500"]')) el.firstElementChild.classList.add('fx-float');
    };

    const observer = new IntersectionObserver(entries => {
      entries.filter(e => e.isIntersecting).forEach((e, i) => {
        const el = e.target;
        const delay = Math.min(i, 5) * 0.12; // stagger items that appear together
        observer.unobserve(el);
        el.style.setProperty('--fx-delay', `${delay}s`);
        el.classList.add('fx-in');
        setTimeout(done, (delay + 0.75) * 1000, el);
      });
    }, { rootMargin: '0px 0px -40px 0px' });

    targets.forEach(el => { el.classList.add('fx-reveal'); observer.observe(el); });
  }

  // Buttons that wrap a link: make the whole button clickable
  document.querySelectorAll('button:has(a[href])').forEach(button => {
    button.addEventListener('click', e => {
      if (e.target.closest('a')) return;
      e.preventDefault();
      button.querySelector('a').click();
    });
  });

  // Close the mobile menu after choosing a link (not a dropdown toggle)
  const menu = document.querySelector('.navbar-collapse');
  menu?.addEventListener('click', e => {
    const link = e.target.closest('a');
    if (link && !link.matches('[data-bs-toggle]') && menu.classList.contains('show')) {
      bootstrap.Collapse.getOrCreateInstance(menu).hide();
    }
  });

  // Back to top
  const top = document.createElement('button');
  top.type = 'button';
  top.className = 'fx-top';
  top.textContent = '↑';
  top.setAttribute('aria-label', 'Back to top');
  top.addEventListener('click', () => scrollTo({ top: 0, behavior: calm.matches ? 'auto' : 'smooth' }));
  document.body.appendChild(top);
  addEventListener('scroll', () => top.classList.toggle('fx-show', scrollY > 500), { passive: true });
})();
