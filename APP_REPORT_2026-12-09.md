# Implementation Report — Tahiti Expansion, Evidence Explorer, Shared Lessons (2026-12-09)

## Summary
- Tahiti & the Society Islands added as the 10th journey (4 modules, 10 lessons, each with kidVersion, sources, connections).
- Shared canonical lesson **Pāʻao and Pilikaʻaiea** (`pol-paao-pili`, Parts I–VIII): one record, home in Kānaka Maoli, portals in Tahiti and The Bridge. Progress, Mana and badges count it once.
- Historical Evidence Explorer, source registry, genealogy graph, and voyaging map/timeline widgets.
- Central culture registry replaces hardcoded culture order, colors and script lists.

## Files created
- `LKP/js/lkp-culture-registry.js` — `LKP_CULTURE_REGISTRY` (order, palettes, scripts, `isPortal`, `uniqueLessons`, `sortCultures`).
- `LKP/js/cultures/tahiti/` — `lkp-culture-tahiti.js`, `lkp-tahiti-origins.js`, `lkp-tahiti-authority.js`, `lkp-tahiti-ocean.js`, `lkp-tahiti-hawaii.js`.
- `LKP/js/shared/lkp-lesson-paao-pili.js`.
- `LKP/js/knowledge/` — `lkp-sources.js`, `lkp-evidence-claims.js`, `lkp-evidence-claims-2.js`, `lkp-polynesia-graph.js`, `lkp-polynesia-atlas.js`, `lkp-knowledge-widgets.js`, `lkp-knowledge-graph-ui.js`.
- `LKP/css/lkp-knowledge.css`.

## Files modified
`index.html`, `LKP/lessons.html`, `LKP/journal.html`, `profile.html`, `admin.html`, `LKP/js/lkp-data.js`, `LKP/js/lkp-lessons.js`, `LKP/js/lkp-rewards.js`, `LKP/js/lkp-galaxy-builder.js`, `LKP/js/profile.js`, `LKP/js/lkp-mobile.js`, `sw.js` (cache `lkp-v9`), `README.md`, `WA_UI_PREVIEW.md`.

## Files removed
- `LKP/js/lkp-site.js` (empty).
- `LKP/js/lkp-kumulipo-full-verses.js`, `LKP/js/lkp-kumulipo-wa-ui.js` (byte-identical duplicates of the `cultures/kanaka/` copies).

## Architecture
- Culture files push to `window._LKP_CULTURES`; shared lessons push `{home, portals, lesson}` to `window._LKP_SHARED_LESSONS`.
- `lkp-data.js` de-duplicates and sorts cultures by registry, inserts the canonical lesson in its home module, and adds shallow portal copies (`sharedPortal: true`, `canonicalCultureId`).
- Rewards, lesson lists and galaxies skip portals. A module or culture counts as complete only if it owns at least one non-portal lesson.
- Widgets are `[data-lkp-widget]` placeholders hydrated on `lkp:lesson-changed`.
- Culture scripts load with `async=false` to keep execution order.

## Sources
**Consulted directly:** Mitchell 1988 (*Ka Wai Ola*, p. 14), Malo/Emerson 1903, Malo/Chun 2006, Fornander vol. II (1880), Henry 1928, Kawaharada 1999.
**Recorded only (not read in full):** Mitchell, *From God to God* (restricted, Charlot Papers), Wilmshurst 2011, Athens 2014, UNESCO Taputapuātea.
**Secondhand:** Kamakau via Kawaharada.
**Not yet consulted:** Malo/Langlas & Lyon 2020, Kamakau *Ruling Chiefs*, ʻĪʻī, Oliver 1974, Kameʻeleihiwa 1992, Kirch 2010, Valeri 1985, Ulukau, Papakilo.

Each source carries a review status in the UI (verified / record-only / secondary / not-consulted). No citations were invented. Locators point to pages or sections that were read.

## Tests run
- `node --check` on all new and modified JS: pass.
- Data assembly harness: 10 cultures, 109 entries / 107 unique; `pol-paao-pili` canonical in `kanaka-moolelo`, portals in `tahiti-hawaii` and `bridge-polynesia`: pass.
- Rewards with only `pol-paao-pili` complete: 1 lesson, 110 Mana, badges `first_star`, `module_keeper`, `kanaka_path`, `source_seeker`: pass (the double module bonus of 210 Mana was found and fixed).
- **Not yet tested in a browser:** galaxy rendering, widgets, service-worker update.

## Unresolved / needs review
- All evidence claims are an editorial draft awaiting review by Hawaiian and Tahitian knowledge holders.
- Not verified: Keōpūolani's role in the ʻai noa, the November 1819 date, the Hōkūleʻa 1976 source record.
- Heiau/marae 3D reconstructions deferred pending community consent.
- No Tahiti images yet.
- Assessment beyond reading progress (mastery checks) not implemented.
- Some per-culture maps remain hardcoded in `lkp-mobile.js`, `lkp-three.js` and `lkp-lessons.js`.
- XRPL metadata and Supabase sync for Tahiti lessons not tested.
- CDN dependency `supabase-js@2` is a floating major version.
