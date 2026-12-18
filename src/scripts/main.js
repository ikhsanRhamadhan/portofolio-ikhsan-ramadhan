import { SITE_CONFIG } from '../data/siteConfig.js';
import { initContact } from './contact.js';
import { initEffects } from './effects.js';
import { initConfiguredLinks } from './links.js';
import { initNavigation } from './navigation.js';
import { initProjects } from './projects.js';
import { initScroll } from './scroll.js';
import { initTheme } from './theme.js';

initTheme(SITE_CONFIG.defaultMode);
initNavigation();
initConfiguredLinks();
initProjects();
initContact();
initEffects();
initScroll();
