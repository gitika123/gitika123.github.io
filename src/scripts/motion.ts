import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { $, fx } from './env';
import { initFlashlight } from './flashlight';
import { initReveals } from './reveals';

/** Loaded lazily after the page is interactive: smooth scroll, flashlight, reveals, contact flicker. */
export function initMotion(): void {
  gsap.registerPlugin(ScrollTrigger);
  document.documentElement.classList.add('motion');

  const lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t: number) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);

  fx.gsap = gsap;
  fx.lenis = lenis;

  const contact = $('#contact');
  const warm = $('.warm', contact);
  let warmTl: { kill: () => unknown } | null = null;
  fx.contactLights = (on: boolean) => {
    warmTl?.kill();
    if (on) {
      warmTl = gsap.timeline()
        .to(warm, { opacity: 0.5, duration: 0.07 }).to(warm, { opacity: 0.08, duration: 0.06 })
        .to(warm, { opacity: 0.85, duration: 0.09 }).to(warm, { opacity: 0.3, duration: 0.05 })
        .to(warm, { opacity: 1, duration: 0.7, ease: 'power2.out' });
    } else {
      warmTl = gsap.to(warm, { opacity: 0, duration: 0.5 });
    }
  };
  // The observer in main.ts may have fired before this chunk arrived.
  if (contact.classList.contains('is-lit')) warm.style.opacity = '1';

  initFlashlight();
  initReveals();

  if (document.fonts?.ready) void document.fonts.ready.then(() => ScrollTrigger.refresh());
}
