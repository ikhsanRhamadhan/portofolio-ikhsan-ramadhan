# Graph Report - portofolio  (2026-12-18)

## Corpus Check
- 29 files · ~6,367 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 65 nodes · 124 edges · 9 communities (8 shown, 1 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- select
- package.json
- theme.js
- scripts/projects.js
- effects.js
- tsconfig.json

## God Nodes (most connected - your core abstractions)
1. `select()` - 17 edges
2. `selectAll()` - 12 edges
3. `initTheme()` - 6 edges
4. `initEffects()` - 5 edges
5. `initProjects()` - 5 edges
6. `scripts` - 4 edges
7. `SITE_CONFIG` - 4 edges
8. `initContact()` - 4 edges
9. `initCounterEffect()` - 4 edges
10. `initConfiguredLinks()` - 4 edges

## Surprising Connections (you probably didn't know these)
- `initCounterEffect()` --calls--> `select()`  [EXTRACTED]
  src/scripts/effects.js → src/scripts/dom.js
- `initProjects()` --calls--> `select()`  [EXTRACTED]
  src/scripts/projects.js → src/scripts/dom.js
- `initTheme()` --calls--> `select()`  [EXTRACTED]
  src/scripts/theme.js → src/scripts/dom.js
- `setDisplayMode()` --calls--> `select()`  [EXTRACTED]
  src/scripts/theme.js → src/scripts/dom.js
- `updateThemeIcon()` --calls--> `select()`  [EXTRACTED]
  src/scripts/theme.js → src/scripts/dom.js

## Import Cycles
- None detected.

## Communities (9 total, 1 thin omitted)

### Community 0 - "select"
Cohesion: 0.39
Nodes (8): SITE_CONFIG, initContact(), select(), selectAll(), initConfiguredLinks(), initNavigation(), initScroll(), showToast()

### Community 1 - "package.json"
Cohesion: 0.17
Nodes (11): astro, dependencies, astro, name, private, scripts, build, dev (+3 more)

### Community 3 - "theme.js"
Cohesion: 0.42
Nodes (7): DISPLAY_MODE, STORAGE_KEY, THEME, initTheme(), isDark(), setDisplayMode(), updateThemeIcon()

### Community 4 - "scripts/projects.js"
Cohesion: 0.47
Nodes (3): projects, buildModalContent(), initProjects()

### Community 5 - "effects.js"
Cohesion: 0.53
Nodes (5): CLICK_EFFECT_WORDS, initClickEffect(), initCounterEffect(), initEffects(), initRevealEffect()

## Knowledge Gaps
- **10 isolated node(s):** `name`, `version`, `private`, `type`, `dev` (+5 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `select()` connect `select` to `theme.js`, `scripts/projects.js`, `effects.js`?**
  _High betweenness centrality (0.072) - this node is a cross-community bridge._
- **Why does `selectAll()` connect `select` to `scripts/projects.js`, `effects.js`?**
  _High betweenness centrality (0.025) - this node is a cross-community bridge._
- **Why does `initTheme()` connect `theme.js` to `select`?**
  _High betweenness centrality (0.015) - this node is a cross-community bridge._
- **What connects `name`, `version`, `private` to the rest of the system?**
  _10 weakly-connected nodes found - possible documentation gaps or missing edges._