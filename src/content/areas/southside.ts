import type { AreaContent } from '../../lib/types';

// Southside suburb pages from the Southside Master Brief. Monday batch: Parkinson, Calamvale, Algester.
export const southside: AreaContent[] = [
  {
    slug: 'parkinson',
    tier: 2,
    persona: 'Renters in Parkinson family homes and townhouse complexes between Algester Road and the Logan Motorway',
    intro: `<p>Moving out of a rental in Parkinson? Bond Cleaning Brisbane Co does end of lease cleaning across Parkinson, from family homes near the Greenways Esplanade to townhouses close to the Algester Road shops. Every full bond clean includes a free carpet steam clean, a same-day photo report for your property manager, and a free re-clean if anything is flagged ({reclean}).</p>`,
    local: {
      h2: `End of lease cleaning in Parkinson: family homes and townhouses`,
      paras: [
        `Parkinson is a family suburb built mostly from the 1990s onwards, with lowset brick homes, newer two-storey houses and townhouse complexes between Algester Road and the Logan Motorway. A lot of homes here are rented, so property managers in the area see a steady flow of vacate inspections.`,
        `Family homes here usually mean three or four bedrooms, an ensuite, carpeted bedrooms and an outdoor area, while townhouses add courtyards, garages and complex rules about parking and bins. Send your handover date with your photos and we'll confirm a time that fits.`,
      ],
    },
    access: {
      h3: `Family homes, townhouse parking and bins`,
      html: `<p>Parkinson family homes usually have a driveway for the carpet machine and an outdoor area the agent will walk. Townhouse complexes have their own parking and bin rules, so tell us where to park and how to get in. If you are leaving keys with your agent or in a lockbox, send those details with your photos and your handover date.</p>`,
    },
    checks: {
      h3: `What Parkinson property managers check first`,
      html: `<p>Agents walking a Parkinson rental look at both bathrooms, bedroom carpets and the outdoor areas. These are the items that come up most, and we photograph each one for your report:</p>`,
      items: [
        `Ensuite and main bathroom: two bathrooms each get a full clean, including screens, grout, vanity and exhaust fan`,
        `Carpets in every bedroom: steam cleaning is included free with every full bond clean`,
        `Window and door tracks: sliding doors to the patio collect dust and leaves`,
        `Oven and rangehood: grease behind the oven glass and in rangehood filters is the first thing agents open`,
        `Courtyards and garages: townhouse courtyards and garage floors are swept and spot cleaned`,
      ],
    },
    extra: {
      h2: `Bathrooms, patio tracks and townhouse courtyards in Parkinson`,
      html: `<p>Parkinson family homes often have an ensuite and a main bathroom. Each one gets a full clean: screens, grout, vanity and the exhaust fan. Bedroom carpets are steam cleaned as part of every full bond clean.</p>
<p>Sliding doors to the patio collect dust and leaves in the tracks. We vacuum and wipe them dry. Agents open the oven first, so we clean behind the oven glass and through the rangehood filters.</p>
<p>Townhouse courtyards and garage floors are swept and spot cleaned when they are part of the lease. If your agent flags anything after the clean, book the free re-clean from your quote. See also our <a href="/house-bond-cleaning-brisbane/">house bond cleaning</a> and <a href="/end-of-lease-cleaning-brisbane/">end of lease cleaning</a> pages.</p>`,
    },
    photos: ['ensuite', 'oven'],
    photoIntro: `An ensuite bathroom and an oven, two details agents check in Parkinson rentals. Results from our Brisbane jobs:`,
    servicesH2: `Bond cleaning Parkinson: services for family homes and townhouses`,
    services: [
      { slug: 'house-bond-cleaning-brisbane', anchor: 'house bond cleaning', why: 'family homes with an ensuite and carpeted bedrooms' },
      { slug: 'end-of-lease-cleaning-brisbane', anchor: 'end of lease cleaning in Parkinson', why: 'to the exit report' },
      { slug: 'carpet-steam-cleaning-brisbane', anchor: 'carpet cleaning in Parkinson', why: 'included with every full bond clean' },
      { slug: 'oven-cleaning-brisbane', anchor: 'oven and rangehood cleaning', why: 'oven glass and rangehood filters' },
      { slug: 'window-cleaning-brisbane', anchor: 'window and track cleaning', why: 'patio sliding door tracks' },
    ],
    faqs: [
      {
        id: 'pk1',
        q: `How much is a bond clean in Parkinson?`,
        a: `Prices start from $299 for a 1-bedroom unit, and every full bond clean includes a free carpet steam clean. Send photos of each room for an exact quote, and we reply within {replyTime}.`,
      },
      {
        id: 'pk2',
        q: `Do you clean townhouses in Parkinson complexes?`,
        a: `Yes. We work around complex parking and bin rules and clean courtyards and garages as part of the job.`,
      },
      {
        id: 'pk3',
        q: `Do I need to be home for the clean?`,
        a: `No. Leave keys with your agent or in a lockbox and we send a photo report when we finish.`,
      },
      {
        id: 'pk4',
        q: `What if my agent flags something?`,
        a: `Send us the exit report within {guaranteeDays} and we'll come back and re-clean the flagged items free.`,
      },
    ],
    nearbyIntro: `Moving from Parkinson toward Calamvale or Algester? We also clean these nearby suburbs:`,
    cta: {
      h2: `Moving out of Parkinson? Get your quote today`,
      p: `WhatsApp photos of your Parkinson rental and get a clear quote from your photos.`,
    },
    realJob: null,
  },
  {
    slug: 'calamvale',
    tier: 2,
    persona: 'Students and young families renting houses, townhouses and units around Calamvale shops and District Park',
    intro: `<p>Moving out of a rental in Calamvale? Bond Cleaning Brisbane Co does end of lease cleaning across Calamvale, from family homes near Calamvale District Park to units and townhouses close to the shops. Every full bond clean includes a free carpet steam clean, a same-day photo report for your property manager, and a free re-clean if anything is flagged ({reclean}).</p>`,
    local: {
      h2: `End of lease cleaning in Calamvale: busy rentals near the shops`,
      paras: [
        `Calamvale is one of the busiest rental suburbs on Brisbane's Southside, with a mix of family homes, townhouses and newer units around the shopping centres and Calamvale District Park. Many tenants are students and young families, so moves happen all year round, and especially in December.`,
        `Agents here see a lot of vacate inspections and know exactly what to check: oven door glass, rangehood filters, shower screens, window tracks and carpets. Townhouses add garages and small courtyards, and units add balcony glass and tracks. We clean to the condition in your entry report and photograph every room.`,
      ],
    },
    access: {
      h3: `Units, townhouses and homes near the shops`,
      html: `<p>Calamvale units near the shops can have visitor-parking rules, so tell us where to park. Townhouses add garages and small courtyards, and family homes near District Park usually have a driveway. If keys are with your agent or in a lockbox, send those details with your photos.</p>`,
    },
    checks: {
      h3: `What Calamvale property managers check first`,
      html: `<p>Agents walking a Calamvale rental know the spots that show daily use. These are the items that come up most, and we photograph each one for your report:</p>`,
      items: [
        `Oven door glass: the first thing most agents open`,
        `Shower screens: soap scum and water spots are removed and the glass polished`,
        `Balcony glass and tracks: units near busy roads collect fine dust`,
        `Carpets: bedrooms are usually carpeted, and steam cleaning is included free`,
        `Walls and doors: marks around switches and door handles are spot cleaned carefully`,
      ],
    },
    extra: {
      h2: `Oven glass, shower screens and balcony tracks in Calamvale`,
      html: `<p>Oven door glass is the first thing most Calamvale agents open. We clean between the glass where the door allows, and wipe rangehood filters. Shower screens get soap scum and water spots removed, then the glass is polished.</p>
<p>Units near busy roads collect fine dust on balcony glass and tracks. We clean the glass, frames and tracks. Bedroom carpets are steam cleaned with every full bond clean. Marks around switches and door handles are spot cleaned carefully.</p>
<p>Townhouse garages and small courtyards are included when they are in your lease. If your agent flags anything after the clean, book the free re-clean from your quote. See also our <a href="/apartment-bond-cleaning-brisbane/">apartment bond cleaning</a> and <a href="/end-of-lease-cleaning-brisbane/">end of lease cleaning</a> pages.</p>`,
    },
    photos: ['showerScreen', 'aptBathroom'],
    photoIntro: `A shower screen and an apartment bathroom, two details agents check in Calamvale rentals. Results from our Brisbane jobs:`,
    servicesH2: `Bond cleaning Calamvale: services for houses, units and townhouses`,
    services: [
      { slug: 'apartment-bond-cleaning-brisbane', anchor: 'apartment bond cleaning', why: 'units near the shops with balcony glass' },
      { slug: 'end-of-lease-cleaning-brisbane', anchor: 'end of lease cleaning in Calamvale', why: 'to the exit report' },
      { slug: 'carpet-steam-cleaning-brisbane', anchor: 'carpet cleaning in Calamvale', why: 'included with every full bond clean' },
      { slug: 'oven-cleaning-brisbane', anchor: 'oven and rangehood cleaning', why: 'oven door glass' },
      { slug: 'window-cleaning-brisbane', anchor: 'window and track cleaning', why: 'balcony glass and tracks' },
    ],
    faqs: [
      {
        id: 'cv1',
        q: `How much is a bond clean in Calamvale?`,
        a: `Prices start from $299 for a 1-bedroom unit, and every full bond clean includes a free carpet steam clean. Send photos of each room for an exact quote, and we reply within {replyTime}.`,
      },
      {
        id: 'cv2',
        q: `Do you clean units and townhouses in Calamvale?`,
        a: `Yes, units, townhouses and houses across Calamvale. Send photos of each room for a clear quote.`,
      },
      {
        id: 'cv3',
        q: `Do I need to be home for the clean?`,
        a: `No. Leave keys with your agent or in a lockbox and we send a photo report when we finish.`,
      },
      {
        id: 'cv4',
        q: `What if my agent flags something?`,
        a: `Send us the exit report within {guaranteeDays} and we'll come back and re-clean the flagged items free.`,
      },
    ],
    nearbyIntro: `Moving from Calamvale toward Parkinson or Algester? We also clean these nearby suburbs:`,
    cta: {
      h2: `Moving out of Calamvale? Get your quote today`,
      p: `WhatsApp photos of your Calamvale rental and get a clear quote from your photos.`,
    },
    realJob: null,
  },
  {
    slug: 'algester',
    tier: 2,
    persona: 'Renters in established Algester brick homes and townhouses near Algester Road',
    intro: `<p>Moving out of a rental in Algester? Bond Cleaning Brisbane Co does end of lease cleaning across Algester, from established brick homes in the quiet streets to townhouses near Algester Road. Every full bond clean includes a free carpet steam clean, a same-day photo report for your property manager, and a free re-clean if anything is flagged ({reclean}).</p>`,
    local: {
      h2: `End of lease cleaning in Algester: established homes near the creek`,
      paras: [
        `Algester is an established Southside suburb, with many lowset brick homes built from the 1980s, plus townhouses closer to Algester Road. Oxley Creek and the parklands along its edge make it green and leafy, and a good share of homes are rented.`,
        `Established homes often have original kitchens and bathrooms, which means grease in older rangehoods and cupboard hinges, dark grout lines and years of dust in aluminium window tracks. Leafy streets also bring leaves into screens and cobwebs under eaves. We spend the time where Algester agents look first.`,
      ],
    },
    access: {
      h3: `Established streets, driveways and leafy screens`,
      html: `<p>Most Algester brick homes have a driveway for the carpet machine. Townhouses closer to Algester Road can have visitor-parking rules, so tell us where to park. If keys are with your agent or in a lockbox, send those details with your photos. Leafy streets mean extra time for screens, tracks and entries.</p>`,
    },
    checks: {
      h3: `What Algester property managers check first`,
      html: `<p>Agents walking an established Algester rental look at older kitchens, bathrooms and tracks. These are the items that come up most, and we photograph each one for your report:</p>`,
      items: [
        `Grout and tiles: older bathrooms show dark grout lines`,
        `Rangehood and cupboards: older kitchens hold grease in filters and on cupboard doors`,
        `Window tracks and screens: aluminium tracks and fly screens collect dust and leaves`,
        `Cobwebs: leafy streets mean webs around eaves and lights`,
        `Carpets: steam cleaning is included free with every full bond clean`,
      ],
    },
    extra: {
      h2: `Grout, older rangehoods and leafy screens in Algester homes`,
      html: `<p>Older Algester bathrooms show dark grout lines. We scrub the grout and check it again once it is dry. Older kitchens hold grease in rangehood filters, on cupboard doors and around the hinges, so we degrease those by hand.</p>
<p>Aluminium tracks and fly screens collect dust and leaves from the leafy streets. We clean both. Cobwebs around eaves and lights are removed where we can reach them safely. Bedroom carpets are steam cleaned with every full bond clean.</p>
<p>If your agent flags anything after the clean, book the free re-clean from your quote. See also our <a href="/house-bond-cleaning-brisbane/">house bond cleaning</a> and <a href="/end-of-lease-cleaning-brisbane/">end of lease cleaning</a> pages.</p>`,
    },
    photos: ['kitchenSink', 'bathtub'],
    photoIntro: `A kitchen sink and a bathtub, two details agents check in Algester rentals. Results from our Brisbane jobs:`,
    servicesH2: `Bond cleaning Algester: services for established homes`,
    services: [
      { slug: 'house-bond-cleaning-brisbane', anchor: 'house bond cleaning', why: 'established brick homes' },
      { slug: 'end-of-lease-cleaning-brisbane', anchor: 'end of lease cleaning in Algester', why: 'to the exit report' },
      { slug: 'carpet-steam-cleaning-brisbane', anchor: 'carpet cleaning in Algester', why: 'included with every full bond clean' },
      { slug: 'oven-cleaning-brisbane', anchor: 'oven and rangehood cleaning', why: 'older rangehoods and cupboards' },
      { slug: 'window-cleaning-brisbane', anchor: 'window and track cleaning', why: 'aluminium tracks and fly screens' },
    ],
    faqs: [
      {
        id: 'ag1',
        q: `How much is a bond clean in Algester?`,
        a: `Prices start from $299 for a 1-bedroom unit, and every full bond clean includes a free carpet steam clean. Send photos of each room for an exact quote, and we reply within {replyTime}.`,
      },
      {
        id: 'ag2',
        q: `Do you clean older homes in Algester?`,
        a: `Yes. Most of the Algester homes we clean are established brick houses, and we price from your photos so the quote fits the job.`,
      },
      {
        id: 'ag3',
        q: `Do I need to be home for the clean?`,
        a: `No. Leave keys with your agent or in a lockbox and we send a photo report when we finish.`,
      },
      {
        id: 'ag4',
        q: `What if my agent flags something?`,
        a: `Send us the exit report within {guaranteeDays} and we'll come back and re-clean the flagged items free.`,
      },
    ],
    nearbyIntro: `Moving from Algester toward Parkinson or Calamvale? We also clean these nearby suburbs:`,
    cta: {
      h2: `Moving out of Algester? Get your quote today`,
      p: `WhatsApp photos of your Algester rental and get a clear quote from your photos.`,
    },
    realJob: null,
  },
];
