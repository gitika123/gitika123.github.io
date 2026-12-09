import { $, $$, clamp, env, fx, announce, setInert } from './env';

const dialog = $('#dialog');
const dialogBody = $('#dialogBody');
const dialogClose = $('#dialogClose');
const shardsEl = $('#shards');
let openCard: HTMLElement | null = null;
let opener: HTMLElement | null = null;
let busy = false;

type Shard = HTMLDivElement & { _c?: { x: number; y: number } };

function makeShards(card: HTMLElement, ix: number, iy: number): void {
  const g = fx.gsap;
  if (!g) return;
  const r = card.getBoundingClientRect();
  // Keep the shard count modest: each shard carries a copy of the card.
  const cols = r.width > 900 ? 6 : 4;
  const rows = r.height > 400 ? 3 : 3;
  const pts: number[][][] = [];
  for (let j = 0; j <= rows; j++) {
    pts[j] = [];
    for (let i = 0; i <= cols; i++) {
      let x = (i / cols) * r.width;
      let y = (j / rows) * r.height;
      if (i > 0 && i < cols) x += (Math.random() - 0.5) * (r.width / cols) * 0.7;
      if (j > 0 && j < rows) y += (Math.random() - 0.5) * (r.height / rows) * 0.7;
      pts[j][i] = [x, y];
    }
  }
  const tris: number[][][] = [];
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {
      const a = pts[j][i], b = pts[j][i + 1], c = pts[j + 1][i + 1], d = pts[j + 1][i];
      if ((i + j) % 2) { tris.push([a, b, c]); tris.push([a, c, d]); }
      else { tris.push([a, b, d]); tris.push([b, c, d]); }
    }
  }
  const frag = document.createDocumentFragment();
  const made: Shard[] = [];
  const base = card.cloneNode(true) as HTMLElement;
  $$('template', base).forEach(n => n.remove());
  base.removeAttribute('data-id');
  base.classList.remove('dim');
  base.style.cssText = `position:absolute;left:0;top:0;margin:0;width:${r.width}px;height:${r.height}px;--spot:0;opacity:1;transform:none;filter:none`;
  for (const t of tris) {
    const s = document.createElement('div') as Shard;
    s.className = 'shard';
    s.style.cssText = `left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;clip-path:polygon(${t.map(p => `${p[0].toFixed(1)}px ${p[1].toFixed(1)}px`).join(',')})`;
    const inner = document.createElement('div');
    inner.className = 'shard-in';
    inner.appendChild(base.cloneNode(true));
    s.appendChild(inner);
    const cx = (t[0][0] + t[1][0] + t[2][0]) / 3, cy = (t[0][1] + t[1][1] + t[2][1]) / 3;
    s._c = { x: cx, y: cy };
    s.style.transformOrigin = `${cx.toFixed(1)}px ${cy.toFixed(1)}px`;
    frag.appendChild(s);
    made.push(s);
  }
  shardsEl.appendChild(frag);
  const ox = ix - r.left, oy = iy - r.top;
  for (const s of made) {
    const c = s._c ?? { x: 0, y: 0 };
    const dx = c.x - ox, dy = c.y - oy, dist = Math.hypot(dx, dy) || 1;
    const nx = dx / dist, ny = dy / dist;
    const power = 1 - clamp(dist / Math.hypot(r.width, r.height), 0, 1);
    g.to(s, {
      x: nx * (140 + Math.random() * 380) * (0.6 + power),
      y: ny * (100 + Math.random() * 260) * (0.6 + power) + 120 + Math.random() * 220,
      rotation: (Math.random() - 0.5) * 70,
      rotationX: (Math.random() - 0.5) * 90,
      opacity: 0, duration: 0.6, delay: clamp(dist / 4000, 0, 0.1), ease: 'power2.in',
    });
  }
  g.delayedCall(0.9, () => { shardsEl.innerHTML = ''; });
}

export function openProject(card: HTMLElement, ev?: MouseEvent): void {
  if (busy || openCard) return;
  busy = true;
  openCard = card;
  opener = $('.card-open', card);
  const src = $<HTMLTemplateElement>('template.detail-src', card);
  dialogBody.innerHTML = '';
  dialogBody.appendChild(src.content.cloneNode(true));
  const title = $('.d-title', dialogBody);
  title.id = 'dialogTitle';
  $('.dialog-scroll').scrollTop = 0;

  const r = card.getBoundingClientRect();
  const ix = ev && ev.detail > 0 ? ev.clientX : r.left + r.width / 2;
  const iy = ev && ev.detail > 0 ? ev.clientY : r.top + r.height / 2;

  dialog.hidden = false;
  document.body.classList.add('dialog-open');
  setInert(true);
  fx.lenis?.stop();

  const g = fx.gsap;
  if (env.reduce || !g) {
    dialog.style.opacity = '1';
    dialogClose.focus({ preventScroll: true });
    busy = false;
    announce('Opened ' + (title.textContent ?? 'project'));
    return;
  }
  makeShards(card, ix, iy);
  card.classList.add('shattered');
  g.fromTo(dialog, { opacity: 0, scale: 1.05 }, { opacity: 1, scale: 1, duration: 0.6, delay: 0.1, ease: 'power3.out', onComplete: () => { busy = false; } });
  g.from($$('.dialog-body > *', dialog), { opacity: 0, y: 24, duration: 0.7, delay: 0.3, stagger: 0.07, ease: 'power3.out', clearProps: 'all' });
  dialogClose.focus({ preventScroll: true });
  announce('Opened ' + (title.textContent ?? 'project'));
}

function closeProject(): void {
  if (!openCard || busy) return;
  busy = true;
  const card = openCard, op = opener;
  const done = (): void => {
    dialog.hidden = true;
    dialog.style.opacity = '0';
    document.body.classList.remove('dialog-open');
    setInert(false);
    fx.lenis?.start();
    card.classList.remove('shattered');
    openCard = null;
    busy = false;
    op?.focus({ preventScroll: true });
    announce('Closed project');
  };
  const g = fx.gsap;
  if (env.reduce || !g) { done(); return; }
  g.to(dialog, {
    opacity: 0, scale: 0.98, duration: 0.35, ease: 'power2.in',
    onComplete: () => {
      g.set(dialog, { clearProps: 'transform' });
      done();
      g.fromTo(card, { opacity: 0, scale: 0.97 }, { opacity: 1, scale: 1, duration: 0.45, ease: 'power3.out', clearProps: 'transform,opacity' });
    },
  });
}

export function isDialogOpen(): boolean { return !!openCard; }

export function initDialog(): void {
  $$('.card-open').forEach(btn => {
    btn.addEventListener('click', e => openProject(btn.closest<HTMLElement>('.card') as HTMLElement, e));
  });
  dialogClose.addEventListener('click', closeProject);
  document.addEventListener('keydown', e => {
    if (!openCard) return;
    if (e.key === 'Escape') { e.preventDefault(); closeProject(); return; }
    if (e.key === 'Tab') {
      const f = $$('a[href], button, [tabindex="0"]', dialog).filter(n => n.offsetParent !== null);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      const active = document.activeElement;
      if (e.shiftKey && active === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && active === last) { e.preventDefault(); first.focus(); }
      else if (!active || !dialog.contains(active)) { e.preventDefault(); first.focus(); }
    }
  });
}
