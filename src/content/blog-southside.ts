/**
 * Southside blog batch (Dec 2026 brief). Copy, URLs, alts and links as supplied.
 */
import type { ImageMetadata } from 'astro';
import type { Post } from './blog';
import { waHref } from '../lib/tpl';
import { RTA_END, rta } from './shared';
import checklistHero from '../assets/blog/blog-bond-cleaning-checklist-brisbane.jpg';
import christmasHero from '../assets/blog/blog-moving-out-christmas-brisbane.jpg';
import exitHero from '../assets/blog/blog-exit-inspection-checklist-queensland.jpg';
import calamvaleHero from '../assets/blog/blog-calamvale-parkinson-exit-report-items.jpg';

const AUTHOR = 'Bond Cleaning Brisbane Co team';
const wa = () =>
  `<p class="article-cta"><a class="btn btn--primary" href="${waHref('Hi, I need a bond clean quote')}" target="_blank" rel="noopener" data-track="whatsapp_click" data-track-location="blog">Get a quote from photos</a></p>`;

const hero = (src: ImageMetadata, alt: string) => ({ heroImage: src, heroAlt: alt });

export const southsidePosts: Post[] = [
  {
    slug: 'bond-cleaning-checklist-brisbane',
    title: 'Bond Cleaning Checklist for Brisbane Rentals (Room by Room)',
    metaTitle: 'Bond Cleaning Checklist Brisbane: Room-by-Room Guide (2026)',
    description:
      'A room-by-room bond cleaning checklist based on what Brisbane property managers check at the exit inspection. Kitchen, bathrooms, bedrooms, floors and outside.',
    published: '2026-12-12',
    updated: '2026-12-12',
    readMins: 9,
    query: 'bond cleaning checklist Brisbane',
    excerpt:
      'A room-by-room bond cleaning checklist based on what Brisbane property managers check at the exit inspection.',
    author: AUTHOR,
    ...hero(checklistHero, 'Clean living area after an end of lease clean in Brisbane'),
    html: `<p>Getting your bond back in Brisbane comes down to one thing: handing the property back in the same condition it was in when you moved in, apart from fair wear and tear. Property managers check this by comparing your entry condition report with the house on the day you leave. This checklist follows the same order most agents walk through a property, so nothing gets missed.</p>
<p>Use it if you are cleaning yourself, or to check the work of the cleaner you book.</p>
${wa()}
<h2>Kitchen</h2>
<p>The kitchen is where most exit reports are won or lost. Agents open the oven first, then the rangehood, then the cupboards.</p>
<ul>
<li>Oven: racks, trays, inside walls, door seals and the glass between the door panels</li>
<li>Cooktop: burners, trivets and knobs on gas; a streak-free finish on glass and ceramic tops</li>
<li>Rangehood: filters degreased or replaced, canopy wiped inside and out</li>
<li>Cupboards and drawers: inside, outside, shelves, hinges and handles</li>
<li>Benchtops and splashback: grease removed, stone benchtops dried so no water marks are left</li>
<li>Sink and taps: limescale removed, plughole clean</li>
<li>Dishwasher: filter cleaned, seals wiped, door edges clean</li>
<li>Fridge space: floor and wall behind the fridge cleaned once it is moved out</li>
</ul>
<h2>Bathrooms, ensuites and toilets</h2>
<p>Bathrooms show neglect quickly in Brisbane's humid summers, so agents look closely at grout, silicone and shower screens.</p>
<ul>
<li>Shower screens: soap scum and water spots removed, frames and tracks cleaned</li>
<li>Tiles and grout: scrubbed, with surface mould treated</li>
<li>Bath, vanity, basin and mirrors: polished without streaks</li>
<li>Toilet: inside the bowl, under the rim, the base and behind the pan</li>
<li>Exhaust fans: covers wiped free of dust</li>
<li>Drawers and cabinets: emptied and wiped inside</li>
</ul>
<h2>Bedrooms and living areas</h2>
<ul>
<li>Wardrobes: shelves, rails, drawers and sliding door tracks</li>
<li>Walls: marks around light switches, door handles and beds spot cleaned</li>
<li>Skirting boards, doors and door frames: dust lines removed</li>
<li>Ceiling fans and light fittings: blades and shades wiped</li>
<li>Air conditioner covers and vents: dust wiped off</li>
<li>Blinds: dusted and wiped where they can be cleaned in place</li>
</ul>
<h2>Windows and tracks</h2>
<p>Window tracks are one of the most common items on Brisbane exit reports. Agents run a finger along them.</p>
<ul>
<li>Glass inside, plus outside where it is safe to reach</li>
<li>Sills and frames wiped</li>
<li>Window and sliding door tracks vacuumed, scrubbed and dried</li>
<li>Fly screens dusted, especially in leafy suburbs</li>
</ul>
<h2>Floors and carpets</h2>
<ul>
<li>Hard floors vacuumed and mopped edge to edge, including under where furniture stood</li>
<li>Timber floors damp-mopped, never soaked</li>
<li>Carpets steam cleaned if your lease requires it; keep the receipt for your agent</li>
</ul>
<h2>Laundry, garage and outside</h2>
<ul>
<li>Laundry tub, taps, cupboards and the space behind the washing machine</li>
<li>Garage floor swept and oil spots treated</li>
<li>Patio, balcony and courtyard swept; cobwebs removed from eaves and outdoor lights</li>
<li>Bins emptied and rinsed</li>
</ul>
<h2>Before you hand back the keys</h2>
<p>Walk through the property with your entry condition report in hand and take dated photos of every room. If the agent later flags something, your photos and a re-clean from your cleaner are your best protection.</p>
<p>Bond Cleaning Brisbane Co works through this full checklist on every bond clean across Brisbane's Southside, including <a href="/bond-cleaning-calamvale/">Calamvale</a>, <a href="/bond-cleaning-parkinson/">Parkinson</a> and <a href="/bond-cleaning-algester/">Algester</a>. Every full clean includes a free carpet steam clean, a same-day photo report for your agent, and a free re-clean if anything is flagged within 5 days.</p>
<p>See our <a href="/pricing/">bond cleaning prices</a> and the <a href="/blog/exit-inspection-checklist-queensland/">exit inspection guide</a> for what agents check next.</p>
${wa()}`,
    faqs: [
      {
        id: 'ss1a',
        q: 'How long does a bond clean take in Brisbane?',
        a: 'A 1–2 bedroom unit usually takes a few hours with a small team. A 3–4 bedroom house can take most of a day. Heavy oven grease, mould or pets add time.',
      },
      {
        id: 'ss1b',
        q: 'Do I have to steam clean the carpets when I move out?',
        a: 'Check your lease. Many Queensland leases require professional carpet cleaning, especially if you had pets. Bond Cleaning Brisbane Co includes it free with every full bond clean.',
      },
      {
        id: 'ss1c',
        q: 'What is fair wear and tear?',
        a: 'Normal ageing from everyday living, such as faded paint or worn carpet in walkways. It is not dirt, grease or damage, which you are expected to clean or fix.',
      },
    ],
  },
  {
    slug: 'moving-out-christmas-brisbane',
    title: 'Moving Out Before Christmas in Brisbane: A 2-Week Plan',
    metaTitle: 'Moving Out Before Christmas in Brisbane? Your 2-Week Bond Clean Plan',
    description:
      'December is the busiest month for move-outs in Brisbane. A simple two-week plan to book your bond clean early, avoid stress and hand back the keys on time.',
    published: '2026-12-15',
    updated: '2026-12-15',
    readMins: 7,
    query: 'bond cleaning December Brisbane',
    excerpt:
      'December is the busiest month for move-outs in Brisbane. A simple two-week plan to book your bond clean early and hand back the keys on time.',
    author: AUTHOR,
    ...hero(christmasHero, 'Empty, clean kitchen ready for handover after a Brisbane bond clean'),
    html: `<p>December is the busiest time of year for bond cleaners in Brisbane. Leases end before the holidays, families move between suburbs, and many cleaners take time off over Christmas and New Year. If you are moving out this month, the earlier you plan, the easier your handover will be.</p>
<p>Here is a simple two-week plan that works for units, townhouses and family homes.</p>
${wa()}
<h2>Two weeks before you move out</h2>
<ul>
<li>Book your bond clean now. Late December dates fill quickly, and a last-minute booking limits your choice.</li>
<li>Read your lease for cleaning conditions, such as professional carpet cleaning or pest control.</li>
<li>Find your entry condition report and the photos you took when you moved in. These are what your property manager compares against.</li>
<li>Ask your agent for the exit inspection date and how you return the keys.</li>
<li>Book removalists, and plan for rubbish removal if you are leaving furniture or junk behind.</li>
</ul>
<h2>One week before</h2>
<ul>
<li>Start packing rooms you don't use every day.</li>
<li>Clear out the garage, shed and outside areas, which take longer than people expect.</li>
<li>Arrange a rubbish removal or tip run for anything you are not taking.</li>
<li>Fix small things you are responsible for, such as missing light globes or picture hooks, if your lease allows.</li>
<li>Send your bond cleaner photos of each room so they can confirm the quote and the time needed.</li>
</ul>
<h2>The day before the clean</h2>
<ul>
<li>Have the property empty: furniture, boxes and personal items out.</li>
<li>Empty the fridge and pantry completely.</li>
<li>Make sure power and water are still connected. Cleaners need both.</li>
<li>Leave keys where you agreed: with you, a lockbox, or the agent.</li>
</ul>
<h2>Clean day and handover</h2>
<ul>
<li>Do a walk-through with your cleaner or check their photo report.</li>
<li>Take your own dated photos of every room for your records.</li>
<li>Return the keys on time and keep proof of when you returned them.</li>
<li>If the agent flags anything after the inspection, send it to your cleaner straight away.</li>
</ul>
<h2>Book early on Brisbane's Southside</h2>
<p>Bond Cleaning Brisbane Co cleans across <a href="/bond-cleaning-parkinson/">Parkinson</a>, <a href="/bond-cleaning-calamvale/">Calamvale</a>, <a href="/bond-cleaning-sunnybank-hills/">Sunnybank Hills</a>, <a href="/bond-cleaning-forest-lake/">Forest Lake</a>, <a href="/bond-cleaning-browns-plains/">Browns Plains</a> and nearby suburbs. Every full bond clean includes a free carpet steam clean, a same-day photo report for your agent, and a free re-clean if anything is flagged within 5 days.</p>
<p>December dates are filling. Send photos of your rental on WhatsApp for a clear quote. Start with the <a href="/blog/bond-cleaning-checklist-brisbane/">bond cleaning checklist</a> if you want a room-by-room list first.</p>
${wa()}`,
    faqs: [
      {
        id: 'ss2a',
        q: 'How far in advance should I book a bond clean in December?',
        a: 'Two weeks is ideal. Dates close to Christmas and New Year book out fastest.',
      },
      {
        id: 'ss2b',
        q: 'Can the bond clean happen on the same day I move out?',
        a: 'Yes, as long as the property is empty and power and water are on. Many people move out in the morning and have the clean in the afternoon.',
      },
      {
        id: 'ss2c',
        q: 'Do I need to be home during the bond clean?',
        a: 'No. Leave the keys with your agent or in a lockbox, and check the photo report when the clean is finished.',
      },
    ],
  },
  {
    slug: 'exit-inspection-checklist-queensland',
    title: 'What Property Managers Check at an Exit Inspection in Queensland',
    metaTitle: 'Exit Inspection Checklist QLD: What Property Managers Check',
    description:
      'How Queensland exit inspections work, how the entry and exit condition reports are compared, and the cleaning items Brisbane agents flag most often.',
    published: '2026-12-18',
    updated: '2026-12-18',
    readMins: 8,
    query: 'exit inspection checklist QLD',
    excerpt:
      'How Queensland exit inspections work, how entry and exit reports are compared, and the cleaning items Brisbane agents flag most often.',
    author: AUTHOR,
    ...hero(exitHero, 'Clean bedroom ready for an exit inspection in Brisbane'),
    html: `<p>An exit inspection is where your bond is decided. Knowing what a Queensland property manager is looking for, and how they compare the house to the day you moved in, makes it much easier to get a clean report.</p>
${wa()}
<h2>How exit inspections work in Queensland</h2>
<p>At the start of your tenancy, you and the agent completed an Entry condition report (RTA Form 1a). At the end, an Exit condition report (Form 14a) records the condition of the property when you leave. The two are compared to see if the property is in the same condition as when you moved in, apart from fair wear and tear.</p>
<p>The Residential Tenancies Authority recommends taking photos as extra evidence. Keep a copy of both reports and your photos until your bond is refunded. See the ${rta(RTA_END, 'RTA exit condition report guidance')} for the official process.</p>
<h2>The cleaning items agents flag most often</h2>
<p>These are the items that turn up again and again on Brisbane exit reports:</p>
<ul>
<li>Oven door glass, racks and trays</li>
<li>Rangehood filters and the grease above the cooktop</li>
<li>Soap scum on shower screens and dark grout</li>
<li>Dust in window and sliding door tracks</li>
<li>Marks on walls around switches and handles</li>
<li>Dusty ceiling fans, skirting boards and air conditioner covers</li>
<li>Inside cupboards, wardrobes and drawers</li>
<li>The space behind and under where the fridge and washing machine stood</li>
<li>Carpets, if your lease requires professional cleaning</li>
</ul>
<h2>Cleaning, damage and fair wear and tear</h2>
<p>These three are treated differently at an exit inspection:</p>
<ul>
<li><strong>Cleaning items:</strong> dirt, grease, dust and soap scum. You are expected to clean these, and a re-clean fixes them.</li>
<li><strong>Damage:</strong> holes, broken fittings, burns or stains that cannot be cleaned. These are not cleaning issues.</li>
<li><strong>Fair wear and tear:</strong> normal ageing from everyday living, such as faded paint or worn carpet in walkways. You are not responsible for this.</li>
</ul>
<p>A good bond clean fixes the first group. It cannot fix damage or wear, so make sure your agent's report separates them.</p>
<h2>What to do if items are flagged</h2>
<ul>
<li>Ask for the list in writing, with photos.</li>
<li>Send it to your bond cleaner straight away. Most offer a free re-clean within a set window.</li>
<li>After the re-clean, ask the agent to re-inspect and update the report.</li>
<li>Compare any claim against your entry condition report and photos.</li>
</ul>
<h2>How we help on the Southside</h2>
<p>Bond Cleaning Brisbane Co cleans to the condition in your entry report, sends your agent a same-day photo report, and comes back free within 5 days if any cleaning items are flagged. We clean across <a href="/bond-cleaning-calamvale/">Calamvale</a>, <a href="/bond-cleaning-parkinson/">Parkinson</a>, <a href="/bond-cleaning-algester/">Algester</a>, <a href="/bond-cleaning-drewvale/">Drewvale</a> and nearby suburbs. The re-clean covers cleaning items only, not damage or wear.</p>
${wa()}`,
    faqs: [
      {
        id: 'ss3a',
        q: 'Who completes the exit condition report in Queensland?',
        a: 'The tenant completes and signs the Exit condition report (Form 14a), and the property manager or owner does the same. Doing it together, with photos, helps avoid disputes.',
      },
      {
        id: 'ss3b',
        q: 'Can a property manager claim bond for fair wear and tear?',
        a: 'No. Fair wear and tear is normal ageing from everyday living. Bond claims are for cleaning not done or damage beyond fair wear and tear.',
      },
      {
        id: 'ss3c',
        q: 'What if I disagree with the exit report?',
        a: 'Note it on your copy of the report, keep your photos, and speak to the agent. The Residential Tenancies Authority runs a free dispute resolution service.',
      },
    ],
  },
  {
    slug: 'calamvale-parkinson-exit-report-items',
    title: 'Common Exit Report Items in Calamvale and Parkinson Rentals',
    metaTitle: 'Calamvale & Parkinson Rentals: Common Exit Report Items',
    description:
      'The cleaning items most often flagged in Calamvale and Parkinson rentals, from townhouse courtyards to oven glass, and how to sort them before your inspection.',
    published: '2026-12-18',
    updated: '2026-12-18',
    readMins: 7,
    query: 'bond cleaning Calamvale',
    excerpt:
      'The cleaning items most often flagged in Calamvale and Parkinson rentals, from townhouse courtyards to oven glass.',
    author: AUTHOR,
    ...hero(calamvaleHero, 'Clean townhouse kitchen after a bond clean in Parkinson'),
    html: `<p>Calamvale and Parkinson are two of the busiest rental suburbs on Brisbane's Southside. Between family homes, townhouse complexes and units near the shops, property managers here run a lot of exit inspections, and the same items come up again and again.</p>
<p>Here is what to watch for, based on the homes we clean in these suburbs.</p>
${wa()}
<h2>Townhouses: courtyards, garages and complex rules</h2>
<p>Many Calamvale and Parkinson rentals are townhouses. Agents check the outside areas as closely as the inside.</p>
<ul>
<li>Courtyard pavers swept and spot cleaned</li>
<li>Garage floors swept, with oil spots treated</li>
<li>Cobwebs removed from outdoor lights and eaves</li>
<li>Bins emptied and rinsed</li>
</ul>
<p>Complexes often have rules about parking and bin areas on moving day, so check with your agent before the clean.</p>
<h2>Kitchens that get heavy use</h2>
<p>Busy household kitchens build up grease fast. Agents open the oven first and then check above the cooktop.</p>
<ul>
<li>Oven door glass, racks and trays</li>
<li>Rangehood filters and canopy</li>
<li>Splashback tiles and cupboard fronts near the stove</li>
<li>Stone benchtops cleaned and dried without water marks</li>
</ul>
<h2>Bathrooms and ensuites</h2>
<p>Most family homes here have an ensuite as well as a main bathroom, which doubles the work.</p>
<ul>
<li>Soap scum on shower screens</li>
<li>Dark grout and surface mould after humid summers</li>
<li>Exhaust fan covers</li>
<li>Vanity drawers emptied and wiped</li>
</ul>
<h2>Windows, tracks and air conditioners</h2>
<ul>
<li>Sliding doors to the patio or courtyard: glass and tracks on both sides</li>
<li>Window tracks and fly screens, which collect dust from busy roads</li>
<li>Split-system air conditioner covers and vents</li>
</ul>
<h2>Carpets and floors</h2>
<ul>
<li>Bedrooms are usually carpeted: steam cleaning is often a lease condition</li>
<li>Large tiled living areas mopped and dried without streaks</li>
<li>Timber-look floors damp-mopped, never soaked</li>
</ul>
<h2>Local bond cleaning in Calamvale and Parkinson</h2>
<p>Bond Cleaning Brisbane Co cleans homes, townhouses and units across <a href="/bond-cleaning-calamvale/">Calamvale</a> and <a href="/bond-cleaning-parkinson/">Parkinson</a>, plus nearby <a href="/bond-cleaning-algester/">Algester</a>, <a href="/bond-cleaning-drewvale/">Drewvale</a> and <a href="/bond-cleaning-pallara/">Pallara</a>. Every full bond clean includes a free carpet steam clean, a same-day photo report for your agent, and a free re-clean if anything is flagged within 5 days.</p>
<p>Send photos of your rental on WhatsApp for a clear quote. See our <a href="/pricing/">pricing</a> page for home sizes.</p>
${wa()}`,
    faqs: [
      {
        id: 'ss4a',
        q: 'Do you clean townhouses in Calamvale and Parkinson complexes?',
        a: 'Yes. We work around complex parking and bin rules and clean courtyards and garages as part of the job.',
      },
      {
        id: 'ss4b',
        q: 'How much is a bond clean in Calamvale or Parkinson?',
        a: 'Prices start from $299 for a 1-bedroom unit. Send photos of each room for an exact quote. See our pricing page for home sizes.',
      },
      {
        id: 'ss4c',
        q: 'Is carpet steam cleaning included?',
        a: 'Yes. Carpets are steam cleaned free with every full bond clean.',
      },
    ],
  },
];
