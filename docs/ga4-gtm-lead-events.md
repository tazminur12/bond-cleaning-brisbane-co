# GA4 + GTM lead events (Bond Cleaning Brisbane Co.)

Container: `GTM-KMJQNCV9` · GA4 property/stream: `G-YFDDKGM2HE`  
Site pushes **dataLayer** events. GTM maps them to GA4. Do **not** also hard-code `gtag.js` while GTM is enabled.

| Event | When (site) |
| --- | --- |
| `generate_lead` | Successful quote/partner POST → `/thank-you/?lead=1` **and** `sessionStorage.bcbc_lead` present (replaces old `form_lead`) |
| `booking_complete` | Confirmed booking → `/thank-you/?booking=1` (ready for QuoteFlow / booking confirmation; not used until that flow exists) |
| `phone_click` | `tel:` / phone CTA click (once per click) |
| `whatsapp_click` | WhatsApp CTA click (once per click) |
| `quote_click` | “Get a quote” / `#quote` CTAs (once per click) |

## Dev traffic (site)

GTM **does not load** on `localhost`, `127.0.0.1`, `[::1]`, `*.local`, or hostnames starting with / containing `staging`.  
That stops localhost sessions polluting GA4.

## GTM container update (required)

Import/merge file: `docs/gtm-kmjqncv9-lead-events.json`

1. GTM → **Admin** → **Import Container** → choose that JSON  
2. Workspace: **Default Workspace** → prefer **Merge** (or Overwrite only on a clean workspace) → **Confirm**  
3. **Pause or delete** any old tag/trigger named `form_lead` so it cannot double-count with `generate_lead`  
4. Confirm there is **one** Google Tag / GA4 config for `G-YFDDKGM2HE` (no duplicate All Pages GA4 tags)  
5. **Submit** → **Publish**

Manual equivalent if not importing:

1. Custom Event trigger + GA4 Event tag for each of: `generate_lead`, `booking_complete`, `phone_click`, `whatsapp_click`, `quote_click`  
2. Google Tag `G-YFDDKGM2HE` on All Pages (once)  
3. Remove `form_lead` tags/triggers  

## GA4 Admin (required — key events + internal traffic)

1. **Admin → Events** → mark as **Key events**:  
   `generate_lead`, `booking_complete`, `phone_click`, `whatsapp_click`  
   (`quote_click` optional; not requested as a key event in the Dec 18 brief)
2. **Admin → Data filters** → Internal Traffic filter **Active** (Exclude)
3. **Define internal traffic** (keep Dhaka, add Pakistan):  
   - Existing: `Dhaka team` → CIDR `103.217.111.0/24` (`traffic_type` = `internal`)  
   - Add: `Pakistan team` → paste the office/home Pakistan IPs or CIDR ranges Sid/Abdul provide  
   - Publish tag settings after editing  
4. Proofs on file: `docs/proofs/gtm-internal-traffic-rule-dhaka.webp`, `gtm-internal-traffic-published-v2.webp`

## Test plan (after site deploy + GTM publish)

1. Open live site with **Tag Assistant** + GA4 **DebugView** / **Realtime**  
2. Click phone, WhatsApp, quote once each → one event each  
3. Submit a real test quote → land on thank-you → **one** `generate_lead`  
4. Confirm no `form_lead` and no localhost hits  
5. Screenshot Tag Assistant + DebugView / Realtime for the client  

## Lead email

Form submissions still email `sales@bondcleaningbrisbaneco.com.au` (`api/lead.mjs`).
