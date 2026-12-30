/* Sitewide behaviour. Small, dependency-free, progressive enhancement only. */
type DL = Record<string, unknown>;
const w = window as unknown as { dataLayer: DL[] };
w.dataLayer = w.dataLayer || [];
const track = (event: string, data: DL = {}) =>
  w.dataLayer.push({
    event,
    page_path: location.pathname,
    page_location: location.href,
    page_title: document.title,
    ...data,
  });

const $ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => root.querySelector<T>(sel);
const $$ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => Array.from(root.querySelectorAll<T>(sel));

const isQuoteCta = (el: Element | null) => {
  if (!el || !(el instanceof HTMLAnchorElement)) return false;
  if (el.matches('[data-quote-link], [data-track="quote_click"]')) return true;
  const href = el.getAttribute('href') || '';
  if (/#quote\b/i.test(href) || /\/contact\/?#?$/i.test(href) || /\/pricing\/?#?$/i.test(href)) {
    const label = `${el.getAttribute('aria-label') || ''} ${el.textContent || ''}`.toLowerCase();
    if (/quote|book your bond|get quote|free quote/.test(label)) return true;
  }
  return /#quote\b/i.test(href);
};

/* ---------- GA4 events via dataLayer (GTM Custom Event → GA4): phone_click, whatsapp_click, quote_click ---------- */
/** Prevent double-fires from nested handlers / rapid repeat clicks on the same link. */
const clickOnce = new WeakMap<HTMLAnchorElement, number>();
const trackClickOnce = (link: HTMLAnchorElement, event: string, data: DL) => {
  const now = Date.now();
  const last = clickOnce.get(link) || 0;
  if (now - last < 600) return;
  clickOnce.set(link, now);
  track(event, data);
};

document.addEventListener('click', (e) => {
  const link = (e.target as Element).closest<HTMLAnchorElement>('a');
  if (!link) return;
  const href = link.getAttribute('href') || '';
  const locationName = link.dataset.trackLocation || link.dataset.quoteLink || '';
  if (href.startsWith('tel:') || link.dataset.track === 'phone_click') {
    trackClickOnce(link, 'phone_click', { link_url: href, location: locationName || 'tel_link' });
    return;
  }
  if (
    link.dataset.track === 'whatsapp_click' ||
    /wa\.me\/61485904699|wa\.me\/\+?61485904699|api\.whatsapp\.com|whatsapp\.com/i.test(href)
  ) {
    trackClickOnce(link, 'whatsapp_click', { link_url: href, location: locationName || 'whatsapp_link' });
    return;
  }
  if (isQuoteCta(link) || link.dataset.track === 'quote_click') {
    trackClickOnce(link, 'quote_click', { link_url: href, location: locationName || 'quote_cta' });
  }
});

/* ---------- Quote links: jump to the on-page form when there is one ---------- */
const pageQuote = document.getElementById('quote');
if (pageQuote) $$<HTMLAnchorElement>('[data-quote-link]').forEach((a) => (a.href = '#quote'));

/* ---------- Header shrink ---------- */
const header = $('[data-header]');
const onScroll = () => header?.classList.toggle('is-scrolled', scrollY > 8);
addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* ---------- Mega menus ---------- */
const toggles = $$<HTMLButtonElement>('[data-mega-toggle]');
const closeMegas = (except?: HTMLButtonElement) =>
  toggles.forEach((b) => {
    if (b === except) return;
    b.setAttribute('aria-expanded', 'false');
    document.getElementById(b.getAttribute('aria-controls')!)?.classList.remove('is-open');
  });
toggles.forEach((btn) => {
  const panel = document.getElementById(btn.getAttribute('aria-controls')!);
  btn.addEventListener('click', () => {
    const open = btn.getAttribute('aria-expanded') !== 'true';
    closeMegas(btn);
    btn.setAttribute('aria-expanded', String(open));
    panel?.classList.toggle('is-open', open);
  });
});
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  const openBtn = toggles.find((b) => b.getAttribute('aria-expanded') === 'true');
  closeMegas();
  openBtn?.focus();
  closeMenu();
});
document.addEventListener('click', (e) => {
  if (!(e.target as Element).closest('[data-mega], [data-mega-toggle]')) closeMegas();
});

/* ---------- Mobile menu ---------- */
const menu = $('[data-menu]');
const openBtn = $<HTMLButtonElement>('[data-menu-open]');
function closeMenu() {
  if (!menu?.classList.contains('is-open')) return;
  menu.classList.remove('is-open');
  document.body.style.overflow = '';
  openBtn?.setAttribute('aria-expanded', 'false');
  openBtn?.focus();
}
openBtn?.addEventListener('click', () => {
  menu?.classList.add('is-open');
  document.body.style.overflow = 'hidden';
  openBtn.setAttribute('aria-expanded', 'true');
  $<HTMLButtonElement>('[data-menu-close]', menu!)?.focus();
});
$('[data-menu-close]')?.addEventListener('click', closeMenu);
menu?.addEventListener('click', (e) => {
  if ((e.target as Element).closest('a')) closeMenu();
});
menu?.addEventListener('keydown', (e) => {
  if (e.key !== 'Tab') return;
  const f = $$<HTMLElement>('a, button, summary', menu).filter((x) => x.offsetParent !== null);
  const first = f[0], last = f[f.length - 1];
  if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
});

/* ---------- Reveal on scroll ---------- */
const reveals = $$('.reveal');
if ('IntersectionObserver' in window && reveals.length) {
  const io = new IntersectionObserver(
    (entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-visible'); io.unobserve(en.target); } }),
    { rootMargin: '0px 0px -8% 0px' }
  );
  reveals.forEach((el) => io.observe(el));
} else reveals.forEach((el) => el.classList.add('is-visible'));

/* ---------- Mobile bar hides while a quote form is on screen ---------- */
const bar = $('[data-mobile-bar]');
const cards = $$('[data-quote-card]');
if (bar && cards.length && 'IntersectionObserver' in window) {
  const visible = new Set<Element>();
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => (en.isIntersecting ? visible.add(en.target) : visible.delete(en.target)));
    bar.classList.toggle('is-hidden', visible.size > 0);
  }, { threshold: 0.25 });
  cards.forEach((c) => io.observe(c));
}

/* ---------- UTM + landing capture (first touch in this session) ---------- */
const params = new URLSearchParams(location.search);
const utmKeys = ['utm_source', 'utm_medium', 'utm_campaign'];
let utm: Record<string, string> = {};
let landingPage = location.href;
let trafficSource = 'direct';
try {
  utm = JSON.parse(sessionStorage.getItem('bcbc_utm') || '{}');
  if (utmKeys.some((k) => params.get(k))) {
    utm = Object.fromEntries(utmKeys.map((k) => [k, params.get(k) || '']));
    sessionStorage.setItem('bcbc_utm', JSON.stringify(utm));
  }
  landingPage = sessionStorage.getItem('bcbc_landing') || location.href;
  if (!sessionStorage.getItem('bcbc_landing')) {
    sessionStorage.setItem('bcbc_landing', location.href);
    landingPage = location.href;
  }
  const ref = document.referrer || '';
  if (utm.utm_source) trafficSource = utm.utm_source;
  else if (ref && !ref.includes(location.host)) {
    try {
      trafficSource = new URL(ref).hostname.replace(/^www\./, '');
    } catch {
      trafficSource = 'referral';
    }
  }
  if (!sessionStorage.getItem('bcbc_traffic_source')) {
    sessionStorage.setItem('bcbc_traffic_source', trafficSource);
  } else {
    trafficSource = sessionStorage.getItem('bcbc_traffic_source') || trafficSource;
  }
} catch {
  utmKeys.forEach((k) => (utm[k] = params.get(k) || ''));
}

const fillAttribution = (form: HTMLFormElement) => {
  const pageUrl = $<HTMLInputElement>('[data-page-url]', form);
  if (pageUrl) pageUrl.value = location.href;
  const landing = $<HTMLInputElement>('[data-landing-page]', form);
  if (landing) landing.value = landingPage;
  const referrer = $<HTMLInputElement>('[data-referrer]', form);
  if (referrer) referrer.value = document.referrer || '';
  const source = $<HTMLInputElement>('[data-traffic-source]', form);
  if (source) source.value = trafficSource;
  $$<HTMLInputElement>('[data-utm]', form).forEach((i) => (i.value = utm[i.dataset.utm!] || ''));
};

/* ---------- Quote photo helpers (preview + compress under Vercel 4.5 MB limit) ---------- */
const PHOTO_MAX_EDGE = 1600;
const PHOTO_JPEG_QUALITY = 0.72;
const PHOTO_MAX_TOTAL = 3.2 * 1024 * 1024;

const loadImage = (file: Blob) =>
  new Promise<HTMLImageElement>((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('image_load_failed'));
    };
    img.src = url;
  });

async function compressPhoto(file: File): Promise<File> {
  if (!file.type.startsWith('image/') || file.type === 'image/svg+xml') return file;
  try {
    const img = await loadImage(file);
    const scale = Math.min(1, PHOTO_MAX_EDGE / Math.max(img.naturalWidth || img.width, img.naturalHeight || img.height));
    const w = Math.max(1, Math.round((img.naturalWidth || img.width) * scale));
    const h = Math.max(1, Math.round((img.naturalHeight || img.height) * scale));
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    if (!ctx) return file;
    ctx.drawImage(img, 0, 0, w, h);
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/jpeg', PHOTO_JPEG_QUALITY));
    if (!blob || blob.size >= file.size) return file;
    const base = file.name.replace(/\.[^.]+$/, '') || 'photo';
    return new File([blob], `${base}.jpg`, { type: 'image/jpeg', lastModified: Date.now() });
  } catch {
    return file;
  }
}

function bindPhotoTiles(form: HTMLFormElement) {
  $$<HTMLInputElement>('input[type="file"][name^="photo_"]', form).forEach((input) => {
    const tile = input.closest('.photo-tile');
    const ui = tile?.querySelector('.photo-tile__ui');
    if (!tile || !ui) return;

    const paint = () => {
      const file = input.files?.[0];
      tile.classList.toggle('has-file', !!file);
      const old = ui.querySelector('.photo-tile__preview');
      if (old) {
        const prev = (old as HTMLElement).dataset.url;
        if (prev) URL.revokeObjectURL(prev);
        old.remove();
      }
      const label = ui.querySelector('.photo-tile__label');
      if (!file) {
        if (label) label.textContent = input.getAttribute('aria-label') || 'Photo';
        return;
      }
      if (label) label.textContent = file.name.length > 18 ? `${file.name.slice(0, 15)}…` : file.name;
      if (!file.type.startsWith('image/')) return;
      const url = URL.createObjectURL(file);
      const preview = document.createElement('span');
      preview.className = 'photo-tile__preview';
      preview.dataset.url = url;
      preview.style.backgroundImage = `url("${url}")`;
      ui.prepend(preview);
    };

    input.addEventListener('change', paint);
    paint();
  });
}

async function buildQuotePayload(form: HTMLFormElement): Promise<FormData> {
  const fd = new FormData();
  const skipped = new Set(['photo_1', 'photo_2', 'photo_3']);

  for (const el of Array.from(form.elements)) {
    const field = el as HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;
    if (!field.name || field.disabled) continue;
    if (skipped.has(field.name)) continue;
    if (field instanceof HTMLInputElement && (field.type === 'checkbox' || field.type === 'radio')) {
      if (field.checked) fd.append(field.name, field.value);
      continue;
    }
    if (field instanceof HTMLInputElement && field.type === 'file') continue;
    fd.append(field.name, field.value);
  }

  for (const input of $$<HTMLInputElement>('input[type="file"][name^="photo_"]', form)) {
    const raw = input.files?.[0];
    if (!raw) continue;
    const compressed = await compressPhoto(raw);
    fd.append(input.name, compressed, compressed.name);
  }

  return fd;
}

/* ---------- Quote forms ---------- */
$$<HTMLFormElement>('[data-quote-form]').forEach((form) => {
  const card = form.closest('[data-quote-card]')!;
  const progress = $('[data-progress]', form)!;
  const bar = $('[data-progress-bar]', form)!;
  const guideText = $('[data-guide-text]', form)!;
  const guide = form.dataset.guide ? JSON.parse(form.dataset.guide) : null;

  fillAttribution(form);
  bindPhotoTiles(form);

  const val = (name: string) => (form.elements.namedItem(name) as RadioNodeList | HTMLInputElement | null)?.value || '';

  const setError = (field: HTMLInputElement | HTMLSelectElement, msg: string) => {
    const wrap = field.closest('.field');
    wrap?.classList.toggle('has-error', !!msg);
    const out = wrap?.querySelector('[data-error]');
    if (out) out.textContent = msg;
    field.setAttribute('aria-invalid', msg ? 'true' : 'false');
  };

  let step: 1 | 2 | 3 = 1;
  const scrollCard = () => card.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });

  const showStep = (n: 1 | 2 | 3, focus = true) => {
    step = n;
    form.classList.toggle('on-step-2', n === 2);
    form.classList.toggle('on-step-3', n === 3);
    card.classList.toggle('is-step-2', n === 2);
    card.classList.toggle('is-step-3', n === 3);
    card.classList.toggle('is-expanded', n > 1);
    progress.textContent = `Step ${n} of 3`;
    bar.style.width = n === 1 ? '33%' : n === 2 ? '66%' : '100%';
    if (focus) {
      const target =
        n === 1 ? $<HTMLSelectElement>('select[name="suburb"]', form)
        : n === 2 ? $<HTMLInputElement>('input[name="name"]', form)
        : $<HTMLInputElement>('input[name="addons"]', form);
      target?.focus();
    }
  };

  const priceGuide = () => {
    if (!guide) return;
    const bed = val('bedrooms'), bath = val('bathrooms');
    const key = bed === '1' ? 'b1' : bed === '2' ? (bath === '1' ? 'b2' : 'b2b2') : bed === '3' ? 'b3' : bed === '4' ? 'b4' : '';
    const base = key ? guide.prices[key] : null;
    if (typeof base !== 'number') return;
    const hi = Math.round((base * (1 + guide.spread)) / 10) * 10;
    guideText.textContent = `Bond cleans like yours usually cost $${base}–$${hi}. We'll confirm your quote from the photos, and nothing is added without your OK.`;
  };

  const validateStep1 = () => {
    const suburb = $<HTMLSelectElement>('select[name="suburb"]', form)!;
    if (!suburb.value) { setError(suburb, 'Choose your suburb, or "Other".'); suburb.focus(); return false; }
    setError(suburb, '');
    return true;
  };

  const validateStep2 = () => {
    const name = $<HTMLInputElement>('input[name="name"]', form)!;
    const mobile = $<HTMLInputElement>('input[name="mobile"]', form)!;
    const email = $<HTMLInputElement>('input[name="email"]', form)!;
    const digits = mobile.value.replace(/\D/g, '');
    setError(name, name.value.trim() ? '' : 'Tell us your name.');
    setError(mobile, digits.length >= 8 ? '' : 'Enter a mobile number so we can text your price.');
    setError(email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value) ? '' : 'Enter an email address for your quote and photo report.');
    const ok = !!name.value.trim() && digits.length >= 8 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value);
    if (!ok) ($('[aria-invalid="true"]', form) as HTMLElement | null)?.focus();
    return ok;
  };

  $$('[data-next]', form).forEach((btn) => {
    btn.addEventListener('click', () => {
      if (step === 1) {
        if (!validateStep1()) return;
        priceGuide();
        track('quote_step1', { suburb: val('suburb'), bedrooms: val('bedrooms'), bathrooms: val('bathrooms'), carpets: val('carpets'), location: form.dataset.location });
        showStep(2);
        scrollCard();
        return;
      }
      if (step === 2) {
        if (!validateStep2()) return;
        track('quote_step2', { location: form.dataset.location });
        showStep(3);
        scrollCard();
      }
    });
  });

  $$('[data-back]', form).forEach((btn) => {
    btn.addEventListener('click', () => {
      showStep(step === 3 ? 2 : 1);
      scrollCard();
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    fillAttribution(form);
    if (!$<HTMLSelectElement>('select[name="suburb"]', form)!.value) {
      showStep(1);
      validateStep1();
      return;
    }
    if (!validateStep2()) {
      showStep(2);
      return;
    }
    const consent = $<HTMLInputElement>('input[name="consent"]', form)!;
    const cErr = $('[data-consent-error]', form)!;
    cErr.textContent = consent.checked ? '' : 'Tick the box so we can contact you about this quote.';
    const fErr = $('[data-file-error]', form)!;
    fErr.textContent = '';
    if (!consent.checked) {
      showStep(3);
      consent.focus();
      return;
    }
    const subject = $<HTMLInputElement>('input[name="subject"]', form);
    if (subject) {
      const parts = [
        val('name') || 'Lead',
        val('suburb') || '',
        val('bedrooms') ? `${val('bedrooms')} bed` : '',
        val('mobile') || '',
      ].filter(Boolean);
      subject.value = `New quote: ${parts.join(' · ')}`;
    }
    const btn = $<HTMLButtonElement>('button[type="submit"]', form);
    const status = $('[data-form-status]', form);
    const setBusy = (busy: boolean, label?: string) => {
      if (!btn) return;
      btn.disabled = busy;
      btn.textContent = busy
        ? (label || btn.dataset.submitLoading || 'Sending…')
        : (btn.dataset.submitLabel || 'Send for my free quote');
    };
    setBusy(true, 'Preparing photos…');
    if (status) {
      status.hidden = false;
      status.className = 'form-status form-status--pending';
      status.textContent = 'Preparing your quote request…';
    }
    buildQuotePayload(form)
      .then((body) => {
        let total = 0;
        body.forEach((v) => {
          if (v instanceof File) total += v.size;
        });
        if (total > PHOTO_MAX_TOTAL) {
          fErr.textContent = 'Photos are still too large after compression. Remove one, or send them on WhatsApp.';
          throw new Error('photos_too_large');
        }
        setBusy(true, 'Sending…');
        if (status) status.textContent = 'Sending your quote request…';
        return fetch('/api/lead', {
          method: 'POST',
          body,
          headers: { Accept: 'application/json', 'X-Requested-With': 'fetch' },
        });
      })
      .then(async (r) => {
        if (!r) return;
        let payload: { ok?: boolean; error?: string } = {};
        try {
          payload = await r.json();
        } catch { /* non-JSON */ }
        if (!r.ok) {
          const err = new Error(payload.error || 'submit_failed') as Error & { status?: number };
          err.status = r.status;
          throw err;
        }
        if (status) {
          status.className = 'form-status form-status--ok';
          status.textContent = 'Sent — taking you to the next step…';
        }
        try {
          sessionStorage.setItem(
            'bcbc_lead',
            JSON.stringify({
              form_name: 'quote',
              form_location: form.dataset.location || '',
              page_url: location.href,
              landing_page: landingPage,
              traffic_source: trafficSource,
            })
          );
        } catch { /* ignore */ }
        // generate_lead fires on /thank-you/?lead=1 after a successful API response only.
        location.href = '/thank-you/?lead=1';
      })
      .catch((err: Error & { status?: number }) => {
        setBusy(false);
        showStep(3);
        const wa = $<HTMLAnchorElement>('[data-track="whatsapp_click"]');
        const call = $<HTMLAnchorElement>('[data-track="phone_click"], a[href^="tel:"]');
        if (err?.message === 'photos_too_large') {
          if (status) status.hidden = true;
          return;
        }
        const oversized = err?.status === 413 || err?.message === 'payload_too_large';
        if (status) {
          status.hidden = false;
          status.className = 'form-status form-status--error';
          status.innerHTML = oversized
            ? `Photos were too large for the server. Remove one or <a href="${wa?.href || '/contact/'}">WhatsApp them</a>.`
            : `Couldn't send just now. <a href="${wa?.href || '/contact/'}">WhatsApp us</a> or <a href="${call?.href || '/contact/'}">call</a>, or try again.`;
        } else {
          fErr.textContent = 'Could not send just now. Please try again or WhatsApp us.';
        }
        track('form_error', { location: form.dataset.location });
      });
  });
});


/* ---------- Partner form → /api/lead ---------- */
$$<HTMLFormElement>('[data-partner-form]').forEach((form) => {
  fillAttribution(form);
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    fillAttribution(form);
    const subject = $<HTMLInputElement>('input[name="subject"]', form);
    if (subject) {
      const agency = ($<HTMLInputElement>('input[name="agency"]', form)?.value || '').trim();
      const name = ($<HTMLInputElement>('input[name="name"]', form)?.value || '').trim();
      subject.value = `Partner enquiry: ${agency || name || 'Agency'}`;
    }
    const btn = $<HTMLButtonElement>('button[type="submit"]', form);
    const status = $('[data-form-status]', form);
    const setBusy = (busy: boolean) => {
      if (!btn) return;
      btn.disabled = busy;
      btn.textContent = busy
        ? (btn.dataset.submitLoading || 'Sending…')
        : (btn.dataset.submitLabel || 'Send partner enquiry');
    };
    setBusy(true);
    if (status) {
      status.hidden = false;
      status.className = 'form-status form-status--pending';
      status.textContent = 'Sending your partner enquiry…';
    }
    fetch('/api/lead', {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json', 'X-Requested-With': 'fetch' },
    })
      .then((r) => {
        if (!r.ok) throw new Error('submit_failed');
        if (status) {
          status.className = 'form-status form-status--ok';
          status.textContent = 'Sent — taking you to the next step…';
        }
        try {
          sessionStorage.setItem(
            'bcbc_lead',
            JSON.stringify({
              form_name: 'partner',
              form_location: 'partner',
              page_url: location.href,
              landing_page: landingPage,
              traffic_source: trafficSource,
            })
          );
        } catch { /* ignore */ }
        location.href = '/thank-you/?lead=1';
      })
      .catch(() => {
        setBusy(false);
        const wa = $<HTMLAnchorElement>('[data-track="whatsapp_click"]');
        const call = $<HTMLAnchorElement>('[data-track="phone_click"], a[href^="tel:"]');
        if (status) {
          status.hidden = false;
          status.className = 'form-status form-status--error';
          status.innerHTML = `Couldn't send just now. <a href="${wa?.href || '/contact/'}">WhatsApp us</a> or <a href="${call?.href || '/contact/'}">call</a>, or try again.`;
        }
        track('form_error', { location: 'partner' });
      });
  });
});

/* ---------- Review marquee: clone after load so crawlers see each review once ---------- */
$$('[data-reviews-marquee] .reviews-marquee__track').forEach((track) => {
  const set = $<HTMLElement>('.reviews-marquee__set', track);
  if (!set || track.querySelector('.reviews-marquee__set[aria-hidden="true"]')) return;
  const clone = set.cloneNode(true) as HTMLElement;
  clone.setAttribute('aria-hidden', 'true');
  clone.querySelectorAll('[id]').forEach((el) => el.removeAttribute('id'));
  clone.querySelectorAll('a').forEach((a) => a.setAttribute('tabindex', '-1'));
  track.appendChild(clone);
});

/* ---------- Before/after slider ---------- */
$$('[data-ba]').forEach((el) => {
  const range = $<HTMLInputElement>('input[type="range"]', el)!;
  const hint = $('[data-ba-hint]', el);
  const set = () => { el.style.setProperty('--pos', `${range.value}%`); range.setAttribute('aria-valuetext', `${range.value}% after`); };
  range.addEventListener('input', () => { set(); hint?.remove(); });
  set();
});

/* ---------- Lightbox ---------- */
const lb = $<HTMLDialogElement>('[data-lightbox]');
if (lb) {
  const img = $<HTMLImageElement>('img', lb)!;
  const cap = $('p', lb)!;
  $$<HTMLButtonElement>('[data-lightbox-src]').forEach((btn) =>
    btn.addEventListener('click', () => {
      img.src = btn.dataset.lightboxSrc!;
      img.alt = btn.dataset.lightboxAlt || '';
      cap.textContent = btn.dataset.lightboxCaption || '';
      lb.showModal();
    })
  );
  $('[data-lightbox-close]', lb)?.addEventListener('click', () => lb.close());
  lb.addEventListener('click', (e) => { if (e.target === lb) lb.close(); });
}
