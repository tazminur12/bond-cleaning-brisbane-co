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
    nearbyIntro: `Moving a short way around Ipswich, Springfield or Ripley? We also clean these nearby suburbs:`,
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
    nearbyIntro: `Moving from Goodna toward Redbank Plains, Springfield or Ripley? We also clean these nearby suburbs:`,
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
    nearbyIntro: `Moving from Springfield Lakes toward Redbank Plains, Goodna or Ripley? We also clean these nearby suburbs:`,
    cta: {
      h2: `Moving out of Springfield Lakes? Get your quote today`,
      p: `WhatsApp photos of your Springfield Lakes rental and get a clear quote from your photos.`,
    },
    realJob: null,
  },
  {
    slug: 'ripley',
    tier: 2,
    persona: 'Renters in brand-new Ripley Valley estate homes, often the first or second tenants',
    intro: `<p>Moving out of a rental in Ripley? Bond Cleaning Brisbane Co does end of lease cleaning across Ripley and the growing Ripley Valley estates south of Ipswich. Every full bond clean includes a free carpet steam clean, a same-day photo report for your property manager, and a free re-clean if anything is flagged ({reclean}).</p>`,
    local: {
      h2: `End of lease cleaning in Ripley: brand-new estates`,
      paras: [
        `Ripley Valley is one of the fastest-growing areas in South East Queensland, with new estates being built on what was farmland only a few years ago. Many homes are rented to their first or second tenants, and owners expect them back looking new.`,
        `New estates have their own cleaning issues. Construction dust from homes still being built nearby finds its way into window tracks, sills and air conditioning vents, and bare yards mean more dirt tracked inside.`,
        `We clean to the condition in your entry report and photograph every room for the agent. A first-tenant estate house and a home beside an active building site need different amounts of time, so we quote from your photos.`,
      ],
    },
    access: {
      h3: `New estate driveways, garages and building sites`,
      html: `<p>Most Ripley estate homes have a driveway for the carpet machine and a garage the agent will check. New streets can still have construction traffic, so tell us where to park. Investor-owned homes often use a lockbox or agent key pickup; send those details with your photos. If the removalist is still loading, we start inside and work around them.</p>`,
    },
    checks: {
      h3: `What Ripley property managers check first`,
      html: `<p>Agents walking a near-new Ripley rental look for dust, marks and dirt tracked in from the estate. These are the items that come up most, and we photograph each one for your report:</p>`,
      items: [
        `Construction dust: nearby building sites leave fine dust on sills and in tracks`,
        `Window tracks and sills: dust and dirt from bare yards collect here first`,
        `New appliances: near-new ovens and cooktops are checked closely`,
        `Walls and paint: fresh paint shows marks`,
        `Garage floor: dirt from new estates gets into garages`,
      ],
    },
    extra: {
      h2: `Construction dust, new appliances and garage floors in Ripley homes`,
      html: `<p>Fine dust from nearby building sites settles on sills, in window tracks and around air conditioning vents. We vacuum and wipe those spots, then clean the glass. Bare yards mean more dirt comes in through entries, so tracks and sills get extra time.</p>
<p>Near-new ovens and cooktops are cleaned carefully, inside and out. Fresh paint shows marks, so we spot clean without damaging the finish. Garage floors are swept and spot cleaned when they are in your lease.</p>
<p>Carpet steam cleaning is included with every full bond clean. If your agent flags anything after the clean, book the free re-clean from your quote. See also our <a href="/house-bond-cleaning-brisbane/">house bond cleaning</a> and <a href="/end-of-lease-cleaning-brisbane/">end of lease cleaning</a> pages.</p>`,
    },
    photos: ['kitchenSink', 'timberFloor'],
    photoIntro: `A kitchen sink and a timber floor, two details agents check in Ripley rentals. Results from our Brisbane jobs:`,
    servicesH2: `Bond cleaning Ripley: services for new estate homes`,
    services: [
      { slug: 'house-bond-cleaning-brisbane', anchor: 'house bond cleaning', why: 'new estate homes' },
      { slug: 'end-of-lease-cleaning-brisbane', anchor: 'end of lease cleaning in Ripley', why: 'to the exit report' },
      { slug: 'carpet-steam-cleaning-brisbane', anchor: 'carpet cleaning in Ripley', why: 'included with every full bond clean' },
      { slug: 'oven-cleaning-brisbane', anchor: 'oven and cooktop cleaning', why: 'near-new appliances' },
      { slug: 'window-cleaning-brisbane', anchor: 'window and track cleaning', why: 'construction dust in tracks' },
    ],
    faqs: [
      {
        id: 'ry1',
        q: `How much is a bond clean in Ripley?`,
        a: `Prices start from $299 for a 1-bedroom unit, and every full bond clean includes a free carpet steam clean. Send photos of each room for an exact quote, and we reply within {replyTime}.`,
      },
      {
        id: 'ry2',
        q: `Is Ripley too far for you?`,
        a: `No. Ripley is inside our service area. Send photos for a quote.`,
      },
      {
        id: 'ry3',
        q: `Do you clean other Ipswich suburbs?`,
        a: `Yes, including Redbank Plains, Goodna, Springfield Lakes and the rest of Ipswich. See our <a href="/areas/#area-g-ipswich">Ipswich and Springfield</a> areas.`,
      },
      {
        id: 'ry4',
        q: `What if my agent flags something?`,
        a: `Send us the exit report within {guaranteeDays} and we'll come back and re-clean the flagged items free.`,
      },
    ],
    nearbyIntro: `Moving from Ripley toward Springfield, Redbank Plains or Goodna? We also clean these nearby suburbs:`,
    cta: {
      h2: `Moving out of Ripley? Get your quote today`,
      p: `WhatsApp photos of your Ripley rental and get a clear quote from your photos.`,
    },
    realJob: null,
  },
  {
    slug: 'arana-hills',
    tier: 2,
    persona: 'Renters in established Hills District brick homes and townhouses near the shops',
    intro: `<p>Moving out of a rental in Arana Hills? Bond Cleaning Brisbane Co does end of lease cleaning across Arana Hills and the Hills District, from 1970s brick homes to townhouses near the shops. Every full bond clean includes a free carpet steam clean, a same-day photo report for your property manager, and a free re-clean if anything is flagged ({reclean}).</p>`,
    local: {
      h2: `End of lease cleaning in Arana Hills: established homes in the Hills District`,
      paras: [
        `Arana Hills is part of the Hills District on Brisbane's north-west edge, close to Ferny Grove station and Mitchelton. Most homes were built from the 1970s onwards: lowset brick houses on generous blocks, plus a smaller number of townhouses and units.`,
        `Established homes mean established build-up. Original kitchens hold grease in cupboard hinges and rangehoods, older bathrooms show dark grout, and the bushland nearby brings dust, leaves and spider webs into tracks and screens.`,
        `We focus the time where agents in the Hills District look first, and quote from your photos so a brick family home and a townhouse near the shops each get the time they need.`,
      ],
    },
    access: {
      h3: `Hills driveways, townhouse parking and lockboxes`,
      html: `<p>Most Arana Hills houses have a driveway for the carpet machine. Townhouses near the shops can have visitor-parking rules, so tell us where to park. If you are leaving with a lockbox or agent key pickup, send those details with your photos. Homes near bushland also need time for tracks, screens and entries.</p>`,
    },
    checks: {
      h3: `What Arana Hills property managers check first`,
      html: `<p>Agents in established Arana Hills homes look at kitchens, grout and the outdoor edges. These are the items that come up most, and we photograph each one for your report:</p>`,
      items: [
        `Rangehood and cupboards: older kitchens hold grease in filters and on cupboard doors`,
        `Grout: older tiled bathrooms show dark grout lines`,
        `Screens and tracks: bushland dust and leaves build up`,
        `Cobwebs: homes near bush get webs around eaves and lights`,
        `Carpets: bedroom carpets steam cleaned free`,
      ],
    },
    extra: {
      h2: `Grease, grout and bushland dust in Arana Hills homes`,
      html: `<p>Older kitchens hold grease in rangehood filters and on cupboard doors. We degrease both, then clean the oven inside and out. Older tiled bathrooms show dark grout lines; we scrub them and clean the screens.</p>
<p>Bushland nearby brings dust and leaves into screens and tracks, so we vacuum and wipe them. Homes near bush also collect cobwebs around eaves and lights; we remove what we can reach safely. Bedroom carpets are steam cleaned as part of every full bond clean.</p>
<p>If your agent flags anything after the clean, book the free re-clean from your quote. See also our <a href="/house-bond-cleaning-brisbane/">house bond cleaning</a> and <a href="/carpet-steam-cleaning-brisbane/">carpet steam cleaning</a> pages.</p>`,
    },
    photos: ['stairCarpet', 'ensuite'],
    photoIntro: `A stair carpet and an ensuite, two details agents check in Arana Hills homes. Results from our Brisbane jobs:`,
    servicesH2: `Bond cleaning Arana Hills: services for Hills District homes`,
    services: [
      { slug: 'house-bond-cleaning-brisbane', anchor: 'house bond cleaning', why: 'established brick family homes' },
      { slug: 'apartment-bond-cleaning-brisbane', anchor: 'townhouse bond cleaning', why: 'homes near the shops' },
      { slug: 'end-of-lease-cleaning-brisbane', anchor: 'end of lease cleaning in Arana Hills', why: 'to the exit report' },
      { slug: 'carpet-steam-cleaning-brisbane', anchor: 'carpet cleaning in Arana Hills', why: 'bedroom carpets included' },
      { slug: 'oven-cleaning-brisbane', anchor: 'oven and rangehood cleaning', why: 'older kitchens' },
    ],
    faqs: [
      {
        id: 'ah1',
        q: `How much is a bond clean in Arana Hills?`,
        a: `Prices start from $299 for a 1-bedroom unit, and every full bond clean includes a free carpet steam clean. Send photos of each room for an exact quote, and we reply within {replyTime}.`,
      },
      {
        id: 'ah2',
        q: `Do you clean the whole Hills District?`,
        a: `Yes, including Arana Hills, Ferny Hills, Ferny Grove, Everton Hills and Keperra.`,
      },
      {
        id: 'ah3',
        q: `Do I need to be home for the clean?`,
        a: `No. Leave keys with your agent or in a lockbox and we send a photo report when we finish.`,
      },
      {
        id: 'ah4',
        q: `What if my agent flags something?`,
        a: `Send us the exit report within {guaranteeDays} and we'll come back and re-clean the flagged items free.`,
      },
    ],
    nearbyIntro: `Moving from Arana Hills toward Mitchelton, Everton Park or Albany Creek? We also clean these nearby suburbs:`,
    cta: {
      h2: `Moving out of Arana Hills? Get your quote today`,
      p: `WhatsApp photos of your Arana Hills rental and get a clear quote from your photos.`,
    },
    realJob: null,
  },
];
