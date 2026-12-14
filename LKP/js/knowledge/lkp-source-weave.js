/* ═══════════════════════════════════════════════════════════════════════════
   LKP SOURCE WEAVE: sources woven into the reading
   File: LKP/js/knowledge/lkp-source-weave.js

   Turns citations into doorways. A writing can mark a passage with
     <src ref="henry-1928" at="pp. 262–264">Henry, pp. 262–264</src>
   and the reader can open the source behind it in place, without leaving
   the paragraph. A writing can also mark whose voice a passage carries:
     <voice of="record">…</voice>    words from the original record
     <voice of="scholar" ref="…">…</voice>  a researcher's interpretation
     <voice of="mine">…</voice>      the author's own reading or observation

   Everything shown comes from LKP_SOURCES (lkp-sources.js). Nothing is
   inferred: an unknown ref shows its own text and no invented details.
═══════════════════════════════════════════════════════════════════════════ */

(function registerSourceWeave() {
  'use strict';

  var LAYERS = {
    record:  { label: 'Original records and testimony', note: 'Chant, genealogy, and the writing of knowledge holders and eyewitnesses.' },
    scholar: { label: 'Scholarly interpretation',       note: 'Arguments researchers have built from the records.' },
    science: { label: 'Archaeology and science',        note: 'Excavation, dating, measurement and experiment.' },
    archive: { label: 'Archives and collections',       note: 'Where the original documents are held.' },
    other:   { label: 'Further reading',                note: '' }
  };
  var LAYER_ORDER = ['record', 'scholar', 'science', 'archive', 'other'];

  var KIND_LAYER = {
    'oral-tradition': 'record',
    'recorded-genealogy': 'record',
    'historical-testimony': 'record',
    'scholarly-interpretation': 'scholar',
    'proposed-identification': 'scholar',
    'archaeological': 'science',
    'scientific': 'science',
    'repository': 'archive'
  };

  // Only explicit source types are mapped. Untyped sources stay "Further reading".
  var TYPE_LAYER = [
    [/oral|chant|genealog|primary|testimony|recorded tradition|manuscript|papyrus|inscription|scripture/, 'record'],
    [/archive|repository|collection/, 'archive'],
    [/archaeolog|radiocarbon|science/, 'science'],
    [/research|scholar|interpret|study|article/, 'scholar']
  ];

  var VOICES = {
    record:  'From the record',
    scholar: 'Interpretation',
    mine:    'My reading'
  };

  function esc(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function registry() { return window.LKP_SOURCES || {}; }

  function get(ref) {
    return ref ? registry()[ref] || null : null;
  }

  function shortName(ref) {
    var s = get(ref);
    if (!s) return ref || '';
    if (s.short) return s.short;
    var firstAuthors = String(s.author || '').split(';')[0];
    var several = firstAuthors.indexOf(',') !== -1;
    var lead = firstAuthors.split(/,| \(/)[0].trim();
    var surname = lead.split(/\s+/).pop() || lead;
    var year = (String(s.date || '').match(/\d{4}/) || [''])[0];
    return (surname + (several ? ' et al.' : '') + (year ? ' ' + year : '')).trim();
  }

  function layerOf(source) {
    if (!source) return 'other';
    var reg = get(source.ref);
    if (reg && KIND_LAYER[reg.kind]) return KIND_LAYER[reg.kind];
    if (source.layer && LAYERS[source.layer]) return source.layer;
    var type = String(source.sourceType || '').toLowerCase();
    for (var i = 0; i < TYPE_LAYER.length; i++) {
      if (TYPE_LAYER[i][0].test(type)) return TYPE_LAYER[i][1];
    }
    return 'other';
  }

  function reviewLabel(code) {
    var r = (window.LKP_REVIEW_STATUS || {})[code];
    return r ? r : null;
  }

  function kindLabel(code) {
    var k = (window.LKP_EVIDENCE_TYPES || {})[code];
    return k ? k.label : '';
  }

  function linksHTML(urls) {
    if (!Array.isArray(urls) || !urls.length) return '';
    return '<div class="lkp-src-panel__links">' + urls.map(function (u) {
      return '<a href="' + esc(u.href) + '" target="_blank" rel="noopener">' + esc(u.label || 'Open source') + ' ↗</a>';
    }).join('') + '</div>';
  }

  // The full card for one registry source, optionally at a locator.
  function panelHTML(ref, at) {
    var s = get(ref);
    if (!s) return '';
    var review = reviewLabel(s.review);
    var kind = kindLabel(s.kind);
    return '' +
      '<div class="lkp-src-panel" data-src-panel="' + esc(ref) + '">' +
        '<div class="lkp-src-panel__head">' +
          (kind ? '<span class="lkp-src-panel__kind">' + esc(kind) + '</span>' : '') +
          (review ? '<span class="lkp-src-panel__review lkp-src-panel__review--' + esc(s.review) + '" title="' + esc(review.desc) + '">' + esc(review.label) + '</span>' : '') +
        '</div>' +
        '<p class="lkp-src-panel__title"><strong>' + esc(s.title) + '</strong>' + (at ? ', <span class="lkp-src-panel__at">' + esc(at) + '</span>' : '') + '</p>' +
        '<p class="lkp-src-panel__meta">' + esc(s.author) + (s.date ? ' · ' + esc(s.date) : '') + '</p>' +
        (s.edition ? '<p class="lkp-src-panel__meta">' + esc(s.edition) + '</p>' : '') +
        (s.note ? '<p class="lkp-src-panel__note">' + esc(s.note) + '</p>' : '') +
        (s.access ? '<p class="lkp-src-panel__access">' + esc(s.access) + '</p>' : '') +
        linksHTML(s.urls) +
      '</div>';
  }

  // Inline doorway. Unknown refs render as plain text, never as a fake link.
  function inlineHTML(ref, at, text) {
    var label = String(text || '').trim() || (shortName(ref) + (at ? ', ' + at : ''));
    if (!get(ref)) return '<span class="lkp-src-ref lkp-src-ref--plain">' + label + '</span>';
    return '<button type="button" class="lkp-src-ref" data-src-ref="' + esc(ref) + '"' +
      (at ? ' data-src-at="' + esc(at) + '"' : '') +
      ' aria-expanded="false" title="Open the source: ' + esc(shortName(ref)) + '">' + label + '</button>';
  }

  function voiceHTML(of, ref, inner) {
    var key = VOICES[of] ? of : 'record';
    var label = VOICES[key] + (key === 'scholar' && get(ref) ? ' · ' + shortName(ref) : '');
    return '<div class="lkp-voice lkp-voice--' + key + '">' +
      '<span class="lkp-voice__label">' + esc(label) + '</span>' +
      '<div class="lkp-voice__body">' + inner + '</div></div>';
  }

  // Apply <src> and <voice> markup inside a writing's HTML.
  function transform(html) {
    var out = String(html || '');
    out = out.replace(/<voice\s+of="([a-z]+)"(?:\s+ref="([^"]*)")?\s*>([\s\S]*?)<\/voice>/gi, function (_m, of, ref, inner) {
      return voiceHTML(of.toLowerCase(), ref, inner.trim());
    });
    out = out.replace(/<src\s+ref="([^"]+)"(?:\s+at="([^"]*)")?\s*(?:\/>|>([\s\S]*?)<\/src>)/gi, function (_m, ref, at, text) {
      return inlineHTML(ref, at, text);
    });
    return out;
  }

  // Refs cited inline in a body of HTML, in first-appearance order.
  function refsIn(html) {
    var seen = [];
    String(html || '').replace(/<src\s+ref="([^"]+)"/gi, function (_m, ref) {
      if (seen.indexOf(ref) === -1) seen.push(ref);
      return _m;
    });
    return seen;
  }

  // Toggle a panel under the paragraph that holds the doorway.
  function onClick(event) {
    var btn = event.target.closest && event.target.closest('button.lkp-src-ref[data-src-ref]');
    if (!btn) return;
    event.preventDefault();
    var block = btn.closest('p, li, blockquote, td, .lkp-voice__body, .cv-callout') || btn.parentElement;
    var key = btn.getAttribute('data-src-ref') + '|' + (btn.getAttribute('data-src-at') || '');
    var next = block.nextElementSibling;
    var open = next && next.classList.contains('lkp-src-inline') && next.getAttribute('data-src-key') === key;

    var root = block.parentElement || document;
    Array.prototype.forEach.call(root.querySelectorAll(':scope > .lkp-src-inline'), function (el) { el.remove(); });
    Array.prototype.forEach.call(document.querySelectorAll('button.lkp-src-ref[aria-expanded="true"]'), function (b) {
      b.setAttribute('aria-expanded', 'false');
    });
    if (open) return;

    var wrap = document.createElement('aside');
    wrap.className = 'lkp-src-inline';
    wrap.setAttribute('data-src-key', key);
    wrap.setAttribute('aria-label', 'Source');
    wrap.innerHTML = panelHTML(btn.getAttribute('data-src-ref'), btn.getAttribute('data-src-at')) +
      '<button type="button" class="lkp-src-inline__close" aria-label="Close source">×</button>';
    block.insertAdjacentElement('afterend', wrap);
    btn.setAttribute('aria-expanded', 'true');
    wrap.querySelector('.lkp-src-inline__close').addEventListener('click', function () {
      wrap.remove();
      btn.setAttribute('aria-expanded', 'false');
      btn.focus();
    });
  }

  if (typeof document !== 'undefined') {
    document.addEventListener('click', onClick);
  }

  window.LKPSourceWeave = {
    LAYERS: LAYERS,
    LAYER_ORDER: LAYER_ORDER,
    get: get,
    shortName: shortName,
    layerOf: layerOf,
    panelHTML: panelHTML,
    inlineHTML: inlineHTML,
    transform: transform,
    refsIn: refsIn
  };
})();
