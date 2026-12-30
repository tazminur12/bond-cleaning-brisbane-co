/* Shared motion helpers for the redesigned pages. */
export const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const all = <T extends HTMLElement>(sel: string, root: ParentNode = document) => Array.from(root.querySelectorAll<T>(sel));

/* ---------- One-shot "in view" flag for CSS animations ---------- */
export const onceInView = (els: HTMLElement[], cb: (el: HTMLElement) => void, threshold = 0.35) => {
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        io.unobserve(en.target);
        cb(en.target as HTMLElement);
      }),
    { threshold }
  );
  els.forEach((el) => io.observe(el));
};

/* ---------- Before/after wipe ----------
   Job photos are supplied as one image: before on the left half, after on the right.
   Each half is laid over the full frame so moving the pointer wipes the room clean.
   The original <img>, its alt text and the lightbox button are left alone. */
export const setupWipe = (media: HTMLElement, rest: number) => {
  const img = media.querySelector('img');
  if (!img) return;
  const target = media.closest<HTMLElement>('.photo__btn') ?? media;
  let raf = 0;
  let touched = false;

  /** share = how much of the frame shows the "after" side, 0 to 1 */
  const set = (share: number) => media.style.setProperty('--wipe', `${((1 - share) * 100).toFixed(2)}%`);
  const glide = (from: number, to: number, ms: number, done?: () => void) => {
    cancelAnimationFrame(raf);
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / ms);
      set(from + (to - from) * (1 - Math.pow(1 - p, 3)));
      if (p < 1) raf = requestAnimationFrame(tick);
      else done?.();
    };
    raf = requestAnimationFrame(tick);
  };

  /* Each layer shows half the file at full width, so take the largest version on offer. */
  const largest = () =>
    img.srcset
      .split(',')
      .map((c) => c.trim().split(/\s+/))
      .sort((a, b) => parseInt(b[1] || '0') - parseInt(a[1] || '0'))[0]?.[0] || img.src;

  const build = (src: string) => {
    const layer = (side: 'before' | 'after') => {
      const el = document.createElement('span');
      el.className = `wipe wipe--${side}`;
      el.setAttribute('aria-hidden', 'true');
      el.style.backgroundImage = `url("${src}")`;
      return el;
    };
    const line = document.createElement('span');
    line.className = 'wipe__line';
    line.setAttribute('aria-hidden', 'true');
    media.append(layer('before'), layer('after'), line);
    media.classList.add('has-wipe');
    set(reduced ? rest : 0);
    if (!reduced) onceInView([media], () => { if (!touched) glide(0, 1, 1500, () => glide(1, rest, rest === 1 ? 1 : 900)); }, 0.5);
  };
  /* The lazy <img> decides when we are close enough to be worth loading for. */
  const load = () => {
    const full = new Image();
    full.onload = () => build(full.src);
    full.src = largest();
  };
  if (img.complete && img.naturalWidth) load();
  else img.addEventListener('load', load, { once: true });

  const follow = (e: PointerEvent) => {
    touched = true;
    cancelAnimationFrame(raf);
    const box = media.getBoundingClientRect();
    set(1 - Math.min(1, Math.max(0, (e.clientX - box.left) / box.width)));
  };
  const current = () => 1 - parseFloat(media.style.getPropertyValue('--wipe') || '50') / 100;

  let downX: number | null = null;
  let dragged = false;
  target.addEventListener('pointerdown', (e) => { downX = e.clientX; dragged = false; });
  target.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'mouse') { follow(e); return; }
    if (downX === null) return;
    if (Math.abs(e.clientX - downX) > 6) dragged = true;
    if (dragged) follow(e);
  });
  const end = () => { downX = null; };
  target.addEventListener('pointerup', end);
  target.addEventListener('pointercancel', end);
  target.addEventListener('pointerleave', (e) => {
    end();
    if (e.pointerType === 'mouse') { if (reduced) set(rest); else glide(current(), rest, 600); }
  });
  /* A touch drag compares; only a clean tap opens the lightbox. */
  target.addEventListener('click', (e) => {
    if (!dragged) return;
    dragged = false;
    e.preventDefault();
    e.stopImmediatePropagation();
  }, true);
};
