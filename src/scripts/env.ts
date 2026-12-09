import type Lenis from 'lenis';
import type { gsap as Gsap } from 'gsap';

export const $ = <T extends HTMLElement = HTMLElement>(s: string, c: ParentNode = document): T => c.querySelector(s) as T;
export const $$ = <T extends HTMLElement = HTMLElement>(s: string, c: ParentNode = document): T[] => Array.from(c.querySelectorAll<T>(s));
export const clamp = (v: number, a: number, b: number): number => Math.min(b, Math.max(a, v));

export const env = {
  reduce: matchMedia('(prefers-reduced-motion: reduce)').matches,
  touch: matchMedia('(hover: none), (pointer: coarse)').matches,
};

/** Heavy effects register themselves here once the motion chunk has loaded. */
export const fx: {
  gsap: typeof Gsap | null;
  lenis: Lenis | null;
  contactLights: ((on: boolean) => void) | null;
} = { gsap: null, lenis: null, contactLights: null };

export const announce = (msg: string): void => { $('#live').textContent = msg; };

let toastTimer: number | undefined;
export function showToast(msg: string): void {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => t.classList.remove('show'), 2000);
}

/** Everything behind a modal layer becomes inert. */
export function setInert(on: boolean): void {
  for (const el of [$('#main'), $('#nav'), $('#lights')]) {
    if (on) el.setAttribute('inert', '');
    else el.removeAttribute('inert');
  }
}

export function scrollToEl(el: HTMLElement, opts: { immediate?: boolean; center?: boolean } = {}): void {
  if (fx.lenis) {
    fx.lenis.scrollTo(el, {
      duration: opts.immediate ? 0 : 1.4,
      immediate: !!opts.immediate,
      offset: opts.center ? -(innerHeight - el.offsetHeight) / 2 : 0,
    });
  } else {
    el.scrollIntoView({ behavior: env.reduce || opts.immediate ? 'auto' : 'smooth', block: opts.center ? 'center' : 'start' });
  }
}
