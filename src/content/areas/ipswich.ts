import type { AreaContent } from '../../lib/types';

// Ipswich & Springfield suburb pages (priority brief Batch 2): tier 2 (ready to book).
export const ipswich: AreaContent[] = [
  {
    slug: 'redbank-plains',
    tier: 2,
    persona: 'Renters in newer estate homes and older houses closer to Redbank Plains Road',
    intro: `<p>Moving out of a rental in Redbank Plains? Bond Cleaning Brisbane Co does end of lease cleaning across Redbank Plains and the Ipswich suburbs nearby, from newer homes in the estates to older houses closer to Redbank Plains Road. Every full bond clean includes a free carpet steam clean, a same-day photo report for your property manager, and a free re-clean if anything is flagged ({reclean}).</p>`,
    local: {
      h2: `End of lease cleaning in Redbank Plains: newer estates, lots of rentals`,
      paras: [
        `Redbank Plains has grown quickly, with large new housing estates and a high share of homes owned by investors and rented out. Many rentals are only a few years old, and agents often hold tenants to a near-new standard at the exit inspection.`,
        `Newer homes are quicker to clean but less forgiving: marks show clearly on fresh paint, modern ovens and glass cooktops show every smear, and big tiled areas show every streak.`,
        `We clean to the condition in your entry report, and our photo report shows the agent each room as we left it. A near-new estate house and an older house closer to Redbank Plains Road need different amounts of time, so we quote from your photos.`,
      ],
    },
    access: {
      h3: `Estate driveways, garages and lockboxes`,
      html: `<p>Most Redbank Plains estate homes have a driveway for the carpet machine and a garage the agent will check. Investor-owned houses often use a lockbox or agent key pickup, so tell us how to get in when you book. Older houses closer to Redbank Plains Road usually have street or driveway parking. If the removalist is still loading, we start inside and work around them.</p>`,
    },
    checks: {
      h3: `What Redbank Plains property managers check first`,
      html: `<p>Agents walking a near-new Redbank Plains rental look for smears, streaks and marks on fresh finishes. These are the items that come up most, and we photograph each one for your report:</p>`,
      items: [
        `Glass cooktops: modern cooktops show every smear`,
        `Walls and paint: marks on fresh paint stand out`,
        `Large tiled floors: big tiled areas show streaks`,
        `Shower screens: frameless screens show water spots`,
        `Garage and driveway: agents check the garage in house rentals`,
      ],
    },
    extra: {
      h2: `Cooktops, fresh paint and tiled floors in Redbank Plains homes`,
      html: `<p>Newer Redbank Plains kitchens have glass cooktops and modern ovens that show every smear. We clean and polish cooktops streak-free, degrease the oven inside and out, and wipe the rangehood and filters, then photograph the finished kitchen.</p>
<p>Fresh paint makes wall marks easy to see. We spot clean carefully without damaging the finish, then mop and dry large tiled floors so they do not streak. Frameless shower screens get soap scum removed and the glass polished. The garage is swept and spot cleaned when it is in your lease.</p>
<p>Carpet steam cleaning is included with every full bond clean. If your agent flags anything after the clean, book the free re-clean from your quote. See also our <a href="/house-bond-cleaning-brisbane/">house bond cleaning</a> and <a href="/end-of-lease-cleaning-brisbane/">end of lease cleaning</a> pages.</p>`,
    },
    photos: ['showerScreen', 'kitchenSink'],
    photoIntro: `A shower screen and a kitchen sink, two details agents check in Redbank Plains rentals. Results from our Brisbane jobs:`,
    servicesH2: `Bond cleaning Redbank Plains: services renters book`,
    services: [
      { slug: 'house-bond-cleaning-brisbane', anchor: 'house bond cleaning', why: 'newer estate homes' },
      { slug: 'end-of-lease-cleaning-brisbane', anchor: 'end of lease cleaning in Redbank Plains', why: 'to the exit report' },
      { slug: 'carpet-steam-cleaning-brisbane', anchor: 'carpet cleaning in Redbank Plains', why: 'included with every full bond clean' },
      { slug: 'oven-cleaning-brisbane', anchor: 'oven and cooktop cleaning', why: 'modern glass cooktops' },
      { slug: 'window-cleaning-brisbane', anchor: 'window and track cleaning', why: 'sliding doors' },
    ],
    faqs: [
      {
        id: 'rp1',
        q: `How much is a bond clean in Redbank Plains?`,
        a: `Prices start from $299 for a 1-bedroom unit, and every full bond clean includes a free carpet steam clean. Send photos of each room for an exact quote, and we reply within {replyTime}.`,
      },
      {
        id: 'rp2',
        q: `My rental is almost new. Do I still need a bond clean?`,
        a: `Yes. Agents usually expect a newer home back in near-new condition, so a full clean matters even more.`,
      },
      {
        id: 'rp3',
        q: `Do you clean other Ipswich suburbs?`,
        a: `Yes, including Goodna, Springfield Lakes, Ripley and the rest of Ipswich. See our <a href="/areas/#area-g-ipswich">Ipswich and Springfield</a> areas.`,
      },
      {
        id: 'rp4',
        q: `What if my agent flags something?`,
        a: `Send us the exit report within {guaranteeDays} and we'll come back and re-clean the flagged items free.`,
      },
    ],
    nearbyIntro: `Moving a short way around Ipswich or Springfield? We also clean these nearby suburbs:`,
    cta: {
      h2: `Moving out of Redbank Plains? Get your quote today`,
      p: `WhatsApp photos of your Redbank Plains rental and get a clear quote from your photos.`,
    },
    realJob: null,
  },
  {
    slug: 'goodna',
    tier: 2,
    persona: 'Renters in older Queenslanders and post-war homes near the river, and units close to the station',
    intro: `<p>Moving out of a rental in Goodna? Bond Cleaning Brisbane Co does end of lease cleaning across Goodna, from older Queenslanders and post-war homes near the river to units close to the station. Every full bond clean includes a free carpet steam clean, a same-day photo report for your property manager, and a free re-clean if anything is flagged ({reclean}).</p>`,
    local: {
      h2: `End of lease cleaning in Goodna: older homes by the river`,
      paras: [
        `Goodna is one of the older suburbs on the eastern side of Ipswich, sitting beside the Brisbane River with its own train station. Many rentals are older homes: timber Queenslanders, post-war houses and small unit blocks, often with original kitchens and bathrooms.`,
        `Older homes need more time in the right places. Timber floors need a careful mop, older ovens and rangehoods hold years of grease, and humid summers by the river mean mould can build up in bathrooms and on ceilings.`,
        `Low-lying parts of Goodna have flooded before, so homes there may also have a damp, musty smell that needs extra attention. We quote from your photos so a Queenslander with a verandah and a unit near the station each get the time they need.`,
      ],
    },
    access: {
      h3: `Stairs, verandahs and station-side units`,
      html: `<p>Highset homes in Goodna have stairs and verandahs, so tell us which of those are part of your lease. Driveway or kerbside parking is usual at older houses. Units near the station can have visitor-parking rules. If you are leaving with a lockbox or agent key pickup, send those details with your photos.</p>`,
    },
    checks: {
      h3: `What Goodna property managers check first`,
      html: `<p>Agents in older Goodna homes look at mould, grease and timber as carefully as the kitchen. These are the items that come up most, and we photograph each one for your report:</p>`,
      items: [
        `Bathroom mould: humidity near the river means mould on grout, silicone and ceilings`,
        `Older ovens: original ovens have grease behind the door glass`,
        `Timber floors: older homes need a damp mop, not a soak`,
        `Window tracks and screens: older aluminium and timber windows collect dust`,
        `Stairs and entries: highset homes have stairs and verandahs to sweep and wipe`,
      ],
    },
    extra: {
      h2: `Mould, timber floors and older ovens in Goodna rentals`,
      html: `<p>Humidity near the river shows up as mould on grout, silicone and bathroom ceilings. We treat those areas, clean shower screens and exhaust fans, and photograph the result. Older ovens hold grease behind the door glass; we clean them inside and out, including trays, racks and the rangehood.</p>
<p>Timber floors get a damp mop suited to the finish, worked with the grain so they dry streak-free. Older aluminium and timber window tracks and screens are cleaned, and highset stairs and verandahs are swept and wiped when they are in your lease. A damp, musty smell in a previously flooded home gets extra drying attention on wet areas and cupboards.</p>
<p>Carpet steam cleaning is included with every full bond clean. If your agent flags anything after the clean, book the free re-clean from your quote. See also our <a href="/house-bond-cleaning-brisbane/">house bond cleaning</a> and <a href="/oven-cleaning-brisbane/">oven cleaning</a> pages.</p>`,
    },
    photos: ['bathtub', 'oven'],
    photoIntro: `A bathtub and an oven, two details agents check in older Goodna homes. Results from our Brisbane jobs:`,
    servicesH2: `Bond cleaning Goodna: services for older homes`,
    services: [
      { slug: 'house-bond-cleaning-brisbane', anchor: 'house and Queenslander bond cleaning', why: 'timber floors and verandahs' },
      { slug: 'end-of-lease-cleaning-brisbane', anchor: 'end of lease cleaning in Goodna', why: 'houses and units' },
      { slug: 'apartment-bond-cleaning-brisbane', anchor: 'unit bond cleaning', why: 'blocks near the station' },
      { slug: 'carpet-steam-cleaning-brisbane', anchor: 'carpet cleaning in Goodna', why: 'included with every full bond clean' },
      { slug: 'oven-cleaning-brisbane', anchor: 'oven cleaning', why: 'older kitchens' },
    ],
    faqs: [
      {
        id: 'gd1',
        q: `How much is a bond clean in Goodna?`,
        a: `Prices start from $299 for a 1-bedroom unit, and every full bond clean includes a free carpet steam clean. Send photos of each room for an exact quote, and we reply within {replyTime}.`,
      },
      {
        id: 'gd2',
        q: `Do you clean older Queenslanders in Goodna?`,
        a: `Yes. We clean timber floors, VJ walls and verandahs carefully, to the standard in your entry report.`,
      },
      {
        id: 'gd3',
        q: `Do I need to be home for the clean?`,
        a: `No. Leave keys with your agent or in a lockbox and we send a photo report when we finish.`,
      },
      {
        id: 'gd4',
        q: `What if my agent flags something?`,
        a: `Send us the exit report within {guaranteeDays} and we'll come back and re-clean the flagged items free.`,
      },
    ],
    nearbyIntro: `Moving from Goodna toward Redbank Plains or Springfield? We also clean these nearby suburbs:`,
    cta: {
      h2: `Moving out of Goodna? Get your quote today`,
      p: `WhatsApp photos of your Goodna rental and get a clear quote from your photos.`,
    },
    realJob: null,
  },
  {
    slug: 'springfield-lakes',
    tier: 2,
    persona: 'Families in modern homes around the lake and townhouses close to Springfield Central',
    intro: `<p>Moving out of a rental in Springfield Lakes? Bond Cleaning Brisbane Co does end of lease cleaning across Springfield Lakes and Greater Springfield, from family homes around the lake to townhouses close to Springfield Central. Every full bond clean includes a free carpet steam clean, a same-day photo report for your property manager, and a free re-clean if anything is flagged ({reclean}).</p>`,
    local: {
      h2: `End of lease cleaning in Springfield Lakes: modern family homes`,
      paras: [
        `Springfield Lakes is a master-planned community built around its lake, close to Springfield Central station and the shops. Most rentals are modern family homes and townhouses, many owned by investors, so the turnover of tenants is steady all year.`,
        `Modern homes come with modern finishes: stone benchtops, glass cooktops, frameless shower screens, ducted or split-system air conditioning and big sliding doors to the alfresco. They are quick to clean but show every streak, so the finish matters as much as the effort.`,
        `A townhouse near Springfield Central and a four-bedroom house around the lake need different amounts of time, so we quote from your photos and list alfresco areas and garages on the quote when they are in your lease.`,
      ],
    },
    access: {
      h3: `Lake-side streets, townhouse parking and lockboxes`,
      html: `<p>Estate streets around the lake usually have driveways for the carpet machine. Townhouses closer to Springfield Central can have visitor-parking rules, so tell us where to park. Investor-owned homes often use a lockbox or agent key pickup; send those details with your photos and we will confirm access before the day.</p>`,
    },
    checks: {
      h3: `What Springfield Lakes property managers check first`,
      html: `<p>Agents in Springfield Lakes inspect modern finishes closely. These are the items that come up most, and we photograph each one for your report:</p>`,
      items: [
        `Stone benchtops: stone shows water marks and streaks`,
        `Frameless shower screens: soap scum and water spots removed, glass polished`,
        `Sliding doors to the alfresco: big glass doors and their tracks cleaned both sides`,
        `Air conditioning vents: ducted vents and split covers wiped`,
        `Carpets: bedroom carpets steam cleaned free`,
      ],
    },
    extra: {
      h2: `Stone benchtops, shower screens and alfresco doors in Springfield Lakes`,
      html: `<p>Stone benchtops show water marks quickly. We clean and dry them properly, then polish glass cooktops and degrease the oven and rangehood. Frameless shower screens get soap scum and water spots removed and the glass polished.</p>
<p>Big sliding doors to the alfresco are checked on both sides, along with their tracks. Ducted vents and split-system covers are wiped. Bedroom carpets are steam cleaned as part of every full bond clean. Alfresco floors and garages are swept when they are in your lease.</p>
<p>If your agent flags anything after the clean, book the free re-clean from your quote. See also our <a href="/house-bond-cleaning-brisbane/">house bond cleaning</a> and <a href="/carpet-steam-cleaning-brisbane/">carpet steam cleaning</a> pages.</p>`,
    },
    photos: ['showerScreen', 'bedroomCarpet'],
    photoIntro: `A shower screen and a bedroom carpet, two details agents check in Springfield Lakes homes. Results from our Brisbane jobs:`,
    servicesH2: `Bond cleaning Springfield Lakes: services for modern homes`,
    services: [
      { slug: 'house-bond-cleaning-brisbane', anchor: 'house bond cleaning', why: 'modern family homes' },
      { slug: 'apartment-bond-cleaning-brisbane', anchor: 'townhouse bond cleaning', why: 'Springfield Central townhouses' },
      { slug: 'end-of-lease-cleaning-brisbane', anchor: 'end of lease cleaning in Springfield Lakes', why: 'to the exit report' },
      { slug: 'carpet-steam-cleaning-brisbane', anchor: 'carpet cleaning in Springfield Lakes', why: 'bedroom carpets included' },
      { slug: 'window-cleaning-brisbane', anchor: 'window and track cleaning', why: 'alfresco sliding doors' },
    ],
    faqs: [
      {
        id: 'sl1',
        q: `How much is a bond clean in Springfield Lakes?`,
        a: `Prices start from $299 for a 1-bedroom unit, and every full bond clean includes a free carpet steam clean. Send photos of each room for an exact quote, and we reply within {replyTime}.`,
      },
      {
        id: 'sl2',
        q: `Do you clean townhouses in Springfield Lakes?`,
        a: `Yes, houses and townhouses across Springfield Lakes, Springfield Central, Augustine Heights and Brookwater.`,
      },
      {
        id: 'sl3',
        q: `Do I need to be home for the clean?`,
        a: `No. Leave keys with your agent or in a lockbox and we send a photo report when we finish.`,
      },
      {
        id: 'sl4',
        q: `What if my agent flags something?`,
        a: `Send us the exit report within {guaranteeDays} and we'll come back and re-clean the flagged items free.`,
      },
    ],
    nearbyIntro: `Moving from Springfield Lakes toward Redbank Plains or Goodna? We also clean these nearby suburbs:`,
    cta: {
      h2: `Moving out of Springfield Lakes? Get your quote today`,
      p: `WhatsApp photos of your Springfield Lakes rental and get a clear quote from your photos.`,
    },
    realJob: null,
  },
];
