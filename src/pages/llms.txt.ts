import type { APIRoute } from 'astro';
import { business, areaGroups, serviceGroups } from '../config/site';
import { services, areas, areaUrl } from '../lib/data';

/** Plain-text map of main pages for AI crawlers (llms.txt convention). */
export const GET: APIRoute = ({ site }) => {
  const origin = (site?.origin ?? 'https://www.bondcleaningbrisbaneco.com.au').replace(/\/$/, '');
  const link = (path: string, label: string, note?: string) =>
    note ? `- [${label}](${origin}${path}): ${note}` : `- [${label}](${origin}${path})`;

  const lines = [
    `# ${business.name}`,
    '',
    `> ${business.identity} ${business.pricingPromise} Every bond clean includes a room-by-room photo report for the property manager and a free carpet steam clean.`,
    '',
    `- Website: ${origin}`,
    `- Phone: ${business.phone}`,
    `- Email: ${business.email}`,
    `- Hours: ${business.hours}`,
    `- Service area: Brisbane's Southside and Greater Brisbane, including Calamvale, Parkinson, Algester, Drewvale, Sunnybank Hills, Pallara, Browns Plains, Regents Park, Park Ridge, Acacia Ridge, Durack and Forest Lake (Queensland, Australia)`,
    `- Pricing: ${business.pricingPromise}`,
    '',
    '## Main pages',
    link('/', 'Bond cleaning Brisbane', "what's included, how pricing works, booking"),
    link('/pricing/', 'Pricing', 'how a quote from photos is worked out'),
    link('/blog/bond-cleaning-checklist-brisbane/', 'Bond cleaning checklist Brisbane', 'room-by-room checklist for Brisbane rentals'),
    link('/blog/bond-cleaning-checklist-qld/', 'Bond cleaning checklist QLD', 'room-by-room checklist and QLD rules'),
    link('/faq/', 'FAQ', 'common questions about bond cleans in Queensland'),
    link('/reviews/', 'Reviews', 'what customers say'),
    link('/our-work/', 'Our work', 'real before and after photos'),
    link('/contact/', 'Contact and quotes'),
    '',
    '## Services',
  ];

  for (const g of serviceGroups) {
    for (const s of services.filter((x) => x.group === g.key)) {
      lines.push(link(s.url, s.name));
    }
  }

  lines.push('', '## Optional');
  lines.push(link('/areas/', 'Service areas', 'one page per suburb we clean'));
  lines.push(link('/blog/', 'Tips and guides'));
  lines.push('');

  lines.push('## Suburb pages');
  for (const g of areaGroups) {
    lines.push(`### ${g.name}`);
    for (const slug of g.slugs) {
      const a = areas.find((x) => x.slug === slug);
      if (a) lines.push(link(areaUrl(slug), `Bond cleaning ${a.name}`));
    }
    lines.push('');
  }

  lines.push('## Notes');
  lines.push(`- ${business.carpetPromise}`);
  lines.push(`- ${business.bondBackGuarantee}`);
  lines.push(`- ${business.pricingPromise}`);
  lines.push(link('/our-work/', 'Our work', 'before/after photos and recent job logs'));
  lines.push(link('/blog/how-much-does-a-bond-clean-cost-in-brisbane/', 'Bond cleaning cost Brisbane guide'));
  lines.push(link('/blog/how-long-does-it-take-to-get-your-bond-back-in-queensland/', 'How long to get bond back in QLD'));
  lines.push(link('/blog/moving-out-christmas-brisbane/', 'Moving out before Christmas in Brisbane'));
  lines.push(link('/blog/exit-inspection-checklist-queensland/', 'Exit inspection checklist QLD'));
  lines.push(link('/blog/calamvale-parkinson-exit-report-items/', 'Common exit report items in Calamvale and Parkinson'));
  lines.push(`- Sitemap: ${origin}/sitemap-index.xml`);
  lines.push('');

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
