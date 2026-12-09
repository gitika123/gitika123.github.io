import { qa, askFallback } from '../../data/dark';
import { reduced } from './ui';

const STOP = new Set(['the', 'a', 'an', 'is', 'are', 'was', 'were', 'do', 'does', 'did', 'you', 'your', 'yours', 'i', 'me', 'my', 'of', 'to', 'in', 'on', 'for', 'and', 'or', 'with', 'about', 'what', 'how', 'can', 'could', 'would', 'tell', 'have', 'has', 'any', 'it', 'this', 'that', 'some', 'there', 'at', 'be', 'by', 'from', 'so', 'if', 'as']);
const stem = (w: string) => (w.length > 3 && w.endsWith('s') && !w.endsWith('ss') ? w.slice(0, -1) : w);
const tok = (s: string) => s.toLowerCase().replace(/[^a-z0-9+#.\s]/g, ' ').replace(/\.(?!\d)/g, ' ').split(/\s+/).filter((w) => w && !STOP.has(w)).map(stem);

const index = qa.map((e) => ({ e, keys: new Set(e.keys.map(stem)), qt: new Set(tok(e.q)) }));

export function retrieve(query: string) {
  const qt = tok(query);
  if (!qt.length) return null;
  let best: { e: (typeof qa)[number]; score: number } | null = null;
  for (const it of index) {
    let score = 0;
    for (const t of qt) {
      if (it.keys.has(t)) score += 2;
      else if (t.length >= 4 && [...it.keys].some((k) => k.length >= 4 && (k.startsWith(t) || t.startsWith(k)))) score += 1;
      if (it.qt.has(t)) score += 1;
    }
    if (!best || score > best.score) best = { e: it.e, score };
  }
  return best && best.score >= 2 ? best.e : null;
}

export function initAsk(): void {
  const log = document.getElementById('askLog');
  const form = document.getElementById('askForm') as HTMLFormElement | null;
  const input = document.getElementById('askInput') as HTMLInputElement | null;
  const chips = document.getElementById('askChips');
  if (!log || !form || !input) return;
  let busy = false;

  const scroll = () => { log.scrollTop = log.scrollHeight; };
  const el = (tag: string, cls: string, text = '') => { const n = document.createElement(tag); n.className = cls; if (text) n.textContent = text; return n; };

  const addUser = (text: string) => {
    const m = el('div', 'msg me'); const b = el('div', 'bub'); b.append(el('p', '', text)); m.append(b); log.append(m); scroll();
  };

  const answer = async (q: string) => {
    busy = true;
    addUser(q);
    const hit = retrieve(q);
    const m = el('div', 'msg bot'); m.append(el('span', 'who', 'gr'));
    const b = el('div', 'bub'); const p = el('p', ''); b.append(p); m.append(b);
    const dots = el('span', 'typing'); dots.innerHTML = '<i></i><i></i><i></i>'; dots.setAttribute('aria-label', 'thinking');
    p.append(dots); log.append(m); scroll();
    const rm = reduced();
    await new Promise((r) => setTimeout(r, rm ? 0 : 420));
    dots.remove();
    const text = hit ? hit.a : askFallback;
    if (rm) p.textContent = text;
    else {
      const words = text.split(' ');
      for (let i = 0; i < words.length; i++) {
        p.textContent += (i ? ' ' : '') + words[i];
        scroll();
        await new Promise((r) => setTimeout(r, 22 + Math.random() * 20));
      }
    }
    const src = el('p', 'src');
    if (hit) {
      src.append('source · ');
      const a = document.createElement('a'); a.href = hit.href; a.textContent = hit.src; src.append(a);
    } else {
      src.append('source · ');
      const a = document.createElement('a'); a.href = '#contact'; a.textContent = 'Contact'; src.append(a);
    }
    b.append(src); scroll();
    busy = false;
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const q = input.value.trim();
    if (!q || busy) return;
    input.value = '';
    void answer(q);
  });
  chips?.addEventListener('click', (e) => {
    const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('button[data-q]');
    if (!btn || busy) return;
    void answer(btn.dataset.q!);
  });
}
