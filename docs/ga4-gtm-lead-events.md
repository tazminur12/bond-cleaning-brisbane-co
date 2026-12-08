# GA4 + GTM lead events (Bond Cleaning Brisbane Co.)

Site pushes these **dataLayer** events on every page (GTM container `GTM-T3RGDJD9`):

| Event | When |
| --- | --- |
| `form_lead` | Successful form submit → `/thank-you/?lead=1` only |
| `phone_click` | Any `tel:` link click |
| `whatsapp_click` | Any `wa.me` / WhatsApp link click |
| `quote_click` | “Get a quote” / `#quote` CTAs |

## GTM (required so GA4 shows Key events)

For **each** of the 4 events:

1. **Trigger** → Custom Event → Event name = exact name above  
2. **Tag** → Google Analytics: GA4 Event → Measurement ID = your GA4 property  
   - Event Name = same as the dataLayer event  
3. **Preview** → click phone / WhatsApp / quote / submit a test lead → confirm tags fire  
4. **Submit** + **Publish** the GTM container  

Until these tags exist in GTM, GA4 will show **0 key events** even though the site pushes to `dataLayer`.

## GA4 Admin

1. **Admin → Events** → mark `form_lead`, `phone_click`, `whatsapp_click`, `quote_click` as **Key events**  
2. **Admin → Data settings → Data filters** → create **Internal traffic** filter  
   - Define rule: IP address equals your team IPs  
   - Filter name e.g. `Team internal`  
   - Set to **Active** after testing in Testing mode  

## DebugView

1. Install [Google Analytics Debugger](https://chrome.google.com/webstore) or use GTM Preview  
2. Open GA4 → **Admin → DebugView**  
3. Fire all 4 events on the live site  
4. Screenshot each event (or one screen with all four) for the client  

## Lead email inbox

Form submissions email **`sales@bondcleaningbrisbaneco.com.au`** (`SMTP_TO`, default in `api/lead.mjs`).  
Each lead email now includes page URL, landing page, referrer, traffic source / UTM at the top.
