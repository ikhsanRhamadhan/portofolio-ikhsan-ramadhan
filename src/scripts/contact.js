import { SITE_CONFIG } from '../data/siteConfig.js';
import { select } from './dom.js';
import { showToast } from './theme.js';

const CONTACT_ENDPOINT = '/api/contact';
const REQUEST_ID_HEADER = 'X-Request-Id';
const SUBMIT_IDLE_LABEL = 'KIRIM PESAN!';
const SUBMIT_LOADING_LABEL = 'MENGIRIM...';

/**
 * @param {string[]} fieldIds
 * @returns {Array<HTMLInputElement|HTMLTextAreaElement>}
 */
function getContactFields(fieldIds) {
  return fieldIds.map(
    (id) => /** @type {HTMLInputElement|HTMLTextAreaElement} */ (select('#' + id)),
  );
}

/**
 * @param {Array<HTMLInputElement|HTMLTextAreaElement>} fields
 * @returns {boolean}
 */
function validateContactFields(fields) {
  const rules = [
    /** @param {string} value */ (value) => value.trim().length >= 2 || 'Nama minimal 2 huruf.',
    /** @param {string} value */ (value) => /^\S+@\S+\.\S+$/.test(value) || 'Format email belum benar.',
    /** @param {string} value */ (value) => value.trim().length >= 3 || 'Subjek minimal 3 huruf.',
    /** @param {string} value */ (value) => value.trim().length >= 10 || 'Pesan minimal 10 karakter.',
  ];

  let isValid = true;
  fields.forEach((field, index) => {
    const result = rules[index](field.value);
    const errorElement = field.nextElementSibling;
    if (errorElement) {
      errorElement.textContent = result === true ? '' : String(result);
    }
    if (result !== true) {
      isValid = false;
    }
  });

  return isValid;
}

/**
 * @param {Array<HTMLInputElement|HTMLTextAreaElement>} fields
 * @returns {{name: string, email: string, subject: string, message: string}}
 */
function buildContactPayload(fields) {
  return {
    name: fields[0].value.trim(),
    email: fields[1].value.trim(),
    subject: fields[2].value.trim(),
    message: fields[3].value.trim(),
  };
}

/**
 * @param {HTMLButtonElement} button
 * @param {boolean} isLoading
 * @returns {void}
 */
function setSubmitState(button, isLoading) {
  button.disabled = isLoading;
  button.textContent = isLoading ? SUBMIT_LOADING_LABEL : SUBMIT_IDLE_LABEL;
}

export function initContact() {
  select('#copy-email').onclick = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      showToast('Email disalin! ✔');
    } catch {
      showToast('Email: ' + SITE_CONFIG.email);
    }
  };

  const form = /** @type {HTMLFormElement} */ (select('#contact-form'));
  const submitButton = /** @type {HTMLButtonElement} */ (select('#contact-form button[type="submit"]'));

  form.onsubmit = async (event) => {
    event.preventDefault();

    const fields = getContactFields(['name', 'email', 'subject', 'message']);
    const isValid = validateContactFields(fields);
    if (!isValid) {
      showToast('Gagal: periksa isian yang merah.');
      return;
    }

    const payload = buildContactPayload(fields);
    setSubmitState(submitButton, true);

    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const requestId = response.headers.get(REQUEST_ID_HEADER);
      const result = /** @type {{success?: boolean, message?: string}} */ (await response.json());
      if (!response.ok || result.success !== true) {
        const message = result.message || 'Gagal mengirim pesan. Coba lagi.';
        showToast(requestId ? `${message} (ID: ${requestId})` : message);
        return;
      }

      showToast('Pesan terkirim! Saya akan segera membalas. 💥');
      form.reset();
    } catch (error) {
      // Network or unexpected client-side failure; show a clear fallback message.
      console.error('Gagal mengirim form kontak:', error);
      showToast('Gagal mengirim pesan. Periksa koneksi lalu coba lagi.');
    } finally {
      setSubmitState(submitButton, false);
    }
  };
}
