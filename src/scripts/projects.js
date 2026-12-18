import { projects } from '../data/projects.js';
import { select, selectAll } from './dom.js';

function buildModalContent(project) {
  let content =
    '<button class="button button--small modal-close" id="modal-close" aria-label="Tutup">✖</button><h3>' +
    project.emoji +
    ' ' +
    project.title +
    '</h3><p class="role-text">' +
    project.role +
    '</p>';

  content += [
    ['Latar Belakang Masalah', project.background],
    ['Solusi', project.solution],
    ['Peran Saya', project.role],
  ]
    .map(([heading, text]) => '<h4>' + heading + '</h4><p>' + text + '</p>')
    .join('');

  content +=
    '<h4>Tech Stack</h4><div class="chips">' +
    project.stack.map((item) => '<span>' + item + '</span>').join('') +
    '</div><h4>Tantangan &amp; Pembelajaran</h4><p>' +
    project.challenge +
    '</p>';

  if (project.isPrivate) {
    content +=
      '<h4>Catatan</h4><p>Ini sistem pemerintah, jadi detail sensitif dan kredensial tidak dipublikasikan.</p>';
  } else if (project.links.some((link) => link.url)) {
    content +=
      '<h4>Tautan</h4>' +
      project.links
        .filter((link) => link.url)
        .map(
          (link) =>
            '<a class="button button--small button--cyan" href="' +
            link.url +
            '" target="_blank" rel="noopener">' +
            link.label +
            '</a> ',
        )
        .join('');
  }

  return content;
}

export function initProjects() {
  const modal = select('#project-modal');
  const modalBody = select('#project-modal-body');
  let lastFocusedElement;

  function closeModal() {
    modal.hidden = true;
    if (lastFocusedElement) lastFocusedElement.focus();
  }

  select('#project-filters').onclick = (event) => {
    const button = event.target.closest('[data-filter]');
    if (!button) return;

    selectAll('#project-filters .button').forEach((item) =>
      item.classList.toggle('is-active', item === button),
    );
    selectAll('.card').forEach((card) => {
      card.hidden =
        button.dataset.filter !== 'all' &&
        !card.dataset.categories.split(' ').includes(button.dataset.filter);
    });
  };

  select('#project-grid').onclick = (event) => {
    const button = event.target.closest('[data-project-index]');
    if (!button) return;

    const project = projects[button.dataset.projectIndex];
    lastFocusedElement = button;
    modalBody.innerHTML = buildModalContent(project);
    modal.hidden = false;
    modalBody.focus();
    select('#modal-close').onclick = closeModal;
  };

  modal.onclick = (event) => {
    if (event.target === modal) closeModal();
  };

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !modal.hidden) closeModal();
  });
}
