import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const motion = gsap.matchMedia();
const flowHost = document.querySelector<HTMLElement>('[data-tech-flow]')!;
let disposeFlow: (() => void) | undefined;
let disposed = false;
const loader = new IntersectionObserver(
  (entries) => {
    if (!entries.some((entry) => entry.isIntersecting)) return;
    loader.disconnect();
    import('./tech-flow')
      .then(({ mountTechFlow }) => {
        if (!disposed) disposeFlow = mountTechFlow(flowHost);
      })
      .catch(() => {
        flowHost.dataset.renderer = 'fallback';
      });
  },
  { rootMargin: '150px' },
);
loader.observe(flowHost);
motion.add('(prefers-reduced-motion: no-preference)', (context) => {
  gsap.from('.about-chapter', {
    y: 16,
    opacity: 0.6,
    stagger: 0.1,
    duration: 0.9,
    ease: 'expo.out',
    scrollTrigger: { trigger: '.about-story', start: 'top 90%', once: true },
  });
  const drift = gsap.to('.mesh-plane', {
    x: 28,
    y: -40,
    rotation: 4,
    scale: 1.06,
    transformOrigin: '50% 50%',
    duration: 18,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut',
  });
  let meshVisible = false;
  const syncDrift = () => drift.paused(document.hidden || !meshVisible);
  const meshObserver = new IntersectionObserver(([entry]) => {
    meshVisible = entry!.isIntersecting;
    syncDrift();
  });
  meshObserver.observe(document.querySelector('.portfolio-world')!);
  document.addEventListener('visibilitychange', syncDrift);
  document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((element) => {
    gsap.from(element, {
      y: 20,
      opacity: 0.65,
      duration: 0.8,
      ease: 'expo.out',
      scrollTrigger: { trigger: element, start: 'top 95%', once: true },
    });
  });
  document.fonts.ready.then(() => {
    if (!context.isReverted) ScrollTrigger.refresh();
  });
  const filterButtons =
    document.querySelectorAll<HTMLButtonElement>('[data-filter]');
  const refresh = () => ScrollTrigger.refresh();
  filterButtons.forEach((button) => button.addEventListener('click', refresh));

  return () => {
    meshObserver.disconnect();
    document.removeEventListener('visibilitychange', syncDrift);
    filterButtons.forEach((button) =>
      button.removeEventListener('click', refresh),
    );
  };
});

motion.add(
  '(prefers-reduced-motion: no-preference) and (hover: hover) and (min-width: 600px)',
  () => {
    const cleanups: (() => void)[] = [];
    document
      .querySelectorAll<HTMLElement>('.project-preview, .certificate-image')
      .forEach((preview) => {
        const picture = preview.querySelector<HTMLElement>(
          '.project-composition, .certificate-composition',
        )!;
        const rotateX = gsap.quickTo(picture, 'rotationX', {
          duration: 0.65,
          ease: 'power3.out',
        });
        const rotateY = gsap.quickTo(picture, 'rotationY', {
          duration: 0.65,
          ease: 'power3.out',
        });
        const lift = gsap.quickTo(picture, 'z', {
          duration: 0.65,
          ease: 'power3.out',
        });
        let rect = preview.getBoundingClientRect();
        const enter = () => {
          rect = preview.getBoundingClientRect();
          lift(12);
        };
        const move = (event: PointerEvent) => {
          rotateX((0.5 - (event.clientY - rect.top) / rect.height) * 7);
          rotateY(((event.clientX - rect.left) / rect.width - 0.5) * 9);
        };
        const leave = () => {
          rotateX(0);
          rotateY(0);
          lift(0);
        };
        preview.addEventListener('pointerenter', enter);
        preview.addEventListener('pointermove', move, { passive: true });
        preview.addEventListener('pointerleave', leave);
        cleanups.push(() => {
          preview.removeEventListener('pointerenter', enter);
          preview.removeEventListener('pointermove', move);
          preview.removeEventListener('pointerleave', leave);
        });
      });
    return () => {
      cleanups.forEach((cleanup) => cleanup());
    };
  },
);

if (import.meta.hot)
  import.meta.hot.dispose(() => {
    disposed = true;
    loader.disconnect();
    disposeFlow?.();
    motion.revert();
  });
