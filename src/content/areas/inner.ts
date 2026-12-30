import type { AreaContent } from '../../lib/types';

// All inner-north suburb pages: tier 2 (ready to book).
export const inner: AreaContent[] = [
  {
    slug: 'brisbane-city',
    tier: 2,
    persona: 'Working renters, QUT Gardens Point students and hospital staff on short leases',
    intro: `<p>Bond cleaning in Brisbane City costs a clear quote set from your photos, not an hourly rate. We clean CBD apartment towers, serviced apartments and studios across Brisbane City 4000 to the agent's exit checklist, book the service lift for you, and email a room-by-room photo report the same day. Studios and 1-beds start at {price:b1}, priced within {replyTime}. If the property manager flags anything we cleaned, we come back for a free re-clean {reclean}. {?freeCarpet}Every full bond clean includes a free carpet steam clean.{/freeCarpet}</p>`,
    local: {
      h2: `Rentals in Brisbane City`,
      paras: [
        'Many CBD rentals sit in high-rise towers around Queen Street Mall, Roma Street and Gardens Point. A lot of the tenants we clean for here are QUT students, hospital staff and professionals on six or twelve-month leases, so turnovers are frequent and agents have seen plenty of exit cleans.',
        "City apartments are compact, which makes every surface visible. A single greasy rangehood in a galley kitchen or a dusty exhaust fan in a windowless bathroom stands out when the whole unit is 45 square metres.",
      ],
    },
    access: {
      h3: 'Lifts, docks and parking in the city',
      html: "<p>Most towers need a booked service lift and loading dock. Send us the building manager's details and we'll organise it. Tell us if visitor parking isn't available; we'll plan the dock time or a nearby car park instead, so the crew isn't circling Adelaide Street with a carpet machine. Our bond cleaners in Brisbane City bring everything up in one trip, so a single dock booking is enough.</p>",
    },
    checks: {
      h3: `What agents in Brisbane City check`,
      html: '<p>End of lease cleaning in Brisbane City is judged in a short, sharp inspection. These items come up on agent lists most often:</p>',
      items: ['Balcony glass and sliding door tracks', 'Rangehoods in small galley kitchens', 'Exhaust fans in internal bathrooms', 'Wardrobe tracks and mirrored doors', 'Air-con filters in split systems'],
    },
    extra: {
      h2: 'Short leases and student move-outs',
      html: "<p>If you're on a fixed-term lease that ends with the semester, book early: late June and November fill fast around Gardens Point. Studios are our quickest job, usually two cleaners for three to four hours. Sharing a two-bed with a flatmate? {?splitPayment}[We can split the payment between you.]{/splitPayment} Vacate cleaning in Brisbane City often happens on a weekday afternoon, after the removalist's lift booking in the morning, and we schedule around that.</p>",
    },
    photos: ['aptBathroom', 'oven'],
    photoIntro: "Internal bathrooms and galley ovens are where CBD bonds are won or lost. Two results from our Brisbane jobs:",
    servicesH2: 'Bond cleaning Brisbane City: the services tenants book',
    services: [
      { slug: 'apartment-bond-cleaning-brisbane', anchor: 'apartment bond cleaning', why: 'lift and dock booked, balconies done' },
      { slug: 'end-of-lease-cleaning-brisbane', anchor: 'end of lease cleaning', why: 'the full clean to the exit report' },
      { slug: 'carpet-steam-cleaning-brisbane', anchor: 'carpet cleaning in Brisbane City', why: 'bedroom carpets with the receipt' },
      { slug: 'oven-cleaning-brisbane', anchor: 'oven and rangehood cleaning', why: 'galley kitchens degreased' },
      { slug: 'window-cleaning-brisbane', anchor: 'window and track cleaning', why: 'balcony doors and glass' },
    ],
    faqs: [
      { id: 'cbd1', q: 'Can you clean my CBD apartment on a weekday?', a: "Yes, we plan around your building's move-out times and lift booking." },
      { id: 'cbd2', q: 'Do you clean serviced and student apartments?', a: 'Yes, studios and 1-beds are some of our most common CBD jobs.' },
      { id: 'cbd3', q: 'What does a studio bond clean cost in Brisbane City?', a: 'A studio or 1-bed with one bathroom starts from {price:b1}. Send photos and we confirm the exact price within {replyTime}.' },
      { id: 'cbd4', q: 'How quickly can you get into a city tower?', a: 'Usually within the week, as soon as the service lift is free. Give us two or three possible days and we fit the lift booking to one of them.' },
      { id: 'cbd5', q: 'Do I have to stay in the apartment while you clean?', a: "No. Leave the swipe tag and keys with concierge or the agent, and we'll email you the photos when we lock up." },
    ],
    nearbyIntro: 'Moving a few blocks? We also clean the neighbouring inner-north suburbs.',
    cta: { h2: 'Leaving a CBD apartment? Get a clear quote in 60 seconds.', p: "Send your building manager's details with your photos and we'll handle the lift." },
    realJob: null,
  },
  {
    slug: 'fortitude-valley',
    tier: 2,
    persona: 'Renters in high-rise and mid-rise apartments in and around the Valley',
    intro: `<p>Bond cleaning in Fortitude Valley 4006 for the high-rise and mid-rise apartments around James Street and Brunswick Street, cleaned to your agent's exit checklist. Every full bond clean includes a free carpet steam clean, you get a room-by-room photo report, and if your agent flags anything we come back for a free re-clean ({reclean}).</p>`,
    local: {
      h2: `Rentals in Fortitude Valley`,
      paras: [
        `Fortitude Valley is one of Brisbane's densest apartment markets, with high-rise towers and mid-rise buildings packed around James Street, Brunswick Street and the Valley station. Most rentals are studios, one-bedrooms and two-bedrooms, with a few larger apartments and converted warehouse units mixed in.`,
        `Apartments here have compact, efficient layouts: a galley or open kitchen with stone benchtops, a bathroom with a frameless shower screen, a balcony behind a glass balustrade and a laundry hidden in a cupboard. Short leases and frequent turnovers mean property managers inspect quickly and often, and they know where to look.`,
        `Because the buildings are so close together and the layouts so compact, the details matter more than the size of the place. We quote from your photos, and we ask for your building's details so we can book the lift, the loading dock and a time that works with the building's move-out hours.`,
      ],
    },
    access: {
      h3: `Lifts, loading docks and visitor parking`,
      html: `<p>Most Valley buildings need a booked lift and a slot on the loading dock, and street parking around James Street and Brunswick Street is limited. Send us the building manager's details and we will arrange the lift and dock booking, or tell us if visitor parking is available so we can plan around it. If your removalists have the lift in the morning, we plan the clean for the afternoon. We bring the equipment up in one trip, so a single booking is enough. Warehouse conversions often have a single goods lift, so tell us early if it is shared.</p>`,
    },
    checks: {
      h3: `What agents in Fortitude Valley check`,
      html: `<p>In compact apartments, agents inspect surfaces and finishes rather than room size, and they check them against the entry report. These items come up most on Valley exit lists, and we photograph each one:</p>`,
      items: [
        `Glass balustrades and sliding doors, inside and out where safe`,
        `Compact kitchens: oven, cooktop, rangehood and splashback`,
        `Stone benchtops and polished concrete, streak-free`,
        `Frameless shower screens, grout and niches`,
        `Sliding door tracks and balcony floors`,
        `Wardrobe tracks, mirrored doors and shelves`,
        `Laundry cupboards, including behind and around the machine`,
      ],
    },
    extra: {
      h2: `Glass, stone and compact kitchens in Valley apartments`,
      html: `<p>Glass is everywhere in a Valley apartment: the balustrade, the sliding doors, the shower screen and often a mirrored wardrobe. Glass shows every smear, especially in the late afternoon light when many inspections happen. We clean glass on both faces where we can reach it safely from the balcony and finish it dry so no film is left behind.</p>
<p>Stone benchtops and polished concrete need the right product. A stone-safe cleaner on the benchtops and a pH-neutral cleaner on concrete protect the finish, while a supermarket spray can dull both. In a galley kitchen the oven, cooktop and rangehood are within arm's reach of the inspector, so we degrease and wipe all three and photograph the finished kitchen for your report.</p>
<p>Balconies are the third inspection point. We wipe rails and posts, clean tracks with a detail brush, sweep and wash the floor and clear the drain, using little water so nothing runs onto the balcony below. If your apartment has carpeted bedrooms, carpet steam cleaning is included with the bond clean.</p>
<p>Bathrooms in Valley apartments are small, modern and unforgiving. Frameless shower screens show water marks, niches collect soap residue, and the exhaust fan and mirror are checked closely. Wardrobes with mirrored doors and tracks need attention as well. We clean each of these by hand, wipe the vanity and taps, and photograph the finished bathroom for your report.</p>
<p>If your agent flags anything after the clean, book the free re-clean from your quote. See our <a href="/apartment-bond-cleaning-brisbane/">apartment bond cleaning</a> page for what a unit clean covers.</p>`,
    },
    photos: ['aptShower', 'kitchenSink'],
    photoIntro: `An apartment shower and a kitchen sink, two areas agents check in Valley apartments. Results from our Brisbane jobs:`,
    servicesH2: `Bond cleaning in Fortitude Valley: what tenants add`,
    services: [
      { slug: 'apartment-bond-cleaning-brisbane', anchor: 'apartment and unit bond cleaning', why: 'dock bookings and glass' },
      { slug: 'end-of-lease-cleaning-brisbane', anchor: 'end of lease cleaning', why: 'every item on the exit report' },
      { slug: 'carpet-steam-cleaning-brisbane', anchor: 'carpet cleaning in Fortitude Valley', why: 'carpeted bedrooms' },
      { slug: 'oven-cleaning-brisbane', anchor: 'oven cleaning', why: 'integrated ovens and cooktops' },
      { slug: 'window-cleaning-brisbane', anchor: 'window and track cleaning', why: 'big sliding doors' },
      { slug: 'urgent-bond-cleaning-brisbane', anchor: 'urgent bond cleaning', why: 'when a short lease ends early' },
    ],
    faqs: [
      { id: 'fv1', q: `Do you book the lift and loading dock for Fortitude Valley apartments?`, a: `Yes. Send us the building manager's details and we arrange the lift and dock, and plan around the building's move-out hours.` },
      { id: 'fv2', q: `Can you clean glass balustrades and polished concrete?`, a: `Yes. Glass is cleaned on both faces where we can reach it safely, and concrete and stone get products that will not dull the finish.` },
      { id: 'fv3', q: `How is a Fortitude Valley apartment bond clean priced?`, a: `Send photos of the kitchen, bathroom and balcony and we reply within {replyTime}.` },
    ],
    nearbyIntro: `Moving a few blocks from James Street or Brunswick Street? We also clean these neighbouring suburbs:`,
    cta: { h2: `Moving out of a Valley apartment? Get your clear quote.`, p: `Photos of the kitchen, bathroom and balcony are all we need.` },
    reviewId: 'arantxa-s',
    realJob: null,
  },
  {
    slug: 'new-farm',
    tier: 2,
    persona: 'Renters in apartments and character Queenslanders near New Farm Park and the river',
    intro: `<p>Bond cleaning in New Farm 4005 for the apartments and character Queenslanders near New Farm Park and the river, cleaned to your agent's exit checklist. Every full bond clean includes a free carpet steam clean, you get a room-by-room photo report, and if your agent flags anything we come back for a free re-clean ({reclean}).</p>`,
    local: {
      h2: `Rentals in New Farm`,
      paras: [
        `New Farm wraps around a bend of the Brisbane River, with New Farm Park, the Powerhouse and Merthyr Road at its heart. The housing is a mix: timber Queenslanders on leafy streets, art deco and 1960s walk-up flats, and more modern apartment buildings facing the river or the park.`,
        `The older homes and flats carry features that owners value and agents protect: timber floors, VJ walls, louvre windows, high ceilings with fans and original bathrooms with fine tiles and grout. Each needs care, and the wrong product or too much water on timber leaves marks an experienced property manager will notice.`,
        `The newer apartments bring different questions: balcony glass, integrated appliances and the building's own move-out rules. We quote from your photos, and we ask whether your place is a flat, a house or a modern building so we plan the right equipment and the right booking.`,
      ],
    },
    access: {
      h3: `Body corporate rules, lifts and walk-ups`,
      html: `<p>Many New Farm buildings are managed by a body corporate with its own rules for trades, lift use and move-out hours. Send us the manager's details and we will work within them. Older walk-ups have no lift, so tell us the floor level and we will carry the equipment up the stairs. Street parking around Merthyr Road and Brunswick Street fills early, particularly near the weekend markets, so we plan an early start and use a visitor bay or dock where there is one.</p>`,
    },
    checks: {
      h3: `What agents in New Farm check`,
      html: `<p>New Farm agents often know the buildings and the houses well, and they check the features that wear most against the entry report. These items appear on exit lists most often, and we photograph each one for your report:</p>`,
      items: [
        `Timber floors: no streaks, no water marks`,
        `VJ walls, picture rails and door frames, dusted and wiped`,
        `Louvre windows and sliding door tracks, blade by blade`,
        `Balcony glass, rails and floors in apartments`,
        `Older bathrooms: original tiles, fine grout and surface mould`,
        `High ceilings, fans and old light fittings`,
        `Verandahs swept and rails wiped in Queenslanders`,
      ],
    },
    extra: {
      h2: `Queenslanders, deco flats and riverside apartments in New Farm`,
      html: `<p>For Queenslanders and older flats we treat timber and painted surfaces gently. Timber floors get a damp mop with a cleaner suited to the finish, worked with the grain, and VJ walls are wiped from the top down so dust does not fall onto cleaned floors. Louvres are cleaned one blade at a time, inside and out where it is safe, and ceiling fans and high light fittings are dusted with the right equipment.</p>
<p>Older bathrooms are a New Farm speciality. Original tiles with narrow grout lines pick up mould and soap film, and a harsh scrub can damage them. We scrub grout by hand, treat surface mould carefully and wipe the shower screen and taps. If the mould comes from a leak or poor ventilation, we note that in your photo report, since that is a maintenance issue for the owner.</p>
<p>In apartments the focus shifts to balcony glass, tracks and kitchens. We wipe glass balustrades and sliding doors, clean the tracks with a detail brush, clean the oven and rangehood and wash the balcony floor without sending water onto the neighbours below. Many flats and Queenslanders have carpeted bedrooms: Carpet steam cleaning is included with the bond clean.</p>
<p>Kitchens in older New Farm flats often have freestanding ovens, original cupboards and a window over the sink. We clean inside every cupboard, right into the corners where old residue collects, degrease the oven and cooktop, wipe the splashback and clean the window track and sill. If your flat has a small verandah or balcony, we sweep it and wipe the rails, and list it on your quote so nothing is a surprise on the day.</p>
<p>If your agent flags anything after the clean, book the free re-clean from your quote. For houses and Queenslanders, see our <a href="/house-bond-cleaning-brisbane/">house bond cleaning</a> page.</p>`,
    },
    photos: ['bathroom', 'ovenDoor'],
    photoIntro: `An older-style bathroom and an oven door, two classic New Farm checks. Results from our Brisbane jobs:`,
    servicesH2: `Bond cleaning New Farm: services for flats and older homes`,
    services: [
      { slug: 'house-bond-cleaning-brisbane', anchor: 'Queenslander and house bond cleaning', why: 'timber, VJs and louvres' },
      { slug: 'apartment-bond-cleaning-brisbane', anchor: 'apartment bond cleaning', why: 'body corporate rules and balconies' },
      { slug: 'end-of-lease-cleaning-brisbane', anchor: 'end of lease cleaning', why: 'flats and units to the exit report' },
      { slug: 'carpet-steam-cleaning-brisbane', anchor: 'carpet cleaning in New Farm', why: 'carpeted flats and bedrooms' },
      { slug: 'oven-cleaning-brisbane', anchor: 'oven cleaning', why: 'older freestanding ovens' },
      { slug: 'window-cleaning-brisbane', anchor: 'louvre, window and track cleaning', why: 'every blade and track' },
    ],
    faqs: [
      { id: 'nf1', q: `Do you clean timber floors, VJ walls and louvres in New Farm homes?`, a: `Yes. Timber is damp mopped with a cleaner suited to the finish, VJ walls are wiped with care and louvres are cleaned blade by blade.` },
      { id: 'nf2', q: `Can you work with a New Farm body corporate or a walk-up block?`, a: `Yes. Send the building manager's details and we will work within the rules, and tell us the floor level for walk-ups so we bring the right gear.` },
      { id: 'nf3', q: `How is a New Farm bond clean priced?`, a: `The price is confirmed in writing from your photos, with nothing added without your OK. Tell us whether it is a flat, an apartment or a Queenslander and send photos, and we reply within {replyTime}. Verandahs and other areas in your lease are listed on the quote.` },
    ],
    nearbyIntro: `Moving a short way from New Farm Park or the river? We also clean these neighbouring suburbs:`,
    cta: { h2: `Leaving a New Farm flat, apartment or Queenslander?`, p: `Tell us whether it is a walk-up, a modern building or a house and send a few photos.` },
    reviewId: 'natasha',
    realJob: null,
  },
  {
    slug: 'newstead',
    tier: 2,
    persona: 'Professionals in riverside apartment towers',
    intro: `<p>Bond cleaning in Newstead is mostly big glass and big balconies. We clean riverside apartment towers and townhouses across Newstead 4006 to the agent's exit checklist, at a clear quote from your photos: {price:b2} for a typical 2-bed. We book the lift and loading bay, send a photo report the same day, and return for a free re-clean {reclean} if anything we cleaned is flagged. Quotes come back within {replyTime}. {?freeCarpet}Every full bond clean includes a free carpet steam clean.{/freeCarpet}</p>`,
    local: {
      h2: `Rentals in Newstead`,
      paras: [
        'Around Gasworks Plaza and the river, Newstead rentals are mostly newer apartments with big windows and large balconies. Many tenants here are professionals who have already started at a new job, or moved interstate, by the time the clean happens.',
        "Big glass is unforgiving. Floor-to-ceiling windows catch the western light in the afternoon, exactly when a lot of exit inspections happen, and every streak shows.",
      ],
    },
    access: {
      h3: 'Lift, loading bay and building rules',
      html: '<p>Most buildings need a booked lift and loading bay, and some have strict move-out time windows, often weekdays only. Send us the building manager\'s details and we\'ll book within the allowed hours. If your building charges a lift bond, it\'s usually the tenant\'s, so check with strata. Vacate cleaning in Newstead towers is usually booked on a weekday for that reason.</p>',
    },
    checks: {
      h3: `What agents in Newstead check`,
      html: '<p>Notes from our bond cleaners in Newstead:</p>',
      items: ['Floor-to-ceiling glass inside, and outside from the balcony', 'Balcony tiles and drainage outlets', 'Integrated fridges, dishwashers and wall ovens', 'Stone benchtops and splashbacks', 'Sliding door tracks onto the balcony'],
    },
    extra: {
      h2: 'Already moved interstate? Common in Newstead',
      html: "<p>A lot of Newstead tenants are gone before the clean. That's fine: we collect keys from the agent or concierge, clean, and send the photo report and invoice so you can forward them from wherever you are. If the agent sends a list, we handle the re-clean without you. End of lease cleaning in Newstead often runs this way from start to finish.</p>",
    },
    photos: ['aptLaundry', 'shower'],
    photoIntro: 'Integrated ovens and frameless showers feature in most Newstead apartments. Two results from our Brisbane jobs:',
    servicesH2: 'Bond cleaning in Newstead and the add-ons that fit',
    services: [
      { slug: 'apartment-bond-cleaning-brisbane', anchor: 'apartment bond cleaning', why: 'lift and loading bay organised' },
      { slug: 'window-cleaning-brisbane', anchor: 'window and sliding door track cleaning', why: 'floor-to-ceiling glass' },
      { slug: 'end-of-lease-cleaning-brisbane', anchor: 'end of lease cleaning', why: 'cleaned to the exit report' },
      { slug: 'pressure-washing-brisbane', anchor: 'balcony cleaning', why: 'tiles and drains, neighbour-safe' },
      { slug: 'carpet-steam-cleaning-brisbane', anchor: 'carpet cleaning in Newstead', why: 'bedroom carpets with a receipt' },
    ],
    faqs: [
      { id: 'ns1', q: 'Can you clean floor-to-ceiling windows?', a: 'Yes, inside fully and outside where safely reachable from the balcony.' },
      { id: 'ns2', q: 'Do Newstead buildings have move-out time windows?', a: "Many do. We'll book within your building's allowed hours." },
      { id: 'ns3', q: 'How much is a bond clean for a Newstead 2-bed?', a: 'Two bedrooms and one bathroom is {price:b2}; two bathrooms, {price:b2b2}. Large balconies are listed on the quote.' },
      { id: 'ns4', q: 'How soon can you book a Newstead tower clean?', a: 'As soon as the building gives us a lift slot, which is often within a few days. Weekday slots are easier to get.' },
      { id: 'ns5', q: "I'm already in Melbourne. Can you still do it?", a: 'Yes. We arrange access with your agent or concierge and email the photos and invoice.' },
    ],
    nearbyIntro: 'Nearby suburbs we clean:',
    cta: { h2: 'Moving out of a Newstead apartment?', p: 'Get a clear quote and we organise the lift booking for you.' },
    realJob: null,
  },
  {
    slug: 'bowen-hills',
    tier: 2,
    persona: 'RBWH healthcare workers and students on fixed-term leases',
    intro: `<p>Bond cleaning in Bowen Hills is mostly apartments around King Street and near the Showgrounds, and we clean them across Bowen Hills 4006 to the agent's exit checklist. The price starts from {price:b1} for a 1-bed, confirmed in writing from your photos, and we reply within {replyTime}. Expect a dated photo report the same day and a free re-clean {reclean} if anything we cleaned is flagged. {?freeCarpet}Every full bond clean includes a free carpet steam clean.{/freeCarpet}</p>`,
    local: {
      h2: `Rentals in Bowen Hills`,
      paras: [
        "Bowen Hills sits beside the Brisbane Showgrounds and King Street, close to the Royal Brisbane and Women's Hospital. Lots of tenants are healthcare workers and students on fixed-term leases, so move-outs often have to fit around rostered shifts and placement dates.",
        'The apartments are newer and compact, with laundries hidden in cupboards and balconies off the living room. The small spaces are quick to clean but easy to get wrong.',
      ],
    },
    access: {
      h3: 'Ekka week and event traffic',
      html: '<p>Plan around the Ekka and big Showgrounds events: traffic and parking get tight, so end of lease cleaning in Bowen Hills that month needs an early booking. On normal days, most buildings off King Street have a loading bay or visitor parking; tell us which so the crew can get in on time.</p>',
    },
    checks: {
      h3: `What agents in Bowen Hills check`,
      html: '<p>The usual list our bond cleaners in Bowen Hills work through:</p>',
      items: ['Apartment kitchens: oven, cooktop and rangehood', 'Laundries in cupboards, including behind the machine', 'Balcony sliding doors and tracks', 'Bathroom exhaust fans', 'Wardrobe shelves and tracks'],
    },
    extra: {
      h2: 'Cleans that fit around a shift roster',
      html: "<p>If you work nights at RBWH or have a placement ending on a Friday, tell us your roster. Early or late starts can be arranged when we have crews free, and you don't need to be there: leave the keys and we'll send the photos. Students sharing a unit can {?splitPayment}[split the bill]{/splitPayment}{!splitPayment}arrange payment between you{/splitPayment}. Vacate cleaning in Bowen Hills is usually a half-day job for a 1 or 2-bed.</p>",
    },
    photos: ['aptBathroom', 'showerScreen'],
    photoIntro: 'Kitchen cupboards and cupboard laundries are the Bowen Hills basics. Two results from our Brisbane jobs:',
    servicesH2: 'Bond cleaning Bowen Hills: popular services',
    services: [
      { slug: 'apartment-bond-cleaning-brisbane', anchor: 'unit bond cleaning', why: 'compact apartments done properly' },
      { slug: 'end-of-lease-cleaning-brisbane', anchor: 'end of lease cleaning', why: 'the full exit report clean' },
      { slug: 'carpet-steam-cleaning-brisbane', anchor: 'carpet cleaning in Bowen Hills', why: 'bedroom carpets' },
      { slug: 'oven-cleaning-brisbane', anchor: 'oven cleaning', why: 'apartment ovens and rangehoods' },
      { slug: 'window-cleaning-brisbane', anchor: 'track and glass cleaning', why: 'balcony sliding doors' },
    ],
    faqs: [
      { id: 'bh1', q: 'Can you clean during the Ekka?', a: 'Yes, but traffic and parking are tight, so book early in August.' },
      { id: 'bh2', q: "Do you work around shift workers' schedules?", a: 'Yes, early or late starts can be arranged when we have crews free.' },
      { id: 'bh3', q: 'How much is a 1-bed bond clean in Bowen Hills?', a: "From {price:b1} for a 1-bed with one bathroom. Add carpets if your bedroom has them: Carpet steam cleaning is included with the bond clean.." },
      { id: 'bh4', q: 'What notice do you need?', a: "A few days is usually enough outside Ekka week and the end of the month. Tell us your lease end date and we'll suggest a slot." },
      { id: 'bh5', q: "I'm on shift on the day. Is that OK?", a: "Yes. Leave the keys with the agent or in a lockbox and we'll email the report when we're done." },
    ],
    nearbyIntro: 'Bowen Hills neighbours we also clean:',
    cta: { h2: 'Finishing a lease in Bowen Hills?', p: 'Get a clear quote that fits around your roster.' },
    realJob: null,
  },
  {
    slug: 'windsor',
    tier: 2,
    persona: 'Queenslander renters and families',
    intro: `<p>Bond cleaning in Windsor covers Queenslanders, workers' cottages and small unit blocks from Lutwyche Road to Breakfast Creek. We clean them across Windsor 4030 to the agent's exit checklist, at a clear quote from your photos: {price:b2} for a 2-bed unit, {price:b3} for a 3-bed house. You hear back within {replyTime}, get a photo report on the day, and we return for a free re-clean {reclean} if anything we cleaned is flagged. {?freeCarpet}Every full bond clean includes a free carpet steam clean.{/freeCarpet}</p>`,
    local: {
      h2: `Rentals in Windsor`,
      paras: [
        'Windsor runs from Lutwyche Road down to Breakfast Creek, with character Queenslanders alongside newer unit blocks near the station. Many of the houses are highsets with the laundry and storage downstairs, and some have been split into flats.',
        "The character homes have more to clean than their bedroom count suggests: tall ceilings, multiple fans, VJ walls, and an under-house area that's easy to forget until it's on the agent's list.",
      ],
    },
    access: {
      h3: 'Stairs and under-house areas',
      html: '<p>Highset Queenslanders often have stairs and under-house storage. Tell us if the under-house area or laundry downstairs is part of your lease, so it\'s in your clear quote. Most Windsor streets have easy kerbside parking; near the station it\'s tighter on weekdays. End of lease cleaning in Windsor highsets includes the front stairs, so we bring a stair tool.</p>',
    },
    checks: {
      h3: `What agents in Windsor check`,
      html: '<p>Items our bond cleaners in Windsor see most often on exit reports:</p>',
      items: ['Timber floors throughout', 'VJ walls and door frames', 'Ceiling fans in every room', 'Under-house laundries and tubs', 'Front stairs and verandah'],
    },
    extra: {
      h2: 'The downstairs laundry nobody remembers',
      html: "<p>In a Windsor highset, the laundry is often under the house, next to a concrete floor that collects dust, leaves and spider webs. Agents check it like any other room. We clean the tub, the washing machine space, the walls and the floor, and sweep the under-house area if it's in your lease. Carpet cleaning in Windsor is less common because most homes have timber, but upstairs bedrooms in newer units often need it. Vacate cleaning in Windsor units near the station is quicker: usually half a day.</p>",
    },
    photos: ['timberFloor', 'toilet'],
    photoIntro: 'Laundries and fans: the two Windsor items we photograph most. Results from our Brisbane jobs:',
    servicesH2: 'Bond cleaning in Windsor: services for character homes',
    services: [
      { slug: 'house-bond-cleaning-brisbane', anchor: 'house bond cleaning', why: 'Queenslanders and cottages' },
      { slug: 'end-of-lease-cleaning-brisbane', anchor: 'end of lease cleaning', why: 'units near the station' },
      { slug: 'carpet-steam-cleaning-brisbane', anchor: 'carpet cleaning in Windsor', why: 'carpeted bedrooms in newer blocks' },
      { slug: 'oven-cleaning-brisbane', anchor: 'oven cleaning', why: 'freestanding and wall ovens' },
      { slug: 'window-cleaning-brisbane', anchor: 'window and louvre cleaning', why: 'louvres and sash windows' },
    ],
    faqs: [
      { id: 'wd1', q: 'Is the under-house laundry part of the bond clean?', a: "If it's in your lease, yes. Tell us so it's in your clear quote." },
      { id: 'wd2', q: 'Do you clean high ceiling fans?', a: 'Yes, every blade, with the right ladders.' },
      { id: 'wd3', q: 'What will a Windsor Queenslander bond clean cost?', a: 'From {price:b3} for 3 bedrooms and 2 bathrooms. The downstairs areas are added as lines on your quote, so nothing is guessed.' },
      { id: 'wd4', q: 'Can you clean in Windsor next week?', a: 'Usually, yes. We are in the area most days; end-of-month dates are the first to go.' },
      { id: 'wd5', q: 'Can the agent let you in?', a: 'Yes. Many Windsor agents hold the keys after handover; we arrange access directly with them.' },
    ],
    nearbyIntro: 'Around Windsor, we also clean:',
    cta: { h2: 'Moving out of a Windsor rental?', p: "Tell us what's downstairs and get a clear quote for the whole house." },
    realJob: null,
  },
  {
    slug: 'albion',
    tier: 2,
    persona: 'Unit renters near the station and tenants in older timber homes',
    intro: `<p>Bond cleaning in Albion usually means a walk-up unit near the station or an older timber house off Sandgate Road. We clean both across Albion 4010 to the agent's exit checklist, at a clear quote set from your photos, starting at {price:b1} for a 1-bed unit. You get the price within {replyTime}, a photo report on the day, and a free re-clean {reclean} if anything we cleaned is flagged. {?freeCarpet}Every full bond clean includes a free carpet steam clean.{/freeCarpet}</p>`,
    local: {
      h2: `Rentals in Albion`,
      paras: [
        "Around Albion station and Sandgate Road you'll find walk-up unit blocks next to older timber houses. The blocks are solid and well located, but many still have their original bathrooms, with fine grout, small windows and not much ventilation.",
        "That combination plus Brisbane's humidity means mould. It's the single most common item we see on Albion exit reports.",
      ],
    },
    access: {
      h3: 'Parking near the station',
      html: '<p>Street parking can be tight near the station at peak times; we schedule around it, usually starting mid-morning once commuters have gone. For walk-ups, tell us the floor level so we bring the right gear up the stairs.</p>',
    },
    checks: {
      h3: `What agents in Albion check`,
      html: '<p>Typical items when we do vacate cleaning in Albion:</p>',
      items: ['Older bathrooms: grout, silicone and surface mould', 'Window tracks and sills', 'Timber floors', 'Kitchen cupboards in older units', 'Exhaust fans, where there are any'],
    },
    extra: {
      h2: 'Mould in older bathrooms: what we can do',
      html: '<p>We scrub grout by hand, treat surface mould on tiles, silicone and ceilings, and leave the bathroom dry with the window open. Brisbane\'s wet season makes regrowth quick, so we clean bathrooms last on the day when we can. If mould is coming from a leak or poor ventilation, that\'s a maintenance issue for the owner, and we note it in your report so you\'re not blamed for it. Our bond cleaners in Albion see this every week. Booking end of lease cleaning in Albion for an older unit? Send a bathroom photo first; it tells us most of what we need to know.</p>',
    },
    photos: ['aptLaundry', 'bathtub'],
    photoIntro: 'Shower grout and kitchen cupboards are the Albion staples. Results from our Brisbane jobs:',
    servicesH2: 'Bond cleaning in Albion: what tenants book',
    services: [
      { slug: 'end-of-lease-cleaning-brisbane', anchor: 'end of lease cleaning', why: 'units and houses' },
      { slug: 'carpet-steam-cleaning-brisbane', anchor: 'carpet cleaning in Albion', why: 'carpeted unit bedrooms' },
      { slug: 'pet-owner-bond-cleaning-brisbane', anchor: 'pet owner bond clean', why: 'pet clauses in houses' },
      { slug: 'oven-cleaning-brisbane', anchor: 'oven cleaning', why: 'older freestanding ovens' },
      { slug: 'window-cleaning-brisbane', anchor: 'window and track cleaning', why: 'tracks and sills' },
    ],
    faqs: [
      { id: 'al1', q: 'Can you remove mould from an old bathroom?', a: "Surface mould on tiles, grout and silicone, yes. Building-related mould is the owner's issue." },
      { id: 'al2', q: 'Do you clean timber floors?', a: 'Yes, with products safe for the finish.' },
      { id: 'al3', q: 'How much is a bond clean for an Albion unit?', a: 'A 1-bed starts from {price:b1} and a 2-bed from {price:b2}, confirmed from your photos.' },
      { id: 'al4', q: 'Can you come at short notice?', a: 'Often within a few days. Tell us your inspection date and we will say straight away whether we can make it.' },
      { id: 'al5', q: 'Do you need me there to let you in?', a: 'No. A lockbox code or keys with the agent works, and the photo report shows you the finished rooms.' },
    ],
    nearbyIntro: 'Close to Albion:',
    cta: { h2: 'Leaving an Albion rental?', p: 'Send bathroom photos and we will price the mould treatment in.' },
    realJob: null,
  },
];
