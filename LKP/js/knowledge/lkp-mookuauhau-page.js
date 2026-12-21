/*
 * Ao — Ka Moʻokūʻauhau: Wā 8–16 on one page.
 *
 * The writings km-wa-08 … km-wa-16 keep their own ids, content, progress and
 * bookmarks. This page gathers them: a navigator of the nine wā, and each wā
 * opening in a popup with its Writing, Chant and Connections views.
 * Old links (#km-wa-08 …) open this page with that wā's popup.
 *
 * lkp-lessons.js calls bind(body, opts) after rendering km-mookuauhau, with
 *   opts.render(id)      -> transformed HTML of a writing (same pipeline as the page)
 *   opts.lesson(id)      -> the lesson record
 *   opts.isCompleted(id) -> boolean
 *   opts.afterRender(el) -> glossary etc. on popup content
 *   opts.openWa          -> wā number to open straight away
 */
(function () {
  'use strict';

  var PAGE_ID = 'km-mookuauhau';
  var FIRST = 8, LAST = 16;
  var current = null; // { body, dialog, opts, wa }

  function esc(t) {
    return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function idFor(n) { return 'km-wa-' + String(n).padStart(2, '0'); }
  function waOf(id) {
    var m = /^km-wa-(\d+)$/.exec(id || '');
    var n = m ? Number(m[1]) : 0;
    return n >= FIRST && n <= LAST ? n : 0;
  }
  function mapEntry(n) {
    var R = window.LKPKumulipoReader;
    return (R && R.WA_MAP || []).filter(function (w) { return w.n === n; })[0] || { n: n, lines: '', gist: '' };
  }
  function splitTitle(title) {
    var i = String(title || '').indexOf(' — ');
    return i < 0 ? [title || '', ''] : [title.slice(0, i), title.slice(i + 3)];
  }
  function subtitleOf(lesson) {
    var m = /class="kumu-hero__subtitle">([^<]*)</.exec(lesson && lesson.content || '');
    return m ? m[1] : '';
  }
  function setHash(id) {
    var next = '#' + encodeURIComponent(id);
    if (window.location.hash !== next) history.replaceState(null, '', next);
  }

  function navHTML(opts) {
    var cards = [];
    for (var n = FIRST; n <= LAST; n++) {
      var id = idFor(n);
      var lesson = opts.lesson(id);
      if (!lesson) continue;
      var t = splitTitle(lesson.title);
      var w = mapEntry(n);
      var done = opts.isCompleted && opts.isCompleted(id);
      cards.push(
        '<li class="mk-nav__item">' +
          '<button type="button" class="mk-nav__card' + (done ? ' is-read' : '') + '" data-mk-open="' + n + '" aria-haspopup="dialog">' +
            '<span class="mk-nav__num">Wā ' + n + '</span>' +
            '<span class="mk-nav__name" lang="haw">' + esc(t[0]) + '</span>' +
            (t[1] ? '<span class="mk-nav__en">' + esc(t[1]) + '</span>' : '') +
            '<span class="mk-nav__gist">' + esc(subtitleOf(lesson) || w.gist) + '</span>' +
            '<span class="mk-nav__meta">Lines ' + esc(w.lines) + (lesson.readTime ? ' · ' + esc(lesson.readTime) : '') +
              (done ? ' · <span class="mk-nav__read">read</span>' : '') + '</span>' +
          '</button>' +
        '</li>');
    }
    return '<ol class="mk-nav__list">' + cards.join('') + '</ol>';
  }

  function dialogShell() {
    var d = document.createElement('dialog');
    d.className = 'mk-dialog';
    d.setAttribute('aria-labelledby', 'mkDialogTitle');
    d.innerHTML =
      '<div class="mk-dialog__frame">' +
        '<header class="mk-dialog__bar">' +
          '<button type="button" class="mk-dialog__step" data-mk-step="-1" aria-label="Previous wā"><i class="fas fa-chevron-left" aria-hidden="true"></i></button>' +
          '<div class="mk-dialog__heading">' +
            '<p class="mk-dialog__eyebrow" data-mk-eyebrow></p>' +
            '<h2 class="mk-dialog__title" id="mkDialogTitle" data-mk-title></h2>' +
          '</div>' +
          '<button type="button" class="mk-dialog__step" data-mk-step="1" aria-label="Next wā"><i class="fas fa-chevron-right" aria-hidden="true"></i></button>' +
          '<button type="button" class="mk-dialog__close" data-mk-close aria-label="Close and return to the moʻokūʻauhau"><i class="fas fa-xmark" aria-hidden="true"></i></button>' +
        '</header>' +
        '<div class="mk-dialog__scroll" data-kumu-scroller><div class="mk-dialog__content" data-mk-content></div></div>' +
      '</div>';
    return d;
  }

  function open(n) {
    if (!current || !waOf(idFor(n))) return false;
    var c = current, d = c.dialog, id = idFor(n);
    var lesson = c.opts.lesson(id);
    if (!lesson) return false;
    var t = splitTitle(lesson.title);
    c.wa = n;
    d.querySelector('[data-mk-eyebrow]').textContent = 'Wā ' + n + ' of 16 · Lines ' + mapEntry(n).lines;
    d.querySelector('[data-mk-title]').textContent = t[0] + (t[1] ? ' — ' + t[1] : '');
    d.querySelector('[data-mk-step="-1"]').disabled = n <= FIRST;
    d.querySelector('[data-mk-step="1"]').disabled = n >= LAST;
    var content = d.querySelector('[data-mk-content]');
    content.innerHTML = c.opts.render(id);
    content.dataset.mkLesson = id; // not data-lesson-id: the page treats that as a link
    var scroller = d.querySelector('[data-kumu-scroller]');
    scroller.scrollTop = 0;
    if (window.LKPKumulipoReader) window.LKPKumulipoReader.bind(content);
    if (c.opts.afterRender) c.opts.afterRender(content);
    if (!d.open) {
      if (typeof d.showModal === 'function') d.showModal(); else d.setAttribute('open', '');
      document.documentElement.classList.add('mk-dialog-open');
    }
    setHash(id);
    var card = c.body.querySelector('[data-mk-open="' + n + '"]');
    c.lastCard = card || c.lastCard;
    return true;
  }

  function close() {
    if (!current) return;
    var d = current.dialog;
    if (d.open) {
      if (typeof d.close === 'function') d.close(); // fires 'close' -> onClosed
      else { d.removeAttribute('open'); onClosed(); }
    }
  }

  function onClosed() {
    if (!current) return;
    document.documentElement.classList.remove('mk-dialog-open');
    var n = current.wa;
    current.wa = null;
    if (waOf(decodeURIComponent(window.location.hash.slice(1)))) setHash(PAGE_ID);
    var card = n && current.body.querySelector('[data-mk-open="' + n + '"]');
    if (card) card.focus({ preventScroll: false });
  }

  function bind(body, opts) {
    if (!body || !opts) return;
    var nav = body.querySelector('[data-mookuauhau-nav]');
    if (nav) nav.innerHTML = navHTML(opts);

    if (current && current.dialog && current.dialog.open) close();
    var d = dialogShell();
    body.appendChild(d);
    current = { body: body, dialog: d, opts: opts, wa: null };

    body.addEventListener('click', function (e) {
      var card = e.target.closest('[data-mk-open]');
      if (card && !d.contains(card)) { open(Number(card.dataset.mkOpen)); }
    });

    d.addEventListener('click', function (e) {
      if (e.target === d) { close(); return; } // backdrop
      if (e.target.closest('[data-mk-close]')) { close(); return; }
      var step = e.target.closest('[data-mk-step]');
      if (step && current.wa) { open(current.wa + Number(step.dataset.mkStep)); return; }
      var a = e.target.closest('a[href^="#"]');
      if (a) {
        var target = decodeURIComponent(a.getAttribute('href').slice(1));
        if (waOf(target)) { e.preventDefault(); open(waOf(target)); return; }
        if (target && target.indexOf('kumu-') !== 0) close(); // leaving for another writing
      }
    });
    d.addEventListener('close', onClosed);

    if (opts.openWa) open(opts.openWa);
  }

  window.LKPMookuauhau = {
    PAGE_ID: PAGE_ID,
    waOf: waOf,
    bind: bind,
    open: open,
    close: close,
    currentWa: function () { return current && current.dialog && current.dialog.open ? current.wa : null; },
    isActive: function () { return Boolean(current && current.body && current.body.isConnected); }
  };
})();
