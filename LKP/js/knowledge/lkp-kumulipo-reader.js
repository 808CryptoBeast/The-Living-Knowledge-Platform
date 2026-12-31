/*
 * lkp-kumulipo-reader.js
 * The reading environment for the Kumulipo writings.
 *
 * The full chant lives in one place, window.KUMULIPO_FULL_VERSE_PAIRS
 * (lkp-kumulipo-full-verses.js). Writings never copy it. They reference it:
 *
 *   <kumu-passage wa="1" lines="1-12" title="The conditions of existence"></kumu-passage>
 *       renders those lines, Hawaiian with Beckwith's English, with attribution
 *       and a doorway into the full chant at that line.
 *
 *   <kumu-connections>{ "concepts": [ ... ] }</kumu-connections>
 *       optional JSON describing what the writing connects to; shown in the
 *       Connections view, never in the writing itself.
 *
 * Each Wā writing is shown in three views that keep the reader's place:
 *   The Writing      thought and interpretation
 *   The Chant        the whole Wā, uninterrupted, with line search and jump
 *   Connections      passages, ideas, sources and related writings
 */
(function () {
  'use strict';

  var EDITION = {
    label: 'Beckwith 1951, through Stampe’s interlinear',
    note: 'Hawaiian text and English translation from Martha Warren Beckwith, The Kumulipo: A Hawaiian Creation Chant (University of Chicago Press, 1951), read through David Stampe’s line-by-line interlinear (University of Hawaiʻi Linguistics). Spelling follows Beckwith, with the ʻokina printed in modern form. The English is Beckwith’s. Where she gives no English, as in most of the later name lists, none is shown.'
  };

  // Lines whose text is not in the source and has been supplied. Never silent.
  var SUPPLIED = {
    '0081': 'This line is blank in Stampe’s interlinear. The refrain line shown here is supplied from the pattern of the surrounding lines and has not been confirmed in Beckwith’s printed edition.'
  };

  var KIND_LABEL = {
    hawaiian: 'Hawaiian knowledge',
    maori: 'Māori knowledge',
    tahitian: 'Tahitian knowledge',
    vedic: 'Vedic knowledge',
    yoruba: 'Yoruba knowledge',
    chinese: 'Chinese knowledge',
    cosmology: 'Cosmology',
    physics: 'Physics',
    biology: 'Biology',
    ecology: 'Ecology',
    philosophy: 'Philosophy',
    tradition: 'Other traditions',
    history: 'History'
  };


  // From Pō to Ao: the sixteen wā, drawn from the chant itself. Each closing
  // is the wā's own last words (Beckwith/Stampe); no stage is a modern label.
  var WA_MAP = [
    { n: 1,  lines: '1–122',     close: 'Po—no',   en: 'Still it is night', gist: 'Pō gives birth; the coral polyp; sea and land as guardians' },
    { n: 2,  lines: '123–272',   close: 'Po—no',   en: 'Still it is night', gist: 'Two nights become the parents of the fish' },
    { n: 3,  lines: '273–377',   close: 'Po—no',   en: 'Still it is night', gist: 'Crawling parents, flying children; the birds; dawn begins' },
    { n: 4,  lines: '378–480',   close: 'Po—no',   en: 'Still it is night', gist: 'The sea creeps onto the land; turtles, geckos, crawlers' },
    { n: 5,  lines: '481–538',   close: 'Po—no',   en: 'Still it is night', gist: 'The Night-digger; the pig; the many kinds' },
    { n: 6,  lines: '539–565',   close: 'Po—no',   en: 'Still it is night', gist: 'The rats; the night falling away' },
    { n: 7,  lines: '566–594',   close: 'Po—no',   en: 'Still it is night', gist: 'Fear on the mountain top; the dog; the last night' },
    { n: 8,  lines: '595–643',   close: 'Ua a—o—', en: 'It is day',         gist: 'People are born: Laʻilaʻi, Kiʻi, Kāne, Kanaloa' },
    { n: 9,  lines: '644–672',   close: 'Ua—ao—',  en: 'It is day',         gist: 'Laʻilaʻi between earth and heaven' },
    { n: 10, lines: '673–707',   close: 'Puka—',   en: 'Came forth',        gist: 'The first descendants of Laʻilaʻi’s line' },
    { n: 11, lines: '708–1545',  close: 'Nalo i ka po liolio', en: 'Lost in the passing night', gist: 'The longest wā: hundreds of names in descent' },
    { n: 12, lines: '1546–1734', close: 'O Haloa—no', en: '', gist: 'Paired names, to Wākea and the birth of Hāloa' },
    { n: 13, lines: '1735–1813', close: 'Pu—ka—',  en: 'Came forth',        gist: 'Paired names, to Hāloa’s offspring born into the day' },
    { n: 14, lines: '1814–1929', close: 'I ka Nuʻu no', en: 'Even to the sacred places', gist: 'Paired names, and the swinging stars' },
    { n: 15, lines: '1930–2048', close: 'He moku—no', en: 'A chief indeed', gist: 'Haumea of Nuʻumea; the time of Māui' },
    { n: 16, lines: '2049–2102', close: 'Ia Lono-i-ka-makahiki hoʻi', en: 'To Lono-i-ka-makahiki', gist: 'From Māui and Hina to the chiefs of Hawaiʻi Island' }
  ];

  function arcHTML(current, full) {
    var items = WA_MAP.map(function (w) {
      var id = 'km-wa-' + String(w.n).padStart(2, '0');
      var phase = w.n <= 7 ? 'po' : 'ao';
      var here = w.n === current;
      return '<li class="kumu-arc__wa kumu-arc__wa--' + phase + (here ? ' is-current' : '') + '">' +
        '<a href="#' + id + '"' + (here ? ' aria-current="page"' : '') + ' title="Wā ' + w.n + ' · lines ' + w.lines + ' · ' + esc(w.gist) + '">' +
          '<span class="kumu-arc__dot" aria-hidden="true"></span>' +
          '<span class="kumu-arc__num">Wā ' + w.n + '</span>' +
          '<span class="kumu-arc__close" lang="haw">' + esc(w.close) + '</span>' +
          (w.en ? '<span class="kumu-arc__en">' + esc(w.en) + '</span>' : '') +
          '<span class="kumu-arc__gist">' + esc(w.gist) + '</span>' +
          '<span class="kumu-arc__lines">Lines ' + w.lines + '</span>' +
        '</a></li>';
    }).join('');
    var head = full
      ? '<header class="kumu-arc__head"><p class="kumu-arc__eyebrow">From Pō to Ao</p><h4>The sixteen wā</h4>' +
        '<p>Each point below carries the last words of its wā, as the chant gives them. Seven wā close <em>“Po—no,”</em> still it is night. With the birth of people in the eighth the closing turns: <em>“Ua ao,”</em> it is day. Each wā has its own writing; begin wherever you like.</p></header>'
      : '';
    return '<nav class="kumu-arc' + (full ? ' kumu-arc--full' : ' kumu-arc--compact') + '" aria-label="From Pō to Ao: the sixteen wā">' + head +
      '<ol class="kumu-arc__line">' + items + '</ol>' +
      (!full && current ? (function (w) { return '<p class="kumu-arc__here"><span lang="haw">' + esc(w.close) + '</span>' + (w.en ? ' · ' + esc(w.en) : '') + ' — Wā ' + w.n + ', lines ' + w.lines + ': ' + esc(w.gist) + '.</p>'; })(WA_MAP[current - 1]) : '') +
      '<p class="kumu-arc__key"><span class="kumu-arc__key-po">Closes in night</span><span class="kumu-arc__key-ao">Closes in day, or in the names that follow it</span></p>' +
      '</nav>';
  }

  var INDEX = null;

  function esc(t) {
    return String(t == null ? '' : t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function okina(t) { return String(t || '').replace(/‘/g, 'ʻ'); }
  function pad(n) { return String(n).padStart(4, '0'); }
  function fold(t) {
    return okina(t).normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[ʻ‘’'`]/g, '').toLowerCase();
  }

  function registry() { return window.KUMULIPO_FULL_VERSE_PAIRS || null; }

  function index() {
    var reg = registry();
    if (!reg) return null;
    if (INDEX) return INDEX;
    INDEX = {};
    Object.keys(reg).forEach(function (wa) {
      (reg[wa] || []).forEach(function (p) {
        INDEX[p.number] = { wa: Number(wa), number: p.number, hawaiian: p.hawaiian || '', english: p.english || '' };
      });
    });
    return INDEX;
  }

  function linesFor(from, to) {
    var idx = index();
    if (!idx) return [];
    var out = [];
    for (var n = from; n <= to; n++) { var p = idx[pad(n)]; if (p) out.push(p); }
    return out;
  }

  function waLines(wa) {
    var reg = registry();
    return reg && reg[String(wa)] ? reg[String(wa)].map(function (p) { return index()[p.number]; }) : [];
  }

  // One line: Hawaiian, any chanted cry after it, then Beckwith's English.
  function lineHTML(p, idPrefix) {
    var parts = okina(p.hawaiian).split(' / ');
    var main = parts.shift();
    var cries = parts.map(function (c) { return '<span class="kumu-line__cry">' + esc(c.replace(/--/g, '—')) + '</span>'; }).join('');
    var supplied = SUPPLIED[p.number];
    var num = Number(p.number);
    return '<div class="kumu-line' + (supplied ? ' kumu-line--supplied' : '') + '" data-line="' + num + '"' +
      (idPrefix ? ' id="' + idPrefix + num + '"' : '') + '>' +
      '<span class="kumu-line__num">' + num + '</span>' +
      '<div class="kumu-line__text">' +
        '<p class="kumu-line__haw" lang="haw">' + esc(main.replace(/--/g, '—')) + '</p>' + cries +
        (p.english ? '<p class="kumu-line__eng">' + esc(okina(p.english)) + '</p>' : '') +
        (supplied ? '<p class="kumu-line__note">' + esc(supplied) + '</p>' : '') +
      '</div></div>';
  }

  function passageHTML(wa, from, to, title, note) {
    var lines = linesFor(from, to);
    var range = from === to ? 'Line ' + from : 'Lines ' + from + '–' + to;
    if (!lines.length) {
      return '<figure class="kumu-passage kumu-passage--missing"><figcaption class="kumu-passage__head">' + range +
        '</figcaption><p>The chant text has not loaded. Open The Chant view, or reload the page.</p></figure>';
    }
    return '<figure class="kumu-passage" id="kumu-passage-' + from + '-' + to + '" data-from="' + from + '" data-to="' + to + '">' +
      '<figcaption class="kumu-passage__head"><span class="kumu-passage__range">' + range + '</span>' +
        (title ? '<span class="kumu-passage__title">' + esc(title) + '</span>' : '') + '</figcaption>' +
      '<div class="kumu-passage__lines">' + lines.map(function (p) { return lineHTML(p, ''); }).join('') + '</div>' +
      '<p class="kumu-passage__cite">Hawaiian and English: Beckwith 1951, ' + range.toLowerCase() + '.' +
        (note ? ' ' + esc(note) : '') +
        ' <button type="button" class="kumu-passage__goto" data-kumu-goto="' + from + '">Read in the full chant</button></p>' +
      '</figure>';
  }

  function chantViewHTML(wa) {
    var lines = waLines(wa);
    if (!lines.length) return '<p>The chant text has not loaded.</p>';
    var first = Number(lines[0].number), last = Number(lines[lines.length - 1].number);
    return '<div class="kumu-chant">' +
      '<header class="kumu-chant__head">' +
        '<h3>Wā ' + wa + ' · lines ' + first + '–' + last + '</h3>' +
        '<p class="kumu-chant__edition">' + esc(EDITION.note) + '</p>' +
        '<div class="kumu-chant__tools">' +
          '<label>Search this wā <input type="search" data-kumu-search placeholder="Hawaiian or English"></label>' +
          '<label>Go to line <input type="number" data-kumu-jump min="' + first + '" max="' + last + '" placeholder="' + first + '"></label>' +
          '<span class="kumu-chant__count" data-kumu-count aria-live="polite"></span>' +
        '</div>' +
      '</header>' +
      '<div class="kumu-chant__lines">' + lines.map(function (p) { return lineHTML(p, 'kumu-line-'); }).join('') + '</div>' +
      '</div>';
  }

  function lessonTitle(id) {
    var D = window.CULTURALVERSE_DATA;
    if (!D || !D.cultures) return id;
    for (var i = 0; i < D.cultures.length; i++) {
      var mods = D.cultures[i].modules || [];
      for (var j = 0; j < mods.length; j++) {
        var ls = mods[j].lessons || [];
        for (var k = 0; k < ls.length; k++) if (ls[k].id === id) return ls[k].title;
      }
    }
    return id;
  }

  function connectionsHTML(wa, writing, data, lesson) {
    writing = writing.replace(/<nav class="kumu-arc[\s\S]*?<\/nav>/g, '');
    var out = '<div class="kumu-conn">';

    var passages = [];
    writing.replace(/<figure class="kumu-passage" id="kumu-passage-(\d+)-(\d+)"[\s\S]*?<span class="kumu-passage__title">([^<]*)<\/span>/g, function (_m, a, b, t) {
      passages.push({ from: a, to: b, title: t });
    });
    if (passages.length) {
      out += '<section class="kumu-conn__group"><h3>Passages in this writing</h3><ol class="kumu-conn__passages">' +
        passages.map(function (p) {
          return '<li><button type="button" data-kumu-goto-passage="' + p.from + '-' + p.to + '"><span>' + (p.from === p.to ? 'Line ' + p.from : 'Lines ' + p.from + '–' + p.to) + '</span> ' + p.title + '</button></li>';
        }).join('') + '</ol></section>';
    }

    var concepts = (data && data.concepts) || [];
    if (concepts.length) {
      var groups = {};
      concepts.forEach(function (c) { (groups[c.kind] = groups[c.kind] || []).push(c); });
      out += '<section class="kumu-conn__group"><h3>Ideas this writing follows</h3>';
      Object.keys(groups).forEach(function (kind) {
        out += '<h4 class="kumu-conn__kind kumu-conn__kind--' + esc(kind) + '">' + esc(KIND_LABEL[kind] || kind) + '</h4><ul class="kumu-conn__concepts">' +
          groups[kind].map(function (c) {
            var refs = (c.refs || []).map(function (r) {
              var W = window.LKPSourceWeave;
              return '<span class="kumu-conn__ref">' + esc(W ? W.shortName(r) : r) + '</span>';
            }).join('');
            var at = c.passage ? ' <button type="button" class="kumu-conn__at" data-kumu-goto-passage="' + esc(c.passage) + '">lines ' + esc(c.passage.replace('-', '–')) + '</button>' : '';
            var link = (c.links || []).map(function (id) { return '<a href="#' + esc(id) + '" data-lesson-link="' + esc(id) + '">' + esc(lessonTitle(id)) + '</a>'; }).join(' · ');
            return '<li><strong>' + esc(c.name) + '</strong>' + at + (c.note ? '<p>' + esc(c.note) + '</p>' : '') +
              (refs ? '<div class="kumu-conn__refs">' + refs + '</div>' : '') + (link ? '<div class="kumu-conn__links">' + link + '</div>' : '') + '</li>';
          }).join('') + '</ul>';
      });
      out += '</section>';
    }

    var W = window.LKPSourceWeave;
    var refs = W && W.refsIn ? W.refsIn(writing) : [];
    if (refs.length) {
      var ST = window.LKP_REVIEW_STATUS || {};
      out += '<section class="kumu-conn__group"><h3>Sources behind this writing</h3><ul class="kumu-conn__sources">' +
        refs.map(function (id) {
          var s = W.get(id) || {};
          var st = ST[s.review] ? ST[s.review].label : '';
          var href = s.urls && s.urls[0] ? s.urls[0].href : '';
          return '<li><strong>' + esc(W.shortName(id)) + '</strong> ' + esc(s.title || '') +
            (st ? ' <span class="kumu-conn__status kumu-conn__status--' + esc(s.review) + '">' + esc(st) + '</span>' : '') +
            (href ? ' <a href="' + esc(href) + '" target="_blank" rel="noopener">source</a>' : '') + '</li>';
        }).join('') + '</ul></section>';
    }

    var links = [];
    writing.replace(/href="#((?:km|th|mi|ke|vd|br|bridge|dt|zh|pol)-[a-z0-9-]+)"/g, function (_m, id) { if (links.indexOf(id) < 0) links.push(id); });
    var threads = window.LKP_THREADS && lesson ? window.LKP_THREADS.forLesson(lesson.id) : [];
    if (links.length || threads.length) {
      out += '<section class="kumu-conn__group"><h3>Related writings</h3><ul class="kumu-conn__related">' +
        links.map(function (id) { return '<li><a href="#' + id + '" data-lesson-link="' + id + '">' + esc(lessonTitle(id)) + '</a></li>'; }).join('') +
        threads.map(function (t) { return '<li>Thread: ' + esc(t.title) + '</li>'; }).join('') +
        '</ul></section>';
    }

    return out + '</div>';
  }

  // Other traditions read in the same three views. Their recorded texts are
  // written into the writing itself as <tradition-source> blocks; each is lifted
  // into the source view, in order, and the writing can point to one with
  // <button data-trad-goto="N">. A writing with no such blocks is left as it is.
  var TRADITIONS = {
    mi: {
      label: 'Whakapapa & Creation',
      sourceTab: 'The Recorded Texts',
      items: [
        { id: 'mi-te-po',         short: 'Te Kore & Te Pō',     gist: 'Thought, the nights, the nothing that gives birth' },
        { id: 'mi-rangi-papa',    short: 'Rangi & Papa',        gist: 'The children part their parents' },
        { id: 'mi-whakapapa',     short: 'Whakapapa',           gist: 'Genealogy as a way of knowing' },
        { id: 'mi-hineahuone',    short: 'Hineahuone',          gist: 'The first woman shaped from earth' },
        { id: 'mi-hinetitama',    short: 'Hine-tītama',         gist: 'Dawn becomes the great woman of night' },
        { id: 'mi-maui',          short: 'Māui',                gist: 'The world shaped, and death not beaten' },
        { id: 'mi-kaitiakitanga', short: 'Kaitiakitanga',       gist: 'Care that follows from kinship' }
      ]
    },
    vd: {
      label: 'Cosmology & the Rigveda',
      sourceTab: 'The Recorded Texts',
      items: [
        { id: 'vd-nasadiya',          short: 'Nāsadīya',        gist: 'Neither being nor non-being, and who knows' },
        { id: 'vd-brahma-cycles',     short: 'Cycles of time',  gist: 'Yugas, kalpas and the days of Brahmā' },
        { id: 'vd-vedic-astronomy',   short: 'Astronomy',       gist: 'Counting the sky for the rite' },
        { id: 'vd-dharma-rta',        short: 'Ṛta & dharma',    gist: 'The order things keep, and the duty people keep' },
        { id: 'vd-purusha',           short: 'Puruṣa',          gist: 'The cosmic person offered and divided' },
        { id: 'vd-oral-transmission', short: 'Living voice',    gist: 'How the hymns were kept by mouth' },
        { id: 'vd-yajna-fire',        short: 'Agni & yajña',    gist: 'The fire that carries the offering' },
        { id: 'vd-yoga-cosmos',       short: 'Yoga & the self', gist: 'The stilled mind and the seer' }
      ]
    },
    yo: {
      label: 'Ifẹ̀, Ifá & the Òrìṣà',
      sourceTab: 'The Recorded Texts',
      items: [
        { id: 'yo-ile-ife', short: 'Ilé-Ifẹ̀',       gist: 'Earth spread on the water' },
        { id: 'yo-ase',     short: 'Àṣẹ',           gist: 'The power that makes things happen' },
        { id: 'yo-ifa',     short: 'Ifá, Orí & Èṣù', gist: 'Destiny, choice and the crossroads' },
        { id: 'yo-ogun',    short: 'Ògún',          gist: 'Iron and the cleared path' },
        { id: 'yo-osun',    short: 'Ọṣun',          gist: 'Sweet water and the one left out' },
        { id: 'yo-sango',   short: 'Ṣàngó',         gist: 'A king become thunder' },
        { id: 'yo-egun',    short: 'Eégún',         gist: 'The ancestors come back to speak' }
      ]
    },
    zh: {
      label: 'The Dao, Heaven & the Sages',
      sourceTab: 'The Recorded Texts',
      items: [
        { id: 'zh-dao',         short: 'Dao',            gist: 'The way before naming' },
        { id: 'zh-yinyang',     short: 'Yin-yang',       gist: 'Change as a pattern' },
        { id: 'zh-pangu-nuwa',  short: 'Pangu & Nüwa',   gist: 'A body become the world, and a sky mended' },
        { id: 'zh-confucius',   short: 'Kǒngzǐ & rén',   gist: 'Becoming humane among people' },
        { id: 'zh-iching',      short: 'Yìjīng',         gist: 'The book of changes' },
        { id: 'zh-qi',          short: 'Qì',             gist: 'Breath that fills the body' },
        { id: 'zh-tianming',    short: 'Tiān mìng',      gist: 'Heaven sees as the people see' }
      ]
    }
  };

  function traditionArcHTML(tr, currentId) {
    var n = 0, here = 0;
    var items = tr.items.map(function (w, i) {
      var cur = w.id === currentId;
      if (cur) here = i + 1;
      n++;
      return '<li class="kumu-arc__wa kumu-arc__wa--ao' + (cur ? ' is-current' : '') + '">' +
        '<a href="#' + w.id + '"' + (cur ? ' aria-current="page"' : '') + ' title="' + esc(w.gist) + '">' +
          '<span class="kumu-arc__dot" aria-hidden="true"></span>' +
          '<span class="kumu-arc__num">' + (i + 1) + '</span>' +
          '<span class="kumu-arc__close">' + esc(w.short) + '</span>' +
          '<span class="kumu-arc__gist">' + esc(w.gist) + '</span>' +
        '</a></li>';
    }).join('');
    return '<div class="kumu-where"><p class="kumu-where__label"><span>' + esc(tr.label) + '</span><span class="kumu-where__count">' + here + ' of ' + n + '</span></p>' +
      '<nav class="kumu-arc kumu-arc--compact kumu-arc--tradition" style="--trad-n:' + n + '" aria-label="' + esc(tr.label) + '"><ol class="kumu-arc__line">' + items + '</ol>' +
      (here ? '<p class="kumu-arc__here">' + esc(tr.items[here - 1].short) + ' — ' + esc(tr.items[here - 1].gist) + '.</p>' : '') +
      '</nav></div>';
  }

  function traditionSourceHTML(blocks) {
    return '<div class="kumu-chant trad-sources">' + blocks.map(function (b, i) {
      var stanzas = b.text.replace(/\r\n/g, '\n').trim().split(/\n\s*\n/).map(function (st) {
        return '<div class="trad-source__stanza">' + st.split('\n').map(function (l) {
          return '<p>' + l.trim() + '</p>';
        }).join('') + '</div>';
      }).join('');
      return '<article class="trad-source" id="trad-source-' + (i + 1) + '">' +
        '<header class="kumu-chant__head"><h3>' + esc(b.title) + '</h3>' +
        (b.cite ? '<p class="kumu-chant__edition">' + esc(b.cite) + '</p>' : '') + '</header>' +
        '<div class="trad-source__text">' + stanzas + '</div></article>';
    }).join('') + '</div>';
  }

  function traditionTransform(html, lesson, tr) {
    var blocks = [];
    html = html.replace(/<tradition-source(?:\s+title="([^"]*)")?(?:\s+cite="([^"]*)")?\s*>([\s\S]*?)<\/tradition-source>/gi, function (_m, t, c, inner) {
      blocks.push({ title: t || '', cite: c || '', text: inner });
      return '';
    });
    var data = null;
    html = html.replace(/<kumu-connections>([\s\S]*?)<\/kumu-connections>/i, function (_m, json) {
      try { data = JSON.parse(json); } catch (e) { data = null; }
      return '';
    });
    if (!blocks.length && !data) return html;
    return '<div class="kumu-views" data-kumu-tradition="' + esc(lesson.id) + '">' +
      traditionArcHTML(tr, lesson.id) +
      '<nav class="kumu-views__tabs" role="tablist" aria-label="Ways to read this writing">' +
        '<button type="button" role="tab" data-kumu-view="writing" aria-selected="true"><span class="kumu-views__tab-title">The Writing</span><small>Thought and interpretation</small></button>' +
        (blocks.length ? '<button type="button" role="tab" data-kumu-view="chant" aria-selected="false"><span class="kumu-views__tab-title">' + esc(tr.sourceTab) + '</span><small>Original sources</small></button>' : '') +
        '<button type="button" role="tab" data-kumu-view="connections" aria-selected="false"><span class="kumu-views__tab-title">Connections</span><small>Research and relationships</small></button>' +
      '</nav>' +
      '<section class="kumu-view" role="tabpanel" data-kumu-panel="writing">' + html + '</section>' +
      (blocks.length ? '<section class="kumu-view" role="tabpanel" data-kumu-panel="chant" hidden>' + traditionSourceHTML(blocks) + '</section>' : '') +
      '<section class="kumu-view" role="tabpanel" data-kumu-panel="connections" hidden>' + connectionsHTML(0, html, data, lesson) + '</section>' +
      '<button type="button" class="kumu-views__back" data-kumu-back hidden>Back to where you were reading</button>' +
      '</div>';
  }

  function transform(html, lesson) {
    var trKey = lesson && lesson.id ? lesson.id.split('-')[0] : '';
    if (TRADITIONS[trKey]) return traditionTransform(html, lesson, TRADITIONS[trKey]);
    if (!lesson || !/^km-/.test(lesson.id)) return html;
    var waMatch = lesson.id.match(/^km-wa-(\d+)$/);
    var wa = waMatch ? Number(waMatch[1]) : 0;

    html = html.replace(/<kumu-passage\s+wa="(\d+)"\s+lines="(\d+)(?:-(\d+))?"(?:\s+title="([^"]*)")?\s*>([\s\S]*?)<\/kumu-passage>/gi,
      function (_m, w, a, b, title, note) {
        return passageHTML(Number(w), Number(a), Number(b || a), title || '', note.trim());
      });

    var data = null;
    html = html.replace(/<kumu-connections>([\s\S]*?)<\/kumu-connections>/i, function (_m, json) {
      try { data = JSON.parse(json); } catch (e) { data = null; }
      return '';
    });

    if (!wa) return html.replace('<!-- CV_CREATION_ARC -->', arcHTML(0, true));
    if (html.indexOf('data-kumu-views="off"') !== -1) return html;

    return '<div class="kumu-views" data-kumu-wa="' + wa + '">' +
      '<div class="kumu-where"><p class="kumu-where__label"><span>Where this wā sits</span><span class="kumu-where__count">Wā ' + wa + ' of 16</span></p>' + arcHTML(wa, false) + '</div>' +
      '<nav class="kumu-views__tabs" role="tablist" aria-label="Ways to read Wā ' + wa + '">' +
        '<button type="button" role="tab" data-kumu-view="writing" aria-selected="true"><span class="kumu-views__tab-title">The Writing</span><small>Thought and interpretation</small></button>' +
        '<button type="button" role="tab" data-kumu-view="chant" aria-selected="false"><span class="kumu-views__tab-title">The Chant</span><small>Original source</small></button>' +
        '<button type="button" role="tab" data-kumu-view="connections" aria-selected="false"><span class="kumu-views__tab-title">Connections</span><small>Research and relationships</small></button>' +
      '</nav>' +
      '<section class="kumu-view" role="tabpanel" data-kumu-panel="writing">' + html + '</section>' +
      '<section class="kumu-view" role="tabpanel" data-kumu-panel="chant" hidden>' + chantViewHTML(wa) + '</section>' +
      '<section class="kumu-view" role="tabpanel" data-kumu-panel="connections" hidden>' + connectionsHTML(wa, html, data, lesson) + '</section>' +
      '<button type="button" class="kumu-views__back" data-kumu-back hidden>Back to where you were reading</button>' +
      '</div>';
  }

  function bind(root) {
    var views = root && root.querySelector('.kumu-views');
    if (!views || views.dataset.bound) return;
    views.dataset.bound = '1';
    var saved = { writing: 0, chant: 0, connections: 0 };
    var current = 'writing';
    var back = views.querySelector('[data-kumu-back]');
    var returnTo = null;

    // Inside a popup the view scrolls in its own container, not the window.
    var scroller = views.closest('[data-kumu-scroller]');
    function getY() { return scroller ? scroller.scrollTop : window.scrollY; }
    function setY(y) { if (scroller) scroller.scrollTop = y; else window.scrollTo({ top: y, behavior: 'auto' }); }
    function top() {
      if (scroller) return views.getBoundingClientRect().top - scroller.getBoundingClientRect().top + scroller.scrollTop - 12;
      return views.getBoundingClientRect().top + window.scrollY - 80;
    }

    function show(name, opts) {
      opts = opts || {};
      if (name !== current) saved[current] = getY();
      views.querySelectorAll('[data-kumu-view]').forEach(function (b) { b.setAttribute('aria-selected', String(b.dataset.kumuView === name)); });
      views.querySelectorAll('[data-kumu-panel]').forEach(function (p) { p.hidden = p.dataset.kumuPanel !== name; });
      var prev = current;
      current = name;
      if (!opts.noScroll) setY(saved[name] && saved[name] > top() ? saved[name] : top());
      return prev;
    }

    function flash(el) {
      if (!el) return;
      el.classList.add('is-target');
      setTimeout(function () { el.classList.remove('is-target'); }, 2400);
    }

    function goLine(n) {
      var el = views.querySelector('#kumu-line-' + n);
      if (!el) return;
      el.scrollIntoView({ block: 'center' });
      flash(el);
    }

    views.addEventListener('click', function (e) {
      var tab = e.target.closest('button[data-kumu-view]');
      if (tab) { show(tab.dataset.kumuView); back.hidden = true; return; }

      var go = e.target.closest('button[data-kumu-goto]');
      if (go) {
        returnTo = { view: current, y: getY() };
        show('chant', { noScroll: true });
        goLine(Number(go.dataset.kumuGoto));
        back.hidden = false;
        return;
      }

      var tg = e.target.closest('button[data-trad-goto]');
      if (tg) {
        returnTo = { view: current, y: getY() };
        show('chant', { noScroll: true });
        var art = views.querySelector('#trad-source-' + tg.dataset.tradGoto);
        if (art) { art.scrollIntoView({ block: 'start' }); flash(art); }
        back.hidden = false;
        return;
      }

      var gp = e.target.closest('button[data-kumu-goto-passage]');
      if (gp) {
        returnTo = { view: current, y: getY() };
        show('writing', { noScroll: true });
        var fig = views.querySelector('#kumu-passage-' + gp.dataset.kumuGotoPassage);
        if (!fig) {
          var a = Number(gp.dataset.kumuGotoPassage.split('-')[0]);
          fig = Array.prototype.find.call(views.querySelectorAll('.kumu-passage'), function (f) {
            return Number(f.dataset.from) <= a && a <= Number(f.dataset.to);
          });
        }
        if (fig) { fig.scrollIntoView({ block: 'start' }); flash(fig); }
        back.hidden = false;
        return;
      }

      if (e.target.closest('[data-kumu-back]') && returnTo) {
        show(returnTo.view, { noScroll: true });
        setY(returnTo.y);
        back.hidden = true;
        returnTo = null;
      }
    });

    var search = views.querySelector('[data-kumu-search]');
    var count = views.querySelector('[data-kumu-count]');
    if (search) {
      search.addEventListener('input', function () {
        var q = fold(search.value.trim());
        var n = 0;
        views.querySelectorAll('.kumu-chant__lines .kumu-line').forEach(function (l) {
          var hit = !q || fold(l.textContent).indexOf(q) !== -1;
          l.hidden = !hit;
          if (hit && q) n++;
        });
        count.textContent = q ? n + (n === 1 ? ' line' : ' lines') : '';
      });
    }
    var jump = views.querySelector('[data-kumu-jump]');
    if (jump) {
      jump.addEventListener('change', function () {
        if (search && search.value) { search.value = ''; search.dispatchEvent(new Event('input')); }
        goLine(Number(jump.value));
      });
    }
  }

  window.LKPKumulipoReader = {
    EDITION: EDITION,
    SUPPLIED: SUPPLIED,
    transform: transform,
    arcHTML: arcHTML,
    WA_MAP: WA_MAP,
    bind: bind,
    passageHTML: passageHTML,
    linesFor: linesFor
  };
})();
