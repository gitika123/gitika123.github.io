import { $, $$, fx, scrollToEl, setInert } from './env';
import { openProject, isDialogOpen } from './dialog';

type Item = { label: string; kind: string; go: () => void };

const esc = (s: string): string => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c] ?? c));

export function initPalette(opts: { toggleLights: () => void; canToggleLights: boolean }): void {
  const palette = $('#palette');
  const input = $<HTMLInputElement>('#paletteInput');
  const list = $('#paletteList');
  let returnTo: HTMLElement | null = null;

  const pulse = (el: HTMLElement): void => {
    el.animate([{ boxShadow: '0 0 0 2px #ffb020' }, { boxShadow: '0 0 0 0 transparent' }], { duration: 1400 });
  };

  const items: Item[] = [
    ...$$('main section[id]').map(s => ({
      label: (s.querySelector('h2')?.textContent ?? s.id).replace(/\s+/g, ' ').trim(),
      kind: 'section',
      go: () => scrollToEl(s),
    })),
    ...$$('.card').map(c => ({
      label: $('.card-title', c).firstChild?.textContent?.trim() ?? '',
      kind: 'project',
      go: () => { scrollToEl(c, { immediate: true, center: true }); requestAnimationFrame(() => openProject(c)); },
    })),
    ...$$('.row').map(r => ({
      label: $('b', r).textContent ?? '',
      kind: 'project',
      go: () => { scrollToEl(r, { center: true }); pulse(r); },
    })),
    { label: 'Open résumé (PDF)', kind: 'link', go: () => { window.open($<HTMLAnchorElement>('a[href$=".pdf"]').href, '_blank', 'noopener'); } },
    { label: 'GitHub', kind: 'link', go: () => { window.open($<HTMLAnchorElement>('a[href*="github.com/gitika"]').href, '_blank', 'noopener'); } },
    { label: 'LinkedIn', kind: 'link', go: () => { window.open($<HTMLAnchorElement>('a[href*="linkedin.com"]').href, '_blank', 'noopener'); } },
    { label: 'Copy email address', kind: 'action', go: () => $('#copyEmail').click() },
    ...(opts.canToggleLights ? [{ label: 'Toggle the lights', kind: 'action', go: opts.toggleLights }] : []),
  ].filter(i => i.label);

  let shown: Item[] = [];
  let sel = 0;
  const render = (): void => {
    const q = input.value.toLowerCase().trim();
    shown = items.filter(i => !q || `${i.label} ${i.kind}`.toLowerCase().includes(q));
    sel = Math.min(sel, Math.max(0, shown.length - 1));
    list.innerHTML = shown.map((i, k) =>
      `<li role="option" id="pal-${k}" data-k="${k}" class="${k === sel ? 'sel' : ''}" aria-selected="${k === sel}"><span>${esc(i.label)}</span><small class="mono">${i.kind}</small></li>`).join('')
      || '<li role="option" aria-selected="false"><span>No matches</span></li>';
    input.setAttribute('aria-activedescendant', shown.length ? `pal-${sel}` : '');
    $('.sel', list)?.scrollIntoView({ block: 'nearest' });
  };
  const open = (): void => {
    if (isDialogOpen()) return;
    returnTo = document.activeElement as HTMLElement | null;
    palette.hidden = false;
    document.body.classList.add('dialog-open');
    setInert(true);
    fx.lenis?.stop();
    input.value = '';
    sel = 0;
    render();
    input.focus();
  };
  const close = (): void => {
    palette.hidden = true;
    document.body.classList.remove('dialog-open');
    setInert(false);
    fx.lenis?.start();
    returnTo?.focus({ preventScroll: true });
  };
  const run = (k: number): void => {
    const it = shown[k];
    if (!it) return;
    returnTo = null;
    close();
    it.go();
  };

  $('#openPalette').addEventListener('click', open);
  palette.addEventListener('click', e => {
    const t = e.target as HTMLElement;
    if (t.dataset.close !== undefined) close();
    const li = t.closest<HTMLElement>('li[data-k]');
    if (li) run(Number(li.dataset.k));
  });
  input.addEventListener('input', () => { sel = 0; render(); });

  addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (palette.hidden) open(); else close();
      return;
    }
    if (palette.hidden) return;
    if (e.key === 'Escape') { e.preventDefault(); close(); }
    else if (e.key === 'ArrowDown') { e.preventDefault(); sel = (sel + 1) % Math.max(1, shown.length); render(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); sel = (sel - 1 + shown.length) % Math.max(1, shown.length); render(); }
    else if (e.key === 'Enter') { e.preventDefault(); run(sel); }
    else if (e.key === 'Tab') { e.preventDefault(); input.focus(); }
  });
}
