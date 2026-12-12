/* LKP Knowledge Widgets, part 2: genealogy graph + voyaging map (SVG).
   Load after lkp-knowledge-widgets.js. */
(function () {
  'use strict';
  var K = window.LKPKnowledge; if (!K) return;
  var esc = K._util.esc, sources = K._util.sources;
  var NS = 'http://www.w3.org/2000/svg';
  var surfaceId = 0;

  function gradient(id, stops, radial) {
    var tag = radial ? 'radialGradient' : 'linearGradient';
    var direction = radial ? ' cx="30%" cy="25%" r="75%"' : ' x2="0%" y2="100%"';
    return '<' + tag + ' id="' + id + '"' + direction + '>' + stops.map(function (color, index) {
      return '<stop offset="' + index / (stops.length - 1) + '" stop-color="' + color + '"/>';
    }).join('') + '</' + tag + '>';
  }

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
    var surface = 'lkp-genealogy-' + ++surfaceId;

    el.innerHTML =
      '<div class="lkp-gg"><div class="lkp-ev__eyebrow">Genealogy knowledge graph: select a person or line to inspect its evidence</div>' +
      '<fieldset class="lkp-gg__layers"><legend>Source layers</legend>' + layers.map(function (l) {
        var s = sources()[l];
        return '<label><input type="checkbox" value="' + esc(l) + '"' + (active.has(l) ? ' checked' : '') + '> ' + esc(s ? s.author.split(/[;(]/)[0] + ' ' + s.date.split(/[ ;(]/)[0] : l) + '</label>';
      }).join('') + '</fieldset>' +
      '<div class="lkp-gg__legend">' + Object.keys(G.edgeTypes).map(function (k) {
        return '<span><svg width="28" height="8"><line x1="0" y1="4" x2="28" y2="4" class="lkp-gg__e lkp-gg__e--' + k + '" stroke-dasharray="' + G.edgeTypes[k].dash + '"/></svg>' + esc(G.edgeTypes[k].label) + '</span>';
      }).join('') + '</div>' +
      '<button type="button" class="lkp-tl__ev lkp-gg__fit" aria-pressed="false">Fit entire graph</button>' +
      '<div class="lkp-gg__scroll"><svg class="lkp-gg__svg" viewBox="0 0 ' + L.W + ' ' + L.H + '" role="group" aria-label="Genealogy graph"></svg></div>' +
      '<div class="lkp-gg__detail" aria-live="polite"><p>Society Islands genealogy (left) and Hawaiian tradition (right) are kept separate. Dashed cross-links are <strong>proposed identifications</strong>, not established facts.</p></div></div>';

    var svg = el.querySelector('.lkp-gg__svg'), detail = el.querySelector('.lkp-gg__detail');
    el.addEventListener('click', function (event) { event.stopPropagation(); });
    el.querySelector('.lkp-gg__fit').addEventListener('click', function (event) {
      var button = event.currentTarget;
      var fitted = svg.classList.toggle('is-fitted');
      button.setAttribute('aria-pressed', String(fitted));
      if (fitted) svg.parentElement.scrollLeft = 0;
    });
    var selectedPerson = null;
    var selectedEdge = null;
    var graphNodes = new Map();
    var graphEdges = new Map();

    function highlightSelection() {
      var related = new Set(selectedPerson ? [selectedPerson] : []);
      graphEdges.forEach(function (path, edge) {
        var relevant = edge === selectedEdge || edge.from === selectedPerson || edge.to === selectedPerson;
        path.classList.toggle('is-highlighted', relevant);
        if (relevant) { related.add(edge.from); related.add(edge.to); }
      });
      svg.classList.toggle('has-selection', Boolean(selectedPerson || selectedEdge));
      graphNodes.forEach(function (node, id) {
        node.classList.toggle('is-focus', id === selectedPerson);
        node.classList.toggle('is-related', related.has(id));
      });
    }

    function draw() {
      graphNodes.clear();
      graphEdges.clear();
      svg.innerHTML = '<defs>' +
        gradient(surface + '-society', ['#41658e', '#223d5d', '#14263d']) +
        gradient(surface + '-hawaii', ['#39776d', '#204b46', '#11302e']) +
        '</defs><text x="290" y="24" class="lkp-gg__col">Society Islands (Henry 1928)</text><text x="890" y="24" class="lkp-gg__col">Hawaiian tradition</text>';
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
        p.addEventListener('click', function (event) { event.stopPropagation(); showEdge(e); });
        p.addEventListener('keydown', function (ev) { if (ev.key === 'Enter') showEdge(e); });
        svg.appendChild(p);
        graphEdges.set(e, p);
      });
      Object.keys(L.pos).forEach(function (id) {
        var n = nodesById[id]; if (!n) return;
        var g = document.createElementNS(NS, 'g');
        var label = n.name.length > 24 ? n.name.slice(0, 23) + '…' : n.name;
        var w = Math.max(70, label.length * 6.6 + 16);
        g.setAttribute('class', 'lkp-gg__n lkp-gg__n--' + n.region + (touched.has(id) ? '' : ' is-dim') + (el.dataset.focus === id ? ' is-focus' : ''));
        g.setAttribute('transform', 'translate(' + L.pos[id].x + ' ' + L.pos[id].y + ')');
        g.setAttribute('tabindex', '0'); g.setAttribute('role', 'button');
        g.innerHTML = '<rect x="' + (-w / 2) + '" y="-12" width="' + w + '" height="24" rx="12" fill="url(#' +
          surface + (n.region === 'hawaii' ? '-hawaii' : '-society') + ')"/><text text-anchor="middle" y="4">' +
          esc(label) + '</text><title>' + esc(n.name) + '</title>';
        g.addEventListener('click', function (event) { event.stopPropagation(); showNode(n); });
        g.addEventListener('keydown', function (ev) { if (ev.key === 'Enter') showNode(n); });
        svg.appendChild(g);
        graphNodes.set(id, g);
      });
      highlightSelection();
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
      selectedPerson = n.id;
      selectedEdge = null;
      highlightSelection();
      var rel = G.edges.filter(function (e) { return active.has(e.layer) && (e.from === n.id || e.to === n.id); });
      detail.innerHTML = '<h5>' + esc(n.name) + '</h5><p>' + esc(n.note || 'No biographical note recorded yet.') + '</p>' +
        '<ul>' + rel.map(edgeLine).join('') + '</ul>' + claimButtons(n.claims);
      bindClaims();
    }
    function showEdge(e) {
      selectedPerson = null;
      selectedEdge = e;
      highlightSelection();
      detail.innerHTML = '<ul>' + edgeLine(e) + '</ul>' + claimButtons(e.claim ? [e.claim] : []);
      bindClaims();
    }

    el.querySelectorAll('.lkp-gg__layers input').forEach(function (cb) {
      cb.addEventListener('change', function () {
        cb.checked ? active.add(cb.value) : active.delete(cb.value);
        if (selectedEdge && !active.has(selectedEdge.layer)) {
          selectedEdge = null;
          detail.innerHTML = '<p>Select a person or relationship to inspect its evidence.</p>';
        }
        draw();
        if (selectedPerson) showNode(nodesById[selectedPerson]);
      });
    });
    draw();
    if (el.dataset.focus && nodesById[el.dataset.focus]) showNode(nodesById[el.dataset.focus]);
  }

  /* ── Voyaging map: equirectangular Pacific, 140°E → 130°W, 45°S → 25°N ── */
  function renderMap(el) {
    var A = window.LKP_POLYNESIA_ATLAS; if (!A) return;
    var W = 900, H = 640;
    var surface = 'lkp-voyages-' + ++surfaceId;
    var regions = {
      pacific: { title: 'Pacific overview', zoom: 1, lon: 185, lat: -10 },
      hawaii: { title: 'Hawaiʻi', zoom: 12, lon: -156.0, lat: 20.0 },
      society: { title: 'Society Islands', zoom: 12, lon: -151.0, lat: -17.1 },
      west: { title: 'Sāmoa and Tonga', zoom: 7, lon: -173, lat: -16.3 },
      aotearoa: { title: 'Aotearoa', zoom: 4, lon: 173, lat: -40 }
    };
    function xy(p) { var lon = p.lon < 0 ? p.lon + 360 : p.lon; return { x: (lon - 140) / 90 * W, y: (25 - p.lat) / 70 * H }; }
    var byId = {}; A.places.forEach(function (p) { byId[p.id] = p; });
    function placeLabel(place) {
      return place.ancient ? place.name + ' · ' + place.ancient : place.name;
    }
    var KIND = { documented: 'Documented voyage', 'oral-tradition': 'Oral tradition (route not fixed)', proposed: 'Proposed by a researcher', modern: 'Modern voyage' };
    var grid = '';
    for (var lon = 150; lon < 230; lon += 10) {
      var gx = xy({ lat: 0, lon: lon }).x;
      grid += '<line x1="' + gx + '" y1="0" x2="' + gx + '" y2="' + H + '" class="lkp-map__grid"/>';
    }
    for (var lat = -40; lat <= 20; lat += 20) { var gy = xy({ lat: lat, lon: 180 }).y; grid += '<line x1="0" y1="' + gy + '" x2="' + W + '" y2="' + gy + '" class="lkp-map__grid"/><text x="4" y="' + (gy - 3) + '" class="lkp-map__gl">' + Math.abs(lat) + '°' + (lat < 0 ? 'S' : lat > 0 ? 'N' : '') + '</text>'; }
    var paths = A.voyages.map(function (v, i) {
      var a = xy(byId[v.from]), b = xy(byId[v.to]), bend = (i % 2 ? 1 : -1) * (30 + i * 6);
      return '<path class="lkp-map__v lkp-map__v--' + v.kind + '" data-voyage="' + esc(v.id) + '" data-kind="' + esc(v.kind) + '" tabindex="0" d="M' + a.x + ' ' + a.y + ' Q' + ((a.x + b.x) / 2 + bend) + ' ' + ((a.y + b.y) / 2) + ' ' + b.x + ' ' + b.y + '"><title>' + esc(v.label) + '</title></path>';
    }).join('');
    var labels = { tahiti: ['Society Islands', -12, 23], 'hawaii-island': ['Hawaiʻi', -15, -16], aotearoa: ['Aotearoa', 12, 5], 'upolu-samoa': ['Sāmoa', -12, -9], 'vavau-tonga': ['Tonga', -12, 17] };
    var dots = A.places.map(function (p) {
      var c = xy(p);
      var marker = p.sacred ? '<path class="lkp-map__diamond" d="M0 -6 L6 0 L0 6 L-6 0 Z" fill="url(#' + surface +
        '-sacred)"/>' : '<circle r="5.5" fill="url(#' + surface + '-island)"/>';
      var label = placeLabel(p);
      var labelPosition = p.id === 'tahaa' ? 'x="-12" y="-12" text-anchor="end"' :
        p.id === 'raiatea' ? 'x="12" y="23"' : 'x="10" y="-9"';
      return '<g class="lkp-map__p" data-place="' + esc(p.id) + '" tabindex="0" role="button" aria-label="' + esc(label) + '" transform="translate(' + c.x + ' ' + c.y + ')"><g class="lkp-map__marker">' +
        marker + '<text class="lkp-map__place-label" ' + labelPosition + '>' + esc(label) + '</text></g><title>' + esc(label) + '</title></g>';
    }).join('');
    var regionLabels = A.places.filter(function (p) { return labels[p.id]; }).map(function (p) {
      var c = xy(p), label = labels[p.id];
      return '<text class="lkp-map__region" x="' + (c.x + label[1]) + '" y="' + (c.y + label[2]) + '" text-anchor="' +
        (label[1] < 0 ? 'end' : 'start') + '">' + esc(label[0]) + '</text>';
    }).join('');
    el.innerHTML = '<div class="lkp-map"><div class="lkp-ev__eyebrow">Voyaging map: line style shows the kind of evidence</div>' +
      '<div class="lkp-map__legend">' + Object.keys(KIND).map(function (k) { return '<span><svg width="30" height="8"><line x1="0" y1="4" x2="30" y2="4" class="lkp-map__v lkp-map__v--' + k + '"/></svg>' + KIND[k] + '</span>'; }).join('') + '<span>◆ sacred site (point only)</span></div>' +
      '<div class="lkp-map__controls"><label>Find a place <select data-map-place><option value="">Choose a place</option>' +
      A.places.map(function (p) { return '<option value="' + esc(p.id) + '">' + esc(placeLabel(p)) + '</option>'; }).join('') +
      '</select></label><label>Voyage evidence <select data-map-kind><option value="">All evidence types</option>' +
      Object.keys(KIND).map(function (kind) { return '<option value="' + esc(kind) + '">' + esc(KIND[kind]) + '</option>'; }).join('') +
      '</select></label><label>Find a voyage <select data-map-voyage><option value="">Choose a voyage</option>' +
      A.voyages.map(function (v) { return '<option value="' + esc(v.id) + '" data-kind="' + esc(v.kind) + '">' + esc(v.label) + '</option>'; }).join('') +
      '</select></label></div>' +
      '<div class="lkp-map__stage"><div class="lkp-map__toolbar"><label>Map view <select data-map-region>' +
      Object.keys(regions).map(function (key) {
        return '<option value="' + key + '">' + esc(regions[key].title) + '</option>';
      }).join('') + '<option value="custom" hidden>Custom view</option></select></label>' +
      '<div class="lkp-map__zoom"><button type="button" data-map-zoom="out" aria-label="Zoom out">−</button>' +
      '<button type="button" data-map-zoom="in" aria-label="Zoom in">+</button>' +
      '<button type="button" data-map-reset>Reset view</button></div></div>' +
      '<svg viewBox="0 0 ' + W + ' ' + H + '" class="lkp-map__svg" tabindex="0" role="group" aria-label="Map of the Pacific. Use arrow keys to pan when zoomed."><defs>' +
      gradient(surface + '-island', ['#e0f8ff', '#6cbcff', '#245a9e'], true) +
      gradient(surface + '-sacred', ['#fff1bd', '#e5ac57', '#85572e']) +
      '</defs><g class="lkp-map__land" aria-hidden="true">' +
      (window.LKP_PACIFIC_LAND || []).map(function (path) { return '<path d="' + path + '"/>'; }).join('') +
      '</g>' + grid + paths + dots + regionLabels + '</svg></div>' +
      '<p class="lkp-map__caption">Drag the zoomed map or use the arrow keys. Coastlines from Natural Earth. Voyage paths are schematic.</p>' +
      '<div class="lkp-map__detail" aria-live="polite"><p>Select a place or a voyage to inspect its evidence.</p></div>' +
      '<details class="lkp-map__list"><summary>Text list of places and voyages</summary><ul>' +
      A.places.map(function (p) { return '<li>' + esc(p.name) + (p.ancient ? ' (anciently ' + esc(p.ancient) + ')' : '') + '</li>'; }).join('') + '</ul><ul>' +
      A.voyages.map(function (v) { return '<li>' + esc(v.label) + ': ' + esc(KIND[v.kind]) + '</li>'; }).join('') + '</ul></details></div>';
    var detail = el.querySelector('.lkp-map__detail');
    el.addEventListener('click', function (event) { event.stopPropagation(); });
    el.addEventListener('keydown', function (event) {
      if (event.target.matches('select') && (event.key === 'ArrowLeft' || event.key === 'ArrowRight')) event.stopPropagation();
    });
    var map = el.querySelector('.lkp-map__svg');
    var regionPicker = el.querySelector('[data-map-region]');
    var zoomIn = el.querySelector('[data-map-zoom="in"]'), zoomOut = el.querySelector('[data-map-zoom="out"]');
    var view = { x: 0, y: 0, zoom: 1 };
    var drag = null, dragged = false;

    function setView(x, y, zoom, region) {
      var w = W / zoom, h = H / zoom;
      view = { x: Math.max(0, Math.min(W - w, x)), y: Math.max(0, Math.min(H - h, y)), zoom: zoom };
      map.setAttribute('viewBox', [view.x, view.y, w, h].join(' '));
      map.classList.toggle('is-zoomed', zoom > 1);
      map.style.setProperty('--map-marker-scale', String(1 / zoom));
      zoomIn.disabled = zoom >= 24;
      zoomOut.disabled = zoom <= 1;
      regionPicker.value = region || (zoom === 1 ? 'pacific' : 'custom');
    }
    function openRegion(key) {
      var region = regions[key];
      if (!region) return;
      var center = xy(region);
      setView(center.x - W / region.zoom / 2, center.y - H / region.zoom / 2, region.zoom, key);
    }
    function changeZoom(multiplier) {
      var zoom = Math.max(1, Math.min(24, view.zoom * multiplier));
      setView(view.x + W / view.zoom / 2 - W / zoom / 2,
        view.y + H / view.zoom / 2 - H / zoom / 2, zoom);
    }
    regionPicker.addEventListener('change', function () { openRegion(regionPicker.value); });
    zoomIn.addEventListener('click', function () { changeZoom(1.6); });
    zoomOut.addEventListener('click', function () { changeZoom(1 / 1.6); });
    el.querySelector('[data-map-reset]').addEventListener('click', function () { openRegion('pacific'); });
    map.addEventListener('keydown', function (event) {
      var direction = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[event.key];
      if (!direction || view.zoom === 1) return;
      event.preventDefault();
      event.stopPropagation();
      setView(view.x + direction[0] * W / view.zoom / 8, view.y + direction[1] * H / view.zoom / 8, view.zoom);
    });
    map.addEventListener('pointerdown', function (event) {
      if (!event.isPrimary || event.button !== 0) return;
      dragged = false;
      if (view.zoom === 1) return;
      drag = { id: event.pointerId, x: event.clientX, y: event.clientY, left: view.x, top: view.y };
    });
    map.addEventListener('pointermove', function (event) {
      if (!drag || event.pointerId !== drag.id) return;
      var dx = event.clientX - drag.x, dy = event.clientY - drag.y;
      if (!dragged && Math.hypot(dx, dy) < 5) return;
      if (!dragged) map.setPointerCapture(event.pointerId);
      dragged = true;
      var scale = W / view.zoom / map.getBoundingClientRect().width;
      setView(drag.left - dx * scale, drag.top - dy * scale, view.zoom);
    });
    ['pointerup', 'pointercancel', 'lostpointercapture', 'pointerleave'].forEach(function (type) {
      map.addEventListener(type, function () { drag = null; });
    });
    map.addEventListener('click', function (event) {
      if (!dragged || event.detail === 0) return;
      event.stopPropagation();
      dragged = false;
    }, true);
    openRegion('pacific');
    var placePicker = el.querySelector('[data-map-place]'), voyagePicker = el.querySelector('[data-map-voyage]');
    function clearSelection() {
      el.querySelector('.lkp-map__svg .is-focus')?.classList.remove('is-focus');
      detail.innerHTML = '<p>Select a place or a voyage to inspect its evidence.</p>';
    }
    function show(target, html) {
      el.querySelector('.lkp-map__svg .is-focus')?.classList.remove('is-focus');
      target.classList.add('is-focus');
      placePicker.value = target.dataset.place || '';
      voyagePicker.value = target.dataset.voyage || '';
      detail.innerHTML = html;
    }
    function bindSelection(element, action) {
      element.addEventListener('click', function (event) {
        event.stopPropagation();
        action();
      });
      element.addEventListener('keydown', function (event) {
        if (event.key !== 'Enter' && event.key !== ' ') return;
        event.preventDefault();
        action();
      });
    }
    el.querySelectorAll('[data-place]').forEach(function (g) {
      function go() {
        var p = byId[g.dataset.place];
        var position = xy(p);
        if (view.zoom > 1 && (position.x < view.x || position.x > view.x + W / view.zoom ||
          position.y < view.y || position.y > view.y + H / view.zoom)) {
          setView(position.x - W / view.zoom / 2, position.y - H / view.zoom / 2, view.zoom);
        }
        show(g, '<h5>' + esc(p.name) + '</h5>' + (p.ancient ? '<p>Ancient name: <strong>' + esc(p.ancient) + '</strong></p>' : '') + (p.src ? '<p><small>Source: ' + esc(p.src) + '</small></p>' : '') + (p.sacred ? '<p><small>Sacred site: shown as a point only, by protocol.</small></p>' : ''));
      }
      bindSelection(g, go);
      if (el.dataset.focus === g.dataset.place) go();
    });
    el.querySelectorAll('[data-voyage]').forEach(function (pth) {
      function go() {
        var v = A.voyages.find(function (x) { return x.id === pth.dataset.voyage; });
        show(pth, '<h5>' + esc(v.label) + '</h5><p><strong>' + esc(KIND[v.kind]) + '</strong>. ' + esc(v.note) + '</p>' + (v.claim ? '<button type="button" class="lkp-tl__ev" data-claim-open="' + esc(v.claim) + '">Evidence</button>' : ''));
        var b = detail.querySelector('[data-claim-open]');
        if (b) b.addEventListener('click', function (event) { event.stopPropagation(); var d = document.createElement('div'); d.dataset.claim = b.dataset.claimOpen; b.replaceWith(d); K._util.renderEvidence(d); });
      }
      pth.setAttribute('role', 'button');
      pth.setAttribute('aria-label', pth.querySelector('title').textContent);
      bindSelection(pth, go);
    });
    [[placePicker, 'place'], [voyagePicker, 'voyage']].forEach(function (entry) {
      entry[0].addEventListener('change', function () {
        var selected = el.querySelector('[data-' + entry[1] + '="' + CSS.escape(entry[0].value) + '"]');
        if (selected) selected.dispatchEvent(new Event('click'));
        else clearSelection();
      });
    });
    el.querySelector('[data-map-kind]').addEventListener('change', function (event) {
      var kind = event.target.value;
      el.querySelectorAll('path[data-kind]').forEach(function (path) {
        path.classList.toggle('is-filtered', Boolean(kind && path.dataset.kind !== kind));
      });
      voyagePicker.querySelectorAll('option[data-kind]').forEach(function (option) {
        option.hidden = option.disabled = Boolean(kind && option.dataset.kind !== kind);
      });
      if (el.querySelector('.lkp-map__v.is-focus.is-filtered')) {
        voyagePicker.value = '';
        clearSelection();
      }
    });
  }

  var paaoGuide = [
    ['Two brothers in Porapora', 'Henry records Paao and his elder brother as sons of Te-iho-tu-mata-nevaneva and Te-puʻe-tua.', 0, 'th-paao', 'Paao and Te-iho-tu-mata-aroaro are brothers.'],
    ['Rereao connects the households', 'Paao’s aunt married three chiefs. Two were brothers from Huahine, Hua-tere and Piri-raʻau.', 0, 'th-rere-ao', 'Rereao is Paao’s aunt and married both Huahine brothers.'],
    ['Follow the Huahine branch', 'Henry records Hua-tere’s children Tere-roa and Te-na-niʻa, and Piri-raʻau’s child Varivari, in Rereao’s household.', 0, 'th-hua-tere', 'Hua-tere and Rereao are the parents of Tere-roa and Te-na-niʻa.'],
    ['Compare the voyage accounts', 'Mitchell identifies Piri-raʻau with the chief Pāʻao recruited from Kahiki. Explore how the other proposed links fit the same family.', 1, 'hi-pili', 'Mitchell proposes that Piri-raʻau and Pilikaʻaiea are the same person.']
  ];

  var paaoComparisons = {
    'hi-pili': ['Piri-raʻau is Hua-tere’s brother and Rereao’s third husband. Their child is Varivari.', 'Malo recounts that Pāʻao went to Kahiki for Pili, who came to Hawaiʻi and was installed as ruler.', 'Mitchell links the names and reads Kaʻaiea as referring to chiefly investiture. Malo’s account gives no Huahine marriage or sibling names.', 'malo-emerson-1903', 'ch. IV §§9–11'],
    'hi-paao': ['Paao is the younger son of Te-iho-tu-mata-nevaneva and Te-puʻe-tua.', 'Fornander attributes a Wawau origin and a quarrel with Lonopele to the variant he reports from Malo.', 'Mitchell identifies Wawau with Porapora’s Vavau and pairs the younger brothers. His alternate spelling Faʻao needs separate attestation.', 'fornander-1880', 'vol. II, pp. 33–35'],
    'hi-lonopele': ['Te-iho-tu-mata-aroaro is Paao’s elder brother and has children listed in the Porapora genealogy.', 'Fornander’s account identifies Lonopele as Pāʻao’s brother and describes their quarrel.', 'Mitchell pairs the brothers and reads the Porapora succession as context for the departure. He leaves the name change unexplained.', 'fornander-1880', 'vol. II, pp. 33–35'],
    'hi-huanuikalalailai': ['Hua-tere is Piri-raʻau’s brother and Rereao’s second husband, with two sons in Henry’s record.', 'Fornander identifies Huanuikalalailai as the father of Maui Paumakua. His genealogy note also traces descent through Kuheailani.', 'The father and two sons form the same kinship pattern in both records. Their identification with the Huahine household remains Mitchell’s proposal.', 'fornander-1880', 'vol. II, pp. 26–27 and p. 113 n. 1'],
    'hi-kuheailani': ['Tere-roa is a child of Hua-tere and Rereao.', 'Fornander names Kuheailani as Maui Paumakua’s brother and Hakalanileo’s father.', 'The sibling and parent links strengthen the structural comparison. The Hawaiian account leaves Tere-roa’s identification and the shared voyage unresolved.', 'fornander-1880', 'vol. II, pp. 26 and 30'],
    'hi-paumakua': ['Te-na-niʻa is another child of Hua-tere and Rereao and a sibling of Tere-roa.', 'Fornander places Maui Paumakua in the Hema line and distinguishes him from the Oʻahu Paumakua of the Puna line.', 'The Hawaiian sibling link fits Mitchell’s proposed pair of brothers. The voyages Fornander attributes to the Oʻahu namesake cannot corroborate the Maui chief’s route.', 'fornander-1880', 'vol. II, pp. 24–27']
  };

  function renderPaaoExplorer(el) {
    var graph = window.LKP_POLYNESIA_GRAPH;
    if (!graph) return;
    var people = new Map(graph.nodes.map(function (person) { return [person.id, person]; }));
    var pairs = graph.edges.filter(function (edge) {
      return edge.type === 'proposed-identity' && paaoComparisons[edge.to];
    });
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
      '<label class="lkp-paao__pair-picker" hidden>Proposed match <select data-pair>' +
      pairs.map(function (edge) {
        var label = people.get(edge.from).name + ' ↔ ' + people.get(edge.to).name;
        return '<option value="' + esc(edge.to) + '">' + esc(label) + '</option>';
      }).join('') + '</select></label>' +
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
    var pair = panel.querySelector('[data-pair]');
    var list = panel.querySelector('[data-people]');
    var profile = panel.querySelector('[data-profile]');
    var workspace = panel.querySelector('.lkp-paao__workspace');
    var disclosure = panel.querySelector('details');
    var documentPicker = panel.querySelector('[data-document]');
    var fullscreen = panel.querySelector('[data-fullscreen]');
    fullscreen.hidden = !document.fullscreenEnabled;

    function showGuide(syncProfile) {
      var entry = paaoGuide[guideIndex];
      panel.querySelector('[data-guide-text]').innerHTML = '<small>Guided genealogy · ' +
        (guideIndex + 1) + ' of ' + paaoGuide.length + '</small><h5>' + esc(entry[0]) + '</h5><p>' + esc(entry[1]) + '</p>' +
        '<p><strong>' + esc(entry[4]) + '</strong></p>' +
        (entry[2] === 1 ? citation('mitchell-1988', 'p. 14') : citation('henry-1928', 'p. 264'));
      panel.querySelector('[data-guide-back]').disabled = guideIndex === 0;
      panel.querySelector('[data-guide-next]').disabled = guideIndex === paaoGuide.length - 1;
      if (syncProfile) chooseView(entry[2], entry[3]);
    }

    function citation(id, locator) {
      var source = sourceRegistry[id];
      return '<a target="_blank" rel="noopener noreferrer" href="' + esc(source.urls[0].href) + '">' +
        esc(source.author.split(';')[0] + ', ' + locator) + '</a>';
    }

    function comparison(personId) {
      var edge = pairs.find(function (e) { return e.from === personId || e.to === personId; });
      var record = edge && paaoComparisons[edge.to];
      if (!record) return '';
      var counterpart = people.get(edge.from === personId ? edge.to : edge.from);
      return '<section class="lkp-paao__comparison" aria-label="Source comparison">' +
        '<div><h6>Society Islands record</h6><p>' + esc(record[0]) + '</p>' + citation('henry-1928', 'p. 264') + '</div>' +
        '<div><h6>Hawaiian account</h6><p>' + esc(record[1]) + '</p>' + citation(record[3], record[4]) + '</div>' +
        '<div><h6>Mitchell’s interpretation</h6><p>' + esc(record[2]) + '</p>' + citation('mitchell-1988', 'p. 14') + '</div></section>' +
        '<button type="button" data-counterpart="' + esc(counterpart.id) + '">Open profile for ' + esc(counterpart.name) + '</button>';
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
      if (active === 1) pair.value = pairs.find(function (edge) {
        return edge.from === selected || edge.to === selected;
      })?.to || '';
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
            citation(edge.layer, edge.loc) + '</small>' +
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
      pair.parentElement.hidden = active !== 1;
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
      if (button.hasAttribute('data-guide-back') || button.hasAttribute('data-guide-next')) {
        guideIndex += button.hasAttribute('data-guide-next') ? 1 : -1;
        showGuide(true);
        if (button.disabled) panel.querySelector('[data-guide-open]').focus();
      }
      if (button.hasAttribute('data-guide-open')) {
        chooseView(paaoGuide[guideIndex][2], paaoGuide[guideIndex][3]);
        profile.querySelector('h5')?.setAttribute('tabindex', '-1');
        profile.querySelector('h5')?.focus();
      }
      if (button.hasAttribute('data-view')) chooseView(Number(button.dataset.view));
      if (button.hasAttribute('data-person')) { selected = button.dataset.person; draw(true); }
      if (button.hasAttribute('data-counterpart')) {
        selected = button.dataset.counterpart;
        search.value = '';
        draw();
        profile.querySelector('[data-counterpart]')?.focus();
      }
    });
    panel.addEventListener('keydown', function (event) {
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') event.stopPropagation();
    });
    search.addEventListener('input', function () { draw(); });
    pair.addEventListener('change', function () {
      selected = pair.value;
      search.value = '';
      draw();
    });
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
