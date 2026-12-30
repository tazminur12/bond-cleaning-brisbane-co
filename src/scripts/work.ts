/* Our Work page motion. Progressive enhancement: filters and photos work without it. */
import { all, reduced, setupWipe } from './motion';

all('.work-card .photo__media').forEach((m) => setupWipe(m, 0.5));

/* After the page's own filter runs: bring the first result into view and ease the results in. */
const bar = document.querySelector<HTMLElement>('[data-filters]');
const grid = document.querySelector<HTMLElement>('[data-gallery]');
bar?.addEventListener('click', (e) => {
  if (!grid || !(e.target as HTMLElement).closest('[data-filter]')) return;
  const gap = bar.getBoundingClientRect().bottom + 20;
  const top = grid.getBoundingClientRect().top;
  if (top < gap) window.scrollBy({ top: top - gap, behavior: 'instant' });
  if (reduced) return;
  all('[data-room-item]:not([hidden])', grid).slice(0, 9).forEach((el, i) =>
    el.animate(
      [{ opacity: 0, transform: 'translateY(16px)' }, { opacity: 1, transform: 'none' }],
      { duration: 380, delay: i * 40, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards' }
    )
  );
});
