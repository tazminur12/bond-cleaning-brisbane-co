import type { AreaContent } from '../../lib/types';

// Moreton Bay suburb pages (priority brief Batch 1): tier 2 (ready to book).
export const moretonBay: AreaContent[] = [
  {
    slug: 'kallangur',
    tier: 2,
    persona: 'Renters in older brick homes off Anzac Avenue and townhouse complexes near the train line',
    intro: `<p>Moving out of a rental in Kallangur? Bond Cleaning Brisbane Co does end of lease cleaning across Kallangur and the Moreton Bay suburbs around it, from older brick homes off Anzac Avenue to the newer townhouse complexes near the train line. Every full bond clean includes a free carpet steam clean, a same-day photo report for your property manager, and a free re-clean if anything is flagged ({reclean}).</p>`,
    local: {
      h2: `End of lease cleaning in Kallangur: older homes and busy townhouse complexes`,
      paras: [
        `Kallangur has two very different kinds of rental. Many streets are lined with lowset brick homes from the 1970s and 80s, with original kitchens, tiled bathrooms and aluminium sliding doors. These homes clean up well, but agents look hard at grout lines, oven door glass and the build-up in old window tracks.`,
        `Closer to Anzac Avenue and the Redcliffe Peninsula train line there are more townhouses and units, often in complexes with body corporate rules about bins, car spaces and courtyards. In these, agents check the small things: rangehood filters, the dust on top of split-system air conditioners, courtyard pavers and garage floors.`,
        `Because a tidy brick cottage and a townhouse with a courtyard need different amounts of time, we quote from your photos rather than by bedroom count alone, so you know the price before we arrive.`,
      ],
    },
    access: {
      h3: `Parking, courtyards and complex rules`,
      html: `<p>Most Kallangur houses have a driveway or kerbside parking close to the front door, which makes it easy to bring in the carpet machine. Townhouse complexes near Anzac Avenue and the station can have visitor-parking rules, allocated car spaces and set bin days, so tell us where to park and any courtyard or garage that is part of your lease. If the removalist is still loading, we start inside and work around them.</p>`,
    },
    checks: {
      h3: `What Kallangur property managers check first`,
      html: `<p>Agents walking through Kallangur rentals tend to open the oven first, then check wet areas and tracks. These are the items that come up most, and we photograph each one for your report:</p>`,
      items: [
        `Grout and tiles: older bathrooms show every dark grout line`,
        `Window and door tracks: aluminium tracks collect years of dust`,
        `Air conditioner covers: townhouse split systems collect dust on top`,
        `Courtyards and garages: agents in complexes check pavers and garage floors`,
        `Oven and rangehood: grease behind the oven glass and in filters`,
      ],
    },
    extra: {
      h2: `Grout, tracks and courtyards in Kallangur rentals`,
      html: `<p>Older Kallangur bathrooms show every dark grout line once the water dries. We scrub grout, clean shower screens and tiles, then re-check them dry so the photo report matches what the agent will see. Window and sliding door tracks get the same attention: vacuum, wipe and dry every run, because years of dust in aluminium tracks is a common fail on exit lists.</p>
<p>In townhouse complexes, the outdoor and air-con details matter as much as the kitchen. We wipe split-system covers and vents, sweep and spot-clean courtyard pavers, and sweep garage floors when they are in your lease. Inside, the oven and rangehood still come first: door glass, trays, racks and the filter all get cleaned and photographed.</p>
<p>Carpet steam cleaning is included with every full bond clean. If your agent flags anything after the clean, book the free re-clean from your quote. Read more on our <a href="/end-of-lease-cleaning-brisbane/">end of lease cleaning</a> and <a href="/house-bond-cleaning-brisbane/">house bond cleaning</a> pages.</p>`,
    },
    photos: ['kitchenSink', 'showerScreen'],
    photoIntro: `A kitchen sink and a shower screen, two details agents check in Kallangur rentals. Results from our Brisbane jobs:`,
    servicesH2: `Bond cleaning Kallangur: the services to know`,
    services: [
      { slug: 'end-of-lease-cleaning-brisbane', anchor: 'end of lease cleaning in Kallangur', why: 'houses, units and townhouses' },
      { slug: 'house-bond-cleaning-brisbane', anchor: 'house bond cleaning', why: 'older brick homes' },
      { slug: 'apartment-bond-cleaning-brisbane', anchor: 'unit and townhouse bond cleaning', why: 'complex rules and courtyards' },
      { slug: 'carpet-steam-cleaning-brisbane', anchor: 'carpet cleaning in Kallangur', why: 'included with every full bond clean' },
      { slug: 'oven-cleaning-brisbane', anchor: 'oven cleaning', why: 'door glass and rangehood filters' },
      { slug: 'window-cleaning-brisbane', anchor: 'window and track cleaning', why: 'aluminium tracks and sliding doors' },
    ],
    faqs: [
      {
        id: 'kg1',
        q: `How much is a bond clean in Kallangur?`,
        a: `Prices start from $299 for a 1-bedroom unit, and every full bond clean includes a free carpet steam clean. Send photos of each room for an exact quote, and we reply within {replyTime}.`,
      },
      {
        id: 'kg2',
        q: `Do you clean townhouses in Kallangur complexes?`,
        a: `Yes. We work around complex rules on parking and bins, and clean courtyards and garages as part of the job when they are in your lease.`,
      },
      {
        id: 'kg3',
        q: `Do I need to be home for the clean?`,
        a: `No. Leave keys with your agent or in a lockbox and we send a photo report when we finish.`,
      },
      {
        id: 'kg4',
        q: `What if my agent flags something?`,
        a: `Send us the exit report within {guaranteeDays} and we'll come back and re-clean the flagged items free.`,
      },
    ],
    nearbyIntro: `Moving a short way along Anzac Avenue or the train line? We also clean these neighbouring suburbs:`,
    cta: {
      h2: `Moving out of Kallangur? Get your quote today`,
      p: `WhatsApp photos of your Kallangur rental and get a clear quote from your photos.`,
    },
    realJob: null,
  },
  {
    slug: 'petrie',
    tier: 2,
    persona: 'Students in share houses near campus and families in homes toward the North Pine River',
    intro: `<p>Moving out of a rental in Petrie? Bond Cleaning Brisbane Co does end of lease cleaning across Petrie, from student share houses near the university campus to family homes along the North Pine River. Every full bond clean includes a free carpet steam clean, a same-day photo report for your property manager, and a free re-clean if anything is flagged ({reclean}).</p>`,
    local: {
      h2: `End of lease cleaning in Petrie: students, share houses and family homes`,
      paras: [
        `Petrie has changed since the University of the Sunshine Coast opened its Moreton Bay campus on the old paper mill site. Many rentals around the station and campus are now shared by students, and a share-house bond clean is different: several bedrooms, heavy-use kitchens, and everyone moving out on the same tight date.`,
        `Away from the campus, Petrie is still mostly family homes on bigger blocks near the North Pine River. These usually mean more carpeted bedrooms, a second living area and outdoor areas the agent will walk through.`,
        `We work to one quote for the whole house, so housemates don't have to split the job between different cleaners, and the photo report covers every room for the same proof.`,
      ],
    },
    access: {
      h3: `Share-house move-outs, keys and parking`,
      html: `<p>Student rentals near the campus and station often empty on the same day the next tenants arrive, so lockboxes and agent key pickup are common. Tell us how to get in and which bedrooms are part of the lease. Family homes toward the river usually have a driveway for the carpet machine. If housemates are still packing, we start with empty rooms and finish the kitchen last.</p>`,
    },
    checks: {
      h3: `What Petrie property managers check first`,
      html: `<p>In Petrie share houses and family homes, agents walk every bedroom and open the kitchen hard. These are the items we see most often, and we photograph each one for your report:</p>`,
      items: [
        `Every bedroom: wardrobes, skirting and walls wiped`,
        `Heavy-use kitchens: oven, cooktop and rangehood get the most attention`,
        `Carpets: bedrooms in share houses wear hard; steam cleaning is included free`,
        `Walls and doors: marks around light switches and door handles`,
        `Fridge space and pantry: shelves and behind where we can reach`,
      ],
    },
    extra: {
      h2: `Share-house bedrooms, kitchens and carpets in Petrie`,
      html: `<p>A Petrie share house means several bedrooms to finish, not one. We wipe wardrobes, skirting, switches and walls in every room on the lease, then photograph them so each housemate has the same proof. Marks around light switches and door handles are common in busy houses, and we spot clean them as part of the bond clean.</p>
<p>Shared kitchens build up grease faster. The oven, cooktop and rangehood get the most time: door glass, trays, racks and the filter are cleaned and photographed. Agents also open the pantry and fridge recess, so we clean shelves and wipe behind where we can reach.</p>
<p>Carpet steam cleaning is included with every full bond clean, which matters in share houses where bedroom carpets wear hard. If your agent flags anything after the clean, book the free re-clean from your quote. See also our <a href="/end-of-lease-cleaning-brisbane/">end of lease cleaning</a> and <a href="/carpet-steam-cleaning-brisbane/">carpet steam cleaning</a> pages.</p>`,
    },
    photos: ['bedroomCarpet', 'oven'],
    photoIntro: `A bedroom carpet and an oven, two details agents check in Petrie rentals. Results from our Brisbane jobs:`,
    servicesH2: `Bond cleaning Petrie: services renters book`,
    services: [
      { slug: 'end-of-lease-cleaning-brisbane', anchor: 'end of lease cleaning in Petrie', why: 'share houses and family homes' },
      { slug: 'house-bond-cleaning-brisbane', anchor: 'house bond cleaning', why: 'bigger blocks near the river' },
      { slug: 'carpet-steam-cleaning-brisbane', anchor: 'carpet cleaning in Petrie', why: 'share-house bedrooms' },
      { slug: 'oven-cleaning-brisbane', anchor: 'oven cleaning', why: 'heavy-use shared kitchens' },
      { slug: 'pet-owner-bond-cleaning-brisbane', anchor: 'pet owner bond clean', why: 'pet clauses in family homes' },
    ],
    faqs: [
      {
        id: 'pe1',
        q: `How much is a bond clean in Petrie?`,
        a: `Prices start from $299 for a 1-bedroom unit, and every full bond clean includes a free carpet steam clean. Send photos of each room for an exact quote, and we reply within {replyTime}.`,
      },
      {
        id: 'pe2',
        q: `Can housemates split one bond clean in Petrie?`,
        a: `Yes. We quote the whole house once, and the photo report covers every room so everyone has the same proof.`,
      },
      {
        id: 'pe3',
        q: `Do you clean near the university campus?`,
        a: `Yes, we clean units, townhouses and houses across Petrie, including student rentals near the campus and station.`,
      },
      {
        id: 'pe4',
        q: `What if my agent flags something?`,
        a: `Send us the exit report within {guaranteeDays} and we'll come back and re-clean the flagged items free.`,
      },
    ],
    nearbyIntro: `Moving from Petrie toward North Lakes or Kallangur? We also clean these nearby suburbs:`,
    cta: {
      h2: `Moving out of Petrie? Get your quote today`,
      p: `WhatsApp photos of your Petrie rental and get a clear quote from your photos.`,
    },
    realJob: null,
  },
  {
    slug: 'strathpine',
    tier: 2,
    persona: 'Unit and townhouse renters near the station and shopping centre, and house renters in the quieter streets',
    intro: `<p>Moving out of a rental in Strathpine? Bond Cleaning Brisbane Co does end of lease cleaning across Strathpine, from the unit blocks near the station and shopping centre to the family homes in the quieter streets around them. Every full bond clean includes a free carpet steam clean, a same-day photo report for your property manager, and a free re-clean if anything is flagged ({reclean}).</p>`,
    local: {
      h2: `End of lease cleaning in Strathpine: units by the station, houses around them`,
      paras: [
        `Strathpine is one of the busiest centres in Moreton Bay, with the shopping centre, the train station and council offices all close together. That means a lot of rental units and townhouses within walking distance of the station, and a steady flow of tenants moving in and out.`,
        `Unit bond cleans here are mostly about the details an agent can check in five minutes: balcony glass and tracks, compact ovens, bathroom exhaust fans and the inside of built-in wardrobes. In the houses further from the centre, the list is longer, with more carpet, more windows and outdoor areas.`,
        `A one-bedroom unit near the station and a three-bedroom house a few streets back need different amounts of time, so we quote from your photos and confirm parking before we arrive.`,
      ],
    },
    access: {
      h3: `Station parking, balconies and house driveways`,
      html: `<p>Units and townhouses near Strathpine station and the shopping centre can have tight visitor parking and balcony rules, so send parking details with your photos and we will plan around them. Houses further out usually have a driveway for the carpet machine. If your building has a lockbox or agent key pickup, tell us how to get in when you book.</p>`,
    },
    checks: {
      h3: `What Strathpine property managers check first`,
      html: `<p>In Strathpine units, agents often start on the balcony and kitchen, then check the bathroom fan and robes. These are the items that come up most, and we photograph each one for your report:</p>`,
      items: [
        `Balcony glass and tracks: fine dust from busy roads`,
        `Compact ovens: racks, trays, walls and door glass`,
        `Exhaust fans: bathroom fan covers removed and cleaned where possible`,
        `Wardrobes: shelves, rails and tracks wiped inside`,
        `Light switches and doors: marks around switches and handles spot cleaned`,
      ],
    },
    extra: {
      h2: `Balconies, compact ovens and fans in Strathpine units`,
      html: `<p>Unit balconies near Gympie Road and the station collect fine dust on glass, frames and tracks. We clean the glass and frames, brush out the tracks and dry them so the agent sees a clear finish. Compact ovens are still opened first: racks, trays, walls and door glass get a full clean and a photo in your report.</p>
<p>Bathroom exhaust fans clog with dust in busy blocks. We remove the covers where we can and clean them, then wipe mirrors, screens and grout. Built-in robes are checked inside as well, so shelves, rails and tracks are wiped, and marks around switches and door handles are spot cleaned.</p>
<p>Carpet steam cleaning is included with every full bond clean. If your agent flags anything after the clean, book the free re-clean from your quote. See also our <a href="/apartment-bond-cleaning-brisbane/">apartment bond cleaning</a> and <a href="/end-of-lease-cleaning-brisbane/">end of lease cleaning</a> pages.</p>`,
    },
    photos: ['aptBathroom', 'timberFloor'],
    photoIntro: `An apartment bathroom and a timber floor, two details agents check in Strathpine rentals. Results from our Brisbane jobs:`,
    servicesH2: `Bond cleaning Strathpine: services renters book`,
    services: [
      { slug: 'apartment-bond-cleaning-brisbane', anchor: 'unit and townhouse bond cleaning', why: 'station and centre blocks' },
      { slug: 'end-of-lease-cleaning-brisbane', anchor: 'end of lease cleaning in Strathpine', why: 'units and houses' },
      { slug: 'carpet-steam-cleaning-brisbane', anchor: 'carpet cleaning in Strathpine', why: 'included with every full bond clean' },
      { slug: 'oven-cleaning-brisbane', anchor: 'oven cleaning', why: 'compact apartment ovens' },
      { slug: 'window-cleaning-brisbane', anchor: 'window and track cleaning', why: 'balcony glass and tracks' },
    ],
    faqs: [
      {
        id: 'sp1',
        q: `How much is a bond clean in Strathpine?`,
        a: `Prices start from $299 for a 1-bedroom unit, and every full bond clean includes a free carpet steam clean. Send photos of each room for an exact quote, and we reply within {replyTime}.`,
      },
      {
        id: 'sp2',
        q: `Do you clean units near Strathpine station?`,
        a: `Yes. Units and townhouses are most of the bond cleans we do in Strathpine. Parking details in your message help us plan.`,
      },
      {
        id: 'sp3',
        q: `Do I need to be home for the clean?`,
        a: `No. Leave keys with your agent or in a lockbox and we send a photo report when we finish.`,
      },
      {
        id: 'sp4',
        q: `What if my agent flags something?`,
        a: `Send us the exit report within {guaranteeDays} and we'll come back and re-clean the flagged items free.`,
      },
    ],
    nearbyIntro: `Moving a short way from Strathpine station or Gympie Road? We also clean these nearby suburbs:`,
    cta: {
      h2: `Moving out of Strathpine? Get your quote today`,
      p: `WhatsApp photos of your Strathpine rental and get a clear quote from your photos.`,
    },
    realJob: null,
  },
  {
    slug: 'murrumba-downs',
    tier: 2,
    persona: 'Families in three and four bedroom estate homes near the Pine River',
    intro: `<p>Moving out of a rental in Murrumba Downs? Bond Cleaning Brisbane Co does end of lease cleaning across Murrumba Downs, from the family homes in the established estates to the newer houses close to the Redcliffe Peninsula line. Every full bond clean includes a free carpet steam clean, a same-day photo report for your property manager, and a free re-clean if anything is flagged ({reclean}).</p>`,
    local: {
      h2: `End of lease cleaning in Murrumba Downs: bigger family homes`,
      paras: [
        `Murrumba Downs is mostly family homes in estates built from the 1990s onwards, close to the Pine River and the Bruce Highway. Rentals here are usually three or four bedroom houses, often with two living areas, a double garage and an outdoor entertaining area.`,
        `Bigger homes take longer, and the agent's checklist grows with them: more carpet, more windows, ensuites as well as main bathrooms, and patios or alfresco areas.`,
        `We quote from your photos so the price reflects the actual size of the house, with no surprises on the day.`,
      ],
    },
    access: {
      h3: `Estate driveways, garages and outdoor areas`,
      html: `<p>Estate streets in Murrumba Downs are usually wide, with driveways that take the carpet machine straight to the door. Double garages and alfresco areas are common on the lease, so tell us what outdoor and garage space is included. Investor-owned homes often use a lockbox or agent key pickup; send those details with your photos and we will confirm access before the day.</p>`,
    },
    checks: {
      h3: `What Murrumba Downs property managers check first`,
      html: `<p>Agents in Murrumba Downs walk the bathrooms and bedrooms carefully, then check outside. These are the items that come up most, and we photograph each one for your report:</p>`,
      items: [
        `Ensuites and main bathrooms: screens, grout, vanity and fan`,
        `Carpets in every bedroom: steam cleaning included free`,
        `Windows and screens: glass, sills, tracks and screens`,
        `Alfresco and patio: outdoor entertaining areas swept and wiped`,
        `Garage floor: oil spots and dust swept and spot cleaned`,
      ],
    },
    extra: {
      h2: `Ensuites, carpet and alfresco areas in Murrumba Downs homes`,
      html: `<p>Two or more bathrooms are normal in these estate homes. Each ensuite and main bathroom gets a full clean: glass screens, grout, vanity, taps and the exhaust fan, then a photo in your report. Carpet across every bedroom is the other big item, and carpet steam cleaning is included with every full bond clean.</p>
<p>Family homes also mean more windows and outdoor space. We clean glass, sills, tracks and screens, then sweep and wipe alfresco or patio areas the agent will walk through. Double garages are swept and spot cleaned when they are in your lease, so oil spots and dust do not sit on the exit list.</p>
<p>If your agent flags anything after the clean, book the free re-clean from your quote. Read more on our <a href="/house-bond-cleaning-brisbane/">house bond cleaning</a> and <a href="/carpet-steam-cleaning-brisbane/">carpet steam cleaning</a> pages.</p>`,
    },
    photos: ['ensuite', 'bedroomCarpet'],
    photoIntro: `An ensuite and a bedroom carpet, two details agents check in Murrumba Downs homes. Results from our Brisbane jobs:`,
    servicesH2: `Bond cleaning Murrumba Downs: services for family homes`,
    services: [
      { slug: 'house-bond-cleaning-brisbane', anchor: 'house bond cleaning', why: 'three and four bedroom estates' },
      { slug: 'end-of-lease-cleaning-brisbane', anchor: 'end of lease cleaning in Murrumba Downs', why: 'to the exit report' },
      { slug: 'carpet-steam-cleaning-brisbane', anchor: 'carpet cleaning in Murrumba Downs', why: 'every bedroom included' },
      { slug: 'pet-owner-bond-cleaning-brisbane', anchor: 'pet owner bond clean', why: 'pet clauses' },
      { slug: 'pressure-washing-brisbane', anchor: 'patio and garage cleaning', why: 'outdoor areas' },
    ],
    faqs: [
      {
        id: 'md1',
        q: `How much is a bond clean in Murrumba Downs?`,
        a: `Prices start from $299 for a 1-bedroom unit, and every full bond clean includes a free carpet steam clean. Send photos of each room for an exact quote, and we reply within {replyTime}.`,
      },
      {
        id: 'md2',
        q: `Do you clean 4 and 5 bedroom houses in Murrumba Downs?`,
        a: `Yes. Send photos of each room and we'll give you one clear quote for the whole house.`,
      },
      {
        id: 'md3',
        q: `Is carpet steam cleaning really included?`,
        a: `Yes, carpets in every room are steam cleaned free with every full bond clean.`,
      },
      {
        id: 'md4',
        q: `What if my agent flags something?`,
        a: `Send us the exit report within {guaranteeDays} and we'll come back and re-clean the flagged items free.`,
      },
    ],
    nearbyIntro: `Moving from Murrumba Downs toward Kallangur or North Lakes? We also clean these nearby suburbs:`,
    cta: {
      h2: `Moving out of Murrumba Downs? Get your quote today`,
      p: `WhatsApp photos of your Murrumba Downs rental and get a clear quote from your photos.`,
    },
    realJob: null,
  },
  {
    slug: 'albany-creek',
    tier: 2,
    persona: 'Families in leafy hillside homes and townhouses near the village shops',
    intro: `<p>Moving out of a rental in Albany Creek? Bond Cleaning Brisbane Co does end of lease cleaning across Albany Creek, from leafy family homes in the hills to townhouses close to the village shops. Every full bond clean includes a free carpet steam clean, a same-day photo report for your property manager, and a free re-clean if anything is flagged ({reclean}).</p>`,
    local: {
      h2: `End of lease cleaning in Albany Creek: leafy streets and larger homes`,
      paras: [
        `Albany Creek is a leafy suburb in the hills between the Northside and Moreton Bay, with lots of trees, larger blocks and family homes. Rentals here tend to be well kept, and owners often expect the property to be returned in the same careful condition.`,
        `All those trees bring their own cleaning jobs. Leaves and pollen collect in window tracks, fly screens and outdoor areas, and homes near bushland can have spider webs under eaves and around outdoor lights.`,
        `Many houses also have timber or tiled floors in the living areas, which need the right care at the end of a lease, so we quote from your photos and note floor types before we arrive.`,
      ],
    },
    access: {
      h3: `Hills driveways, trees and outdoor access`,
      html: `<p>Most Albany Creek houses have a driveway, though some hillside blocks are steeper. Tell us about parking and any lockbox when you book. Leaves and pollen from the trees settle in screens and outdoor areas, so we plan time for tracks, fly screens and entries as well as the inside clean.</p>`,
    },
    checks: {
      h3: `What Albany Creek property managers check first`,
      html: `<p>Agents in Albany Creek look at outdoor detail as carefully as the kitchen. These are the items that come up most, and we photograph each one for your report:</p>`,
      items: [
        `Fly screens and tracks: leaves and pollen vacuumed and wiped`,
        `Cobwebs: eaves, lights and entries cleared where we can reach safely`,
        `Timber and tiled floors: damp mop for timber, scrub for tile grout`,
        `Ceiling fans and lights: blades and fittings wiped`,
        `Kitchen: oven, cooktop and cupboard fronts degreased`,
      ],
    },
    extra: {
      h2: `Screens, timber floors and kitchens in Albany Creek homes`,
      html: `<p>Leafy streets mean fly screens and window tracks fill with leaves and pollen. We vacuum and wipe them so the agent does not see a green line of dust in every track. Homes near trees also collect cobwebs under eaves, around outdoor lights and at entries; we remove what we can reach safely and note anything beyond reach in the photo report.</p>
<p>Living areas are often timber or tile. Timber gets a damp mop suited to the finish, worked with the grain so it dries streak-free. Tiled floors and grout get a proper scrub. Ceiling fans and light fittings in larger homes are wiped blade by blade, and the kitchen is degreased: oven, cooktop and cupboard fronts included.</p>
<p>Carpet steam cleaning is included with every full bond clean. If your agent flags anything after the clean, book the free re-clean from your quote. See also our <a href="/house-bond-cleaning-brisbane/">house bond cleaning</a> and <a href="/end-of-lease-cleaning-brisbane/">end of lease cleaning</a> pages.</p>`,
    },
    photos: ['timberFloor', 'kitchenSink'],
    photoIntro: `A timber floor and a kitchen sink, two details agents check in Albany Creek homes. Results from our Brisbane jobs:`,
    servicesH2: `Bond cleaning Albany Creek: services for hillside homes`,
    services: [
      { slug: 'house-bond-cleaning-brisbane', anchor: 'house bond cleaning', why: 'larger leafy family homes' },
      { slug: 'end-of-lease-cleaning-brisbane', anchor: 'end of lease cleaning in Albany Creek', why: 'houses and townhouses' },
      { slug: 'carpet-steam-cleaning-brisbane', anchor: 'carpet cleaning in Albany Creek', why: 'included with every full bond clean' },
      { slug: 'oven-cleaning-brisbane', anchor: 'oven cleaning', why: 'owners check kitchens closely' },
      { slug: 'window-cleaning-brisbane', anchor: 'window and screen cleaning', why: 'leaves, pollen and tracks' },
      { slug: 'pet-owner-bond-cleaning-brisbane', anchor: 'pet owner bond clean', why: 'pet clauses' },
    ],
    faqs: [
      {
        id: 'ac1',
        q: `How much is a bond clean in Albany Creek?`,
        a: `Prices start from $299 for a 1-bedroom unit, and every full bond clean includes a free carpet steam clean. Send photos of each room for an exact quote, and we reply within {replyTime}.`,
      },
      {
        id: 'ac2',
        q: `Do you clean larger homes in Albany Creek?`,
        a: `Yes. Most Albany Creek rentals we quote are family homes. Photos of each room help us give an exact price.`,
      },
      {
        id: 'ac3',
        q: `Do I need to be home for the clean?`,
        a: `No. Leave keys with your agent or in a lockbox and we send a photo report when we finish.`,
      },
      {
        id: 'ac4',
        q: `What if my agent flags something?`,
        a: `Send us the exit report within {guaranteeDays} and we'll come back and re-clean the flagged items free.`,
      },
    ],
    nearbyIntro: `Moving from Albany Creek toward Aspley or Strathpine? We also clean these nearby suburbs:`,
    cta: {
      h2: `Moving out of Albany Creek? Get your quote today`,
      p: `WhatsApp photos of your Albany Creek rental and get a clear quote from your photos.`,
    },
    realJob: null,
  },
];
