import { SITE_CONFIG } from '../data/siteConfig.js';
import { selectAll } from './dom.js';

export function initConfiguredLinks() {
  selectAll('[data-link-key]').forEach((link) => {
    const key = link.dataset.linkKey;

    if (key === 'cv') {
      if (SITE_CONFIG.cvUrl) {
        link.href = SITE_CONFIG.cvUrl;
        link.download = '';
      } else {
        link.href =
          'mailto:' +
          SITE_CONFIG.email +
          '?subject=' +
          encodeURIComponent('Permintaan CV');
        link.textContent = link.closest('header')
          ? '✉ Minta CV'
          : '✉ Minta CV via Email';
      }
      return;
    }

    const url = key === 'gh' ? SITE_CONFIG.githubUrl : SITE_CONFIG.linkedinUrl;
    if (url) {
      link.href = url;
      link.target = '_blank';
      link.rel = 'noopener';
    } else {
      link.remove();
    }
  });

  if (SITE_CONFIG.photoUrl) {
    select('.avatar svg').outerHTML =
      '<img src="' +
      SITE_CONFIG.photoUrl +
      '" alt="Foto Muhamad Ikhsan Ramadhan" style="display:block;width:100%">';
  }
}
