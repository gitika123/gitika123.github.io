import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitType from 'split-type';
import { $, $$ } from './env';

export function initReveals(): void {
  /* section headings, word by word */
  $$('.reveal-h').forEach(h => {
    const s = new SplitType(h, { types: 'words', tagName: 'span' });
    gsap.set(s.words, { opacity: 0, yPercent: 40 });
    ScrollTrigger.create({
      trigger: h, start: 'top 88%', once: true,
      onEnter: () => { gsap.to(s.words, { opacity: 1, yPercent: 0, duration: 0.7, ease: 'power3.out', stagger: 0.045 }); },
    });
  });

  /* stat counters */
  $$('.num').forEach(n => {
    const to = Number(n.dataset.to), o = { v: 0 };
    n.textContent = '0';
    ScrollTrigger.create({
      trigger: n, start: 'top 92%', once: true,
      onEnter: () => { gsap.to(o, { v: to, duration: 1.1, ease: 'power2.out', onUpdate: () => { n.textContent = String(Math.round(o.v)); } }); },
    });
  });

  /* trace log: printed like log lines */
  const rail = $('.log-fill');
  rail.style.setProperty('--p', '0');
  ScrollTrigger.create({
    trigger: '#log', start: 'top 65%', end: 'bottom 65%',
    onUpdate: s => { rail.style.setProperty('--p', s.progress.toFixed(3)); },
  });
  $$('.entry').forEach(entry => {
    const ts = $$('.ts > *', entry);
    const head = $('h3', entry), sum = $('.sum', entry), tags = $('.tags', entry);
    const targets = [head, sum, tags].filter(Boolean);
    const tsChars = ts.flatMap(el => new SplitType(el, { types: 'chars', tagName: 'span' }).chars ?? []);
    const items = $$('.lines li', entry).map(li => {
      const tag = $('.tag', li);
      const split = new SplitType($('.txt', li), { types: 'words,chars', tagName: 'span' });
      return { tag, chars: split.chars ?? [] };
    });
    gsap.set(tsChars, { opacity: 0 });
    gsap.set(targets, { opacity: 0, y: 12 });
    items.forEach(it => { gsap.set(it.chars, { opacity: 0 }); gsap.set(it.tag, { opacity: 0, x: -8 }); });
    const tl = gsap.timeline({ paused: true, defaults: { ease: 'none' } });
    tl.to(tsChars, { opacity: 1, duration: 0.01, stagger: 0.025 }, 0)
      .to(head, { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' }, 0.15);
    if (sum) tl.to(sum, { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' }, 0.3);
    let at = 0.45;
    items.forEach(it => {
      tl.to(it.tag, { opacity: 1, x: 0, duration: 0.2, ease: 'power2.out' }, at);
      tl.to(it.chars, { opacity: 1, duration: 0.01, stagger: 0.0042 }, at + 0.06);
      at += 0.1 + it.chars.length * 0.0042 * 0.55;
    });
    if (tags) tl.to(tags, { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }, at + 0.05);
    ScrollTrigger.create({ trigger: entry, start: 'top 80%', once: true, onEnter: () => { tl.play(); } });
  });

  /* cards, rows, papers, awards */
  const blocks = '.card, .row, .paper, .awards li';
  gsap.set(blocks, { opacity: 0, y: 36 });
  ScrollTrigger.batch(blocks, {
    start: 'top 92%', once: true,
    onEnter: els => { gsap.to(els, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.08, clearProps: 'transform,opacity' }); },
  });
}
