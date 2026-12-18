import { CLICK_EFFECT_WORDS } from './constants.js';
import { select, selectAll } from './dom.js';

function initClickEffect() {
  document.addEventListener('click', (event) => {
    if (document.documentElement.dataset.mode === 'pro') return;

    const effect = document.createElement('span');
    effect.className = 'click-effect';
    effect.textContent =
      CLICK_EFFECT_WORDS[(Math.random() * CLICK_EFFECT_WORDS.length) | 0];
    effect.style.left = event.clientX - 30 + 'px';
    effect.style.top = event.clientY - 20 + 'px';
    document.body.appendChild(effect);
    setTimeout(() => effect.remove(), 650);
  });
}

function initRevealEffect() {
  const observer = new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }),
    { threshold: 0.12 },
  );

  selectAll('.panel,.timeline>.panel').forEach((element) => {
    element.classList.add('reveal');
    observer.observe(element);
  });
}

function initCounterEffect() {
  const observer = new IntersectionObserver((entries) =>
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();

      selectAll('[data-count-to]').forEach((counter) => {
        const target = +counter.dataset.countTo;
        const startedAt = performance.now();

        function animate(now) {
          const progress = Math.min((now - startedAt) / 900, 1);
          counter.textContent = Math.ceil(target * progress);
          if (progress < 1) requestAnimationFrame(animate);
        }

        animate(startedAt);
      });
    }),
  );

  observer.observe(select('#stats'));
}

export function initEffects() {
  initClickEffect();
  initRevealEffect();
  initCounterEffect();
}
