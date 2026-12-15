import type { ServiceContent } from '../../lib/types';
import { pick } from '../../data/faqs';
import { ticks, callout, rta, RTA_CARPET } from '../shared';

export const carpet: ServiceContent[] = [
  // ---------------------------------------------------------------------------
  // Tier 2 (ready to book) · Carpet steam cleaning
  {
    slug: 'carpet-steam-cleaning-brisbane',
    tier: 2,
    short: 'Hot water extraction with the receipt',
    icon: 'droplet',
    intro: `<p><strong>Complimentary with every bond clean. Also available on its own.</strong></p>
<p>In Queensland, carpets must be returned to the condition they were in at the start of your lease. If they were professionally cleaned when you moved in, or you had a pet, expect the agent to ask for a receipt. We steam clean with hot water extraction and give you the receipt.</p>
<p>Our end of lease carpet cleaning in Brisbane covers bedrooms, living areas and stairs across Brisbane's Southside and Greater Brisbane, booked on the same day as your bond clean. {carpet} Standalone carpet cleans are quoted in writing within {replyTime}. {pricing}</p>`,
    heroPhoto: 'carpet',
    heroAlt: 'End of lease carpet cleaning Brisbane: bedroom carpet before and after steam cleaning during a Brisbane bond clean',
    photos: ['carpet', 'bedroomCarpet', 'stairCarpet'],
    problem: {
      h2: 'Do the carpets really need doing?',
      quotes: ['"The agent just said \'carpets need to be professionally cleaned\'. Do they?"', '"The last carpet cleaner left them soaking wet the night before the inspection."'],
      paras: [
        "Carpet cleaning is the add-on renters are least sure about. Some agents ask for it on every exit, some only when there was a pet, and leases word it differently. Paying for a clean you don't need is annoying; skipping one you do need costs you more.",
        "Then there's the job itself. Carpets left wet, marks that come back as they dry, or no receipt to show the agent. We avoid all three.",
      ],
    },
    included: {
      h2: 'End of lease carpet cleaning in Brisbane: how we do it',
      groups: [
        { h3: 'Before we start', items: ['Pre-vacuum to lift grit and hair', 'Stains and traffic lanes pre-treated', 'We point out anything that may not lift'] },
        { h3: 'Hot water extraction', items: ['Hot water and rinse injected into the pile', 'Dirt and solution extracted with high suction', 'Edges and corners done by hand tool'] },
        { h3: 'After', items: ['Pile groomed so it dries evenly', 'Furniture pads if anything is moved back', 'Itemised receipt for your agent'] },
      ],
    },
    sections: [
      {
        id: 'qld-rule',
        eyebrow: 'The QLD carpet rule',
        h2: 'Do I have to steam clean carpets when I move out in QLD?',
        html: `<p>Only back to their starting standard. The RTA says carpets must be left in the same condition as at the start of the tenancy, less fair wear and tear. A professional clean can be required if the carpets were professionally cleaned when you moved in, or if you agreed to it in the lease because you had a pet. An agent also can't make you use their carpet cleaner or charge a set fee (${rta(RTA_CARPET, 'RTA: carpet cleaning and pest control')}).</p>
<p>In practice, check three places before you book:</p>${ticks(['Your entry condition report: does it say the carpets were professionally cleaned or steam cleaned?', 'Your lease and any pet approval: is a professional carpet clean written in as a condition?', 'Your agent\'s exit checklist: what exactly does it ask for?'])}${callout('If none of the three mention a professional clean and there was no pet, a thorough vacuum may be enough. If you are unsure, send us the wording and we will tell you what we would do.')}`,
        bg: 'bg',
      },
      {
        id: 'hot-water',
        eyebrow: 'The method',
        h2: 'What hot water extraction is, and why agents accept it',
        html: `<p>Hot water extraction, often called steam cleaning, is the carpet method most agents and manufacturers expect. A machine injects hot water and a cleaning solution into the pile, then pulls it straight back out with strong suction. The dirt, grease and residue leave with the water, instead of being pushed deeper or left behind as a sticky shampoo film.</p>
<p>That's different from a vacuum, which only lifts loose dust and hair, and different from a quick surface wipe. Done properly it lifts the grey traffic lanes in hallways, the body oils around beds and the dust that settles into living room carpet. We pre-vacuum first so grit doesn't turn to mud, and we control how much water goes in so the carpet is damp rather than soaked.</p>`,
      },
      {
        id: 'free-with-bond',
        eyebrow: 'Free with your bond clean',
        h2: 'Carpet steam cleaning is free with every full bond clean',
        html: `<p>{carpet}</p>${ticks(['Book your bond clean and the carpet clean goes on the same job and the same invoice', 'You get the itemised receipt for your agent in your photo report', 'Tell us about stairs and hallways when you send your photos so they are on your written quote'])}<p>Only need the carpets? That's fine too. Standalone carpet cleans are quoted from photos. {pricing}</p>`,
        bg: 'sand',
      },
      {
        id: 'stairs',
        eyebrow: 'Stairs and tricky spots',
        h2: 'Stair carpet, hallways and bedrooms',
        html: "<p>Stairs are where carpet takes the most wear: every tread has a worn nose and a dusty edge, and they're easy for an agent to check from the bottom step. We work them by hand tool, step by step, then groom the pile so the finish looks even. Bedrooms and hallways get the machine, with corners and edges done by hand. If you have a stain that needs separate attention, see <a href=\"/carpet-stain-removal-brisbane/\">carpet stain removal</a>.</p>",
      },
      {
        id: 'dry',
        eyebrow: 'Drying time',
        h2: 'How long carpets take to dry, and what to expect',
        html: `<p>Carpets are damp, not soaked, when we finish, and dry faster with windows open or the air-con running. Brisbane's humid summer days slow that down a little, so we usually clean carpets early in the bond clean and leave them to dry while we finish the kitchen and bathrooms. We don't soak carpets, which is what causes slow drying, shrinkage and that damp smell.</p>${ticks(['Walk on them in clean socks only until dry', 'Keep furniture off for a few hours, or use the pads we leave', 'Leave windows open or the air-con on'])}`,
      },
      {
        id: 'receipt',
        eyebrow: 'Proof',
        h2: 'Bond and carpet cleaning Brisbane, with the receipt agents ask for',
        html: "<p>You get an itemised receipt showing the rooms cleaned, the method and the date. It goes in your photo report with before and after shots of the carpets, ready to forward to your property manager. If you book carpets with your bond clean, everything is on one invoice.</p>",
        bg: 'sand',
      },
    ],
    price: {
      h2: 'Carpet steam cleaning Brisbane quotes',
      html: '<p>{carpet} Stairs, hallways and large living areas are counted as rooms on your quote. Pet treatment for urine and odour is quoted separately; see <a href="/pet-stain-odour-removal-brisbane/">pet stain and odour removal</a>.</p>',
    },
    faqs: [
      { id: 'cs1', q: 'Do I have to steam clean the carpets when I move out in QLD?', a: 'Only back to the condition at the start. If they were professionally cleaned at move-in or you agreed to it because of a pet, the agent can ask for it.' },
      { id: 'cs2', q: 'Is carpet cleaning included in the bond clean?', a: '{?freeCarpet}Yes. Carpet steam cleaning is complimentary with every bond clean.{/freeCarpet}{!freeCarpet}It\'s an add-on quoted per room.{/freeCarpet}' },
      { id: 'cs3', q: 'How long do carpets take to dry?', a: 'They are left damp, not soaked, and dry faster with windows open or the air-con on. Humid Brisbane days take longer.' },
      { id: 'cs4', q: 'Will you give me a receipt?', a: 'Yes, an itemised receipt you can forward to your agent.' },
      { id: 'cs5', q: 'Can my agent make me use their carpet cleaner?', a: 'No. In Queensland you can choose your own carpet cleaner.' },
      { id: 'cs6', q: 'What is hot water extraction?', a: 'A machine injects hot water and cleaning solution into the carpet, then extracts it with strong suction, pulling dirt out with it. It is what most people mean by steam cleaning.' },
      { id: 'cs7', q: 'Do you clean stair carpet?', a: 'Yes. Stairs are done step by step with a hand tool, and they are counted on your quote, so mention them when you send photos.' },
      ...pick('D27'),
    ],
    related: ['end-of-lease-cleaning-brisbane', 'pet-owner-bond-cleaning-brisbane', 'carpet-stain-removal-brisbane', 'pet-stain-odour-removal-brisbane'],
    cta: { h2: 'Carpets done, receipt in hand.', p: 'Add carpets to your bond clean, or book them on their own.' },
    areasIntro: "Carpet cleaning across Brisbane's Southside and Greater Brisbane, in every one of these suburbs.",
  },

  // ---------------------------------------------------------------------------
  // Tier 2 · Carpet stain removal
  {
    slug: 'carpet-stain-removal-brisbane',
    tier: 2,
    short: 'Honest advice on what will lift',
    icon: 'droplet',
    intro: `<p>Wine, coffee, makeup, rust and mystery marks. We treat stains before steam cleaning and tell you honestly which ones will lift and which are permanent, so there are no surprises at inspection.</p>
<p>Our carpet stain removal in Brisbane is for renters with a mark the agent will spot, booked on its own or with a carpet steam clean. Spot treatment is included with every carpet clean; stain-only visits are quoted from a photo within {replyTime}.</p>`,
    heroPhoto: 'carpetStain',
    heroAlt: 'Carpet stain removal Brisbane: bedroom carpet before and after steam cleaning during a Brisbane bond clean',
    photos: ['carpetStain', 'carpet'],
    problem: {
      h2: 'Paying for stains that never come out',
      quotes: ['"I paid for stain removal and the red wine mark was still there."'],
      paras: [
        "Not every stain can be removed, and a cleaner who promises otherwise is guessing. Bleach spots and some dyes have changed the colour of the fibre itself, so there's nothing left to clean out.",
        "We'd rather tell you that before we start. You see a photo of each stain in your quote with our honest call: likely to lift, likely to fade, or likely to stay.",
      ],
    },
    included: {
      h2: 'Stain removal and spot cleaning carpet',
      groups: [
        { h3: 'Assess', items: ['Test the fibre type: wool, nylon or polyester', 'Identify the stain and how old it is'] },
        { h3: 'Treat', items: ['Matched spotter for each stain type', 'Agitated gently, never scrubbed hard', 'Rinsed and extracted so it doesn\'t wick back'] },
        { h3: 'Report', items: ['Before and after photo of each stain', 'Note of anything that is permanent'] },
      ],
    },
    sections: [
      {
        id: 'guide',
        eyebrow: 'Stain by stain',
        h2: 'What usually comes out, and what might not',
        html: `<div class="table-wrap"><table><thead><tr><th>Stain</th><th>Our honest view</th></tr></thead><tbody>
<tr><td>Red wine</td><td>Fresh: usually lifts. Old and set: usually fades a lot, sometimes a faint shadow stays.</td></tr>
<tr><td>Coffee and tea</td><td>Usually lifts well with a tannin spotter.</td></tr>
<tr><td>Makeup and foundation</td><td>Usually lifts; oily makeup needs a solvent spotter first.</td></tr>
<tr><td>Rust</td><td>Often lifts with a rust remover; very old rust can leave a mark.</td></tr>
<tr><td>Ink and marker</td><td>Depends on the ink. Ballpoint often lifts; permanent marker often fades but stays.</td></tr>
<tr><td>Pet urine</td><td>The mark usually lifts. The smell needs <a href="/pet-stain-odour-removal-brisbane/">enzyme treatment</a>.</td></tr>
<tr><td>Bleach and nail polish remover</td><td>Permanent. The colour has been removed from the fibre, so it needs a carpet repair, not a clean.</td></tr>
</tbody></table></div>`,
        bg: 'bg',
      },
      {
        id: 'permanent',
        eyebrow: 'Honest advice',
        h2: 'If a stain is permanent',
        html: "<p>We'll tell you, and suggest the next step: a patch repair by a carpet layer, or talking to the agent about whether it's on your entry condition report. Spills during the tenancy are usually the tenant's responsibility rather than fair wear and tear, so knowing early gives you time to deal with it.</p>",
      },
    ],
    price: {
      h2: 'Carpet stain removal in Brisbane: prices',
      html: '<p>Spot treatment is included in our carpet steam clean ({carpet}). A stain-only visit is quoted from a photo, so you know the price and our honest expectation before we come.</p>',
    },
    faqs: [
      { id: 'st1', q: 'Can every carpet stain be removed?', a: "No. Most food, drink and dirt stains lift, but bleach marks, dyes and old rust can be permanent. We'll tell you honestly before we start." },
      { id: 'st2', q: "Will I be charged for stains you can't remove?", a: "You pay the price agreed up front. We'll say beforehand which stains are likely to stay." },
      { id: 'st3', q: 'Do stains count as fair wear and tear?', a: 'Usually not. Stains from spills are normally the tenant\'s responsibility.' },
      { id: 'st4', q: 'Should I try to remove stains myself first?', a: 'Avoid harsh chemicals or scrubbing. They can set the stain or damage the fibres.' },
      { id: 'st5', q: 'Is stain treatment part of the steam clean?', a: 'Spot treatment is included with our carpet steam clean.' },
    ],
    related: ['carpet-steam-cleaning-brisbane', 'pet-stain-odour-removal-brisbane', 'pet-owner-bond-cleaning-brisbane', 'end-of-lease-cleaning-brisbane'],
    cta: { h2: 'Send a photo of the stain.', p: "We'll tell you honestly whether it will lift, and what it costs." },
    areasIntro: 'Stain removal across all of these suburbs we clean.',
  },

  // ---------------------------------------------------------------------------
  // Tier 2 · Pet stain & odour removal
  {
    slug: 'pet-stain-odour-removal-brisbane',
    tier: 2,
    short: 'Enzyme treatment so the smell stays gone',
    icon: 'paw',
    intro: `<p>Pet urine soaks below the carpet surface, so a standard steam clean can leave the smell behind. We use an enzyme treatment on affected areas before extraction to break down the source of the odour.</p>
<p>Our pet stain and odour removal in Brisbane is for dog and cat owners before a pet-clause inspection, or anyone living with the smell. Priced per area from a photo, quoted within {replyTime}, usually done with the carpet steam clean.</p>`,
    heroPhoto: 'carpet',
    heroAlt: 'Pet stain and odour removal Brisbane: bedroom carpet before and after steam cleaning during a Brisbane bond clean',
    photos: ['carpet'],
    problem: {
      h2: 'Why the smell comes back',
      quotes: ['"The carpet looked fine after cleaning. Two days later the smell was back."'],
      paras: [
        "Pet urine doesn't stay on top of the carpet. It soaks through the pile into the backing and the underlay, where hot water extraction alone can't reach. As the carpet dries, the smell wicks back up, often after the inspection has been booked.",
        "Pet clauses in Queensland leases often ask for a professional carpet clean at the end. If the agent can still smell it, that clean hasn't done its job.",
      ],
    },
    included: {
      h2: 'Pet odour carpet cleaning, step by step',
      groups: [
        { h3: 'Find it', items: ['UV light to find old urine spots you can\'t see', 'Map the affected areas before we quote'] },
        { h3: 'Break it down', items: ['Enzyme treatment applied deep into the pile', 'Left to dwell so it breaks down the urine salts', 'Hot water extraction to remove it all'] },
        { h3: 'Finish', items: ['Pet hair and pet dander cleaning from carpets, vents and skirting', 'Deodoriser on the treated areas'] },
      ],
    },
    sections: [
      {
        id: 'enzyme',
        eyebrow: 'How enzymes work',
        h2: 'Pet stain removal that treats the source',
        html: "<p>Enzyme cleaners contain proteins that break urine down into simple compounds that can then be rinsed out. They need time to work, which is why we apply them first and extract last. In most homes that removes the smell completely. Where urine has soaked right into the underlay over months, the underlay may need replacing, and we'll tell you before you pay for something that won't fix it.</p>",
        bg: 'bg',
      },
      {
        id: 'bundle',
        eyebrow: 'One booking',
        h2: 'Part of the pet owner bond clean',
        html: '<p>Leaving a rental with a pet? Our <a href="/pet-owner-bond-cleaning-brisbane/">pet owner bond clean</a> bundles the bond clean, carpet steam clean, pet odour treatment and flea treatment by a licensed partner, with every receipt your agent asks for.</p>',
        component: 'packages',
      },
    ],
    price: {
      h2: 'Pet stain and odour removal in Brisbane: prices',
      html: '<p>Priced per treated area on top of the carpet clean, quoted from photos. Spot odour treatment is included in the pet owner bond clean bundle ({price:packagePet} for a 2-bed).</p>',
    },
    faqs: [
      { id: 'po1', q: 'Why does pet smell come back after cleaning?', a: 'Urine soaks below the carpet surface. Without an enzyme treatment the source stays behind.' },
      { id: 'po2', q: 'Can you remove dog urine smell?', a: 'In most cases, yes, using enzyme treatment and hot water extraction. Heavily soaked underlay may need replacing.' },
      { id: 'po3', q: 'Do I need flea treatment too?', a: 'Only if your lease requires it or there are fleas. We arrange it through a licensed partner.' },
      { id: 'po4', q: 'Do you remove pet hair?', a: 'Yes, from carpets, skirting, vents and soft furnishings.' },
      { id: 'po5', q: 'Is it included in the pet owner bond clean?', a: 'Yes, spot odour treatment is part of that bundle.' },
      ...pick('A4'),
    ],
    related: ['pet-owner-bond-cleaning-brisbane', 'carpet-steam-cleaning-brisbane', 'carpet-stain-removal-brisbane', 'end-of-lease-cleaning-brisbane'],
    cta: { h2: 'Get rid of the smell, not just the mark.', p: 'Send photos of the affected areas for a clear quote.' },
    areasIntro: 'Pet odour treatment for rentals across all of these suburbs.',
  },

  // ---------------------------------------------------------------------------
  // Tier 2 · Mattress cleaning
  {
    slug: 'mattress-cleaning-brisbane',
    tier: 2,
    short: 'Low-moisture steam clean, photographed',
    icon: 'bed',
    intro: `<p>Mattress cleaning in Brisbane is for tenants leaving a furnished rental and anyone who wants a fresh bed. We steam clean and deodorise mattresses, treat stains, and use a low-moisture method so the mattress is not left soaked.</p>
<p>We clean mattresses for renters across Brisbane's Southside and Greater Brisbane, for singles through to kings. It's booked with a furnished bond clean or on its own. {pricing} Quotes arrive in writing within {replyTime}.</p>`,
    heroPhoto: 'mattress',
    heroAlt: 'Mattress cleaning Brisbane uses the same hot water extraction as this bedroom carpet, shown before and after steam cleaning during a Brisbane bond clean',
    photos: ['mattress'],
    problem: {
      h2: 'Mattresses on the inventory',
      quotes: ['"The inventory listed the mattress as \'clean, no stains\'. It wasn\'t any more."'],
      paras: [
        "In a furnished rental, the mattress is on the inventory like any other item, and agents do lift the sheets at the final inspection. A sweat mark or a spilled drink can turn into a claim for a replacement.",
        "A proper mattress clean takes about an hour per mattress and, done with low moisture, leaves the bed ready to use again much sooner than a soaked one.",
      ],
    },
    included: {
      h2: 'Mattress steam cleaning process',
      groups: [
        { h3: 'Dry clean first', items: ['Vacuumed with a HEPA filter for dust and dust mites', 'Seams, piping and buttons done by hand'] },
        { h3: 'Treat', items: ['Organic stains pre-treated', 'Low-moisture hot water extraction', 'Deodorised'] },
        { h3: 'Dry', items: ['Left to air-dry with windows open or a fan', 'Photo of each side in your report'] },
      ],
    },
    sections: [
      {
        id: 'when',
        eyebrow: 'When it is required',
        h2: 'Furnished rental mattress cleaning: when the lease asks for it',
        html: `<p>Check two places: the lease and the inventory. If either says mattresses were professionally cleaned at the start, the agent can expect the same at the end. If they're listed as "clean" and they're now stained, cleaning is usually cheaper than a replacement claim. If neither applies and the mattress is clean, you probably don't need it.</p>${callout('Mattress protectors are worth it in a furnished rental. They make this whole page unnecessary.', true)}`,
        bg: 'bg',
      },
      {
        id: 'method',
        eyebrow: 'Low moisture',
        h2: 'How we steam clean a mattress without soaking it',
        html: `<p>A mattress holds moisture far longer than carpet, so a soaking wet clean is the fastest way to a damp, musty bed. We vacuum first with a HEPA filter to lift dust and dust mites, work the seams and piping by hand, then use a low-moisture hot water extraction pass to lift sweat, body oils and marks. A fan or open windows finish the drying.</p>${ticks(['Both sides cleaned where the mattress can be turned', 'Organic stains such as sweat, drinks and body fluids pre-treated before extraction', 'Deodoriser to lift stale smells', 'A photo of each side in your report'])}`,
      },
      {
        id: 'bracken-ridge',
        eyebrow: "Brisbane's Southside and Greater Brisbane",
        h2: 'Mattress cleaning in Bracken Ridge and nearby suburbs',
        html: `<p>Many of our mattress cleans are in family homes and furnished units around <a href="/bond-cleaning-bracken-ridge/">Bracken Ridge</a>, Aspley and North Lakes, where tenants leave a bed behind for the next occupant or move their own to a new place. We can do the mattress on the same visit as your bond clean, so there is one booking, one invoice and one photo report, whichever suburb you are leaving.</p>
<p>Brisbane's warm, humid climate is hard on mattresses. Sweat, humidity and a closed-up bedroom over summer can leave marks and a stale smell, and children and pets add their own. That's why we dry-clean first and keep the water to a minimum.</p>`,
        bg: 'sand',
      },
      {
        id: 'stains',
        eyebrow: 'Stains',
        h2: 'What a mattress clean can and can\'t fix',
        html: "<p>Most organic stains improve a lot after pre-treatment and extraction. Old, set stains may fade rather than disappear, and we tell you which is likely from your photo before you book. A mattress that has been badly soaked, has visible mould through the fabric or is worn out is a replacement job, not a clean. If we think that applies, we say so rather than charge you for a clean that won't fix it.</p>",
      },
      {
        id: 'own-bed',
        eyebrow: 'Your own mattress',
        h2: 'Mattress steam cleaning before a move',
        html: "<p>Moving your own bed into a new place? It's the easiest time to clean it, while it's out of the frame and before it goes into a fresh bedroom. Steam cleaning lifts dust mites, sweat marks and the smell that builds up over years, and the low-moisture method keeps drying time short in most Brisbane weather. Book it on the same day as your <a href=\"/move-out-cleaning-brisbane/\">move-out clean</a> and we'll do it before the removalists load it.</p>",
      },
    ],
    price: {
      h2: 'Mattress cleaning in Brisbane: prices',
      html: '<p>Priced per mattress from your photos, with a small extra for double-sided cleaning. {pricing} Booked with a <a href="/furnished-property-bond-cleaning-brisbane/">furnished bond clean</a>, it goes on the same invoice.</p>',
    },
    faqs: [
      { id: 'ma1', q: 'Do I need to clean the mattress in a furnished rental?', a: "If the inventory or lease says so, or it's stained. Check your condition report." },
      { id: 'ma2', q: 'How long until I can sleep on it?', a: 'We use low moisture, so it dries much faster than a soaked mattress. Open windows or a fan help, and humid Brisbane days take longer.' },
      { id: 'ma3', q: 'Can you remove stains from a mattress?', a: 'Most organic stains improve a lot; some old stains may remain.' },
      { id: 'ma4', q: 'Is it safe for kids and pets?', a: 'Yes. We use low-toxicity products and hot water extraction.' },
      { id: 'ma5', q: 'Can you do it with the bond clean?', a: 'Yes, add it when you book.' },
      { id: 'ma6', q: 'Do you clean mattresses in Bracken Ridge?', a: 'Yes. We clean mattresses across Bracken Ridge, Aspley, North Lakes and the rest of our service area, on their own or with a bond clean.' },
    ],
    related: ['furnished-property-bond-cleaning-brisbane', 'upholstery-cleaning-brisbane', 'carpet-stain-removal-brisbane', 'pet-stain-odour-removal-brisbane'],
    cta: { h2: 'A fresh mattress, steam cleaned.', p: 'Add it to your bond clean or book it on its own.' },
    areasIntro: 'Mattress cleaning in every suburb we serve.',
  },

  // ---------------------------------------------------------------------------
  // Tier 2 · Upholstery & sofa cleaning
  {
    slug: 'upholstery-cleaning-brisbane',
    tier: 2,
    short: 'Fabric and leather, cleaned on site',
    icon: 'sofa',
    intro: `<p>Fabric and leather sofas, dining chairs and ottomans, cleaned on site. Ideal for furnished rentals at the end of a lease, or for your own furniture before you move it into a new place.</p>
<p>Our upholstery cleaning in Brisbane is priced per seat from {price:sofaSeat}, quoted within {replyTime}, and usually dry in a few hours.</p>`,
    heroPhoto: 'bedroomCarpet',
    heroAlt: 'Upholstery cleaning Brisbane uses the same hot water extraction as this bedroom carpet, shown before and after steam cleaning in Brisbane',
    photos: ['bedroomCarpet', 'carpet'],
    problem: {
      h2: 'Furniture on the inventory, and fabric you don\'t want ruined',
      quotes: ['"I was scared a cleaner would shrink the sofa covers."'],
      paras: [
        "A furnished lease puts the landlord's sofa on your inventory. Food marks, pet hair and that grey line where heads rest are all things an agent can note at the exit inspection.",
        "The worry with upholstery is damage: shrinking, colour run or water marks. That's why we identify the fabric and spot test before anything else.",
      ],
    },
    included: {
      h2: 'Sofa cleaning Brisbane: what we do',
      groups: [
        { h3: 'Couch cleaning (fabric)', items: ['Vacuumed, including under cushions', 'Pre-treated for marks and body oils', 'Low-moisture extraction, cushions and frame'] },
        { h3: 'Leather cleaning', items: ['pH-balanced leather cleaner', 'Conditioned to stop cracking'] },
        { h3: 'Other pieces', items: ['Dining chairs, ottomans and bedheads', 'Pet hair removal'] },
      ],
    },
    sections: [
      {
        id: 'methods',
        eyebrow: 'Fabric vs leather',
        h2: 'The right method for each material',
        html: "<p>Every sofa has a care code, usually on a tag under a cushion. \"W\" means water-based cleaning is fine, \"S\" means solvent only, \"WS\" means either, and \"X\" means vacuum only. We follow the tag. Leather gets a gentle cleaner and conditioner rather than water extraction.</p>",
        bg: 'bg',
      },
      {
        id: 'spot-test',
        eyebrow: 'Spot test policy',
        h2: 'We spot test first, every time',
        html: "<p>Before cleaning a whole piece, we test a hidden area for colour run and shrinkage. If the test shows a risk, we stop and tell you, and you don't pay for a clean we can't do safely.</p>",
      },
      {
        id: 'furnished',
        eyebrow: 'Furnished leases',
        h2: 'Couch cleaning for a furnished rental inspection',
        html: "<p>If your lease includes the landlord's sofa or dining setting, check the inventory for the words \"clean\" or \"professionally cleaned\". Agents look for food marks on seat cushions, a grey band where heads rest, and pet hair in the seams. We clean the frame and every cushion, and photograph each piece for your report, so the furniture is covered by the same evidence as the rest of the property. Book it with a <a href=\"/furnished-property-bond-cleaning-brisbane/\">furnished property bond clean</a> for one visit and one invoice.</p>",
        bg: 'bg',
      },
    ],
    price: {
      h2: 'Upholstery cleaning in Brisbane: prices',
      html: '<p>{price:sofaSeat} per seat. A three-seater is three seats; dining chairs and ottomans are priced per item on your quote.</p>',
    },
    faqs: [
      { id: 'up1', q: 'Do you clean fabric and leather sofas?', a: 'Yes, with methods suited to each. We spot test first.' },
      { id: 'up2', q: 'How long does upholstery take to dry?', a: 'Usually a few hours.' },
      { id: 'up3', q: 'Can you clean dining chairs and ottomans?', a: 'Yes, priced per item.' },
      { id: 'up4', q: 'Is it worth cleaning my sofa before moving?', a: "Yes, it's the easiest time, before it goes into your new place." },
      { id: 'up5', q: 'Do you clean furnished rental furniture for the bond?', a: 'Yes, as part of a furnished property clean or on its own.' },
    ],
    related: ['furnished-property-bond-cleaning-brisbane', 'mattress-cleaning-brisbane', 'carpet-stain-removal-brisbane', 'pet-stain-odour-removal-brisbane'],
    cta: { h2: 'Sofa clean before the move.', p: 'Send a photo and the care tag for a clear quote.' },
    areasIntro: 'On-site upholstery cleaning across these suburbs.',
  },
];
