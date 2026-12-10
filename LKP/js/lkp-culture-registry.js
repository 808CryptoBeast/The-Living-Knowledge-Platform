/* ═══════════════════════════════════════════════════════════════════════════
   LKP CULTURE REGISTRY — single source of truth for culture identity
   File: LKP/js/lkp-culture-registry.js

   Load this BEFORE any culture file. Every renderer (homepage galaxy,
   profile galaxy, mobile galaxy, lesson engine, rewards) reads culture
   order, palette, glyph and script paths from here instead of keeping its
   own hardcoded map.

   To add a culture:
     1. Create LKP/js/cultures/{id}/lkp-culture-{id}.js (pushes to window._LKP_CULTURES)
     2. Add one entry to CULTURES below
     3. Add the script tag to the static pages (lessons, profile, admin, journal);
        update the offline list in sw.js. index.html reads this registry.

   Shared (canonical) lessons:
     A lesson that belongs to several journeys is defined ONCE (see
     LKP/js/shared/) and appears in other journeys as a "portal" entry that
     carries the same id plus `sharedPortal: true`. Progress, Mana, badges
     and reflections are keyed by lesson id, so a portal can never earn
     twice. Use uniqueLessons() whenever counting lessons platform-wide.
═══════════════════════════════════════════════════════════════════════════ */

(function defineCultureRegistry() {
  'use strict';

  var VERSION = 'registry-1';

  /* Order = load order = galaxy order. Keep 'kanaka' first: its file defines
     Kumulipo helpers that later files may reference. */
  var CULTURES = [
    { id: 'kanaka',    name: 'Kānaka Maoli', emoji: '🌺', theme: 'emerald',
      palette: { main: '#2ecc87', dim: '#1a8554', border: '#5eeebb', secondary: '#54c6ee' },
      image: 'LKP/assets/images/kanaka.png',
      extraScripts: ['LKP/js/cultures/kanaka/lkp-kumulipo-full-verses.js'] },
    { id: 'kemet',     name: 'Kemet',        emoji: '☥',  theme: 'gold',
      palette: { main: '#e6b84a', dim: '#b8923a', border: '#ffd700', secondary: '#c17f24' },
      image: 'LKP/assets/images/kemet.png' },
    { id: 'bridge',    name: 'The Bridge',   emoji: '🌐', theme: 'bridge',
      palette: { main: '#a29bfe', dim: '#7b74d4', border: '#cc88ff', secondary: '#74b9ff' },
      image: 'LKP/assets/images/bridge-culture.png' },
    { id: 'dogon',     name: 'Dogon',        emoji: '🌟', theme: 'amber',
      palette: { main: '#d35400', dim: '#a03d00', border: '#ff6a1a', secondary: '#e6b84a' } },
    { id: 'vedic',     name: 'Vedic',        emoji: '🕉', theme: 'saffron',
      palette: { main: '#f39c12', dim: '#c47a0e', border: '#ffb347', secondary: '#e74c3c' } },
    { id: 'dreamtime', name: 'Dreamtime',    emoji: '🪃', theme: 'rust',
      palette: { main: '#c0392b', dim: '#8e2a1f', border: '#e74c3c', secondary: '#e67e22' } },
    { id: 'maori',     name: 'Māori',        emoji: '🌀', theme: 'emerald',
      palette: { main: '#1abc9c', dim: '#148f75', border: '#2eefca', secondary: '#2980b9' } },
    { id: 'yoruba',    name: 'Yoruba',       emoji: '🌺', theme: 'gold',
      palette: { main: '#9b59b6', dim: '#7d4497', border: '#c77dda', secondary: '#f1c40f' } },
    { id: 'chinese',   name: 'Chinese',      emoji: '☯',  theme: 'cyan',
      palette: { main: '#e74c3c', dim: '#b03a2e', border: '#ff8080', secondary: '#f1c40f' } },
    /* Tahiti & the Society Islands — lagoon blue + tiare/sunrise gold.
       Hue chosen to be distinct from every other nebula. */
    { id: 'tahiti',    name: 'Tahiti & the Society Islands', emoji: '🛶', theme: 'lagoon',
      palette: { main: '#3f8efc', dim: '#2a5fb0', border: '#9cc8ff', secondary: '#ffd9a8' },
      extraScripts: [
        'LKP/js/cultures/tahiti/lkp-tahiti-origins.js',
        'LKP/js/cultures/tahiti/lkp-tahiti-authority.js',
        'LKP/js/cultures/tahiti/lkp-tahiti-ocean.js',
        'LKP/js/cultures/tahiti/lkp-tahiti-hawaii.js'
      ] }
  ];

  /* Platform files that every data-bearing page needs after the culture files.
     Shared lessons register themselves to window._LKP_SHARED_LESSONS and are
     woven into cultures by lkp-data.js. */
  var SHARED_SCRIPTS = [
    'LKP/js/shared/lkp-lesson-paao-pili.js'
  ];

  var THEME_FALLBACK = {
    emerald: '#3cb371', gold: '#f0c96a', bridge: '#8fa0ff', rust: '#d98545',
    amber: '#e4ad48', saffron: '#ffb347', cyan: '#54c6ee', violet: '#8fa0ff',
    lagoon: '#3f8efc', default: '#54c6ee'
  };

  var byId = {};
  CULTURES.forEach(function (c, i) {
    c.order = i;
    c.script = 'LKP/js/cultures/' + c.id + '/lkp-culture-' + c.id + '.js';
    byId[c.id] = c;
  });

  function get(id) { return byId[id] || null; }

  /** Hex colour for a culture id, falling back to a theme name. */
  function hex(idOrTheme, theme) {
    var c = byId[idOrTheme];
    if (c) return c.palette.main;
    return THEME_FALLBACK[idOrTheme] || THEME_FALLBACK[theme] || THEME_FALLBACK.default;
  }

  function hexToInt(h) { return parseInt(String(h || '#54c6ee').replace('#', ''), 16); }

  /** Palette as integers, the shape Three.js renderers expect. */
  function paletteInt(id) {
    var c = byId[id];
    if (!c) return null;
    return {
      main: hexToInt(c.palette.main),
      dim: hexToInt(c.palette.dim),
      border: hexToInt(c.palette.border),
      secondary: hexToInt(c.palette.secondary)
    };
  }

  /** Script URLs for a page. prefix is '' at site root, '../' inside LKP/ when
      the page references LKP/... paths relative to itself. */
  function scripts(options) {
    var opts = options || {};
    var prefix = opts.prefix || '';
    var strip = opts.stripLKP === true; /* pages inside LKP/ use 'js/...' */
    var v = opts.version ? ('?v=' + opts.version) : '';
    function fix(p) { return prefix + (strip ? p.replace(/^LKP\//, '') : p) + v; }
    var list = CULTURES.map(function (c) { return fix(c.script); });
    CULTURES.forEach(function (c) {
      (c.extraScripts || []).forEach(function (p) { list.push(fix(p)); });
    });
    SHARED_SCRIPTS.forEach(function (p) { list.push(fix(p)); });
    return list;
  }

  function isPortal(lesson) { return Boolean(lesson && lesson.sharedPortal); }

  /** Flatten cultures → lessons with each lesson id counted once.
      Canonical (non-portal) records win over portal records. */
  function uniqueLessons(cultures) {
    var seen = new Map();
    (Array.isArray(cultures) ? cultures : []).forEach(function (culture) {
      (culture.modules || []).forEach(function (module) {
        (module.lessons || []).forEach(function (lesson) {
          if (!lesson || !lesson.id) return;
          var prev = seen.get(lesson.id);
          if (!prev || (isPortal(prev.lesson) && !isPortal(lesson))) {
            seen.set(lesson.id, { lesson: lesson, culture: culture, module: module });
          }
        });
      });
    });
    return Array.from(seen.values());
  }

  /** Order a cultures array by registry order; unknown cultures keep relative order at the end. */
  function sortCultures(cultures) {
    return (cultures || []).slice().sort(function (a, b) {
      var oa = byId[a.id] ? byId[a.id].order : 999;
      var ob = byId[b.id] ? byId[b.id].order : 999;
      return oa - ob;
    });
  }

  window.LKP_CULTURE_REGISTRY = {
    version: VERSION,
    cultures: CULTURES,
    sharedScripts: SHARED_SCRIPTS,
    get: get,
    ids: function () { return CULTURES.map(function (c) { return c.id; }); },
    hex: hex,
    hexToInt: hexToInt,
    paletteInt: paletteInt,
    scripts: scripts,
    isPortal: isPortal,
    uniqueLessons: uniqueLessons,
    sortCultures: sortCultures
  };
})();
