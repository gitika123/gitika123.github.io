export const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

export function initUi(): void {
  const rm = reduced();

  // Reveal on scroll
  const rv = document.querySelectorAll<HTMLElement>('.rv, .hl');
  if (rm || !('IntersectionObserver' in window)) rv.forEach((e) => e.classList.add('in'));
  else {
    const io = new IntersectionObserver((es) => {
      for (const e of es) if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); setTimeout(() => e.target.classList.add('done'), 1600); }
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    rv.forEach((e) => io.observe(e));
  }

  // Stat counters
  document.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => {
    const end = Number(el.dataset.count);
    if (!end || rm) return;
    const suffix = el.dataset.suffix ?? '';
    el.textContent = `0${suffix}`;
    const io = new IntersectionObserver((es) => {
      if (!es[0].isIntersecting) return;
      io.disconnect();
      const t0 = performance.now(), dur = 1400;
      const tick = (t: number) => {
        const p = Math.min(1, (t - t0) / dur);
        el.textContent = `${Math.round(end * (1 - Math.pow(1 - p, 3)))}${suffix}`;
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    io.observe(el);
  });

  // Pause / still SMIL animations
  const svgs = document.querySelectorAll<SVGSVGElement>('svg.anim');
  if (rm) {
    svgs.forEach((s) => { try { s.setCurrentTime(Number(s.dataset.still ?? 1)); s.pauseAnimations(); } catch { /* ignore */ } });
  } else {
    svgs.forEach((s) => s.pauseAnimations());
    const io = new IntersectionObserver((es) => {
      for (const e of es) {
        const s = e.target as SVGSVGElement;
        if (e.isIntersecting) s.unpauseAnimations(); else s.pauseAnimations();
      }
    }, { rootMargin: '80px' });
    svgs.forEach((s) => io.observe(s));
  }

  // Marquee: stop when off-screen
  const mq = document.querySelector<HTMLElement>('.marquee');
  if (mq && !rm) {
    new IntersectionObserver((es) => mq.classList.toggle('off', !es[0].isIntersecting)).observe(mq);
  }

  // Anchor links: jump directly (sections below the fold are content-visibility:auto, so smooth scrolling would drift)
  document.addEventListener('click', (e) => {
    const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
    if (!a || a.getAttribute('href') === '#') return;
    const el = document.getElementById(a.getAttribute('href')!.slice(1));
    if (!el) return;
    e.preventDefault();
    const go = () => scrollTo({ top: el.getBoundingClientRect().top + scrollY - 76, behavior: 'auto' });
    go(); requestAnimationFrame(go); setTimeout(go, 250);
    history.replaceState(null, '', a.getAttribute('href'));
    el.setAttribute('tabindex', '-1'); el.focus({ preventScroll: true });
  });

  // Nav: scrolled state, active link, mobile menu
  const nav = document.getElementById('nav');
  const onScroll = () => nav?.classList.toggle('scrolled', scrollY > 12);
  onScroll();
  addEventListener('scroll', onScroll, { passive: true });

  const links = [...document.querySelectorAll<HTMLAnchorElement>('.nav-links a')];
  const map = new Map<string, HTMLAnchorElement>();
  links.forEach((a) => map.set(a.getAttribute('href')!.slice(1), a));
  const secs = [...map.keys()].map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
  const spy = new IntersectionObserver((es) => {
    for (const e of es) {
      if (!e.isIntersecting) continue;
      links.forEach((a) => a.removeAttribute('aria-current'));
      map.get(e.target.id)?.setAttribute('aria-current', 'true');
    }
  }, { rootMargin: '-40% 0px -55% 0px' });
  secs.forEach((s) => spy.observe(s));

  const btn = document.getElementById('menuBtn');
  const wrap = document.querySelector('.nav-wrap');
  const setMenu = (open: boolean) => { wrap?.classList.toggle('open', open); btn?.setAttribute('aria-expanded', String(open)); };
  btn?.addEventListener('click', () => setMenu(btn.getAttribute('aria-expanded') !== 'true'));
  links.forEach((a) => a.addEventListener('click', () => setMenu(false)));
  addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

  // Pointer glow on cards
  if (matchMedia('(hover: hover)').matches && !rm) {
    let raf = 0;
    document.addEventListener('pointermove', (e) => {
      const card = (e.target as HTMLElement).closest<HTMLElement>('.card');
      if (!card || raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - r.left}px`);
        card.style.setProperty('--my', `${e.clientY - r.top}px`);
      });
    }, { passive: true });
  }

  // All projects expander
  const more = document.getElementById('moreBtn');
  const grid = document.getElementById('moreGrid');
  more?.addEventListener('click', () => {
    const open = more.getAttribute('aria-expanded') !== 'true';
    more.setAttribute('aria-expanded', String(open));
    if (grid) grid.hidden = !open;
    const label = more.firstChild;
    if (label) label.textContent = open ? 'Show fewer ' : 'All projects ';
    if (open) grid?.classList.add('show');
  });

  // Copy email
  const copy = document.getElementById('copyMail');
  const note = document.getElementById('copyNote');
  copy?.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(copy.dataset.mail ?? ''); if (note) note.textContent = 'Email copied.'; }
    catch { if (note) note.textContent = `Copy failed. Email: ${copy.dataset.mail}`; }
  });
}
