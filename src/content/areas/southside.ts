import type { AreaContent } from '../../lib/types';

// Southside suburb pages from the Southside Master Brief. Wave 1 plus the six remaining Wave 2 suburbs.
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
    nearbyIntro: `Moving from Parkinson toward Calamvale, Algester, Drewvale or Pallara? We also clean these nearby suburbs:`,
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
    nearbyIntro: `Moving from Calamvale toward Parkinson, Drewvale, Sunnybank Hills or Algester? We also clean these nearby suburbs:`,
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
    nearbyIntro: `Moving from Algester toward Parkinson, Calamvale, Pallara or Sunnybank Hills? We also clean these nearby suburbs:`,
    cta: {
      h2: `Moving out of Algester? Get your quote today`,
      p: `WhatsApp photos of your Algester rental and get a clear quote from your photos.`,
    },
    realJob: null,
  },
  {
    slug: 'drewvale',
    tier: 2,
    persona: 'Families renting larger, newer homes in Drewvale estates near the Logan Motorway',
    intro: `<p>Moving out of a rental in Drewvale? Bond Cleaning Brisbane Co does end of lease cleaning across Drewvale, from larger family homes in the estates to the newer houses near the Logan Motorway. Every full bond clean includes a free carpet steam clean, a same-day photo report for your property manager, and a free re-clean if anything is flagged ({reclean}).</p>`,
    local: {
      h2: `End of lease cleaning in Drewvale: larger, newer family homes`,
      paras: [
        `Drewvale is mostly newer family estates, with bigger homes on generous blocks, often with two living areas, a double garage and an alfresco. Many are owned by investors and rented to families, and owners usually expect them back close to the condition they were leased in.`,
        `Bigger and newer homes need the right finish more than heavy scrubbing: stone benchtops without water marks, glass cooktops without smears, frameless shower screens without spots, and large tiled floors without streaks. We quote from your photos so the price reflects the real size of the home.`,
      ],
    },
    access: {
      h3: `Estate homes, driveways and alfresco areas`,
      html: `<p>Drewvale family homes usually have a driveway for the carpet machine, a double garage and an alfresco the agent will walk. Tell us about gated entries or estate parking if that applies to your street. If keys are with your agent or in a lockbox, send those details with your photos and your handover date.</p>`,
    },
    checks: {
      h3: `What Drewvale property managers check first`,
      html: `<p>Agents walking a larger Drewvale home look at finishes that show marks and streaks. These are the items that come up most, and we photograph each one for your report:</p>`,
      items: [
        `Stone benchtops: stone shows water marks and streaks, so we clean and dry it properly`,
        `Glass cooktops: modern cooktops show every smear, so we clean and polish them streak-free`,
        `Large tiled floors: big tiled areas show streaks, so we mop and dry them properly`,
        `Alfresco and garage: agents walk outside too, so we sweep the alfresco and spot clean the garage`,
        `Carpets in every bedroom: steam cleaning is included free`,
      ],
    },
    extra: {
      h2: `Stone benches, glass cooktops and alfresco areas in Drewvale`,
      html: `<p>Stone benchtops in Drewvale homes show water marks and streaks. We clean the stone and dry it so the finish stays even. Glass cooktops are cleaned and polished streak-free.</p>
<p>Large tiled floors are mopped and dried so the tiles do not streak. Frameless shower screens are cleaned of spots. Bedroom carpets are steam cleaned with every full bond clean.</p>
<p>The alfresco is swept and the garage is spot cleaned, because agents walk outside as well as through the house. If your agent flags anything after the clean, book the free re-clean from your quote. See also our <a href="/house-bond-cleaning-brisbane/">house bond cleaning</a> and <a href="/end-of-lease-cleaning-brisbane/">end of lease cleaning</a> pages.</p>`,
    },
    photos: ['timberFloor', 'ensuite'],
    photoIntro: `A timber floor and an ensuite bathroom, two details agents check in larger family homes. Results from our Brisbane jobs:`,
    servicesH2: `Bond cleaning Drewvale: services for larger family homes`,
    services: [
      { slug: 'house-bond-cleaning-brisbane', anchor: 'house bond cleaning', why: 'larger homes with two living areas and an alfresco' },
      { slug: 'end-of-lease-cleaning-brisbane', anchor: 'end of lease cleaning in Drewvale', why: 'to the exit report' },
      { slug: 'carpet-steam-cleaning-brisbane', anchor: 'carpet cleaning in Drewvale', why: 'included with every full bond clean' },
      { slug: 'oven-cleaning-brisbane', anchor: 'oven and rangehood cleaning', why: 'glass cooktops and kitchen finishes' },
      { slug: 'window-cleaning-brisbane', anchor: 'window and track cleaning', why: 'large windows and sliding doors' },
    ],
    faqs: [
      {
        id: 'dv1',
        q: `How much is a bond clean in Drewvale?`,
        a: `Prices start from $299 for a 1-bedroom unit, and every full bond clean includes a free carpet steam clean. Send photos of each room for an exact quote, and we reply within {replyTime}.`,
      },
      {
        id: 'dv2',
        q: `Do you clean 4 and 5 bedroom homes in Drewvale?`,
        a: `Yes. Send photos of each room and we'll give you one clear quote for the whole house.`,
      },
      {
        id: 'dv3',
        q: `Do I need to be home for the clean?`,
        a: `No. Leave keys with your agent or in a lockbox and we send a photo report when we finish.`,
      },
      {
        id: 'dv4',
        q: `What if my agent flags something?`,
        a: `Send us the exit report within {guaranteeDays} and we'll come back and re-clean the flagged items free.`,
      },
    ],
    nearbyIntro: `Moving from Drewvale toward Calamvale, Parkinson or Algester? We also clean these nearby suburbs:`,
    cta: {
      h2: `Moving out of Drewvale? Get your quote today`,
      p: `WhatsApp photos of your Drewvale rental and get a clear quote from your photos.`,
    },
    realJob: null,
  },
  {
    slug: 'sunnybank-hills',
    tier: 2,
    persona: 'Students and young professionals renting units, townhouses and family homes around Sunnybank Hills shops',
    intro: `<p>Moving out of a rental in Sunnybank Hills? Bond Cleaning Brisbane Co does end of lease cleaning across Sunnybank Hills, from units and townhouses near the shopping centre to family homes in the streets around it. Every full bond clean includes a free carpet steam clean, a same-day photo report for your property manager, and a free re-clean if anything is flagged ({reclean}).</p>`,
    local: {
      h2: `End of lease cleaning in Sunnybank Hills: units, townhouses and family homes`,
      paras: [
        `Sunnybank Hills is one of the Southside's busiest rental areas, with a large mix of units, townhouses and family homes around the shopping centre and along the main roads. Many tenants are students and young professionals, and kitchens in rentals here often get heavy use.`,
        `Heavy-use kitchens mean grease on the cooktop, rangehood, splashback and cupboard fronts, which is where agents look first. In units, the balcony, exhaust fans and built-in wardrobes come next. We focus the time on the kitchen and bathrooms, then work through every room to the agent's checklist.`,
      ],
    },
    access: {
      h3: `Units near the shops, townhouses and family streets`,
      html: `<p>Units and townhouses near the Sunnybank Hills shopping centre can have visitor-parking rules, so tell us where to park. Family homes in the surrounding streets usually have a driveway. If keys are with your agent or in a lockbox, send those details with your photos.</p>`,
    },
    checks: {
      h3: `What Sunnybank Hills property managers check first`,
      html: `<p>Agents walking a Sunnybank Hills rental start in the kitchen, then check fans, robes and carpets. These are the items that come up most, and we photograph each one for your report:</p>`,
      items: [
        `Cooktop and rangehood: heavy cooking leaves grease on burners, filters and the canopy, so we degrease them by hand`,
        `Splashback and cupboards: grease spreads to tiles and cupboard fronts, so we clean both`,
        `Exhaust fans: bathroom and laundry fans clog with dust, so we clean the covers`,
        `Wardrobes: built-in robes are checked inside, so we wipe shelves, rails and tracks`,
        `Carpets: steam cleaning is included free`,
      ],
    },
    extra: {
      h2: `Heavy-use kitchens, exhaust fans and wardrobes in Sunnybank Hills`,
      html: `<p>Cooktops and rangehoods in Sunnybank Hills rentals collect grease from daily cooking. We degrease burners, filters and the canopy by hand. Splashback tiles and cupboard fronts are cleaned where that grease has spread.</p>
<p>Bathroom and laundry exhaust fan covers are wiped clean. Built-in wardrobes are wiped inside, including shelves, rails and tracks. Bedroom carpets are steam cleaned with every full bond clean.</p>
<p>Unit balconies are included when they are part of the lease. If your agent flags anything after the clean, book the free re-clean from your quote. See also our <a href="/apartment-bond-cleaning-brisbane/">apartment bond cleaning</a> and <a href="/end-of-lease-cleaning-brisbane/">end of lease cleaning</a> pages.</p>`,
    },
    photos: ['oven', 'aptBathroom'],
    photoIntro: `An oven and an apartment bathroom, two details agents check in busy rental homes. Results from our Brisbane jobs:`,
    servicesH2: `Bond cleaning Sunnybank Hills: services for units, townhouses and homes`,
    services: [
      { slug: 'apartment-bond-cleaning-brisbane', anchor: 'apartment bond cleaning', why: 'units near the shopping centre' },
      { slug: 'end-of-lease-cleaning-brisbane', anchor: 'end of lease cleaning in Sunnybank Hills', why: 'to the exit report' },
      { slug: 'carpet-steam-cleaning-brisbane', anchor: 'carpet cleaning in Sunnybank Hills', why: 'included with every full bond clean' },
      { slug: 'oven-cleaning-brisbane', anchor: 'oven and rangehood cleaning', why: 'heavy-use cooktops and rangehoods' },
      { slug: 'window-cleaning-brisbane', anchor: 'window and track cleaning', why: 'unit windows and balcony tracks' },
    ],
    faqs: [
      {
        id: 'sh1',
        q: `How much is a bond clean in Sunnybank Hills?`,
        a: `Prices start from $299 for a 1-bedroom unit, and every full bond clean includes a free carpet steam clean. Send photos of each room for an exact quote, and we reply within {replyTime}.`,
      },
      {
        id: 'sh2',
        q: `Can you handle a heavy-use kitchen?`,
        a: `Yes. Kitchens are where we spend the most time. Send a photo of the oven and cooktop with your quote request.`,
      },
      {
        id: 'sh3',
        q: `Do I need to be home for the clean?`,
        a: `No. Leave keys with your agent or in a lockbox and we send a photo report when we finish.`,
      },
      {
        id: 'sh4',
        q: `What if my agent flags something?`,
        a: `Send us the exit report within {guaranteeDays} and we'll come back and re-clean the flagged items free.`,
      },
    ],
    nearbyIntro: `Moving from Sunnybank Hills toward Calamvale, Algester or Parkinson? We also clean these nearby suburbs:`,
    cta: {
      h2: `Moving out of Sunnybank Hills? Get your quote today`,
      p: `WhatsApp photos of your Sunnybank Hills rental and get a clear quote from your photos.`,
    },
    realJob: null,
  },
  {
    slug: 'pallara',
    tier: 2,
    persona: 'Renters in near-new Pallara estate homes and townhouses, often on a first or second lease',
    intro: `<p>Moving out of a rental in Pallara? Bond Cleaning Brisbane Co does end of lease cleaning across Pallara's newer estates on Brisbane's Southside. Every full bond clean includes a free carpet steam clean, a same-day photo report for your property manager, and a free re-clean if anything is flagged ({reclean}).</p>`,
    local: {
      h2: `End of lease cleaning in Pallara: brand-new estates`,
      paras: [
        `Pallara has grown quickly from open land into new housing estates, so most rentals are near-new homes and townhouses, often on their first or second tenant. Owners expect them back looking new, and agents check closely for marks on fresh paint and dust in new fittings.`,
        `With building still going on nearby, construction dust finds its way into window tracks, sills, air conditioning vents and garages. We clean that fine dust out properly, look after new finishes carefully, and photograph every room for your agent.`,
      ],
    },
    access: {
      h3: `New estates, fresh finishes and nearby building work`,
      html: `<p>Pallara estate homes and townhouses usually have a driveway or a set garage space. Tell us if the street still has building access rules or limited visitor parking. If keys are with your agent or in a lockbox, send those details with your photos. New finishes need a careful clean rather than harsh scrubbing.</p>`,
    },
    checks: {
      h3: `What Pallara property managers check first`,
      html: `<p>Agents walking a near-new Pallara rental look for dust, marks and the condition of new fittings. These are the items that come up most, and we photograph each one for your report:</p>`,
      items: [
        `Construction dust: nearby building sites leave fine dust on sills and in tracks, so we vacuum and wipe it`,
        `Air conditioning vents: new split systems and ducted vents collect dust, so we wipe covers and vents`,
        `Walls and paint: fresh paint shows marks, so we spot clean without damaging the finish`,
        `New appliances: near-new ovens and cooktops are checked closely, so we clean them carefully`,
        `Garage floor: dust and dirt from new estates gets into garages, so we sweep and spot clean`,
      ],
    },
    extra: {
      h2: `Construction dust, fresh paint and new appliances in Pallara`,
      html: `<p>Fine dust from nearby building work settles on sills and in window tracks. We vacuum and wipe it out. New split-system covers and ducted vents are wiped as well.</p>
<p>Fresh paint shows marks, so walls are spot cleaned without damaging the finish. Near-new ovens and cooktops are cleaned carefully. Garage floors are swept and spot cleaned where estate dust has collected.</p>
<p>Bedroom carpets are steam cleaned with every full bond clean. If your agent flags anything after the clean, book the free re-clean from your quote. See also our <a href="/house-bond-cleaning-brisbane/">house bond cleaning</a> and <a href="/carpet-steam-cleaning-brisbane/">carpet steam cleaning</a> pages.</p>`,
    },
    photos: ['showerScreen', 'bedroomCarpet'],
    photoIntro: `A shower screen and a bedroom carpet, two details agents check in near-new rentals. Results from our Brisbane jobs:`,
    servicesH2: `Bond cleaning Pallara: services for near-new estate homes`,
    services: [
      { slug: 'house-bond-cleaning-brisbane', anchor: 'house bond cleaning', why: 'near-new estate homes and townhouses' },
      { slug: 'end-of-lease-cleaning-brisbane', anchor: 'end of lease cleaning in Pallara', why: 'to the exit report' },
      { slug: 'carpet-steam-cleaning-brisbane', anchor: 'carpet cleaning in Pallara', why: 'included with every full bond clean' },
      { slug: 'oven-cleaning-brisbane', anchor: 'oven and rangehood cleaning', why: 'near-new ovens and cooktops' },
      { slug: 'window-cleaning-brisbane', anchor: 'window and track cleaning', why: 'construction dust on sills and tracks' },
    ],
    faqs: [
      {
        id: 'pl1',
        q: `How much is a bond clean in Pallara?`,
        a: `Prices start from $299 for a 1-bedroom unit, and every full bond clean includes a free carpet steam clean. Send photos of each room for an exact quote, and we reply within {replyTime}.`,
      },
      {
        id: 'pl2',
        q: `My rental is almost new. Do I still need a bond clean?`,
        a: `Yes. Agents usually expect a newer home back in near-new condition, so a full clean matters even more.`,
      },
      {
        id: 'pl3',
        q: `Do I need to be home for the clean?`,
        a: `No. Leave keys with your agent or in a lockbox and we send a photo report when we finish.`,
      },
      {
        id: 'pl4',
        q: `What if my agent flags something?`,
        a: `Send us the exit report within {guaranteeDays} and we'll come back and re-clean the flagged items free.`,
      },
    ],
    nearbyIntro: `Moving from Pallara toward Parkinson, Algester or Calamvale? We also clean these nearby suburbs:`,
    cta: {
      h2: `Moving out of Pallara? Get your quote today`,
      p: `WhatsApp photos of your Pallara rental and get a clear quote from your photos.`,
    },
    realJob: null,
  },
  {
    slug: 'browns-plains',
    tier: 2,
    persona: 'Renters moving out of units, duplexes, townhouses and family homes around Grand Plaza and the Browns Plains bus interchange',
    intro: `<p>Moving out of a rental in Browns Plains? Bond Cleaning Brisbane Co does end of lease cleaning across Browns Plains, from units and townhouses near the shopping centre to family homes in the streets around it. Every full bond clean includes a free carpet steam clean, a same-day photo report for your property manager, and a free re-clean if anything is flagged ({reclean}).</p>`,
    local: {
      h2: `End of lease cleaning in Browns Plains: a busy rental hub`,
      paras: [
        `Browns Plains is one of the busiest rental areas on the Brisbane–Logan border, built around the Grand Plaza shopping centre and the bus interchange. There's a wide mix of rentals: older lowset homes, duplexes, townhouse complexes and newer units, with tenants moving in and out all year.`,
        `With so many rentals, property managers here run a lot of exit inspections and know the usual problem spots: grease behind oven door glass, soap scum on shower screens, dust in window tracks and marks on walls. We focus on those first, then work through every room to the condition in your entry report.`,
      ],
    },
    access: {
      h3: `Grand Plaza units, duplexes and family streets`,
      html: `<p>Units and townhouses near Grand Plaza and the bus interchange can have visitor-parking rules, so tell us where to park. Duplexes and family homes in the surrounding streets usually have a driveway. If keys are with your agent or in a lockbox, send those details with your photos and your handover date.</p>`,
    },
    checks: {
      h3: `What Browns Plains property managers check first`,
      html: `<p>Agents walking a Browns Plains rental look at the oven, screens, tracks and walls. These are the items that come up most, and we photograph each one for your report:</p>`,
      items: [
        `Oven door glass: the first thing agents open, so we clean racks, trays, walls and door glass`,
        `Shower screens: soap scum and water spots are removed and the glass polished`,
        `Window tracks: dust and grit collect in older aluminium tracks, so we vacuum and wipe them dry`,
        `Walls and doors: marks around switches and handles are spot cleaned carefully`,
        `Carpets: steam cleaning is included free with every full bond clean`,
      ],
    },
    extra: {
      h2: `Oven glass, shower screens and older tracks in Browns Plains`,
      html: `<p>Oven door glass is the first thing Browns Plains agents open. We clean the racks, trays, oven walls and the glass. Shower screens get soap scum and water spots removed, then the glass is polished.</p>
<p>Older aluminium window tracks collect dust and grit. We vacuum and wipe them dry. Marks around switches and door handles are spot cleaned carefully. Bedroom carpets are steam cleaned with every full bond clean.</p>
<p>Duplexes and townhouses are cleaned room by room to the same checklist as houses. If your agent flags anything after the clean, book the free re-clean from your quote. See also our <a href="/apartment-bond-cleaning-brisbane/">apartment bond cleaning</a> and <a href="/end-of-lease-cleaning-brisbane/">end of lease cleaning</a> pages.</p>`,
    },
    photos: ['oven', 'showerScreen'],
    photoIntro: `An oven and a shower screen, two details agents check in Browns Plains rentals. Results from our Brisbane jobs:`,
    servicesH2: `Bond cleaning Browns Plains: services for units, duplexes and homes`,
    services: [
      { slug: 'apartment-bond-cleaning-brisbane', anchor: 'apartment bond cleaning', why: 'units and townhouses near Grand Plaza' },
      { slug: 'end-of-lease-cleaning-brisbane', anchor: 'end of lease cleaning in Browns Plains', why: 'to the exit report' },
      { slug: 'carpet-steam-cleaning-brisbane', anchor: 'carpet cleaning in Browns Plains', why: 'included with every full bond clean' },
      { slug: 'oven-cleaning-brisbane', anchor: 'oven and rangehood cleaning', why: 'oven door glass, racks and trays' },
      { slug: 'window-cleaning-brisbane', anchor: 'window and track cleaning', why: 'older aluminium window tracks' },
    ],
    faqs: [
      {
        id: 'bp1',
        q: `How much is a bond clean in Browns Plains?`,
        a: `Prices start from $299 for a 1-bedroom unit, and every full bond clean includes a free carpet steam clean. Send photos of each room for an exact quote, and we reply within {replyTime}.`,
      },
      {
        id: 'bp2',
        q: `Do you clean duplexes and townhouses in Browns Plains?`,
        a: `Yes, duplexes, townhouses, units and houses. Send photos of each room for a clear quote.`,
      },
      {
        id: 'bp3',
        q: `Do I need to be home for the clean?`,
        a: `No. Leave keys with your agent or in a lockbox and we send a photo report when we finish.`,
      },
      {
        id: 'bp4',
        q: `What if my agent flags something?`,
        a: `Send us the exit report within {guaranteeDays} and we'll come back and re-clean the flagged items free.`,
      },
    ],
    nearbyIntro: `Moving from Browns Plains toward Regents Park, Park Ridge, Calamvale or Drewvale? We also clean these nearby suburbs:`,
    cta: {
      h2: `Moving out of Browns Plains? Get your quote today`,
      p: `WhatsApp photos of your Browns Plains rental and get a clear quote from your photos.`,
    },
    realJob: null,
  },
  {
    slug: 'regents-park',
    tier: 2,
    persona: 'Families renting established brick homes on the quiet streets of Regents Park, next to Browns Plains',
    intro: `<p>Moving out of a rental in Regents Park? Bond Cleaning Brisbane Co does end of lease cleaning across Regents Park's quiet family streets, from established brick homes to newer houses near the parks. Every full bond clean includes a free carpet steam clean, a same-day photo report for your property manager, and a free re-clean if anything is flagged ({reclean}).</p>`,
    local: {
      h2: `End of lease cleaning in Regents Park: established family homes`,
      paras: [
        `Regents Park is a quiet, established family suburb next to Browns Plains, with mostly lowset brick homes from the 1980s and 90s on decent-sized blocks. Rentals are usually three or four bedroom houses with a garage and a backyard.`,
        `Homes this age often have original kitchens and bathrooms, which hold grease in rangehoods and cupboard hinges and show dark grout lines in showers. Family homes also mean more carpet, more windows and outdoor areas the agent will walk through. We quote from your photos so the price fits the house.`,
      ],
    },
    access: {
      h3: `Family blocks, garages and backyards`,
      html: `<p>Most Regents Park family homes have a driveway for the carpet machine, a garage and a backyard the agent will walk. Tell us if access is through a side gate. If keys are with your agent or in a lockbox, send those details with your photos and your handover date.</p>`,
    },
    checks: {
      h3: `What Regents Park property managers check first`,
      html: `<p>Agents walking an established Regents Park home look at original kitchens, bathrooms, carpets and outdoor areas. These are the items that come up most, and we photograph each one for your report:</p>`,
      items: [
        `Rangehood and cupboards: older kitchens hold grease in filters and on cupboard doors, so we degrease both`,
        `Grout and tiles: original bathrooms show dark grout lines, so we scrub grout and re-check it dry`,
        `Carpets in every bedroom: steam cleaning is included free`,
        `Windows and screens: family homes have more windows, so we clean glass, sills, tracks and screens`,
        `Garage and patio: agents walk outside too, so we sweep the patio and spot clean the garage`,
      ],
    },
    extra: {
      h2: `Original kitchens, dark grout and family-home windows in Regents Park`,
      html: `<p>Older Regents Park kitchens hold grease in rangehood filters, on cupboard doors and around the hinges. We degrease those by hand. Original bathrooms show dark grout lines, so we scrub the grout and check it again once it is dry.</p>
<p>Family homes have more windows. We clean the glass, sills, tracks and screens. Bedroom carpets are steam cleaned with every full bond clean.</p>
<p>The patio is swept and the garage is spot cleaned, because agents walk outside as well as through the house. If your agent flags anything after the clean, book the free re-clean from your quote. See also our <a href="/house-bond-cleaning-brisbane/">house bond cleaning</a> and <a href="/end-of-lease-cleaning-brisbane/">end of lease cleaning</a> pages.</p>`,
    },
    photos: ['kitchenSink', 'bedroomCarpet'],
    photoIntro: `A kitchen sink and a bedroom carpet, two details agents check in Regents Park family homes. Results from our Brisbane jobs:`,
    servicesH2: `Bond cleaning Regents Park: services for established family homes`,
    services: [
      { slug: 'house-bond-cleaning-brisbane', anchor: 'house bond cleaning', why: 'three and four bedroom brick homes' },
      { slug: 'end-of-lease-cleaning-brisbane', anchor: 'end of lease cleaning in Regents Park', why: 'to the exit report' },
      { slug: 'carpet-steam-cleaning-brisbane', anchor: 'carpet cleaning in Regents Park', why: 'included with every full bond clean' },
      { slug: 'oven-cleaning-brisbane', anchor: 'oven and rangehood cleaning', why: 'older rangehoods and cupboard doors' },
      { slug: 'window-cleaning-brisbane', anchor: 'window and track cleaning', why: 'glass, sills, tracks and screens' },
    ],
    faqs: [
      {
        id: 'rp1',
        q: `How much is a bond clean in Regents Park?`,
        a: `Prices start from $299 for a 1-bedroom unit, and every full bond clean includes a free carpet steam clean. Send photos of each room for an exact quote, and we reply within {replyTime}.`,
      },
      {
        id: 'rp2',
        q: `Do you clean 4 bedroom homes in Regents Park?`,
        a: `Yes. Most Regents Park rentals we quote are family homes. Photos of each room help us give an exact price.`,
      },
      {
        id: 'rp3',
        q: `Do I need to be home for the clean?`,
        a: `No. Leave keys with your agent or in a lockbox and we send a photo report when we finish.`,
      },
      {
        id: 'rp4',
        q: `What if my agent flags something?`,
        a: `Send us the exit report within {guaranteeDays} and we'll come back and re-clean the flagged items free.`,
      },
    ],
    nearbyIntro: `Moving from Regents Park toward Browns Plains, Park Ridge or Drewvale? We also clean these nearby suburbs:`,
    cta: {
      h2: `Moving out of Regents Park? Get your quote today`,
      p: `WhatsApp photos of your Regents Park rental and get a clear quote from your photos.`,
    },
    realJob: null,
  },
  {
    slug: 'park-ridge',
    tier: 2,
    persona: 'Renters in near-new Park Ridge estate homes and older houses on bigger blocks off the Mount Lindesay Highway',
    intro: `<p>Moving out of a rental in Park Ridge? Bond Cleaning Brisbane Co does end of lease cleaning across Park Ridge, from new homes in the growing estates to houses on bigger blocks off the Mount Lindesay Highway. Every full bond clean includes a free carpet steam clean, a same-day photo report for your property manager, and a free re-clean if anything is flagged ({reclean}).</p>`,
    local: {
      h2: `End of lease cleaning in Park Ridge: new estates and bigger blocks`,
      paras: [
        `Park Ridge is changing fast, from semi-rural acreage into new housing estates on the southern edge of Logan. Many rentals are near-new family homes, often on their first or second tenant, while older homes on bigger blocks come with sheds, carports and large outdoor areas.`,
        `New homes need careful finishing rather than heavy scrubbing: glass cooktops without smears, frameless screens without water spots, fresh paint without marks. Nearby building sites also leave fine dust in window tracks, sills and garages. We clean to the condition in your entry report and photograph every room for the agent.`,
      ],
    },
    access: {
      h3: `Estate driveways, sheds and large outdoor areas`,
      html: `<p>Near-new Park Ridge homes usually have a driveway for the carpet machine. Older homes on bigger blocks can have sheds, carports and long driveways, so tell us where to park and which outdoor areas are part of the lease. If keys are with your agent or in a lockbox, send those details with your photos.</p>`,
    },
    checks: {
      h3: `What Park Ridge property managers check first`,
      html: `<p>Agents walking a Park Ridge rental look at new finishes, dust and the garage. These are the items that come up most, and we photograph each one for your report:</p>`,
      items: [
        `Construction dust: nearby building sites leave fine dust on sills and in tracks, so we vacuum and wipe it`,
        `Glass cooktops: modern cooktops show every smear, so we clean and polish them streak-free`,
        `Frameless shower screens: water spots and soap scum are removed and the glass polished`,
        `Walls and paint: fresh paint shows marks, so we spot clean without damaging the finish`,
        `Garage floor: dirt from new estates gets into garages, so we sweep and spot clean`,
      ],
    },
    extra: {
      h2: `Construction dust, glass cooktops and frameless screens in Park Ridge`,
      html: `<p>Fine dust from nearby building work settles on sills and in window tracks. We vacuum and wipe it out. Glass cooktops are cleaned and polished streak-free.</p>
<p>Frameless shower screens get water spots and soap scum removed, then the glass is polished. Fresh paint shows marks, so walls are spot cleaned without damaging the finish. Garage floors are swept and spot cleaned.</p>
<p>Bedroom carpets are steam cleaned with every full bond clean. If your agent flags anything after the clean, book the free re-clean from your quote. See also our <a href="/house-bond-cleaning-brisbane/">house bond cleaning</a> and <a href="/carpet-steam-cleaning-brisbane/">carpet steam cleaning</a> pages.</p>`,
    },
    photos: ['showerScreen', 'timberFloor'],
    photoIntro: `A shower screen and a timber floor, two details agents check in Park Ridge homes. Results from our Brisbane jobs:`,
    servicesH2: `Bond cleaning Park Ridge: services for new estates and bigger blocks`,
    services: [
      { slug: 'house-bond-cleaning-brisbane', anchor: 'house bond cleaning', why: 'near-new family homes and larger blocks' },
      { slug: 'end-of-lease-cleaning-brisbane', anchor: 'end of lease cleaning in Park Ridge', why: 'to the exit report' },
      { slug: 'carpet-steam-cleaning-brisbane', anchor: 'carpet cleaning in Park Ridge', why: 'included with every full bond clean' },
      { slug: 'oven-cleaning-brisbane', anchor: 'oven and rangehood cleaning', why: 'glass cooktops and kitchen finishes' },
      { slug: 'window-cleaning-brisbane', anchor: 'window and track cleaning', why: 'construction dust on sills and tracks' },
    ],
    faqs: [
      {
        id: 'pr1',
        q: `How much is a bond clean in Park Ridge?`,
        a: `Prices start from $299 for a 1-bedroom unit, and every full bond clean includes a free carpet steam clean. Send photos of each room for an exact quote, and we reply within {replyTime}.`,
      },
      {
        id: 'pr2',
        q: `Is Park Ridge too far for you?`,
        a: `No. Park Ridge is inside our service area. Send photos of your rental for a quote.`,
      },
      {
        id: 'pr3',
        q: `Do I need to be home for the clean?`,
        a: `No. Leave keys with your agent or in a lockbox and we send a photo report when we finish.`,
      },
      {
        id: 'pr4',
        q: `What if my agent flags something?`,
        a: `Send us the exit report within {guaranteeDays} and we'll come back and re-clean the flagged items free.`,
      },
    ],
    nearbyIntro: `Moving from Park Ridge toward Browns Plains, Regents Park or Drewvale? We also clean these nearby suburbs:`,
    cta: {
      h2: `Moving out of Park Ridge? Get your quote today`,
      p: `WhatsApp photos of your Park Ridge rental and get a clear quote from your photos.`,
    },
    realJob: null,
  },
  {
    slug: 'acacia-ridge',
    tier: 2,
    persona: 'Renters in older lowset homes off Beaudesert Road and in units and townhouses near the Acacia Ridge shops',
    intro: `<p>Moving out of a rental in Acacia Ridge? Bond Cleaning Brisbane Co does end of lease cleaning across Acacia Ridge, from older lowset homes off Beaudesert Road to units and townhouses near the shops. Every full bond clean includes a free carpet steam clean, a same-day photo report for your property manager, and a free re-clean if anything is flagged ({reclean}).</p>`,
    local: {
      h2: `End of lease cleaning in Acacia Ridge: older homes, busy roads`,
      paras: [
        `Acacia Ridge sits between Coopers Plains, Algester and Archerfield, with a large industrial and freight area on one side and established residential streets on the other. Many rentals are older lowset homes from the 1960s and 70s, along with units and townhouses near Beaudesert Road.`,
        `Older homes and busy roads mean dust: on window sills, in tracks and fly screens, on ceiling fans and across skirting boards. Original kitchens and bathrooms add grease and dark grout. We clean the dust out properly and spend the time where Acacia Ridge agents look first.`,
      ],
    },
    access: {
      h3: `Lowset homes, busy roads and units near the shops`,
      html: `<p>Older Acacia Ridge homes often have a driveway or a carport. Units and townhouses near Beaudesert Road can have street or visitor parking, so tell us where to park. If keys are with your agent or in a lockbox, send those details with your photos and your handover date.</p>`,
    },
    checks: {
      h3: `What Acacia Ridge property managers check first`,
      html: `<p>Agents walking an older Acacia Ridge rental look at dust, fans, ovens, grout and skirting. These are the items that come up most, and we photograph each one for your report:</p>`,
      items: [
        `Dust on sills and tracks: homes near busy roads collect fine dust, so we vacuum and wipe sills, tracks and screens`,
        `Ceiling fans: agents spot dusty fan blades from the doorway, so we wipe them clean`,
        `Older ovens: original ovens hold grease behind the door glass, so we clean it by hand`,
        `Grout and tiles: older bathrooms show dark grout lines, so we scrub them`,
        `Skirting boards: dust lines on skirting are checked in every room, so we wipe them all`,
      ],
    },
    extra: {
      h2: `Road dust, ceiling fans and older ovens in Acacia Ridge`,
      html: `<p>Homes near busy roads collect fine dust on window sills, in tracks and on fly screens. We vacuum and wipe those surfaces. Ceiling fan blades are wiped clean, because agents spot dust from the doorway.</p>
<p>Original ovens hold grease behind the door glass, so we clean it by hand. Older bathrooms show dark grout lines, which we scrub. Dust lines on skirting boards are wiped in every room.</p>
<p>Bedroom carpets are steam cleaned with every full bond clean. If your agent flags anything after the clean, book the free re-clean from your quote. See also our <a href="/house-bond-cleaning-brisbane/">house bond cleaning</a> and <a href="/oven-cleaning-brisbane/">oven cleaning</a> pages.</p>`,
    },
    photos: ['bathtub', 'oven'],
    photoIntro: `A bathtub and an oven, two details agents check in older Acacia Ridge rentals. Results from our Brisbane jobs:`,
    servicesH2: `Bond cleaning Acacia Ridge: services for older homes and units`,
    services: [
      { slug: 'house-bond-cleaning-brisbane', anchor: 'house bond cleaning', why: 'older lowset homes off Beaudesert Road' },
      { slug: 'end-of-lease-cleaning-brisbane', anchor: 'end of lease cleaning in Acacia Ridge', why: 'to the exit report' },
      { slug: 'carpet-steam-cleaning-brisbane', anchor: 'carpet cleaning in Acacia Ridge', why: 'included with every full bond clean' },
      { slug: 'oven-cleaning-brisbane', anchor: 'oven and rangehood cleaning', why: 'grease behind older oven door glass' },
      { slug: 'window-cleaning-brisbane', anchor: 'window and track cleaning', why: 'dust on sills, tracks and fly screens' },
    ],
    faqs: [
      {
        id: 'ar1',
        q: `How much is a bond clean in Acacia Ridge?`,
        a: `Prices start from $299 for a 1-bedroom unit, and every full bond clean includes a free carpet steam clean. Send photos of each room for an exact quote, and we reply within {replyTime}.`,
      },
      {
        id: 'ar2',
        q: `Do you clean older homes in Acacia Ridge?`,
        a: `Yes. Most Acacia Ridge rentals we quote are established homes, and we price from your photos so the quote fits the job.`,
      },
      {
        id: 'ar3',
        q: `Do I need to be home for the clean?`,
        a: `No. Leave keys with your agent or in a lockbox and we send a photo report when we finish.`,
      },
      {
        id: 'ar4',
        q: `What if my agent flags something?`,
        a: `Send us the exit report within {guaranteeDays} and we'll come back and re-clean the flagged items free.`,
      },
    ],
    nearbyIntro: `Moving from Acacia Ridge toward Algester, Sunnybank Hills or Calamvale? We also clean these nearby suburbs:`,
    cta: {
      h2: `Moving out of Acacia Ridge? Get your quote today`,
      p: `WhatsApp photos of your Acacia Ridge rental and get a clear quote from your photos.`,
    },
    realJob: null,
  },
  {
    slug: 'durack',
    tier: 2,
    persona: 'Renters in established Durack family homes and in units and townhouses near Inala and Oxley Creek',
    intro: `<p>Moving out of a rental in Durack? Bond Cleaning Brisbane Co does end of lease cleaning across Durack, from established family homes to the units and townhouses near Inala and Oxley Creek. Every full bond clean includes a free carpet steam clean, a same-day photo report for your property manager, and a free re-clean if anything is flagged ({reclean}).</p>`,
    local: {
      h2: `End of lease cleaning in Durack: established homes near the creek`,
      paras: [
        `Durack is an established suburb in Brisbane's south-west, between Inala, Doolandella and the Oxley Creek parklands. Most homes are lowset family houses, with a growing number of townhouses, and a large share of them are rented.`,
        `Established homes usually need the most time in the kitchen and bathrooms: grease in older rangehoods and on cupboard fronts, dark grout and soap scum in showers, and dust in aluminium window tracks. Homes near the creek can also show mould in bathrooms after humid summers. We treat it and photograph the result for your agent.`,
      ],
    },
    access: {
      h3: `Lowset homes, townhouses and streets near the creek`,
      html: `<p>Most Durack family homes have a driveway. Townhouses and units near Inala can have visitor-parking rules, so tell us where to park. If keys are with your agent or in a lockbox, send those details with your photos and your handover date.</p>`,
    },
    checks: {
      h3: `What Durack property managers check first`,
      html: `<p>Agents walking a Durack rental look at bathrooms, kitchens, tracks and walls. These are the items that come up most, and we photograph each one for your report:</p>`,
      items: [
        `Bathroom mould: humid summers bring mould to grout, silicone and ceilings, so we treat it`,
        `Rangehood and cupboards: grease builds up in filters and on cupboard fronts, so we degrease both`,
        `Window tracks: aluminium tracks collect dust and grit, so we vacuum and wipe them dry`,
        `Carpets: steam cleaning is included free with every full bond clean`,
        `Walls and doors: marks around switches and handles are spot cleaned carefully`,
      ],
    },
    extra: {
      h2: `Bathroom mould, older rangehoods and aluminium tracks in Durack`,
      html: `<p>Humid summers can bring mould to bathroom grout, silicone and ceilings in homes near the creek. We treat it and photograph the result. Older rangehood filters and cupboard fronts are degreased.</p>
<p>Aluminium window tracks collect dust and grit. We vacuum and wipe them dry. Marks around switches and door handles are spot cleaned carefully. Bedroom carpets are steam cleaned with every full bond clean.</p>
<p>Townhouses, units and houses are cleaned to the same exit checklist. If your agent flags anything after the clean, book the free re-clean from your quote. See also our <a href="/house-bond-cleaning-brisbane/">house bond cleaning</a> and <a href="/end-of-lease-cleaning-brisbane/">end of lease cleaning</a> pages.</p>`,
    },
    photos: ['aptBathroom', 'kitchenSink'],
    photoIntro: `An apartment bathroom and a kitchen sink, two details agents check in Durack rentals. Results from our Brisbane jobs:`,
    servicesH2: `Bond cleaning Durack: services for established homes and townhouses`,
    services: [
      { slug: 'house-bond-cleaning-brisbane', anchor: 'house bond cleaning', why: 'lowset family homes near Oxley Creek' },
      { slug: 'end-of-lease-cleaning-brisbane', anchor: 'end of lease cleaning in Durack', why: 'to the exit report' },
      { slug: 'carpet-steam-cleaning-brisbane', anchor: 'carpet cleaning in Durack', why: 'included with every full bond clean' },
      { slug: 'oven-cleaning-brisbane', anchor: 'oven and rangehood cleaning', why: 'older rangehoods and cupboard fronts' },
      { slug: 'window-cleaning-brisbane', anchor: 'window and track cleaning', why: 'aluminium window tracks' },
    ],
    faqs: [
      {
        id: 'du1',
        q: `How much is a bond clean in Durack?`,
        a: `Prices start from $299 for a 1-bedroom unit, and every full bond clean includes a free carpet steam clean. Send photos of each room for an exact quote, and we reply within {replyTime}.`,
      },
      {
        id: 'du2',
        q: `Do you clean townhouses in Durack?`,
        a: `Yes, townhouses, units and houses across Durack, Inala and Doolandella.`,
      },
      {
        id: 'du3',
        q: `Do I need to be home for the clean?`,
        a: `No. Leave keys with your agent or in a lockbox and we send a photo report when we finish.`,
      },
      {
        id: 'du4',
        q: `What if my agent flags something?`,
        a: `Send us the exit report within {guaranteeDays} and we'll come back and re-clean the flagged items free.`,
      },
    ],
    nearbyIntro: `Moving from Durack toward Forest Lake, Pallara or Algester? We also clean these nearby suburbs:`,
    cta: {
      h2: `Moving out of Durack? Get your quote today`,
      p: `WhatsApp photos of your Durack rental and get a clear quote from your photos.`,
    },
    realJob: null,
  },
  {
    slug: 'forest-lake',
    tier: 2,
    persona: 'Families renting homes around the Forest Lake lake and townhouses close to the village shops',
    intro: `<p>Moving out of a rental in Forest Lake? Bond Cleaning Brisbane Co does end of lease cleaning across Forest Lake, from family homes around the lake to townhouses close to the village shops. Every full bond clean includes a free carpet steam clean, a same-day photo report for your property manager, and a free re-clean if anything is flagged ({reclean}).</p>`,
    local: {
      h2: `End of lease cleaning in Forest Lake: family homes around the lake`,
      paras: [
        `Forest Lake is a master-planned suburb built from the 1990s around its lake and parklands, with family homes, townhouses and a busy village shopping centre. It has a large rental market, and homes here are usually three or four bedrooms with a garage and outdoor area.`,
        `Homes from the 1990s and 2000s are at the age where kitchens and bathrooms need real attention at the end of a lease: grease in rangehoods, soap scum on screens, worn grout, and dust on ceiling fans and in tracks. We focus the time where Forest Lake agents look first, then work through every room.`,
      ],
    },
    access: {
      h3: `Family homes, townhouses and the village shops`,
      html: `<p>Forest Lake family homes usually have a driveway, a garage and an outdoor area the agent will walk. Townhouses near the village shops can have visitor-parking rules, so tell us where to park. If keys are with your agent or in a lockbox, send those details with your photos.</p>`,
    },
    checks: {
      h3: `What Forest Lake property managers check first`,
      html: `<p>Agents walking a Forest Lake rental look at kitchens, bathrooms, fans, patio doors and carpets. These are the items that come up most, and we photograph each one for your report:</p>`,
      items: [
        `Rangehood and oven: grease builds up in filters and behind the oven glass, so we clean both by hand`,
        `Shower screens and grout: soap scum and dark grout are cleaned and re-checked dry`,
        `Ceiling fans: family homes have fans in most rooms, so we wipe every blade`,
        `Sliding doors to the patio: glass and tracks are cleaned on both sides`,
        `Carpets in every bedroom: steam cleaning is included free`,
      ],
    },
    extra: {
      h2: `Rangehoods, shower screens and patio doors in Forest Lake`,
      html: `<p>Rangehood filters and the grease behind the oven glass are cleaned by hand. Shower screens and grout get soap scum and dark lines cleaned, then checked again once dry.</p>
<p>Ceiling fans are wiped blade by blade in the rooms that have them. Sliding doors to the patio are cleaned on the glass and in the tracks, on both sides. Bedroom carpets are steam cleaned with every full bond clean.</p>
<p>Townhouses and houses across Forest Lake are cleaned to the same checklist. If your agent flags anything after the clean, book the free re-clean from your quote. See also our <a href="/house-bond-cleaning-brisbane/">house bond cleaning</a> and <a href="/end-of-lease-cleaning-brisbane/">end of lease cleaning</a> pages.</p>`,
    },
    photos: ['ensuite', 'showerScreen'],
    photoIntro: `An ensuite bathroom and a shower screen, two details agents check in Forest Lake homes. Results from our Brisbane jobs:`,
    servicesH2: `Bond cleaning Forest Lake: services for family homes and townhouses`,
    services: [
      { slug: 'house-bond-cleaning-brisbane', anchor: 'house bond cleaning', why: 'three and four bedroom homes around the lake' },
      { slug: 'end-of-lease-cleaning-brisbane', anchor: 'end of lease cleaning in Forest Lake', why: 'to the exit report' },
      { slug: 'carpet-steam-cleaning-brisbane', anchor: 'carpet cleaning in Forest Lake', why: 'included with every full bond clean' },
      { slug: 'oven-cleaning-brisbane', anchor: 'oven and rangehood cleaning', why: 'rangehood filters and oven glass' },
      { slug: 'window-cleaning-brisbane', anchor: 'window and track cleaning', why: 'patio sliding doors and tracks' },
    ],
    faqs: [
      {
        id: 'fl1',
        q: `How much is a bond clean in Forest Lake?`,
        a: `Prices start from $299 for a 1-bedroom unit, and every full bond clean includes a free carpet steam clean. Send photos of each room for an exact quote, and we reply within {replyTime}.`,
      },
      {
        id: 'fl2',
        q: `Do you clean townhouses in Forest Lake?`,
        a: `Yes, townhouses and houses across Forest Lake, Heathwood and Doolandella.`,
      },
      {
        id: 'fl3',
        q: `Do I need to be home for the clean?`,
        a: `No. Leave keys with your agent or in a lockbox and we send a photo report when we finish.`,
      },
      {
        id: 'fl4',
        q: `What if my agent flags something?`,
        a: `Send us the exit report within {guaranteeDays} and we'll come back and re-clean the flagged items free.`,
      },
    ],
    nearbyIntro: `Moving from Forest Lake toward Durack, Pallara or Algester? We also clean these nearby suburbs:`,
    cta: {
      h2: `Moving out of Forest Lake? Get your quote today`,
      p: `WhatsApp photos of your Forest Lake rental and get a clear quote from your photos.`,
    },
    realJob: null,
  },
];
