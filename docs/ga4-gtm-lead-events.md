# GA4 + GTM lead events (Bond Cleaning Brisbane Co.)

Site pushes these **dataLayer** events on every page (GTM container `GTM-KMJQNCV9`):

| Event | When |
| --- | --- |
| `form_lead` | Successful form submit → `/thank-you/?lead=1` only |
| `phone_click` | Any `tel:` link click |
| `whatsapp_click` | Any `wa.me` / WhatsApp link click |
| `quote_click` | “Get a quote” / `#quote` CTAs |

**GA4 Measurement ID:** `G-YFDDKGM2HE` (Bond Cleaning Brisbane Co. → My Website stream)

## GTM import (fastest setup)

Import file: `docs/gtm-kmjqncv9-lead-events.json` (also copied to Desktop)

1. GTM → **Admin** → **Import Container** → Choose that JSON  
2. Workspace: **Default Workspace** → **Overwrite** (empty container) → **Confirm**  
3. **Submit** → **Publish**  

The import adds: Google Tag (All Pages) + 4 Custom Event triggers + 4 GA4 Event tags.

## Manual GTM (if not importing)

For **each** of the 4 events:

1. **Trigger** → Custom Event → Event name = exact name above  
2. **Tag** → Google Analytics: GA4 Event → Measurement ID = `G-YFDDKGM2HE`  
   - Event Name = same as the dataLayer event  
3. Also add a **Google Tag** (`G-YFDDKGM2HE`) on **All Pages**  
4. **Preview** → fire phone / WhatsApp / quote / test lead → confirm tags fire  
5. **Submit** + **Publish**

Until these tags exist in GTM, GA4 will show **0 key events** even though the site pushes to `dataLayer`.

## GA4 Admin

1. **Admin → Events** → mark `form_lead`, `phone_click`, `whatsapp_click`, `quote_click` as **Key events**  
2. **Admin → Data collection and modification → Data filters** → **Internal Traffic** filter must be **Active** (Exclude)  
3. **Define internal traffic** (Google tag / GTM-T3RGDJD9 settings, or stream → Configure tag settings):  
   - Rule name: `Dhaka team`  
   - `traffic_type` value: `internal`  
   - Match: IP address is in range (CIDR) → `103.217.111.0/24` (covers current office IPs e.g. `.66` / `.69` / `.72`)  
   - Publish the GTM container after adding/editing rules  
4. Proofs: `docs/proofs/gtm-internal-traffic-rule-dhaka.webp`, `gtm-internal-traffic-published-v2.webp`, `ga4-internal-filter-active.webp`

## DebugView

1. Use GTM Preview (or GA Debugger)  
2. Open GA4 → **Admin → DebugView**  
3. Fire all 4 events on the live site  
4. Screenshot each event (or one screen with all four) for the client  

## Lead email inbox

Form submissions email **`sales@bondcleaningbrisbaneco.com.au`** (`SMTP_TO`, default in `api/lead.mjs`).  
Each lead email now includes page URL, landing page, referrer, traffic source / UTM at the top.
