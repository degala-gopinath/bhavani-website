/*
 * ENQUIRY FORM — FRONTEND ONLY (no backend, no database, no third-party form service).
 *
 * How it works: after the form is validated, the visitor's details are turned into a
 * pre-filled WhatsApp message to +91 93913 18407 and WhatsApp opens. The enquiry is
 * delivered when the visitor taps “Send” in WhatsApp.
 *
 * Because the website cannot see whether “Send” was tapped, the form never claims the
 * enquiry was received — it tells the visitor to press Send, and offers Call as a backup.
 *
 * ⚠ Surya / Bhavani must confirm WhatsApp as the enquiry destination (brief, section 12 item 7).
 */
import {contact, whatsappWith} from '../config/site';

/* ---------- Validation ---------- */
// Accepts Indian mobile numbers: 10 digits starting 6–9, optionally with +91 / 91 / 0 and spaces or dashes.
export const normalisePhone = value => {
  const digits = String(value).replace(/[^\d]/g, '');
  const local = digits.replace(/^(91|0)(?=\d{10}$)/, '');
  return /^[6-9]\d{9}$/.test(local) ? `+91 ${local.slice(0, 5)} ${local.slice(5)}` : null;
};

export function validateEnquiry(values) {
  const errors = {};
  const name = values.name.trim();
  if (!name) errors.name = 'Please enter your name.';
  else if (name.length < 2) errors.name = 'Please enter your full name.';
  if (!values.phone.trim()) errors.phone = 'Please enter your phone number.';
  else if (!normalisePhone(values.phone)) errors.phone = 'Please enter a valid 10-digit mobile number.';
  if (values.message.length > 1000) errors.message = 'Please keep the message under 1000 characters.';
  return errors;
}

/* ---------- WhatsApp message ---------- */
export function enquiryWhatsAppLink(values) {
  const lines = [
    contact.whatsappMessage, // “Hi, I want course details”
    '',
    `Name: ${values.name.trim()}`,
    `Phone: ${normalisePhone(values.phone) || values.phone.trim()}`,
    `Course: ${values.course}`,
    `Branch: ${values.branch}`
  ];
  if (values.message.trim()) lines.push(`Message: ${values.message.trim()}`);
  return whatsappWith(lines.join('\n'));
}

/* Opens WhatsApp in a new tab; if the browser blocks that, opens it in the same tab. */
export function openWhatsApp(url) {
  const win = window.open(url, '_blank');
  if (win) win.opener = null; // security: the WhatsApp tab cannot control this page
  else window.location.href = url; // pop-up blocked → open WhatsApp in this tab
}
