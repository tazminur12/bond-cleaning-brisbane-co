import type { AreaContent } from '../../lib/types';

// North-east and north-west suburb pages: tier 2 (ready to book).
export const eastWest: AreaContent[] = [
  {
    slug: 'ascot',
    tier: 2,
    persona: 'Executive and family renters in character homes and boutique apartments',
    intro: `<p>Bond cleaning in Ascot is priced from photos and quoted from your photos, because the homes here vary so much. We clean character homes, executive rentals and boutique apartments across Ascot 4007 to the agent's exit checklist, from {price:b3} for a 3-bed house. You get the quote within {replyTime}, a room-by-room photo report on the day, and a free re-clean {reclean} for anything we cleaned that the agent flags. {?freeCarpet}Every full bond clean includes a free carpet steam clean.{/freeCarpet}</p>`,
    local: {
      h2: `Rentals in Ascot`,
      paras: [
        "From Racecourse Road to Eagle Farm and Doomben racecourses, Ascot has some of the Northside's highest-value rentals, and agents here inspect closely. Owners often live nearby, and some attend the exit inspection themselves.",
        'Larger character homes mean more joinery, more glass and more outdoor space. Premium kitchens add integrated appliances, stone benchtops and wine fridges to the list.',
      ],
    },
    access: {
      h3: 'Pricing a large home properly',
      html: "<p>Larger character homes take longer; send photos so we can price the house properly up front, including the pool area and entertaining deck if they're in your lease. Most homes have off-street parking, which makes bringing the carpet machine easy. Vacate cleaning in Ascot often includes a pool fence and gate; tell us if they're on the exit report.</p>",
    },
    checks: {
      h3: `What agents in Ascot check`,
      html: '<p>The detailed items we expect at an Ascot exit:</p>',
      items: ['Large kitchens with premium appliances', 'Stone benchtops and splashbacks', 'Pools and outdoor entertaining areas', 'Detailed timber joinery and skirting', 'Glass doors onto decks'],
    },
    extra: {
      h2: 'Premium finishes, careful products',
      html: '<p>Stone gets stone-safe cleaner, stainless steel is wiped with the grain, and integrated appliances are cleaned inside and around their panels. Timber joinery and fretwork are dusted by hand. Outdoor and pool areas are add-ons, priced on your quote so you know exactly what\'s booked. Our bond cleaners in Ascot spend the extra time these homes need, and the clear quote means that time never costs you more on the day.</p>',
    },
    photos: ['ensuite', 'bedroomCarpet'],
    photoIntro: 'Ovens and fans get the most attention in larger homes. Two results from our Brisbane jobs:',
    servicesH2: 'Bond cleaning Ascot: services for larger homes',
    services: [
      { slug: 'house-bond-cleaning-brisbane', anchor: 'house bond cleaning', why: 'character and executive homes' },
      { slug: 'end-of-lease-cleaning-brisbane', anchor: 'end of lease cleaning in Ascot', why: 'apartments and houses' },
      { slug: 'carpet-steam-cleaning-brisbane', anchor: 'carpet cleaning in Ascot', why: 'wool and nylon carpets' },
      { slug: 'oven-cleaning-brisbane', anchor: 'oven cleaning', why: 'premium and integrated ovens' },
      { slug: 'window-cleaning-brisbane', anchor: 'window and track cleaning', why: 'large glass doors' },
      { slug: 'pressure-washing-brisbane', anchor: 'pressure washing', why: 'decks, pool surrounds and driveways' },
    ],
    faqs: [
      { id: 'as1', q: 'Do you clean premium appliances and stone benchtops?', a: 'Yes, with products safe for stone, stainless steel and integrated appliances.' },
      { id: 'as2', q: 'Is pool area cleaning included?', a: 'Outdoor and pool areas are add-ons, priced up front.' },
      { id: 'as3', q: 'What does a bond clean cost for a 4-bed Ascot home?', a: '{price:b4} for four bedrooms and two bathrooms, with outdoor areas and any extra bathrooms listed separately on your quote.' },
      { id: 'as4', q: 'How far in advance should I book an Ascot house?', a: 'One to two weeks. Larger homes take a full day, so we plan them carefully and the end of the month fills first.' },
      { id: 'as5', q: 'The owner is attending the inspection. Should I be there for the clean?', a: "There's no need. Your photo report shows every room as we left it, which is useful if the owner has questions." },
    ],
    nearbyIntro: 'Near Ascot we also clean:',
    cta: { h2: 'Leaving an Ascot rental?', p: 'Send photos of the house and outdoor areas for a clear quote.' },
    realJob: null,
  },
  {
    slug: 'hamilton',
    tier: 2,
    persona: 'Riverfront apartment renters at Northshore and Portside',
    intro: `<p>Bond cleaning in Hamilton splits into two kinds of job: riverfront apartments at Northshore and Portside, and older homes up the hill. We clean both across Hamilton 4007 to the agent's exit checklist, with clear quotes from photos ({price:b2} for a 2-bed apartment), quotes within {replyTime}, and a photo report the same day. If anything we cleaned is flagged, we come back for a free re-clean {reclean}. {?freeCarpet}Every full bond clean includes a free carpet steam clean.{/freeCarpet}</p>`,
    local: {
      h2: `Rentals in Hamilton`,
      paras: [
        'Hamilton covers Portside Wharf, the Northshore apartments and the cruise terminal, plus older homes back along Racecourse Road. The riverfront buildings are newer, with window walls and wide balconies facing the water.',
        "River weather is hard on outdoor surfaces. Salt, grime and bird mess settle on balcony glass and rails, and the build-up is obvious in the late afternoon light.",
      ],
    },
    access: {
      h3: 'Riverfront building access',
      html: '<p>Riverfront buildings usually need lift and loading-dock bookings. Send us the building manager\'s contact and we\'ll arrange it. Homes up the hill have easier street parking.</p>',
    },
    checks: {
      h3: `What agents in Hamilton check`,
      html: '<p>Exit items our bond cleaners in Hamilton see most:</p>',
      items: ['Balconies exposed to river weather', 'Salt and grime on glass and rails', 'Large window walls', 'Sliding door tracks', 'Apartment kitchens and integrated appliances'],
    },
    extra: {
      h2: 'Balconies that face the river',
      html: "<p>We wash balcony glass both sides where safe, wipe rails and balustrade posts, scrub the tiles and clear the drain. Water use is kept low so nothing runs onto the balcony below. For older Hamilton homes, it's a standard house clean with the usual focus on tracks, fans and kitchens. Vacate cleaning in Hamilton apartments usually takes half a day.</p>",
    },
    photos: ['aptShower', 'cupboard'],
    photoIntro: 'Inside, Hamilton apartments need the same bathroom and oven attention as anywhere. Two results from our Brisbane jobs:',
    servicesH2: 'Bond cleaning in Hamilton: services to add',
    services: [
      { slug: 'apartment-bond-cleaning-brisbane', anchor: 'apartment bond cleaning', why: 'lift and dock organised' },
      { slug: 'window-cleaning-brisbane', anchor: 'window cleaning', why: 'window walls and balcony glass' },
      { slug: 'end-of-lease-cleaning-brisbane', anchor: 'end of lease cleaning in Hamilton', why: 'the full exit clean' },
      { slug: 'carpet-steam-cleaning-brisbane', anchor: 'carpet cleaning in Hamilton', why: 'bedroom carpets with the receipt' },
      { slug: 'oven-cleaning-brisbane', anchor: 'oven cleaning', why: 'kitchens and rangehoods' },
    ],
    faqs: [
      { id: 'hm1', q: 'Why are Hamilton balconies so grimy?', a: 'Being near the river, glass and rails gather salt and grime, so we give them extra attention.' },
      { id: 'hm2', q: 'Do you clean Portside Wharf apartments?', a: 'Yes, with lift and dock bookings arranged.' },
      { id: 'hm3', q: 'How much is a Northshore apartment bond clean?', a: 'A 2-bed, 2-bath apartment is quoted from photos. Very large balconies are priced on the quote.' },
      { id: 'hm4', q: 'Can you clean in Hamilton this week?', a: 'Usually, once the building confirms a lift slot. We will offer you the earliest one we can match.' },
      { id: 'hm5', q: 'Do you need someone home?', a: 'No. Concierge or the agent can let us in, and the photos come to you by email.' },
    ],
    nearbyIntro: 'Next to Hamilton:',
    cta: { h2: 'Moving out of a Hamilton apartment?', p: 'Get a clear quote, lift booking included.' },
    realJob: null,
  },
  {
    slug: 'nundah',
    tier: 2,
    persona: 'Unit renters near Nundah Village and the station, and house renters toward Wavell Heights',
    intro: `<p>Bond cleaning in Nundah 4012 for the unit blocks around Nundah Village and the station, and the older houses toward Wavell Heights, cleaned to your agent's exit checklist. Every full bond clean includes a free carpet steam clean, you get a room-by-room photo report, and if your agent flags anything we come back for a free re-clean ({reclean}).</p>`,
    local: {
      h2: `Rentals in Nundah`,
      paras: [
        `Nundah is built around Nundah Village and the train station, with Sandgate Road running through it. Within a short walk of the station there are plenty of unit blocks, many of them older walk-ups, along with a few newer buildings. Rentals here are popular with commuters and with people who want the village cafes and a quick trip into the city.`,
        `Head away from the station toward Wavell Heights and the streets turn to older houses, many of them timber or postwar, with timber floors, separate rooms and bathrooms that may not have been touched in decades. Units and houses alike tend to have original features and, in Brisbane's humid climate, a fair amount of mould in the wet areas.`,
        `Because the stock is older, the usual inspection points sit in the places newer homes do not have: deep aluminium window tracks, grout lines that have darkened over time and cupboards with years of residue inside. We quote from your photos so the price reflects the real condition, not an average.`,
      ],
    },
    access: {
      h3: `Walk-ups, stairs and parking around the Village`,
      html: `<p>Many Nundah unit blocks are walk-ups with no lift, so tell us the floor level when you book and we will bring the equipment up the stairs in one trip. Parking around Nundah Village is time-limited during the day, so we use your visitor space or driveway where the block has one and plan an early start when it does not. For houses toward Wavell Heights, the driveway is usually enough. If your block does have a lift, send the building manager's details and we will book it. We confirm the floor level and entry code before the day.</p>`,
    },
    checks: {
      h3: `What agents in Nundah check`,
      html: `<p>In older Nundah units and houses, agents tend to focus on the wet areas and the details that wear over decades. They are comparing the place with the entry report, so anything that has built up since then stands out. These are the items we see on exit lists most often:</p>`,
      items: [
        `Older bathrooms: grout lines, silicone and surface mould`,
        `Aluminium window and sliding door tracks`,
        `Timber floors in character homes, free of streaks and marks`,
        `Inside kitchen cupboards and drawers in older units`,
        `Light fittings, switches and exhaust fans`,
        `Carpet in unit bedrooms, vacuumed and steam cleaned`,
        `Balconies and small patios swept and washed`,
      ],
    },
    extra: {
      h2: `Old grout, mould and walk-up access in Nundah`,
      html: `<p>Grout that has turned grey is not always stained for good. We scrub grout by hand with a grout brush, treat surface mould on tiles, silicone and the ceiling, and rinse thoroughly so the bathroom dries well afterwards. Mould returns fast in a humid Brisbane bathroom, so we clean bathrooms late in the visit where we can. If the silicone is perished or the grout is cracked, that is a maintenance matter rather than a cleaning one, and we note it in your photo report so you are not blamed for it.</p>
<p>Aluminium tracks in older Nundah blocks are deep and narrow, so a quick wipe does not reach the grime. We vacuum the track, work a detail brush along its length and wipe the frames, sills and glass. Kitchen cupboards in older units are another quiet problem, because crumbs and old spills sit in corners nobody looked at during the tenancy. We clean inside every cupboard and drawer and degrease the oven and rangehood.</p>
<p>Timber floors in the character homes toward Wavell Heights get a damp mop with a cleaner suited to the finish, worked with the grain and without soaking the boards. Where a unit has carpeted bedrooms, carpet steam cleaning is included with the bond clean.</p>
<p>If your agent flags anything after the clean, book the free re-clean from your quote. Our <a href="/house-bond-cleaning-brisbane/">house bond cleaning</a> page covers the houses toward Wavell Heights, and the checklist is the same on every job.</p>`,
    },
    photos: ['shower', 'timberFloor'],
    photoIntro: `Shower grout and a timber floor, two details agents check in older Nundah homes. Results from our Brisbane jobs:`,
    servicesH2: `Bond cleaning Nundah: services tenants book`,
    services: [
      { slug: 'end-of-lease-cleaning-brisbane', anchor: 'end of lease cleaning in Nundah', why: 'units and houses' },
      { slug: 'carpet-steam-cleaning-brisbane', anchor: 'carpet cleaning in Nundah', why: 'carpeted units' },
      { slug: 'house-bond-cleaning-brisbane', anchor: 'house bond cleaning', why: 'older homes toward Wavell Heights' },
      { slug: 'oven-cleaning-brisbane', anchor: 'oven cleaning', why: 'older ovens' },
      { slug: 'window-cleaning-brisbane', anchor: 'window and track cleaning', why: 'deep aluminium tracks' },
      { slug: 'pet-owner-bond-cleaning-brisbane', anchor: 'pet owner bond clean', why: 'houses with yards and pets' },
    ],
    faqs: [
      { id: 'nu1', q: `Do you clean older walk-up units in Nundah?`, a: `Yes. Tell us the floor level when you book so we plan for the stairs, and send the building manager's details if there is a lift to book.` },
      { id: 'nu2', q: `Can you get mould and dark grout clean in an old bathroom?`, a: `Surface mould on tiles, grout and silicone, yes, scrubbed by hand. Mould caused by a leak or poor ventilation is a maintenance issue, and we note it in your photo report.` },
      { id: 'nu3', q: `How is a Nundah unit bond clean priced?`, a: `Send photos of the bathroom, kitchen and window tracks, and we reply within {replyTime}.` },
    ],
    nearbyIntro: `Moving from Nundah to a nearby suburb? We also clean these:`,
    cta: { h2: `Leaving a Nundah unit or older house?`, p: `Tell us the floor level and send a few photos for a clear quote.` },
    reviewId: 'zeeshan-a',
    realJob: null,
  },
  {
    slug: 'wavell-heights',
    tier: 2,
    persona: 'Families in post-war highsets',
    intro: `<p>Bond cleaning in Wavell Heights is mostly post-war highsets and family homes on bigger blocks. We clean them across Wavell Heights 4012 to the agent's exit checklist, upstairs and down, at a clear quote set from your photos: {price:b3} for a typical 3-bed. Expect the quote within {replyTime}, photos the same day, and a free re-clean {reclean} if anything we cleaned is flagged. {?freeCarpet}Every full bond clean includes a free carpet steam clean.{/freeCarpet}</p>`,
    local: {
      h2: `Rentals in Wavell Heights`,
      paras: [
        'Wavell Heights is mostly post-war highset family homes on bigger blocks, between Nundah and Chermside. Most have timber floors upstairs, internal or external stairs, and rooms, a laundry or storage underneath.',
        "Families leaving here are often moving with kids and pets in the same week, so the clean has to be done in one visit with no follow-up chasing.",
      ],
    },
    access: {
      h3: 'Downstairs rooms and laundries',
      html: "<p>Highset homes often have downstairs rooms or laundries; tell us if they're included in the lease. Driveway parking is almost always available.</p>",
    },
    checks: {
      h3: `What agents in Wavell Heights check`,
      html: '<p>Typical highset items for our bond cleaners in Wavell Heights:</p>',
      items: ['Timber floors upstairs', 'Stairs: treads, risers and handrails', 'Downstairs laundries', 'Patios and back decks', 'Ceiling fans in bedrooms'],
    },
    extra: {
      h2: 'Highsets, done top to bottom',
      html: '<p>We start upstairs and work down, so dust doesn\'t fall onto cleaned floors. Timber stairs get treads, risers and handrails wiped; downstairs rooms are cleaned like any other if they\'re in your lease. Families with a dog often combine the clean with carpets and flea treatment, which is our <a href="/pet-owner-bond-cleaning-brisbane/">pet owner bond clean</a>. Vacate cleaning in Wavell Heights is a full-day job for most 4-bed highsets.</p>',
    },
    photos: ['fan', 'showerScreen'],
    photoIntro: 'Fans upstairs, laundry downstairs. Two results from our Brisbane jobs:',
    servicesH2: 'Bond cleaning in Wavell Heights: family-home services',
    services: [
      { slug: 'house-bond-cleaning-brisbane', anchor: 'house bond cleaning', why: 'highsets and Queenslanders' },
      { slug: 'pet-owner-bond-cleaning-brisbane', anchor: 'pet owner bond clean', why: 'carpets, hair and fleas' },
      { slug: 'end-of-lease-cleaning-brisbane', anchor: 'end of lease cleaning in Wavell Heights', why: 'the full exit clean' },
      { slug: 'carpet-steam-cleaning-brisbane', anchor: 'carpet cleaning in Wavell Heights', why: 'carpeted bedrooms' },
      { slug: 'pressure-washing-brisbane', anchor: 'patio and driveway pressure washing', why: 'outdoor areas' },
    ],
    faqs: [
      { id: 'wh1', q: 'Do you clean downstairs rooms in highsets?', a: "Yes, if they're part of your lease. Include them when booking." },
      { id: 'wh2', q: 'Do you clean timber stairs?', a: 'Yes, treads, risers and handrails.' },
      { id: 'wh3', q: 'How much for a Wavell Heights highset?', a: 'Priced by bedrooms and bathrooms: {price:b3} for 3 bed, {price:b4} for 4 bed, with downstairs rooms on the quote.' },
      { id: 'wh4', q: 'How soon can you come?', a: 'Usually within a week. Larger homes take a full day, so give us your date early.' },
      { id: 'wh5', q: 'Do we need to be home during the clean?', a: "No. With kids and pets to move, most families leave us the keys. The photo report shows you everything." },
    ],
    nearbyIntro: 'Near Wavell Heights:',
    cta: { h2: 'Moving out of a Wavell Heights highset?', p: "Tell us what's downstairs and get your clear quote." },
    realJob: null,
  },
  {
    slug: 'stafford',
    tier: 2,
    persona: 'Renters in units and townhouses near Stafford City and Stafford Road',
    intro: `<p>Bond cleaning in Stafford 4053 for the units and townhouses near Stafford City and Stafford Road, cleaned to your agent's exit checklist. Every full bond clean includes a free carpet steam clean, you get a room-by-room photo report, and if your agent flags anything we come back for a free re-clean ({reclean}).</p>`,
    local: {
      h2: `Rentals in Stafford`,
      paras: [
        `Stafford sits around Stafford City shopping centre and Stafford Road, with a steady supply of rental units and townhouses close to the shops, the bus routes and the main roads into the city. Many of the complexes are small to medium, two or three storeys, with a mix of one, two and three-bedroom places.`,
        `Alongside them, the older streets still have lowset family houses, and newer townhouse developments have gone up on former house blocks. Townhouses typically have a compact kitchen, a small courtyard, a single or double garage and carpeted bedrooms upstairs, which means stairs and carpet are always part of the job.`,
        `Compact does not mean quick. In a small kitchen the oven, rangehood and cupboards are all within arm's reach of the inspector, and courtyards and garages are small enough that any neglect is obvious. We quote from your photos so the price reflects the actual layout rather than a guess.`,
      ],
    },
    access: {
      h3: `Gate codes, visitor parking and tight complexes`,
      html: `<p>Townhouse complexes around Stafford often have internal roads that are tight for a trade vehicle, a visitor space or two, and sometimes a gate code. Send us your unit number, the gate code and where visitors can park, and we will plan the arrival around it. If the complex has body corporate rules about trades or noise, tell us and we will follow them. Clearing the garage before we arrive speeds up the day, and if your removalists are still loading we start upstairs or in the bathrooms and leave the doors clear.</p>`,
    },
    checks: {
      h3: `What agents in Stafford check`,
      html: `<p>Agents inspecting Stafford units and townhouses usually go through the kitchen first, then the bathrooms, bedrooms and outdoor areas, with the entry report in hand. Common items on the list, each photographed for your report so you have the same evidence the agent does:</p>`,
      items: [
        `Compact kitchens: oven, cooktop, rangehood and inside the cupboards`,
        `Carpeted stairs and bedrooms, vacuumed and steam cleaned`,
        `Courtyards, sliding doors and their tracks`,
        `Garages swept, with cobwebs cleared from corners and ceilings`,
        `Bathrooms and ensuites: grout, screens, exhaust fans and mirrors`,
        `Air-con vents and filters in split or ducted systems`,
        `Laundry cupboards and wardrobe tracks`,
      ],
    },
    extra: {
      h2: `Compact kitchens, courtyards and carpeted stairs in Stafford townhouses`,
      html: `<p>In a compact townhouse kitchen there is nowhere for dirt to hide, so we work through it in a set order: cupboards and drawers inside, then the oven and cooktop, then the rangehood and filter, then benchtops, splashback and sink. Ovens are cleaned inside and out, including door glass and racks. A finished kitchen photographed at the end of the job gives you a clear record if your agent disagrees later.</p>
<p>Carpet is part of almost every Stafford townhouse clean, and stairs are the part tenants forget. Grit gathers at the nose of each step and shows under good light. Carpet steam cleaning is included with the bond clean. We vacuum every tread before steaming, so the stairs are done edge to edge along with the bedrooms.</p>
<p>Courtyards are small, but agents still check them. We sweep and wash the paving, wipe outdoor taps and light fittings, clean the sliding door and its track and clear cobwebs from the garage. Courtyard and garage work is listed as add-on lines on your quote, so tell us when you book if they are in your lease.</p>
<p>Bathrooms and ensuites in townhouses are small but busy. The shower screen, the grout, the vanity and the exhaust fan all get checked, and the mirror and taps need to be streak-free. Upstairs bathrooms next to carpeted landings need care so water does not run onto the floor. We work from the top floor down, so the stairs and living areas are cleaned last and left the way the agent will see them.</p>
<p>If your agent flags anything after the clean, book the free re-clean from your quote. For the full list of what a unit or townhouse clean covers, see our <a href="/end-of-lease-cleaning-brisbane/">end of lease cleaning</a> page.</p>`,
    },
    photos: ['bedroomCarpet', 'ovenDoor'],
    photoIntro: `Bedroom carpet and oven door glass, two staples of Stafford townhouse cleans. Results from our Brisbane jobs:`,
    servicesH2: `Bond cleaning Stafford: unit and townhouse services`,
    services: [
      { slug: 'end-of-lease-cleaning-brisbane', anchor: 'end of lease cleaning in Stafford', why: 'units, townhouses and lowsets' },
      { slug: 'carpet-steam-cleaning-brisbane', anchor: 'carpet steam cleaning', why: 'stairs and bedrooms' },
      { slug: 'pet-owner-bond-cleaning-brisbane', anchor: 'pet owner bond clean', why: 'courtyard dogs' },
      { slug: 'oven-cleaning-brisbane', anchor: 'oven cleaning', why: 'compact kitchens' },
      { slug: 'window-cleaning-brisbane', anchor: 'track and window cleaning', why: 'sliding doors to courtyards' },
    ],
    faqs: [
      { id: 'sf1', q: `Do you clean carpeted stairs in Stafford townhouses?`, a: `Yes. Each tread is vacuumed and steam cleaned along with the bedrooms, and the steam clean is included with every full bond clean.` },
      { id: 'sf2', q: `What do you need to access a Stafford complex?`, a: `Your unit number, the gate code if there is one, and where visitors can park. Tell us about any body corporate rules for trades when you book.` },
      { id: 'sf3', q: `How is a Stafford townhouse bond clean quoted?`, a: `Send photos of the kitchen, bathrooms, stairs and any courtyard or garage, and we reply within {replyTime}.` },
    ],
    nearbyIntro: `Moving a short way from Stafford City or Stafford Road? We also clean these nearby suburbs:`,
    cta: { h2: `Moving out of a Stafford unit or townhouse?`, p: `Send your gate code and a few photos and get a clear quote.` },
    reviewId: 'work-w',
    realJob: null,
  },
  {
    slug: 'everton-park',
    tier: 2,
    persona: 'Families in houses and townhouses near Everton Plaza and South Pine Road',
    intro: `<p>Bond cleaning in Everton Park 4053 for the family homes and townhouses near Everton Plaza and South Pine Road, cleaned to your agent's exit checklist. Every full bond clean includes a free carpet steam clean, you get a room-by-room photo report, and if your agent flags anything we come back for a free re-clean ({reclean}).</p>`,
    local: {
      h2: `Rentals in Everton Park`,
      paras: [
        `Everton Park stretches along South Pine Road and Stafford Road, with Everton Plaza as a local hub and parks and bushland close by. Rentals here lean towards family homes: lowset and highset houses on good-sized blocks, with townhouse complexes sitting between them along the main roads.`,
        `Houses tend to have a proper family kitchen, a separate laundry and a garage that has become storage over the years. Townhouses are smaller but usually have two storeys, a courtyard and a lock-up garage. Many tenants have kids, and many have a dog or cat, so scuffed walls, pet hair and worn carpet in a couple of bedrooms are common.`,
        `The pattern in Everton Park is a long list of everyday areas rather than one hard room. Kitchens, laundries and garages are used heavily for years, and agents expect all three to be clean, not just tidy. We quote from your photos so the price covers the whole list.`,
      ],
    },
    access: {
      h3: `Gate codes, driveways and body corporate rules`,
      html: `<p>Houses along the quieter streets nearly always have a driveway, which makes bringing in the carpet machine and a ladder simple. Townhouse complexes may have a gate code, visitor parking and body corporate rules about trades, so send us the details when you book and we will follow them. If you are juggling removalists and school pick-ups on the same day, give us your inspection time and we will plan the clean to finish before it, leaving you free to be at the new place.</p>`,
    },
    checks: {
      h3: `What agents in Everton Park check`,
      html: `<p>Family homes get used hard, and agents inspecting Everton Park rentals look closely at the rooms the household lived in most. They compare each room with the entry report, so wear and build-up show up fast. These items come up often on exit lists:</p>`,
      items: [
        `Family kitchens: oven, rangehood, cupboards and pantry shelves`,
        `Laundries: tub, cupboards, benchtop and the wall behind the machine`,
        `Garages swept, with cobwebs, shelves and floor marks dealt with`,
        `Pet hair on carpets, skirting boards, door seals and in vents`,
        `Scuffed walls in hallways and kids' rooms`,
        `Carpeted bedrooms and stairs, steam cleaned`,
        `Courtyards and patios swept and washed`,
      ],
    },
    extra: {
      h2: `Family kitchens, laundries and garages in Everton Park`,
      html: `<p>A family kitchen in Everton Park usually has a full-size oven, a rangehood with a filter, a pantry and a lot of cupboard space. We clean inside every cupboard and drawer, degrease the oven inside and out, wash the rangehood filter and wipe the benchtops and splashback. The pantry shelves are a regular surprise for tenants who have not emptied them in years, so clear them before we arrive.</p>
<p>Laundries and garages are the next two stops. In the laundry we clean the tub and taps, cupboards, benchtop and floor, and the wall and floor behind the machine once it has gone. In the garage we sweep the floor, clear cobwebs and wipe shelving and walls, which is listed as a separate line on your quote if the garage is part of your lease.</p>
<p>Pets are part of many Everton Park leases. Carpet steam cleaning is included with the bond clean. If your lease also asks for pet-related work, our <a href="/pet-owner-bond-cleaning-brisbane/">pet owner bond clean</a> covers carpets, pet hair and flea treatment through {pestPartner} in the same booking. Scuffed walls in hallways and bedrooms get spot cleaning as part of the clean, and full <a href="/wall-washing-brisbane/">wall washing</a> is quoted from photos if you need it.</p>
<p>Hallways and bedrooms need attention too. Kids' rooms collect scuffs, sticker marks and fingerprints around light switches and door frames, and a house with pets has hair along the skirting boards and in the vents. We wipe skirting boards, door frames and switches, vacuum vents and cupboard tracks, and photograph each bedroom when we finish so you can see the result.</p>
<p>If your agent flags anything after the clean, book the free re-clean from your quote.</p>`,
    },
    photos: ['cupboard', 'laundry'],
    photoIntro: `A kitchen cupboard and a laundry, two areas agents check in Everton Park family homes. Results from our Brisbane jobs:`,
    servicesH2: `Bond cleaning in Everton Park: services and add-ons`,
    services: [
      { slug: 'end-of-lease-cleaning-brisbane', anchor: 'end of lease cleaning in Everton Park', why: 'townhouses and family homes' },
      { slug: 'carpet-steam-cleaning-brisbane', anchor: 'carpet cleaning in Everton Park', why: 'stairs and bedrooms' },
      { slug: 'pressure-washing-brisbane', anchor: 'courtyard and garage cleaning', why: 'outdoor areas' },
      { slug: 'wall-washing-brisbane', anchor: 'wall spot cleaning', why: 'scuffs and marks' },
      { slug: 'oven-cleaning-brisbane', anchor: 'oven cleaning', why: 'family kitchens' },
      { slug: 'pet-owner-bond-cleaning-brisbane', anchor: 'pet owner bond clean', why: 'pets in the lease' },
    ],
    faqs: [
      { id: 'ep1', q: `Do you clean family kitchens, laundries and garages in Everton Park?`, a: `Yes. Kitchens and laundries are part of every bond clean, and the garage is an add-on listed as a separate line on your quote.` },
      { id: 'ep2', q: `Can you handle pet hair and scuffed walls?`, a: `Yes. Pet hair is cleaned from carpets, skirting and vents, and scuffed walls are spot cleaned. Full wall washing and the pet owner bond clean are quoted from your photos.` },
      { id: 'ep3', q: `How much notice do you need for an Everton Park house?`, a: `A few days to a week is usually enough outside the end of the month, when most leases finish. Tell us your handover date and we will say whether we can fit it. The price is confirmed in writing from your photos, with nothing added without your OK.` },
    ],
    nearbyIntro: `Moving a short way from South Pine Road or Everton Plaza? We also clean these nearby suburbs:`,
    cta: { h2: `Leaving an Everton Park house or townhouse?`, p: `Get a clear quote that covers the kitchen, laundry, garage and courtyard.` },
    reviewId: 'sarowar',
    realJob: null,
  },
  {
    slug: 'mitchelton',
    tier: 2,
    persona: 'Families in homes and renters in units near the station',
    intro: `<p>Bond cleaning in Mitchelton covers older family homes and newer units near Brookside and the station. We clean them across Mitchelton 4053 to the agent's exit checklist, at a clear quote from your photos: {price:b1} for a 1-bed unit, {price:b3} for a 3-bed house. Quotes come back within {replyTime}, the photo report on the day, and a free re-clean {reclean} if anything we cleaned is flagged. {?freeCarpet}Every full bond clean includes a free carpet steam clean.{/freeCarpet}</p>`,
    local: {
      h2: `Rentals in Mitchelton`,
      paras: [
        'Mitchelton centres on Brookside Shopping Centre and Mitchelton station, with older family homes and newer units nearby. It sits at the western edge of our area, and we clean here every week as part of our north-west run with Stafford and Everton Park.',
        'Family homes here are often lowsets with carpeted bedrooms and big windows onto the yard, while the newer units near the station are compact and quick.',
      ],
    },
    access: {
      h3: 'Parking near the station',
      html: '<p>Units near the station can have limited parking during the day. Tell us if there\'s a visitor space or driveway we can use. Family homes generally have driveway parking.</p>',
    },
    checks: {
      h3: `What agents in Mitchelton check`,
      html: '<p>What our bond cleaners in Mitchelton see on exit reports:</p>',
      items: ['Family-home floors', 'Windows, tracks and blinds', 'Carpeted bedrooms', 'Kitchens and pantries', 'Garages and patios'],
    },
    extra: {
      h2: 'Blinds and windows in family homes',
      html: '<p>Bigger homes mean more windows and more blinds. Blinds are dusted as standard in every bond clean; detailed slat-by-slat washing is available if they\'re grimy. Windows get tracks, sills, frames and inside glass, plus outside glass where it\'s safe from the ground. Vacate cleaning in Mitchelton family homes usually runs most of the day with a team of two.</p>',
    },
    photos: ['timberFloor', 'cupboard'],
    photoIntro: 'Carpeted bedrooms and fans: Mitchelton family-home basics. Results from our Brisbane jobs:',
    servicesH2: 'Bond cleaning Mitchelton: services families book',
    services: [
      { slug: 'house-bond-cleaning-brisbane', anchor: 'house bond cleaning', why: 'family homes' },
      { slug: 'end-of-lease-cleaning-brisbane', anchor: 'end of lease cleaning in Mitchelton', why: 'units near the station' },
      { slug: 'carpet-steam-cleaning-brisbane', anchor: 'carpet cleaning in Mitchelton', why: 'carpeted bedrooms' },
      { slug: 'window-cleaning-brisbane', anchor: 'window, track and blind cleaning', why: 'big windows and blinds' },
      { slug: 'oven-cleaning-brisbane', anchor: 'oven cleaning', why: 'family kitchens' },
    ],
    faqs: [
      { id: 'mt1', q: 'Do you service Mitchelton every week?', a: "Yes, it's part of our north-west run." },
      { id: 'mt2', q: 'Do you clean blinds?', a: 'Yes, dusted as standard, with detailed washing available.' },
      { id: 'mt3', q: 'How much is a bond clean for a 3-bed in Mitchelton?', a: 'From {price:b3} for three bedrooms and two bathrooms, confirmed from your photos, including carpet steam cleaning where needed.' },
      { id: 'mt4', q: 'Can you fit us in before the end of the month?', a: "Usually, if you book a week or so ahead. Tell us your date and we'll confirm straight away." },
      { id: 'mt5', q: 'Can you work with a lockbox?', a: 'Yes. Give us the code and we will email the photos and invoice once we have locked up.' },
    ],
    nearbyIntro: 'On the same north-west run:',
    cta: { h2: 'Moving out of a Mitchelton home?', p: 'Get a clear quote for the whole house in under a minute.' },
    realJob: null,
  },
];
