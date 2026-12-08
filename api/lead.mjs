/**
 * Vercel Serverless Function — quote + partner leads → QuoteFlow + SMTP.
 *
 * Vercel → Project → Settings → Environment Variables:
 *   QUOTEFLOW_WEBHOOK_URL=https://www.sfgquotes.com.au/api/webhooks/enquiry
 *   QUOTEFLOW_API_KEY=<qf_live_…>          (never expose to the browser)
 *   SMTP_HOST=smtp.office365.com           (or smtp.hostinger.com)
 *   SMTP_PORT=587
 *   SMTP_USER=sales@bondcleaningbrisbaneco.com.au
 *   SMTP_PASS=<password or Microsoft app password>
 *   SMTP_FROM=sales@bondcleaningbrisbaneco.com.au
 *   SMTP_TO=sales@bondcleaningbrisbaneco.com.au
 *
 * Parses multipart with the Web FormData API so photo uploads work on Vercel.
 * Photos go out on the SMTP email; QuoteFlow receives the mapped JSON lead.
 */
import nodemailer from 'nodemailer';

export const config = {
  api: { bodyParser: false },
};

const DEFAULT_MAIL = 'sales@bondcleaningbrisbaneco.com.au';
const TO = process.env.SMTP_TO || DEFAULT_MAIL;
const FROM = process.env.SMTP_FROM || process.env.SMTP_USER || TO;
const QUOTEFLOW_URL =
  process.env.QUOTEFLOW_WEBHOOK_URL || 'https://www.sfgquotes.com.au/api/webhooks/enquiry';
const QUOTEFLOW_KEY = process.env.QUOTEFLOW_API_KEY || '';

/** Vercel request body hard limit is ~4.5 MB — keep under that. */
const MAX_BODY_BYTES = 4.2 * 1024 * 1024;
const MAX_FILE_BYTES = 3.5 * 1024 * 1024;
const MAX_FILES = 3;

const QUOTE_ORDER = [
  ['name', 'Name'],
  ['mobile', 'Mobile'],
  ['email', 'Email'],
  ['suburb', 'Suburb'],
  ['bedrooms', 'Bedrooms'],
  ['bathrooms', 'Bathrooms'],
  ['carpets', 'Carpets'],
  ['inspection_date', 'Inspection / move-out date'],
  ['property_type', 'Property type'],
  ['contact_preference', 'Contact preference'],
  ['furnished', 'Furnished'],
  ['pets', 'Pets in the lease'],
  ['addons', 'Add-ons'],
  ['notes', 'Notes'],
  ['consent', 'Consent to contact'],
  ['form_location', 'Form location on site'],
  ['page_url', 'Page URL (form filled on)'],
  ['landing_page', 'Landing page (first page this session)'],
  ['referrer', 'HTTP referrer'],
  ['traffic_source', 'Traffic source / channel'],
  ['utm_source', 'UTM source'],
  ['utm_medium', 'UTM medium'],
  ['utm_campaign', 'UTM campaign'],
];

const PARTNER_ORDER = [
  ['agency', 'Agency name'],
  ['name', 'Contact name'],
  ['phone', 'Phone'],
  ['email', 'Work email'],
  ['portfolio', 'Rentals managed'],
  ['turnovers', 'Turnovers a month'],
  ['notes', 'Notes / suburbs'],
  ['form_location', 'Form location on site'],
  ['page_url', 'Page URL (form filled on)'],
  ['landing_page', 'Landing page (first page this session)'],
  ['referrer', 'HTTP referrer'],
  ['traffic_source', 'Traffic source / channel'],
  ['utm_source', 'UTM source'],
  ['utm_medium', 'UTM medium'],
  ['utm_campaign', 'UTM campaign'],
];

const SKIP = new Set(['bot-field', 'form-name', 'subject', 'photo_1', 'photo_2', 'photo_3']);
const PHOTO_KEYS = ['photo_1', 'photo_2', 'photo_3'];

function esc(v) {
  return String(v ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function fieldValue(v) {
  if (v == null) return '';
  if (Array.isArray(v)) return v.map(fieldValue).filter(Boolean).join(', ');
  return String(v).trim();
}

function normalize(fields) {
  const out = {};
  for (const [k, v] of Object.entries(fields || {})) {
    const val = fieldValue(v);
    if (val) out[k] = val;
  }
  return out;
}

function rows(order, data) {
  const used = new Set();
  const lines = [];
  for (const [key, label] of order) {
    used.add(key);
    if (!data[key]) continue;
    lines.push({ label, val: data[key] });
  }
  for (const [key, val] of Object.entries(data)) {
    if (used.has(key) || SKIP.has(key) || !val) continue;
    lines.push({ label: key, val });
  }
  return lines;
}

function buildHtml(title, lines) {
  const trs = lines
    .map(
      ({ label, val }) =>
        `<tr><td style="padding:10px 12px;border-bottom:1px solid #e5eaf0;color:#5a6b7b;width:38%;vertical-align:top;font-weight:600">${esc(label)}</td><td style="padding:10px 12px;border-bottom:1px solid #e5eaf0;color:#12304A;vertical-align:top">${esc(val).replace(/\n/g, '<br>')}</td></tr>`
    )
    .join('');
  return `<!doctype html><html><body style="margin:0;padding:24px;background:#f4f7f9;font-family:Segoe UI,Arial,sans-serif">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:640px;margin:0 auto;background:#fff;border:1px solid #dce3ea;border-radius:12px;overflow:hidden">
    <tr><td style="padding:20px 24px;background:#12304A;color:#fff">
      <div style="font-size:13px;opacity:.8;letter-spacing:.04em;text-transform:uppercase">Bond Cleaning Brisbane Co.</div>
      <div style="font-size:22px;font-weight:700;margin-top:4px">${esc(title)}</div>
    </td></tr>
    <tr><td style="padding:8px 12px 20px">
      <table width="100%" cellspacing="0" cellpadding="0">${trs}</table>
      <p style="margin:24px 12px 8px;font-size:13px;color:#5a6b7b">Reply to this lead from Outlook. Customer email is in the Reply-To header when available.</p>
    </td></tr>
  </table>
  </body></html>`;
}

function buildText(title, lines) {
  return `${title}\n\n${lines.map(({ label, val }) => `${label}: ${val}`).join('\n')}\n`;
}

function parseCount(v) {
  const n = parseInt(String(v || '').replace(/[^\d]/g, ''), 10);
  if (!Number.isFinite(n)) return undefined;
  return Math.min(20, Math.max(0, n));
}

function mapPropertyType(v) {
  const s = String(v || '').toLowerCase();
  if (s.includes('apartment') || s.includes('unit')) return 'APARTMENT';
  if (s.includes('office')) return 'OFFICE';
  if (s.includes('commercial')) return 'COMMERCIAL';
  if (s.includes('house') || s.includes('townhouse') || s.includes('queenslander')) return 'HOUSE';
  return undefined;
}

function mapFurnishing(v) {
  const s = String(v || '').toLowerCase();
  if (s === 'yes' || s === 'furnished') return 'FURNISHED';
  if (s === 'no' || s === 'unfurnished') return 'UNFURNISHED';
  return undefined;
}

function wantsCarpet(carpets) {
  const s = String(carpets || '').toLowerCase();
  if (!s || s === 'none') return false;
  return true;
}

function buildMessage(data, formName, photoCount) {
  const bits = [];
  if (formName === 'partner') {
    if (data.agency) bits.push(`Agency: ${data.agency}`);
    if (data.portfolio) bits.push(`Rentals managed: ${data.portfolio}`);
    if (data.turnovers) bits.push(`Turnovers / month: ${data.turnovers}`);
    if (data.notes) bits.push(data.notes);
    return bits.join('\n') || undefined;
  }
  if (data.inspection_date) bits.push(`Inspection / move-out: ${data.inspection_date}`);
  if (data.contact_preference) bits.push(`Contact preference: ${data.contact_preference}`);
  if (data.pets) bits.push(`Pets in the lease: ${data.pets}`);
  if (data.addons) bits.push(`Add-ons: ${data.addons}`);
  if (data.notes) bits.push(data.notes);
  if (photoCount) bits.push(`Photos attached on email: ${photoCount}`);
  if (data.form_location) bits.push(`Form: ${data.form_location}`);
  if (data.page_url) bits.push(`Page: ${data.page_url}`);
  if (data.landing_page) bits.push(`Landed on: ${data.landing_page}`);
  if (data.traffic_source) bits.push(`Source: ${data.traffic_source}`);
  if (data.utm_source || data.utm_medium || data.utm_campaign) {
    bits.push(`UTM: ${[data.utm_source, data.utm_medium, data.utm_campaign].filter(Boolean).join(' / ')}`);
  }
  return bits.join('\n') || undefined;
}

function buildAttribution(data) {
  const attribution = {};
  if (data.utm_source) attribution.utm_source = data.utm_source;
  if (data.utm_medium) attribution.utm_medium = data.utm_medium;
  if (data.utm_campaign) attribution.utm_campaign = data.utm_campaign;
  if (data.landing_page || data.page_url) attribution.landing_page = data.landing_page || data.page_url;
  if (data.page_url) attribution.form_page = data.page_url;
  if (data.referrer) attribution.referrer = data.referrer;
  if (data.traffic_source) attribution.traffic_source = data.traffic_source;
  return Object.keys(attribution).length ? attribution : undefined;
}

/** Map our quote/partner fields → QuoteFlow enquiry JSON. */
function toQuoteFlowPayload(data, formName, photoCount) {
  if (formName === 'partner') {
    return {
      name: data.name || data.agency || 'Partner enquiry',
      email: data.email,
      phone: data.phone || data.mobile,
      serviceType: 'Property manager / partner enquiry',
      message: buildMessage(data, formName, photoCount),
      source: data.form_location || 'partner-form',
      state: 'QLD',
      attribution: buildAttribution(data),
    };
  }

  const carpet = wantsCarpet(data.carpets);
  return {
    name: data.name,
    email: data.email,
    phone: data.mobile || data.phone,
    suburb: data.suburb && data.suburb !== 'Other' ? data.suburb : undefined,
    state: 'QLD',
    propertyType: mapPropertyType(data.property_type),
    furnishingStatus: mapFurnishing(data.furnished),
    bedrooms: parseCount(data.bedrooms),
    bathrooms: parseCount(data.bathrooms),
    carpetSteamCleaning: carpet,
    carpetedAreas: carpet ? data.carpets : undefined,
    serviceType: 'End of Lease Clean',
    message: buildMessage(data, formName, photoCount),
    source: data.form_location || data.page_url || 'bond-cleaning-brisbane-co',
    attribution: buildAttribution(data),
  };
}

function pruneUndefined(obj) {
  const out = {};
  for (const [k, v] of Object.entries(obj || {})) {
    if (v === undefined || v === null || v === '') continue;
    out[k] = v;
  }
  return out;
}

async function sendQuoteFlow(payload) {
  if (!QUOTEFLOW_KEY) {
    return { ok: false, skipped: true, error: 'quoteflow_not_configured' };
  }

  try {
    const res = await fetch(QUOTEFLOW_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-QuoteFlow-Key': QUOTEFLOW_KEY,
      },
      body: JSON.stringify(pruneUndefined(payload)),
    });
    let body = {};
    try {
      body = await res.json();
    } catch {
      /* non-JSON */
    }
    if (!res.ok) {
      console.error('QuoteFlow rejected', res.status, body);
      return {
        ok: false,
        error: 'quoteflow_rejected',
        status: res.status,
        detail: body?.error || body?.message || res.statusText,
      };
    }
    return {
      ok: true,
      id: body?.data?.quoteRequestId || body?.quoteRequestId,
      body,
    };
  } catch (err) {
    console.error('QuoteFlow request failed', err?.message || err);
    return { ok: false, error: 'quoteflow_network', detail: String(err?.message || err) };
  }
}

async function readRawBody(req) {
  const chunks = [];
  let total = 0;
  for await (const chunk of req) {
    const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    total += buf.length;
    if (total > MAX_BODY_BYTES) {
      const err = new Error('body_too_large');
      err.code = 'BODY_TOO_LARGE';
      throw err;
    }
    chunks.push(buf);
  }
  return Buffer.concat(chunks);
}

/**
 * Parse multipart (or urlencoded) via Web FormData — reliable on Vercel Node.
 */
async function parseForm(req) {
  const contentType = String(req.headers['content-type'] || '');
  const body = await readRawBody(req);

  if (!contentType) {
    return { fields: {}, files: {} };
  }

  const request = new Request('http://localhost/api/lead', {
    method: 'POST',
    headers: { 'content-type': contentType },
    body,
    duplex: 'half',
  });

  const formData = await request.formData();
  const fields = {};
  const files = {};

  for (const [key, value] of formData.entries()) {
    if (typeof value === 'string') {
      if (Object.prototype.hasOwnProperty.call(fields, key)) {
        const prev = fields[key];
        fields[key] = Array.isArray(prev) ? [...prev, value] : [prev, value];
      } else {
        fields[key] = value;
      }
      continue;
    }

    const size = value.size || 0;
    if (!size) continue;
    if (size > MAX_FILE_BYTES) {
      const err = new Error('file_too_large');
      err.code = 'FILE_TOO_LARGE';
      throw err;
    }
    const buffer = Buffer.from(await value.arrayBuffer());
    const entry = {
      originalFilename: value.name || key,
      mimetype: value.type || 'application/octet-stream',
      size: buffer.length,
      buffer,
    };
    if (Object.prototype.hasOwnProperty.call(files, key)) {
      const prev = files[key];
      files[key] = Array.isArray(prev) ? [...prev, entry] : [prev, entry];
    } else {
      files[key] = entry;
    }
  }

  return { fields, files };
}

function collectAttachments(files) {
  const attachments = [];
  for (const key of PHOTO_KEYS) {
    const entry = files[key];
    const list = entry == null ? [] : Array.isArray(entry) ? entry : [entry];
    for (const f of list) {
      if (!f?.buffer?.length) continue;
      attachments.push({
        filename: f.originalFilename || key,
        content: f.buffer,
        contentType: f.mimetype || 'application/octet-stream',
      });
      if (attachments.length >= MAX_FILES) return attachments;
    }
  }
  return attachments;
}

async function sendMail({ subject, html, text, replyTo, attachments }) {
  const host = process.env.SMTP_HOST || 'smtp.office365.com';
  const port = Number(process.env.SMTP_PORT || 587);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!user || !pass) {
    console.error('SMTP_USER / SMTP_PASS not set');
    return { ok: false, skipped: true, error: 'smtp_not_configured' };
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    requireTLS: port === 587,
    auth: { user, pass },
  });

  try {
    const info = await transporter.sendMail({
      from: `"Bond Cleaning Brisbane Co. Leads" <${FROM}>`,
      to: TO,
      replyTo: replyTo || undefined,
      subject,
      text,
      html,
      attachments: attachments?.length ? attachments : undefined,
    });
    return { ok: true, id: info.messageId };
  } catch (err) {
    console.error('SMTP send failed', err?.message || err);
    return {
      ok: false,
      error: 'smtp_send_failed',
      detail: String(err?.responseCode || err?.code || err?.message || 'unknown'),
    };
  }
}

function wantsJson(req) {
  const accept = String(req.headers.accept || '');
  return accept.includes('application/json') || req.headers['x-requested-with'] === 'fetch';
}

function respondError(req, res, status, payload) {
  if (wantsJson(req)) return res.status(status).json(payload);
  res.writeHead(303, { Location: '/thank-you/?error=1' });
  return res.end();
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'method_not_allowed' });
  }

  try {
    const { fields, files } = await parseForm(req);
    const data = normalize(fields);

    if (data['bot-field']) {
      if (wantsJson(req)) return res.status(200).json({ ok: true });
      res.writeHead(303, { Location: '/thank-you/' });
      return res.end();
    }

    if (!data.name || !data.email) {
      return respondError(req, res, 400, { ok: false, error: 'validation_failed' });
    }

    const formName = data['form-name'] || 'form';
    const attachments = collectAttachments(files);
    let subject;
    let title;
    let order;

    if (formName === 'partner') {
      order = PARTNER_ORDER;
      title = 'New partner agency enquiry';
      subject = data.subject || `Partner enquiry: ${data.agency || data.name || 'Agency'}`;
    } else {
      order = QUOTE_ORDER;
      title = 'New bond clean quote request';
      const parts = [data.name || 'Lead', data.suburb || '', data.bedrooms ? `${data.bedrooms} bed` : '', data.mobile || ''].filter(Boolean);
      const src = data.traffic_source || data.utm_source || '';
      subject = data.subject || `New quote: ${parts.join(' · ')}${src ? ` · via ${src}` : ''}`;
    }

    const attributionFirst = [
      data.page_url ? { label: 'Page URL (form filled on)', val: data.page_url } : null,
      data.landing_page ? { label: 'Landing page', val: data.landing_page } : null,
      data.traffic_source ? { label: 'Traffic source / channel', val: data.traffic_source } : null,
      data.referrer ? { label: 'HTTP referrer', val: data.referrer } : null,
      data.form_location ? { label: 'Form location on site', val: data.form_location } : null,
    ].filter(Boolean);
    const attrLabels = new Set(attributionFirst.map((a) => a.label));
    let lines = [
      ...attributionFirst,
      ...rows(order, data).filter((row) => !attrLabels.has(row.label)),
    ];
    if (attachments.length) {
      lines.push({ label: 'Photos attached', val: `${attachments.length} file(s) in this email` });
    }

    const qfPayload = toQuoteFlowPayload(data, formName, attachments.length);
    const [qf, mail] = await Promise.all([
      sendQuoteFlow(qfPayload),
      sendMail({
        subject,
        html: buildHtml(title, lines),
        text: buildText(title, lines),
        replyTo: data.email,
        attachments,
      }),
    ]);

    const qfRequired = Boolean(QUOTEFLOW_KEY);
    const smtpConfigured = Boolean(process.env.SMTP_USER && process.env.SMTP_PASS);

    if (!qfRequired && !smtpConfigured) {
      return respondError(req, res, 502, { ok: false, error: 'no_delivery_configured' });
    }
    if (qfRequired && !qf.ok) {
      console.error('lead QuoteFlow failed', qf);
      return respondError(req, res, 502, qf);
    }
    if (smtpConfigured && !mail.ok) {
      // QuoteFlow may already have the lead — still surface mail failure when SMTP is set.
      console.error('lead mail failed', mail);
      if (!qfRequired || !qf.ok) return respondError(req, res, 502, mail);
      // CRM saved; photo email failed — still thank the customer, log the mail issue.
      console.error('SMTP failed after QuoteFlow success', mail);
    }

    if (wantsJson(req)) {
      return res.status(200).json({
        ok: true,
        id: qf.id || mail.id,
        quoteflow: qf.ok ? { id: qf.id } : undefined,
        mail: mail.ok ? { id: mail.id } : mail.skipped ? undefined : { warning: mail.error },
      });
    }
    res.writeHead(303, { Location: '/thank-you/?lead=1' });
    return res.end();
  } catch (err) {
    console.error('api/lead failed', err?.code || err?.message || err);
    if (err?.code === 'BODY_TOO_LARGE' || err?.code === 'FILE_TOO_LARGE') {
      return respondError(req, res, 413, { ok: false, error: 'payload_too_large' });
    }
    return respondError(req, res, 500, { ok: false, error: 'server_error' });
  }
}
