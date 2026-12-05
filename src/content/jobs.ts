import type { PhotoKey } from '../data/photos';

export interface JobLog {
  slug: string;
  title: string;
  meta: string;
  h1: string;
  suburb: string;
  suburbSlug: string;
  property: string;
  month: string;
  published: string;
  summary: string;
  html: string;
  photos: PhotoKey[];
}

/** Real-job style logs. Expand weekly with completed cleans that have good photos. */
export const jobs: JobLog[] = [
  {
    slug: 'chermside-2-bed-unit-bond-clean-december-2026',
    title: 'Chermside 2-Bed Unit Bond Clean | December 2026',
    meta: 'A 2-bed apartment bond clean near Westfield Chermside: lift booking, balcony glass, oven and free carpet steam clean, with a same-day photo report.',
    h1: 'Chermside 2-bed unit bond clean, December 2026',
    suburb: 'Chermside',
    suburbSlug: 'chermside',
    property: '2-bed, 1-bath apartment',
    month: 'December 2026',
    published: '2026-12-05',
    summary:
      'Apartment near Westfield Chermside with a booked service lift. Greasy oven, dusty balcony tracks and bedroom carpets that needed a free steam clean with the bond clean.',
    html: `<p>This <a href="/bond-cleaning-chermside/">bond cleaning Chermside</a> job was a 2-bedroom apartment a short walk from Westfield Chermside. The tenant had already moved interstate, so we collected keys from the building manager, booked the service lift for mid-morning, and worked through the agent's exit checklist room by room.</p>
<p>The kitchen was the main risk: baked-on grease on the oven door glass and a rangehood filter that hadn't been soaked in months. We degreased the oven, separated the door glass where the model allowed, and soaked the filters. Balcony glass and the sliding-door track got a full clean — the two items Chermside agents flag most on apartment exits.</p>
<p>Bedroom carpets were included free with the full bond clean, hot-water extraction cleaned and left with the receipt. Before we locked up we photographed every room and emailed the report the same day. The agent signed off without a re-clean list.</p>
<p>If you're leaving a Chermside unit, see our <a href="/apartment-bond-cleaning-brisbane/">apartment bond cleaning</a> page or get a <a href="/pricing/">free quote</a> from photos.</p>`,
    photos: ['oven', 'aptBathroom', 'bedroomCarpet'],
  },
  {
    slug: 'kedron-queenslander-bond-clean-december-2026',
    title: 'Kedron Queenslander Bond Clean | December 2026',
    meta: 'End of lease clean on a Kedron Queenslander near Kedron Brook: timber floors, high ceiling fans, older oven and free carpet steam clean.',
    h1: 'Kedron Queenslander bond clean, December 2026',
    suburb: 'Kedron',
    suburbSlug: 'kedron',
    property: '3-bed Queenslander',
    month: 'December 2026',
    published: '2026-12-05',
    summary:
      'Postwar Queenslander near Kedron Brook with timber floors, VJ walls, high ceiling fans and an older oven that needed a full degrease.',
    html: `<p>This <a href="/bond-cleaning-kedron/">bond cleaning Kedron</a> job was a classic Northside Queenslander: timber floors, VJ walls, high ceilings and ceiling fans that held years of dust. The tenant booked us for the day after the removalists left, two days before the final inspection.</p>
<p>We wiped every fan blade top and bottom, cleaned the older oven and rangehood, and worked the window tracks that timber homes collect grit in. Carpeted bedrooms got the free steam clean that comes with every full bond clean. Skirting and light switches — easy agent notes on character homes — were finished before the photo report.</p>
<p>The same-day photo report went to the tenant and their agent. Nothing came back on the exit list. For similar homes see <a href="/house-bond-cleaning-brisbane/">house bond cleaning Brisbane</a> or <a href="/end-of-lease-cleaning-brisbane/">end of lease cleaning Brisbane</a>.</p>`,
    photos: ['timberFloor', 'oven', 'stairCarpet'],
  },
  {
    slug: 'fortitude-valley-studio-bond-clean-december-2026',
    title: 'Fortitude Valley Studio Bond Clean | December 2026',
    meta: 'Studio apartment bond clean in Fortitude Valley: lift and loading dock booking, compact kitchen, glass balustrade and same-day photo report.',
    h1: 'Fortitude Valley studio bond clean, December 2026',
    suburb: 'Fortitude Valley',
    suburbSlug: 'fortitude-valley',
    property: 'Studio apartment',
    month: 'December 2026',
    published: '2026-12-05',
    summary:
      'High-rise studio near Brunswick Street. Compact kitchen, glass balustrade balcony and a building that needed a dock booking before we could start.',
    html: `<p>This <a href="/bond-cleaning-fortitude-valley/">bond cleaning Fortitude Valley</a> job was a studio in a mid-rise building near Brunswick Street. Visitor parking was limited, so we booked the loading dock with the building manager and brought the steam cleaner and oven kit up in one trip.</p>
<p>In a studio every surface shows. We degreased the compact oven and rangehood, cleaned the glass balustrade and sliding track, and spot-cleaned walls where bags had marked the paint. There was no separate bedroom carpet — living-area flooring and the bathroom grout got the full exit-clean pass.</p>
<p>Keys went back to concierge with a same-day photo report for the tenant. For similar towers see <a href="/apartment-bond-cleaning-brisbane/">apartment bond cleaning</a> or send photos for a <a href="/contact/">free quote</a>.</p>`,
    photos: ['ovenDoor', 'aptShower', 'kitchenSink'],
  },
];

export const jobBySlug = (slug: string) => jobs.find((j) => j.slug === slug);
export const latestJobs = (n = 3) => jobs.slice(0, n);
