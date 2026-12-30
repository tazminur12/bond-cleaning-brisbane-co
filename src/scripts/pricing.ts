/* Pricing page motion and interaction. Progressive enhancement only. */
import { all, onceInView, setupWipe } from './motion';

onceInView(all('[data-inview]'), (el) => el.classList.add('in-view'), 0.2);
all('.timing-copy .photo__media').forEach((m) => setupWipe(m, 0.5));

/* ---------- Price row → quote form: carry the chosen size across ---------- */
const form = document.querySelector<HTMLFormElement>('[data-quote-form]');
const pick = (name: string, value?: string) => {
  const radio = value && form?.querySelector<HTMLInputElement>(`input[name="${name}"][value="${value}"]`);
  if (!radio || radio.checked) return;
  radio.checked = true;
  radio.dispatchEvent(new Event('change', { bubbles: true }));
};
all('.price-card').forEach((card) => {
  card.querySelector('a')?.addEventListener('click', () => {
    const beds = card.querySelector('h3')?.textContent?.match(/(\d) bed( or more)?/);
    const baths = card.querySelector('.price-card__meta')?.textContent?.match(/(\d) bathroom/);
    pick('bedrooms', beds ? (beds[2] ? '5+' : beds[1]) : undefined);
    pick('bathrooms', baths?.[1]);
  });
});

/* ---------- Calculator: a slider under each number box ---------- */
const limits: Record<string, [min: number, max: number, step: number]> = {
  'c-hours': [1, 40, 1],
  'c-rate': [0, 150, 5],
  'c-gear': [0, 500, 10],
};
Object.entries(limits).forEach(([id, [min, max, step]]) => {
  const input = document.getElementById(id) as HTMLInputElement | null;
  if (!input) return;
  const range = document.createElement('input');
  range.type = 'range';
  range.className = 'calc-range';
  range.min = String(min);
  range.max = String(max);
  range.step = String(step);
  /* The labelled number box already covers keyboard and screen reader use. */
  range.tabIndex = -1;
  range.setAttribute('aria-hidden', 'true');
  const paint = () => {
    range.value = input.value;
    range.style.setProperty('--fill', `${((Number(range.value) - min) / (max - min)) * 100}%`);
  };
  input.addEventListener('input', paint);
  range.addEventListener('input', () => {
    input.value = range.value;
    input.dispatchEvent(new Event('input', { bubbles: true }));
  });
  input.after(range);
  paint();
});
