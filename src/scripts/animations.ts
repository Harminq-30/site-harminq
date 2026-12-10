// Animations du site :
// - défilement fluide (Lenis)
// - apparition douce des éléments marqués data-apparition
// - entrée animée de la section d'ouverture
// - léger effet de profondeur (parallaxe) sur les éléments data-parallaxe
// Tout est coupé si la personne a demandé à réduire les animations sur son appareil,
// ou si c'est désactivé dans contenus/theme.json.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

const racine = document.documentElement;
const mouvementReduit = matchMedia('(prefers-reduced-motion: reduce)').matches;

// 1. Défilement fluide
if (racine.dataset.defilementFluide === 'true' && !mouvementReduit) {
  const lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((temps) => lenis.raf(temps * 1000));
  gsap.ticker.lagSmoothing(0);
  window.addEventListener('defilement:arreter', () => lenis.stop());
  window.addEventListener('defilement:reprendre', () => lenis.start());
}

if (racine.classList.contains('js-animations')) {
  // 2. Ouverture : l'image se dézoome, les lettres du titre montent une à une
  const ouverture = document.querySelector('[data-ouverture]');
  if (ouverture) {
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
    tl.from('[data-ouverture-media]', { scale: 1.15, duration: 2.2 }, 0)
      .from('.ouverture__lettre', { yPercent: 110, duration: 1.4, stagger: 0.05 }, 0.2)
      .from('[data-ouverture-texte]', { y: 20, opacity: 0, duration: 1.2, stagger: 0.1 }, 0.7);

    gsap.to('[data-ouverture-media]', {
      yPercent: 15, ease: 'none',
      scrollTrigger: { trigger: ouverture, start: 'top top', end: 'bottom top', scrub: true },
    });
  }

  // 3. Apparitions au défilement
  ScrollTrigger.batch('[data-apparition]', {
    start: 'top 90%',
    once: true,
    onEnter: (elements) =>
      gsap.to(elements, { opacity: 1, y: 0, duration: 1.1, ease: 'expo.out', stagger: 0.08 }),
  });

  // Les cartes et photos des carrousels apparaissent en cascade
  document.querySelectorAll('.carrousel__piste').forEach((piste) => {
    gsap.from(piste.children, {
      opacity: 0, y: 40, duration: 1.1, ease: 'expo.out', stagger: 0.07,
      scrollTrigger: { trigger: piste, start: 'top 88%', once: true },
    });
  });

  // 4. Parallaxe légère
  document.querySelectorAll<HTMLElement>('[data-parallaxe]').forEach((el) => {
    gsap.fromTo(el, { yPercent: -60 }, {
      yPercent: -40, ease: 'none',
      scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
    });
  });
}
