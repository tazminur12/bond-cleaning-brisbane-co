/**
 * ONE FILE FOR EVERY FACT ON THE SITE.
 * Name, phone, email, hours, promises, prices and flags live here and nowhere else.
 * Anything in [BRACKETS] is a placeholder still to confirm. Search this file for "[".
 *
 * Promise flags: switching a flag to false removes that promise everywhere
 * (chips, copy, FAQs, schema). Setting `confirmed.x = true` removes the [brackets]
 * from that promise's wording once the owner has signed it off.
 */

/** Platform profiles for footer icons, Find us online, and LocalBusiness sameAs. */
export const platforms = [
  { label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61596610421039', icon: 'facebook' },
  { label: 'Instagram', href: 'https://www.instagram.com/bondcleanbrisbaneco', icon: 'instagram' },
  { label: 'YouTube', href: 'https://www.youtube.com/@BondCleaningBrisbaneCo', icon: 'youtube' },
  { label: 'Google Maps', href: 'https://share.google/xAqrQzKz8pqCT05ZO', icon: 'maps' },
  { label: 'X', href: 'https://x.com/BondCleaningco', icon: 'twitter' },
  { label: 'Pinterest', href: 'https://au.pinterest.com/brisbanebcc', icon: 'pinterest' },
  { label: 'Reddit', href: 'https://www.reddit.com/user/Bondcleanbrisbaneco/', icon: 'reddit' },
  { label: 'Quora', href: 'https://www.quora.com/profile/Bond-Cleaning-Brisbane-Co', icon: 'quora' },
  { label: 'Medium', href: 'https://medium.com/@brisbanebcc', icon: 'medium' },
  { label: 'Substack', href: 'https://substack.com/@bondcleaningbrisbaneco', icon: 'substack' },
  { label: 'Houzz', href: 'https://www.houzz.com.au/user/bondcleaning-brisbaneco', icon: 'houzz' },
] as const;

/** Free guides. `page` is our own page, used for every visible link; `href` is the external copy, used only in sameAs. */
export const freeGuides = [
  {
    label: 'Northside Bond Cleaning Guide',
    href: 'https://pushy-van-a7c.notion.site/42d2cae14edc80f2b5eadbdf12cd5897',
    page: '/areas/',
  },
  {
    label: 'Bond Back Guarantee Brisbane | Free Re-Clean If Flagged',
    href: 'https://pushy-van-a7c.notion.site/42e2cae14edc80f9b79cc74b370cec16',
    page: '/bond-back-guarantee/',
  },
  {
    label: 'QLD Bond Cleaning Checklist',
    href: 'https://sites.google.com/view/bondcleaningbrisbane-co/home',
    page: '/bond-cleaning-checklist/',
  },
] as const;

export const business = {
  name: 'Bond Cleaning Brisbane Co.',
  identity:
    "Bond Cleaning Brisbane Co. is a bond cleaning company in Brisbane that cleans rentals for tenants moving out across Brisbane's Southside and Greater Brisbane.",
  positioning: "Bond cleaning across Brisbane's Southside and Greater Brisbane. Free quote, photo-proof, inspection ready.",
  /**
   * Bond Back Guarantee — Cleaner On The Go terms (word for word).
   * Use everywhere the guarantee or re-clean period is mentioned.
   */
  bondBackGuarantee:
    "Free re-clean if your agent flags anything. Send us your exit report within 5 days of the clean and we'll come back and fix anything on the agent's list at no cost. Re-cleans are booked around crew availability.",
  carpetPromise:
    'Free carpet steam clean with every full bond clean. Carpets are hot-water extraction cleaned and returned to the standard they were at when your lease started.',
  pricingPromise:
    "A clear quote from your photos, and nothing added without your OK. If we find something on the day that wasn't in your photos, we ask before we do it.",
  /** Display format — must match Google Business Profile and other listings */
  phone: '0485 904 699',
  /** International format for tel: links (no spaces), e.g. "+61485904699" */
  phoneE164: '+61485904699',
  /** Schema.org telephone display, e.g. "+61 485 904 699" */
  phoneSchema: '+61 485 904 699',
  /**
   * Digits only for wa.me links (country code, no + or spaces).
   * Same as phone by default. If WhatsApp is a different number, set only this field —
   * call buttons stay on `phone` / `phoneE164`; WhatsApp buttons use this.
   */
  whatsapp: '61485904699',
  /** Public contact email — sales@ until info@ mailbox is active */
  email: 'sales@bondcleaningbrisbaneco.com.au',
  /** Quotes and sales enquiries (SMTP mailbox) */
  emailSales: 'sales@bondcleaningbrisbaneco.com.au',
  hours: 'Monday to Sunday, 5:00 AM – 10:00 PM (Brisbane time)',
  hoursSchema: { opens: '05:00', closes: '22:00' },
  serviceArea: "Servicing Brisbane's Southside: Calamvale · Parkinson · Algester · Drewvale · Sunnybank Hills · Pallara + more",
  /** How fast we reply with a quote during opening hours */
  replyTime: 'business hours',
  /** Same/next-day call cut-off. Empty until confirmed. */
  cutOff: '',
  pestPartner: 'a licensed pest partner',
  gbpReviewLink: 'https://share.google/xAqrQzKz8pqCT05ZO',
  /** Google Maps embed for the same profile. Used on the homepage and Southside suburb pages. */
  mapsEmbedSrc: 'https://www.google.com/maps/embed?origin=mfe&pb=!1m3!3m2!1m1!4s18155686085593480448',
  platforms,
  freeGuides,
  /** LocalBusiness sameAs: every public platform + free-guide URL. */
  sameAs: [...platforms.map((p) => p.href), ...freeGuides.map((g) => g.href)] as string[],
  /** Analytics: GA4 measurement ID (G-XXXXXXXX). Leave empty when GTM loads GA4. */
  ga4Id: '',
  /** Google Tag Manager container — loaded on every page via BaseLayout. */
  gtmId: 'GTM-KMJQNCV9',
  /** Bing IndexNow key (file hosted at /{key}.txt). */
  indexNowKey: 'bcbc-indexnow-7f3a9c2e',
  foundingYear: 2026,
};

/** Unconfirmed promises. On by default with bracketed wording. */
export const flags = {
  payAfter: false,
  /** Hours we have to come back after the agent's list arrives. null = subject to team availability (COTG). */
  reCleanWindowHours: null as number | null,
  /** Request window after the clean (COTG Bond Back Guarantee: 5 days). */
  guaranteeDays: 5 as number | null,
  /** true = complimentary carpet steam clean with every full bond clean */
  freeCarpet: true,
  sameDay: false,
  noWeekendSurcharge: false,
  /** null = don't mention insurance until the amount is confirmed */
  insuranceAmount: null as string | null,
  policeChecked: false,
  ownCrews: false,
  splitPayment: false,
  freeCancellationHours: null as number | null,
  monthlyInvoicing: false,
  noUrgentSurcharge: false,
  /**
   * When false, /bond-back-guarantee/ keeps the current live ServicePage.
   * Flip to true after Sid’s figures fill the placeholders — then Rich Results + publish.
   */
  publishBondBackGuaranteeRebuild: false,
};

/** Set an entry to true once the owner confirms it; the [brackets] disappear from that wording. */
export const confirmed: Record<string, boolean> = {
  payAfter: false,
  reCleanWindow: true,
  guaranteeDays: true,
  freeCarpet: true,
  sameDay: false,
  noWeekendSurcharge: false,
  insurance: false,
  policeChecked: false,
  ownCrews: false,
  splitPayment: false,
  cancellation: false,
  monthlyInvoicing: false,
  noUrgentSurcharge: false,
  hours: true,
  turnaround: false,
  dryTimes: false,
};

/**
 * Guide prices in AUD (“from” figures for suburb pages + pricing cards).
 * Exact jobs are still quoted from photos; null = hide that row’s dollar amount.
 * Batch 1 brief (Dec 2026): Studio/1-bed $299 · 2-bed $369 · 3-bed $469 · 4-bed $569.
 */
export const prices: Record<string, number | null> = {
  b1: 299, // Studio / 1 bed
  b2: 369, // 2 bed unit or townhouse
  b2b2: null, // 2 bed, 2 bath (quote from photos)
  b3: 469, // 3 bed house
  b4: 569, // 4 bed house
  // 5 bed+ is always "Quote"
  carpetRoom: null,
  balcony: null,
  garage: null,
  wallRoom: null,
  mattress: null,
  sofaSeat: null,
  pressure: null,
  flea: null,
  ovenDeep: null,
  blindsDetail: null,
  extraBathroom: null,
  furnished: null,
  packageCarpet: null, // bond + carpet (2 bed reference)
  packagePet: null, // bond + carpet + flea (2 bed reference)
  urgent: null, // only used if noUrgentSurcharge is switched off
};

export const priceRows = [
  { key: 'b1', label: 'Studio or 1 bed', detail: '1 bathroom', time: '3–4 hours', crew: 'Team of 2' },
  { key: 'b2', label: '2 bed', detail: '1 bathroom', time: '4–5 hours', crew: 'Team of 2', popular: true },
  { key: 'b2b2', label: '2 bed', detail: '2 bathrooms', time: '5–6 hours', crew: 'Team of 2' },
  { key: 'b3', label: '3 bed', detail: '2 bathrooms', time: '6–7 hours', crew: 'Team of 2' },
  { key: 'b4', label: '4 bed', detail: '2 bathrooms', time: 'Most of a day', crew: 'Team of 2–3' },
  { key: 'b5', label: '5 bed or more', detail: 'Any bathrooms', time: 'A full day', crew: 'Team of 3', quoteOnly: true },
];

export const addons = [
  { key: 'carpetRoom', name: 'Carpet steam clean', unit: 'per room', freeWhen: 'freeCarpet' },
  { key: 'balcony', name: 'Balcony or patio wash', unit: 'each' },
  { key: 'garage', name: 'Garage sweep and wash', unit: 'each' },
  { key: 'wallRoom', name: 'Full wall washing', unit: 'per room' },
  { key: 'blindsDetail', name: 'Blinds washed slat by slat', unit: 'per room' },
  { key: 'ovenDeep', name: 'Heavy build-up oven deep clean', unit: 'each' },
  { key: 'mattress', name: 'Mattress steam clean', unit: 'each' },
  { key: 'sofaSeat', name: 'Sofa and upholstery', unit: 'per seat' },
  { key: 'pressure', name: 'Pressure washing (driveway, patio)', unit: 'from' },
  { key: 'flea', name: 'Flea treatment by a licensed partner', unit: 'per property' },
];

/** Used by the quote form price guide (only when prices above are set). */
export const priceGuideSpread = 0.2; // shows base price to base + 20%

export const areaGroups = [
  { key: 'southside', name: 'Southside', slugs: ['parkinson', 'calamvale', 'algester', 'drewvale', 'sunnybank-hills', 'pallara', 'browns-plains', 'regents-park', 'park-ridge', 'acacia-ridge', 'durack', 'forest-lake'] },
  { key: 'inner', name: 'Inner north', slugs: ['brisbane-city', 'fortitude-valley', 'new-farm', 'newstead', 'bowen-hills', 'windsor', 'albion'] },
  { key: 'northeast', name: 'North-east', slugs: ['ascot', 'hamilton', 'nundah', 'wavell-heights'] },
  { key: 'north', name: 'North', slugs: ['kedron', 'chermside', 'aspley', 'carseldine', 'bracken-ridge', 'north-lakes'] },
  { key: 'northwest', name: 'North-west', slugs: ['stafford', 'everton-park', 'mitchelton', 'arana-hills'] },
  { key: 'moreton-bay', name: 'Moreton Bay', slugs: ['kallangur', 'petrie', 'strathpine', 'murrumba-downs', 'albany-creek'] },
  { key: 'ipswich', name: 'Ipswich & Springfield', slugs: ['redbank-plains', 'goodna', 'springfield-lakes', 'ripley'] },
];

/** Wave 1 Southside suburbs for the Areas menu. Unbuilt pages are skipped until they exist. */
export const wave1NavSlugs = ['parkinson', 'calamvale', 'algester', 'drewvale', 'sunnybank-hills', 'pallara'];

/** LocalBusiness areaServed from the Southside Master Brief. */
export const schemaAreaServed = [
  'Brisbane',
  'Calamvale',
  'Parkinson',
  'Algester',
  'Drewvale',
  'Pallara',
  'Sunnybank Hills',
  'Browns Plains',
  'Regents Park',
  'Park Ridge',
  'Acacia Ridge',
  'Durack',
  'Forest Lake',
  'Logan',
];

export const serviceGroups = [
  { key: 'core', name: 'Bond & end of lease', blurb: 'The full clean before you hand back the keys.' },
  { key: 'carpet', name: 'Carpet & upholstery', blurb: 'Steam cleaning with the receipt your agent wants.' },
  { key: 'addon', name: 'Add-ons', blurb: 'The extras that turn up on exit reports.' },
];

export const mainNav = [
  { label: 'Services', href: '/services/', mega: 'services' },
  { label: 'Areas', href: '/areas/', mega: 'areas' },
  { label: 'Get a Quote', href: '/pricing/' },
  { label: 'Our Work', href: '/our-work/' },
  { label: 'Reviews', href: '/reviews/' },
  { label: 'FAQ', href: '/faq/' },
  { label: 'About', href: '/about/' },
];
