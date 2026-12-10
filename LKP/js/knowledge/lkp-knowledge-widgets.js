/* ═══════════════════════════════════════════════════════════════════════════
   LKP KNOWLEDGE WIDGETS — Evidence Explorer, timeline, genealogy, map
   File: LKP/js/knowledge/lkp-knowledge-widgets.js

   Lesson content places placeholders such as
     <div data-lkp-widget="evidence" data-claim="paao-homeland"></div>
     <div data-lkp-widget="genealogy" data-focus="th-paao" data-layers="henry-1928,mitchell-1988"></div>
     <div data-lkp-widget="timeline"></div>
     <div data-lkp-widget="map" data-focus="taputapuatea"></div>
   They are hydrated after each 'lkp:lesson-changed' event, or by calling
   LKPKnowledge.hydrate(rootElement) on any page.
   All widgets are plain DOM/SVG: keyboard reachable, no WebGL cost in lessons.
═══════════════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  function esc(v) {
    return String(v == null ? '' : v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function sources() { return window.LKP_SOURCES || {}; }
  function claims() { return window.LKP_EVIDENCE_CLAIMS || []; }
  function claimById(id) { return claims().find(function (c) { return c.id === id; }) || null; }

  var STANCE = { supports: 'Supports', conflicts: 'Conflicts', alternative: 'Alternative account', context: 'Context' };
  var STATUS = {
    'unresolved': 'Unresolved: sources disagree',
    'proposed-identification': 'Proposed identification: not independently corroborated',
    'contested': 'Contested',
    'single-source': 'Single source only'
  };

  function sourceLine(key) {
    var s = sources()[key];
    if (!s) return '<span class="lkp-ev__src">' + esc(key) + '</span>';
    var review = (window.LKP_REVIEW_STATUS || {})[s.review] || { label: s.review };
    var link = s.urls && s.urls[0] ? ' <a href="' + esc(s.urls[0].href) + '" target="_blank" rel="noopener">' + esc(s.urls[0].label) + ' ↗</a>' : '';
    return '<span class="lkp-ev__src"><strong>' + esc(s.author) + '</strong>, <em>' + esc(s.title) + '</em> (' + esc(s.date) + ')' + link +
      ' <span class="lkp-ev__review lkp-ev__review--' + esc(s.review) + '" title="' + esc(review.desc || '') + '">' + esc(review.label) + '</span></span>';
  }

  /* ── Evidence Explorer card ──────────────────────────────────────────── */
  function renderEvidence(el) {
    var c = claimById(el.dataset.claim);
    if (!c) { el.innerHTML = '<p class="lkp-ev__missing">Evidence record “' + esc(el.dataset.claim) + '” not found.</p>'; return; }
    var types = window.LKP_EVIDENCE_TYPES || {};
    var groups = { author: [], editor: [] };
    c.evidence.forEach(function (e) { (groups[e.layer] || groups.editor).push(e); });

    function item(e) {
      var t = types[e.type] || { label: e.type };
      return '<li class="lkp-ev__item lkp-ev__item--' + esc(e.stance) + '">' +
        '<div class="lkp-ev__tags"><span class="lkp-ev__stance">' + esc(STANCE[e.stance] || e.stance) + '</span>' +
        '<span class="lkp-ev__type" title="' + esc(t.desc || '') + '">' + esc(t.label) + '</span>' +
        '<span class="lkp-ev__loc">' + esc(e.locator) + '</span></div>' +
        '<p class="lkp-ev__says">' + esc(e.says) + '</p>' + sourceLine(e.source) + '</li>';
    }

    el.innerHTML =
      '<details class="lkp-ev" open><summary class="lkp-ev__head">' +
        '<span class="lkp-ev__eyebrow">Historical Evidence Explorer</span>' +
        '<span class="lkp-ev__q">' + esc(c.question) + '</span>' +
        '<span class="lkp-ev__status lkp-ev__status--' + esc(c.status) + '">' + esc(STATUS[c.status] || c.status) + '</span>' +
      '</summary>' +
      '<p class="lkp-ev__summary">' + esc(c.summary) + '</p>' +
      '<div class="lkp-ev__cols">' +
        '<section><h5>Knowledge holders’ words</h5><ul>' + (groups.author.map(item).join('') || '<li class="lkp-ev__none">None recorded yet.</li>') + '</ul></section>' +
        '<section><h5>Translators, annotators &amp; researchers</h5><ul>' + (groups.editor.map(item).join('') || '<li class="lkp-ev__none">None recorded yet.</li>') + '</ul></section>' +
      '</div>' +
      '<p class="lkp-ev__foot">' + esc(c.review) + ' · Last revised ' + esc((c.revisions && c.revisions[c.revisions.length - 1] || {}).date || '') + '</p>' +
      '</details>';
  }

  /* ── Timeline with alternative chronologies ──────────────────────────── */
  function renderTimeline(el) {
    var atlas = window.LKP_POLYNESIA_ATLAS; if (!atlas) return;
    var rows = atlas.timeline.map(function (t) {
      var readings = t.readings.map(function (r) {
        var when = r.range ? (r.range[0] === r.range[1] ? 'c. ' + r.range[0] : r.range[0] + '–' + r.range[1]) : 'undated';
        var s = sources()[r.src];
        return '<li><span class="lkp-tl__when">' + esc(when) + '</span> <span class="lkp-tl__basis">' + esc(r.basis) + '</span>' +
          (s ? ' <span class="lkp-tl__src">— ' + esc(s.author.split(/[;,(]/)[0]) + ' ' + esc(s.date.split(/[ ;(]/)[0]) + '</span>' : '') + '</li>';
      }).join('');
      var multi = t.readings.filter(function (r) { return r.range; }).length > 1;
      return '<li class="lkp-tl__row' + (multi ? ' lkp-tl__row--alt' : '') + '"><div class="lkp-tl__label">' + esc(t.label) +
        (multi ? ' <span class="lkp-tl__flag">alternative dates</span>' : '') +
        (t.claim ? ' <button type="button" class="lkp-tl__ev" data-open-claim="' + esc(t.claim) + '">evidence</button>' : '') +
        '</div><ul class="lkp-tl__readings">' + readings + '</ul><div class="lkp-tl__claim"></div></li>';
    }).join('');
    el.innerHTML = '<div class="lkp-tl"><div class="lkp-ev__eyebrow">Historical timeline: dates shown as each source gives them</div><ol>' + rows + '</ol></div>';
    el.querySelectorAll('[data-open-claim]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var slot = btn.closest('.lkp-tl__row').querySelector('.lkp-tl__claim');
        if (slot.firstChild) { slot.innerHTML = ''; return; }
        var d = document.createElement('div'); d.dataset.claim = btn.dataset.openClaim; slot.appendChild(d); renderEvidence(d);
      });
    });
  }

  window.LKPKnowledge = window.LKPKnowledge || {};
  window.LKPKnowledge._renderers = { evidence: renderEvidence, timeline: renderTimeline };
  window.LKPKnowledge._util = { esc: esc, sources: sources, claimById: claimById, renderEvidence: renderEvidence };

  window.LKPKnowledge.hydrate = function (root) {
    (root || document).querySelectorAll('[data-lkp-widget]').forEach(function (el) {
      if (el.dataset.lkpHydrated) return;
      var fn = window.LKPKnowledge._renderers[el.dataset.lkpWidget];
      if (!fn) return;
      el.dataset.lkpHydrated = '1';
      try { fn(el); } catch (err) { console.warn('[LKP Knowledge] widget failed:', el.dataset.lkpWidget, err); }
    });
  };

  window.addEventListener('lkp:lesson-changed', function () {
    window.LKPKnowledge.hydrate(document.getElementById('lessonBody') || document);
  });
  document.addEventListener('DOMContentLoaded', function () { window.LKPKnowledge.hydrate(document); });
})();
