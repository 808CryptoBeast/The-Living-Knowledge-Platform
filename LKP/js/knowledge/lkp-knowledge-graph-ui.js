/* LKP Knowledge Widgets, part 2: genealogy graph + voyaging map (SVG).
   Load after lkp-knowledge-widgets.js. */
(function () {
  'use strict';
  var K = window.LKPKnowledge; if (!K) return;
  var esc = K._util.esc, sources = K._util.sources;
  var NS = 'http://www.w3.org/2000/svg';

  /* Fixed rows keep the two traditions visibly separate: Society Islands left, Hawaiʻi right. */
  var ROWS = {
    left: [['th-te-fatu'], ['th-maro-te-tini'], ['th-puni'], ['th-tu'], ['th-mehao'], ['th-te-varua'], ['th-te-rupe'], ['th-te-upoo-huri-tua'],
      ['th-oro', 'th-pua-rai'], ['th-te-iva'], ['th-terii-taumi-hau'],
      ['th-te-pue-tua', 'th-te-iho-nevaneva', 'th-rere-ao', 'th-tetua-na-hia'], ['th-hua-tere', 'th-piri-raau'],
      ['th-te-iho-aroaro', 'th-paao', 'th-tere-roa', 'th-te-na-nia', 'th-varivari']],
    right: [['hi-wakea', 'hi-papa', 'hi-hoohokukalani'], ['hi-kapawa'], ['hi-lonokawai'], ['hi-lonopele', 'hi-paao', 'hi-makuakaumana'],
      ['hi-pili', 'hi-huanuikalalailai'], ['hi-kuheailani', 'hi-paumakua'], ['hi-kamaiole', 'hi-kanipahu'], ['hi-kalapana'],
      ['hi-liloa'], ['hi-umi'], ['hi-keawenui'], ['hi-keawe'], ['hi-kamehameha'], ['hi-liholiho', 'hi-hewahewa', 'hi-kaahumanu', 'hi-keopuolani']]
  };

  function layout() {
    var pos = {}, W = 1180, rowH = 50, top = 56;
    [['left', 20, 560], ['right', 620, 1160]].forEach(function (side) {
      ROWS[side[0]].forEach(function (row, r) {
        var span = side[2] - side[1], step = span / row.length;
        row.forEach(function (id, i) { pos[id] = { x: side[1] + step * (i + 0.5), y: top + r * rowH }; });
      });
    });
    var h = top + Math.max(ROWS.left.length, ROWS.right.length) * rowH;
    return { pos: pos, W: W, H: h };
  }

  function renderGenealogy(el) {
    var G = window.LKP_POLYNESIA_GRAPH; if (!G) return;
    var nodesById = {}; G.nodes.forEach(function (n) { nodesById[n.id] = n; });
    var layers = Array.from(new Set(G.edges.map(function (e) { return e.layer; })));
    var active = new Set((el.dataset.layers ? el.dataset.layers.split(',') : layers).filter(Boolean));
    var L = layout();

    el.innerHTML =
      '<div class="lkp-gg"><div class="lkp-ev__eyebrow">Genealogy knowledge graph: select a person or line to inspect its evidence</div>' +
      '<fieldset class="lkp-gg__layers"><legend>Source layers</legend>' + layers.map(function (l) {
        var s = sources()[l];
        return '<label><input type="checkbox" value="' + esc(l) + '"' + (active.has(l) ? ' checked' : '') + '> ' + esc(s ? s.author.split(/[;(]/)[0] + ' ' + s.date.split(/[ ;(]/)[0] : l) + '</label>';
      }).join('') + '</fieldset>' +
      '<div class="lkp-gg__legend">' + Object.keys(G.edgeTypes).map(function (k) {
        return '<span><svg width="28" height="8"><line x1="0" y1="4" x2="28" y2="4" class="lkp-gg__e lkp-gg__e--' + k + '" stroke-dasharray="' + G.edgeTypes[k].dash + '"/></svg>' + esc(G.edgeTypes[k].label) + '</span>';
      }).join('') + '</div>' +
      '<div class="lkp-gg__scroll"><svg class="lkp-gg__svg" viewBox="0 0 ' + L.W + ' ' + L.H + '" role="img" aria-label="Genealogy graph"></svg></div>' +
      '<div class="lkp-gg__detail" aria-live="polite"><p>Society Islands genealogy (left) and Hawaiian tradition (right) are kept separate. Dashed cross-links are <strong>proposed identifications</strong>, not established facts.</p></div></div>';

    var svg = el.querySelector('svg'), detail = el.querySelector('.lkp-gg__detail');

    function draw() {
      svg.innerHTML = '<text x="290" y="24" class="lkp-gg__col">Society Islands (Henry 1928)</text><text x="890" y="24" class="lkp-gg__col">Hawaiian tradition</text>';
      var visible = G.edges.filter(function (e) { return active.has(e.layer) && L.pos[e.from] && L.pos[e.to]; });
      var touched = new Set();
      visible.forEach(function (e, i) {
        var a = L.pos[e.from], b = L.pos[e.to];
        touched.add(e.from); touched.add(e.to);
        var p = document.createElementNS(NS, 'path');
        var mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2 - (Math.abs(a.x - b.x) > 300 ? 30 : 0);
        p.setAttribute('d', 'M' + a.x + ' ' + (a.y + 12) + ' Q' + mx + ' ' + my + ' ' + b.x + ' ' + (b.y - 12));
        p.setAttribute('class', 'lkp-gg__e lkp-gg__e--' + e.type + (e.gap ? ' is-gap' : ''));
        p.setAttribute('stroke-dasharray', (G.edgeTypes[e.type] || {}).dash || '');
        p.setAttribute('tabindex', '0');
        p.innerHTML = '<title>' + esc((G.edgeTypes[e.type] || {}).label + ': ' + nodesById[e.from].name + ' → ' + nodesById[e.to].name) + '</title>';
        p.addEventListener('click', function () { showEdge(e); });
        p.addEventListener('keydown', function (ev) { if (ev.key === 'Enter') showEdge(e); });
        svg.appendChild(p);
      });
      Object.keys(L.pos).forEach(function (id) {
        var n = nodesById[id]; if (!n) return;
        var g = document.createElementNS(NS, 'g');
        var label = n.name.length > 24 ? n.name.slice(0, 23) + '…' : n.name;
        var w = Math.max(70, label.length * 6.6 + 16);
        g.setAttribute('class', 'lkp-gg__n lkp-gg__n--' + n.region + (touched.has(id) ? '' : ' is-dim') + (el.dataset.focus === id ? ' is-focus' : ''));
        g.setAttribute('transform', 'translate(' + L.pos[id].x + ' ' + L.pos[id].y + ')');
        g.setAttribute('tabindex', '0'); g.setAttribute('role', 'button');
        g.innerHTML = '<rect x="' + (-w / 2) + '" y="-12" width="' + w + '" height="24" rx="12"/><text text-anchor="middle" y="4">' + esc(label) + '</text><title>' + esc(n.name) + '</title>';
        g.addEventListener('click', function () { showNode(n); });
        g.addEventListener('keydown', function (ev) { if (ev.key === 'Enter') showNode(n); });
        svg.appendChild(g);
      });
    }

    function edgeLine(e) {
      var s = sources()[e.layer];
      var extra = e.gens ? ' · ' + e.gens + ' generations in source' : (e.gap ? ' · intervening generations unknown' : '');
      return '<li><strong>' + esc((G.edgeTypes[e.type] || {}).label) + '</strong>: ' + esc(nodesById[e.from].name) + ' → ' + esc(nodesById[e.to].name) +
        '<br><small>' + esc(s ? s.author.split(/[;(]/)[0] : e.layer) + ', ' + esc(e.loc) + extra + '</small>' +
        (e.note ? '<br><small>' + esc(e.note) + '</small>' : '') + (e.conflictNote ? '<br><small class="lkp-gg__conflict">⚠ ' + esc(e.conflictNote) + '</small>' : '') +
        (e.alternative ? '<br><small class="lkp-gg__conflict">Alternative: ' + esc(e.alternative) + '</small>' : '') + '</li>';
    }
    function claimButtons(ids) {
      return (ids || []).map(function (c) { return '<button type="button" class="lkp-tl__ev" data-claim-open="' + esc(c) + '">Evidence: ' + esc(c) + '</button>'; }).join(' ');
    }
    function bindClaims() {
      detail.querySelectorAll('[data-claim-open]').forEach(function (b) {
        b.addEventListener('click', function () { var d = document.createElement('div'); d.dataset.claim = b.dataset.claimOpen; b.replaceWith(d); K._util.renderEvidence(d); });
      });
    }
    function showNode(n) {
      var rel = G.edges.filter(function (e) { return e.from === n.id || e.to === n.id; });
      detail.innerHTML = '<h5>' + esc(n.name) + '</h5><p>' + esc(n.note || 'No biographical note recorded yet.') + '</p>' +
        '<ul>' + rel.map(edgeLine).join('') + '</ul>' + claimButtons(n.claims);
      bindClaims();
    }
    function showEdge(e) { detail.innerHTML = '<ul>' + edgeLine(e) + '</ul>' + claimButtons(e.claim ? [e.claim] : []); bindClaims(); }

    el.querySelectorAll('.lkp-gg__layers input').forEach(function (cb) {
      cb.addEventListener('change', function () { cb.checked ? active.add(cb.value) : active.delete(cb.value); draw(); });
    });
    draw();
    if (el.dataset.focus && nodesById[el.dataset.focus]) showNode(nodesById[el.dataset.focus]);
  }

  /* ── Voyaging map: equirectangular Pacific, 140°E → 130°W, 45°S → 25°N ── */
  function renderMap(el) {
    var A = window.LKP_POLYNESIA_ATLAS; if (!A) return;
    var W = 900, H = 640;
    function xy(p) { var lon = p.lon < 0 ? p.lon + 360 : p.lon; return { x: (lon - 140) / 90 * W, y: (25 - p.lat) / 70 * H }; }
    var byId = {}; A.places.forEach(function (p) { byId[p.id] = p; });
    var KIND = { documented: 'Documented voyage', 'oral-tradition': 'Oral tradition (route not fixed)', proposed: 'Proposed by a researcher', modern: 'Modern voyage' };
    var grid = '';
    for (var lat = -40; lat <= 20; lat += 20) { var gy = xy({ lat: lat, lon: 180 }).y; grid += '<line x1="0" y1="' + gy + '" x2="' + W + '" y2="' + gy + '" class="lkp-map__grid"/><text x="4" y="' + (gy - 3) + '" class="lkp-map__gl">' + Math.abs(lat) + '°' + (lat < 0 ? 'S' : lat > 0 ? 'N' : '') + '</text>'; }
    var paths = A.voyages.map(function (v, i) {
      var a = xy(byId[v.from]), b = xy(byId[v.to]), bend = (i % 2 ? 1 : -1) * (30 + i * 6);
      return '<path class="lkp-map__v lkp-map__v--' + v.kind + '" data-voyage="' + esc(v.id) + '" tabindex="0" d="M' + a.x + ' ' + a.y + ' Q' + ((a.x + b.x) / 2 + bend) + ' ' + ((a.y + b.y) / 2) + ' ' + b.x + ' ' + b.y + '"><title>' + esc(v.label) + '</title></path>';
    }).join('');
    var dots = A.places.map(function (p) {
      var c = xy(p);
      return '<g class="lkp-map__p' + (p.sacred ? ' is-sacred' : '') + (el.dataset.focus === p.id ? ' is-focus' : '') + '" data-place="' + esc(p.id) + '" tabindex="0" transform="translate(' + c.x + ' ' + c.y + ')"><circle r="' + (p.sacred ? 4 : 5) + '"/><title>' + esc(p.name) + '</title></g>';
    }).join('');
    el.innerHTML = '<div class="lkp-map"><div class="lkp-ev__eyebrow">Voyaging map: line style shows the kind of evidence</div>' +
      '<div class="lkp-map__legend">' + Object.keys(KIND).map(function (k) { return '<span><svg width="30" height="8"><line x1="0" y1="4" x2="30" y2="4" class="lkp-map__v lkp-map__v--' + k + '"/></svg>' + KIND[k] + '</span>'; }).join('') + '<span>◆ sacred site (point only)</span></div>' +
      '<svg viewBox="0 0 ' + W + ' ' + H + '" class="lkp-map__svg" role="img" aria-label="Map of the eastern Pacific showing islands and voyages">' + grid + paths + dots + '</svg>' +
      '<div class="lkp-map__detail" aria-live="polite"><p>Select an island or a route. Positions are approximate; no coastlines are drawn.</p></div>' +
      '<details class="lkp-map__list"><summary>Text list of places and voyages</summary><ul>' +
      A.places.map(function (p) { return '<li>' + esc(p.name) + (p.ancient ? ' (anciently ' + esc(p.ancient) + ')' : '') + '</li>'; }).join('') + '</ul><ul>' +
      A.voyages.map(function (v) { return '<li>' + esc(v.label) + ': ' + esc(KIND[v.kind]) + '</li>'; }).join('') + '</ul></details></div>';
    var detail = el.querySelector('.lkp-map__detail');
    function show(html) { detail.innerHTML = html; }
    el.querySelectorAll('[data-place]').forEach(function (g) {
      function go() { var p = byId[g.dataset.place]; show('<h5>' + esc(p.name) + '</h5>' + (p.ancient ? '<p>Ancient name: <strong>' + esc(p.ancient) + '</strong></p>' : '') + (p.src ? '<p><small>Source: ' + esc(p.src) + '</small></p>' : '') + (p.sacred ? '<p><small>Sacred site: shown as a point only, by protocol.</small></p>' : '')); }
      g.addEventListener('click', go); g.addEventListener('keydown', function (e) { if (e.key === 'Enter') go(); });
    });
    el.querySelectorAll('[data-voyage]').forEach(function (pth) {
      function go() {
        var v = A.voyages.find(function (x) { return x.id === pth.dataset.voyage; });
        show('<h5>' + esc(v.label) + '</h5><p><strong>' + esc(KIND[v.kind]) + '</strong>. ' + esc(v.note) + '</p>' + (v.claim ? '<button type="button" class="lkp-tl__ev" data-claim-open="' + esc(v.claim) + '">Evidence</button>' : ''));
        var b = detail.querySelector('[data-claim-open]');
        if (b) b.addEventListener('click', function () { var d = document.createElement('div'); d.dataset.claim = b.dataset.claimOpen; b.replaceWith(d); K._util.renderEvidence(d); });
      }
      pth.addEventListener('click', go); pth.addEventListener('keydown', function (e) { if (e.key === 'Enter') go(); });
    });
  }

  var paaoGuide = [
    ['Two brothers in Porapora', 'Henry records Paao and his elder brother as sons of Te-iho-tu-mata-nevaneva and Te-puʻe-tua.', 0, 'th-paao'],
    ['Rereao connects the households', 'Paao’s aunt married three chiefs. Two were brothers from Huahine, Hua-tere and Piri-raʻau.', 0, 'th-rere-ao'],
    ['Follow the Huahine branch', 'Henry records Hua-tere’s children Tere-roa and Te-na-niʻa, and Piri-raʻau’s child Varivari, in Rereao’s household.', 0, 'th-hua-tere'],
    ['Compare the voyage accounts', 'Mitchell identifies Piri-raʻau with the chief Pāʻao recruited from Kahiki. Explore how the other proposed links fit the same family.', 1, 'hi-pili']
  ];

  var paaoComparisons = {
    'hi-pili': ['Piri-raʻau is Hua-tere’s brother and Rereao’s third husband. Their child is Varivari.', 'Malo recounts that Pāʻao went to Kahiki for Pili, who came to Hawaiʻi and was installed as ruler.', 'Mitchell links the names and reads Kaʻaiea as referring to chiefly investiture. Malo’s account gives no Huahine marriage or sibling names.', 'malo-emerson-1903', 'ch. IV §§9–11'],
    'hi-paao': ['Paao is the younger son of Te-iho-tu-mata-nevaneva and Te-puʻe-tua.', 'Fornander attributes a Wawau origin and a quarrel with Lonopele to the variant he reports from Malo.', 'Mitchell identifies Wawau with Porapora’s Vavau and pairs the younger brothers. His alternate spelling Faʻao needs separate attestation.', 'fornander-1880', 'vol. II, pp. 33–35'],
    'hi-lonopele': ['Te-iho-tu-mata-aroaro is Paao’s elder brother and has children listed in the Porapora genealogy.', 'Fornander’s account identifies Lonopele as Pāʻao’s brother and describes their quarrel.', 'Mitchell pairs the brothers and reads the Porapora succession as context for the departure. He leaves the name change unexplained.', 'fornander-1880', 'vol. II, pp. 33–35'],
    'hi-huanuikalalailai': ['Hua-tere is Piri-raʻau’s brother and Rereao’s second husband, with two sons in Henry’s record.', 'Huanuikalalailai begins the named line in Mitchell’s published Hawaiian genealogy.', 'The pairing brings a second Huahine brother into the proposed voyage. The Hawaiian line used here is published by Mitchell himself.', 'mitchell-1988', 'p. 14, entry 2'],
    'hi-kuheailani': ['Tere-roa is a child of Hua-tere and Rereao.', 'Kuheailani follows Huanuikalalailai in the Hawaiian genealogy Mitchell prints.', 'The ordering fits the proposed father–son pairing. A separately transmitted Hawaiian genealogy would allow a stronger comparison.', 'mitchell-1988', 'p. 14, entries 2–3'],
    'hi-paumakua': ['Te-na-niʻa is another child of Hua-tere and Rereao and a sibling of Tere-roa.', 'Mitchell names Paumakua of Maui among the proposed migrants. The article does not print a Hawaiian genealogy linking him to Kuheailani.', 'Mitchell reads the two children as members of the same voyaging group. The Hawaiian sibling relationship needs independent corroboration.', 'mitchell-1988', 'p. 14, “Pili”']
  };

  function renderPaaoExplorer(el) {
    var graph = window.LKP_POLYNESIA_GRAPH;
    if (!graph) return;
    var people = new Map(graph.nodes.map(function (person) { return [person.id, person]; }));
    var views = [
      { title: 'Ancestral Origins', focus: 'th-paao', include: function (e) { return e.from.startsWith('th-') && e.to.startsWith('th-'); } },
      { title: 'Cross-Ocean Connections', focus: 'hi-paao', include: function (e) { return e.type === 'proposed-identity'; } },
      { title: 'Chiefly Lineages', focus: 'hi-pili', include: function (e) { return e.layer !== 'mitchell-1988' && e.from.startsWith('hi-') && e.to.startsWith('hi-'); } },
      { title: 'Hewahewa Genealogy', focus: 'hi-hewahewa', include: function (e) { return e.type === 'recorded-sequence' || e.type === 'priestly-succession'; } }
    ];
    var printed = new Map(graph.hewahewa.map(function (entry) { return [entry.id, entry]; }));
    var sourceRegistry = sources();
    var active = 0;
    var guideIndex = 0;
    var selected = views[0].focus;
    el.innerHTML = '<section class="lkp-paao"><h4>Genealogy Explorer</h4>' +
      '<section class="lkp-paao__guide" aria-label="Guided genealogy">' +
      '<div data-guide-text aria-live="polite"></div><div class="lkp-paao__guide-actions">' +
      '<button type="button" data-guide-back>Back</button><button type="button" data-guide-open>Open profile</button>' +
      '<button type="button" data-guide-next>Next</button></div></section>' +
      '<nav aria-label="Genealogy views">' + views.map(function (view, i) {
        return '<button type="button" data-view="' + i + '">' + esc(view.title) + '</button>';
      }).join('') + '</nav>' +
      '<div class="lkp-paao__controls"><label>Search people <input type="search" data-person-search></label>' +
      '<label>Source layer <select data-layer></select></label>' +
      '<label>Text zoom <input type="range" min="90" max="150" step="10" value="100" data-zoom></label>' +
      '<button type="button" data-fullscreen>Fullscreen</button></div>' +
      '<div class="lkp-paao__workspace"><div class="lkp-paao__people" data-people></div>' +
      '<div class="lkp-paao__profile" data-profile></div></div>' +
      '<details class="lkp-paao__source"><summary>View original source</summary>' +
      '<label>Document <select data-document><option value="mitchell-1988">Mitchell, January 1988</option>' +
      '<option value="henry-1928">Henry, Ancient Tahiti</option><option value="malo-emerson-1903">Malo, Hawaiian Antiquities</option>' +
      '<option value="fornander-1880">Fornander, volume II</option></select></label>' +
      '<a data-source-link target="_blank" rel="noopener noreferrer">Open source in a new tab</a>' +
      '<div data-preview></div></details></section>';

    var panel = el.firstElementChild;
    var search = panel.querySelector('[data-person-search]');
    var layer = panel.querySelector('[data-layer]');
    var list = panel.querySelector('[data-people]');
    var profile = panel.querySelector('[data-profile]');
    var workspace = panel.querySelector('.lkp-paao__workspace');
    var disclosure = panel.querySelector('details');
    var documentPicker = panel.querySelector('[data-document]');
    var fullscreen = panel.querySelector('[data-fullscreen]');
    fullscreen.hidden = !document.fullscreenEnabled;

    function showGuide() {
      var entry = paaoGuide[guideIndex];
      panel.querySelector('[data-guide-text]').innerHTML = '<small>Guided genealogy · ' +
        (guideIndex + 1) + ' of ' + paaoGuide.length + '</small><h5>' + esc(entry[0]) + '</h5><p>' + esc(entry[1]) + '</p>';
      panel.querySelector('[data-guide-back]').disabled = guideIndex === 0;
      panel.querySelector('[data-guide-next]').disabled = guideIndex === paaoGuide.length - 1;
    }

    function citation(id, locator) {
      var source = sourceRegistry[id];
      return '<a target="_blank" rel="noopener noreferrer" href="' + esc(source.urls[0].href) + '">' +
        esc(source.author.split(';')[0] + ', ' + locator) + '</a>';
    }

    function comparison(personId) {
      var edge = graph.edges.find(function (e) {
        return e.type === 'proposed-identity' && (e.from === personId || e.to === personId);
      });
      var record = edge && paaoComparisons[edge.to];
      if (!record) return '';
      return '<section class="lkp-paao__comparison" aria-label="Source comparison">' +
        '<div><h6>Society Islands record</h6><p>' + esc(record[0]) + '</p>' + citation('henry-1928', 'p. 264') + '</div>' +
        '<div><h6>Hawaiian account</h6><p>' + esc(record[1]) + '</p>' + citation(record[3], record[4]) + '</div>' +
        '<div><h6>Mitchell’s interpretation</h6><p>' + esc(record[2]) + '</p>' + citation('mitchell-1988', 'p. 14') + '</div></section>';
    }

    function personButton(id, highlight) {
      var entry = active === 3 && printed.get(id);
      var name = entry ? entry.number + '. ' + entry.name : people.get(id).name;
      return '<button type="button" data-person="' + esc(id) + '" aria-pressed="' + (id === selected) +
        '"' + (highlight ? ' class="is-related"' : '') + '>' + esc(name) + '</button>';
    }

    function viewEdges() {
      return graph.edges.filter(views[active].include);
    }

    function draw(restoreFocus) {
      var edges = viewEdges().filter(function (e) { return !layer.value || layer.value === e.layer; });
      var ids = Array.from(new Set(edges.flatMap(function (e) { return [e.from, e.to]; })));
      if (active === 3) ids.sort(function (a, b) { return (printed.get(a)?.number || 0) - (printed.get(b)?.number || 0); });
      if (!ids.includes(selected)) selected = ids[0];
      var localEdges = graph.edges.filter(function (edge) {
        return (!layer.value || layer.value === edge.layer) && (edge.from === selected || edge.to === selected) &&
          (views[active].include(edge) || (active === 1 && edge.type !== 'recorded-sequence'));
      });
      var related = new Set(localEdges.flatMap(function (edge) { return [edge.from, edge.to]; }));
      var query = search.value.trim().toLocaleLowerCase();
      list.innerHTML = ids.filter(function (id) {
        var name = people.get(id).name + ' ' + (printed.get(id)?.name || '');
        return name.toLocaleLowerCase().includes(query);
      }).map(function (id) { return personButton(id, related.has(id)); }).join('') || '<p>No people match this search.</p>';
      var person = people.get(selected);
      if (!person) { profile.innerHTML = ''; return; }
      var original = printed.get(selected);
      profile.innerHTML = '<h5>' + esc(person.name) + '</h5>' +
        (original ? '<p>Published entry ' + original.number + ' · ' + esc(original.name) + '</p>' : '') +
        (person.note ? '<p>' + esc(person.note) + '</p>' : '') +
        (active === 1 ? comparison(selected) : '') +
        '<details open><summary>Recorded relationships and evidence</summary><ul>' + localEdges.map(function (edge) {
          var other = edge.from === selected ? edge.to : edge.from;
          var text = graph.edgeTypes[edge.type].label + ' · ' + people.get(edge.from).name + ' → ' + people.get(edge.to).name;
          return '<li><strong>' + esc(text) + '</strong><br><small>' +
            esc(sourceRegistry[edge.layer].author + ', ' + edge.loc) + '</small>' +
            (edge.note ? '<p>' + esc(edge.note) + '</p>' : '') +
            (edge.conflictNote ? '<p>' + esc(edge.conflictNote) + '</p>' : '') +
            (ids.includes(other) ? personButton(other, true) : '') + '</li>';
        }).join('') + '</ul></details>';
      var claims = new Set((person.claims || []).concat(localEdges.map(function (edge) { return edge.claim; }).filter(Boolean)));
      claims.forEach(function (id) {
        var details = document.createElement('details');
        var summary = document.createElement('summary');
        summary.textContent = K._util.claimById(id)?.question || id;
        var record = document.createElement('div');
        record.dataset.claim = id;
        K._util.renderEvidence(record);
        details.append(summary, record);
        profile.append(details);
      });
      if (restoreFocus) {
        var current = list.querySelector('[aria-pressed="true"]');
        if (current) current.focus();
        else search.focus();
      }
    }

    function chooseView(index, focus) {
      active = index;
      selected = focus || views[active].focus;
      search.value = '';
      panel.querySelectorAll('[data-view]').forEach(function (button) {
        button.setAttribute('aria-pressed', Number(button.dataset.view) === active);
      });
      layer.innerHTML = '<option value="">All sources</option>' +
        Array.from(new Set(viewEdges().map(function (edge) { return edge.layer; }))).map(function (id) {
          return '<option value="' + esc(id) + '">' + esc(sourceRegistry[id].author.split(' (')[0].split(';')[0]) + '</option>';
        }).join('');
      draw();
    }

    function showSource() {
      var url = sourceRegistry[documentPicker.value].urls[0].href;
      panel.querySelector('[data-source-link]').href = url;
      var preview = panel.querySelector('[data-preview]');
      preview.replaceChildren();
      if (disclosure.open && documentPicker.value === 'mitchell-1988') {
        var frame = document.createElement('iframe');
        frame.title = 'Mitchell article, printed page 14';
        frame.src = url;
        preview.append(frame);
      }
    }

    panel.addEventListener('click', function (event) {
      var button = event.target.closest('button');
      if (!button) return;
      event.stopPropagation();
      if (button.hasAttribute('data-guide-back')) { guideIndex--; showGuide(); }
      if (button.hasAttribute('data-guide-next')) { guideIndex++; showGuide(); }
      if (button.hasAttribute('data-guide-open')) {
        chooseView(paaoGuide[guideIndex][2], paaoGuide[guideIndex][3]);
        profile.querySelector('h5')?.setAttribute('tabindex', '-1');
        profile.querySelector('h5')?.focus();
      }
      if (button.hasAttribute('data-view')) chooseView(Number(button.dataset.view));
      if (button.hasAttribute('data-person')) { selected = button.dataset.person; draw(true); }
    });
    panel.addEventListener('keydown', function (event) {
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') event.stopPropagation();
    });
    search.addEventListener('input', function () { draw(); });
    layer.addEventListener('change', function () { draw(); });
    panel.querySelector('[data-zoom]').addEventListener('input', function (event) {
      workspace.style.fontSize = event.target.value + '%';
    });
    fullscreen.addEventListener('click', function () {
      var transition = document.fullscreenElement === panel ? document.exitFullscreen() : panel.requestFullscreen();
      transition.catch(function () { fullscreen.hidden = true; });
    });
    panel.addEventListener('fullscreenchange', function () {
      fullscreen.textContent = document.fullscreenElement === panel ? 'Exit fullscreen' : 'Fullscreen';
    });
    disclosure.addEventListener('toggle', showSource);
    documentPicker.addEventListener('change', showSource);
    showGuide();
    chooseView(0);
    showSource();
  }

  K._renderers['paao-explorer'] = renderPaaoExplorer;
  K._renderers.genealogy = renderGenealogy;
  K._renderers.map = renderMap;
})();
