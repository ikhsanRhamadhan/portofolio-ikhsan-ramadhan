# Graph Report - portofolio  (2026-12-22)

## Corpus Check
- 32 files · ~12,402 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 98 nodes · 179 edges · 14 communities (9 shown, 5 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6526bb21`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- select
- package.json
- index.astro
- theme.js
- contactEmail.ts
- contact.ts
- tsconfig.json
- contact.js
- apiResponse.ts
- ContactValidationError
- EmailDeliveryError
- parseContactPayload

## God Nodes (most connected - your core abstractions)
1. `select()` - 18 edges
2. `selectAll()` - 12 edges
3. `initContact()` - 8 edges
4. `sendContactEmail()` - 7 edges
5. `POST()` - 6 edges
6. `initTheme()` - 6 edges
7. `initEffects()` - 5 edges
8. `initProjects()` - 5 edges
9. `scripts` - 4 edges
10. `SITE_CONFIG` - 4 edges

## Surprising Connections (you probably didn't know these)
- `POST()` --calls--> `parseContactPayload()`  [EXTRACTED]
  src/pages/api/contact.ts → src/lib/contactEmail.ts
- `POST()` --calls--> `sendContactEmail()`  [EXTRACTED]
  src/pages/api/contact.ts → src/lib/contactEmail.ts
- `getContactFields()` --calls--> `select()`  [EXTRACTED]
  src/scripts/contact.js → src/scripts/dom.js
- `initContact()` --calls--> `select()`  [EXTRACTED]
  src/scripts/contact.js → src/scripts/dom.js
- `initTheme()` --calls--> `select()`  [EXTRACTED]
  src/scripts/theme.js → src/scripts/dom.js

## Import Cycles
- None detected.

## Communities (14 total, 5 thin omitted)

### Community 0 - "select"
Cohesion: 0.27
Nodes (13): SITE_CONFIG, CLICK_EFFECT_WORDS, select(), selectAll(), initClickEffect(), initCounterEffect(), initEffects(), initRevealEffect() (+5 more)

### Community 1 - "package.json"
Cohesion: 0.14
Nodes (13): astro, @astrojs/vercel, dependencies, astro, @astrojs/vercel, name, private, scripts (+5 more)

### Community 3 - "theme.js"
Cohesion: 0.42
Nodes (7): DISPLAY_MODE, STORAGE_KEY, THEME, initTheme(), isDark(), setDisplayMode(), updateThemeIcon()

### Community 4 - "contactEmail.ts"
Cohesion: 0.33
Nodes (8): buildMessageText(), ContactPayload, FIELD_LIMITS, readOptionalEnv(), readRequiredEnv(), sendContactEmail(), validateContactPayload(), ValidationErrors

### Community 5 - "contact.ts"
Cohesion: 0.43
Nodes (7): errorResponse(), successResponse(), GET(), isJsonContentType(), POST(), prerender, readRequestPayload()

### Community 9 - "contact.js"
Cohesion: 0.52
Nodes (6): buildContactPayload(), getContactFields(), initContact(), setSubmitState(), validateContactFields(), showToast()

### Community 10 - "apiResponse.ts"
Cohesion: 0.50
Nodes (3): ApiFailure, ApiSuccess, JSON_HEADERS

## Knowledge Gaps
- **18 isolated node(s):** `name`, `version`, `private`, `type`, `dev` (+13 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `select()` connect `select` to `contact.js`, `theme.js`?**
  _High betweenness centrality (0.042) - this node is a cross-community bridge._
- **Why does `initContact()` connect `contact.js` to `select`?**
  _High betweenness centrality (0.012) - this node is a cross-community bridge._
- **What connects `name`, `version`, `private` to the rest of the system?**
  _18 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._
- **Should `index.astro` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._