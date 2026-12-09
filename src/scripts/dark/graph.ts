import { reduced } from './ui';

type Step = { e: string; rev?: boolean; to: string; say: string };
const steps: Step[] = [
  { e: 'e-h-o', to: 'o', say: 'hospital request received' },
  { e: 'e-o-i', to: 'i', say: 'orchestrator asks inventory' },
  { e: 'e-o-i', rev: true, to: 'o', say: 'stock matched by rules' },
  { e: 'e-o-c', to: 'c', say: 'courier dispatched' },
  { e: 'e-c-k', to: 'k', say: 'custody receipt, hash-chained' },
  { e: 'e-k-h', to: 'h', say: 'receipt confirmed to hospital' },
];
const TRAVEL = 1300, DWELL = 500, SLOT = TRAVEL + DWELL;

export function initGraph(): void {
  const root = document.getElementById('graph');
  const svg = root?.querySelector<SVGSVGElement>('.gsvg');
  if (!root || !svg) return;
  const status = document.querySelector<HTMLElement>('#gStatus span');
  const pkt = svg.querySelector<SVGCircleElement>('.pkt')!;
  const glow = svg.querySelector<SVGCircleElement>('.pkt2')!;
  const edges = new Map<string, SVGPathElement>();
  svg.querySelectorAll<SVGPathElement>('.edges path').forEach((p) => edges.set(p.id, p));
  const nodes = new Map<string, SVGGElement>();
  svg.querySelectorAll<SVGGElement>('.nd').forEach((n) => nodes.set(n.dataset.n!, n));

  if (reduced()) {
    root.classList.add('still');
    edges.forEach((e) => e.classList.add('on'));
    nodes.forEach((n) => n.classList.add('on'));
    if (status) status.textContent = 'hospital to orchestrator to custody';
    pkt.setAttribute('opacity', '0'); glow.setAttribute('opacity', '0');
    return;
  }

  let visible = true, raf = 0, t0 = 0, last = -1, acc = 0, prev = 0;
  const lens = new Map<string, number>();
  edges.forEach((e, k) => lens.set(k, e.getTotalLength()));

  const frame = (now: number) => {
    raf = 0;
    if (!visible || document.hidden) return;
    if (!prev) prev = now;
    acc += now - prev; prev = now;
    const idx = Math.floor(acc / SLOT) % steps.length;
    const local = acc % SLOT;
    const s = steps[idx];
    if (idx !== last) {
      last = idx;
      edges.forEach((e) => e.classList.remove('on'));
      edges.get(s.e)?.classList.add('on');
      if (status) status.textContent = s.say;
    }
    const p = Math.min(1, local / TRAVEL);
    const eased = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
    const path = edges.get(s.e)!, len = lens.get(s.e)!;
    const pt = path.getPointAtLength((s.rev ? 1 - eased : eased) * len);
    const show = local < TRAVEL + 120;
    for (const c of [pkt, glow]) { c.setAttribute('cx', String(pt.x)); c.setAttribute('cy', String(pt.y)); c.setAttribute('opacity', show ? '1' : '0'); }
    nodes.forEach((n, k) => n.classList.toggle('on', k === s.to && local > TRAVEL - 150));
    raf = requestAnimationFrame(frame);
  };
  const start = () => { if (!raf && visible && !document.hidden) { prev = 0; raf = requestAnimationFrame(frame); } };
  new IntersectionObserver((es) => { visible = es[0].isIntersecting; start(); }, { rootMargin: '60px' }).observe(root);
  document.addEventListener('visibilitychange', start);
  void t0;
  start();
}
