// Active tous les carrousels de la page ([data-carrousel]).
import EmblaCarousel from 'embla-carousel';

document.querySelectorAll<HTMLElement>('[data-carrousel]').forEach((racine) => {
  const fenetre = racine.querySelector<HTMLElement>('[data-carrousel-fenetre]');
  if (!fenetre) return;
  const prec = racine.querySelector<HTMLButtonElement>('[data-carrousel-prec]');
  const suiv = racine.querySelector<HTMLButtonElement>('[data-carrousel-suiv]');
  const compteur = racine.querySelector<HTMLElement>('[data-carrousel-compteur]');

  const embla = EmblaCarousel(fenetre, {
    align: 'start',
    containScroll: 'trimSnaps',
    dragFree: false,
    skipSnaps: true,
  });

  const maj = () => {
    if (prec) prec.disabled = !embla.canScrollPrev();
    if (suiv) suiv.disabled = !embla.canScrollNext();
    if (compteur) {
      const total = embla.scrollSnapList().length;
      const n = String(embla.selectedScrollSnap() + 1).padStart(2, '0');
      compteur.textContent = total > 1 ? `${n} / ${String(total).padStart(2, '0')}` : '';
    }
    const masquer = !embla.canScrollPrev() && !embla.canScrollNext();
    racine.querySelector<HTMLElement>('.carrousel__commandes')?.toggleAttribute('hidden', masquer);
  };

  prec?.addEventListener('click', () => embla.scrollPrev());
  suiv?.addEventListener('click', () => embla.scrollNext());
  embla.on('select', maj).on('init', maj).on('reInit', maj);
  maj();
});
