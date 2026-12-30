/* Homepage-only motion and interaction. Progressive enhancement: the page is complete without it. */
import { all, onceInView, reduced, setupWipe } from './motion';

onceInView(all('[data-inview]'), (el) => el.classList.add('in-view'));

all('.section--proof .photo__media').forEach((m) => setupWipe(m, 0.5));
all('.svc-feature .photo__media').forEach((m) => setupWipe(m, 1));

/* ---------- Inspection walk-through: progress follows the reader ---------- */
const walk = document.querySelector<HTMLElement>('[data-walk]');
if (walk && !reduced) {
  const stops = all('li', walk);
  walk.classList.add('is-live');
  let queued = false;
  const update = () => {
    queued = false;
    const mark = innerHeight * 0.62;
    const box = walk.getBoundingClientRect();
    if (box.bottom < -200 || box.top > innerHeight + 200) return;
    walk.style.setProperty('--walked', Math.min(1, Math.max(0, (mark - box.top) / box.height)).toFixed(3));
    stops.forEach((li) => li.classList.toggle('is-checked', li.getBoundingClientRect().top + 24 < mark));
  };
  const request = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
  addEventListener('scroll', request, { passive: true });
  addEventListener('resize', request);
  update();
}

/* ---------- Suburb card ↔ map pin ---------- */
const mapLinks = all<HTMLElement>('.section--areas .northside-map a');
all<HTMLAnchorElement>('.section--areas [data-suburb-card]').forEach((card) => {
  const pin = mapLinks.find((a) => a.getAttribute('href') === card.getAttribute('href'));
  if (!pin) return;
  const on = () => pin.classList.add('is-active');
  const off = () => pin.classList.remove('is-active');
  card.addEventListener('pointerenter', on);
  card.addEventListener('pointerleave', off);
  card.addEventListener('focus', on);
  card.addEventListener('blur', off);
});
