# Graph Report - portofolio  (2026-12-22)

## Corpus Check
- 34 files · ~12,937 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 113 nodes · 208 edges · 10 communities (8 shown, 2 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6b292c1c`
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

## God Nodes (most connected - your core abstractions)
1. `select()` - 18 edges
2. `selectAll()` - 12 edges
3. `POST()` - 9 edges
4. `initContact()` - 8 edges
5. `errorResponse()` - 7 edges
6. `sendContactEmail()` - 7 edges
7. `initTheme()` - 6 edges
8. `successResponse()` - 5 edges
9. `initEffects()` - 5 edges
10. `initProjects()` - 5 edges

## Surprising Connections (you probably didn't know these)
- `GET()` --calls--> `errorResponse()`  [EXTRACTED]
  src/pages/api/contact.ts → src/lib/apiResponse.ts
- `POST()` --calls--> `errorResponse()`  [EXTRACTED]
  src/pages/api/contact/status.ts → src/lib/apiResponse.ts
- `POST()` --calls--> `parseContactPayload()`  [EXTRACTED]
  src/pages/api/contact.ts → src/lib/contactEmail.ts
- `POST()` --calls--> `sendContactEmail()`  [EXTRACTED]
  src/pages/api/contact.ts → src/lib/contactEmail.ts
- `getContactFields()` --calls--> `select()`  [EXTRACTED]
  src/scripts/contact.js → src/scripts/dom.js

## Import Cycles
- None detected.

## Communities (10 total, 2 thin omitted)

### Community 0 - "select"
Cohesion: 0.30
Nodes (12): CLICK_EFFECT_WORDS, select(), selectAll(), initClickEffect(), initCounterEffect(), initEffects(), initRevealEffect(), initConfiguredLinks() (+4 more)

### Community 1 - "package.json"
Cohesion: 0.14
Nodes (13): astro, @astrojs/vercel, dependencies, astro, @astrojs/vercel, name, private, scripts (+5 more)

### Community 3 - "theme.js"
Cohesion: 0.42
Nodes (7): DISPLAY_MODE, STORAGE_KEY, THEME, initTheme(), isDark(), setDisplayMode(), updateThemeIcon()

### Community 4 - "contactEmail.ts"
Cohesion: 0.17
Nodes (13): buildMessageText(), ContactPayload, ContactValidationError, EmailDeliveryError, EmailDeliveryErrorStage, FIELD_LIMITS, normalizeText(), parseContactPayload() (+5 more)

### Community 5 - "contact.ts"
Cohesion: 0.14
Nodes (22): ApiFailure, ApiSuccess, errorResponse(), JSON_HEADERS, successResponse(), attempts, ContactAttempt, ContactAttemptStage (+14 more)

### Community 9 - "contact.js"
Cohesion: 0.39
Nodes (7): SITE_CONFIG, buildContactPayload(), getContactFields(), initContact(), setSubmitState(), validateContactFields(), showToast()

## Knowledge Gaps
- **24 isolated node(s):** `name`, `version`, `private`, `type`, `dev` (+19 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `select()` connect `select` to `contact.js`, `theme.js`?**
  _High betweenness centrality (0.032) - this node is a cross-community bridge._
- **Why does `sendContactEmail()` connect `contactEmail.ts` to `contact.ts`?**
  _High betweenness centrality (0.010) - this node is a cross-community bridge._
- **What connects `name`, `version`, `private` to the rest of the system?**
  _24 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._
- **Should `index.astro` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._
- **Should `contact.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.14153846153846153 - nodes in this community are weakly interconnected._