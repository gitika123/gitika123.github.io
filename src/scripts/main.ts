import { $, $$, env, fx, announce, showToast, scrollToEl } from './env';
import { initDialog } from './dialog';
import { initPalette } from './palette';

const { reduce, touch } = env;
const body = document.body;

/* ---------------------------------------------------------- lights toggle */
const lightsBtn = $('#lights');
let lit = reduce || touch;
function setLit(v: boolean, say: boolean): void {
  lit = v;
  body.classList.toggle('lit', lit);
  lightsBtn.setAttribute('aria-pressed', String(lit));
  $('.lights-text', lightsBtn).textContent = lit ? 'lights off' : 'lights on';
  lightsBtn.setAttribute('aria-label', lit ? 'Lights are on. Turn lights off' : 'Lights are off. Turn lights on');
  if (say) announce(lit ? 'Lights on' : 'Lights off');
}
setLit(lit, false);
lightsBtn.addEventListener('click', () => setLit(!lit, true));
const toggleLights = (): void => setLit(!lit, true);

/* ---------------------------------------------------------- in-page links */
$$<HTMLAnchorElement>('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href') ?? '';
    const el = id.length > 1 ? document.querySelector<HTMLElement>(id) : null;
    if (!el) return;
    e.preventDefault();
    scrollToEl(el);
    history.replaceState(null, '', id);
  });
});

/* ---------------------------------------------------------- spotlight on cards and rows */
function spot(el: HTMLElement): void {
  el.addEventListener('pointermove', e => {
    if (e.pointerType === 'touch') return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', (e.clientX - r.left).toFixed(0) + 'px');
    el.style.setProperty('--my', (e.clientY - r.top).toFixed(0) + 'px');
    el.style.setProperty('--spot', '1');
  });
  el.addEventListener('pointerleave', () => el.style.setProperty('--spot', '0'));
  el.addEventListener('focusin', () => {
    el.style.setProperty('--mx', '50%');
    el.style.setProperty('--my', '30%');
    el.style.setProperty('--spot', '1');
  });
  el.addEventListener('focusout', () => el.style.setProperty('--spot', '0'));
}
$$('.card, .row').forEach(spot);

/* ---------------------------------------------------------- project filters */
const chips = $$<HTMLButtonElement>('.chip');
chips.forEach(chip => chip.addEventListener('click', () => {
  chips.forEach(c => c.setAttribute('aria-pressed', String(c === chip)));
  const f = chip.dataset.filter ?? 'all';
  let shown = 0;
  $$('.card, .row').forEach(el => {
    const match = f === 'all' || (el.dataset.cats ?? '').split(' ').includes(f);
    el.classList.toggle('dim', !match);
    if (match) shown++;
  });
  announce(f === 'all' ? 'Showing all projects' : `${shown} projects match ${chip.textContent ?? f}`);
}));

/* ---------------------------------------------------------- copy email */
$('#copyEmail').addEventListener('click', async e => {
  const email = (e.currentTarget as HTMLElement).dataset.email ?? '';
  try {
    await navigator.clipboard.writeText(email);
    showToast('Email copied');
  } catch {
    location.href = 'mailto:' + email;
  }
});

/* ---------------------------------------------------------- contact: the light comes on */
const contact = $('#contact');
const warm = $('.warm', contact);
let wasOn = false;
new IntersectionObserver(([entry]) => {
  const on = entry.isIntersecting;
  body.classList.toggle('on-warm', on);
  if (on === wasOn) return;
  wasOn = on;
  contact.classList.toggle('is-lit', on);
  if (fx.contactLights) fx.contactLights(on);
  else warm.style.opacity = on ? '1' : '0';
}, { rootMargin: '0px 0px -45% 0px' }).observe(contact);

/* ---------------------------------------------------------- dialog + palette */
initDialog();
initPalette({ toggleLights, canToggleLights: !reduce });

/* ---------------------------------------------------------- heavy effects, loaded lazily */
function loadMotion(): void {
  import('./motion').then(m => m.initMotion()).catch(err => console.warn('motion unavailable', err));
}
if (reduce) {
  // Static and fully lit: the animation libraries are never loaded.
} else if (document.readyState === 'complete') {
  loadMotion();
} else {
  addEventListener('load', () => {
    if ('requestIdleCallback' in window) requestIdleCallback(loadMotion, { timeout: 1200 });
    else setTimeout(loadMotion, 200);
  }, { once: true });
}
