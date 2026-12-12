/* ═══════════════════════════════════════════════════════════════════════════
   LKP POLYNESIAN GENEALOGY GRAPH — source-aware, not a family tree
   File: LKP/js/knowledge/lkp-polynesia-graph.js

   Rules this data follows:
   • A person in a Tahitian genealogy and a person in Hawaiian tradition are
     SEPARATE nodes. They are joined only by a 'proposed-identity' edge that
     names who proposed it. Names are never merged on similarity.
   • 'parent' means a source states direct parentage. When generations in
     between are unknown or omitted, the edge is 'descent' with `gens`
     (count, if given) or `gap: true`.
   • Every edge has a `layer` (= LKP_SOURCES key) and a `loc` (where in it).
═══════════════════════════════════════════════════════════════════════════ */
(function registerPolynesiaGraph() {
  'use strict';

  function P(id, name, region, note, extra) {
    return Object.assign({ id: id, kind: 'person', name: name, region: region, note: note || '' }, extra || {});
  }

  var nodes = [
    /* ── Porapora royal family (Henry 1928 pp. 263–264, from Mrs. Charlotte Platt) ── */
    P('th-te-fatu', 'Te-fatu', 'society', 'Came “from Rotuma to Porapora”; married Te-ʻura.'),
    P('th-maro-te-tini', 'Marô-te-tini', 'society', 'Founder of the Porapora royal house; marae Fare-rua.'),
    P('th-puni', 'Puni', 'society'),
    P('th-tu', 'Tû', 'society'),
    P('th-mehao', 'Mehao', 'society'),
    P('th-te-varua', 'Te-varua-manava-ʻura', 'society'),
    P('th-te-rupe', 'Te-rupe', 'society', 'Twin; Henry notes he was proclaimed king on the day of his birth.'),
    P('th-te-upoo-huri-tua', 'Te-upoʻo-huri-tua', 'society', 'Wahine. Three husbands; her sons include ʻOro and Pua-raʻi (half-brothers).'),
    P('th-oro', 'ʻOro (chief)', 'society', 'Not the god ʻOro. Henry lists him as a son of Te-upoʻo-huri-tua.'),
    P('th-pua-rai', 'Pua-raʻi', 'society', 'Of Huahine.'),
    P('th-te-iva', 'Te-iva', 'society'),
    P('th-terii-taumi-hau', 'Teriʻi-taumi-hau', 'society', 'Married Te-roro-ai-na of Raʻiatea.'),
    P('th-te-iho-nevaneva', 'Te-iho-tu-mata-nevaneva', 'society'),
    P('th-te-pue-tua', 'Te-puʻe-tua', 'society'),
    P('th-te-iho-aroaro', 'Te-iho-tu-mata-aroaro', 'society', 'Elder brother of Paao (Henry).'),
    P('th-paao', 'Paao of Porapora', 'society', 'Henry glosses the name “Wasted-away”. Mitchell gives the variant “Faʻao”, which Henry does not use.'),
    P('th-rere-ao', 'Rere-ao', 'society', 'Wahine; sister of Te-iho-tu-mata-nevaneva. Mitchell treats her as ruling queen (#15).'),
    P('th-tetua-na-hia', 'Tetua-na-hia of Maupiti', 'society'),
    P('th-hua-tere', 'Hua-tere of Huahine', 'society', 'Henry also mentions a priest of ʻŌpoa named Hua-tere (p. 5). Not assumed to be the same person.'),
    P('th-piri-raau', 'Piri-raʻau of Huahine', 'society', 'Brother of Hua-tere.'),
    P('th-tere-roa', 'Tere-roa', 'society'),
    P('th-te-na-nia', 'Te-na-niʻa', 'society', 'Mitchell spells it “Tenania”.'),
    P('th-varivari', 'Varivari', 'society', 'Child of Rere-ao and Piri-raʻau. Mitchell spells it “Varivai”.'),

    /* ── Hawaiian tradition ── */
    P('hi-paao', 'Pāʻao (Hawaiian tradition)', 'hawaii', 'Kahuna nui; voyager. Malo shows a Paao across several reigns. See claim “paao-one-or-many”.', { claims: ['paao-homeland', 'paao-arrival-date', 'paao-one-or-many'] }),
    P('hi-lonopele', 'Lonopele', 'hawaii', 'Pāʻao’s brother in Hawaiian accounts.', { claims: ['lonopele'] }),
    P('hi-pili', 'Pili Kaʻaiea (Pilikaʻaiea)', 'hawaii', 'Brought from Kahiki to rule Hawaiʻi Island.', { claims: ['pili-piri-raau', 'pili-descent'] }),
    P('hi-makuakaumana', 'Makua-kaumana', 'hawaii', 'Voyaged with Pāʻao and returned to Kahiki (Malo ch. IV §8).'),
    P('hi-huanuikalalailai', 'Huanuikalalailai', 'hawaii', '', { claims: ['huatere-line'] }),
    P('hi-kuheailani', 'Kuheailani', 'hawaii', '', { claims: ['huatere-line'] }),
    P('hi-paumakua', 'Paumakua (Maui)', 'hawaii', '', { claims: ['huatere-line'] }),
    P('hi-kapawa', 'Kapawa', 'hawaii', 'Emerson (ch. LXII n. 1): deposed; “the last of his line”.'),
    P('hi-lonokawai', 'Lonokawai', 'hawaii', 'Malo: reigning when Pāʻao arrived, “sixteenth… succeeding Kapawa”.'),
    P('hi-kanipahu', 'Kanipahu', 'hawaii', 'Fornander: “of the Pili posterity”.'),
    P('hi-kamaiole', 'Kamaiole', 'hawaii', 'Usurper, according to Malo ch. LXII.'),
    P('hi-kalapana', 'Kalapana', 'hawaii'),
    P('hi-liloa', 'Līloa', 'hawaii'),
    P('hi-umi', 'ʻUmi-a-Līloa', 'hawaii'),
    P('hi-keawenui', 'Keawenui-a-ʻUmi', 'hawaii'),
    P('hi-keawe', 'Keawe', 'hawaii', 'Fornander (vol. II p. 38): great-grandfather of Kamehameha I.'),
    P('hi-kamehameha', 'Kamehameha I', 'hawaii', 'Descent from the Pili line is widely taught. The full chain is not verified in a source read for this release.', { claims: ['pili-descent'] }),
    P('hi-hewahewa', 'Hewahewa', 'hawaii', 'Last kahuna nui; died 1837 (per Mitchell).', { claims: ['paao-to-hewahewa', 'ai-noa-date'] }),
    P('hi-liholiho', 'Liholiho (Kamehameha II)', 'hawaii', '', { claims: ['ai-noa-date'] }),
    P('hi-kaahumanu', 'Kaʻahumanu', 'hawaii', '', { claims: ['ai-noa-date'] }),
    P('hi-keopuolani', 'Keōpūolani', 'hawaii', '', { claims: ['ai-noa-date'] }),
    P('hi-wakea', 'Wākea', 'hawaii', '', { claims: ['ai-kapu-origin'] }),
    P('hi-papa', 'Papa (Papahānaumoku)', 'hawaii', '', { claims: ['ai-kapu-origin'] }),
    P('hi-hoohokukalani', 'Hoʻohōkūkalani', 'hawaii', 'Two traditions on her parentage (Malo ch. LIX §16–17).', { claims: ['ai-kapu-origin'] })
  ];

  function E(from, to, type, layer, loc, extra) {
    return Object.assign({ from: from, to: to, type: type, layer: layer, loc: loc }, extra || {});
  }
  var H = 'henry-1928', M = 'mitchell-1988', MA = 'malo-emerson-1903', F = 'fornander-1880';

  var edges = [
    /* Henry: direct parentage as printed */
    E('th-te-fatu', 'th-maro-te-tini', 'parent', H, 'p. 262, family 1'),
    E('th-maro-te-tini', 'th-puni', 'parent', H, 'p. 263 gen. 2'),
    E('th-puni', 'th-tu', 'parent', H, 'p. 263 gen. 3'),
    E('th-tu', 'th-mehao', 'parent', H, 'p. 263 gen. 4'),
    E('th-mehao', 'th-te-varua', 'parent', H, 'p. 263 gen. 5'),
    E('th-te-varua', 'th-te-rupe', 'parent', H, 'p. 263 gen. 6'),
    E('th-te-rupe', 'th-te-upoo-huri-tua', 'parent', H, 'p. 263 gen. 7'),
    E('th-te-upoo-huri-tua', 'th-oro', 'parent', H, 'p. 263 gen. 8 (1st husband)'),
    E('th-te-upoo-huri-tua', 'th-pua-rai', 'parent', H, 'p. 263 gen. 8 (3rd husband)'),
    E('th-pua-rai', 'th-te-iva', 'parent', H, 'p. 263 gen. 9'),
    E('th-te-iva', 'th-terii-taumi-hau', 'parent', H, 'p. 264 gen. 10'),
    E('th-terii-taumi-hau', 'th-te-iho-nevaneva', 'parent', H, 'p. 264 gen. 11'),
    E('th-terii-taumi-hau', 'th-rere-ao', 'parent', H, 'p. 264 gen. 11'),
    E('th-te-iho-nevaneva', 'th-te-iho-aroaro', 'parent', H, 'p. 264 gen. 12'),
    E('th-te-iho-nevaneva', 'th-paao', 'parent', H, 'p. 264 gen. 12'),
    E('th-te-pue-tua', 'th-te-iho-aroaro', 'parent', H, 'p. 264 gen. 12'),
    E('th-te-pue-tua', 'th-paao', 'parent', H, 'p. 264 gen. 12'),
    E('th-te-iho-nevaneva', 'th-te-pue-tua', 'marriage', H, 'p. 264'),
    E('th-rere-ao', 'th-tetua-na-hia', 'marriage', H, 'p. 264 (1st husband)'),
    E('th-rere-ao', 'th-hua-tere', 'marriage', H, 'p. 264 (2nd husband)'),
    E('th-rere-ao', 'th-piri-raau', 'marriage', H, 'p. 264 (3rd husband)'),
    E('th-hua-tere', 'th-piri-raau', 'sibling', H, 'p. 264'),
    E('th-rere-ao', 'th-tere-roa', 'parent', H, 'p. 264'),
    E('th-hua-tere', 'th-tere-roa', 'parent', H, 'p. 264'),
    E('th-rere-ao', 'th-te-na-nia', 'parent', H, 'p. 264'),
    E('th-hua-tere', 'th-te-na-nia', 'parent', H, 'p. 264'),
    E('th-rere-ao', 'th-varivari', 'parent', H, 'p. 264'),
    E('th-piri-raau', 'th-varivari', 'parent', H, 'p. 264'),

    /* Mitchell: political succession (his #14 → #15 → #16), NOT parentage */
    E('th-te-iho-nevaneva', 'th-rere-ao', 'succession', M, 'p. 14, list #14→#15'),
    E('th-rere-ao', 'th-te-iho-aroaro', 'succession', M, 'p. 14, list #15→#16'),

    /* Mitchell: proposed identifications */
    E('th-paao', 'hi-paao', 'proposed-identity', M, 'p. 14', { claim: 'paao-homeland' }),
    E('th-piri-raau', 'hi-pili', 'proposed-identity', M, 'p. 14', { claim: 'pili-piri-raau' }),
    E('th-te-iho-aroaro', 'hi-lonopele', 'proposed-identity', M, 'p. 14 (citing Westervelt 1913)', { claim: 'lonopele' }),
    E('th-hua-tere', 'hi-huanuikalalailai', 'proposed-identity', M, 'p. 14', { claim: 'huatere-line' }),
    E('th-tere-roa', 'hi-kuheailani', 'proposed-identity', M, 'p. 14', { claim: 'huatere-line' }),
    E('th-te-na-nia', 'hi-paumakua', 'proposed-identity', M, 'p. 14', { claim: 'huatere-line' }),

    /* Hawaiian accounts */
    E('hi-huanuikalalailai', 'hi-paumakua', 'parent', F, 'vol. II, pp. 26–27'),
    E('hi-huanuikalalailai', 'hi-kuheailani', 'parent', F, 'vol. II, p. 113 n. 1', { note: 'Fornander cites one genealogy for this descent and names Kuheailani as the Maui Paumakua’s brother on p. 26.' }),
    E('hi-kuheailani', 'hi-paumakua', 'sibling', F, 'vol. II, p. 26', { note: 'Fornander distinguishes the Maui chief from the Oʻahu Paumakua whose voyages are often attributed to him.' }),
    E('hi-kuheailani', 'hewahewa-4', 'parent', F, 'vol. II, p. 30'),
    E('hi-paao', 'hi-lonopele', 'sibling', F, 'vol. II pp. 33–34'),
    E('hi-paao', 'hi-pili', 'installs-ruler', MA, 'ch. IV §10'),
    E('hi-kapawa', 'hi-pili', 'succession', F, 'vol. II p. 39 (Pili “the successor of Kapawa”)', { conflictNote: 'Malo ch. IV §9 instead places Pāʻao’s arrival under Lonokawai, 16th after Kapawa.' }),
    E('hi-kapawa', 'hi-lonokawai', 'descent', MA, 'ch. IV §9', { gens: 16, note: '“sixteenth in that line of kings, succeeding Kapawa”' }),
    E('hi-pili', 'hi-kanipahu', 'descent', F, 'vol. II p. 39', { gap: true }),
    E('hi-kanipahu', 'hi-kalapana', 'parent', MA, 'ch. LXII §18'),
    E('hi-kamaiole', 'hi-kanipahu', 'usurps', MA, 'ch. LXII §17'),
    E('hi-paao', 'hi-kalapana', 'installs-ruler', MA, 'ch. LXII §22–24; ch. LXIII', { note: 'A “Paao” acting generations after the first Pāʻao. See claim paao-one-or-many.' }),
    E('hi-keawe', 'hi-kamehameha', 'descent', F, 'vol. II p. 38', { gens: 3 }),
    E('hi-paao', 'hi-hewahewa', 'priestly-succession', F, 'vol. II p. 38', { gap: true, claim: 'paao-to-hewahewa' }),
    E('hi-hewahewa', 'hi-liholiho', 'allied-in', F, 'vol. II p. 38 (abrogating the kapu)', { claim: 'ai-noa-date' }),
    E('hi-kaahumanu', 'hi-liholiho', 'allied-in', F, 'vol. II p. 38', { claim: 'ai-noa-date' }),
    E('hi-wakea', 'hi-papa', 'marriage', MA, 'ch. LIX §16'),
    E('hi-wakea', 'hi-hoohokukalani', 'parent', MA, 'ch. LIX §16 (one tradition)', { alternative: 'ch. LIX §17: daughter of Komoawa' }),
    E('hi-papa', 'hi-hoohokukalani', 'parent', MA, 'ch. LIX §16 (one tradition)')
  ];

  // Platt households printed in Henry, including collateral lines.
  // Existing graph IDs identify people already present in the main line.
  var households = [
    [262, 'th-te-fatu', 'Te-ʻura', 'th-maro-te-tini', 'Marô-tau-a-roa'],
    [263, 'th-maro-te-tini', null, 'th-puni', 'Te-ʻiva (son of Marô-te-tini)', 'Horoi (son of Marô-te-tini)', 'Ma-te-hà', 'På', 'Taha-rae', 'Tahi-rua', 'Ohure-haʻapà'],
    [263, 'th-tu', 'Tû-teu-veʻa of Raʻiātea', 'th-mehao'],
    [263, 'th-mehao', 'Te-faepa-ariʻi of Porapora', 'th-te-varua', 'Tamatea'],
    [263, 'th-te-varua', 'Tuû-te-raʻi-puni-i-te-papa-fau-rua of Tahaʻa', 'th-te-rupe', 'Vai-rua-tua', 'Vai-rua-uri'],
    [263, 'th-te-rupe', 'Te-purotu-ariʻi-hihae', 'th-te-upoo-huri-tua'],
    [263, 'th-te-upoo-huri-tua', 'Teriʻi-o-te-pô of Porapora', 'th-oro'],
    [263, 'th-te-upoo-huri-tua', 'Te-ua-toto of Raʻiātea', 'Te-unuhi-roro'],
    [263, 'th-te-upoo-huri-tua', 'Mauri-o-roʻo of Porapora', 'th-pua-rai'],
    [263, 'th-oro', 'Te-pori-o-Tu of Raʻiātea', 'Tu-hoa'],
    [263, 'Tu-hoa', 'ʻOro-maua', 'Faʻahara-nui-ʻoe-hau'],
    ['263–264', 'th-pua-rai', 'Te-upoʻo-rau-toa of Moʻorea', 'Varivari (daughter of Pua-raʻi)', 'Mataʻi-reʻa-o-Tane-te-hihio', 'th-te-iva', 'Teriʻi-taumi-hau (son of Pua-raʻi)', 'Faʻa-ipoa', 'Te-o-toʻo', 'Te-varua-hae-pua-raʻi'],
    [264, 'th-te-iva', 'Faʻahara-nui-ʻoe-hau', 'th-terii-taumi-hau', 'Te-roa', 'Tama'],
    [264, 'th-terii-taumi-hau', 'Te-roro-ai-na of Raʻiātea', 'th-te-iho-nevaneva', 'th-rere-ao'],
    [264, 'th-rere-ao', 'th-tetua-na-hia', 'Teriʻi-te-miro', 'Rere-ao (daughter of Rere-ao)'],
    [264, 'th-te-iho-aroaro', 'Tetua-nui of Porapora', 'Tehea-tua', 'Puni (son of Te-iho-tu-mata-aroaro)'],
    [264, 'th-te-iho-aroaro', 'Toʻi-tua', 'Haʻapoua'],
    [264, 'Teriʻi-te-miro', 'Te-roro Vai-hau-mau-rua', 'Ma-te-ha (son of Teriʻi-te-miro)'],
    [264, 'Teriʻi-te-miro', 'Tu-po-a-ua of Porapora', 'Tavai-ariʻi-te-manu-te-uia', 'Horoi (son of Teriʻi-te-miro)'],
    [264, 'Teriʻi-te-miro', 'Te-tope', 'Uru-a-tu'],
    [264, 'Uru-a-tu', 'Tara-taero'],
    [264, 'Uru-a-tu', 'Teriʻi-iti', 'Rere-ao (daughter of Uru-a-tu)', 'Teriʻi-maeva-rua', 'Pere-ra', 'Tu-tahe', 'Mati-ro', 'Puruhi', 'Te-roro']
  ];

  var branchIds = new Map();
  function familyPerson(name) {
    if (name.startsWith('th-')) return name;
    if (!branchIds.has(name)) {
      var id = 'th-henry-' + (branchIds.size + 1);
      branchIds.set(name, id);
      nodes.push(P(id, name, 'society'));
    }
    return branchIds.get(name);
  }
  function addHenryEdge(from, to, type, page) {
    if (edges.some(function (edge) {
      return edge.from === from && edge.to === to && edge.type === type && edge.layer === H;
    })) return;
    edges.push(E(from, to, type, H, 'p. ' + page + ', Platt genealogy'));
  }
  households.forEach(function (household) {
    var page = household[0];
    var parent = familyPerson(household[1]);
    var spouse = household[2] && familyPerson(household[2]);
    if (spouse) addHenryEdge(parent, spouse, 'marriage', page);
    household.slice(3).forEach(function (name) {
      var child = familyPerson(name);
      addHenryEdge(parent, child, 'parent', page);
      if (spouse) addHenryEdge(spouse, child, 'parent', page);
    });
  });

  // Mitchell's numbered list tracks rulers. Henry's numbered entries track families.
  var rulers = [
    'th-te-fatu', 'th-maro-te-tini', 'th-puni', 'th-tu', 'th-mehao', 'th-te-varua',
    'th-te-rupe', 'th-te-upoo-huri-tua', 'th-oro', 'Tukoa (Mitchell’s ruler list)',
    'th-pua-rai', 'th-te-iva', 'th-terii-taumi-hau', 'th-te-iho-nevaneva',
    'th-rere-ao', 'th-te-iho-aroaro'
  ].map(familyPerson);
  rulers.slice(1, 14).forEach(function (id, index) {
    edges.push(E(rulers[index], id, 'succession', M, 'p. 14, Porapora ruler list #' + (index + 1) + '–' + (index + 2), {
      note: 'Consecutive in Mitchell’s ruler list. Henry records the genealogy using separate family numbering.'
    }));
  });

  var hewahewa = [
  {
    "number": 2,
    "name": "Huanuikalalailai (Huatere)",
    "id": "hi-huanuikalalailai"
  },
  {
    "number": 3,
    "name": "Kuheailani",
    "id": "hi-kuheailani"
  },
  {
    "number": 4,
    "name": "Haka Lanileo",
    "id": "hewahewa-4"
  },
  {
    "number": 5,
    "name": "Kana",
    "id": "hewahewa-5"
  },
  {
    "number": 6,
    "name": "Kanapooilo",
    "id": "hewahewa-6"
  },
  {
    "number": 7,
    "name": "Kaauia",
    "id": "hewahewa-7"
  },
  {
    "number": 8,
    "name": "Kuhaimoana",
    "id": "hewahewa-8"
  },
  {
    "number": 9,
    "name": "Kukahahaula",
    "id": "hewahewa-9"
  },
  {
    "number": 10,
    "name": "Lanakukohahauula",
    "id": "hewahewa-10"
  },
  {
    "number": 11,
    "name": "Lulanalomakukahahauula",
    "id": "hewahewa-11"
  },
  {
    "number": 12,
    "name": "Pae a molemole",
    "id": "hewahewa-12"
  },
  {
    "number": 13,
    "name": "Ula a molemole",
    "id": "hewahewa-13"
  },
  {
    "number": 14,
    "name": "Kaialii a molemole",
    "id": "hewahewa-14"
  },
  {
    "number": 15,
    "name": "Ulupo a Pae",
    "id": "hewahewa-15"
  },
  {
    "number": 16,
    "name": "Haea Pae",
    "id": "hewahewa-16"
  },
  {
    "number": 17,
    "name": "Pae a Hae",
    "id": "hewahewa-17"
  },
  {
    "number": 18,
    "name": "Liloa",
    "id": "hi-liloa"
  },
  {
    "number": 19,
    "name": "Umi a Liloa",
    "id": "hi-umi"
  },
  {
    "number": 20,
    "name": "Keawenui a Umi",
    "id": "hi-keawenui"
  },
  {
    "number": 21,
    "name": "Umi O Kalani",
    "id": "hewahewa-21"
  },
  {
    "number": 22,
    "name": "Hoolaaikaiwi",
    "id": "hewahewa-22"
  },
  {
    "number": 23,
    "name": "Hiku Kanaloa Uoo",
    "id": "hewahewa-23"
  },
  {
    "number": 24,
    "name": "Mahi O palea",
    "id": "hewahewa-24"
  },
  {
    "number": 25,
    "name": "Mahi O loli",
    "id": "hewahewa-25"
  },
  {
    "number": 26,
    "name": "Kaohuku (W) Holoae",
    "id": "hewahewa-26"
  },
  {
    "number": 27,
    "name": "Pailili",
    "id": "hewahewa-27"
  },
  {
    "number": 28,
    "name": "Puou",
    "id": "hewahewa-28"
  },
  {
    "number": 29,
    "name": "Kapele",
    "id": "hewahewa-29"
  },
  {
    "number": 30,
    "name": "Hewahewa",
    "id": "hi-hewahewa"
  }
];
  hewahewa.forEach(function (entry, index) {
    var existing = nodes.find(function (node) { return node.id === entry.id; });
    if (!existing) nodes.push(P(entry.id, entry.name, 'hawaii'));
    if (index) {
      var prior = hewahewa[index - 1];
      edges.push(E(prior.id, entry.id, 'recorded-sequence', M, 'p. 14, Ko Umi O Kalani Puka Ana #'+prior.number+'–'+entry.number, {
        note: 'Consecutive entries in Mitchell’s published descent line. The newspaper omits spouses and children.'
      }));
    }
  });

  window.LKP_POLYNESIA_GRAPH = {
    hewahewa: hewahewa,
    nodes: nodes,
    edges: edges,
    edgeTypes: {
      'recorded-sequence':   { label: 'Consecutive published genealogy entries', dash: '' },
      'parent':              { label: 'Parent → child (stated)',          dash: '' },
      'descent':             { label: 'Descent; generations omitted',     dash: '2 4' },
      'marriage':            { label: 'Marriage',                         dash: '' },
      'sibling':             { label: 'Siblings',                         dash: '' },
      'succession':          { label: 'Political succession',             dash: '6 3' },
      'priestly-succession': { label: 'Priestly succession',              dash: '6 3' },
      'installs-ruler':      { label: 'Priest installs ruler',            dash: '6 3' },
      'usurps':              { label: 'Usurpation',                       dash: '1 3' },
      'allied-in':           { label: 'Acted together',                   dash: '1 3' },
      'proposed-identity':   { label: 'Proposed identification (same person?)', dash: '8 4 2 4' }
    }
  };
})();
