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
        a: `Every full bond clean includes a free carpet steam clean. Send photos of each room for an exact quote, and we reply within {replyTime}.`,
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
        a: `Send us the exit report within {guaranteeDays} days and we'll come back and re-clean the flagged items free.`,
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
        a: `Every full bond clean includes a free carpet steam clean. Send photos of each room for an exact quote, and we reply within {replyTime}.`,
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
        a: `Send us the exit report within {guaranteeDays} days and we'll come back and re-clean the flagged items free.`,
      },
    ],
    nearbyIntro: `Moving from Petrie toward North Lakes or Kallangur? We also clean these nearby suburbs:`,
    cta: {
      h2: `Moving out of Petrie? Get your quote today`,
      p: `WhatsApp photos of your Petrie rental and get a clear quote from your photos.`,
    },
    realJob: null,
  },
];
