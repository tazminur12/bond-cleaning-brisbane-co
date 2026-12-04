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
    `> ${business.identity} Every bond clean has a fixed price quoted from photos, a room-by-room photo report for the property manager, and a free carpet steam clean.`,
    '',
    `- Website: ${origin}`,
    `- Phone: ${business.phone}`,
    `- Email: ${business.email}`,
    `- Service area: Brisbane City, Fortitude Valley, New Farm, Newstead, Bowen Hills, Windsor, Albion, Ascot, Hamilton, Kedron, Chermside, Aspley, Stafford, Everton Park, Mitchelton, Nundah, Wavell Heights, Carseldine, Bracken Ridge and North Lakes (Queensland, Australia)`,
    '- Pricing: fixed price per job, quoted from photos before booking',
    '',
    '## Main pages',
    link('/', 'Bond cleaning Brisbane', "what's included, how pricing works, booking"),
    link('/pricing/', 'Pricing', 'how a fixed-price quote is worked out'),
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
  lines.push(link('/areas/', 'Service areas', 'one page per Northside suburb'));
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
  lines.push(`- Complimentary carpet steam cleaning with every bond clean.`);
  lines.push(`- Free re-clean if your agent flags anything: ${business.bondBackGuarantee}`);
  lines.push(`- Quotes are free and fixed in writing from property details.`);
  lines.push(`- Sitemap: ${origin}/sitemap-index.xml`);
  lines.push('');

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
