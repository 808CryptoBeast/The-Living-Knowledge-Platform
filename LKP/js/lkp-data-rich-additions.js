/* ═══════════════════════════════════════════════════════════════════════════
   LKP RICH LESSON ENRICHMENTS — ADDITIVE PATCH
   File: LKP/js/lkp-data-rich-additions.js

   Load order:
   1. js/lkp-data.js
   2. js/lkp-data-rich-additions.js
   3. js/lkp-rewards.js
   4. js/lkp-lessons.js

   Adds:
   - Optional metadata fields: mana, xp, sceneType, concepts, sources, related
   - Keiki / kidVersion data for Scholar ↔ Keiki mode
   - Reflection prompts, activity cards, timelines, comparison blocks
   - New deeper lessons without replacing existing lesson content
═══════════════════════════════════════════════════════════════════════════ */

(function enrichLkpLessonsWithoutReplacingExistingContent() {
  'use strict';

  if (
    typeof CULTURALVERSE_DATA === 'undefined' ||
    !CULTURALVERSE_DATA ||
    !Array.isArray(CULTURALVERSE_DATA.cultures)
  ) {
    console.warn('[LKP Data] Rich lesson enrichment skipped: CULTURALVERSE_DATA missing.');
    return;
  }

  function findCulture(id) {
    return CULTURALVERSE_DATA.cultures.find(culture => culture.id === id) || null;
  }

  function findModule(cultureId, moduleId) {
    const culture = findCulture(cultureId);
    if (!culture) return null;

    culture.modules = Array.isArray(culture.modules) ? culture.modules : [];
    return culture.modules.find(module => module.id === moduleId) || null;
  }

  function ensureModule(cultureId, moduleData) {
    const culture = findCulture(cultureId);
    if (!culture) return null;

    culture.modules = Array.isArray(culture.modules) ? culture.modules : [];

    let module = culture.modules.find(item => item.id === moduleData.id);

    if (!module) {
      module = {
        id: moduleData.id,
        title: moduleData.title || 'Untitled Module',
        emoji: moduleData.emoji || culture.emoji || '✦',
        desc: moduleData.desc || '',
        lessons: []
      };

      culture.modules.push(module);
    }

    module.lessons = Array.isArray(module.lessons) ? module.lessons : [];
    return module;
  }

  function findLesson(id) {
    for (const culture of CULTURALVERSE_DATA.cultures) {
      for (const module of culture.modules || []) {
        for (const lesson of module.lessons || []) {
          if (lesson.id === id) return lesson;
        }
      }
    }

    return null;
  }

  function upsertLesson(cultureId, moduleId, lessonData) {
    const module = findModule(cultureId, moduleId);
    if (!module) return;

    module.lessons = Array.isArray(module.lessons) ? module.lessons : [];

    const existing = module.lessons.find(lesson => lesson.id === lessonData.id);

    if (existing) {
      Object.assign(existing, {
        ...lessonData,
        content: existing.content || lessonData.content || ''
      });
      return;
    }

    module.lessons.push(lessonData);
  }

  function appendContentOnce(lesson, marker, html) {
    if (!lesson || !html) return;

    lesson.content = String(lesson.content || '');

    if (lesson.content.includes(marker)) return;

    lesson.content += `\n\n<!-- ${marker} -->\n${html.trim()}\n`;
  }

  function enrichLesson(id, data) {
    const lesson = findLesson(id);
    if (!lesson) return;

    const additions = data.additions || '';
    const marker = `LKP-RICH:${id}`;

    Object.assign(lesson, {
      mana: data.mana ?? lesson.mana ?? 10,
      xp: data.xp ?? lesson.xp ?? 25,
      sceneType: data.sceneType || lesson.sceneType || lesson.heroScene?.type || undefined,
      concepts: data.concepts || lesson.concepts || [],
      sources: data.sources || lesson.sources || [],
      related: data.related || lesson.related || [],
      connections: data.connections || lesson.connections || [],
      kidVersion: data.kidVersion || lesson.kidVersion || lesson.keikiVersion || undefined
    });

    // KM·01 structure is now authored directly in base data.
    if (additions && id !== 'km-kumulipo') {
      appendContentOnce(lesson, marker, additions);
    }
  }

  const SOURCE_SETS = {
    kanakaCore: [
      {
        label: 'Queen Liliʻuokalani — The Kumulipo',
        note: 'Primary Hawaiian-language/English translation tradition for the Kumulipo.',
        sourceType: 'primary text',
        sourceConfidence: 'high confidence'
      },
      {
        label: 'Samuel M. Kamakau — Ruling Chiefs of Hawaii',
        note: 'Historical Hawaiian accounts and aliʻi genealogical context.',
        sourceType: 'historical chronicle',
        sourceConfidence: 'high confidence'
      },
      {
        label: 'Mary Kawena Pukui — Hawaiian Dictionary / ʻŌlelo resources',
        note: 'Language and cultural meaning reference.',
        sourceType: 'language reference',
        sourceConfidence: 'high confidence'
      }
    ],
    wayfinding: [
      {
        label: 'Polynesian Voyaging Society — Hōkūleʻa and Mālama Honua materials',
        note: 'Modern voyaging revival, navigation education, and wayfinding context.'
      },
      {
        label: 'Nainoa Thompson / Mau Piailug navigation teachings',
        note: 'Star compass, ocean swell reading, and non-instrument navigation.'
      }
    ],
    ecology: [
      {
        label: 'Native Hawaiian ahupuaʻa and ʻāina-based resource management studies',
        note: 'Watershed governance, food systems, and ecological design.'
      },
      {
        label: 'Loko iʻa and loʻi kalo restoration resources',
        note: 'Fishpond, taro, and community food sovereignty work.'
      }
    ],
    kemetCore: [
      {
        label: 'Pyramid Texts and Coffin Texts',
        note: 'Primary ritual and cosmological source material from ancient Kemet.',
        sourceType: 'primary text',
        sourceConfidence: 'high confidence'
      },
      {
        label: 'Memphite Theology / Shabaka Stone tradition',
        note: 'Creation through heart, tongue, speech, and Ptah.',
        sourceType: 'inscription tradition',
        sourceConfidence: 'high confidence'
      },
      {
        label: 'Egyptian wisdom literature and Maʻat texts',
        note: 'Ethics, governance, order, and proper conduct.',
        sourceType: 'wisdom literature',
        sourceConfidence: 'high confidence'
      }
    ],
    dogonCore: [
      {
        label: 'Marcel Griaule and Germaine Dieterlen — Dogon cosmological accounts',
        note: 'Major published witness for Amma, Po, Nommo, and Sirius-related teachings; important but mediated through outsider fieldwork.',
        sourceType: 'ethnographic source',
        sourceConfidence: 'important but debated'
      },
      {
        label: 'Walter van Beek — later Dogon Sirius reassessment',
        note: 'Critical restudy questioning parts of the famous Sirius claims and helping frame the material responsibly.',
        sourceType: 'scholarly critique',
        sourceConfidence: 'debate-aware'
      },
      {
        label: 'Dogon oral tradition and initiated knowledge contexts',
        note: 'Living cultural knowledge must not be reduced to spectacle or detached from protocol.',
        sourceType: 'oral knowledge context',
        sourceConfidence: 'requires care'
      }
    ],
    vedicCore: [
      {
        label: 'Rigveda 10.129 — Nāsadīya Sūkta',
        note: 'Primary Vedic creation hymn asking what existed before being/non-being and whether even the highest knower knows creation fully.',
        sourceType: 'primary hymn',
        sourceConfidence: 'high confidence'
      },
      {
        label: 'Rigveda 10.121 — Hiraṇyagarbha Sūkta',
        note: 'Primary hymn of the Golden Embryo/Womb, a key creation image in Vedic cosmology.',
        sourceType: 'primary hymn',
        sourceConfidence: 'high confidence'
      },
      {
        label: 'Purusha Sūkta and later Purāṇic cosmology',
        note: 'Useful for cosmic body, yuga, kalpa, and cyclical time, while requiring distinction between Vedic and later Hindu layers.',
        sourceType: 'textual tradition',
        sourceConfidence: 'layered tradition'
      }
    ],
    dreamtimeCore: [
      {
        label: 'AIATSIS guidance on Songlines, Dreaming, and Country',
        note: 'Terminology and cultural protocol guidance for Aboriginal and Torres Strait Islander knowledge contexts.',
        sourceType: 'Indigenous knowledge guidance',
        sourceConfidence: 'high confidence'
      },
      {
        label: 'Aboriginal and Torres Strait Islander astronomy scholarship',
        note: 'Research on sky knowledge, seasonal calendars, navigation, and cultural astronomy across distinct Nations.',
        sourceType: 'scholarly synthesis',
        sourceConfidence: 'context-based'
      },
      {
        label: 'Community-specific custodial knowledge',
        note: 'Dreaming and Songline knowledge is place-based and often restricted; public summaries must not replace custodial authority.',
        sourceType: 'protocol boundary',
        sourceConfidence: 'requires care'
      }
    ],
    maoriCore: [
      {
        label: 'Te Ara / Māori creation and whakapapa resources',
        note: 'Public reference for Te Kore, Te Pō, Ranginui, Papatūānuku, atua, and creation traditions.',
        sourceType: 'public cultural reference',
        sourceConfidence: 'context-based'
      },
      {
        label: 'Māori Marsden and mātauranga Māori scholarship',
        note: 'Useful for whakapapa, Te Ao Māori, and relational knowledge frameworks.',
        sourceType: 'Indigenous scholarship',
        sourceConfidence: 'high confidence'
      },
      {
        label: 'Iwi-specific oral histories and tikanga',
        note: 'Māori knowledge is place, iwi, hapū, and whānau grounded; public summaries are not substitutes for custodial authority.',
        sourceType: 'protocol boundary',
        sourceConfidence: 'requires care'
      }
    ],
    yorubaCore: [
      {
        label: 'Ifá literary corpus and Yoruba oral traditions',
        note: 'Primary living source context for Odù, Òrìṣà, Orí, Èṣù, àṣẹ, and ethical interpretation.',
        sourceType: 'oral/literary corpus',
        sourceConfidence: 'living tradition'
      },
      {
        label: 'Yoruba religion and Ilé-Ifẹ̀ scholarship',
        note: 'Historical and cultural context for creation accounts, sacred kingship, and ritual centers.',
        sourceType: 'scholarly synthesis',
        sourceConfidence: 'context-based'
      },
      {
        label: 'Community-specific priestly and lineage knowledge',
        note: 'Òrìṣà and Ifá knowledge is living and often lineage-specific; avoid flattening diverse tellings.',
        sourceType: 'protocol boundary',
        sourceConfidence: 'requires care'
      }
    ],
    chineseCore: [
      {
        label: 'Daodejing and classical Daoist texts',
        note: 'Primary textual frame for Dao, naming, non-forcing action, and return.',
        sourceType: 'primary text',
        sourceConfidence: 'high confidence'
      },
      {
        label: 'Yijing, correlative cosmology, and classical Chinese medicine',
        note: 'Context for yin-yang, Five Phases, change, pattern, and relational diagnosis.',
        sourceType: 'classical tradition',
        sourceConfidence: 'layered tradition'
      },
      {
        label: 'Chinese mythic traditions of Pangu and Nüwa',
        note: 'Mythic creation and repair accounts preserved in later textual and oral traditions.',
        sourceType: 'mythic tradition',
        sourceConfidence: 'context-based'
      }
    ],
    bridge: [
      {
        label: 'Cross-cultural cosmology comparison notes',
        note: 'Used for comparing pattern, not claiming identical origin.',
        sourceType: 'comparative synthesis',
        sourceConfidence: 'context-based'
      },
      {
        label: 'Living knowledge methodology',
        note: 'Treats traditions as knowledge systems carried by people, not decorative mythology.',
        sourceType: 'methodological framework',
        sourceConfidence: 'context-based'
      }
    ]
  };

  const ENRICHMENTS = {
    'km-kumulipo': {
      mana: 18,
      xp: 48,
      sceneType: 'creation',
      concepts: ['Pō', 'Ao', 'Koʻa', 'Moʻokūʻauhau', 'Kumulipo Wā 1–16', 'Sacred darkness', 'Emergence', 'Kinship ecology', 'Stewardship'],
      sources: SOURCE_SETS.kanakaCore,
      related: ['km-wakea', 'ke-nun', 'bridge-darkness', 'bridge-genealogy-ecology', 'br-cosmology-evolution', 'vd-nasadiya', 'dt-songlines-intro'],
      connections: [
        {
          cultureId: 'kemet',
          lessonId: 'ke-nun',
          axis: 'Cosmology',
          note: 'Compare Pō and Nun as generative source frameworks.'
        },
        {
          cultureId: 'bridge',
          lessonId: 'bridge-darkness',
          axis: 'Bridge',
          note: 'Use the bridge lens to compare pattern without collapsing difference.'
        },
        {
          cultureId: 'bridge',
          lessonId: 'br-cosmology-evolution',
          axis: 'Epistemology',
          note: 'Connect the 16 wā emergence sequence to bridge lessons on evolution and cosmology while preserving Hawaiian sovereignty.'
        },
        {
          cultureId: 'vedic',
          lessonId: 'vd-nasadiya',
          axis: 'Philosophy',
          note: 'Read dark generative beginning motifs in dialogue with Nasadiya questions about origin.'
        },
        {
          cultureId: 'dreamtime',
          lessonId: 'dt-songlines-intro',
          axis: 'Future Thread',
          note: 'Relate chant-memory and place-memory as living cartographies of relation.'
        }
      ],
      kidVersion: {
        summary: 'The Kumulipo teaches that life begins in deep darkness, water, heat, and relationship. It connects coral, sea life, land life, people, chiefs, and the cosmos into one family story.',
        bigIdeas: [
          'Darkness can be a sacred beginning, not something bad.',
          'People are related to the ocean, coral, plants, animals, and stars.',
          'Genealogy can be a way to remember how all life is connected.'
        ],
        vocabulary: [
          { term: 'Kumulipo', meaning: 'A Hawaiian creation chant and genealogy of life.' },
          { term: 'Pō', meaning: 'Deep darkness, night, source, and sacred beginning.' },
          { term: 'Wā', meaning: 'A period, epoch, time, or space in the chant.' }
        ],
        activity: 'Draw a spiral. At the center write Pō. Around it draw coral, sea creatures, plants, animals, people, and stars to show life unfolding.',
        reflection: [
          'Why might darkness be a beginning instead of an ending?',
          'What living thing do you feel most connected to?',
          'How can genealogy teach responsibility?'
        ]
      },
      additions: `
<reflect>
What does the Kumulipo teach about darkness as source rather than emptiness?
How does genealogy become a form of ecological memory?
What responsibility comes from knowing that human life is connected to coral, sea, plants, animals, and sky?
</reflect>

<timeline>
Early 18th century::Traditional chiefly composition and transmission context associated with Kalaninuiamamao
19th century::King Kalākaua preserves the chant in writing
1897::Queen Liliʻuokalani publishes her English translation while imprisoned after the overthrow
20th century onward::The Kumulipo continues to be studied as genealogy, cosmology, ecological memory, and living Hawaiian knowledge
</timeline>

<activity>
Build a relationship map from Pō to coral, from coral to sea life, from sea life to land, and from land to people. The goal is not to draw a family tree only for humans, but to show how the chant frames life itself as kinship.
</activity>

<teacher-note>
A strong teaching move is to ask learners to compare a standard Western timeline of evolution with the Kumulipo's sequence of unfolding life, while also reminding them that the Kumulipo is not reducible to modern biology. It is a sacred Hawaiian knowledge system with its own integrity.
</teacher-note>

<historian-note>
The Kumulipo was also used in aliʻi contexts to affirm chiefly genealogy and authority. That political use matters, but it should not be mistaken for the whole purpose of the chant. Its deeper function preserves cosmology, kinship, ecological relationship, sacred order, and cultural memory.
</historian-note>

<h4>Kumulipo Wā 1–16 Teaching Map (ʻŌlelo + English)</h4>
<p>This guide offers a teaching map of all 16 wā with practical English meaning alongside Hawaiian naming. It is a study companion, not a replacement for full chant recitation and line-level translation traditions.</p>

<ul>
<li><strong>Wā 1 — Wā o ke Koʻa (Era of Coral)</strong> · First life in deep pō: coral and earliest sea forms. <em>English lens:</em> life begins in oceanic darkness.</li>
<li><strong>Wā 2 — Wā o nā Mea o ke Kai (Era of Sea Creatures)</strong> · Marine multiplicity expands. <em>English lens:</em> diversification of aquatic life.</li>
<li><strong>Wā 3 — Wā o nā Limu a me nā Mea Ulu o ke Kai (Sea Plants and Growth)</strong> · Algae and marine growth systems. <em>English lens:</em> ecological foundations and food webs.</li>
<li><strong>Wā 4 — Wā o nā Mea Kolo a me nā Mea Pēlā (Creeping and Small Forms)</strong> · Transitional and interlinked species. <em>English lens:</em> complexity through relation.</li>
<li><strong>Wā 5 — Wā o nā Iʻa Nui (Larger Sea Beings)</strong> · Expanded marine orders and paired emergence. <em>English lens:</em> patterned increase in scale.</li>
<li><strong>Wā 6 — Wā o nā Manu Kai a me nā Mea Pēlā (Sea Birds and Boundary Crossers)</strong> · Life crossing air-water thresholds. <em>English lens:</em> new ecological niches.</li>
<li><strong>Wā 7 — Wā o nā Mea Ulu o ka ʻĀina (Land Growth)</strong> · Plant worlds of land become central. <em>English lens:</em> terrestrial systems stabilize.</li>
<li><strong>Wā 8 — Wā o nā Holoholona o ka ʻĀina (Land Animals)</strong> · Land life matures in layered relations. <em>English lens:</em> increasing terrestrial complexity.</li>
<li><strong>Wā 9 — Wā o ka Huli i ke Ao (Turning Toward Light)</strong> · Transition from deep pō toward ao. <em>English lens:</em> cosmological threshold and emergence.</li>
<li><strong>Wā 10 — Wā o nā Kūpuna Akua (Ancestral Divine Genealogies)</strong> · Sacred genealogical ordering. <em>English lens:</em> cosmos expressed through lineage.</li>
<li><strong>Wā 11 — Wā o nā Hanauna Kiʻekiʻe (High Genealogical Lines)</strong> · Intensified chiefly/ancestral sequencing. <em>English lens:</em> social order linked to cosmic order.</li>
<li><strong>Wā 12 — Wā o nā Pili Aliʻi (Chiefly Relational Lines)</strong> · Governance and genealogy intertwine. <em>English lens:</em> authority as inherited kuleana.</li>
<li><strong>Wā 13 — Wā o ka Hānau Moʻokūʻauhau (Genealogical Birth Lines)</strong> · Human lines in sacred continuity. <em>English lens:</em> humans placed inside, not outside, creation.</li>
<li><strong>Wā 14 — Wā o ka Hoʻonui Hanauna (Expansion of Descendant Lines)</strong> · Social worlds widen through kinship. <em>English lens:</em> peoplehood as ecological relationship.</li>
<li><strong>Wā 15 — Wā o ke Kauoha a me ke Kuleana (Charge and Responsibility)</strong> · Lineage carries ethical obligation. <em>English lens:</em> memory becomes duty.</li>
<li><strong>Wā 16 — Wā o ke Ao Kanaka (Human Realm in Light)</strong> · Genealogy culminates in living responsibility. <em>English lens:</em> to be human is to steward relations across land, sea, and sky.</li>
</ul>

<callout type="bridge"><strong>Many-level reading of the Kumulipo:</strong> (1) Genealogical: a sacred lineage text; (2) Ecological: life unfolds through relationship; (3) Political-historical: aliʻi legitimacy and kuleana; (4) Philosophical: darkness as fertile source; (5) Scientific dialogue: meaningful resonance with staged emergence, evolution, and early hot dense cosmology, while remaining a distinct Hawaiian knowledge system rather than a pre-modern physics manual.</callout>

<compare left="Scientific Conversation" right="Cultural Integrity">
Possible conversation points: staged emergence of complexity, oceanic origins of life, hot primordial conditions, non-linear relational systems (sometimes compared metaphorically with network, quantum, or string thinking). || Essential boundary: Kumulipo is not reducible to Big Bang theory, evolution, quantum mechanics, or string theory. It is a sovereign chant tradition with its own epistemology, language, protocol, and sacred authority.
</compare>

<activity>
Bridge exercise: create a four-column notebook page titled Wā, Hawaiian phrase/theme, English meaning, and multi-level interpretation (ecological, genealogical, philosophical, scientific dialogue). Fill all 16 wā and then link at least three entries to bridge lessons without collapsing distinct traditions.
</activity>

<h4>Richer Wā Cluster Dataset (Study Layer)</h4>
<p>Use this as a learning scaffold for deep study circles, annotation work, and chant dialogue sessions.</p>

<twocol left="Pō Cluster (Wā 1–8)" right="Ao Cluster (Wā 9–16)">
Primary movement: marine emergence, paired life forms, ecological relation, and staged complexity from sea toward land. Suggested annotations: oceanic birth, biodiversity emergence, relational duality, continuity of life systems.||Primary movement: transition to light, genealogical ordering, chiefly lines, and ethical kuleana. Suggested annotations: lineage and governance, memory as duty, human responsibility as stewardship.
</twocol>

<timeline>
Wā 1–2::Earliest marine emergence and diversification in deep Pō
Wā 3–4::Foundational growth systems and small life interrelations
Wā 5–6::Larger sea beings and cross-boundary life (sea-sky links)
Wā 7–8::Land plant and animal stabilization in relational order
Wā 9–12::Transition to Ao and sacred genealogical structuring
Wā 13–16::Human lineage, chiefly responsibility, and stewardship charge
</timeline>

<teacher-note>
For each wā, ask learners to produce a bilingual annotation card with: (1) ʻŌlelo phrase, (2) direct English meaning, (3) ecological reading, (4) genealogical reading, (5) ethical implication for today. This creates a richer data archive for class-led interpretation.
</teacher-note>

<reflect>
Which wā feels most urgent for the present ecological moment, and why?
How does bilingual study change the meaning you receive from each wā?
What changes when genealogy is understood as responsibility instead of status?
</reflect>
`
    },

    'km-wakea': {
      mana: 12,
      xp: 32,
      sceneType: 'balance',
      concepts: ['Wākea', 'Papahānaumoku', 'Hāloa', 'Kalo', 'Aloha ʻāina', 'Kinship ecology'],
      sources: SOURCE_SETS.kanakaCore,
      related: ['km-kumulipo', 'km-loikalo', 'km-ahupuaa'],
      kidVersion: {
        summary: 'This lesson teaches that sky, earth, islands, kalo, and people are family. Kalo is remembered as an elder sibling, so caring for kalo means caring for family.',
        bigIdeas: [
          'The land is not just property; it is family.',
          'Food can carry genealogy and responsibility.',
          'Caring for kalo teaches caring for people.'
        ],
        vocabulary: [
          { term: 'Wākea', meaning: 'Sky father, wide expanse.' },
          { term: 'Papahānaumoku', meaning: 'Earth mother, she who gives birth to islands.' },
          { term: 'Hāloa', meaning: 'Ancestral child connected to kalo and humanity.' }
        ],
        activity: 'Draw kalo as an older sibling. Around it draw the people, water, soil, and sun that help it live.',
        reflection: [
          'How would you treat food differently if it was your elder sibling?',
          'What does it mean to love land as family?'
        ]
      },
      additions: `
<reflect>
How does the story of Hāloa change the meaning of agriculture?
What does this genealogy teach about food sovereignty and family obligation?
How is aloha ʻāina different from simply liking beautiful places?
</reflect>

<compare left="Kalo as Crop" right="Kalo as Elder Sibling">
A crop is treated as a resource measured by yield, price, and production. || An elder sibling is treated through care, gratitude, relationship, restraint, and responsibility.
</compare>

<activity>
Create a two-column chart comparing modern industrial agriculture with the Hāloa relationship to kalo. Focus on water, soil, labor, gratitude, waste, and responsibility.
</activity>
`
    },

    'km-starcompass': {
      mana: 14,
      xp: 38,
      sceneType: 'starcompass',
      concepts: ['Hawaiian star compass', 'Hōkūleʻa', 'Zenith star', 'Star houses', 'Swell reading', 'Kilokilo hōkū'],
      sources: SOURCE_SETS.wayfinding,
      related: ['km-hokuleaa', 'bridge-navigation-astronomy', 'km-mahina'],
      kidVersion: {
        summary: 'Navigators used the stars, waves, birds, clouds, and wind to find islands across the ocean without modern tools.',
        bigIdeas: [
          'The sky can be a map.',
          'The ocean has patterns that can be read.',
          'A navigator must pay attention with the whole body.'
        ],
        vocabulary: [
          { term: 'Hōkūleʻa', meaning: 'Arcturus, the zenith star of Hawaiʻi.' },
          { term: 'Star house', meaning: 'A direction on the horizon where stars rise or set.' },
          { term: 'Wayfinding', meaning: 'Navigation using natural signs instead of modern instruments.' }
        ],
        activity: 'At sunset or night, notice one bright star. Ask where it rises or sets. Imagine using that star as a direction marker.',
        reflection: [
          'What natural signs do you already use without thinking?',
          'Why would patience matter for a navigator?'
        ]
      },
      additions: `
<reflect>
What skills does non-instrument navigation require beyond memorizing stars?
How does the star compass show that science can be carried through oral tradition and practice?
What does wayfinding teach about trust, observation, and responsibility?
</reflect>

<activity>
Choose one star or direction marker and create a simple observation log for three nights. Record where it appears, how high it is, and what direction it seems to move.
</activity>

<teacher-note>
This lesson works well with a hands-on compass activity: have learners mark cardinal directions, then add rising and setting points of familiar stars or the sun at different times of year.
</teacher-note>
`
    },

    'km-hokuleaa': {
      mana: 12,
      xp: 34,
      sceneType: 'voyage',
      concepts: ['Hōkūleʻa', 'Mau Piailug', 'Nainoa Thompson', 'Mālama Honua', 'Cultural restoration'],
      sources: SOURCE_SETS.wayfinding,
      related: ['km-starcompass', 'bridge-navigation-astronomy'],
      kidVersion: {
        summary: 'Hōkūleʻa is a voyaging canoe that helped Hawaiians remember and revive star navigation. It showed the world that Polynesian navigators crossed the ocean with skill and intention.',
        bigIdeas: [
          'A canoe can carry culture, not just people.',
          'Learning from elders can restore knowledge.',
          'A voyage can heal identity.'
        ],
        vocabulary: [
          { term: 'Hōkūleʻa', meaning: 'The voyaging canoe named after Arcturus.' },
          { term: 'Mālama Honua', meaning: 'To care for the Earth.' }
        ],
        activity: 'Design your own symbolic canoe. Label what knowledge, values, and responsibilities it carries.',
        reflection: [
          'What would you carry on a knowledge canoe?',
          'Why is proving ancestral knowledge important?'
        ]
      }
    },

    'km-ahupuaa': {
      mana: 14,
      xp: 38,
      sceneType: 'watershed',
      concepts: ['Ahupuaʻa', 'Mauka', 'Makai', 'Watershed', 'Resource governance', 'Mālama ʻāina'],
      sources: SOURCE_SETS.ecology,
      related: ['km-loikalo', 'km-malamaina', 'bridge-genealogy-ecology'],
      kidVersion: {
        summary: 'An ahupuaʻa is a land division that usually goes from mountain to sea. It gives a community access to forest, water, farms, coast, and ocean.',
        bigIdeas: [
          'Water connects mountain, land, and sea.',
          'A community needs many ecosystems to live well.',
          'Good governance protects the whole system.'
        ],
        vocabulary: [
          { term: 'Mauka', meaning: 'Toward the mountain.' },
          { term: 'Makai', meaning: 'Toward the ocean.' },
          { term: 'Ahupuaʻa', meaning: 'A Hawaiian land division often running from mountain to sea.' }
        ],
        activity: 'Draw a mountain-to-sea map. Add forest, stream, loʻi, village, fishpond, reef, and open ocean.',
        reflection: [
          'Why should mountain and ocean be managed together?',
          'What happens downstream when people do not care for upstream?'
        ]
      },
      additions: `
<reflect>
How does the ahupuaʻa challenge modern boundaries that separate land, water, agriculture, and ocean management?
What would change if every community had to understand where its water comes from and where its waste goes?
How does the ahupuaʻa express governance as ecological responsibility?
</reflect>

<activity>
Map your own neighborhood as if it were an ahupuaʻa. Identify high ground, water flow, food sources, waste paths, gathering places, and the nearest ocean or watershed outlet.
</activity>
`
    },

    'km-loikalo': {
      mana: 14,
      xp: 38,
      sceneType: 'healing',
      concepts: ['Loʻi kalo', 'Loko iʻa', 'ʻAuwai', 'Mākāhā', 'Food sovereignty', 'Circular nutrients'],
      sources: SOURCE_SETS.ecology,
      related: ['km-wakea', 'km-ahupuaa', 'km-malamaina'],
      kidVersion: {
        summary: 'Loʻi kalo and loko iʻa are Hawaiian food systems. They use flowing water, careful design, and community work to grow kalo and fish.',
        bigIdeas: [
          'Food systems can be designed to feed people and protect nature.',
          'Water is shared and must be cared for.',
          'Community work keeps the system alive.'
        ],
        vocabulary: [
          { term: 'Loʻi', meaning: 'A wetland taro patch.' },
          { term: 'Loko iʻa', meaning: 'A Hawaiian fishpond.' },
          { term: 'ʻAuwai', meaning: 'An irrigation channel that carries water.' }
        ],
        activity: 'Build a simple diagram showing water entering a loʻi, feeding kalo, then continuing downstream.',
        reflection: [
          'Why should water keep moving?',
          'What does food teach about responsibility?'
        ]
      }
    },

    'km-olelo': {
      mana: 12,
      xp: 34,
      sceneType: 'constellation',
      concepts: ['ʻŌlelo Hawaiʻi', 'Place names', 'Language revitalization', 'Pūnana Leo', 'Memory'],
      sources: SOURCE_SETS.kanakaCore,
      related: ['km-hula', 'km-protocol', 'km-kumulipo'],
      kidVersion: {
        summary: 'ʻŌlelo Hawaiʻi is the Hawaiian language. It carries stories, place names, relationships, and cultural memory.',
        bigIdeas: [
          'Language carries knowledge.',
          'Place names can teach history and ecology.',
          'Reviving language helps revive identity.'
        ],
        vocabulary: [
          { term: 'ʻŌlelo', meaning: 'Language, speech, word, or to speak.' },
          { term: 'Pūnana Leo', meaning: 'Language nest; Hawaiian immersion preschool movement.' }
        ],
        activity: 'Choose one Hawaiian place name and research what it means. Draw what the name describes.',
        reflection: [
          'Why do place names matter?',
          'What words from your family carry memory?'
        ]
      }
    },

    'km-hula': {
      mana: 12,
      xp: 34,
      sceneType: 'constellation',
      concepts: ['Hula kahiko', 'Hula ʻauana', 'Kumu hula', 'Embodied knowledge', 'Mele'],
      sources: SOURCE_SETS.kanakaCore,
      related: ['km-olelo', 'km-protocol'],
      kidVersion: {
        summary: 'Hula is a way of carrying knowledge through movement, chant, rhythm, story, and discipline.',
        bigIdeas: [
          'The body can remember knowledge.',
          'Movement can tell history.',
          'Learning sacred arts requires respect and practice.'
        ],
        vocabulary: [
          { term: 'Kumu hula', meaning: 'A master teacher and source of hula knowledge.' },
          { term: 'Mele', meaning: 'Song, chant, or poetic composition.' }
        ],
        activity: 'Choose one natural element, such as rain or wind, and create three respectful hand motions to represent it.',
        reflection: [
          'How can movement tell a story?',
          'Why does practice matter in cultural arts?'
        ]
      }
    },

    'km-laau': {
      mana: 16,
      xp: 42,
      sceneType: 'healing',
      concepts: ['Laʻau lapaʻau', 'Kahuna lapaʻau', 'Plant medicine', 'Pule', 'Kapu', 'Healing relationship'],
      sources: SOURCE_SETS.kanakaCore,
      related: ['km-malamaina', 'ke-medicine'],
      kidVersion: {
        summary: 'Laʻau lapaʻau is Hawaiian plant medicine. It teaches that healing includes plants, prayer, respect, family, land, and responsibility.',
        bigIdeas: [
          'Plants are living relatives, not just materials.',
          'Healing includes body, spirit, family, and place.',
          'Medicine requires respect and careful learning.'
        ],
        vocabulary: [
          { term: 'Laʻau', meaning: 'Plant, tree, wood, or medicine.' },
          { term: 'Lapaʻau', meaning: 'Medicine or healing practice.' },
          { term: 'Pule', meaning: 'Prayer.' }
        ],
        activity: 'Pick one safe, common plant you know. Draw it and list three respectful questions you would ask before using it as medicine.',
        reflection: [
          'Why does medicine begin with respect?',
          'What does it mean to ask permission from the living world?'
        ]
      }
    },

    'ke-creation-deep': {
      mana: 18,
      xp: 50,
      sceneType: 'primordial',
      concepts: ['Nun', 'Ogdoad', 'Atum', 'Ennead', 'Ptah', 'Maʻat', 'Primordial waters', 'Creation through speech'],
      sources: SOURCE_SETS.kemetCore,
      related: ['km-kumulipo', 'ke-nun', 'ke-ennead', 'ke-ptah', 'bridge-darkness', 'bridge-word-creation'],
      connections: [
        {
          cultureId: 'kanaka',
          lessonId: 'km-kumulipo',
          axis: 'Creation',
          note: 'Compare generative darkness, depth, naming, and responsibility without collapsing the traditions.'
        },
        {
          cultureId: 'bridge',
          lessonId: 'bridge-darkness',
          axis: 'Bridge',
          note: 'Use bridge language carefully: similarity should sharpen respect for difference.'
        },
        {
          cultureId: 'kemet',
          lessonId: 'ke-maat',
          axis: 'Kemet',
          note: 'Follow how creation requires ongoing maintenance through Maʻat.'
        }
      ],
      kidVersion: {
        summary: 'Kemetic creation has more than one sacred way of telling how the world began. The stories often begin with deep dark water called Nun, then show how order, names, sky, earth, and life appear.',
        bigIdeas: [
          'Darkness and water can mean hidden potential, not emptiness.',
          'Different sacred cities remembered creation in different but connected ways.',
          'Creation is also responsibility: people must help protect balance and truth.'
        ],
        vocabulary: [
          { term: 'Nun', meaning: 'The deep primordial waters before the ordered world.' },
          { term: 'Atum', meaning: 'A self-created creator connected with the first emergence.' },
          { term: 'Maʻat', meaning: 'Truth, balance, justice, and right order.' },
          { term: 'Ptah', meaning: 'A creator connected with heart, speech, craft, and naming.' }
        ],
        activity: 'Draw a dark blue water space. Add a first mound, the sun, sky, earth, and one word that should be spoken carefully.',
        reflection: [
          'Why can there be more than one true way to remember creation?',
          'How are Nun and Pō similar, and how are they different?'
        ]
      },
      additions: `
<reflect>
Which Kemetic creation lens feels most important for your learning right now: Nun, Ogdoad, Atum, Ennead, Ptah, or Maʻat?
How does the Kumulipo comparison help you see both similarity and difference more clearly?
Where does speech create order or disorder in your own community?
</reflect>

<compare left="Kumulipo" right="Kemet">
The Kumulipo unfolds creation through Hawaiian genealogical chant, Pō, birth sequence, and kuleana. || Kemetic creation unfolds through Nun, temple traditions, divine principles, speech, Maʻat, and the ongoing maintenance of order.
</compare>
`
    },

    'ke-nun': {
      mana: 14,
      xp: 38,
      sceneType: 'primordial',
      concepts: ['Nun', 'Primordial waters', 'Emergence', 'Atum', 'Creation before form'],
      sources: SOURCE_SETS.kemetCore,
      related: ['km-kumulipo', 'bridge-darkness', 'ke-ennead'],
      connections: [
        {
          cultureId: 'kanaka',
          lessonId: 'km-kumulipo',
          axis: 'Creation',
          note: 'Read with Kumulipo openings to contrast emergence language.'
        },
        {
          cultureId: 'bridge',
          lessonId: 'bridge-darkness',
          axis: 'Bridge',
          note: 'Follow synthesis threads while preserving each source context.'
        },
        {
          cultureId: 'dogon',
          axis: 'Future Thread',
          note: 'Future expansion: compare sky-water origin models and symbolism.'
        }
      ],
      kidVersion: {
        summary: 'Nun is the deep primordial water before creation. In Kemetic thought, the world emerges from this hidden watery source.',
        bigIdeas: [
          'Water can symbolize the beginning before form.',
          'Creation can emerge from hidden depth.',
          'Many traditions imagine the beginning as dark, deep, and watery.'
        ],
        vocabulary: [
          { term: 'Nun', meaning: 'The primordial waters before creation.' },
          { term: 'Atum', meaning: 'A creator figure associated with emergence from Nun.' }
        ],
        activity: 'Draw a dark blue circle for Nun. From it, draw the first mound, sun, or life emerging.',
        reflection: [
          'Why might water be a symbol for beginning?',
          'How is Nun similar to and different from Pō?'
        ]
      }
    },

    'ke-ennead': {
      mana: 12,
      xp: 34,
      sceneType: 'constellation',
      concepts: ['Ennead', 'Atum', 'Shu', 'Tefnut', 'Geb', 'Nut', 'Osiris', 'Isis', 'Set', 'Nephthys'],
      sources: SOURCE_SETS.kemetCore,
      related: ['ke-nun', 'ke-ptah', 'ke-duat'],
      kidVersion: {
        summary: 'The Ennead is a group of nine important divine principles in one Kemetic creation tradition. They show how air, moisture, sky, earth, life, death, and renewal are connected.',
        bigIdeas: [
          'Creation unfolds through relationships.',
          'The divine family represents forces of nature and society.',
          'Stories can organize complex ideas.'
        ],
        vocabulary: [
          { term: 'Ennead', meaning: 'A group of nine divine principles.' },
          { term: 'Nut', meaning: 'Sky.' },
          { term: 'Geb', meaning: 'Earth.' }
        ],
        activity: 'Draw a family tree of natural forces: air, moisture, sky, earth, life, death, and renewal.',
        reflection: [
          'Why might people explain nature through family relationships?',
          'Which part of the Ennead feels most connected to daily life?'
        ]
      }
    },

    'ke-ptah': {
      mana: 13,
      xp: 36,
      sceneType: 'constellation',
      concepts: ['Ptah', 'Heart', 'Tongue', 'Speech', 'Craft', 'Memphite Theology'],
      sources: SOURCE_SETS.kemetCore,
      related: ['ke-medunetjer', 'km-olelo', 'bridge-word-creation'],
      kidVersion: {
        summary: 'The Ptah tradition teaches creation through heart and speech. What is imagined inwardly becomes real through words and making.',
        bigIdeas: [
          'Words can shape reality.',
          'Thought, speech, and craft are connected.',
          'Creation can be understood as intelligence becoming form.'
        ],
        vocabulary: [
          { term: 'Ptah', meaning: 'A creator associated with craft, heart, tongue, and making.' },
          { term: 'Memphite Theology', meaning: 'A Kemetic creation teaching centered on Ptah.' }
        ],
        activity: 'Think of one kind sentence. Say it aloud. Write what changed when the thought became speech.',
        reflection: [
          'Why do words matter?',
          'How can speech create or damage relationship?'
        ]
      }
    },

    'ke-maat': {
      mana: 15,
      xp: 40,
      sceneType: 'balance',
      concepts: ['Maʻat', 'Truth', 'Balance', 'Justice', 'Feather', 'Ethics', 'Cosmic order'],
      sources: SOURCE_SETS.kemetCore,
      related: ['bridge-aloha-maat', 'ke-maat-politics', 'km-protocol'],
      kidVersion: {
        summary: 'Maʻat means truth, balance, justice, and right order. It teaches that our actions should help the world stay in harmony.',
        bigIdeas: [
          'Truth and balance are daily choices.',
          'Justice is part of cosmic order.',
          'Good leadership must serve balance.'
        ],
        vocabulary: [
          { term: 'Maʻat', meaning: 'Truth, justice, balance, harmony, and cosmic order.' },
          { term: 'Isfet', meaning: 'Disorder, falsehood, harm, and imbalance.' }
        ],
        activity: 'Draw a feather on one side of a scale. On the other side write one action that helps create balance.',
        reflection: [
          'What does balance look like in your family?',
          'How can one truthful action help the community?'
        ]
      }
    },

    'ke-maat-politics': {
      mana: 13,
      xp: 36,
      sceneType: 'balance',
      concepts: ['Kingship', 'Governance', 'Justice', 'Temple economy', 'Public order', 'Maʻat'],
      sources: SOURCE_SETS.kemetCore,
      related: ['ke-maat', 'km-ahupuaa', 'bridge-aloha-maat'],
      kidVersion: {
        summary: 'This lesson teaches that a ruler was supposed to protect Maʻat. Leadership was not only power; it was responsibility to truth, balance, and the people.',
        bigIdeas: [
          'Leadership should serve order and justice.',
          'Power without responsibility creates disorder.',
          'A good society needs ethical structure.'
        ],
        vocabulary: [
          { term: 'Governance', meaning: 'How a society makes decisions and keeps order.' },
          { term: 'Justice', meaning: 'Fairness and right relationship.' }
        ],
        activity: 'Write three rules a leader should follow to protect balance in a community.',
        reflection: [
          'What makes someone a good leader?',
          'Why should leaders be accountable?'
        ]
      }
    },

    'ke-medunetjer': {
      mana: 12,
      xp: 34,
      sceneType: 'constellation',
      concepts: ['Medu Netjer', 'Hieroglyphs', 'Sacred writing', 'Seshat', 'Memory', 'Ritual language'],
      sources: SOURCE_SETS.kemetCore,
      related: ['ke-ptah', 'ke-seshat', 'km-olelo'],
      kidVersion: {
        summary: 'Medu Netjer means words of the gods. Kemetic writing used signs, images, sounds, and sacred meaning to preserve knowledge.',
        bigIdeas: [
          'Writing can be sacred technology.',
          'Symbols can carry sound and meaning.',
          'Memory needs careful keepers.'
        ],
        vocabulary: [
          { term: 'Medu Netjer', meaning: 'Words of the gods; sacred Kemetic writing.' },
          { term: 'Scribe', meaning: 'A trained writer and knowledge keeper.' }
        ],
        activity: 'Create three symbols for values you care about: truth, family, courage, kindness, or balance.',
        reflection: [
          'Why do symbols help people remember?',
          'What should never be forgotten?'
        ]
      }
    },

    'ke-medicine': {
      mana: 15,
      xp: 40,
      sceneType: 'healing',
      concepts: ['Imhotep', 'Edwin Smith Papyrus', 'Ebers Papyrus', 'Diagnosis', 'Surgery', 'Healing science'],
      sources: SOURCE_SETS.kemetCore,
      related: ['km-laau', 'ke-seshat'],
      kidVersion: {
        summary: 'Kemetic medicine included careful observation, diagnosis, treatment, surgery, plant remedies, and spiritual care.',
        bigIdeas: [
          'Good healing begins with careful observation.',
          'Ancient science could be very advanced.',
          'Healing can include body, mind, and spirit.'
        ],
        vocabulary: [
          { term: 'Diagnosis', meaning: 'Figuring out what kind of illness or injury someone has.' },
          { term: 'Imhotep', meaning: 'A famous Kemetic figure remembered for wisdom, architecture, and healing.' }
        ],
        activity: 'Practice observation: look at a leaf, shell, or stone for two minutes and write five details you did not notice at first.',
        reflection: [
          'Why does careful observation matter in medicine?',
          'How can science and spirit both support healing?'
        ]
      }
    },

    'bridge-darkness': {
      mana: 14,
      xp: 38,
      sceneType: 'primordial',
      concepts: ['Pō', 'Nun', 'Primordial water', 'Darkness', 'Potential', 'Creation'],
      sources: SOURCE_SETS.bridge,
      related: ['km-kumulipo', 'ke-nun', 'bridge-pairs'],
      connections: [
        {
          cultureId: 'kanaka',
          lessonId: 'km-kumulipo',
          axis: 'Source',
          note: 'Return to Hawaiian source chant context.'
        },
        {
          cultureId: 'kemet',
          lessonId: 'ke-nun',
          axis: 'Source',
          note: 'Return to Kemetic scripture context.'
        },
        {
          cultureId: 'vedic',
          axis: 'Future Thread',
          note: 'Future expansion: compare primordial waters and speech-creation motifs.'
        }
      ],
      kidVersion: {
        summary: 'Both Hawaiian and Kemetic traditions describe beginnings through deep darkness or deep water. These are not empty places; they are full of possibility.',
        bigIdeas: [
          'Darkness can mean potential.',
          'Water can mean source and beginning.',
          'Cultures can share patterns while staying unique.'
        ],
        vocabulary: [
          { term: 'Pō', meaning: 'Deep generative darkness in Hawaiian thought.' },
          { term: 'Nun', meaning: 'Primordial waters in Kemetic thought.' }
        ],
        activity: 'Use two colors, deep blue and black, to draw a beginning place full of hidden life.',
        reflection: [
          'Why do beginnings sometimes look quiet or hidden?',
          'How can two cultures share a pattern but not be the same?'
        ]
      },
      additions: `
<h4>Bridge Expansion: Kumulipo, Evolution, and Contemporary Cosmology</h4>
<p>The bridge work here is comparative and careful: we are not claiming that Hawaiian or Kemetic traditions were secretly doing modern physics. We are recognizing that different knowledge systems asked similar origin questions and preserved sophisticated pattern-language about emergence, relation, and order.</p>

<twocol left="Kumulipo Sequence" right="Scientific Dialogue Points">Wā 1–8 move through oceanic beginnings, relational pairings, and increasing life complexity before the transition to human genealogical lines in Wā 9–16. The chant encodes staged unfolding, interdependence, and continuity between humans and earlier life forms.||Potential dialogue points include: evolutionary staging (simple to complex life forms), deep-time emergence, and the insight that humans are continuous with earlier life rather than separate from it.</twocol>

<twocol left="Pō / Nun Intuition" right="Big Bang-Era Conversation">Both traditions preserve a deep-source beginning: dark, fertile, undifferentiated potential.||Modern cosmology describes an early hot dense state, expansion, and later structure formation. The resonance is in shared inquiry about origins under extreme conditions, not in literal equation of terms.</twocol>

<compare left="Quantum/String Metaphor (Use Carefully)" right="What We Must Not Do">
You can use metaphorical parallels: hidden structure, relation before visible form, pattern-like emergence, and reality described through unseen dynamics. || Do not claim the Kumulipo predicts quantum field equations or string models. Do not flatten chant traditions into modern theory vocabulary. Keep comparison dialogical, not extractive.
</compare>

<callout type="bridge"><strong>Bridge protocol:</strong> Similarity is a conversation starter, not a proof of sameness. The goal is mutual illumination with cultural specificity intact. Keep Hawaiian terms in Hawaiian context, Kemetic terms in Kemetic context, and scientific terms in scientific method context.</callout>

<activity>
Use three columns: (1) Kumulipo / Nun source language, (2) scientific concept family (evolution, Big Bang cosmology, quantum, string), (3) boundary statement. Fill each row with one resonance and one non-equivalence sentence.
</activity>
`
    },

    'bridge-pairs': {
      mana: 12,
      xp: 34,
      sceneType: 'bridge',
      concepts: ['Complementarity', 'Paired forces', 'Male/female pairing', 'Sky/earth', 'Order/emergence'],
      sources: SOURCE_SETS.bridge,
      related: ['km-wakea', 'ke-ennead', 'bridge-darkness'],
      kidVersion: {
        summary: 'Many creation stories use pairs: sky and earth, dark and light, water and land, order and movement. Pairs help explain balance.',
        bigIdeas: [
          'Opposites can work together.',
          'Balance does not always mean sameness.',
          'Creation often happens through relationship.'
        ],
        vocabulary: [
          { term: 'Complementary', meaning: 'Different parts that work together.' },
          { term: 'Pair', meaning: 'Two connected things.' }
        ],
        activity: 'List five pairs in nature: day/night, ocean/land, seed/rain. Explain how each pair works together.',
        reflection: [
          'What pair helps you understand balance?',
          'Can difference be a strength?'
        ]
      }
    },

    'bridge-aloha-maat': {
      mana: 16,
      xp: 42,
      sceneType: 'balance',
      concepts: ['Aloha', 'Maʻat', 'Pono', 'Ethics', 'Relationship', 'Cosmic alignment'],
      sources: SOURCE_SETS.bridge,
      related: ['ke-maat', 'km-ahupuaa', 'km-malamaina'],
      kidVersion: {
        summary: 'Aloha and Maʻat both teach that people should live in right relationship. They are not the same word, but both connect ethics, balance, and responsibility.',
        bigIdeas: [
          'Aloha is a way of meeting life with care and responsibility.',
          'Maʻat is truth, justice, and balance.',
          'Both teach that actions affect the whole world.'
        ],
        vocabulary: [
          { term: 'Aloha', meaning: 'Presence, compassion, breath, love, and right relationship.' },
          { term: 'Maʻat', meaning: 'Truth, balance, justice, and cosmic order.' }
        ],
        activity: 'Write one action that shows aloha. Write one action that shows Maʻat. Circle what they share.',
        reflection: [
          'How can kindness be a form of order?',
          'How can truth be a form of love?'
        ]
      },
      additions: `
<reflect>
Where do Aloha and Maʻat overlap, and where should they remain distinct?
How can comparison become respectful rather than extractive?
What does it mean to build technology from ethics instead of adding ethics later?
</reflect>

<teacher-note>
When teaching this comparison, emphasize that resonance does not prove sameness. The goal is to recognize patterns of wisdom while protecting cultural specificity.
</teacher-note>
`
    },

    'br-cosmology-evolution': {
      mana: 16,
      xp: 44,
      sceneType: 'cosmology',
      concepts: ['Kumulipo', 'Evolution', 'Big Bang', 'Emergence', 'Scale', 'Genealogy', 'Time', 'Complexity'],
      sources: SOURCE_SETS.bridge,
      related: ['km-kumulipo', 'ke-nun', 'bridge-darkness'],
      kidVersion: {
        summary: 'The Kumulipo traces how life unfolds step by step: coral, sea creatures, plants, land animals, people. Science shows that life evolves the same way. The universe unfolds the same way too — from simple energy to complex galaxies to life. All these stories use the same pattern: simple things combine to make complicated things.',
        bigIdeas: [
          'Creation unfolds in stages, getting more complex.',
          'The same pattern appears at different sizes: atoms to cells to organisms to galaxies.',
          'Hawaiian genealogy, evolution, and cosmic history are different stories about the same pattern.',
          'Complexity emerges from simpler parts following simple rules.'
        ],
        vocabulary: [
          { term: 'Genealogy', meaning: 'A family tree; where you come from.' },
          { term: 'Evolution', meaning: 'How life changes and becomes more complex over time.' },
          { term: 'Emergence', meaning: 'New things appearing that were not there before.' },
          { term: 'Wā', meaning: 'An epoch or age in Hawaiian tradition.' }
        ],
        activity: `<activity>
Create three timelines on separate paper: one for the Kumulipo (coral to humans), one for evolution (simple life to humans), one for the universe (Big Bang to galaxies). Compare them. What's the same? What's different? Is it the pattern or the details?
</activity>`,
        reflection: `<reflect>
The Kumulipo, evolution, and the Big Bang are not the same story. But they describe the same pattern happening at different scales and in different ways. Can something be both true and different at the same time?
</reflect>`
      }
    },

    'dg-po-creation': {
      mana: 16,
      xp: 44,
      sceneType: 'cosmology',
      concepts: ['Po', 'Amma', 'Nommo', 'Cosmic egg', 'Hidden seed', 'Oral transmission', 'Generative darkness'],
      sources: SOURCE_SETS.dogonCore,
      related: ['km-kumulipo', 'ke-creation-deep', 'ke-nun', 'dg-sirius-triplet', 'vd-nasadiya'],
      connections: [
        {
          cultureId: 'kanaka',
          lessonId: 'km-kumulipo',
          axis: 'Creation',
          note: 'Compare Po and Pō as generative hiddenness while keeping language, lineage, and place distinct.'
        },
        {
          cultureId: 'kemet',
          lessonId: 'ke-nun',
          axis: 'Creation',
          note: 'Read alongside Nun to compare water/depth/hidden potential without flattening the traditions.'
        },
        {
          cultureId: 'vedic',
          lessonId: 'vd-nasadiya',
          axis: 'Creation',
          note: 'Compare hidden potential and uncertainty at the beginning of creation.'
        }
      ],
      kidVersion: {
        summary: 'Some Dogon creation teachings describe Po as a tiny hidden seed of the universe, Amma as the creator, and Nommo as connected with water, speech, and life.',
        bigIdeas: [
          'Small things can hold huge potential.',
          'Hidden does not mean empty or unimportant.',
          'Oral knowledge should be treated with respect and care.'
        ],
        vocabulary: [
          { term: 'Po', meaning: 'A tiny seed-like symbol of hidden cosmic potential in reported Dogon teachings.' },
          { term: 'Amma', meaning: 'A Dogon creator principle.' },
          { term: 'Nommo', meaning: 'Water/life/speech beings or principles in Dogon cosmology.' }
        ],
        activity: 'Draw a tiny seed in the center of a page. Around it, draw everything that could unfold from it: water, stars, people, words, and responsibility.',
        reflection: [
          'Why can something small be powerful?',
          'How can we compare Po and Pō respectfully?'
        ]
      },
      additions: `
<reflect>
What does Po teach about hidden density and beginning?
How does the Po/Pō resonance deepen your attention without becoming a claim of sameness?
What responsibility do we have when learning initiated or debated knowledge through outside sources?
</reflect>
`
    },

    'dg-sirius-triplet': {
      mana: 11,
      xp: 31,
      sceneType: 'astronomy',
      concepts: ['Sirius system', 'Invisible companions', 'Dogon astronomy', 'Hidden realities', 'Dark matter'],
      sources: SOURCE_SETS.dogonCore,
      related: ['dg-po-creation', 'vd-vedic-astronomy', 'dt-celestial-navigation']
    },

    'dg-ammas-world': {
      mana: 10,
      xp: 28,
      sceneType: 'cosmology',
      concepts: ['Amma', 'Creator principle', 'Sacred geometry', 'Emergence', 'Self-organization'],
      sources: SOURCE_SETS.dogonCore,
      related: ['dg-po-creation', 'dg-sirius-triplet', 'vd-nasadiya']
    },

    'dg-syncretism': {
      mana: 9,
      xp: 26,
      sceneType: 'epistemology',
      concepts: ['Oral transmission', 'Knowledge systems', 'Precision', 'Cultural knowledge', 'Bias'],
      sources: SOURCE_SETS.dogonCore,
      related: ['dg-po-creation', 'dt-songlines-intro']
    },

    'dg-pale-fox': {
      mana: 14,
      xp: 40,
      sceneType: 'cosmology',
      concepts: ['Yurugu', 'Incompleteness', 'Disruption', 'Divination', 'Pale Fox', 'Twinness', 'Cosmic order'],
      sources: SOURCE_SETS.dogonCore,
      related: ['dg-po-creation', 'dg-nommo-descent', 'dg-ammas-world'],
      connections: [
        {
          cultureId: 'kemet',
          lessonId: 'ke-maat',
          axis: 'Philosophy',
          note: 'Both Yurugu and Set represent principles of disruption within a cosmos that needs them, without which order has no contrast — but each within its own tradition.'
        }
      ]
    },

    'dg-nommo-descent': {
      mana: 15,
      xp: 44,
      sceneType: 'cosmology',
      concepts: ['Nommo', 'Eight ancestors', 'Cosmic ark', 'Twinness', 'Language as water', 'Sigi So', 'Civilization'],
      sources: SOURCE_SETS.dogonCore,
      related: ['dg-po-creation', 'dg-pale-fox', 'dg-sigui-cycle'],
      connections: [
        {
          cultureId: 'kanaka',
          lessonId: 'km-kumulipo',
          axis: 'Creation',
          note: 'The Nommo descent as founding of human order in Dogon thought and the Kumulipo as genealogical foundation of human order in Hawaiian thought — each its own tradition, but both treat the cosmic descent as the origin of relationship, language, and responsibility.'
        }
      ]
    },

    'dg-sacred-granary': {
      mana: 14,
      xp: 41,
      sceneType: 'architecture',
      concepts: ['Sacred architecture', 'Cosmological design', 'Eight compartments', 'Village plan', 'Togu na', 'Embodied cosmology'],
      sources: SOURCE_SETS.dogonCore,
      related: ['dg-nommo-descent', 'dg-dama-ceremony'],
      connections: [
        {
          cultureId: 'kemet',
          lessonId: 'ke-temple-cosmos',
          axis: 'Cosmology',
          note: 'Both Dogon sacred architecture and Kemetic temple design encode cosmological principles in built form — each tradition generating its own architectural language for the same underlying insight that space is not neutral.'
        }
      ]
    },

    'dg-dama-ceremony': {
      mana: 16,
      xp: 46,
      sceneType: 'ceremony',
      concepts: ['Dama', 'Nyama', 'Vital force', 'Masks', 'Awa society', 'Death as process', 'Cosmic maintenance'],
      sources: SOURCE_SETS.dogonCore,
      related: ['dg-sacred-granary', 'dg-sigui-cycle', 'dg-nommo-descent'],
      connections: [
        {
          cultureId: 'vedic',
          lessonId: 'vd-yajna-fire',
          axis: 'Philosophy',
          note: 'Both the Dama and the Vedic yajna treat ceremony as cosmic maintenance — the living world requires active, regular, communal participation to sustain the order it benefits from.'
        }
      ]
    },

    'dg-sigui-cycle': {
      mana: 16,
      xp: 47,
      sceneType: 'ceremony',
      concepts: ['Sigui', 'Sigi So', 'Sixty-year cycle', 'Imina na', 'Generational transmission', 'Great mask', 'Living archive'],
      sources: SOURCE_SETS.dogonCore,
      related: ['dg-nommo-descent', 'dg-dama-ceremony', 'dg-syncretism'],
      connections: [
        {
          cultureId: 'vedic',
          lessonId: 'vd-oral-transmission',
          axis: 'Epistemology',
          note: 'Both the Sigui transmission cycle and Vedic oral transmission are designed around the full arc of a human lifetime — ensuring knowledge survives not by writing but by building the transmission into the structure of a life.'
        }
      ]
    },

    'vd-nasadiya': {
      mana: 12,
      xp: 34,
      sceneType: 'philosophy',
      concepts: ['Creation', 'Non-being', 'Brahman', 'Quantum potential', 'Emergence', 'Uncertainty'],
      sources: SOURCE_SETS.vedicCore,
      related: ['km-kumulipo', 'br-darkness', 'dg-ammas-world']
    },

    'vd-brahma-cycles': {
      mana: 13,
      xp: 38,
      sceneType: 'cosmology',
      concepts: ['Yugas', 'Dharma', 'Cosmic cycles', 'Time scales', 'Entropy', 'Renewal'],
      sources: SOURCE_SETS.vedicCore,
      related: ['vd-nasadiya', 'km-kumulipo']
    },

    'vd-vedic-astronomy': {
      mana: 11,
      xp: 32,
      sceneType: 'astronomy',
      concepts: ['Decimal system', 'Zero', 'Heliocentric', 'Mathematics', 'Ancient knowledge'],
      sources: SOURCE_SETS.vedicCore,
      related: ['dg-sirius-triplet', 'dt-celestial-navigation', 'vd-dharma-rta']
    },

    'vd-dharma-rta': {
      mana: 14,
      xp: 41,
      sceneType: 'philosophy',
      concepts: ['Dharma', 'Ṛta', 'Cosmic order', 'Moral law', 'Varuna', 'Nishkama karma', 'Right action'],
      sources: SOURCE_SETS.vedicCore,
      related: ['vd-nasadiya', 'vd-brahma-cycles', 'vd-purusha'],
      connections: [
        {
          cultureId: 'kemet',
          lessonId: 'ke-maat',
          axis: 'Philosophy',
          note: 'Vedic Ṛta and Kemetic Maʻat are among the most developed articulations of cosmic moral order in human philosophy — each tradition developing its own form of the insight that right action aligns with something larger than personal preference.'
        },
        {
          cultureId: 'kanaka',
          lessonId: 'km-ea-aloha',
          axis: 'Philosophy',
          note: 'Vedic Dharma as cosmic alignment and Kānaka Maoli Aloha as the practice of living in right relationship to all — parallel expressions of embedded ethics, each within its own tradition and vocabulary.'
        }
      ]
    },

    'vd-purusha': {
      mana: 15,
      xp: 44,
      sceneType: 'cosmology',
      concepts: ['Purusha Sukta', 'Cosmic person', 'Brahman', 'Atman', 'Sacrifice as creation', 'Microcosm', 'Macrocosm'],
      sources: SOURCE_SETS.vedicCore,
      related: ['vd-nasadiya', 'vd-dharma-rta', 'vd-yoga-cosmos'],
      connections: [
        {
          cultureId: 'kanaka',
          lessonId: 'km-kumulipo',
          axis: 'Creation',
          note: 'Purusha as cosmic body whose sacrifice generates the world and the Kumulipo as genealogical chant whose recitation generates the lineage of life — both treat creation as something that requires active participation to bring fully into being.'
        }
      ]
    },

    'vd-oral-transmission': {
      mana: 15,
      xp: 44,
      sceneType: 'epistemology',
      concepts: ['Svara', 'Pitch accent', 'Padapatha', 'Error correction', 'Living transmission', 'Memory', 'Precision'],
      sources: SOURCE_SETS.vedicCore,
      related: ['vd-nasadiya', 'dg-syncretism', 'dg-sigui-cycle'],
      connections: [
        {
          cultureId: 'dogon',
          lessonId: 'dg-sigui-cycle',
          axis: 'Epistemology',
          note: 'Vedic oral transmission with built-in error-correction and the Dogon Sigui cycle both solve the same problem — sustaining exact knowledge across the full arc of a human lifetime — through entirely different but equally sophisticated methods.'
        }
      ]
    },

    'vd-yajna-fire': {
      mana: 14,
      xp: 42,
      sceneType: 'ceremony',
      concepts: ['Agni', 'Yajna', 'Fire sacrifice', 'Ghee', 'Oblation', 'Three sacred fires', 'Cosmic maintenance'],
      sources: SOURCE_SETS.vedicCore,
      related: ['vd-oral-transmission', 'vd-dharma-rta', 'vd-yoga-cosmos'],
      connections: [
        {
          cultureId: 'dogon',
          lessonId: 'dg-dama-ceremony',
          axis: 'Philosophy',
          note: 'Vedic yajna and the Dogon Dama both enact a principle of cosmic maintenance — the living order must be actively sustained through communal ceremony, not passively assumed to continue.'
        },
        {
          cultureId: 'kemet',
          lessonId: 'ke-temple-ritual',
          axis: 'Ceremony',
          note: 'Vedic fire offering and Kemetic temple ritual both treat ceremony as a real transaction with cosmic forces — not symbolism but actual maintenance of the order that sustains life.'
        }
      ]
    },

    'vd-yoga-cosmos': {
      mana: 14,
      xp: 41,
      sceneType: 'philosophy',
      concepts: ['Yoga', 'Brahman equals Atman', 'Subtle body', 'Chakras', 'Prana', 'Microcosm', 'Epistemological practice'],
      sources: SOURCE_SETS.vedicCore,
      related: ['vd-purusha', 'vd-dharma-rta', 'vd-oral-transmission'],
      connections: [
        {
          cultureId: 'kanaka',
          lessonId: 'km-ea-aloha',
          axis: 'Philosophy',
          note: 'Vedic Atman inquiry — "Who am I at my deepest?" — and Kānaka Maoli Ea — the breath and sovereignty of self — both ground identity in something larger than the individual personality, each within its own philosophical vocabulary.'
        }
      ]
    },

    'dt-songlines-intro': {
      mana: 13,
      xp: 37,
      sceneType: 'narrative',
      concepts: ['Songlines', 'Dreaming', 'Country', 'Oral geography', 'Knowledge system', 'Sacred places'],
      sources: SOURCE_SETS.dreamtimeCore,
      related: ['dt-celestial-navigation', 'dt-country-consciousness']
    },

    'dt-celestial-navigation': {
      mana: 11,
      xp: 31,
      sceneType: 'astronomy',
      concepts: ['Navigation', 'Stars', 'Constellations', 'Pleiades', 'Southern Cross', 'Seasonal markers'],
      sources: SOURCE_SETS.dreamtimeCore,
      related: ['dt-songlines-intro', 'vd-vedic-astronomy', 'dg-sirius-triplet']
    },

    'dt-country-consciousness': {
      mana: 12,
      xp: 34,
      sceneType: 'philosophy',
      concepts: ['Country', 'Kinship', 'Custodianship', 'Living systems', 'Reciprocal relationship', 'Ethics'],
      sources: SOURCE_SETS.dreamtimeCore,
      related: ['dt-songlines-intro', 'br-aloha-maat']
    },

    'dt-protocol-country': {
      mana: 13,
      xp: 36,
      sceneType: 'protocol',
      concepts: ['Protocol', 'Custodianship', 'Public knowledge', 'Restricted knowledge', 'Country', 'Authority'],
      sources: SOURCE_SETS.dreamtimeCore,
      related: ['dt-songlines-intro', 'mi-kaitiakitanga', 'km-wa-06']
    },

    'dt-seven-sisters': {
      mana: 14,
      xp: 38,
      sceneType: 'astronomy',
      concepts: ['Seven Sisters', 'Pleiades', 'Songline', 'Sky Country', 'Custodianship', 'Movement'],
      sources: SOURCE_SETS.dreamtimeCore,
      related: ['dt-celestial-navigation', 'dt-protocol-country', 'bridge-navigation-astronomy']
    },

    'dt-emu-sky': {
      mana: 13,
      xp: 36,
      sceneType: 'astronomy',
      concepts: ['Emu in the Sky', 'Dark constellations', 'Milky Way', 'Seasonal knowledge', 'Observation', 'Country'],
      sources: SOURCE_SETS.dreamtimeCore,
      related: ['dt-celestial-navigation', 'km-kumulipo', 'mi-te-po']
    },

    'dt-care-country': {
      mana: 13,
      xp: 36,
      sceneType: 'philosophy',
      concepts: ['Caring for Country', 'Repair', 'Language', 'Ceremony', 'Land care', 'Obligation'],
      sources: SOURCE_SETS.dreamtimeCore,
      related: ['dt-country-consciousness', 'mi-kaitiakitanga', 'bridge-ecology']
    },

    'dt-nations-map': {
      mana: 14,
      xp: 39,
      sceneType: 'protocol',
      concepts: ['Nations', 'Language groups', 'Country', 'AIATSIS map', 'Custodianship', 'Plurality'],
      sources: SOURCE_SETS.dreamtimeCore,
      related: ['dt-protocol-country', 'dt-songlines-intro', 'dt-care-country']
    },

    'mi-te-po': {
      mana: 13,
      xp: 36,
      sceneType: 'cosmology',
      concepts: ['Te Kore', 'Te Pō', 'Potential', 'Night', 'Whakapapa', 'Creation'],
      sources: SOURCE_SETS.maoriCore,
      related: ['km-kumulipo', 'dg-po-creation', 'ke-nun']
    },

    'mi-rangi-papa': {
      mana: 13,
      xp: 36,
      sceneType: 'cosmology',
      concepts: ['Ranginui', 'Papatūānuku', 'Tāne', 'Atua', 'Separation', 'Light'],
      sources: SOURCE_SETS.maoriCore,
      related: ['mi-te-po', 'zh-pangu-nuwa', 'km-kumulipo']
    },

    'mi-whakapapa': {
      mana: 12,
      xp: 34,
      sceneType: 'genealogy',
      concepts: ['Whakapapa', 'Whenua', 'Genealogy', 'Land', 'Responsibility', 'Relation'],
      sources: SOURCE_SETS.maoriCore,
      related: ['mi-rangi-papa', 'km-wakea', 'dt-country-consciousness']
    },

    'mi-hineahuone': {
      mana: 13,
      xp: 36,
      sceneType: 'genealogy',
      concepts: ['Tāne', 'Hineahuone', 'Kurawaka', 'Whenua', 'Breath', 'Human emergence'],
      sources: SOURCE_SETS.maoriCore,
      related: ['mi-whakapapa', 'km-wakea', 'dt-country-consciousness']
    },

    'mi-hinetitama': {
      mana: 14,
      xp: 38,
      sceneType: 'cosmology',
      concepts: ['Hine-tītama', 'Hine-nui-te-pō', 'Death', 'Boundary', 'Night', 'Return'],
      sources: SOURCE_SETS.maoriCore,
      related: ['mi-te-po', 'mi-hineahuone', 'km-kumulipo']
    },

    'mi-maui': {
      mana: 13,
      xp: 36,
      sceneType: 'navigation',
      concepts: ['Māui', 'Te Ika-a-Māui', 'Sun', 'Mahuika', 'Fire', 'World-shaping'],
      sources: SOURCE_SETS.maoriCore,
      related: ['mi-hinetitama', 'km-wa-16', 'bridge-navigation-astronomy']
    },

    'mi-kaitiakitanga': {
      mana: 12,
      xp: 34,
      sceneType: 'philosophy',
      concepts: ['Kaitiakitanga', 'Mauri', 'Tikanga', 'Mana', 'Tapu', 'Responsibility'],
      sources: SOURCE_SETS.maoriCore,
      related: ['mi-whakapapa', 'dt-country-consciousness', 'bridge-ecology']
    },

    'yo-ile-ife': {
      mana: 13,
      xp: 36,
      sceneType: 'cosmology',
      concepts: ['Ilé-Ifẹ̀', 'Olódùmarè', 'Obàtálá', 'Odùduwà', 'Waters', 'World making'],
      sources: SOURCE_SETS.yorubaCore,
      related: ['ke-creation-deep', 'dg-po-creation', 'mi-rangi-papa']
    },

    'yo-ase': {
      mana: 12,
      xp: 34,
      sceneType: 'language',
      concepts: ['Àṣẹ', 'Speech', 'Power', 'Ritual', 'Authority', 'Consequence'],
      sources: SOURCE_SETS.yorubaCore,
      related: ['bridge-word-creation', 'ke-ptah', 'yo-ifa']
    },

    'yo-ifa': {
      mana: 14,
      xp: 40,
      sceneType: 'epistemology',
      concepts: ['Ifá', 'Orí', 'Èṣù', 'Odù', 'Destiny', 'Crossroads'],
      sources: SOURCE_SETS.yorubaCore,
      related: ['yo-ase', 'ke-seshat', 'zh-dao']
    },

    'zh-dao': {
      mana: 13,
      xp: 36,
      sceneType: 'philosophy',
      concepts: ['Dao', 'Naming', 'Wu wei', 'Return', 'Pattern', 'Non-forcing'],
      sources: SOURCE_SETS.chineseCore,
      related: ['vd-nasadiya', 'yo-ifa', 'bridge-darkness']
    },

    'zh-yinyang': {
      mana: 13,
      xp: 36,
      sceneType: 'cosmology',
      concepts: ['Yin', 'Yang', 'Five Phases', 'Change', 'Balance', 'Correlative thinking'],
      sources: SOURCE_SETS.chineseCore,
      related: ['bridge-pairs', 'ke-ennead', 'zh-dao']
    },

    'zh-pangu-nuwa': {
      mana: 12,
      xp: 34,
      sceneType: 'cosmology',
      concepts: ['Pangu', 'Nüwa', 'Cosmic egg', 'Heaven and earth', 'Repair', 'World body'],
      sources: SOURCE_SETS.chineseCore,
      related: ['zh-yinyang', 'mi-rangi-papa', 'dt-country-consciousness']
    }
  };

  Object.entries(ENRICHMENTS).forEach(([lessonId, data]) => enrichLesson(lessonId, data));

  /* ═══════════════════════════════════════════════════════════════════════
     NEW RICHER KĀNAKA MAOLI LESSONS
  ═══════════════════════════════════════════════════════════════════════ */

  upsertLesson('kanaka', 'kanaka-cosmology', {
    id: 'km-mahina',
    num: 'KM·10',
    title: 'Kaulana Mahina — The Hawaiian Lunar Calendar as Ecological Intelligence',
    readTime: '12 min',
    mana: 14,
    xp: 38,
    sceneType: 'constellation',
    concepts: ['Mahina', 'Lunar calendar', 'Fishing', 'Planting', 'Observation', 'Timekeeping'],
    sources: SOURCE_SETS.kanakaCore,
    related: ['km-starcompass', 'km-loikalo', 'km-ahupuaa'],
    kidVersion: {
      summary: 'The Hawaiian lunar calendar uses the moon to guide fishing, planting, gathering, and ceremony. It teaches people to observe cycles instead of rushing time.',
      bigIdeas: [
        'The moon can help people track time.',
        'Different nights are good for different activities.',
        'Observation across many generations becomes science.'
      ],
      vocabulary: [
        { term: 'Mahina', meaning: 'Moon or month.' },
        { term: 'Anahulu', meaning: 'A ten-day period in the Hawaiian lunar month.' },
        { term: 'Kaulana Mahina', meaning: 'The Hawaiian lunar calendar.' }
      ],
      activity: 'Observe the moon for seven nights. Draw its shape each night and write one thing you notice.',
      reflection: [
        'How does the moon change?',
        'Why would farmers and fishers care about the moon?'
      ]
    },
    content: `
<p class="lead">Kaulana Mahina, the Hawaiian lunar calendar, is a system of timekeeping built from observation, memory, and ecological relationship. It does not treat time as empty numbers on a wall. It treats time as a living rhythm: moonlight, tides, fish behavior, plant growth, ceremony, and human responsibility moving together.</p>

<facts>29.5 days::Approximate lunar cycle|30::Common Hawaiian moon names|3 anahulu::Ten-day phases of the month|Observation::The foundation of the calendar</facts>

<h4>Time as Relationship</h4>
<p>In many modern systems, time is abstract: hours, dates, schedules, and deadlines. In Kaulana Mahina, time is relational. Each moon night carries qualities. Some nights are better for planting, some for fishing, some for gathering, some for rest and ceremony. The question is not only <em>what day is it?</em> but <em>what is the world doing right now?</em></p>

<h4>The Three Anahulu</h4>
<p>The Hawaiian lunar month is often organized into three broad ten-day periods called <strong>anahulu</strong>. The first grows in light, the second is fuller and more active, and the third declines toward darkness. These phases help learners understand the month as a breathing cycle: emergence, fullness, release, and return.</p>

<twocol left="Modern Calendar" right="Kaulana Mahina">A fixed grid of dates, useful for coordination but often detached from place. || A place-based calendar that asks people to watch moon, tide, growth, fish, weather, and ceremony together.</twocol>

<h4>Ecological Practice</h4>
<p>For farmers, moon phases could guide planting and harvesting. For fishers, moonlight and tides could affect feeding patterns and reef conditions. For communities, the moon helped organize ceremony, rest, and work. This is a form of science, but not science separated from culture. It is science carried through practice.</p>

<callout>The Hawaiian lunar calendar teaches a principle that modern sustainability urgently needs: good decisions require attention to cycles. A community that observes cycles can act with timing. A community that ignores cycles often mistakes speed for intelligence.</callout>

<reflect>
How does a lunar calendar change the way people understand time?
What cycles do you already observe in your daily life?
How could a moon-based calendar support ecological responsibility today?
</reflect>

<activity>
Begin a seven-night moon journal. Draw the moon, write the weather, note the tide if you can, and record one feeling or observation from the night.
</activity>
`
  });

  upsertLesson('kanaka', 'kanaka-land', {
    id: 'km-malamaina',
    num: 'KM·11',
    title: 'Mālama ʻĀina — Caring for Land as Ancestor, Teacher, and Future',
    readTime: '13 min',
    mana: 15,
    xp: 40,
    sceneType: 'watershed',
    concepts: ['Mālama ʻāina', 'Aloha ʻāina', 'Stewardship', 'Reciprocity', 'Restoration', 'Food sovereignty'],
    sources: SOURCE_SETS.ecology,
    related: ['km-ahupuaa', 'km-loikalo', 'km-wakea', 'bridge-genealogy-ecology'],
    kidVersion: {
      summary: 'Mālama ʻāina means caring for the land. But in Hawaiian thinking, the land also cares for people. This creates a relationship of giving and returning.',
      bigIdeas: [
        'Land is a relative and teacher.',
        'Care means action, not only feeling.',
        'The future depends on how we treat place now.'
      ],
      vocabulary: [
        { term: 'Mālama', meaning: 'To care for, protect, preserve, and tend.' },
        { term: 'ʻĀina', meaning: 'Land; that which feeds.' },
        { term: 'Aloha ʻāina', meaning: 'Love of land, expressed through responsibility.' }
      ],
      activity: 'Choose one place near you. Pick up trash, water a plant, or observe it carefully. Write what the place gave you back.',
      reflection: [
        'How can land be a teacher?',
        'What is one action that shows aloha ʻāina?'
      ]
    },
    content: `
<p class="lead"><strong>Mālama ʻāina</strong> means to care for the land, but the phrase carries more than environmental stewardship. ʻĀina means that which feeds. The land is not passive scenery. It is ancestor, provider, teacher, archive, and future. To mālama ʻāina is to accept relationship.</p>

<h4>Care as Reciprocity</h4>
<p>In a purely extractive model, land is valued by what can be taken from it. In a reciprocal model, land is valued by relationship: what it gives, what it teaches, what it requires, and what must be returned. This makes care practical. It includes restoring streams, maintaining loʻi, protecting reefs, learning place names, honoring burials, feeding people, and defending land from harm.</p>

<concepts>Mālama · ʻĀina · Aloha ʻāina · Reciprocity · Restoration · Responsibility</concepts>

<h4>ʻĀina as Archive</h4>
<p>Place remembers. A stream remembers rainfall patterns. A fishpond remembers community labor. A terrace remembers hands that built it. A place name remembers an event, a species, a wind, a chief, a plant, or a warning. When people lose relationship with place, they do not only lose land. They lose a library.</p>

<callout type="gold">Mālama ʻāina is not only about protecting nature. It is about protecting the relationship that allows culture, food, language, and future generations to live.</callout>

<reflect>
What does it mean to say that land is an archive?
How is caring for land different when the land is understood as family?
What would a technology platform look like if it was designed around mālama ʻāina?
</reflect>

<activity>
Choose a place and make a care plan for it. Include one action for water, one for plants or animals, one for people, and one for memory or story.
</activity>
`
  });

  upsertLesson('kanaka', 'kanaka-language', {
    id: 'km-protocol',
    num: 'KM·12',
    title: 'Protocol, Pule, and Respect — How Knowledge Is Approached',
    readTime: '11 min',
    mana: 13,
    xp: 36,
    sceneType: 'balance',
    concepts: ['Protocol', 'Pule', 'Kapu', 'Respect', 'Knowledge ethics', 'Permission'],
    sources: SOURCE_SETS.kanakaCore,
    related: ['km-olelo', 'km-hula', 'km-laau', 'ke-maat'],
    kidVersion: {
      summary: 'Protocol means the respectful way to approach people, places, plants, knowledge, and ceremony. It teaches that not everything should be taken just because we can access it.',
      bigIdeas: [
        'Respect comes before learning.',
        'Some knowledge has protocols and responsibilities.',
        'Permission matters.'
      ],
      vocabulary: [
        { term: 'Pule', meaning: 'Prayer.' },
        { term: 'Kapu', meaning: 'Sacred restriction, boundary, or protocol.' },
        { term: 'Protocol', meaning: 'A respectful process for approaching knowledge or place.' }
      ],
      activity: 'Write three respectful steps before entering a sacred or important place.',
      reflection: [
        'Why should learners ask permission?',
        'What is the difference between learning and taking?'
      ]
    },
    content: `
<p class="lead">Knowledge is not approached casually in Hawaiian traditions. Some knowledge is public. Some is familial. Some is sacred. Some requires training, permission, ceremony, or kuleana. Protocol is the bridge between curiosity and respect.</p>

<h4>Why Protocol Exists</h4>
<p>Protocol is not a barrier designed to keep people away. It is a relational structure that protects people, places, ancestors, and the knowledge itself. It asks: Who are you? Why are you here? Who gave permission? What responsibilities come with what you learn?</p>

<twocol left="Access" right="Kuleana">Access asks, Can I get this information? || Kuleana asks, What responsibility comes with receiving this knowledge?</twocol>

<h4>Pule and Preparation</h4>
<p><strong>Pule</strong> is prayer, but it is also alignment. Before gathering plants, entering certain places, beginning ceremony, or teaching sacred knowledge, pule sets intention. It reminds the learner that knowledge is alive and relationship-based.</p>

<callout>In a digital platform, protocol matters even more. Technology can copy, remix, and distribute knowledge quickly. Cultural respect requires slowing down enough to ask whether something should be copied, how it should be framed, and who it belongs to first.</callout>

<reflect>
What is the difference between access and kuleana?
How should a learning platform protect cultural knowledge from becoming decoration?
What protocols should guide how learners approach sacred or community-held knowledge?
</reflect>

<activity>
Create a digital protocol card for this platform. Include: respect, source, permission, context, and responsibility.
</activity>
`
  });

  /* ═══════════════════════════════════════════════════════════════════════
     NEW RICHER KEMET LESSONS
  ═══════════════════════════════════════════════════════════════════════ */

  upsertLesson('kemet', 'kemet-cosmology', {
    id: 'ke-duat',
    num: 'KE·10',
    title: 'The Duat — The Sun’s Night Journey and the Knowledge That Carries It',
    readTime: '10 min',
    mana: 15,
    xp: 40,
    sceneType: 'primordial',
    concepts: ['Duat', 'Ra', 'Night journey', 'Twelve hours', 'Aaru', 'Transformation'],
    sources: SOURCE_SETS.kemetCore,
    related: ['ke-maat', 'ke-nun', 'bridge-darkness'],
    kidVersion: {
      summary: 'The Duat is a mysterious night world where the sun travels, the soul is tested, and renewal becomes possible. It teaches that darkness can be a place of transformation.',
      bigIdeas: [
        'Night can be a journey, not just an ending.',
        'Transformation requires tests and guidance.',
        'Renewal comes after moving through darkness.'
      ],
      vocabulary: [
        { term: 'Duat', meaning: 'A night-world or underworld of transformation.' },
        { term: 'Ra', meaning: 'A solar deity connected to the sun journey.' },
        { term: 'Aaru', meaning: 'The Field of Reeds, an ideal renewed realm.' }
      ],
      activity: 'Draw the sun’s twelve-hour night journey. At each hour write one quality needed to grow: courage, truth, patience, kindness, memory.',
      reflection: [
        'Why do stories use night as a place of change?',
        'What helps people move through hard times?'
      ]
    },
    content: `
<p class="lead">Every evening the sun goes down in the west, and every morning it comes up in the east. Where is it in between? The Egyptians had an answer, and they wrote it on the walls of their kings’ tombs: it travels through the Duat, the hidden region of the night, hour by hour, and is born again at dawn.</p>

<p>Budge, who spells it Tuat, is careful about where the Duat was. In his account of the Book of the Dead he says it wasn’t underground, at least not at first, and it wasn’t in the sky. It lay at the borders of the visible world, in the outer darkness. And it wasn’t a comfortable place. The scribe Ani, arriving there in chapter 175, says so plainly:</p>

<scripture title="Book of the Dead, chapter 175" cite="from the Papyrus of Ani · as given by E. A. Wallis Budge, The Book of the Dead (British Museum, 1920)">
What is this to which I have come?
There is neither water nor air here,
its depth is unfathomable,
it is as dark as the darkest night,
and men wander about here helplessly.
</scripture>

<p>That’s honest. Nothing in it pretends death is pleasant. Budge adds that it was “the land where nothing grew.” And yet the same book holds the other side. When the sun sets, it doesn’t leave the dead behind. It goes to them. In a hymn to Ra at his setting, from chapter 15:</p>

<scripture title="Book of the Dead, chapter 15" cite="Hymn to Ra at his setting · as given by E. A. Wallis Budge, The Book of the Dead (British Museum, 1920)">
All the beautified dead in the Tuat receive him in the horizon of Amentt …
The lords of the mansions of the Tuat stretch out their hands to thee from their abodes …
and the hearts of the lords of the Tuat rejoice
when thou sendest thy light into Amentt …
Thou hearkenest to the petitions of those who are in their tombs,
thou dispellest their helplessness and drivest away evil from them.
Thou givest breath …
</scripture>

<p>So the night isn’t empty of light for everyone. Our night is the dead’s day. The sun that leaves us goes to shine on those in the Duat, and they reach out their hands to it. The world above and the world below take turns.</p>

<h4>A book of knowing</h4>

<p>The fullest map of that journey is a work the Egyptians called the Book of what is in the Duat, now usually called the Amduat. It was painted on the walls of royal tombs in the Valley of the Kings, and Budge translated it from those copies, chiefly the tomb of Seti I. Here is how it names itself:</p>

<scripture title="The Book of what is in the Duat (Amduat), its title" cite="royal tomb copies · translated by E. A. Wallis Budge, The Egyptian Heaven and Hell, vol. I (1905)">
The writings and the drawings of the hidden palace …
containing the knowledge of the souls of the Tuat,
and the knowledge of the secret souls,
and the knowledge of the doors and the ways
through and on which the great god journeyeth …
and the knowledge of the hours and of their gods …
and the knowledge of the speeches which he maketh to them.
</scripture>

<p>Count how many times it says knowledge. The book isn’t a story told for its own sake. It’s a body of knowledge: the names of the hours, the doors, the beings along the way, the words that are spoken. And it keeps telling you why that matters. At the end of the third hour: “Whosoever knoweth these things shall have both his habitation and his bread with Ra.” In the seventh, where the great serpent Apep blocks the way and the words of power of Isis turn it back, the text says that whoever utters them will be among those in the boat of Ra, “both in heaven and upon earth; but whosoever knoweth not these figures shall not know how to repulse” the enemy. In the eleventh, whoever makes an exact copy of the forms and knows it “shall be a spirit well equipped both in heaven and earth.”</p>

<p>That’s the thread that runs through these Kemet writings: knowledge carries you. In <a href="#ke-ptah">Ptah and Thoth</a> the heart knows and the tongue speaks things into being; here, knowing the names and the ways is what gets you through the dark. And notice “both in heaven and upon earth.” The book isn’t only for after death. What you know about the night is meant to hold here too.</p>

<p>The night has twelve hours, and the Amduat gives each one a region of its own, with its own gate, its own city and its own gods. The sun travels them in a boat, and in this book he is not the bright disk of noon. Budge calls him “the dead Sun-god Af,” and he stands in a shrine in the form of a ram-headed man, with the disk on his head. In the fourth and fifth hours the path leaves the river and crosses the kingdom of Seker, “he who is on his sand,” and the crew leave their boat for one whose two ends are serpents’ heads, dragged along by four gods. In the seventh he meets Apep. All along the way are beings who help and beings who oppose, and the ones he passes cry out to him, and wail for him after he has gone by.</p>
<h4>The twelfth hour</h4>

<p>Then comes the last hour, and the strangest image in the book. The text calls this place “the uttermost limit of thick darkness,” and it says Nut and Nu are both there, the sky and the first water, for the birth of the god. Then:</p>

<scripture title="The Book of what is in the Duat (Amduat), the Twelfth Hour" cite="royal tomb copies · translated by E. A. Wallis Budge, The Egyptian Heaven and Hell, vol. I (1905)">
His gods draw him along by a cord,
and he entereth into his tail and cometh forth from his mouth,
and cometh to the birth under the form of Khepera …
He taketh up his place … at the end of the thick darkness,
and his hands seal up the Tuat.
Then this great god taketh up his position in the Eastern Horizon of heaven,
and Shu receiveth him, and he cometh into being in the East.
</scripture>

<p>The old sun is pulled through a great serpent, in at the tail and out at the mouth, backward through its whole body, and comes out new. Budge points out that the beetle of Khepera now rides at the front of the boat where the disk sat in the hour before. Khepera, the becoming, the same name the creator had when he first rose out of <a href="#ke-nun">Nun</a>. And look who is waiting: Nu, the water from the beginning, and Nut, who gives birth to the sun each morning, and Shu, who holds up the sky in <a href="#ke-ennead">the Ennead</a> and receives the newborn sun into it. Every dawn is the first morning again, with the whole family present.</p>

<p>So the Duat isn’t only where things end. It’s where they’re remade. The sun goes in old and comes out young, and the hope written on those tomb walls was that the king, and in time anyone who knew the words, would travel in that boat and come out with it.</p>

<h4>What the night really does</h4>

<p>We know the sun doesn’t travel anywhere at night. The Earth turns, and night is our side of the planet facing away, sitting in its own shadow. The sun never stops shining; it’s shining on the other half of the world while we’re in the dark, which is not so far from the hymn’s picture of the light going to the dead while the living sleep. And the end of “thick darkness” is real and measurable: the sky starts to lighten long before sunrise, because sunlight coming over the curve of the Earth is scattered by the high air while the sun itself is still below the horizon, the same scattering that makes the day sky blue (<src ref="rayleigh-1871">Rayleigh 1871</src>). Dawn begins in the sky before it reaches the ground.</p>

<p>There’s a second thing the night does, closer to the Amduat’s concern with knowledge. When we sleep, the brain isn’t idle. Sleep plays an active part in fixing what we learned during the day into lasting memory, replaying and reorganizing it, and people remember better after a night’s sleep than after the same hours awake (<src ref="diekelmann-born-2010">Diekelmann &amp; Born 2010</src>). The Book of the Dead has its own small version of that hope: Budge notes that chapter 25 “restored to him his memory,” so the dead would still know who they were. Knowledge is what the Duat asks for, and knowledge, in a sense, is what our own nights rebuild. That’s a likeness of shape, not proof of anything about the Duat.</p>

<h4>Pō and the Duat</h4>

<p>The <a href="#km-kumulipo">Kumulipo</a> starts with a darkened sun too. Its third line: <em>“O ke au i kukaʻiaka ka la,”</em> at the time when the sun was darkened. But the two darks work differently. In the Kumulipo, <a href="#km-wa-01">Pō</a> is where everything comes from. The night gives birth, wā after wā, and only after seven wā does the chant turn toward Ao and the people of <a href="#km-mookuauhau">the genealogy</a>. It is a beginning, told once, in order. The Duat is a passage made every night, and again at every death. Pō births the world. The Duat renews it.</p>

<p>There is a place where they meet. In Hawaiian tradition the dead also go into Pō, into the realm of the ancestors, and there are known places on the islands, the <em>leina a ka ʻuhane</em>, where spirits leap from the land into it. Pō is where life came from, and where the dead return. That’s a circle, not a straight line, and in that way it is close to the Duat, where the sun goes into the dark each night so that it can come out new. The way I read both, darkness isn’t the end of a life, and knowledge is what carries you through it: in Kemet the names of the hours and the words of power, for us the chant that keeps every generation in its place and remembers where we came from.</p>

<details class="kumu-research">
  <summary>Research notes, sources and corrections</summary>
  <div class="kumu-research__body">
    <p><strong>The texts quoted.</strong> The Amduat’s title and its Third, Seventh, Eleventh and Twelfth Hours are quoted from <src ref="budge-1905-amtuat">Budge, The Egyptian Heaven and Hell, vol. I (1905)</src>, read in the Internet Archive text, which is a scan with garbled hieroglyphic passages; the English was checked line by line. Budge’s own errata correct the name of the Twelfth Division’s city, which is not used here. Book of the Dead chapters 15 and 175 and the note on chapter 25 are from <src ref="budge-1920-bod">Budge, The Book of the Dead (1920)</src>; the chapter 175 lines are Budge’s rendering as given in that summary. Modern editions, especially Erik Hornung’s work on the Amduat and the other books of the night, have not yet been read for this platform.</p>
    <p><strong>Dating.</strong> The Amduat is known from royal tombs of the New Kingdom in the Valley of the Kings, from the early Eighteenth Dynasty on (about the fifteenth century BCE); Budge used the copies there, chiefly that of Seti I. Its ideas may be older than the first surviving copy. The precise date of the earliest copy has not been checked here.</p>
    <p><strong>Not yet read here.</strong> The Book of Gates, the other great book of the night hours, is in Budge’s second volume and has not yet been read. The Hawaiian tradition of the <em>leina a ka ʻuhane</em>, the spirits’ leaping places into Pō, is well known but is not yet sourced on this platform.</p>
    <p><strong>A correction.</strong> The earlier version of this writing spoke of “twelve gates” the soul must pass, of the soul being “tested” in the Duat, and of the Duat as a “disciplined model of transformation.” Gates belong to the Book of Gates; the Amduat’s divisions are hours. The weighing of the heart belongs to the Hall of judgment in Book of the Dead chapter 125, which is taken up in <a href="#ke-maat">Maʻat</a>. The Field of Reeds is a Book of the Dead idea and is not discussed here.</p>
    <p><strong>The science, by how settled it is.</strong> Established: night as the Earth’s shadow from its rotation; twilight from sunlight scattered in the upper atmosphere (<src ref="rayleigh-1871">Rayleigh 1871</src>); sleep’s active role in consolidating memory (<src ref="diekelmann-born-2010">Diekelmann &amp; Born 2010</src>). The science papers are cited from their published records; their full texts have not been read for this platform.</p>
    <p><strong>How the comparisons are meant.</strong> Nothing here says the Egyptians knew the Earth turns, or that sleep science confirms the Duat. The comparisons are about the shape of ideas.</p>
  </div>
</details>
`
  });

  upsertLesson('kemet', 'kemet-arts', {
    id: 'ke-seshat',
    num: 'KE·11',
    title: 'Seshat — The Lady of the House of Books and the Builder’s Measure',
    readTime: '9 min',
    mana: 14,
    xp: 38,
    sceneType: 'constellation',
    concepts: ['Seshat', 'Writing', 'Measurement', 'Architecture', 'Scribes', 'Recordkeeping'],
    sources: SOURCE_SETS.kemetCore,
    related: ['ke-medunetjer', 'ke-ptah', 'km-olelo'],
    kidVersion: {
      summary: 'Seshat is connected with writing, measuring, counting, architecture, and records. She shows that knowledge needs careful memory and accurate tools.',
      bigIdeas: [
        'Writing preserves memory.',
        'Measurement helps build stable things.',
        'Knowledge systems need keepers.'
      ],
      vocabulary: [
        { term: 'Seshat', meaning: 'A Kemetic figure associated with writing, measurement, and recordkeeping.' },
        { term: 'Scribe', meaning: 'A trained writer and keeper of records.' }
      ],
      activity: 'Measure a room, desk, or small object carefully. Draw it and label your measurements like a young architect-scribe.',
      reflection: [
        'Why does accuracy matter?',
        'What records should a community preserve?'
      ]
    },
    content: `
<p class="lead">Even her name is uncertain. Budge, writing in 1904, says the sign for her is usually read Sefkhet-aabut, that “Seshat” had also been proposed, and that <em>“both readings are merely guesses, for the phonetic value of the sign has not yet been ascertained.”</em> Seshat is the reading most people use now. What isn’t in doubt is what she did. She was the one who wrote things down, counted them, and measured them out.</p>

<h4>The lady of the house of books</h4>

<p>Budge describes how she appears in temple pictures. She wears a panther skin and a sign on her head like a star or flower with seven points under a pair of inverted horns. In her hands are a scribe’s palette and a writing reed, and her title is <em>“the great one, the lady of the house of books.”</em> In another picture she holds a reed in one hand and in the other a cartouche, the oval that holds a name. Budge reads her there as a recorder of names, <em>“that her associate Thoth might declare them before Osiris.”</em> Thoth speaks the judgement; Seshat keeps the record of who you were.</p>

<p>And in another scene she holds a notched palm branch and seems to be counting the notches. Budge says the notched palm branch as a sign for counting years goes back to a custom probably older than the dynasties, and he calls her here <em>“the chronographer and chronologist.”</em> She is said to write down a king’s reign on her register as <em>“hundreds of thousands of thirty-year periods.”</em> Budge sums her up as <em>“the inventor of letters, the lady of the builder’s measure, and the founder of architecture.”</em> In the Book of the Dead she builds the dead person’s house: <em>“it was built for me by the goddess Sefekh-aabut (or Sesheta), and the god Khnemu set it up for me upon its walls”</em> (chapter 57).</p>

<h4>Counting the years</h4>

<p>Her counting wasn’t only in pictures. The oldest royal annals Egypt has left are on a broken slab of dark diorite now in Palermo, which Breasted translated in 1906. It listed the kings from before the First Dynasty into the Fifth, and under each king every year got its own box. Each box held the year’s name, taken from its chief event, and as time went on the years were named for the count itself: <em>“Year of the Seventh Occurrence of the Numbering of Gold and Lands.”</em> Breasted says the Palermo Stone shows us the origin of the Egyptian way of dating. The years were numbered by counting the country.</p>

<p>And at the bottom of each box is a measurement in cubits, palms and fingers. Breasted says these have been thought to be the height of that year’s Nile flood, though in 1906 he called that <em>“very uncertain”</em>. If they are, someone was measuring the river every year and writing it down beside the king’s deeds.</p>

<p>On that same stone, in the reign of one of the earliest kings, whose name is broken away, two entries name Seshat:</p>

<scripture title="The Palermo Stone, front" cite="as translated by James Henry Breasted, Ancient Records of Egypt, vol. I (1906), §§ 109, 115">
Stretching of the Cord (for) the House (called):
“Thrones-of-the-Gods,”
(by) the priest of (the goddess) Seshat.
Great Door.
4 cubits, 2 palms.

Birth of Seshat and Mefdet.
3 cubits, 5 palms, 2 fingers.
</scripture>

<p>“Stretching the cord” was the ceremony that laid out a new temple on the ground. The cord marked its lines before a stone was set. Breasted, in his surgical papyrus edition, calls the word for that cord “an ancient ceremonial word occurring only in the temple foundation ceremony.” So the same goddess counted the years and stretched the lines of the gods’ houses, and on the oldest record we have, her priest is already doing it, with the year’s measurement written underneath.</p>

<h4>Thoth writes, Seshat counts</h4>

<p>Much later, Queen Hatshepsut had the treasures of her expedition to Punt carved on the walls of her temple at Deir el-Bahri, and she had the counting carved too. Breasted translates the scenes. The myrrh is measured out for Amon, and <em>“the lord of Khmunu (Thoth) records them in writing; Sefkhet counts the numbers.”</em> Beside a great pair of scales, gold in rings on one side and weights shaped like cattle on the other, stand the words:</p>

<scripture title="Deir el-Bahri, the Punt reliefs of Hatshepsut" cite="as translated by James Henry Breasted, Ancient Records of Egypt, vol. II (1906), §§ 280–282">
The balances, accurate and true, of Thoth,
which the King of Upper and Lower Egypt, Makere (Hatshepsut),
made for her father, Amon …
in order to weigh the silver, gold, lapis lazuli, malachite,
and every splendid costly stone …

Before Sefkhet:
Recording in writing, reckoning the numbers,
summing up in millions, hundreds of thousands,
tens of thousands, thousands, and hundreds.
</scripture>

<p>It’s the balance from <a href="#ke-maat">the Hall of Maati</a> again, the scales that have to be accurate and true, and here they’re weighing gold for a temple. Seshat stands in front of them doing the sums.</p>

<p>Breasted adds a footnote to the queen’s name in these scenes: it has been erased. After Hatshepsut died, her name was cut out of many of her monuments. So the same wall shows both sides of a record. Seshat was there to make sure the count was right and the name was kept, and someone later came with a chisel to take a name away. A record is only as safe as the people who keep it.</p>

<h4>What the science says about measuring</h4>

<p>Egyptian builders measured with real precision. The great pyramids at Giza are lined up with true north to within a fraction of a degree, and nobody had a compass. In 2000 Kate Spence proposed that the builders found north by watching two stars circling the pole and waiting until they lined up one above the other, and she used the slow drift of those stars over the centuries to suggest dates for the pyramids (<src ref="spence-2000">Spence 2000</src>). Her method for the dating is debated, but the alignment itself is measured fact. Later temple texts are said to describe the cord being stretched by sighting the stars; they have not yet been read for this platform.</p>

<p>The other science is the counting itself. Records kept long enough become data. The Nile’s flood was measured year after year in Egypt for well over a thousand years, and in 2005 Dmitri Kondrashov, Yizhak Feliks and Michael Ghil analysed the surviving yearly records from 622 to 1922 CE and found regular cycles in them, rhythms tied to climate across the Indian Ocean and the Atlantic (<src ref="kondrashov-2005">Kondrashov, Feliks &amp; Ghil 2005</src>). Those records come from long after the Palermo Stone, but they come from the same habit: measure the river every year and write it down.</p>

<h4>The one who knew the plans</h4>

<p>In Hawaiʻi, when a king wanted to build a new <em>luakini</em>, a temple of the highest kind, Malo says the first person sent for was the <em>kahuna kuhikuhi puʻuone</em>:</p>

<scripture title="Davida Malo, Moʻolelo Hawaiʻi, chapter XXXVII, Concerning the Luakini" cite="sections 14–15 · translated by Nathaniel B. Emerson, Hawaiian Antiquities (1903), p. 213">
It was his function to exhibit a plan of the heiau to the king;
because this class of persons were thoroughly educated
in what concerned a heiau.
They were acquainted with the heiaus which had been built
from the most ancient times, from Hawaii to Kauai;
some of which had gone into ruins.
These kuhi-kuhi-puu-ones knew all about these old temples
because they had studied them on the ground,
had seen their sites and knew the plans of them all …
he first made a sort of plan of the heiau on the ground
and exhibited it to the king with an explanation of all its parts.
</scripture>

<p>Emerson notes what the name means: one who points out the sand heaps, because the design was first laid out in sand. Malo gives the rule for laying it out: if the heiau faced west or east, the <em>lana-nuʻu-mamao</em>, the tower of the images, stood at the north end, and if it faced north or south, at the east end. Elsewhere he says the kuhikuhi puʻuone also chose the site itself, and were held in high esteem.</p>

<p>That is the same knowledge Seshat stood for: the plan before the building, the measurement before the stone, and a memory of every temple that came before. In Egypt it was given a goddess with a reed and a cord. In Hawaiʻi it was held by people trained to carry it, who walked the old sites and kept the plans in their heads. The Hawaiian way of counting time by the moon is in <a href="#km-mahina">Mahina</a>, and finding direction by the stars in <a href="#km-starcompass">the star compass</a>.</p>

<details class="kumu-research">
  <summary>Research notes, sources and corrections</summary>
  <div class="kumu-research__body">
    <p><strong>The texts quoted.</strong> Seshat’s pictures, titles and Book of the Dead chapter 57 are from <src ref="budge-1904-gods">Budge, The Gods of the Egyptians, vol. I (1904)</src>, pages 424–426. The Palermo Stone and the Punt reliefs are from <src ref="breasted-1906-records">Breasted, Ancient Records of Egypt, vols. I–II (1906)</src>; Breasted says his Palermo Stone translation largely follows Schaefer and Sethe. The note on the word for “cord” is from <src ref="breasted-1930-smith">Breasted (1930)</src>, the commentary on Case 7. Malo is quoted from <src ref="malo-emerson-1903">Malo, trans. Emerson (1903)</src>, chapter XXXVII, sections 14–17, and chapter XXI, section 26 (about page 106), on the esteem of the kuhikuhi puʻuone; Emerson’s note on the name is his own. Modern studies of Seshat and of the foundation ceremony, including the later temple texts at Edfu and Dendera that describe it in detail, have not yet been read for this platform.</p>
    <p><strong>Uncertain points.</strong> The reading of the goddess’s name is uncertain, as Budge says. Whether the Palermo Stone’s yearly numbers are Nile heights was “very uncertain” to Breasted; it is commonly accepted now but has not been checked here against a modern study. The erasure of Hatshepsut’s name is noted by Breasted; why and when it was done has not been read here.</p>
    <p><strong>Corrections.</strong> The earlier version of this writing gave no primary sources. It also compared Seshat to “a digital knowledge platform,” which was not a reading of any text, and has been removed.</p>
    <p><strong>The science, by how settled it is.</strong> Established: the close alignment of the Giza pyramids to true north. Proposed and debated: Spence’s star method and the dates she drew from it (<src ref="spence-2000">Spence 2000</src>). Established: regular oscillations in the long Nile flood record (<src ref="kondrashov-2005">Kondrashov, Feliks &amp; Ghil 2005</src>). Both papers are cited from their published records; their full texts have not been read for this platform.</p>
    <p><strong>How the comparisons are meant.</strong> Nothing here says the kuhikuhi puʻuone and the priests of Seshat were alike in their rites, or that one tradition borrowed from the other. Both keep the knowledge of how to lay out a sacred building, and that is the comparison.</p>
  </div>
</details>
`
  });

  upsertLesson('kemet', 'kemet-arts', {
    id: 'ke-celestial-nile',
    num: 'KE·12',
    title: 'The Nile, the Stars and the Year — Sothis, the Flood and the Moon',
    readTime: '9 min',
    mana: 14,
    xp: 38,
    sceneType: 'starcompass',
    concepts: ['Nile', 'Sopdet', 'Sirius', 'Calendar', 'Inundation', 'Astronomy'],
    sources: SOURCE_SETS.kemetCore,
    related: ['ke-seshat', 'km-mahina', 'bridge-navigation-astronomy'],
    kidVersion: {
      summary: 'Kemetic people watched the Nile, the stars, and the seasons. The star Sopdet, known as Sirius, was connected with important timing and renewal.',
      bigIdeas: [
        'Stars can help track seasons.',
        'Rivers shape calendars and civilization.',
        'Sacred timekeeping connects sky and earth.'
      ],
      vocabulary: [
        { term: 'Sopdet', meaning: 'A star/deity associated with Sirius.' },
        { term: 'Inundation', meaning: 'The seasonal flooding of the Nile.' },
        { term: 'Calendar', meaning: 'A system for organizing time.' }
      ],
      activity: 'Draw a river, a star, and a field. Show how sky timing could help farming.',
      reflection: [
        'Why would a river civilization care about stars?',
        'How does the sky help people prepare?'
      ]
    },
    content: `
<p class="lead">Egypt’s year began with the river. Breasted puts it plainly in his 1906 chronology: <em>“The Egyptian began his year at the advent of the inundation, and this event, by a happy accident, approximately coincided with the reappearance of Sirius (Sothis) at sunrise on the eastern horizon, after he had been for some length of time invisible.”</em> A flood and a star, arriving together. That’s the whole calendar in one sentence, and the rest of the story is about how the two drifted apart.</p>

<h4>The star that makes the fruits</h4>

<p>Sirius, which the Egyptians called Sopdet and the Greeks Sothis, is the brightest star in the night sky. For part of each year it’s too close to the sun to see. Then one morning it shows again, just for a moment, low in the east before sunrise. That first morning is called its heliacal rising, and in Egypt it came in midsummer, when the Nile began to rise.</p>

<p>The Pyramid Texts tie the two together with a pun. Speaking to Osiris, who was the grain and the green fields, they say:</p>

<scripture title="Pyramid Texts § 1065" cite="as translated by James Henry Breasted, Development of Religion and Thought in Ancient Egypt (1912), p. 22">
The beloved daughter, Sothis,
makes thy fruits (rnpwt)
in this her name of “Year” (rnpt).
</scripture>

<p>The word for year and the word for fruits are almost the same in Egyptian, and the text plays on it. Sothis is the star of Isis, Osiris’s sister, and her return brings the flood, and the flood brings the harvest. The star’s name and the year’s name become one.</p>

<p>The year itself was built from the land. Breasted describes three seasons of four months each, with thirty days to a month: the season of the inundation, when the fields were under water; the season of sowing, when the water went down; and the season of harvest. Twelve months of thirty days make 360, and five more days were added to reach 365. Breasted calls it a <em>“remarkably rational calendar.”</em></p>

<h4>A quarter of a day</h4>

<p>But the star doesn’t keep a 365-day year. Sirius comes back about every 365 and a quarter days. So every four years the calendar’s New Year’s Day arrived one day earlier against the star, and the gap kept growing. It took 1,460 years for the calendar to slip all the way round and meet the star again. This is called the Sothic cycle; Breasted notes, from the Roman writer Censorinus, that a new one began in the 140s CE.</p>

<p>Within one life the slip was small. Breasted says a peasant of fifty or sixty <em>“hardly remarked that the seasons were now ten or twelve days later in the calendar than when he was a lad of ten.”</em> But over centuries the names of the seasons came loose from the weather they were named for, and the texts show it. In the Middle Kingdom, the treasurer Harurre was sent to the malachite mines of Sinai and arrived in a month the calendar called the second season, which should have been cool. He left an inscription for the officials who would come after him:</p>

<scripture title="Inscription of Harurre at Serabit el-Khadem, Sinai" cite="as translated by James Henry Breasted, Ancient Records of Egypt, vol. I (1906), §§ 735–736">
I arrived in this land in the third month of the second season,
although it was not the season for going to this Mine-land …
Let not your faces flinch on that account;
behold, Hathor will turn it to profit …
The highlands are hot in summer,
and the mountains brand the skin.
</scripture>

<p>The calendar said winter. The mountains said summer. The calendar had walked away from the sun, and he was there in the heat to prove it.</p>

<p>The priests kept watching the star anyway. Among papyri found at Kahun is a letter from a temple official of the Twelfth Dynasty telling his staff that the feast of the Rising of Sothis would fall on the fifteenth day of the eighth month, so they could prepare. Breasted says the temple accounts from the same papyri record the offerings for the feast the next day. The calendar on the page and the star in the sky had drifted months apart, and someone still had to go out before dawn and look.</p>

<h4>What the science says about the star and the flood</h4>

<p>Breasted called the match between Sirius and the flood <em>“a happy accident,”</em> and that’s right. The star doesn’t cause the flood. The Nile rises in summer because of monsoon rains falling far to the south on the highlands of Ethiopia, which pour down the Blue Nile weeks later. The rise of the river and the return of the star happened to fall in the same weeks, and the Egyptians noticed and held on to it. The flood itself was never perfectly regular. The long yearly records of its height show cycles tied to climate over the Indian and Atlantic oceans (<src ref="kondrashov-2005">Kondrashov, Feliks &amp; Ghil 2005</src>).</p>

<p>The star’s return is also less exact than it sounds. Whether you can first see Sirius on a given morning depends on how clear the air is near the horizon, how high you stand, and how good your eyes are. The astronomer Bradley Schaefer has studied how those conditions affect the date of the first sighting of Sirius, and what that means when historians use the old Sothis dates to fix the years of kings (<src ref="schaefer-2000">Schaefer 2000</src>). The priests who went out to watch were doing real observing, with the same limits any observer has.</p>

<h4>Counting by the moon</h4>

<p>Breasted praises the Egyptians for one more thing: they <em>“boldly abandoned the lunar month as the basis of the calendar,”</em> because twelve moons don’t fit a solar year, and chose months of a fixed thirty days instead. Hawaiʻi went the other way, and kept the moon. Davida Malo describes the year in his chapter on <em>“The Divisions of the Year”</em>:</p>

<scripture title="Davida Malo, Moʻolelo Hawaiʻi, chapter XII" cite="sections 2–9 and 12 · translated by Nathaniel B. Emerson, Hawaiian Antiquities (1903), pp. 53–55">
The year was divided into two seasons, Kau and Hoo-ilo.
Kau was the season when the sun was directly overhead,
when daylight was prolonged, when the trade-wind prevailed …
Hoo-ilo was the season when the sun declined towards the south,
when the nights lengthened …
The months in Kau were Iki-iki, answering to May,
at which time the constellation of the Pleiades set at sunrise …
There were thirty nights and days in each month …
These names were given to the different nights
to correspond to the phases of the moon …
The first appearance of the moon at evening in the west
marked the first day of the month.
It was called Hilo on account of the moon’s slender, twisted form.
</scripture>

<p>It’s built the same way as Egypt’s, from what the land and sky were doing. Two seasons instead of three, but each month named by what happened in it: the ʻōhiʻa fruit ripening, the cane tassel opening, the mullet spawning, the flying-fish swarming. And the year was set by a star cluster at dawn, the Pleiades, Makaliʻi, setting at sunrise in Ikiiki, the way Egypt set its year by Sirius rising at sunrise. The nights were counted, not the days, and each had a name for the shape of the moon. Emerson adds that the month names differed from island to island.</p>

<p>The first night of the month is Hilo. That’s the night the Kumulipo gives to the first-born, in the lines where Wākea orders the sun, the moon and the nights: <em>“O ka po io Hilo no mua ia,”</em> the night to Hilo for the first-born (line 1801, read in <a href="#ke-maat">Maʻat</a>). A people that counted by the moon put the moon’s first night into its genealogy. The full Hawaiian moon calendar, night by night, is in <a href="#km-mahina">Mahina</a>, and the star knowledge in <a href="#km-starcompass">the star compass</a>.</p>

<p>Both peoples were holding the same thing: a year that has to fit the sky, a river or an ocean, and the work of the people. Egypt chose a fixed count and let it drift, and kept watching the star to know where it really was. Hawaiʻi counted the moon’s nights and watched the stars and the fish and the fruit to keep the months true.</p>

<details class="kumu-research">
  <summary>Research notes, sources and corrections</summary>
  <div class="kumu-research__body">
    <p><strong>The texts quoted.</strong> The calendar, the Sothic cycle, the drift and the inscription of Harurre are from <src ref="breasted-1906-records">Breasted, Ancient Records of Egypt, vol. I (1906)</src>, §§ 38–46 and 735–736. The Kahun letter is given as Breasted summarizes it there; its full text has not been read. Pyramid Texts § 1065 is from <src ref="breasted-1912">Breasted (1912)</src>, page 22. Malo is quoted from <src ref="malo-emerson-1903">Malo, trans. Emerson (1903)</src>, chapter XII, with Emerson’s table of island month names. The Kumulipo line is from <src ref="beckwith-1951">Beckwith (1951)</src>.</p>
    <p><strong>Where Breasted is out of date.</strong> Breasted, following Eduard Meyer, argued that the 365-day calendar was introduced in 4241 BCE. That date is no longer accepted, and when the calendar began is still debated; it is not used here. His specific Julian dates for the rising of Sirius are also left out.</p>
    <p><strong>Not yet sourced here.</strong> That the Nile flood comes from monsoon rain on the Ethiopian highlands is standard hydrology but is not cited to a specific source on this platform. The Hawaiian tradition that the Makahiki season opened with Makaliʻi rising at dusk is well known but is not yet sourced here; Malo’s chapter XII gives the Pleiades setting at sunrise in Ikiiki.</p>
    <p><strong>Corrections.</strong> The earlier version of this writing gave no sources, and said astronomy, mathematics, governance and agriculture “grew together” because “the river required intelligence,” which was not drawn from any text. It has been replaced.</p>
    <p><strong>The science, by how settled it is.</strong> Established: Sirius’s heliacal rising depends on observing conditions (<src ref="schaefer-2000">Schaefer 2000</src>); the long Nile record shows climate-linked oscillations (<src ref="kondrashov-2005">Kondrashov, Feliks &amp; Ghil 2005</src>). Both are cited from their published records; their full texts have not been read for this platform.</p>
    <p><strong>How the comparisons are meant.</strong> Nothing here says the Egyptian and Hawaiian calendars are related. Both were built from careful watching of their own sky and their own seasons.</p>
  </div>
</details>
`
  });

  /* ═══════════════════════════════════════════════════════════════════════
     NEW BRIDGE LESSONS
  ═══════════════════════════════════════════════════════════════════════ */

  upsertLesson('bridge', 'bridge-cosmology', {
    id: 'bridge-genealogy-ecology',
    num: 'BR·04',
    title: 'Genealogy as Ecology — When Family Trees Include the Living World',
    readTime: '14 min',
    mana: 16,
    xp: 42,
    sceneType: 'bridge',
    concepts: ['Genealogy', 'Ecology', 'Kinship', 'Kumulipo', 'Hāloa', 'Living systems'],
    sources: SOURCE_SETS.bridge,
    related: ['km-kumulipo', 'km-wakea', 'km-ahupuaa', 'km-malamaina'],
    kidVersion: {
      summary: 'Some knowledge systems teach that people are related to plants, animals, water, land, and sky. This makes ecology a family responsibility.',
      bigIdeas: [
        'Family can include more than humans.',
        'If nature is kin, care becomes responsibility.',
        'Genealogy can teach ecology.'
      ],
      vocabulary: [
        { term: 'Genealogy', meaning: 'A record of relationships and ancestry.' },
        { term: 'Ecology', meaning: 'The study of relationships among living beings and their environments.' },
        { term: 'Kinship', meaning: 'Family relationship or belonging.' }
      ],
      activity: 'Make a family tree that includes one plant, one animal, one water source, and one place that helps your family live.',
      reflection: [
        'What changes when nature is treated as family?',
        'How does kinship create responsibility?'
      ]
    },
    content: `
<p class="lead">In many modern systems, genealogy belongs to humans and ecology belongs to science. But in many Indigenous knowledge systems, this division is too small. Genealogy can include coral, kalo, fish, islands, waters, winds, stars, and people. Ecology is kinship in motion.</p>

<h4>Beyond the Human Family Tree</h4>
<p>The Kumulipo connects human life to earlier forms of life. The Hāloa genealogy connects people to kalo. Ahupuaʻa thinking connects community survival to watershed health. These are not separate ideas. Together, they create an ethic: if the living world is family, then ecological harm is family harm.</p>

<twocol left="Modern Separation" right="Living Kinship">Humans are separated from nature, and the environment becomes an external resource. || Humans are part of a family of beings, and care becomes a duty of relationship.</twocol>

<h4>Why This Matters Now</h4>
<p>Climate crisis, food insecurity, polluted water, and biodiversity loss are not only technical problems. They are relationship failures. A genealogy that includes the living world trains people to see responsibility where extractive systems see only resource.</p>

<reflect>
How does genealogy become an ecological teaching?
What would environmental policy look like if rivers, plants, and reefs were treated as relatives?
How can a digital platform teach relationship instead of extraction?
</reflect>

<activity>
Build a kinship ecology map: place yourself in the center, then connect to food, water, land, air, family, ancestors, and future generations.
</activity>
`
  });

  upsertLesson('bridge', 'bridge-cosmology', {
    id: 'bridge-navigation-astronomy',
    num: 'BR·05',
    title: 'Sky Knowledge — Navigation, Calendars, and the Human Need to Read the Heavens',
    readTime: '14 min',
    mana: 16,
    xp: 42,
    sceneType: 'starcompass',
    concepts: ['Astronomy', 'Navigation', 'Calendar', 'Hōkūleʻa', 'Sopdet', 'Mahina', 'Observation'],
    sources: SOURCE_SETS.bridge,
    related: ['km-starcompass', 'km-mahina', 'ke-celestial-nile'],
    kidVersion: {
      summary: 'Many cultures looked to the sky for direction, seasons, ceremony, and survival. Stars and the moon helped people know where they were and when to act.',
      bigIdeas: [
        'The sky can be map, clock, calendar, and story.',
        'Observation turns into knowledge over generations.',
        'Different cultures read the same sky in different ways.'
      ],
      vocabulary: [
        { term: 'Astronomy', meaning: 'The study of stars, planets, moon, sun, and sky patterns.' },
        { term: 'Navigation', meaning: 'Finding direction and route.' },
        { term: 'Calendar', meaning: 'A system for organizing time.' }
      ],
      activity: 'Create a sky journal with three sections: direction, time, and story. Add one observation for each.',
      reflection: [
        'How can the sky be a teacher?',
        'Why should we learn more than one cultural sky map?'
      ]
    },
    content: `
<p class="lead">The sky has always been one of humanity's greatest classrooms. It is a map for voyagers, a calendar for farmers, a ritual clock for priests, a story archive for communities, and a mirror for philosophical thought. Hawaiian wayfinding, Kemetic Nile timekeeping, and many other traditions show that astronomy is never only about objects in space. It is about relationship to place.</p>

<facts>Stars::Direction and latitude|Moon::Cycles and timing|Sun::Season and daily rhythm|Culture::Meaning and memory</facts>

<h4>One Sky, Many Maps</h4>
<p>The physical sky is shared, but cultural sky maps are not identical. Hawaiians built star houses and oceanic navigation systems. Kemet connected stars with calendars, temples, Nile cycles, and divine order. Other cultures developed their own constellations, names, seasonal markers, and stories. Learning more than one sky map teaches humility: no single culture exhausts the meaning of the heavens.</p>

<compare left="Hawaiian Wayfinding" right="Kemetic Timekeeping">Stars guide direction across open ocean, while swells, birds, clouds, and wind complete the map. || Stars help mark sacred time, agricultural cycles, temple alignments, and Nile renewal.
</compare>

<h4>Observation as Discipline</h4>
<p>Sky knowledge is not a one-time lesson. It is disciplined observation across nights, seasons, and generations. The learner becomes reliable by watching patiently. This is why sky knowledge also teaches character: attention, humility, memory, and responsibility.</p>

<reflect>
What is the difference between looking at the sky and reading the sky?
How do different cultures turn observation into knowledge?
How could an Ikeverse sky map honor many traditions without flattening them into one system?
</reflect>

<activity>
Choose one sky object: the moon, Venus, a bright star, or the sun's sunset point. Observe it for one week and write how its position or appearance changes.
</activity>
`
  });

  upsertLesson('bridge', 'bridge-cosmology', {
    id: 'bridge-word-creation',
    num: 'BR·06',
    title: 'Creation Through Word — Speech, Chant, Name, and the Making of Worlds',
    readTime: '13 min',
    mana: 15,
    xp: 40,
    sceneType: 'constellation',
    concepts: ['Word', 'Chant', 'Ptah', 'ʻŌlelo', 'Name', 'Creative speech'],
    sources: SOURCE_SETS.bridge,
    related: ['ke-ptah', 'ke-medunetjer', 'km-olelo', 'km-hula'],
    kidVersion: {
      summary: 'Many traditions teach that words are powerful. A chant, name, prayer, or spoken truth can shape memory, relationship, and the world people build together.',
      bigIdeas: [
        'Words can create relationship.',
        'Names can carry memory and responsibility.',
        'Speech should be used carefully.'
      ],
      vocabulary: [
        { term: 'Chant', meaning: 'Spoken or sung words carried with rhythm and memory.' },
        { term: 'Name', meaning: 'A word that identifies and can carry story.' },
        { term: 'Creative speech', meaning: 'Words that help shape reality or relationship.' }
      ],
      activity: 'Choose one word that matters to you. Write its meaning, draw it as a symbol, and describe how it can help people.',
      reflection: [
        'How can words heal?',
        'How can words harm?',
        'What word would you protect?'
      ]
    },
    content: `
<p class="lead">Words do not only describe worlds. In many knowledge systems, words participate in making worlds. A chant carries genealogy. A name preserves place. A prayer aligns action. A law orders society. A harmful word can fracture relationship, while a truthful word can restore it.</p>

<h4>Ptah and Creative Speech</h4>
<p>In the Memphite Theology, Ptah creates through heart and tongue: thought and speech. Creation is not random. It is intelligence articulated. This makes language a sacred technology.</p>

<h4>ʻŌlelo and Carried Memory</h4>
<p>In Hawaiian knowledge, ʻōlelo carries place, genealogy, value, and history. A chant like the Kumulipo does not merely talk about creation; it performs memory across generations. Hula and mele make speech embodied. The body, voice, breath, and rhythm become archives.</p>

<callout>When a platform stores lessons, reflections, names, and credentials, it becomes a speech system too. It should therefore ask: what kind of world are these words helping to create?</callout>

<reflect>
How do words create relationship?
Why should names and chants be handled with care?
How can digital learning honor the sacred power of language?
</reflect>

<activity>
Create a short three-line chant or affirmation for learning. It should include one relationship, one responsibility, and one hope for the future.
</activity>
`
  });

  console.info(
    '[LKP Data] Rich lesson metadata and added lessons applied. Total lessons:',
    CULTURALVERSE_DATA.cultures.flatMap(c => (c.modules || []).flatMap(m => m.lessons || [])).length
  );
})();

/* Refresh global aliases after additive enrichment when this file is loaded separately. */
(function exposeEnrichedLkpData() {
  try {
    if (
      typeof CULTURALVERSE_DATA !== 'undefined' &&
      CULTURALVERSE_DATA &&
      Array.isArray(CULTURALVERSE_DATA.cultures)
    ) {
      window.CULTURALVERSE_DATA = CULTURALVERSE_DATA;
      window.LKP_DATA = CULTURALVERSE_DATA;
      window.IKEVERSE_DATA = CULTURALVERSE_DATA;

      window.dispatchEvent(new CustomEvent('lkp:data-ready', {
        detail: {
          cultures: CULTURALVERSE_DATA.cultures.length,
          data: CULTURALVERSE_DATA
        }
      }));

      console.info(
        '[LKP Data] Rich additions exposed globally:',
        CULTURALVERSE_DATA.cultures.length,
        'cultures'
      );
    }
  } catch (err) {
    console.warn('[LKP Data] Rich additions export failed:', err);
  }
})();
