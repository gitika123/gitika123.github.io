import gsap from 'gsap';
import { $, clamp, env } from './env';

type Light = {
  x: number; y: number; tx: number; ty: number; k: number; boost: number;
  moved: boolean; tapUntil: number; mx: number; my: number; inside: boolean;
};

export function initFlashlight(): void {
  const { touch } = env;
  const body = document.body;
  const hero = $('#top');
  const nameEl = $('.name', hero);
  const hint = $('#hint');
  const hintTouch = $('#hintTouch');
  const follow = $('#follow');
  const ambient = $('#ambient');
  const isLit = (): boolean => body.classList.contains('lit');

  hero.classList.toggle('touch-glow', touch);

  const L: Light = { x: 0, y: 0, tx: 0, ty: 0, k: 0, boost: 1.5, moved: false, tapUntil: 0, mx: -999, my: -999, inside: false };
  let hw = 1, hh = 1, cx = 0, cy = 0;

  /** Beam home position: the middle of the name, in hero coordinates. */
  function measure(): void {
    const r = hero.getBoundingClientRect();
    hw = r.width; hh = r.height;
    const lines = Array.from(nameEl.children).map(c => c.getBoundingClientRect());
    const left = Math.min(...lines.map(l => l.left)), right = Math.max(...lines.map(l => l.right));
    const top = Math.min(...lines.map(l => l.top)), bottom = Math.max(...lines.map(l => l.bottom));
    cx = (left + right) / 2 - r.left;
    cy = (top + bottom) / 2 - r.top;
    if (!L.moved) {
      L.tx = cx; L.ty = cy;
      if (!L.x && !L.y) { L.x = cx; L.y = cy; }
    }
  }
  measure();
  addEventListener('resize', measure);

  const baseRadius = (): number => clamp(Math.min(innerWidth * 0.27, 420), 170, 420);

  /* ------------------------------------------------ pointer */
  if (!touch) {
    addEventListener('pointermove', e => {
      if (e.pointerType === 'touch') return;
      const r = hero.getBoundingClientRect();
      L.mx = e.clientX; L.my = e.clientY;
      L.tx = e.clientX - r.left; L.ty = e.clientY - r.top;
      L.inside = e.clientY >= r.top && e.clientY <= r.bottom;
      if (!L.moved) {
        L.moved = true;
        body.classList.add('has-pointer');
        hint.classList.add('gone');
      }
      kickAmbient();
    }, { passive: true });
    document.documentElement.addEventListener('pointerleave', () => { L.inside = false; });
  }
  hero.addEventListener('pointerdown', e => {
    if (e.pointerType !== 'touch') return;
    const r = hero.getBoundingClientRect();
    L.tx = e.clientX - r.left; L.ty = e.clientY - r.top;
    L.tapUntil = performance.now() + 3500;
    hintTouch.classList.add('gone');
  }, { passive: true });

  /* keyboard focus inside the hero lifts the darkness so focus rings are visible */
  hero.addEventListener('focusin', e => { if ((e.target as HTMLElement).matches(':focus-visible')) hero.classList.add('kb'); });
  hero.addEventListener('focusout', () => hero.classList.remove('kb'));

  /* ------------------------------------------------ opening: flicker on, beam centred on the name */
  if (!isLit()) {
    const f = gsap.timeline({ delay: 0.15 });
    [[0.45, 0.07], [0.12, 0.06], [0.75, 0.09], [0.2, 0.05], [0.6, 0.12], [0.3, 0.05], [0.95, 0.1], [0.7, 0.06], [1, 0.4]]
      .forEach(([k, d]) => f.to(L, { k, duration: d, ease: 'none' }));
  } else if (touch) {
    gsap.fromTo(L, { k: 0 }, { k: 1, duration: 1.4, delay: 0.2, ease: 'power2.out' });
  } else {
    L.k = 1;
  }
  gsap.to(L, { boost: 1, duration: 3.4, delay: 1.2, ease: 'power2.inOut' });

  let scrollP = 0;
  const heroProgress = (): void => { scrollP = clamp(scrollY / (hero.offsetHeight * 0.85), 0, 1); };
  heroProgress();
  addEventListener('scroll', heroProgress, { passive: true });

  /* ------------------------------------------------ follow text */
  const phrase = "hi, I'm Gitika";
  const chars: HTMLSpanElement[] = [];
  const pos: { x: number; y: number }[] = [];
  const vel: { x: number; y: number }[] = [];
  let fOn = false;
  if (!touch) {
    for (const c of phrase) {
      const s = document.createElement('span');
      s.textContent = c;
      follow.appendChild(s);
      chars.push(s);
      pos.push({ x: -100, y: -100 });
      vel.push({ x: 0, y: 0 });
    }
  }
  function tickFollow(): void {
    if (!chars.length) return;
    const r = hero.getBoundingClientRect();
    const want = L.moved && L.inside && r.bottom > 80 && !body.classList.contains('dialog-open');
    if (want !== fOn) {
      fOn = want;
      follow.classList.toggle('on', want);
      if (want && pos[0].x < -50) pos.forEach(p => { p.x = L.mx - r.left + 20; p.y = L.my - r.top + 22; });
    }
    if (!fOn) return;
    for (let i = 0; i < chars.length; i++) {
      const p = pos[i], v = vel[i];
      const tx = i === 0 ? L.mx - r.left + 20 : pos[i - 1].x + 9.4;
      const ty = i === 0 ? L.my - r.top + 22 : pos[i - 1].y;
      const k = 0.30 - i * 0.008, d = 0.62 + i * 0.01;
      v.x = (v.x + (tx - p.x) * k) * d;
      v.y = (v.y + (ty - p.y) * k) * d;
      p.x += v.x; p.y += v.y;
      chars[i].style.transform = `translate3d(${p.x.toFixed(1)}px,${p.y.toFixed(1)}px,0)`;
    }
  }

  /* ------------------------------------------------ soft glow that follows the cursor below the hero */
  const A = { x: 0, y: 0 };
  let ambientOn = false;
  function ambientStep(): void {
    A.x += (L.mx - A.x) * 0.14; A.y += (L.my - A.y) * 0.14;
    ambient.style.transform = `translate3d(${A.x.toFixed(1)}px,${A.y.toFixed(1)}px,0)`;
    if (Math.abs(L.mx - A.x) + Math.abs(L.my - A.y) < 0.5) { ambientOn = false; gsap.ticker.remove(ambientStep); }
  }
  function kickAmbient(): void {
    if (ambientOn || touch) return;
    ambientOn = true;
    gsap.ticker.add(ambientStep);
  }
  new IntersectionObserver(([e]) => body.classList.toggle('in-hero', e.isIntersecting), { rootMargin: '0px 0px -40% 0px' }).observe(hero);

  /* ------------------------------------------------ main light loop, only while the hero is on screen */
  const t0 = performance.now();
  function tick(): void {
    const now = performance.now();
    const t = (now - t0) / 1000;
    if (touch) {
      if (now > L.tapUntil && t > 2.4) {
        L.tx = hw * (0.5 + 0.34 * Math.sin(t * 0.38)); L.ty = hh * (0.46 + 0.26 * Math.sin(t * 0.27 + 1.2));
      }
    } else if (!L.moved) {
      // Until the cursor moves, the beam rests on the name with a slow sway.
      L.tx = cx + Math.sin(t * 0.7) * 34; L.ty = cy + Math.cos(t * 0.5) * 16;
    }
    const ease = touch ? 0.035 : 0.17;
    L.x += (L.tx - L.x) * ease; L.y += (L.ty - L.y) * ease;
    const p = scrollP;
    const r = baseRadius() * L.k * L.boost * (1 + p * 6.5);
    hero.style.setProperty('--lx', L.x.toFixed(1) + 'px');
    hero.style.setProperty('--ly', L.y.toFixed(1) + 'px');
    hero.style.setProperty('--r', r.toFixed(1) + 'px');
    hero.style.setProperty('--dark-o', (1 - clamp((p - 0.25) / 0.6, 0, 1)).toFixed(3));
    tickFollow();
  }
  let running = false;
  const setRunning = (on: boolean): void => {
    if (on === running) return;
    running = on;
    if (on) { measure(); gsap.ticker.add(tick); } else gsap.ticker.remove(tick);
  };
  new IntersectionObserver(([e]) => {
    setRunning(e.isIntersecting);
    // Pause the SVG packet animation while the hero is off screen.
    hero.querySelectorAll('svg').forEach(s => (e.isIntersecting ? s.unpauseAnimations() : s.pauseAnimations()));
  }).observe(hero);
}
