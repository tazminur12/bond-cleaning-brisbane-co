/**
 * Vercel Serverless Function — quote + partner leads → Outlook SMTP.
 *
 * Vercel → Project → Settings → Environment Variables:
 *   SMTP_HOST=smtp.office365.com   (or smtp.hostinger.com)
 *   SMTP_PORT=587
 *   SMTP_USER=sales@brisbanebondcleaningco.com.au
 *   SMTP_PASS=<password or Microsoft app password>
 *   SMTP_FROM=sales@brisbanebondcleaningco.com.au
 *   SMTP_TO=sales@brisbanebondcleaningco.com.au
 *   SMTP_CC=info@brisbanebondcleaningco.com.au   (optional)
 */
import { formidable } from 'formidable';
import { readFileSync } from 'node:fs';
import nodemailer from 'nodemailer';

export const config = {
  api: { bodyParser: false },
};

const TO = process.env.SMTP_TO || 'sales@brisbanebondcleaningco.com.au';
const FROM = process.env.SMTP_FROM || process.env.SMTP_USER || TO;
const CC = process.env.SMTP_CC || '';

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
  ['page_url', 'Page URL'],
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
];

const SKIP = new Set(['bot-field', 'form-name', 'subject', 'photo_1', 'photo_2', 'photo_3']);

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

function collectAttachments(files) {
  const attachments = [];
  for (const key of ['photo_1', 'photo_2', 'photo_3']) {
    const entry = files[key];
    const list = entry == null ? [] : Array.isArray(entry) ? entry : [entry];
    for (const f of list) {
      if (!f?.filepath || !f.size) continue;
      attachments.push({
        filename: f.originalFilename || f.newFilename || key,
        content: readFileSync(f.filepath),
        contentType: f.mimetype || 'application/octet-stream',
      });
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
    return { ok: false, error: 'smtp_not_configured' };
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    requireTLS: port === 587,
    auth: { user, pass },
  });

  const info = await transporter.sendMail({
    from: `"Bond Cleaning Brisbane Co. Leads" <${FROM}>`,
    to: TO,
    cc: CC || undefined,
    replyTo: replyTo || undefined,
    subject,
    text,
    html,
    attachments: attachments?.length ? attachments : undefined,
  });

  return { ok: true, id: info.messageId };
}

async function parseForm(req) {
  const form = formidable({
    multiples: true,
    maxFileSize: 4 * 1024 * 1024,
    maxTotalFileSize: 4 * 1024 * 1024,
    keepExtensions: true,
  });
  const [fields, files] = await form.parse(req);
  return { fields, files };
}

function wantsJson(req) {
  const accept = String(req.headers.accept || '');
  return accept.includes('application/json') || req.headers['x-requested-with'] === 'fetch';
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
      subject = data.subject || `New quote: ${parts.join(' · ')}`;
    }

    const lines = rows(order, data);
    if (attachments.length) lines.push({ label: 'Photos attached', val: `${attachments.length} file(s) in this email` });

    const result = await sendMail({
      subject,
      html: buildHtml(title, lines),
      text: buildText(title, lines),
      replyTo: data.email,
      attachments,
    });

    if (!result.ok) {
      console.error('lead mail failed', result);
      if (wantsJson(req)) return res.status(502).json(result);
      res.writeHead(303, { Location: '/thank-you/?error=1' });
      return res.end();
    }

    if (wantsJson(req)) return res.status(200).json({ ok: true, id: result.id });
    res.writeHead(303, { Location: '/thank-you/' });
    return res.end();
  } catch (err) {
    console.error('api/lead failed', err);
    if (wantsJson(req)) return res.status(500).json({ ok: false, error: 'server_error' });
    res.writeHead(303, { Location: '/thank-you/?error=1' });
    return res.end();
  }
}
