import { select, selectAll } from './dom.js';

export function initScroll() {
  const sections = selectAll('main section[id]');
  const links = selectAll('#primary-nav a');

  function handleScroll() {
    const position = scrollY;
    const scrollableHeight = document.documentElement.scrollHeight - innerHeight;

    select('#scroll-progress').style.width =
      (scrollableHeight > 0 ? (position / scrollableHeight) * 100 : 0) + '%';
    select('#site-header').classList.toggle('is-scrolled', position > 20);
    select('#back-to-top').classList.toggle('is-visible', position > 600);

    let currentSectionId = 'home';
    sections.forEach((section) => {
      if (section.getBoundingClientRect().top < innerHeight * 0.35) {
        currentSectionId = section.id;
      }
    });

    links.forEach((link) =>
      link.classList.toggle('is-active', link.hash === '#' + currentSectionId),
    );
  }

  addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  select('#back-to-top').onclick = () =>
    scrollTo({ top: 0, behavior: 'smooth' });
}
