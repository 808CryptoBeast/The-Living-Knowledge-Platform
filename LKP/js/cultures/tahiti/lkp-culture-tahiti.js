/* LKP Culture — Tahiti & the Society Islands (Te Mau Fenua Tōtaiete)
   Lesson ids use the 'th-' prefix. Each island keeps its own name and
   identity: Tahiti, Moʻorea, Raʻiatea, Tahaʻa, Huahine, Porapora and Maupiti
   are never treated as interchangeable.
   Historical claims link to LKP_EVIDENCE_CLAIMS (LKP/js/knowledge/). */
(window._LKP_CULTURES = window._LKP_CULTURES || []).push({
  id: 'tahiti',
  name: 'Tahiti & the Society Islands',
  emoji: '🛶',
  tagline: 'Ta‘aroa, Marae, Ari‘i & the Voyaging Heart of Eastern Polynesia',
  theme: 'lagoon',
  status: 'live',
  intro: 'The Society Islands (the Windward group of Tahiti and Moʻorea, and the Leeward group of Raʻiatea, Tahaʻa, Huahine, Porapora and Maupiti) sit near the centre of the eastern Polynesian world. Raʻiatea, anciently Havaiʻi, held Taputapuātea, a marae remembered across Polynesia. These lessons follow Taʻaroa’s creation, papa tupuna (genealogy), ariʻi authority, marae, tapu and mana, voyaging, language and land, and the long relationship with Hawaiʻi. Each step separates what the sources record from what researchers propose.',
  modules: [
    { id: 'tahiti-origins', title: 'Origins, Creation & Genealogy', emoji: '🐚',
      desc: 'Taʻaroa in his shell, and the genealogies that tie chiefs to land, marae and the wider Polynesian world.', lessons: [] },
    { id: 'tahiti-authority', title: 'Ariʻi, Marae, Tapu & Mana', emoji: '🗿',
      desc: 'Chiefly rank, sacred architecture and religious authority across the Society Islands.', lessons: [] },
    { id: 'tahiti-ocean', title: 'Ocean, Language & Land', emoji: '🌊',
      desc: 'Voyaging knowledge, the reo, and the ecological knowledge of high islands and lagoons.', lessons: [] },
    { id: 'tahiti-hawaii', title: 'Hawaiʻi & the Society Islands', emoji: '🔗',
      desc: 'Ancestral connections, Pāʻao and Pili, and living Tahitian culture today.', lessons: [] }
  ]
});

(function addTahitiLessons() {
  var culture = window._LKP_CULTURES.find(function (c) { return c.id === 'tahiti'; });
  function mod(id) { return culture.modules.find(function (m) { return m.id === id; }); }
  var HENRY = { ref: 'henry-1928', label: 'Teuira Henry, Ancient Tahiti (Bishop Museum Bulletin 48, 1928)', url: 'https://archive.org/details/30081001140304', sourceType: 'recorded genealogy', sourceConfidence: 'passage verified' };
  window._LKP_TAHITI = { mod: mod, HENRY: HENRY };
})();
