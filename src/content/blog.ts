/**
 * Blog posts (tier 4, researching). Each answers one real question, links to one
 * service page and one or two suburb pages, and carries Article + FAQPage schema.
 * Inline photos: place <!--BLOG_PHOTO:photoKey--> markers in html.
 */
import type { ImageMetadata } from 'astro';
import type { Faq } from '../data/faqs';
import type { PhotoKey } from '../data/photos';
import { business } from '../config/site';
import { rta, RTA_CARPET, RTA_CLEAN, RTA_END } from './shared';
import { southsidePosts } from './blog-southside';

export interface Post {
  slug: string;
  title: string;
  /** Optional <title> override (defaults to title | brand) */
  metaTitle?: string;
  description: string;
  published: string;
  /** ISO date shown as “Last updated” */
  updated?: string;
  readMins: number;
  query: string;
  excerpt: string;
  html: string;
  faqs: Faq[];
  /** Byline; defaults to Abdul Basit on legacy posts */
  author?: string;
  /** Dedicated 1600×900 top image (Southside batch) */
  heroImage?: ImageMetadata;
  heroAlt?: string;
  featuredPhoto?: PhotoKey;
  printChecklist?: boolean;
}

const legacyPosts: Post[] = [
  {
    slug: 'bond-cleaning-checklist-qld',
    title: 'Bond Cleaning Checklist QLD: How to Get Your Full Bond Back in Brisbane',
    metaTitle: 'Bond Cleaning Checklist QLD (2026): Get Your Full Bond Back',
    description:
      'Room-by-room bond cleaning checklist for Brisbane renters, plus the QLD rules on carpets, the Form 14a exit report and bond refunds.',
    published: '2026-12-02',
    updated: '2026-12-02',
    readMins: 12,
    query: 'bond cleaning checklist qld',
    excerpt:
      'Queensland rules, a room-by-room tick list, the 10 spots agents check first, Form 14a and how your bond refund works.',
    featuredPhoto: 'bathroom',
    printChecklist: true,
    html: `<p><strong>Quick answer:</strong> In Queensland you must leave your rental in the same condition it was in when you moved in, allowing for fair wear and tear. Dirt, grease and grime are not fair wear and tear. You don't have to use professional cleaners, and your agent can't make you use a particular company. Clean room by room against your entry condition report, fill in your exit condition report (Form 14a), and hand it in with your keys.</p>
<p>Moving out is stressful enough without arguing over your bond. This guide covers what Queensland law actually requires, a room-by-room checklist, the spots property managers check first, and how the bond refund works after you hand back the keys.</p>

<h2>What QLD law says you have to clean</h2>
<p>The Residential Tenancies Authority (RTA) sets the rules for Queensland rentals. Four of them matter most when you move out:</p>
<ul>
<li><strong>Same condition as the start.</strong> You must leave the property as it was when you moved in, except for fair wear and tear. Fair wear and tear does not include dirt, grime, grease or damage you caused.</li>
<li><strong>You're not responsible for what was already there.</strong> Damage or poor condition recorded at the start of your lease is not yours to fix.</li>
<li><strong>Professional cleaners are optional.</strong> You can clean it yourself or hire someone. Your agent can't require a specific cleaning company, a set fee, or a better standard than when you moved in.</li>
<li><strong>Carpets go back to their starting standard.</strong> If the carpets were professionally cleaned before you moved in, they need to be cleaned to that same standard when you leave. If you agreed to carpet cleaning or pest control as a condition of keeping a pet, that agreement applies.</li>
</ul>
<p>Pest control works the same way. The owner must hand over a pest-free property, and you must keep it that way. You can't be charged for pests that were there before you.</p>

<h2>Before you start: three things to gather</h2>
<ol>
<li><strong>Your entry condition report (Form 1a)</strong> and any move-in photos. Your exit clean is judged against these. If you don't have a copy, ask your property manager for it now.</li>
<li><strong>Your lease.</strong> Check for special terms about carpets, pets or gardens.</li>
<li><strong>Time.</strong> A full bond clean of a 2-bedroom unit takes most of a day, longer if the oven or carpets need serious work. Leave a buffer before your key handover in case anything needs a second go.</li>
</ol>

<h2>The room-by-room bond cleaning checklist</h2>
<p>Work from the top of each room down: ceilings and fans first, floors last.</p>

<h3>Kitchen</h3>
<ul class="checklist">
<li class="cb">Oven inside and out, including racks, trays and the glass between the door panels (<a href="/oven-cleaning-brisbane/">oven cleaning</a>)</li>
<li class="cb">Cooktop, knobs and the wall behind it</li>
<li class="cb">Rangehood surface and filters (soak or replace the filters)</li>
<li class="cb">Inside and outside every cupboard and drawer, including the shelf edges</li>
<li class="cb">Benchtops, splashback and grout</li>
<li class="cb">Sink, tap and drain, polished dry</li>
<li class="cb">Dishwasher seal and filter</li>
<li class="cb">Fridge space: the floor and walls where the fridge stood</li>
</ul>
<!--BLOG_PHOTO:oven-->

<h3>Bathroom and toilet</h3>
<ul class="checklist">
<li class="cb">Shower screen and doors, with soap scum and water marks removed</li>
<li class="cb">Tiles and grout on walls and floor</li>
<li class="cb">Bath, including the outside panel</li>
<li class="cb">Vanity inside and out, plus the basin and taps</li>
<li class="cb">Mirror and cabinet shelves</li>
<li class="cb">Toilet inside, outside, the base and behind the bowl</li>
<li class="cb">Exhaust fan cover</li>
<li class="cb">Any mould on ceilings or silicone (check whether it was noted at the start)</li>
</ul>
<!--BLOG_PHOTO:shower-->

<h3>Bedrooms and living areas</h3>
<ul class="checklist">
<li class="cb">Ceiling fans and light fittings</li>
<li class="cb">Air-conditioner filters and vents</li>
<li class="cb">Inside wardrobes, including shelves, rails and tracks</li>
<li class="cb">Skirting boards and door frames</li>
<li class="cb">Light switches and power points</li>
<li class="cb">Marks on walls (spot-clean gently and test first)</li>
</ul>

<h3>Windows, doors and tracks</h3>
<ul class="checklist">
<li class="cb">Window glass inside, plus the outside where you can safely reach</li>
<li class="cb">Window sills and tracks, vacuumed then wiped</li>
<li class="cb">Sliding door tracks</li>
<li class="cb">Fly screens</li>
<li class="cb">Blinds, dusted or washed according to their type</li>
</ul>

<h3>Laundry</h3>
<ul class="checklist">
<li class="cb">Tub and tap</li>
<li class="cb">Cupboards inside and out</li>
<li class="cb">Behind and under where the washing machine and dryer stood</li>
<li class="cb">Dryer lint filter, if the dryer belongs to the property</li>
</ul>

<h3>Floors and carpets</h3>
<ul class="checklist">
<li class="cb">Hard floors vacuumed then mopped, edges and corners included</li>
<li class="cb">Carpets vacuumed, plus steam cleaned if they were cleaned before you moved in or your lease requires it (<a href="/carpet-steam-cleaning-brisbane/">carpet steam cleaning</a>)</li>
<li class="cb">Stains treated before steam cleaning</li>
</ul>
<!--BLOG_PHOTO:bedroomCarpet-->

<h3>Outside, balcony and garage</h3>
<ul class="checklist">
<li class="cb">Balcony or patio swept and mopped, with balustrades wiped</li>
<li class="cb">Garage swept, with oil stains treated</li>
<li class="cb">Rubbish and recycling removed, and the bins emptied</li>
<li class="cb">Gardens and lawns as your lease requires</li>
</ul>
<p>If your rental was furnished, check every item against the inventory and clean each one.</p>

<h2>The 10 spots property managers check first</h2>
<p>These are the items that most often show up on a failed exit report:</p>
<ol>
<li>The oven, and the glass inside the door</li>
<li>Rangehood filters</li>
<li>Window and sliding door tracks</li>
<li>Shower screens and grout</li>
<li>Exhaust fans</li>
<li>Ceiling fan blades</li>
<li>Skirting boards</li>
<li>Light switches and power points</li>
<li>Inside cupboards and drawers</li>
<li>Behind and under the fridge and washing machine spots</li>
</ol>
<p>If you only have time to double-check part of the house, check these.</p>

<h2>Fill in your exit condition report (Form 14a)</h2>
<p>Once the property is clean and empty, complete the <strong>exit condition report (Form 14a)</strong>. Go room by room, comparing it with your entry report. Ideally you and your property manager walk through it together. If not, you fill it in first and hand it over with the keys.</p>
<p>Take dated photos of every room as you finish. Your property manager must send you a completed copy within <strong>three business days</strong>, so check it against your own notes and photos when it arrives.</p>

<h2>How your bond refund works</h2>
<ol>
<li><strong>Apply for the refund</strong> with Form 4 (Refund of rental bond) or through the RTA's online bond refund service.</li>
<li><strong>If everyone agrees,</strong> the RTA aims to process it the same day, and the money can take up to three business days to reach your account.</li>
<li><strong>If someone disagrees,</strong> the RTA pays out any amount that isn't in dispute and holds the rest. The other party has 14 days to lodge a dispute. If they don't, the bond is paid as the first request asked.</li>
<li><strong>If your agent claims part of the bond,</strong> they must give you supporting evidence within 14 days of the claim or dispute.</li>
</ol>
<p>This is where photos matter. A dated, room-by-room photo record of your clean is your best evidence if a deduction is disputed.</p>

<h2>Should you do it yourself or hire bond cleaners?</h2>
<p><strong>Doing it yourself</strong> costs only supplies and your time, but a proper bond clean is a full day or more of hard work. Ovens, grout and window tracks take longer than most people expect. Carpets usually need a hired steam cleaner.</p>
<p><strong>Hiring <a href="/end-of-lease-cleaning-brisbane/">end of lease cleaners</a></strong> saves the time and the stress. When you compare quotes, check four things:</p>
<ul>
<li><strong>A clear quote,</strong> confirmed in writing before the job starts</li>
<li><strong>What's included,</strong> especially the oven, walls, windows and carpets</li>
<li><strong>What happens if the agent finds something,</strong> and how quickly they'll come back</li>
<li><strong>Proof of the clean,</strong> such as photos you can show your agent</li>
</ul>

<h2>How Bond Cleaning Brisbane Co. helps</h2>
<p>Our <a href="/">bond cleaning Brisbane</a> team cleans rentals across Brisbane's Northside, West, Ipswich and Moreton Bay, from the CBD, New Farm and Fortitude Valley up to Chermside, Aspley, North Lakes, Kallangur and Petrie. Every bond clean comes with a clear quote from your photos, a room-by-room photo report you can send to your agent, and a <strong>free carpet steam clean</strong>. <a href="/contact/">Get your free quote</a>.</p>

<p><em>This guide is general information based on RTA guidance, not legal advice. Check your own lease and the RTA website for your situation.</em></p>
<p><strong>Sources:</strong> <a href="https://rta.qld.gov.au/ending-a-tenancy/vacating-a-property/cleaning">RTA: Cleaning when vacating</a> · <a href="https://www.rta.qld.gov.au/renting/ending-a-tenancy/bond-refunds/carpet-cleaning-and-pest-control">RTA: Carpet cleaning and pest control</a> · <a href="https://www.rta.qld.gov.au/Renting/Ending-a-tenancy/Exit-condition-report.html">RTA: Exit condition report</a> · <a href="https://www.rta.qld.gov.au/renting/ending-a-tenancy/bond-refunds">RTA: Bond refunds</a></p>`,
    faqs: [
      {
        id: 'bcq1',
        q: 'Do I have to hire professional cleaners when I move out in QLD?',
        a: "No. Queensland tenants can clean the property themselves. Your agent can't require a particular cleaning company or a set fee. What matters is that the property is in the same condition as when you moved in, allowing for fair wear and tear.",
      },
      {
        id: 'bcq2',
        q: 'Do I have to steam clean the carpets at the end of my lease?',
        a: 'Only if they were professionally cleaned before you moved in, or you agreed to it, for example as a condition of having a pet. Otherwise, the carpets need to be as clean as they were at the start.',
      },
      {
        id: 'bcq3',
        q: 'Is dirt counted as fair wear and tear?',
        a: "No. The RTA says fair wear and tear does not include dirt, grime, grease or damage caused by the tenant. Worn carpet from normal use is fair wear and tear; a greasy oven isn't.",
      },
      {
        id: 'bcq4',
        q: 'How long does a bond refund take in Queensland?',
        a: 'If everyone signs the refund request, the RTA aims to process it the same day, and the money can take up to three business days to arrive. If someone disputes it, the other party has 14 days to respond.',
      },
      {
        id: 'bcq5',
        q: 'What form do I fill in when I move out?',
        a: 'The exit condition report, Form 14a, for houses, townhouses and units. Hand it in with your keys after the property is clean and empty.',
      },
    ],
  },
  {
    slug: 'do-you-have-to-steam-clean-carpets-when-you-move-out-qld',
    title: 'Carpet Cleaning at End of Lease in QLD: Do You Have to Steam Clean?',
    metaTitle: 'Carpet Cleaning End of Lease QLD: Do You Have to Steam Clean?',
    description: "The Queensland rule on end of lease carpet cleaning: when an agent can ask for a professional clean, what a receipt needs to show, and how to avoid paying for one you don't need.",
    published: '2026-12-03',
    updated: '2026-12-05',
    readMins: 8,
    query: 'carpet cleaning end of lease qld',
    excerpt: "Short answer: not always. Carpets go back to their starting standard. Here's when a professional clean is required, and when it isn't.",
    html: `<p><strong>Short answer: not always.</strong> For carpet cleaning at the end of a lease in Queensland, carpets must go back to the condition they were in at the start of your tenancy, less fair wear and tear. A professional steam clean can be required in only two situations: the carpets were professionally cleaned when you moved in, or you agreed to a professional clean in your lease, usually because you had a pet.</p>
<p>That's the rule from the Residential Tenancies Authority (${rta(RTA_CARPET, 'RTA: carpet cleaning and pest control')}). The rest of this guide is about applying it to your own lease without overpaying, and without losing bond money over carpets.</p>

<h2>What "back to their starting standard" means</h2>
<p>Your entry condition report (Form 1a) records how the carpets looked on day one. At the exit inspection, the property manager compares the carpets with that record. If they're as clean as they were, apart from normal wear in walkways, you've met the standard. If there are new stains, ground-in dirt or pet odour, you haven't.</p>
<p>So the real question isn't "do I have to steam clean?". It's "will the carpets match the entry report if I don't?". A short lease in a bedroom you barely used might only need a thorough vacuum. Three years with kids and a dog almost certainly needs more.</p>
<p>It also works in your favour. If the entry report says "carpet: stained near window" or "worn at entry", you aren't responsible for putting that right. You are only responsible for what changed while you lived there.</p>

<h2>Fair wear and tear on carpet</h2>
<p>The ${rta(RTA_CLEAN, 'RTA says')} fair wear and tear is the normal ageing that comes from everyday living. On carpet, that means things like flattened pile in a hallway or a slight colour change near a sunny window. It doesn't cover dirt, grime, spills, burns, pet damage or stains that happened during your tenancy.</p>
<p>In practice, most disputes about carpet come down to that line. Flattened pile is yours to leave. A red wine mark isn't.</p>

<h2>When an agent can ask for a professional carpet clean</h2>
<h3>1. The carpets were professionally cleaned at the start</h3>
<p>Check your entry condition report and the lease. If either says the carpets were professionally cleaned before you moved in, the agent can expect the same standard at the end. Keep the receipt from your clean: it's the proof they'll ask for.</p>
<h3>2. You agreed to it because of a pet</h3>
<p>Many Queensland leases with pets include a special term requiring professional carpet cleaning, and sometimes flea treatment, at the end of the tenancy. If you signed it, it applies. Read the exact wording: some clauses only mention carpets, some mention pest control too.</p>
<h3>3. Neither applies</h3>
<p>If the carpets weren't professionally cleaned at the start and there's no pet clause, the agent can't insist on a professional clean as a rule. They can still claim against your bond if the carpets are dirtier than at the start, so the practical question is whether you can get them back to that standard yourself, and prove it.</p>

<h2>Can the agent make me use their carpet cleaner?</h2>
<p>No. In Queensland a landlord or agent can't require you to use a particular carpet cleaning or pest control company, or charge you a set fee for it. You can choose your own cleaner, as long as the result meets the standard. If an agent tells you otherwise, point them politely to the ${rta(RTA_CARPET, 'RTA guidance')}.</p>
<p>If your agent sends you a "preferred supplier" list, treat it as a suggestion. Get your own quote, keep the invoice, and put it in your exit folder.</p>

<h2>What a carpet cleaning receipt should show</h2>
<p>When a pet clause or an entry report requires a professional clean, the receipt is your proof. A useful one lists:</p>
<ul>
<li>The business name and contact details</li>
<li>The date of the clean (after you moved out, ideally)</li>
<li>The property address</li>
<li>The rooms or areas cleaned</li>
<li>The method, such as hot water extraction</li>
</ul>
<p>A card receipt with only a total isn't much use if the agent queries it. Before-and-after photos taken on the day make it even stronger.</p>

<!--BLOG_PHOTO:bedroomCarpet-->

<h2>DIY hire machine or professional clean?</h2>
<p>Supermarket hire machines can work on lightly soiled carpets in a small unit. They're less effective on traffic lanes, pet urine and older stains, and they tend to leave more water in the carpet, which slows drying. If your lease requires a professional clean, a DIY hire won't meet it, and you won't have the receipt the agent wants.</p>
<p>A professional hot water extraction clean pre-treats stains, rinses the pile and extracts most of the moisture. Carpets are usually dry within a few hours with the windows open. For pet urine, an enzyme treatment is needed first, otherwise the smell can come back as the carpet dries.</p>
<p>A fair rule: if the lease is silent on carpets and they're in good shape, a careful DIY job can be enough. If a clause or the entry report mentions a professional clean, book one and keep the receipt.</p>

<h2>Stains, pet odour and stairs</h2>
<p>Three areas trip people up more than the open floor does.</p>
<ul>
<li><strong>Stains.</strong> Treat them early. Old marks that have been set by heat or cleaning products are much harder to lift. Tell your cleaner what caused each one.</li>
<li><strong>Pet odour.</strong> Surface cleaning rarely removes it. Urine needs an enzyme treatment so the smell doesn't return in Brisbane's humidity. We cover that under <a href="/pet-stain-odour-removal-brisbane/">pet stain and odour removal</a>.</li>
<li><strong>Stairs and hallways.</strong> They carry the most traffic, and agents often look there first. A cleaner will usually count them as rooms on your quote.</li>
</ul>

<h2>What to do before your inspection</h2>
<ol>
<li><strong>Find your entry condition report</strong> and look at what it says about the carpets, room by room.</li>
<li><strong>Read your lease</strong> for any special term about carpets or pets.</li>
<li><strong>Photograph the carpets now</strong>, in daylight, so you know what you're dealing with.</li>
<li><strong>Book carpets last</strong>, after the removalists but before the inspection, so nothing is dragged across them.</li>
<li><strong>Keep the receipt</strong> and before and after photos together, ready to forward.</li>
</ol>
<p>If the agent flags the carpets after the inspection, ask for the item in writing, with photos. Compare it with your entry report before you agree to anything. If you can't agree, the RTA's free dispute resolution service is the next step.</p>

<h2>How we handle carpets at end of lease</h2>
<p>Our carpet promise: ${business.carpetPromise}</p>
<p>That's part of our <a href="/carpet-steam-cleaning-brisbane/">end of lease carpet cleaning</a>, done on the same day as your bond clean. Spot stain treatment is part of the job, pet odour gets enzyme treatment, and you get an itemised receipt in your photo report. If you're booking the whole property, see <a href="/">bond cleaning Brisbane</a> for how the clean works. Family homes in <a href="/bond-cleaning-aspley/">Aspley</a> and <a href="/bond-cleaning-bracken-ridge/">Bracken Ridge</a> are where we do the most of these, often with a pet clause in the lease.</p>

<blockquote>The rule in one line: carpets go back to how they were at the start. A professional clean is only compulsory if they were professionally cleaned at move-in or you agreed to it, usually because of a pet.</blockquote>

<p><em>This guide is general information based on RTA guidance, not legal advice. Check your own lease and the RTA website for your situation.</em></p>`,
    faqs: [
      { id: 'b1a', q: 'Is carpet steam cleaning compulsory at the end of a lease in Queensland?', a: 'No, not always. Carpets must go back to their starting standard. A professional clean can be required if the carpets were professionally cleaned at move-in or you agreed to it in the lease, usually because of a pet.' },
      { id: 'b1b', q: 'Can my agent tell me which carpet cleaner to use?', a: "No. A landlord or agent in Queensland can't require a particular carpet cleaning company or charge a set fee for it." },
      { id: 'b1c', q: 'Will a hire machine from the supermarket be enough?', a: "Sometimes, for light soiling and no pet clause. If your lease requires a professional clean, a DIY hire won't meet it, and you won't have the receipt." },
      { id: 'b1d', q: 'How long do carpets take to dry after steam cleaning?', a: 'Usually a few hours with windows open or the air-con on, which is why we clean carpets early in the bond clean.' },
      { id: 'b1e', q: 'What if the carpets were already stained when I moved in?', a: "Then check your entry condition report. Marks recorded at the start aren't yours to fix. You're only responsible for changes that happened during your tenancy, beyond fair wear and tear." },
      { id: 'b1f', q: 'What proof of a carpet clean will an agent accept?', a: 'A receipt showing the business, date, address, rooms and method is the usual proof. Before and after photos taken on the day make it stronger.' },
    ],
  },
  {
    slug: 'what-brisbane-property-managers-check-at-a-final-inspection',
    title: 'What Brisbane Property Managers Check at an Exit Inspection',
    metaTitle: 'Exit Inspection Checklist Brisbane: What Agents Check',
    description: 'An exit inspection checklist for Brisbane renters: how the Queensland exit condition report works, what property managers check room by room, and the items most often flagged.',
    published: '2026-12-04',
    updated: '2026-12-05',
    readMins: 8,
    query: 'exit inspection checklist brisbane',
    excerpt: 'The agent compares your entry report with the exit report, room by room. Here is the route they take and what they look at.',
    html: `<p>At an exit inspection, your property manager compares the property with the entry condition report you signed when you moved in, using the exit condition report (Form 14a). They walk the property room by room and note anything that is dirtier or more damaged than at the start, beyond fair wear and tear. Those notes are what a bond claim is built on.</p>
<p>Knowing the route they take, and what they look at, is the easiest way to protect your bond. Here's the walk-through, the way it usually happens, plus a checklist you can run yourself the day before.</p>

<h2>Before they arrive: the two reports</h2>
<p>The entry condition report is your baseline. It records the condition of each room when you moved in, often with photos. The exit condition report uses the same rooms and items. The ${rta(RTA_CLEAN, 'RTA explains the cleaning standard')}: the property should be left in the same condition as at the start of the tenancy, apart from fair wear and tear.</p>
<p><strong>Fair wear and tear</strong> covers ageing from normal use, like faded curtains or worn carpet in a hallway. It doesn't cover dirt, grime, grease or damage that happened during the tenancy.</p>
<p>Two practical points. First, if something was already marked on the entry report, it isn't yours to fix. Second, the agent isn't judging the property against a "brand new" standard. They're judging it against the day you moved in.</p>

<h2>Who is there, and when it happens</h2>
<p>Exit inspections usually happen after you've handed back the keys, or at a booked time on your last day. You're welcome to attend, but you don't have to. If you can't be there, complete your own copy of the Form 14a, take dated photos of every room and hand it in with the keys.</p>
<p>In Brisbane, agents often book several inspections back to back on the last days of the month. That means they work quickly and follow a fixed route. A property that's visibly clean on the first look gets a faster and easier inspection.</p>

<h2>The walk-through, room by room</h2>
<h3>Kitchen: the oven comes first</h3>
<p>Almost every inspection starts in the kitchen, and most agents open the oven. They look at the door glass, including between the panes, the racks and the back wall. Then they look up at the rangehood filter, open a few cupboards, check the under-sink cupboard and run a hand along the benchtop edge. The dishwasher filter and the space where the fridge stood are common surprises.</p>

<!--BLOG_PHOTO:ovenDoor-->

<h3>Bathrooms: grout, glass and the exhaust fan</h3>
<p>In the bathroom they check shower glass and tiles for soap scum, grout lines for mould, the toilet including behind the pedestal, and the mirror. In Brisbane's humidity, mould on silicone and ceilings is common, so expect them to look up at the exhaust fan cover too.</p>
<h3>Bedrooms and living areas: up, down and along</h3>
<p>Here the checks are quick and physical. The agent looks up at the ceiling fan and light fittings, runs a finger along the skirting boards, checks light switches and door frames, and opens the wardrobes. Air-con filters and vents are checked in rooms with split systems. They'll also look at the carpet against the entry report; see our guide to <a href="/blog/do-you-have-to-steam-clean-carpets-when-you-move-out-qld/">carpet cleaning at end of lease in QLD</a>.</p>
<h3>Windows and sliding doors: the track test</h3>
<p>Expect the agent to slide a window or the balcony door open and look at the track. Tracks collect dust, dead insects and mould, and they are one of the most common items on an exit report. Sills, frames, flyscreens and blinds are checked at the same time.</p>
<h3>Laundry and outdoor areas</h3>
<p>In the laundry: the tub, the floor waste and behind the washing machine space. Outside: the patio or balcony, the garage floor and any area included in your lease. Pet owners can expect questions about carpets and fleas if there's a pet clause.</p>

<h2>Exit inspection checklist: the items most often flagged</h2>
<ul>
<li>Window tracks and sliding door tracks</li>
<li>Skirting boards and top of door frames</li>
<li>Ceiling fans and light fittings</li>
<li>Rangehood filters and oven door glass</li>
<li>Exhaust fans and air-con vents</li>
<li>Inside cupboards, including under the sink</li>
<li>Shower grout and glass</li>
<li>Light switches and marks on walls</li>
</ul>
<p>Our <a href="/bond-cleaning-checklist/">bond cleaning checklist</a> covers all of these, in inspection order, and you can tick it off on your phone.</p>

<h2>Common mistakes that cost renters bond money</h2>
<ul>
<li><strong>Cleaning before the removalists.</strong> Boxes and furniture drag dirt across floors and scuff skirting boards you've just wiped.</li>
<li><strong>Forgetting the oven glass and rangehood filter.</strong> They're the first things an agent looks at.</li>
<li><strong>Skipping tracks and vents.</strong> They're quick to check and easy to miss.</li>
<li><strong>Not photographing the finished clean.</strong> Without dated photos, you have no evidence if something is disputed.</li>
<li><strong>Signing a report you disagree with.</strong> Note your disagreement on the form before you sign.</li>
</ul>

<h2>A quick pre-inspection check you can run yourself</h2>
<p>Set aside 20 minutes the day before. Carry a torch (for oven corners and tracks) and a clean white cloth. Wipe your finger along a skirting board, a door frame and a window sill: if the cloth comes away grey, an agent will notice. Check the oven, rangehood filter, shower glass, exhaust fan and every cupboard. Fix what you find, then take your dated photos last.</p>

<h2>What isn't a cleaning problem</h2>
<p>Not everything on an exit report is the tenant's job. Agents sometimes note items that are really maintenance or wear:</p>
<ul>
<li>Mould from a leak or a faulty exhaust fan, rather than from daily use</li>
<li>Faded paint, loose handles and worn carpet in walkways</li>
<li>Anything recorded as damaged on the entry report</li>
</ul>
<p>If you disagree with an item, say so on your copy of the report, with a photo, rather than just signing.</p>

<h2>What happens after the inspection</h2>
<p>If everything matches, the agent signs off and you can lodge your bond refund with the RTA. If they find problems, they'll usually send a list and a deadline to fix them. Ask for the list in writing with photos. A vague "the unit wasn't up to standard" isn't something you can fix; a list of specific items is. For bonds lodged after 30 September 2024, an agent who claims against the bond must provide supporting evidence within 14 days (see the ${rta(RTA_END, "RTA's ending a tenancy guide")}).</p>
<p>If you booked a clean with us and the agent flags something we cleaned, here is our promise: ${business.bondBackGuarantee} The details are on our <a href="/bond-back-guarantee/">bond back guarantee</a> page.</p>

<h2>How to walk through it yourself first</h2>
<p>The day before your inspection, do the agent's route: open the oven, look up at every fan, slide every window, open every cupboard. Photograph each room in daylight. If you've booked an <a href="/end-of-lease-cleaning-brisbane/">end of lease clean</a>, your dated photo report does this for you and becomes your evidence if there's ever a dispute.</p>
<p>In apartment-heavy suburbs like <a href="/bond-cleaning-brisbane-city/">Brisbane City</a>, inspections are short and focus on balcony glass, galley kitchens and internal bathrooms. In townhouse areas like <a href="/bond-cleaning-chermside/">Chermside</a>, add stairs, balustrades and air-con filters to your list.</p>

<p><em>This guide is general information based on RTA guidance, not legal advice. Check your own lease and the RTA website for your situation.</em></p>`,
    faqs: [
      { id: 'b2a', q: 'What is Form 14a?', a: 'Form 14a is the exit condition report in Queensland. The agent uses it to record the condition of the property at the end of the tenancy and compare it with the entry condition report.' },
      { id: 'b2b', q: 'What do agents check first at an exit inspection?', a: 'Usually the oven and rangehood, then bathrooms, then fans, skirting, window tracks and inside cupboards.' },
      { id: 'b2c', q: 'Do I need to attend the exit inspection?', a: "You don't have to, but it helps to be available. Keep your own photos and any cleaning report so you can respond to a list quickly." },
      { id: 'b2d', q: 'What if the agent finds problems?', a: 'Ask for a written list with photos and a deadline, compare it with your entry report, and fix the items before the deadline. If you used a cleaner with a re-clean guarantee, send them the list.' },
      { id: 'b2e', q: 'Can the agent charge me for things that were already damaged?', a: "Not if they're recorded on your entry condition report. You're only responsible for changes during your tenancy, beyond fair wear and tear." },
    ],
  },
  {
    slug: 'how-long-does-it-take-to-get-your-bond-back-in-queensland',
    title: 'How Long Does It Take to Get Your Bond Back in Queensland?',
    metaTitle: 'How Long to Get Bond Back in QLD? RTA Timeline and Form 4',
    description: 'How long a Queensland bond refund takes, from the exit report and Form 4 to RTA processing, 14-day dispute windows and what slows a refund down.',
    published: '2026-12-05',
    updated: '2026-12-05',
    readMins: 8,
    query: 'how long to get bond back qld',
    excerpt: 'If you and your agent both sign Form 4, a bond refund can be quick. Here is the RTA timeline, and what slows it down.',
    featuredPhoto: 'bathroom',
    html: `<p>Most Queensland bonds are refunded within days when the tenant and agent both sign Form 4. The RTA aims to process agreed refunds the same day, with money arriving within three business days. If the agent disputes the claim, the other party has 14 days to respond, so it takes longer.</p>

<p>That's the short version. The timing depends on one thing: whether you and your property manager agree on the condition of the property. This guide walks through each step, who has to do what, and the most common reasons a refund drags on.</p>

<h2>The Queensland bond refund timeline at a glance</h2>
<ol>
<li><strong>Hand back the keys and complete the exit condition report (Form 14a).</strong> You and your property manager compare the property with your entry report.</li>
<li><strong>The agent signs and returns the exit report.</strong> Your agent should send you a completed copy within three business days.</li>
<li><strong>Lodge Form 4 (Refund of rental bond)</strong> with the RTA, online or on paper.</li>
<li><strong>If both of you sign,</strong> the RTA aims to process the refund the same day. Funds can take up to three business days to reach your account.</li>
<li><strong>If only one of you signs,</strong> the RTA notifies the other party, who has 14 days to lodge a dispute. If they don't, the bond is paid as the first request asked.</li>
<li><strong>If there's a dispute,</strong> the RTA pays out any amount nobody disagrees on and holds the rest while the Dispute Resolution Service tries to help you reach agreement.</li>
</ol>
<p>Always check the current timeframes on the ${rta(RTA_END, "RTA's ending a tenancy section")}, as the rules and processing times can change.</p>

<h2>What is Form 4?</h2>
<p><strong>Form 4 is the "Refund of rental bond" form.</strong> It tells the RTA who should receive the bond and how much each person gets. A tenant, a property manager or a landlord can lodge it. It's usually quickest when it carries both signatures and the bond is split exactly as agreed.</p>
<p>You'll need:</p>
<ul>
<li>Your rental bond number (it's on your bond lodgement receipt)</li>
<li>The amount each party is receiving, which for a full refund is the whole bond to you</li>
<li>Your correct bank details, double-checked before you submit</li>
<li>A signature from you and, if it's a joint request, from the agent or landlord</li>
</ul>

<!--BLOG_PHOTO:oven-->

<h2>When you and your agent agree</h2>
<p>This is the best case. The property is clean and in the same condition as your entry report, the agent has no list of problems, and both of you sign Form 4. The RTA can then process the request quickly, and you're usually paid within a few business days.</p>
<p>The biggest thing you can do to land in this case is to pass the exit inspection. That means working through the agent's route: oven, rangehood, bathroom grout, tracks, fans and skirting. Our guide to <a href="/blog/what-brisbane-property-managers-check-at-a-final-inspection/">what Brisbane property managers check at an exit inspection</a> shows what they look at, and the <a href="/bond-cleaning-checklist/">bond cleaning checklist</a> gives you a room-by-room list.</p>

<h2>What if your agent doesn't respond?</h2>
<p>You don't have to wait forever for a signature. If your agent hasn't signed Form 4, you can lodge a refund request on your own. The RTA then notifies the agent or landlord, and they have 14 days to dispute it. If they don't, the RTA pays the bond as you asked.</p>
<p>It's worth sending a polite, written reminder first. Many delays are just a busy property manager at the end of the month. But if you've handed back the keys and the property was left clean, you can move the process forward yourself.</p>

<h2>What if your agent claims part of the bond?</h2>
<p>If the agent or landlord wants part of the bond for cleaning, repairs or unpaid rent, they lodge their own claim on Form 4. You'll get a notice from the RTA. From there:</p>
<ul>
<li>You have <strong>14 days</strong> to respond to the notice. If you agree, you sign. If you disagree, you lodge a dispute.</li>
<li>For bonds lodged after 30 September 2024, an agent who claims against the bond must provide supporting evidence within 14 days of making the claim.</li>
<li>The RTA pays out any amount that isn't in dispute. The disputed part stays with the RTA.</li>
<li>The RTA's free Dispute Resolution Service then contacts both sides to try to reach an agreement. If it can't be resolved, either party can take the matter to QCAT, the Queensland tribunal.</li>
</ul>
<p>This is where dated photos matter. A room-by-room photo record taken at the end of your clean is your best evidence if a cleaning deduction is disputed.</p>

<h2>Why refunds get delayed</h2>
<p>When a refund takes longer than a week or two, it's usually one of these:</p>
<ul>
<li><strong>Cleaning items on the exit report.</strong> The agent flags the oven, tracks or carpets and wants them fixed before signing.</li>
<li><strong>A missing signature.</strong> Forms with one signature are processed, but the other party gets the 14-day notice window.</li>
<li><strong>Wrong bank details or a wrong bond number.</strong> This is easy to avoid by checking before you submit.</li>
<li><strong>Disagreements about damage or wear.</strong> Items that were already noted on your entry report can cause arguments if no one checks it.</li>
<li><strong>Unpaid rent or other charges.</strong> The agent may claim these from the bond.</li>
</ul>

<h2>Joint tenants and bond splits</h2>
<p>If more than one person is on the lease, Form 4 needs to say how the bond is split, and everyone entitled to a share should be on it. The simplest way to avoid a hold-up is to agree the split between housemates before anyone lodges. If one tenant moves out early and others stay, check with your agent about how the bond will be handled, as the lease and the RTA rules both matter here.</p>

<h2>What if the property wasn't left clean enough?</h2>
<p>If your agent says the cleaning wasn't up to standard, don't panic and don't sign anything yet. Ask for the specific items in writing, with photos, and compare them with your entry report. Anything that was already marked at the start isn't yours to fix. For the rest, a quick fix before the agent's deadline often means the agent signs Form 4 straight afterwards, and the refund moves on from there.</p>
<p>That's often the fastest route to your money. A disputed claim can sit for a while, but a short re-clean usually can't.</p>

<h2>How to get your bond back faster</h2>
<ol>
<li><strong>Clean to the agent's checklist</strong> and photograph every room, dated, once you finish.</li>
<li><strong>Complete your exit report</strong> (Form 14a) properly and hand it in with the keys.</li>
<li><strong>Lodge Form 4 the same day</strong> you return the keys, with the correct bond number and bank details.</li>
<li><strong>Keep every message in writing,</strong> so you can show what was agreed and when.</li>
<li><strong>If the agent flags a cleaning item, fix it fast.</strong> A prompt re-clean removes the most common reason for a delay.</li>
</ol>

<h2>How cleaning fits into your bond timeline</h2>
<p>Cleaning issues are the most common reason an agent holds a bond signature. A proper <a href="/">bond cleaning Brisbane</a> job done to the agent's checklist, with a photo report, takes most of that risk away. Our <a href="/end-of-lease-cleaning-brisbane/">end of lease cleaning Brisbane</a> service works to the same list that property managers use.</p>
<p>If the agent does flag something we cleaned, here is our promise: ${business.bondBackGuarantee} See the <a href="/bond-back-guarantee/">bond back guarantee</a> for how it works. We also make it easy to compare options: get a clear quote on the <a href="/pricing/">bond cleaning prices</a> page, with nothing added without your OK.</p>

<p><em>This guide is general information based on RTA guidance, not legal advice. Timeframes and forms can change, so check the RTA website for your situation.</em></p>
<p><strong>Sources:</strong> ${rta(RTA_END, 'RTA: Ending a tenancy')} · ${rta('https://www.rta.qld.gov.au/ending-a-tenancy/bond-refunds', 'RTA: Bond refunds')} · ${rta(RTA_CLEAN, 'RTA: Cleaning when vacating')}</p>`,
    faqs: [
      { id: 'bk1', q: 'How long does the RTA take to refund a bond?', a: 'When both parties sign Form 4, the RTA aims to process it the same day and the money can take up to three business days to reach your account. If it is disputed, the process takes longer.' },
      { id: 'bk2', q: 'Can I lodge Form 4 without my agent signing?', a: 'Yes. If your agent or landlord does not respond, you can lodge the refund request yourself. The RTA notifies them and they have 14 days to dispute it before the bond is paid as you asked.' },
      { id: 'bk3', q: 'What is Form 4 in Queensland?', a: 'Form 4 is the Refund of rental bond form. It tells the RTA who gets the bond and how much, and it can be lodged by the tenant, the agent or the landlord.' },
      { id: 'bk4', q: 'What happens if my agent disputes my bond refund?', a: 'The RTA pays out any amount that is not in dispute and holds the rest. Its free Dispute Resolution Service tries to help both sides agree, and unresolved disputes can go to QCAT.' },
      { id: 'bk5', q: 'Can an agent keep my bond for cleaning?', a: 'They can claim for cleaning that does not meet the standard in your entry report, but they have to back it up with evidence. Dated photos of your clean are the best way to answer a claim.' },
      { id: 'bk6', q: 'What is the fastest way to get my bond back?', a: 'Pass the exit inspection, hand in your exit report with the keys and lodge Form 4 the same day with your correct bond number and bank details.' },
    ],
  },
  {
    slug: 'how-much-does-a-bond-clean-cost-in-brisbane',
    title: 'How Much Does Bond Cleaning Cost in Brisbane? (2026 Guide)',
    metaTitle: 'Bond Cleaning Cost Brisbane (2026 Guide): What Affects the Price',
    description: 'What affects the cost of bond cleaning in Brisbane: property size, condition, what is included, hidden costs to avoid, and how to get an accurate quote from photos.',
    published: '2026-12-03',
    updated: '2026-12-05',
    readMins: 8,
    query: 'bond cleaning cost brisbane',
    excerpt: 'Bond cleaning cost in Brisbane depends on size, condition and what is included. Here is what moves the price, and how to get an accurate quote.',
    html: `<p><strong>Bond cleaning cost in Brisbane depends on four things:</strong> the number of bedrooms and bathrooms, the condition of the property, what's included in the quote, and any extras like carpets or outdoor areas. There's no single standard price, so the best way to compare is a written quote based on photos of your own property.</p>
<p>This guide explains what moves the price, what a fair quote includes, the hidden costs to watch for and how a professional clean compares with doing it yourself. For a quote on your own property, see our <a href="/pricing/">bond cleaning prices</a> page.</p>

<h2>What affects the price</h2>
<h3>Bedrooms and bathrooms</h3>
<p>These are the biggest factors. Bathrooms take the longest per square metre: grout, glass, the toilet, the vanity and the exhaust fan. That's why a 2-bed with two bathrooms takes more work than a 2-bed with one.</p>
<h3>Condition</h3>
<p>Years of oven build-up, heavy mould or smoke-stained walls add real time. A fair cleaner prices this from photos before the day. An unfair one "discovers" it on the day.</p>
<h3>Carpets and add-ons</h3>
<p>Carpet steam cleaning, balconies, garages, full wall washing and flea treatment are often priced separately. Some companies include carpets; if they do, check how many rooms. Our carpet promise: ${business.carpetPromise}</p>
<h3>Property type</h3>
<p>Queenslanders, highsets and larger houses take longer than their bedroom count suggests: more windows, louvres, fans, skirting and outdoor space. Apartments are quicker but may involve lift bookings and strict building hours.</p>
<h3>Timing</h3>
<p>The last days of the month are the busiest for bond cleaners. Booking early gives you more choice, and a rushed booking can limit your options.</p>

<h2>Typical price ranges by property size</h2>
<p>We don't publish a dollar range here, because any figure can mislead: two 3-bed houses can need very different amounts of work. What does hold true is how the price scales by size:</p>
<ul>
<li><strong>Studios and 1-bed units</strong> sit at the lower end, with one bathroom and a small kitchen. Condition and oven build-up are the main variables.</li>
<li><strong>2-bed units and apartments</strong> step up mainly through the second bathroom, balcony glass and the extra wardrobes and floors.</li>
<li><strong>3-bed houses and townhouses</strong> add more windows and tracks, bigger living areas and often a garage or patio.</li>
<li><strong>4-bed and larger homes</strong> take a team a full day or more, with more bathrooms, stairs and outdoor space.</li>
</ul>
<p>Within each size, the two things that shift the quote most are the number of bathrooms and how heavy the build-up is in the oven and wet areas. Our <a href="/house-bond-cleaning-brisbane/">house bond cleaning</a> and <a href="/apartment-bond-cleaning-brisbane/">apartment bond cleaning</a> pages show how each is quoted.</p>

<h2>What's included vs extra</h2>
<p>A fair bond clean quote covers the whole property, to the agent's checklist. It should list:</p>
<ul>
<li>Kitchen, oven, rangehood, cooktop and inside all cupboards</li>
<li>Bathrooms, toilets and the laundry</li>
<li>Windows, tracks and sliding doors, plus blinds and fly screens</li>
<li>Ceiling fans, light fittings, exhaust fans and air-con filters</li>
<li>Skirting boards, doors, light switches and walls spot cleaned</li>
<li>All floors</li>
<li>A written re-clean promise and an invoice with a photo report</li>
</ul>
<p><strong>Extras</strong> are usually things beyond the inside of the home: balconies, patios and garages, pressure washing, pet treatments, heavy mould that needs specialist work and, at many companies, carpet steam cleaning. Always ask which of these are on the quote and which aren't.</p>

<!--BLOG_PHOTO:kitchenSink-->

<h2>Hidden costs to watch for</h2>
<ul>
<li><strong>Hourly rates.</strong> They sound fair, but they move on the day and reward slow work. A clear quote set from photos is easier to compare.</li>
<li><strong>"From" prices.</strong> Very low advertised prices often cover one room, one hour, or a clean without the oven, walls, windows or guarantee. Compare the total for your whole property.</li>
<li><strong>Carpet charged per room</strong> after the quote is agreed, when you thought it was included.</li>
<li><strong>Re-clean fees.</strong> Some companies charge to come back, or only return for a few days. Ask for the exact terms in writing.</li>
<li><strong>Extras on the day.</strong> Oven, windows or walls "discovered" after the clean has started.</li>
<li><strong>Cancellation or access fees</strong> if you can't be home for the clean.</li>
</ul>
<p>Our pricing promise: ${business.pricingPromise}</p>

<h2>DIY vs professional cost</h2>
<p>Cleaning yourself isn't free. Add up the cost of your time, the products, and any hire equipment, then add the risk of a re-clean if the agent flags items and you can't get back in. A typical full bond clean of a 2-bed takes one person most of a long day or two.</p>
<ul>
<li><strong>DIY costs:</strong> oven cleaner, mould remover, microfibre cloths, a track brush, a ladder for fans, a carpet machine hire if the carpets need it, and your own hours.</li>
<li><strong>Professional costs:</strong> a clear quote for the whole property, with the photo report and re-clean terms included.</li>
</ul>
<p>Our <a href="/blog/is-a-professional-bond-clean-worth-it/">honest guide to whether a professional bond clean is worth it</a> helps you decide which makes sense for your property.</p>

<h2>How to get an accurate quote from photos</h2>
<p>A quote from photos beats a guess, because it lets the cleaner see what they're pricing. To get one:</p>
<ol>
<li><strong>Photograph the oven</strong> inside, including the door glass and racks.</li>
<li><strong>Photograph each bathroom,</strong> including the shower, grout and the toilet.</li>
<li><strong>Show the carpets and floors,</strong> especially stained or high-traffic areas.</li>
<li><strong>Note the extras:</strong> balcony, patio, garage, stairs, pets, furnished or unfurnished.</li>
<li><strong>Share your lease details,</strong> such as a carpet or pet clause, and your move-out date.</li>
</ol>
<p>Then ask for the quote in writing, with what's included and what isn't. Any change on the day should be agreed with you before the work happens, not afterwards.</p>

<h2>Questions to ask any bond cleaner</h2>
<p>Whoever you choose, a few questions sort fair quotes from risky ones:</p>
<ul>
<li>Do you charge by the hour, or quote from photos?</li>
<li>Does it cover the whole property on my agent's checklist, including the oven and tracks?</li>
<li>Are carpets included, and if so, how many rooms?</li>
<li>What happens if my agent flags something, and for how long does the offer last?</li>
<li>Will I get a photo report and an invoice I can forward to the agent?</li>
</ul>
<p>If a company can't answer these in writing, the quote is probably not as simple as it sounds. A cleaner who is confident in their work will put the answers on the quote.</p>

<h2>Why two similar properties can be priced differently</h2>
<p>Take two 2-bed units in the same building. One has been cleaned regularly, has a clean oven and one bathroom with fresh silicone. The other has two bathrooms, grease on the rangehood and mould along the shower grout. They share a floor plan, but they aren't the same job. This is why a fair cleaner asks for photos first and why a flat "per bedroom" price from an advert rarely matches the final invoice.</p>

<h2>Where to get a quote</h2>
<p>Our <a href="/">bond cleaning Brisbane</a> team quotes from your photos and cleans to the agent's checklist across Brisbane's Northside, West, Ipswich and Moreton Bay. The same job is called <a href="/end-of-lease-cleaning-brisbane/">end of lease cleaning Brisbane</a> when your lease is ending. For a family home in <a href="/bond-cleaning-kedron/">Kedron</a>, for example, the quote lists the patio and garage as add-ons and books the day after the removalists. <a href="/pricing/">Get your free quote</a>.</p>

<p><em>Prices depend on your property and are confirmed in a written quote before you book.</em></p>`,
    faqs: [
      { id: 'b3a', q: 'How much does bond cleaning cost in Brisbane?', a: 'It depends on bedrooms, bathrooms, condition and what the quote includes. The most reliable way to get a number is a written quote based on photos of your own property.' },
      { id: 'b3b', q: 'What makes a bond clean quote go up?', a: 'Extra bathrooms, heavy oven or mould build-up, carpets and outdoor areas priced separately, and hourly rates that run over. Photos before the day help avoid surprises.' },
      { id: 'b3c', q: 'Is it cheaper to pay by the hour?', a: "Rarely. Hourly rates move on the day. A written quote set from photos is easier to compare and can't blow out." },
      { id: 'b3d', q: 'Are carpets included in the price?', a: 'It varies by company. Check how many rooms are covered, and whether your lease actually requires a professional carpet clean.' },
      { id: 'b3e', q: 'Is a cheap bond clean worth it?', a: 'Only if it covers your whole property and your lease checklist. Very low advertised prices often leave out the oven, walls, windows or any re-clean promise.' },
    ],
  },
  {
    slug: 'is-a-professional-bond-clean-worth-it',
    title: 'Is a Professional Bond Clean Worth It? An Honest Answer',
    description: "Professional bond cleaning isn't required in Queensland. Here is when doing it yourself makes sense, when paying a professional is worth it, and how to decide.",
    published: '2026-12-02',
    updated: '2026-12-05',
    readMins: 6,
    query: 'is professional bond cleaning worth it',
    excerpt: "You don't have to hire anyone. Whether you should depends on your time, the property and the risk of a re-clean. Here's how to decide.",
    html: `<p><strong>You don't have to hire a professional bond cleaner in Queensland.</strong> The ${rta(RTA_CLEAN, 'RTA')} is clear that you can clean the property yourself. What matters is that it's left in the same condition as at the start of the tenancy, apart from fair wear and tear. So the honest answer to "is it worth it?" is: sometimes yes, sometimes no.</p>
<p>Here's how to work it out for your situation.</p>

<h2>When doing it yourself makes sense</h2>
<ul>
<li><strong>A small, well-kept unit.</strong> A studio or 1-bed you've cleaned regularly can be bond-ready in a long day.</li>
<li><strong>You have time.</strong> At least a full day, after the removalists and before the inspection, with power and water still on.</li>
<li><strong>The oven and bathroom are in good shape.</strong> These are the hardest jobs. If they're already clean, most of the work is detail.</li>
<li><strong>No carpet or pet clause.</strong> If your lease doesn't require a professional carpet clean, you avoid the main thing a DIY clean can't easily do.</li>
<li><strong>You're willing to follow a checklist properly.</strong> Use our free <a href="/bond-cleaning-checklist/">bond cleaning checklist</a>, the same one we clean to.</li>
</ul>

<h2>When a professional clean pays for itself</h2>
<ul>
<li><strong>Larger homes.</strong> A 3 or 4-bed house is a two-person, full-day job. Done alone, it's a weekend.</li>
<li><strong>Heavy build-up.</strong> Years of oven grease, mould in the grout or smoke film on walls need the right products and time.</li>
<li><strong>A carpet or pet clause.</strong> If the lease requires a professional carpet clean or flea treatment, you'll need receipts anyway.</li>
<li><strong>You're short on time or already gone.</strong> If you've moved interstate or your new job starts Monday, the clean can happen without you.</li>
<li><strong>You want the risk off your plate.</strong> A good professional comes back if the agent flags anything they cleaned.</li>
</ul>

<h2>The real cost of a DIY bond clean</h2>
<p>DIY isn't free. Add up:</p>
<ol>
<li><strong>Your hours.</strong> A typical 2-bed takes one person 10 to 14 hours to do properly. Multiply by what an hour of your time is worth, or by the shifts you'd miss.</li>
<li><strong>Products and hire.</strong> Oven cleaner, mould remover, microfibre cloths, a track brush, a ladder for fans, and a carpet machine if needed.</li>
<li><strong>The re-clean risk.</strong> If the agent flags items and you can't get back to fix them, they may arrange a cleaner and claim the cost from your bond.</li>
</ol>
<p>Our <a href="/pricing/">pricing page</a> has a small calculator to run your own numbers against a clear quote.</p>

<h2>What makes a professional clean worth paying for</h2>
<p>Not every professional clean is worth it. The value comes from four things, and a cleaner who can't offer them is mostly selling labour:</p>
<ol>
<li><strong>A clear quote in writing</strong>, set from photos, that doesn't change on the day.</li>
<li><strong>A guarantee that outlasts your inspection</strong>, with no extra fee, so a list from the agent costs you nothing.</li>
<li><strong>Proof</strong>: a dated, room-by-room photo report and an invoice for the agent.</li>
<li><strong>Accountability</strong>: one business, one contact, insured, with a clear process if something goes wrong.</li>
</ol>
<p>That's how our <a href="/bond-back-guarantee/">bond back guarantee</a> works. It's also the checklist we'd suggest using to compare any bond cleaner, us included.</p>

<h2>A middle option</h2>
<p>Some renters do most of the clean themselves and book just the hardest parts: the oven, the carpets or the windows and tracks. It's a sensible compromise for a well-kept place. Others do the whole clean and keep a professional's number handy in case the agent sends a list; our failed inspection rescue exists for that.</p>

<h2>The honest bottom line</h2>
<p>If you have a small, tidy unit, a free day and no carpet clause, doing it yourself is often fine. If you have a family home, a pet clause, little time, or you simply want the risk handled, a professional bond clean with a real guarantee is usually worth it. In older character homes, like the Queenslanders in <a href="/bond-cleaning-new-farm/">New Farm</a>, or bigger newer homes in <a href="/bond-cleaning-north-lakes/">North Lakes</a>, the extra windows, fans and outdoor areas tip the balance towards paying.</p>`,
    faqs: [
      { id: 'b4a', q: 'Do I need professional bond cleaning in QLD?', a: 'No. You can clean it yourself. The property must be left in the same condition as at the start of the tenancy, apart from fair wear and tear.' },
      { id: 'b4b', q: 'How long does a DIY bond clean take?', a: 'For one person, a 2-bed unit usually takes 10 to 14 hours to do properly, more if the oven or bathroom needs heavy cleaning.' },
      { id: 'b4c', q: 'What should a professional bond clean include?', a: 'A clear quote in writing, the full checklist including oven, tracks and cupboards, a re-clean guarantee that lasts past your inspection, and an invoice and photo report.' },
      { id: 'b4d', q: 'Can I just book the oven and carpets?', a: 'Yes. Many renters do the rest themselves and book the hardest parts separately.' },
    ],
  },
];

export const posts: Post[] = [...southsidePosts, ...legacyPosts].sort(
  (a, b) => new Date(b.published).getTime() - new Date(a.published).getTime(),
);

export const postBySlug = (slug: string) => posts.find((p) => p.slug === slug)!;
