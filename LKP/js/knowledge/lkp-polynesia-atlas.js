/* ═══════════════════════════════════════════════════════════════════════════
   LKP POLYNESIAN ATLAS DATA — places, voyages, timeline
   File: LKP/js/knowledge/lkp-polynesia-atlas.js

   Voyage `kind` distinguishes the evidence for a route:
     'documented'      — written record by participants (e.g. ship logs)
     'oral-tradition'  — preserved in moʻolelo / genealogy; route not fixed
     'proposed'        — a researcher's reconstruction of where a tradition went
     'modern'          — a modern experimental voyage
   Coordinates are approximate island/site centres for display only.
   Sacred sites are shown as points, with no interior detail.
═══════════════════════════════════════════════════════════════════════════ */
(function registerPolynesiaAtlas() {
  'use strict';

  var places = [
    { id: 'porapora', name: 'Porapora (Bora Bora)', ancient: 'Vavau', lat: -16.50, lon: -151.74, group: 'society', src: 'henry-1928 p. 102' },
    { id: 'huahine', name: 'Huahine', lat: -16.73, lon: -151.00, group: 'society' },
    { id: 'raiatea', name: 'Raʻiatea', ancient: 'Havaiʻi', lat: -16.83, lon: -151.43, group: 'society', src: 'henry-1928 p. 95' },
    { id: 'taputapuatea', name: 'Taputapuātea marae, ʻŌpoa', lat: -16.84, lon: -151.36, group: 'society', sacred: true, src: 'henry-1928 pp. 119–121; unesco-taputapuatea' },
    { id: 'tahaa', name: 'Tahaʻa', ancient: 'ʻUporu', lat: -16.62, lon: -151.50, group: 'society', src: 'henry-1928 p. 98' },
    { id: 'maupiti', name: 'Maupiti (Maurua)', lat: -16.44, lon: -152.25, group: 'society' },
    { id: 'moorea', name: 'Moʻorea', lat: -17.53, lon: -149.83, group: 'society' },
    { id: 'tahiti', name: 'Tahiti', lat: -17.65, lon: -149.43, group: 'society' },
    { id: 'hawaii-island', name: 'Hawaiʻi Island', lat: 19.60, lon: -155.50, group: 'hawaii' },
    { id: 'mookini', name: 'Moʻokini heiau, Kohala', lat: 20.26, lon: -155.88, group: 'hawaii', sacred: true, src: 'fornander-1880 vol. II p. 36' },
    { id: 'wahaula', name: 'Wahaʻula heiau, Puna', lat: 19.33, lon: -155.00, group: 'hawaii', sacred: true, src: 'fornander-1880 vol. II p. 35' },
    { id: 'kapua', name: 'Kapua, Kona', lat: 19.15, lon: -155.88, group: 'hawaii', src: 'malo-emerson-1903 ch. IV §11' },
    { id: 'kailua', name: 'Kailua, Kona', lat: 19.64, lon: -155.99, group: 'hawaii', src: 'malo-emerson-1903 ch. XI §10' },
    { id: 'kealaikahiki', name: 'Ke-ala-i-kahiki, Kahoʻolawe', lat: 20.55, lon: -156.70, group: 'hawaii', src: 'malo-emerson-1903 ch. IV §15' },
    { id: 'aotearoa', name: 'Aotearoa', lat: -38.0, lon: 176.0, group: 'aotearoa' },
    { id: 'upolu-samoa', name: 'ʻUpolu (Sāmoa)', lat: -13.90, lon: -171.75, group: 'west' },
    { id: 'vavau-tonga', name: 'Vavaʻu (Tonga)', lat: -18.65, lon: -173.98, group: 'west' }
  ];

  var voyages = [
    { id: 'v-paao-trad', kind: 'oral-tradition', from: 'tahiti', to: 'hawaii-island', label: 'Pāʻao and Makua-kaumana from Kahiki',
      note: 'Malo gives the origin only as Kahiki (ch. IV §8). The origin point shown is schematic.', src: 'malo-emerson-1903' },
    { id: 'v-pili-trad', kind: 'oral-tradition', from: 'tahiti', to: 'hawaii-island', label: 'Pili’s voyage on Ka-nalo-a-mu-ia',
      note: 'Escorted by ʻōpelu and aku (ch. IV §11–12).', src: 'malo-emerson-1903' },
    { id: 'v-paao-mitchell', kind: 'proposed', from: 'porapora', to: 'mookini', label: 'Mitchell: Porapora (Vavau) → Kohala',
      note: 'Mitchell’s reconstruction, c. 936 CE by his generation count.', src: 'mitchell-1988', claim: 'paao-homeland' },
    { id: 'v-paao-fornander', kind: 'proposed', from: 'upolu-samoa', to: 'wahaula', label: 'Fornander: ʻUpolu (Sāmoa) → Puna',
      note: 'Fornander’s reading of Kamakau’s “Upolo”.', src: 'fornander-1880', claim: 'paao-homeland' },
    { id: 'v-kila', kind: 'oral-tradition', from: 'kealaikahiki', to: 'tahiti', label: 'Kila sails to Kahiki and returns with Laʻamaikahiki',
      note: 'Departure from Kahoʻolawe’s western point, hence Ke-ala-i-kahiki (ch. IV §15–16).', src: 'malo-emerson-1903' },
    { id: 'v-cook', kind: 'documented', from: 'raiatea', to: 'hawaii-island', label: 'Cook’s ships leave the leeward Society Islands, 8 Dec. 1777',
      note: 'Henry p. 24 notes that Tahitian folklore called the Hawaiian group “Havaiʻi-a”.', src: 'henry-1928' },
    { id: 'v-hokulea-1976', kind: 'modern', from: 'hawaii-island', to: 'tahiti', label: 'Hōkūleʻa’s first voyage to Tahiti, 1976',
      note: 'Modern experimental voyage. Departure point simplified. Source record pending in the evidence registry.', src: '' }
  ];

  /* Dates of the period before written records are shown as RANGES with the
     method that produced them. They are never collapsed to one number. */
  var timeline = [
    { id: 't-settle-society', label: 'Settlement of the Society Islands', era: 'settlement',
      readings: [{ range: [1025, 1120], basis: 'Radiocarbon model', src: 'wilmshurst-2011' }] },
    { id: 't-settle-hawaii', label: 'Settlement of Hawaiʻi', era: 'settlement',
      readings: [
        { range: [940, 1130], basis: 'Bayesian paleo-environmental model (95%)', src: 'athens-2014' },
        { range: [1190, 1290], basis: 'Radiocarbon model', src: 'wilmshurst-2011' }
      ] },
    { id: 't-wakea', label: 'Wākea, Papa and Hoʻohōkūkalani; traditions of the ʻai kapu origin', era: 'ancestral',
      readings: [{ range: null, basis: 'Genealogical era; not datable by these sources', src: 'malo-emerson-1903' }], claim: 'ai-kapu-origin' },
    { id: 't-paao', label: 'Pāʻao arrives; Pili installed', era: 'paao',
      readings: [
        { range: [936, 936], basis: 'Mitchell’s published estimate; 1837 − 30 × 30 gives 937', src: 'mitchell-1988' },
        { range: null, basis: 'Fornander: 21–27 generations before c. 1880, no fixed year length', src: 'fornander-1880' },
        { range: null, basis: 'Kawaharada: last voyagers perhaps 14th century', src: 'kawaharada-1999' }
      ], claim: 'paao-arrival-date' },
    { id: 't-umi', label: 'Līloa and ʻUmi-a-Līloa', era: 'chiefdoms',
      readings: [{ range: null, basis: 'Generations 18–19 in Mitchell’s list; no calendar date given', src: 'mitchell-1988' }] },
    { id: 't-contact', label: 'Cook’s ships reach Hawaiʻi from the Society Islands', era: 'contact',
      readings: [{ range: [1777, 1778], basis: 'Documented voyage: left the Society Islands 8 Dec. 1777 (Henry p. 24); reached Hawaiʻi early 1778', src: 'henry-1928' }] },
    { id: 't-ai-noa', label: 'ʻAi Noa: the eating kapu ends', era: 'ai-noa',
      readings: [
        { range: [1819, 1819], basis: 'Malo: 3 or 4 October 1819, Kailua', src: 'malo-emerson-1903' },
        { range: [1820, 1820], basis: 'Fornander: tabus abrogated 1820 (Wahaʻula destroyed)', src: 'fornander-1880' }
      ], claim: 'ai-noa-date' },
    { id: 't-hewahewa', label: 'Death of Hewahewa', era: 'ai-noa',
      readings: [{ range: [1837, 1837], basis: 'Mitchell’s calculation anchor', src: 'mitchell-1988' }] }
  ];

  window.LKP_POLYNESIA_ATLAS = { places: places, voyages: voyages, timeline: timeline };
})();
