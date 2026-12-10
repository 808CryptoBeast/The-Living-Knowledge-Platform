/* ═══════════════════════════════════════════════════════════════════════════
   lkp-data.js  —  Data Assembler
   ────────────────────────────────────────────────────────────────
   Culture content lives in per-culture files loaded before this one:
     LKP/js/cultures/{id}/lkp-culture-{id}.js   → window._LKP_CULTURES
   Shared canonical lessons live in LKP/js/shared/ → window._LKP_SHARED_LESSONS

   This file:
     1. Orders cultures by LKP_CULTURE_REGISTRY (lkp-culture-registry.js)
     2. Weaves each shared lesson into its HOME culture/module as the
        canonical record, and into every PORTAL culture/module as a
        reference record (same id, sharedPortal: true). Because progress,
        Mana, badges and reflections are keyed by lesson id, a lesson that
        appears in three journeys can only ever be completed and rewarded once.
     3. Exposes CULTURALVERSE_DATA and fires lkp:data-ready.
═══════════════════════════════════════════════════════════════════════════ */

var CULTURALVERSE_DATA = (function assembleCulturalverseData() {
  var registry = window.LKP_CULTURE_REGISTRY;
  var raw = Array.isArray(window._LKP_CULTURES) ? window._LKP_CULTURES : [];

  /* De-duplicate cultures by id (a page could load a culture file twice). */
  var seen = {};
  var cultures = raw.filter(function (c) {
    if (!c || !c.id || seen[c.id]) return false;
    seen[c.id] = true;
    return true;
  });

  if (registry && typeof registry.sortCultures === 'function') {
    cultures = registry.sortCultures(cultures);
  }

  function findCulture(id) {
    for (var i = 0; i < cultures.length; i++) if (cultures[i].id === id) return cultures[i];
    return null;
  }

  function ensureModule(culture, spec) {
    culture.modules = Array.isArray(culture.modules) ? culture.modules : [];
    for (var i = 0; i < culture.modules.length; i++) {
      if (culture.modules[i].id === spec.moduleId) return culture.modules[i];
    }
    var mod = {
      id: spec.moduleId,
      title: spec.moduleTitle || 'Shared Lessons',
      emoji: spec.moduleEmoji || culture.emoji || '✦',
      desc: spec.moduleDesc || '',
      lessons: []
    };
    culture.modules.push(mod);
    return mod;
  }

  function insertLesson(mod, lesson, position) {
    mod.lessons = Array.isArray(mod.lessons) ? mod.lessons : [];
    for (var i = 0; i < mod.lessons.length; i++) {
      if (mod.lessons[i].id === lesson.id) return; /* already present */
    }
    if (typeof position === 'number' && position >= 0 && position < mod.lessons.length) {
      mod.lessons.splice(position, 0, lesson);
    } else {
      mod.lessons.push(lesson);
    }
  }

  var shared = Array.isArray(window._LKP_SHARED_LESSONS) ? window._LKP_SHARED_LESSONS : [];

  shared.forEach(function (entry) {
    if (!entry || !entry.lesson || !entry.lesson.id || !entry.home) return;

    var homeCulture = findCulture(entry.home.cultureId);
    if (!homeCulture) {
      console.warn('[LKP Data] Shared lesson home culture missing:', entry.home.cultureId, entry.lesson.id);
      return;
    }

    var canonical = entry.lesson;
    canonical.canonical = true;
    canonical.homeCultureId = homeCulture.id;
    canonical.sharedWith = (entry.portals || []).map(function (p) { return p.cultureId; });

    insertLesson(ensureModule(homeCulture, entry.home), canonical, entry.home.position);

    (entry.portals || []).forEach(function (portal) {
      var culture = findCulture(portal.cultureId);
      if (!culture) return;

      /* Portal = a shallow copy of the canonical record (arrays/objects are
         shared by reference). The lesson engine always resolves an id to the
         canonical record, so admin overrides applied to it are what renders. */
      var view = Object.assign({}, canonical);
      delete view.canonical;
      view.sharedPortal = true;
      view.canonicalCultureId = homeCulture.id;
      view.portalNote = portal.note || '';

      insertLesson(ensureModule(culture, portal), view, portal.position);
    });
  });

  return { cultures: cultures };
})();

/* ═══════════════════════════════════════════════════════════════════════════
   LKP DATA EXPORT BRIDGE
   Lets profile.js, lessons.js, mobile.js, and admin tools all read the same data.
═══════════════════════════════════════════════════════════════════════════ */

(function exposeLKPDataForAllPages() {
  try {
    if (CULTURALVERSE_DATA && Array.isArray(CULTURALVERSE_DATA.cultures)) {
      window.CULTURALVERSE_DATA = CULTURALVERSE_DATA;
      window.LKP_DATA = CULTURALVERSE_DATA;
      window.IKEVERSE_DATA = CULTURALVERSE_DATA;

      window.dispatchEvent(
        new CustomEvent('lkp:data-ready', {
          detail: {
            cultures: CULTURALVERSE_DATA.cultures.length,
            data: CULTURALVERSE_DATA
          }
        })
      );

      console.info('[LKP Data] CULTURALVERSE_DATA exposed globally:', CULTURALVERSE_DATA.cultures.length, 'cultures');
    } else {
      console.warn('[LKP Data] CULTURALVERSE_DATA exists but does not contain a cultures array.');
    }
  } catch (err) {
    console.warn('[LKP Data] Export bridge failed:', err);
  }
})();
