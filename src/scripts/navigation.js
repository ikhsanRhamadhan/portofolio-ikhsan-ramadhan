import { select, selectAll } from './dom.js';

export function initNavigation() {
  select('#menu-toggle').onclick = () => {
    const isOpen = select('#primary-nav').classList.toggle('is-open');
    select('#menu-toggle').setAttribute('aria-expanded', isOpen);
  };

  selectAll('#primary-nav a').forEach((link) => {
    link.onclick = () => select('#primary-nav').classList.remove('is-open');
  });
}
