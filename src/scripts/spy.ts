/* Marks the section being read in an on-page contents list. The links work without it. */
export const spy = (selector: string) => {
  const nav = document.querySelector<HTMLElement>(selector);
  if (!nav) return;
  const links = Array.from(nav.querySelectorAll<HTMLAnchorElement>('a'));
  if (!links.length) return;
  const targets = links.map((a) => document.getElementById(a.hash.slice(1)));
  let current = -1;
  let queued = false;

  const mark = () => {
    queued = false;
    const line = window.innerHeight * 0.35;
    let next = 0;
    targets.forEach((t, i) => { if (t && t.getBoundingClientRect().top <= line) next = i; });
    if (next === current) return;
    links[current]?.removeAttribute('aria-current');
    current = next;
    const link = links[current];
    link.setAttribute('aria-current', 'true');
    /* Where the list is a sideways bar, keep the active link visible inside it. */
    nav.scrollLeft = link.offsetLeft - (nav.clientWidth - link.offsetWidth) / 2;
  };
  window.addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(mark); } }, { passive: true });
  mark();
};
