/** JSON-LD builders. No AggregateRating or self-serving review markup, ever. */
import { business, flags, schemaAreaServed } from '../config/site';
import { allServices, areas, areaBySlug } from './data';
import { plain, flagOn } from './tpl';
import type { Faq } from '../data/faqs';

export const siteUrl = (path = '/') => new URL(path, import.meta.env.SITE).href;
export const businessId = () => siteUrl('/#business');
export const websiteId = () => siteUrl('/#website');

const isPlaceholder = (v: string) => !v || v.includes('[');

/** Schema description from the Website Takeover Brief (section 08). */
export const schemaDescription =
  "Bond and end of lease cleaning across Brisbane's Southside and Greater Brisbane, done to the agent's checklist, with a free carpet steam clean, same-day photo report and a free re-clean if the agent flags anything.";

export const placeOf = (slug: string, withPc = true) => {
  const a = areaBySlug(slug);
  return { '@type': 'Place', name: withPc ? `${a.name}, QLD ${a.pc}` : `${a.name}, QLD` };
};
const cityNames = new Set(['Brisbane', 'Logan']);
export const allPlaces = () =>
  schemaAreaServed.map((name) => ({
    '@type': cityNames.has(name) ? 'City' : 'Place',
    name: cityNames.has(name) ? name : `${name}, QLD`,
  }));

const primaryOffers = [
  { name: 'Bond Cleaning Brisbane' },
  { name: 'End of Lease Cleaning Brisbane' },
  { name: 'Vacate Cleaning' },
  { name: 'Carpet Steam Cleaning' },
  { name: 'Oven & Rangehood Cleaning' },
];

export function localBusiness() {
  const out: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': ['CleaningService', 'LocalBusiness'],
    '@id': businessId(),
    name: business.name.replace(/\.$/, ''),
    url: siteUrl('/'),
    telephone: business.phoneE164,
    email: business.email,
    image: siteUrl('/images/before-after/bond-cleaning-brisbane-oven-door-before-after.jpg'),
    logo: siteUrl('/logo.png'),
    description: schemaDescription,
    priceRange: 'From $299',
    hasMap: business.gbpReviewLink,
    address: {
      '@type': 'PostalAddress',
      addressLocality: "Brisbane's Southside",
      addressRegion: 'QLD',
      addressCountry: 'AU',
    },
    areaServed: allPlaces(),
    knowsAbout: [
      'Bond cleaning',
      'End of lease cleaning',
      'Vacate cleaning',
      'Carpet steam cleaning',
      'Exit condition report (Form 14a)',
    ],
    makesOffer: [
      ...primaryOffers.map((o) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: o.name },
      })),
      { '@type': 'Offer', name: '1 Bedroom Unit Bond Cleaning', priceSpecification: { '@type': 'PriceSpecification', price: 299, minPrice: 299, priceCurrency: 'AUD' } },
      { '@type': 'Offer', name: '2 Bedroom Unit Bond Cleaning', priceSpecification: { '@type': 'PriceSpecification', price: 369, minPrice: 369, priceCurrency: 'AUD' } },
      { '@type': 'Offer', name: '3 Bedroom House Bond Cleaning', priceSpecification: { '@type': 'PriceSpecification', price: 469, minPrice: 469, priceCurrency: 'AUD' } },
      { '@type': 'Offer', name: '4 Bedroom House Bond Cleaning', priceSpecification: { '@type': 'PriceSpecification', price: 569, minPrice: 569, priceCurrency: 'AUD' } },
    ],
  };

  if (isPlaceholder(business.phoneE164)) delete out.telephone;
  if (isPlaceholder(business.email)) delete out.email;

  if (business.hours && !isPlaceholder(business.hours)) {
    out.openingHoursSpecification = [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: business.hoursSchema.opens,
        closes: business.hoursSchema.closes,
      },
    ];
  }

  const sameAs = business.sameAs.filter((u) => !isPlaceholder(u));
  if (sameAs.length) out.sameAs = sameAs;

  // Keep the full service catalogue for internal discovery without conflicting with makesOffer.
  out.hasOfferCatalog = {
    '@type': 'OfferCatalog',
    name: 'Bond and end of lease cleaning services',
    itemListElement: allServices
      .filter((s) => !s.flag || flagOn(s.flag))
      .map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.gbp, url: siteUrl(s.url) } })),
  };

  return out;
}

export const website = () => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': websiteId(),
  url: siteUrl('/'),
  name: business.name.replace(/\.$/, ''),
  inLanguage: 'en-AU',
  publisher: { '@id': businessId() },
});

export const serviceSchema = (o: {
  name: string;
  serviceType: string;
  url: string;
  description?: string;
  area?: string;
}) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: o.name,
  serviceType: o.serviceType,
  url: siteUrl(o.url),
  ...(o.description ? { description: plain(o.description) } : {}),
  provider: { '@id': businessId() },
  areaServed: o.area ? placeOf(o.area, true) : allPlaces(),
});

export const faqPage = (items: Faq[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map((f) => ({
    '@type': 'Question',
    name: plain(f.q),
    acceptedAnswer: { '@type': 'Answer', text: plain(f.a) },
  })),
});

export const breadcrumb = (items: { name: string; href: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: it.name,
    item: siteUrl(it.href),
  })),
});

export const article = (o: {
  title: string;
  description: string;
  url: string;
  published: string;
  modified?: string;
  image?: string;
  type?: 'Article' | 'BlogPosting';
  author?: string;
}) => ({
  '@context': 'https://schema.org',
  '@type': o.type || 'Article',
  headline: o.title,
  description: o.description,
  mainEntityOfPage: siteUrl(o.url),
  url: siteUrl(o.url),
  datePublished: o.published,
  dateModified: o.modified ?? o.published,
  inLanguage: 'en-AU',
  image: o.image || siteUrl('/images/og-bond-cleaning-brisbane-co.jpg'),
  author: {
    '@type': o.author && o.author !== 'Abdul Basit' ? 'Organization' : 'Person',
    name: o.author || 'Abdul Basit',
  },
  publisher: { '@id': businessId() },
});

export const aboutPage = () => ({
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  url: siteUrl('/about/'),
  name: `About ${business.name}`,
  mainEntity: { '@id': businessId() },
});

export const contactPage = () => ({
  '@context': 'https://schema.org',
  '@type': 'ContactPage',
  url: siteUrl('/contact/'),
  name: 'Contact & Free Quote',
  mainEntity: { '@id': businessId() },
});

export { areas };
