/**
 * Contact form logic shared by the Professional form and the Lantern Night chapter (Chapter 7).
 *
 * Messages are emailed through Web3Forms (https://web3forms.com) to bhoomikadhirde@gmail.com.
 * Its access key goes in VITE_WEB3FORMS_KEY (a local .env, and Vercel's Environment Variables);
 * the key is meant to be public. VITE_FORM_ENDPOINT can instead point at any service that accepts
 * a JSON POST (e.g. Formspree). Without either, the forms ask visitors to email directly.
 */

export interface ContactFields {
  name: string;
  email: string;
  message: string;
  /** Honeypot: real visitors never see or fill this field. */
  company: string;
}

export type ContactErrors = Partial<Record<'name' | 'email' | 'message', boolean>>;

export type SendResult = 'sent' | 'failed' | 'not-configured' | 'spam';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const MESSAGE_MIN_LENGTH = 10;
const WEB3FORMS_URL = 'https://api.web3forms.com/submit';
/** Give up after this long, so the button never stays on "Sending..." forever. */
const SEND_TIMEOUT_MS = 30000;

const web3formsKey = (): string => import.meta.env.VITE_WEB3FORMS_KEY?.trim() ?? '';
const customEndpoint = (): string => import.meta.env.VITE_FORM_ENDPOINT?.trim() ?? '';
const formEndpoint = (): string => (web3formsKey() ? WEB3FORMS_URL : customEndpoint());

let warmedUp = false;

/**
 * Opens the connection to the form service while the visitor is still typing (call it when a
 * field gets focus), so pressing Send does not wait for a slow first connection.
 */
export function warmUpContact(): void {
  if (warmedUp) return;
  const endpoint = formEndpoint();
  if (!endpoint) return;
  warmedUp = true;
  try {
    // An opaque, credential-free request: nothing is sent, and the reply is ignored.
    fetch(new URL(endpoint).origin, { mode: 'no-cors', credentials: 'omit', cache: 'no-store' }).catch(() => {
      warmedUp = false;
    });
  } catch {
    warmedUp = false;
  }
}

export function validateContact(fields: ContactFields): ContactErrors {
  const errors: ContactErrors = {};
  if (fields.name.trim().length === 0) errors.name = true;
  if (!EMAIL_PATTERN.test(fields.email.trim())) errors.email = true;
  if (fields.message.trim().length < MESSAGE_MIN_LENGTH) errors.message = true;
  return errors;
}

export function isFormConfigured(): boolean {
  return formEndpoint() !== '';
}

/** Delivered only when the service does not say otherwise (Web3Forms answers `success: false` on errors). */
async function delivered(response: Response): Promise<boolean> {
  if (!response.ok) return false;
  try {
    const data: unknown = await response.json();
    if (typeof data === 'object' && data !== null && 'success' in data) {
      const success = (data as { success: unknown }).success;
      return success === true || success === 'true';
    }
    return true;
  } catch {
    // An empty or non-JSON body with a 2xx status still means it arrived.
    return true;
  }
}

export async function sendContact(fields: ContactFields): Promise<SendResult> {
  // Bots fill every field; pretend success so they don't retry.
  if (fields.company.trim() !== '') return 'spam';

  const key = web3formsKey();
  const endpoint = formEndpoint();
  if (!endpoint) return 'not-configured';

  const name = fields.name.trim();
  const email = fields.email.trim();
  const message = fields.message.trim();
  const subject = `Portfolio message from ${name}`;
  const payload = key
    ? // Web3Forms uses `email` as the Reply-To, so "Reply" in Gmail answers the visitor.
      { access_key: key, subject, from_name: 'Bhoomika Dhirde Portfolio', name, email, message }
    : { name, email, message, _subject: subject, _replyto: email };

  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), SEND_TIMEOUT_MS);
  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    return (await delivered(response)) ? 'sent' : 'failed';
  } catch {
    return 'failed';
  } finally {
    window.clearTimeout(timer);
  }
}
