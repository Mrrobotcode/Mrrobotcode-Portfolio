import { canSend, validateContact, type ContactValues } from './policies';
import type { Dictionary } from '../i18n/ui';
const form = document.querySelector<HTMLFormElement>('#contact-form')!;
const messages = JSON.parse(form.dataset.messages!) as Dictionary['form'];
const button = document.querySelector<HTMLButtonElement>('#contact-submit')!;
const label = document.querySelector<HTMLElement>('#submit-label')!;
const status = document.querySelector<HTMLElement>('#form-status')!;
const indicator = document.querySelector<HTMLElement>('#sending-indicator')!;
const fields = ['from_name', 'from_email', 'subject', 'message'] as const;
let busy = false;
let lastAttempt = 0;
try {
  lastAttempt = Number(sessionStorage.getItem('mrrobotcode.lastSend')) || 0;
} catch {
  /* In-memory limit still works. */
}
const values = (): ContactValues =>
  Object.fromEntries(
    fields.map((name) => [
      name,
      String(new FormData(form).get(name) || '').trim(),
    ]),
  ) as ContactValues;
function validate(focus: boolean) {
  const errors = validateContact(values());
  for (const name of fields) {
    const field = form.elements.namedItem(name) as HTMLInputElement;
    const error = document.getElementById(`${name}-error`)!;
    const key = errors[name];
    field.setAttribute('aria-invalid', String(Boolean(key)));
    error.textContent = key ? messages[key] : '';
    error.hidden = !key;
  }
  const first = Object.keys(errors)[0];
  if (first && focus) (form.elements.namedItem(first) as HTMLElement).focus();
  return !first;
}
fields.forEach((name) => {
  const field = form.elements.namedItem(name) as HTMLInputElement;
  field.addEventListener('blur', () => {
    if (field.value || field.getAttribute('aria-invalid') === 'true')
      validate(false);
  });
  field.addEventListener('input', () => {
    if (field.getAttribute('aria-invalid') === 'true') validate(false);
  });
});
form.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (busy || String(new FormData(form).get('website') || '')) return;
  if (!validate(true)) return;
  const publicKey = import.meta.env.PUBLIC_EMAILJS_PUBLIC_KEY;
  const service = import.meta.env.PUBLIC_EMAILJS_SERVICE_ID;
  const template = import.meta.env.PUBLIC_EMAILJS_TEMPLATE_ID;
  if (!publicKey || !service || !template) {
    status.textContent = messages.unavailable;
    return;
  }
  if (!canSend(lastAttempt, Date.now())) {
    status.textContent = messages.wait;
    return;
  }
  lastAttempt = Date.now();
  try {
    sessionStorage.setItem('mrrobotcode.lastSend', String(lastAttempt));
  } catch {
    /* Optional persistence. */
  }
  busy = true;
  button.disabled = true;
  form.setAttribute('aria-busy', 'true');
  label.textContent = messages.sending;
  indicator.hidden = false;
  status.textContent = messages.sending;
  try {
    const { default: emailjs } = await import('@emailjs/browser');
    await emailjs.send(
      service,
      template,
      { ...values(), to_email: form.dataset.email },
      { publicKey, limitRate: { id: 'portfolio-contact', throttle: 30_000 } },
    );
    status.textContent = messages.success;
    label.textContent = messages.submit;
    form.reset();
  } catch {
    status.textContent = messages.error;
    label.textContent = messages.retry;
  } finally {
    busy = false;
    button.disabled = false;
    indicator.hidden = true;
    form.removeAttribute('aria-busy');
  }
});
