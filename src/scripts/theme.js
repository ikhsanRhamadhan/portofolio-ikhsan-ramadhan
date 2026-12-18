import { DISPLAY_MODE, STORAGE_KEY, THEME } from './constants.js';
import { select } from './dom.js';

const root = document.documentElement;
let toastTimeoutId;

export function showToast(message) {
  const toast = select('#toast');
  toast.textContent = message;
  toast.classList.add('is-active');
  clearTimeout(toastTimeoutId);
  toastTimeoutId = setTimeout(() => toast.classList.remove('is-active'), 2800);
}

export function isDark() {
  return root.dataset.theme
    ? root.dataset.theme === THEME.DARK
    : matchMedia('(prefers-color-scheme:dark)').matches;
}

export function updateThemeIcon() {
  select('#theme-toggle').textContent = isDark() ? '☀️' : '🌙';
}

export function initTheme(defaultMode) {
  try {
    const storedTheme = localStorage.getItem(STORAGE_KEY.THEME);
    if (storedTheme) root.dataset.theme = storedTheme;
  } catch {
    // localStorage bisa diblokir browser; tema tetap mengikuti preferensi sistem.
  }

  updateThemeIcon();
  select('#theme-toggle').onclick = () => {
    const nextTheme = isDark() ? THEME.LIGHT : THEME.DARK;
    root.dataset.theme = nextTheme;
    try {
      localStorage.setItem(STORAGE_KEY.THEME, nextTheme);
    } catch {
      // localStorage bisa diblokir browser; perubahan tema tetap berlaku di sesi ini.
    }
    updateThemeIcon();
  };

  let currentMode = defaultMode;
  try {
    currentMode = localStorage.getItem(STORAGE_KEY.MODE) || currentMode;
  } catch {
    // localStorage bisa diblokir browser; mode default tetap dipakai.
  }

  setDisplayMode(currentMode);
  select('#mode-toggle').onclick = () => {
    const nextMode =
      root.dataset.mode === DISPLAY_MODE.PROFESSIONAL
        ? DISPLAY_MODE.COMIC
        : DISPLAY_MODE.PROFESSIONAL;
    setDisplayMode(nextMode, true);
  };
}

export function setDisplayMode(mode, persist = false) {
  const isProfessional = mode === DISPLAY_MODE.PROFESSIONAL;
  if (isProfessional) {
    root.dataset.mode = DISPLAY_MODE.PROFESSIONAL;
  } else {
    delete root.dataset.mode;
  }

  select('#mode-toggle').innerHTML = isProfessional
    ? '🎭<span class="mode-label"> Mode Komik</span>'
    : '👔<span class="mode-label"> Mode Pro</span>';

  if (persist) {
    try {
      localStorage.setItem(STORAGE_KEY.MODE, mode);
    } catch {
      // localStorage bisa diblokir browser; perubahan mode tetap berlaku di sesi ini.
    }
  }
}
