import { SITE_CONFIG } from '../data/siteConfig.js';
import { select } from './dom.js';
import { showToast } from './theme.js';

export function initContact() {
  select('#copy-email').onclick = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      showToast('Email disalin! ✔');
    } catch {
      showToast('Email: ' + SITE_CONFIG.email);
    }
  };

  select('#contact-form').onsubmit = (event) => {
    event.preventDefault();
    const fields = ['name', 'email', 'subject', 'message'].map((id) =>
      select('#' + id),
    );
    const rules = [
      (value) => value.trim().length >= 2 || 'Nama minimal 2 huruf.',
      (value) => /^\S+@\S+\.\S+$/.test(value) || 'Format email belum benar.',
      (value) => value.trim().length >= 3 || 'Subjek minimal 3 huruf.',
      (value) => value.trim().length >= 10 || 'Pesan minimal 10 karakter.',
    ];

    let isValid = true;
    fields.forEach((field, index) => {
      const result = rules[index](field.value);
      field.nextElementSibling.textContent = result === true ? '' : result;
      if (result !== true) isValid = false;
    });

    if (!isValid) {
      showToast('Gagal: periksa isian yang merah.');
      return;
    }

    const link = document.createElement('a');
    link.href =
      'mailto:' +
      SITE_CONFIG.email +
      '?subject=' +
      encodeURIComponent(fields[2].value) +
      '&body=' +
      encodeURIComponent(
        fields[3].value + '\n\n– ' + fields[0].value + ' (' + fields[1].value + ')',
      );
    link.click();
    showToast('Berhasil! Membuka aplikasi emailmu… 💥');
    event.target.reset();
  };
}
