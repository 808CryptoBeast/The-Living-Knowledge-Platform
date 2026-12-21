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

  // ---- the family tree (LKP_MK_TREE) ----
  var STATUS = {
    s: ['stated', 'The chant says it'],
    f: ['form', 'Named together as husband and wife'],
    q: ['sequence', 'Follows in the list; descent not spelled out'],
    i: ['reading', 'A reading of the lines'],
    t: ['tradition', 'Tradition, not yet sourced']
  };

  function person(spec, extraClass) {
    var p = String(spec || '').split('|');
    var id = p[0], name = p[1] || '', g = p[2] || '';
    var cls = 'mk-person' + (g ? ' mk-person--' + g : '') + (id ? '' : ' mk-person--unnamed') + (extraClass ? ' ' + extraClass : '');
    var label = g === 'a' ? 'akua' : g === 'f' ? 'wahine' : g === 'm' ? 'kāne' : '';
    if (!id) return '<span class="' + cls + '"><span class="mk-person__name">' + esc(name) + '</span></span>';
    return '<button type="button" class="' + cls + '" data-mk-person="' + esc(id) + '" aria-pressed="false">' +
      '<span class="mk-person__name" lang="haw">' + esc(name) + '</span>' +
      (label ? '<span class="mk-person__role">' + label + '</span>' : '') + '</button>';
  }

  function linesRef(wa, l) {
    if (!l) return '';
    var first = Number(String(l).split(/[–-]/)[0]);
    return '<button type="button" class="mk-gen__lines" data-mk-line="' + first + '" data-mk-wa="' + wa + '">Lines ' + esc(l) + '</button>';
  }

  function rowHTML(wa, r) {
    var st = STATUS[r.s] || null;
    var meta = '<div class="mk-gen__meta">' + linesRef(wa, r.l) +
      (st ? '<span class="mk-gen__status mk-gen__status--' + st[0] + '" title="' + esc(st[1]) + '">' + esc(st[1]) + '</span>' : '') + '</div>';
    var note = r.note ? '<p class="mk-gen__note">' + esc(r.note) + '</p>' : '';
    var inner;
    if (r.k === 'couple') {
      var partners = [r.b, r.c, r.d].filter(Boolean).map(function (x) { return person(x); });
      inner = '<div class="mk-couple">' + person(r.a) + '<span class="mk-couple__tie" aria-label="lived with"></span>' +
        (partners.length > 1 ? '<span class="mk-couple__many">' + partners.join('') + '</span>' : partners[0]) + '</div>';
    } else if (r.k === 'sibs' || r.k === 'kids') {
      inner = '<div class="mk-sibs' + (r.p.length > 1 ? ' mk-sibs--many' : '') + '">' + r.p.map(function (x) { return person(x); }).join('') + '</div>';
    } else if (r.k === 'list') {
      inner = '<button type="button" class="mk-list" data-mk-list="' + r.from + '-' + r.to + '" aria-expanded="false">' +
        '<span class="mk-list__count">' + r.n + ' couples, one after another</span>' +
        '<span class="mk-list__ends">' + esc(r.first) + ' <span aria-hidden="true">…</span> ' + esc(r.last) + '</span>' +
        '<span class="mk-list__open">Show every name</span></button>' +
        '<div class="mk-list__names" hidden></div>';
      r = { s: r.s, l: r.from + '–' + r.to, note: r.note, k: 'list' };
      meta = '<div class="mk-gen__meta">' + linesRef(wa, r.l) + '<span class="mk-gen__status mk-gen__status--sequence">' + esc(STATUS.q[1]) + '</span></div>';
    } else {
      return '<div class="mk-gen mk-gen--note"><p class="mk-gen__story">' + esc(r.text) + '</p><div class="mk-gen__meta">' + linesRef(wa, r.l) + '</div></div>';
    }
    return '<div class="mk-gen mk-gen--' + r.k + (st ? ' mk-gen--' + st[0] : '') + '">' + inner + note + meta + '</div>';
  }

  function treeHTML(opts) {
    var T = window.LKP_MK_TREE || [];
    var legend = '<ul class="mk-tree__legend" aria-label="How each link is given">' +
      ['s', 'i', 'q', 't'].map(function (k) {
        return '<li class="mk-key mk-key--' + STATUS[k][0] + '"><span class="mk-key__line" aria-hidden="true"></span>' + esc(STATUS[k][1]) + '</li>';
      }).join('') + '</ul>';
    var branches = T.map(function (b, i) {
      var id = idFor(b.wa), lesson = opts.lesson(id);
      if (!lesson) return '';
      var t = splitTitle(lesson.title), w = mapEntry(b.wa), open = i === 0;
      var done = opts.isCompleted && opts.isCompleted(id);
      return '<li class="mk-branch' + (open ? ' is-open' : '') + (done ? ' is-read' : '') + '" data-mk-branch="' + b.wa + '">' +
        '<div class="mk-branch__head">' +
          '<button type="button" class="mk-branch__toggle" data-mk-toggle aria-expanded="' + open + '" aria-controls="mk-branch-' + b.wa + '">' +
            '<span class="mk-branch__num">Wā ' + b.wa + '</span>' +
            '<span class="mk-branch__name" lang="haw">' + esc(t[0]) + '</span>' +
            (t[1] ? '<span class="mk-branch__en">' + esc(t[1]) + '</span>' : '') +
            '<span class="mk-branch__gist">' + esc(subtitleOf(lesson) || w.gist) + '</span>' +
            '<span class="mk-branch__meta">Lines ' + esc(w.lines) + (done ? ' · read' : '') + '</span>' +
          '</button>' +
          '<button type="button" class="mk-branch__read" data-mk-open="' + b.wa + '" aria-haspopup="dialog">Read Wā ' + b.wa + '</button>' +
        '</div>' +
        '<div class="mk-branch__body" id="mk-branch-' + b.wa + '"' + (open ? '' : ' hidden') + '>' +
          b.rows.map(function (r) { return rowHTML(b.wa, r); }).join('') +
        '</div>' +
      '</li>';
    }).join('');
    return '<div class="mk-tree">' + legend +
      '<div class="mk-tree__controls"><button type="button" data-mk-all="open">Open every branch</button>' +
      '<button type="button" data-mk-all="close">Fold them back</button></div>' +
      '<p class="mk-tree__found" data-mk-found aria-live="polite"></p>' +
      '<ol class="mk-trunk">' + branches + '</ol></div>';
  }

  function setBranch(li, open) {
    li.classList.toggle('is-open', open);
    li.querySelector('[data-mk-toggle]').setAttribute('aria-expanded', String(open));
    li.querySelector('.mk-branch__body').hidden = !open;
  }

  // The full genealogy data is large; load it only when a list is opened.
  var dataWait = null;
  function withData(cb) {
    if (window.LKP_MOOKUAUHAU) return cb(window.LKP_MOOKUAUHAU);
    if (!dataWait) {
      dataWait = [];
      var me = document.querySelector('script[src*="lkp-mookuauhau-page.js"]');
      var s = document.createElement('script');
      s.src = (me ? me.src.replace(/lkp-mookuauhau-page\.js.*$/, '') : 'js/knowledge/') + 'lkp-mookuauhau-data.js?v=mk-data-1';
      s.onload = function () { var w = dataWait; dataWait = null; w.forEach(function (f) { f(window.LKP_MOOKUAUHAU); }); };
      s.onerror = function () { var w = dataWait; dataWait = null; w.forEach(function (f) { f(null); }); };
      document.head.appendChild(s);
    }
    dataWait.push(cb);
  }

  function fillList(btn) {
    var box = btn.nextElementSibling;
    var open = btn.getAttribute('aria-expanded') !== 'true';
    btn.setAttribute('aria-expanded', String(open));
    btn.querySelector('.mk-list__open').textContent = open ? 'Hide the names' : 'Show every name';
    box.hidden = !open;
    if (!open || box.dataset.filled) return;
    box.innerHTML = '<p class="mk-list__wait">Gathering the names…</p>';
    var range = btn.dataset.mkList.split('-').map(Number);
    withData(function (D) {
      if (!D) { box.innerHTML = '<p class="mk-list__wait">The names could not be loaded.</p>'; return; }
      var rows = D.relations.filter(function (r) {
        return r.type === 'partner' && r.status === 'form' && r.lines[0] >= range[0] && r.lines[0] <= range[1];
      }).sort(function (a, b) { return a.lines[0] - b.lines[0]; });
      box.innerHTML = '<ol class="mk-list__ol">' + rows.map(function (r) {
        return '<li><span class="mk-list__ln">' + r.lines[0] + '</span>' + esc(D.people[r.from].name) +
          ' <span class="mk-list__dash" aria-hidden="true">—</span> ' + esc(D.people[r.to].name) + '</li>';
      }).join('') + '</ol>';
      box.dataset.filled = '1';
    });
  }

  function markKin(body, id, btn) {
    var on = btn.getAttribute('aria-pressed') !== 'true';
    body.querySelectorAll('.mk-person.is-kin').forEach(function (el) { el.classList.remove('is-kin'); el.setAttribute('aria-pressed', 'false'); });
    var found = body.querySelector('[data-mk-found]');
    if (!on) { if (found) found.textContent = ''; return; }
    var all = body.querySelectorAll('[data-mk-person="' + id + '"]');
    var was = [];
    all.forEach(function (el) {
      el.classList.add('is-kin'); el.setAttribute('aria-pressed', 'true');
      var li = el.closest('[data-mk-branch]');
      if (li) { if (was.indexOf(li.dataset.mkBranch) < 0) was.push(li.dataset.mkBranch); setBranch(li, true); }
    });
    if (found) {
      var name = btn.querySelector('.mk-person__name').textContent;
      found.textContent = name + (was.length > 1 ? ' appears in Wā ' + was.join(', ') + '. Each place is lit up in the tree.' : ' appears in Wā ' + was[0] + '.');
    }
  }

  function dialogShell() {
    // A plain fixed overlay, not <dialog>: the browser's top layer would sit
    // above the site's own cursor and hide it.
    var d = document.createElement('div');
    d.className = 'mk-dialog';
    d.hidden = true;
    d.setAttribute('role', 'dialog');
    d.setAttribute('aria-modal', 'true');
    d.setAttribute('aria-labelledby', 'mkDialogTitle');
    d.innerHTML =
      '<div class="mk-dialog__backdrop" data-mk-close></div>' +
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

  function open(n, line) {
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
    if (d.hidden) {
      c.returnFocus = document.activeElement;
      d.hidden = false;
      document.documentElement.classList.add('mk-dialog-open');
      var closeBtn = d.querySelector('.mk-dialog__close');
      if (closeBtn) closeBtn.focus({ preventScroll: true });
    }
    if (line) { // arrive at the exact line in the chant
      var tab = content.querySelector('[data-kumu-view="chant"]');
      if (tab) tab.click();
      var ln = content.querySelector('#kumu-line-' + Number(line));
      if (ln) { ln.scrollIntoView({ block: 'center' }); ln.classList.add('is-target'); setTimeout(function () { ln.classList.remove('is-target'); }, 2400); }
    }
    setHash(id);
    var card = c.body.querySelector('[data-mk-open="' + n + '"]');
    c.lastCard = card || c.lastCard;
    return true;
  }

  function close() {
    if (!current) return;
    var d = current.dialog;
    if (!d.hidden) { d.hidden = true; onClosed(); }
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
    if (nav) nav.innerHTML = treeHTML(opts);

    if (current && current.dialog) {
      if (!current.dialog.hidden) close();
      current.dialog.remove();
    }
    var d = dialogShell();
    document.body.appendChild(d);
    current = { body: body, dialog: d, opts: opts, wa: null };

    // #lessonBody outlives each render, so listen on it only once; the
    // handler always works on the current page and window.
    if (!body._mkBound) {
    body._mkBound = true;
    body.addEventListener('click', function (e) {
      if (!current || current.body !== body) return;
      var card = e.target.closest('[data-mk-open]');
      if (card) { open(Number(card.dataset.mkOpen)); return; }
      var ln = e.target.closest('[data-mk-line]');
      if (ln) { open(Number(ln.dataset.mkWa), Number(ln.dataset.mkLine)); return; }
      var tog = e.target.closest('[data-mk-toggle]');
      if (tog) { var li = tog.closest('[data-mk-branch]'); setBranch(li, !li.classList.contains('is-open')); return; }
      var all = e.target.closest('[data-mk-all]');
      if (all) { body.querySelectorAll('[data-mk-branch]').forEach(function (li) { setBranch(li, all.dataset.mkAll === 'open'); }); return; }
      var per = e.target.closest('[data-mk-person]');
      if (per) { markKin(body, per.dataset.mkPerson, per); return; }
      var list = e.target.closest('[data-mk-list]');
      if (list) { fillList(list); return; }
    });
    }

    d.addEventListener('click', function (e) {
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
    d.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { e.preventDefault(); close(); return; }
      if (e.key === 'Tab') { // keep focus inside the window
        var f = Array.prototype.filter.call(d.querySelectorAll('button, a[href], input, select, textarea, [tabindex]:not([tabindex="-1"])'),
          function (el) { return !el.disabled && el.offsetParent !== null; });
        if (!f.length) return;
        if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
      }
    });

    if (opts.openWa) open(opts.openWa);
  }

  window.LKPMookuauhau = {
    PAGE_ID: PAGE_ID,
    waOf: waOf,
    bind: bind,
    open: open,
    close: close,
    currentWa: function () { return current && current.dialog && !current.dialog.hidden ? current.wa : null; },
    isActive: function () { return Boolean(current && current.body && current.body.isConnected); }
  };
})();
