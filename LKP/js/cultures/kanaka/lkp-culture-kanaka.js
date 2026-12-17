/* ═══════════════════════════════════════════════════════════════════
   culturalverse-data.js
   ──────────────────────────────────────────────────────────────────
   HOW TO ADD CONTENT:

   ► Add a new culture:
     Copy a full culture object in CULTURES array, change the id,
     name, emoji, theme, and populate its modules array.

   ► Add a module to an existing culture:
     Find the culture by id, add a new object to its modules array.

   ► Add a lesson to an existing module:
     Find the module by id, add a new object to its lessons array.

   ► Content format inside lesson.content:
     Plain string. Supports these HTML-like tags:
       <h4>Heading</h4>
       <p>Paragraph</p>
       <ul><li>Item</li></ul>
       <callout>Highlighted note</callout>
       <callout type="gold">Gold variant</callout>
       <callout type="bridge">Bridge/connection variant</callout>
       <facts>val::key | val::key | val::key</facts>
       <twocol left="Label" right="Label">left content || right content</twocol>
       <quote cite="Source">Quote text</quote>
       <concepts>Word · Word · Word</concepts>
═══════════════════════════════════════════════════════════════════ */

const KUMULIPO_WA_1_LINES = [
  'O ke au i kahuli wela ka honua',
  'O ke au i kahuli lole ka lani',
  'O ke au i kuka\'iaka ka la',
  'E ho\'omalamalama i ka malama',
  'O ke au o Makali\'i ka po',
  'O ka lipolipo, o ka lipolipo',
  'O ka lipolipo o ka la',
  'O ka lipolipo o ka po'
];

const KUMULIPO_WA_1_TRANSLATIONS = [
  'When the earth turned hot and transformed,',
  'When the heavens turned and shifted,',
  'When the sun was darkened in turning,',
  'The moon was caused to shine forth,',
  'The time of the rise of the Pleiades,',
  'Deep darkness, layered darkness,',
  'The dense darkness of day,',
  'The dense darkness of night.'
];

const KUMULIPO_WA_2_LINES = [
  'Hanau kama a ka Powehiwehi',
  'Hanau ka i\'a, hanau ka Nai\'a i ke kai la holo',
  'Hanau ka Mano, hanau ka Moano, i ke kai la holo',
  'Hanau ke Aku, hanau ke \'Ahi i ke kai la holo',
  'Hanau ka \'Ama\'ama, hanau ka \'Anae i ke kai la holo',
  'Po--no'
];

const KUMULIPO_WA_2_TRANSLATIONS = [
  'Born were the children of the profound deep darkness,',
  'Born were the fishes, born the dolphin moving in the sea,',
  'Born were the shark and the moano fish moving in the sea,',
  'Born were the aku and the ahi moving in the sea,',
  'Born were the amaama and the anae moving in the sea,',
  'Darkness, then completion.'
];

const KUMULIPO_WA_3_LINES = [
  'O kane ia, o ka wahine kela',
  'Hanau ka Haha',
  'Hanau ka Huhu he makua',
  'Puka kana keiki he Huhulele, lele',
  'Hanau manu ka \'aina',
  'Hanau manu ke kai'
];

const KUMULIPO_WA_3_TRANSLATIONS = [
  'This one is male, that one is female,',
  'Born was the haha fish,',
  'Born was the huhu as elder parent,',
  'Its child emerged, the huhulele, leaping,',
  'Bird life was born for the land,',
  'Bird life was born for the sea.'
];

const KUMULIPO_WA_4_LINES = [
  'E kukulu i ke \'ahi\'a a la\'a la',
  'O kolo aku, o kolo mai',
  'O ho\'ohua ka ohana o kolo',
  'Hanau ka po ia honu kua nanaka',
  'Hanau ka po ia mo\'onanea',
  'Hanau ka ohana o Kolo i ka po'
];

const KUMULIPO_WA_4_TRANSLATIONS = [
  'Raise up the young ohia growth,',
  'Creeping forth, creeping back,',
  'The creeping family multiplies,',
  'Born in this darkness was the rough-backed turtle,',
  'Born in this darkness was the smooth lizard form,',
  'Born in darkness was the family of creeping beings.'
];

const KUMULIPO_WA_5_LINES = [
  'O kuhele ke au ia Kapokanokano',
  'O ka uli \'iliuli makamaka hou',
  'O kama a pua\'a i hanau',
  'Hanau ka pua\'a hiwahiwa i ke au',
  'Hanau ka Mehe\'ula, he \'ula\'ula ia',
  'Po--no'
];

const KUMULIPO_WA_5_TRANSLATIONS = [
  'Flowed the current at Kapokanokano,',
  'Deep dark blue appeared anew,',
  'The offspring of pig-kind was born,',
  'Born was the cherished black pig in that era,',
  'Born was the reddish one, red in appearance,',
  'Darkness, then completion.'
];

const KUMULIPO_WA_6_LINES = [
  'O kupukupu kahili o Kua-ka-mano',
  'Ka \'ai ana ka pi\'ipi\'i wai',
  'Ka \'ai ana ka pi\'ipi\'i kai',
  'Noho po\'opo\'o ka \'iole makua',
  'He \'iole ko uka, he \'iole ko kai',
  'Po--no'
];

const KUMULIPO_WA_6_TRANSLATIONS = [
  'Sprouting plumes rose at Kua-ka-mano,',
  'Feeding on the small freshwater snail,',
  'Feeding on the small saltwater snail,',
  'The elder rat sits crouched,',
  'A rat of the uplands, a rat of the shore,',
  'Darkness, then completion.'
];

const KUMULIPO_WA_7_LINES = [
  'O kau ke anoano, ia\'u kualono',
  'He \'ilio \'i\'i, he \'ilio, \'a\'a',
  'O ka pe\'ape\'a lohelohe',
  'Puka ka pe\'ape\'a huluhulu',
  'Puka ka pe\'ape\'a lau manamana',
  'Po--no'
];

const KUMULIPO_WA_7_TRANSLATIONS = [
  'The seed-form settles upon the ridges,',
  'A small dog, a barking dog, fierce,',
  'The bat with listening ears,',
  'The bat with feathers emerged,',
  'The bat with many-fingered leaves emerged,',
  'Darkness, then completion.'
];

const KUMULIPO_WA_8_LINES = [
  'O kama auli\'i, auli\'i anei',
  'Hanau kanaka o mehelau',
  'Hanau kanaka ia Wai\'ololi',
  'Hanau ka wahine ia Wai\'olola',
  'Hanau o La\'ila\'i he wahine',
  'Hanau Ki\'i he kane'
];

const KUMULIPO_WA_8_TRANSLATIONS = [
  'A small child-form was born, yes, small indeed,',
  'Born was the human of mehelau,',
  'Born was the human at Waiololi,',
  'Born was the woman at Waiolola,',
  'Born was Lailai, a woman,',
  'Born was Kii, a man.'
];

const KUMULIPO_WA_9_LINES = [
  'O La\'ila\'i, o Ola\'i-ku-honua',
  'O Wela, o Owe, o owa ka lani',
  'Puka lele, lele pu i ka lani',
  'Oia wahine no \'I\'iliponi, no loko o \'I\'ipakalani',
  'Oia no ke ho\'i iluna',
  'Ua--ao--'
];

const KUMULIPO_WA_9_TRANSLATIONS = [
  'Lailai with Olai-ku-honua,',
  'Wela and Owe, and the calling sky,',
  'Leaping forth, leaping together into the heavens,',
  'That woman of Iiliponi, from within Iipakalani,',
  'She indeed returns upward,',
  'It becomes daylight.'
];

const KUMULIPO_WA_10_LINES = [
  'O mai la, o La\'ila\'i ka paia',
  'Hanau Kamaha\'ina he kane',
  'Hanau o Hali\'a he wahine',
  'Hanau Hakea he kane',
  'Moe ia Ki\'i no ke moe iaia',
  'Puka--'
];

const KUMULIPO_WA_10_TRANSLATIONS = [
  'Here came Lailai as the foundation,',
  'Born was Kamahaina, a male,',
  'Born was Halia, a female,',
  'Born was Hakea, a male,',
  'Kii lay with her in union,',
  'Emergence came forth.'
];

const KUMULIPO_WA_11_LINES = [
  'Oia wahine noho lani a pi\'o lani no',
  'Hanau o Kamaha\'ina, he kane',
  'Hanau o Kamamule, kona muli',
  'Hanau o Kamamainau, o kona waena',
  'Hanau o Kamakulua kona poki\'i, he wahine',
  'O Loa\'a ke kane -- Nakelea ka wahine'
];

const KUMULIPO_WA_11_TRANSLATIONS = [
  'That woman dwelt in heaven, bent in the heavens,',
  'Born was Kamahaina, the male,',
  'Born was Kamamule, the younger,',
  'Born was Kamamainau, the middle one,',
  'Born was Kamakulua, the younger sister, female,',
  'Loaa the male, Nakelea the female.'
];

const KUMULIPO_WA_12_LINES = [
  'Opu\'upu\'u ke kane -- La\'aniha ka wahine',
  'Maunanui -- Makelewa\'a',
  'Hanau Kihala\'aupoe he Wauke',
  'Hanau o \'Ulu he \'Ulu',
  'Hanau o Kupulanakehau he wahine',
  'Hanau o Kulani\'ehu he kane'
];

const KUMULIPO_WA_12_TRANSLATIONS = [
  'Opuupuu the male, Laaniha the female,',
  'Maunanui with Makelewaa,',
  'Born was Kihalaupoe, the wauke plant,',
  'Born was Ulu, the breadfruit,',
  'Born was Kupulanakehau, female,',
  'Born was Kulaniehu, male.'
];

const KUMULIPO_WA_13_LINES = [
  'Paliku ke kane -- Paliha\'i ka wahine',
  'Kapapanuinuiauakea -- Ka\'ina\'inakea',
  'Hanau o Kapapa-pahu ka mua',
  'Hanau o Laumiha he wahine',
  'Hanau o Haumea he wahine, i noho ia Kanaloa-akua',
  'Haloa ulu hahaloa'
];

const KUMULIPO_WA_13_TRANSLATIONS = [
  'Paliku the male, Palihai the female,',
  'Kapapanuinuiauakea with Kainainakea,',
  'Born first was Kapapa-pahu,',
  'Born was Laumiha, a female,',
  'Born was Haumea, a woman who dwelt with Kanaloa-akua,',
  'Haloa, the long growing shoot.'
];

const KUMULIPO_WA_14_LINES = [
  'Li\'aikuhonua ke kane -- Ke\'akahulihonua ka wahine',
  'Hanau Hanala\'anui, hanau Hanala\'aiki',
  'Hanau Paliku',
  'Hanau Ololo -- Ololonu\'u',
  'Hanau Kumuhonua -- Haloiho',
  'Hanau o Haloa--no'
];

const KUMULIPO_WA_14_TRANSLATIONS = [
  'Liaikuhonua the male, Keakahulihonua the female,',
  'Born were Hanalaanui and Hanalaaiki,',
  'Born was Paliku,',
  'Born was Ololo, then Ololonu u,',
  'Born were Kumuhonua and Haloiho,',
  'Born was Haloa indeed.'
];

const KUMULIPO_WA_15_LINES = [
  'O Haumea wahine o Nu\'umea i Kukuiha\'a',
  'Komo i ka \'ulu, he \'ulu ia',
  'O Haumea nui aiwaiwa',
  'Moe mo\'opuna ia Haloa',
  'Hanau o \'Ulu, hanau O Nana\'ulu',
  'Maui-a-ka-malo'
];

const KUMULIPO_WA_15_TRANSLATIONS = [
  'Haumea, woman of Nuumea at Kukuihaa,',
  'Entering the breadfruit grove, it is breadfruit indeed,',
  'Great Haumea of profound wonder,',
  'The grandchild Haloa lay in union,',
  'Born was Ulu, born was Nanaulu,',
  'Maui of the loincloth.'
];

const KUMULIPO_WA_16_LINES = [
  'Maui ke kane -- Hinakealohaila ka wahine',
  '\'Aikanaka -- Hina\'aiakamalama',
  'Hanau o Punaimua, o Hema, o Puna i muli',
  'Hanau Kaha\'i-nui-a-Hema -- Hinaulu\'ohi\'a',
  'Hanau o Kawauka\'ohele, o Kelea-nui-noho-ana-\'api\'api, he wahine',
  'Ia Lono-i-ka-maka'
];

const KUMULIPO_WA_16_TRANSLATIONS = [
  'Maui the male, Hinakealohaila the female,',
  'Aikanaka with Hinaaiakamalama,',
  'Born were Punaimua, Hema, and Puna-the-younger,',
  'Born was Kaha i-nui-a-Hema with Hinauluohia,',
  'Born was Kawaukaohele and Kelea-nui-noho-ana-apiapi, a female,',
  'Until Lono-i-ka-maka.'
];

const KUMULIPO_WA_PEDAGOGY = {
  1: {
    vocabulary: [
      { term: 'Pō', meaning: 'The fertile darkness of origin, not emptiness but the source condition of becoming.' },
      { term: 'Koʻa', meaning: 'Coral or coral-form emergence, often read as one of the first foundational thresholds of life.' },
      { term: 'Kumulipo', meaning: 'The sacred creation chant whose name evokes the deep source, foundation, and night of origin.' },
      { term: 'Kuleana', meaning: 'The responsibility inherited through relationship, knowledge, and belonging.' }
    ],
    foundationCards: [
      { title: 'Source-Depth', body: 'Read Wā 1 as origin in fertile depth. Darkness here is a source condition from which becoming emerges.' },
      { title: 'Heat and Turning', body: 'The opening emphasizes motion, heat, and turning. Creation begins as transformation before stable form appears.' },
      { title: 'Relational Beginning', body: 'Existence begins in relation. The first lesson is not separation, but interdependence.' }
    ],
    commonMisreadings: [
      'Treating pō as emptiness instead of generative depth.',
      'Reading the opening as static description rather than active becoming.',
      'Missing that Wā 1 establishes the ethical basis for later kuleana.'
    ]
  },
  2: {
    vocabulary: [
      { term: 'Kai', meaning: 'The sea or ocean domain, not background space but a living genealogical field.' },
      { term: 'Iʻa', meaning: 'Fish or marine beings named as kin within the unfolding genealogy of ocean life.' },
      { term: 'Powehiwehi', meaning: 'A profound depth of darkness associated here with the generative sea-born emergence of life.' },
      { term: 'Moʻokūʻauhau', meaning: 'Genealogical continuity, the lineal thread linking marine multiplicity into one living order.' }
    ],
    foundationCards: [
      { title: 'Abundance with Order', body: 'Multiplicity here is structured emergence within an ocean genealogy, not random excess.' },
      { title: 'Marine Kinship', body: 'Sea life appears as related presences in one unfolding field, not separate resource categories.' },
      { title: 'Ocean Memory', body: 'The sea acts as a living archive of continuity, diversification, and ancestral relation.' }
    ],
    commonMisreadings: [
      'Reducing this wā to a species list instead of a genealogy.',
      'Treating abundance as permission for extraction.',
      'Missing that marine diversity is framed as ancestral continuity.'
    ]
  },
  3: {
    vocabulary: [
      { term: 'Mea Lele', meaning: 'Flying creatures — insects and birds — who emerge through transformation in Wā 3.' },
      { term: 'Hānau', meaning: 'To be born or brought forth; each parent here gives birth to a child that transforms and flies.' },
      { term: 'Lele', meaning: 'To fly or leap; the defining motion of Wā 3, marking the emergence of flight as a new form of life.' },
      { term: 'Puka', meaning: 'To come forth or emerge; the word repeated as each transformed child breaks free and takes wing.' }
    ],
    foundationCards: [
      { title: 'Transformation as Genealogy', body: 'Wā 3 presents metamorphosis as a genealogical act — parent gives birth to child of a different, flying form.' },
      { title: 'Flight as Emergence', body: 'The repeated phrase "puka kana keiki, lele" marks flight itself as a new threshold of becoming in the chant.' },
      { title: 'Land and Sea Birds Together', body: 'The wā closes by naming both land birds and sea birds, showing that the flying world spans all domains.' }
    ],
    commonMisreadings: [
      'Treating the insect-to-bird sequence as a species list rather than a genealogy of transformation.',
      'Missing the significance of "lele" (flew) as the repeating marker of a new threshold of life.',
      'Overlooking insects as the foundational parent-forms from which the bird world emerges.'
    ]
  },
  4: {
    vocabulary: [
      { term: 'Kolo', meaning: 'Creeping or crawling life, signaling transitional forms and connective movement.' },
      { term: 'Pili', meaning: 'Connection, closeness, or relation; a useful lens for understanding linked life forms.' },
      { term: 'Honu', meaning: 'Sea turtle, a being of threshold and relation between ecological zones.' },
      { term: 'Moʻo', meaning: 'Lizard or reptilian form, often tied to transitional presence and storied relation in Hawaiian thought.' }
    ],
    foundationCards: [
      { title: 'Threshold Life', body: 'This wā centers beings that connect zones, scales, and phases of emergence.' },
      { title: 'Small Does Not Mean Minor', body: 'The chant resists the idea that value follows size.' },
      { title: 'Pattern from Many Motions', body: 'Small movements generate larger continuity and system coherence.' }
    ],
    commonMisreadings: [
      'Treating smaller forms as lesser in meaning.',
      'Overlooking thresholds and transitional life.',
      'Reading interconnection as hierarchy instead of reciprocity.'
    ]
  },
  5: {
    vocabulary: [
      { term: 'Puaʻa', meaning: 'Pig; the central figure of Wā 5, born of chiefly lineage and tied to land, cultivation, and abundance.' },
      { term: 'Poʻo', meaning: 'Head; Wā 5 names many human types by head-shape and temperament, showing the diversity of humanity at its emergence.' },
      { term: 'Kapokanokano', meaning: 'The Night-digger; the ancestral figure whose union with Pō-lalo-uli produces the pig and the first human social diversity.' },
      { term: 'Hanauna', meaning: 'Generation or descendant line; the night gives birth to many types, each named and placed within ancestral sequence.' }
    ],
    foundationCards: [
      { title: 'Pigs as Sacred Lineage', body: 'Wā 5 presents the pig not as animal resource but as a being of chiefly bloodline, born within genealogical order.' },
      { title: 'Human Diversity Emerges', body: 'The chant names peaked-heads, flat-heads, fair-haired, dark-heads, war leaders, and many more — diversity is ancestral, not accidental.' },
      { title: 'Land and Cultivation Begin', body: 'The pig lodges inland, cultivates taro patches, and begins the tenfold increase of land — linking animal life to the opening of agriculture.' }
    ],
    commonMisreadings: [
      'Reading Wā 5 as a continuation of sea life rather than recognizing the shift to land animals and human social emergence.',
      'Treating the list of head-types as racial classification rather than as a genealogical naming of human diversity within the chant.',
      'Missing the pig as a figure of sacred chiefly lineage, not merely livestock.'
    ]
  },
  6: {
    vocabulary: [
      { term: 'ʻIole', meaning: 'Rat; the primary creature of Wā 6, appearing upland and by the sea as a sign of habitation and fertility.' },
      { term: 'Kupukupu', meaning: 'To spring up or multiply; the opening of Wā 6 describes new chiefly lines sprouting like growth.' },
      { term: 'Mahimahi', meaning: 'Cultivation or tillage; Wā 6 marks the emergence of agriculture alongside the expansion of chiefly lines.' },
      { term: 'Aliʻi', meaning: 'Chief or chiefly line; the wā opens with many new lines of chiefs springing forth, linking social growth to animal emergence.' }
    ],
    foundationCards: [
      { title: 'Chiefly Lines Multiply', body: 'Wā 6 opens by naming the proliferation of new chiefly lines — social structure expanding alongside animal life.' },
      { title: 'Rats as Presence of Habitation', body: 'The ʻiole (rat) appears upland and by the sea, marking inhabited land and the spread of life into settled places.' },
      { title: 'Cultivation Enters the Chant', body: 'Food grown by water and by sea is named here — the beginning of human agriculture as part of the genealogical unfolding.' }
    ],
    commonMisreadings: [
      'Skipping Wā 6 as minor or transitional — it marks the critical entry of cultivation and social structure into the genealogy.',
      'Treating the rat as incidental rather than as the named creature of this wā whose presence signals inhabited land.',
      'Missing the connection between the multiplication of chiefly lines and the ecological expansion of animal life in the same era.'
    ]
  },
  7: {
    vocabulary: [
      { term: 'ʻĪlio', meaning: 'Dog; the central creature of Wā 7, appearing as dark red, brindled, and hairless, sacred as an offering.' },
      { term: 'Peʻapeʻa', meaning: 'Bat; the Hawaiian hoary bat appears in Wā 7 alongside dogs as a creature of the night and threshold.' },
      { term: 'Weliweli', meaning: 'Dread or awe; the opening of Wā 7 is saturated with sacred fear of the night, the offering place, and the law.' },
      { term: 'Anoano', meaning: 'Fear or dread here, not seed-form — the mountain-top feeling of sacred awe before the unknown.' }
    ],
    foundationCards: [
      { title: 'Sacred Dread Opens the Wā', body: 'Wā 7 begins not with birth but with fear — awe of the night, the law, and the place of offering. This is knowledge approached with reverence.' },
      { title: 'Dogs as Sacred Beings', body: 'The ʻīlio (dog) appears as a being of multiple forms — dark red, brindled, hairless — and as an offering, linking animal life to sacred practice.' },
      { title: 'Bats at the Threshold', body: 'The peʻapeʻa (bat) joins the dog as a creature of night and boundary, named within the genealogical sequence as a distinct form of life.' }
    ],
    commonMisreadings: [
      'Reading the opening fear-language as poetic ornament rather than as a core teaching about sacred approach to knowledge.',
      'Treating dogs as domestic animals rather than as sacred beings with specific forms and ritual significance in this wā.',
      'Overlooking bats as named genealogical creatures, not background scenery.'
    ]
  },
  8: {
    vocabulary: [
      { term: 'Laʻilaʻi', meaning: 'The foundational female figure whose birth marks human emergence in the Kumulipo genealogy.' },
      { term: 'Kiʻi', meaning: 'The foundational male figure born alongside Laʻilaʻi, forming the first human pair in the chant.' },
      { term: 'Kanaka', meaning: 'Human being; Wā 8 marks the moment humans are born into the genealogical sequence — not as rulers but as kin.' },
      { term: 'Waiʻololi / Waiʻolola', meaning: 'The narrow stream and the broad stream; the recurring refrain pairing male and female at every threshold of emergence.' }
    ],
    foundationCards: [
      { title: 'Humans Are Born, Not Appointed', body: 'Wā 8 presents human emergence through the same genealogical language as coral, fish, and birds — humans arrive within, not above, creation.' },
      { title: 'Laʻilaʻi as Foundational Ancestor', body: 'The named female figure Laʻilaʻi is the pivotal human ancestral presence, with Kiʻi as her male counterpart — human origin is named and relational.' },
      { title: 'Continuity Not Rupture', body: 'The arrival of humans does not break the chant\'s pattern — the same birth-language continues, placing human life within the long genealogy of all living things.' }
    ],
    commonMisreadings: [
      'Reading human emergence as a culminating achievement rather than as one more birth within the ongoing genealogical sequence.',
      'Treating Laʻilaʻi and Kiʻi as mythic symbols rather than as named ancestors who anchor human identity within the chant.',
      'Missing that "kanaka" is introduced through the same relational language used for every other creature in the Kumulipo.'
    ]
  },
  9: {
    vocabulary: [
      { term: 'Ao', meaning: 'Light, visibility, and the humanly inhabited realm that emerges in continuity with pō.' },
      { term: 'Pō', meaning: 'Source-depth that remains present even as ao unfolds.' },
      { term: 'Huli', meaning: 'Turning, transformation, or change in state rather than abrupt rupture.' },
      { term: 'Lani', meaning: 'Heaven, sky, or elevated domain, often signaling cosmic relation and ordering.' }
    ],
    foundationCards: [
      { title: 'Turning, Not Rupture', body: 'Ao emerges from pō without rejecting its source.' },
      { title: 'Visibility from Depth', body: 'What becomes visible remains rooted in what came before.' },
      { title: 'Continuity Through Change', body: 'Transformation is continuity in a new register, not severance.' }
    ],
    commonMisreadings: [
      'Treating ao as a total break from pō.',
      'Reading transition as replacement rather than continuity.',
      'Missing that visibility still depends on generative depth.'
    ]
  },
  10: {
    vocabulary: [
      { term: 'Akua', meaning: 'Divine or sacred ancestral presences within the genealogical ordering of the chant.' },
      { term: 'Inoa', meaning: 'Name; in Hawaiian thought, naming can locate beings within relation and significance.' },
      { term: 'Hānau', meaning: 'Birth or emergence, signaling genealogical becoming.' },
      { term: 'Moʻokūʻauhau', meaning: 'Genealogy as remembered continuity and ordered relationship.' }
    ],
    foundationCards: [
      { title: 'Genealogy as Ordering', body: 'Sacred order becomes legible through named ancestral relations.' },
      { title: 'Naming as Placement', body: 'Names do more than label; they place beings within a structured field of relation.' },
      { title: 'Memory as Structure', body: 'Genealogy preserves cosmology through disciplined sequence.' }
    ],
    commonMisreadings: [
      'Reducing divine genealogy to a list of names.',
      'Treating naming as decorative rather than structural.',
      'Missing memory as a core knowledge system.'
    ]
  },
  11: {
    vocabulary: [
      { term: 'Hanauna', meaning: 'Generation, descendant line, or lineage grouping within a larger ancestral sequence.' },
      { term: 'Aliʻi', meaning: 'Chiefly rank or leadership, ideally tied to responsibility, not mere privilege.' },
      { term: 'Kuleana', meaning: 'Obligation, duty, and accountable relation carried by inherited placement.' },
      { term: 'Lani', meaning: 'Sky, heaven, or elevated sacred orientation that frames high genealogical lines.' }
    ],
    foundationCards: [
      { title: 'Higher Duty', body: 'Elevated lineages mean intensified responsibility, not mere prestige.' },
      { title: 'Rank with Accountability', body: 'Lineal distinction carries ethical weight and reciprocal obligation.' },
      { title: 'Leadership in Relation', body: 'Authority has meaning only when tied to land, ancestry, and future life.' }
    ],
    commonMisreadings: [
      'Reading high lineage as status alone.',
      'Confusing genealogy with entitlement.',
      'Ignoring duties embedded in elevated position.'
    ]
  },
  12: {
    vocabulary: [
      { term: 'Pili Aliʻi', meaning: 'Chiefly relational ties, linking authority to lineage and obligation.' },
      { term: 'Kauoha', meaning: 'Charge, command, or entrusted direction, often implying duty and transmission.' },
      { term: 'Wauke', meaning: 'Paper mulberry, a significant plant in Hawaiian material and cultural practice.' },
      { term: 'ʻUlu', meaning: 'Breadfruit or growth; a term that carries both botanical and generative significance.' }
    ],
    foundationCards: [
      { title: 'Governance Through Relation', body: 'Leadership appears as a relational trust grounded in genealogy and place.' },
      { title: 'Political Order as Sacred', body: 'Authority is part of ancestral and ecological balance, not detached administration.' },
      { title: 'Rule by Balance', body: 'The measure of leadership is how well it keeps relationships aligned.' }
    ],
    commonMisreadings: [
      'Treating chiefly lines as mere political succession.',
      'Separating governance from sacred responsibility.',
      'Reading leadership as control rather than stewardship.'
    ]
  },
  13: {
    vocabulary: [
      { term: 'Kanaka', meaning: 'Human being or person, understood in the Kumulipo through relation rather than separation.' },
      { term: 'Haumea', meaning: 'A powerful female ancestral figure in Hawaiian genealogy and generative traditions.' },
      { term: 'Hāloa', meaning: 'A foundational ancestor name associated with long breath, lineage, and human continuity.' },
      { term: 'Kanaloa', meaning: 'A major akua often associated with oceanic depth, power, and sacred relation.' }
    ],
    foundationCards: [
      { title: 'Human Continuity', body: 'Humans emerge as continuation, not interruption, of the living genealogy.' },
      { title: 'Personhood as Belonging', body: 'To be human is to belong within pre-existing webs of ancestry and ecology.' },
      { title: 'Kinship Over Exception', body: 'Human meaning comes from embeddedness, not separation.' }
    ],
    commonMisreadings: [
      'Treating humans as separate from the rest of creation.',
      'Reading human arrival as the beginning of value.',
      'Ignoring kinship obligations carried by personhood.'
    ]
  },
  14: {
    vocabulary: [
      { term: 'Hanauna', meaning: 'Generational branching or descendant lines expanding through time.' },
      { term: 'Pilina', meaning: 'Relationship, connection, or binding tie between people, places, and ancestral lines.' },
      { term: 'Kumuhonua', meaning: 'A named ancestral figure whose name evokes foundational relation to earth or source.' },
      { term: 'Hāloa', meaning: 'A key ancestral name signaling continuity across descendant communities.' }
    ],
    foundationCards: [
      { title: 'Branching Lineages', body: 'Descent widens into social complexity while preserving genealogical coherence.' },
      { title: 'Community as Expansion', body: 'More descendants means denser relation, not greater separation.' },
      { title: 'Belonging Across Generations', body: 'Collective identity is sustained through continuity and care.' }
    ],
    commonMisreadings: [
      'Reading expansion as dilution of relation.',
      'Reducing descendants to numbers instead of obligations.',
      'Missing the communal dimension of genealogical growth.'
    ]
  },
  15: {
    vocabulary: [
      { term: 'Kauoha', meaning: 'Entrusted instruction or charge carried forward through genealogy.' },
      { term: 'Kuleana', meaning: 'Responsibility that must be enacted, not merely recognized.' },
      { term: 'Haumea', meaning: 'Ancestral female source figure tied to generation, continuity, and transformation.' },
      { term: 'Nānāulu', meaning: 'A named descendant line linked to human and social expansion in Hawaiian genealogy.' }
    ],
    foundationCards: [
      { title: 'Ethics of Inheritance', body: 'Genealogy carries duty, not just identity.' },
      { title: 'Knowledge into Conduct', body: 'Insight must become practice; memory without action is incomplete.' },
      { title: 'Care for What Follows', body: 'Responsibility is intergenerational and future-facing.' }
    ],
    commonMisreadings: [
      'Treating inheritance as entitlement rather than duty.',
      'Separating spiritual knowledge from conduct.',
      'Ignoring the future-facing nature of kuleana.'
    ]
  },
  16: {
    vocabulary: [
      { term: 'Ao Kanaka', meaning: 'The human realm in light, where living responsibility becomes explicit.' },
      { term: 'Mālama', meaning: 'To care for, preserve, and sustain in right relationship.' },
      { term: 'Lono', meaning: 'A major akua associated with fertility, seasonality, peace, and abundance in Hawaiian tradition.' },
      { term: 'Pilina', meaning: 'Relationship or relational bond, central to understanding human kuleana.' }
    ],
    foundationCards: [
      { title: 'Human Realm as Responsibility', body: 'Culmination means stewardship, not supremacy.' },
      { title: 'Embodied Relation', body: 'Ancestry, ecology, governance, and spirit converge as lived human conduct.' },
      { title: 'Mālama as Outcome', body: 'The final lesson is that to be human is to mālama the relations that sustain life.' }
    ],
    commonMisreadings: [
      'Reading culmination as human domination over creation.',
      'Treating the final wā as an endpoint rather than ongoing practice.',
      'Missing that human meaning is defined by mālama, not control.'
    ]
  }
};

const KUMULIPO_WA_DEEP_MAP = {
  1:  { hawaiianTitle: 'Wā o ke Koʻa', englishTitle: 'Pō and Foundational Marine Emergence', movement: 'Breathing the Deep Fold', metaphor: 'the deep fold', crisis: 'Treating origin as empty darkness instead of fertile ancestral depth erases the obligations carried by every later emergence.', intelligence: 'source-attunement', issue: 'climate origin stories', caution: 'A common reduction is to romanticize pō as vague mysticism. This wā names pō as living origin-depth with obligations.', arc: 'This is the first of 16 wā movements. By the end, you will not have learned about the Kumulipo. You will have crossed through it: from the deep breathing of Pō alone, through coral and sea and shoot and root, to the human standing in Ao with Lono in the eye — carrying the dark within, seeing consequence as obligation, and knowing that to be human is to be small among animals and responsible for everything.' },
  2:  { hawaiianTitle: 'Wā o nā Mea o ke Kai', englishTitle: 'Sea Multiplicity', movement: 'Parting into Relation', metaphor: 'the first parting', crisis: 'If multiplicity is read as inventory for extraction, marine kinship collapses into resource logic.', intelligence: 'patterned abundance discernment', issue: 'ocean exploitation', caution: 'Well-intentioned biodiversity language can still treat beings as data points. This wā insists they are kin in genealogy.' },
  3:  { hawaiianTitle: 'Wā o nā Mea Lele', englishTitle: 'Insects, Birds, and the Flying World', movement: 'Transforming into Flight', metaphor: 'the parent and the child that flies', crisis: 'When transformation is ignored or flattened into taxonomy, the genealogical meaning of metamorphosis — parent giving birth to a flying child — is lost.', intelligence: 'transformation-attunement', issue: 'loss of native bird species and insect populations', caution: 'A common reduction is to treat the insect-to-bird sequence as a species catalogue rather than as a genealogy of transformation and flight.' },
  4:  { hawaiianTitle: 'Wā o nā Mea Kolo', englishTitle: 'Small and Transitional Forms', movement: 'Crawling into Sensation', metaphor: 'the sea creatures becoming movement', crisis: 'If small and transitional life is dismissed as minor, the chain of continuity is severed at its connective joints.', intelligence: 'threshold attention', issue: 'habitat fragmentation', caution: 'A frequent misread is to rank beings by size and charisma. This wā trains attention to connective life.' },
  5:  { hawaiianTitle: 'Wā o ka Puaʻa', englishTitle: 'Pigs and Human Social Diversity', movement: 'Digging into the Land', metaphor: 'the pig rooting in the earth', crisis: 'Reading Wā 5 as a continuation of sea life misses the fundamental shift to land animals and the emergence of human social diversity named through head-types and classes.', intelligence: 'social-diversity awareness', issue: 'land use, animal kinship, and human plurality', caution: 'The list of human head-types is easily misread as racial taxonomy; it is instead a genealogical naming of human diversity as part of the night\'s abundance.' },
  6:  { hawaiianTitle: 'Wā o ka ʻIole', englishTitle: 'Chiefly Lines, Cultivation, and Rats', movement: 'Sprouting into Habitation', metaphor: 'the rat in the upland and by the sea', crisis: 'If the rat and the chiefly lines are skipped as minor, the emergence of cultivation and inhabited land is erased from the genealogy.', intelligence: 'habitation awareness', issue: 'food sovereignty and chiefly succession', caution: 'A common error is to treat Wā 6 as a filler between animals and humans — it is the wā where agriculture and social structure enter the genealogy.' },
  7:  { hawaiianTitle: 'Wā o ka ʻĪlio', englishTitle: 'Dogs, Bats, and Sacred Dread', movement: 'Standing in Fear on the Ridge', metaphor: 'the mountain top and the offering place', crisis: 'If the opening dread-language is treated as decoration, the wā\'s core teaching about sacred approach to knowledge is lost.', intelligence: 'sacred-approach attunement', issue: 'sacred protocols and ecological reverence', caution: 'Wā 7 is easily flattened into a catalogue of animals — it is equally a teaching about the proper feeling-tone for approaching what is sacred and unknown.' },
  8:  { hawaiianTitle: 'Wā o Laʻilaʻi', englishTitle: 'Human Emergence', movement: 'Being Born into Relation', metaphor: 'the narrow stream and the broad stream', crisis: 'Human-centered reading converts the arrival of Laʻilaʻi and Kiʻi into a crowning event, erasing that humans are born into — not above — the living genealogy.', intelligence: 'relational-selfhood orientation', issue: 'human exceptionalism and ecological disconnection', caution: 'This wā is often read as the climax of creation. In the Kumulipo it is one more birth, named the same way as coral, fish, and birds — continuous, not supreme.' },
  9:  { hawaiianTitle: 'Wā o ka Huli i ke Ao', englishTitle: 'Turning Toward Light', movement: 'Turning Courage toward Light', metaphor: 'the door', crisis: 'If ao is framed as escape from pō, learners lose ancestral depth and mistake visibility for truth.', intelligence: 'the courage to turn and wait', issue: 'social transitions', caution: 'Modern narratives of progress misread this as linear ascent. The chant names a hinge, not a graduation.' },
  10: { hawaiianTitle: 'Wā o nā Kūpuna Akua', englishTitle: 'Ancestral Divine Genealogies', movement: 'Building the Calm Wall', metaphor: 'the wall', crisis: 'Without disciplined naming, genealogy becomes abstraction and authority detaches from accountability.', intelligence: 'genealogical orientation', issue: 'memory loss and disinformation', caution: 'A common reduction is to treat divine lines as mythic ornament rather than structural governance.' },
  11: { hawaiianTitle: 'Wā o nā Hanauna Kiʻekiʻe', englishTitle: 'High Genealogical Lines', movement: 'Bending Heaven toward Duty', metaphor: 'the bent arch', crisis: 'If height is read as entitlement, leadership becomes extraction and the arch of responsibility collapses.', intelligence: 'positional awareness', issue: 'leadership ethics', caution: 'This wā forbids linear superiority thinking; high returns to low through obligation.' },
  12: { hawaiianTitle: 'Wā o nā Pili Aliʻi', englishTitle: 'Chiefly Relational Lines', movement: 'Raising Pillars of Stewardship', metaphor: 'the pillars', crisis: 'When governance is detached from genealogy, power loses relational legitimacy and harms land-community balance.', intelligence: 'relational governance', issue: 'institutional trust collapse', caution: 'Well-intentioned policy language can ignore ancestral protocol and flatten kuleana into management.' },
  13: { hawaiianTitle: 'Wā o ka Hānau Moʻokūʻauhau', englishTitle: 'Human Genealogical Emergence', movement: 'Rooting Humans in Kinship', metaphor: 'the root and shoot', crisis: 'If human emergence is read as crowning achievement, kinship contracts and obligation weakens.', intelligence: 'smallness before grandeur', issue: 'human exceptionalism in technology', caution: 'A frequent misread is to convert genealogy into DNA-only identity and erase ethical relation.' },
  14: { hawaiianTitle: 'Wā o ka Hoʻonui Hanauna', englishTitle: 'Expansion of Descendant Lines', movement: 'Weaving Care at Scale', metaphor: 'the woven roof', crisis: 'Scaling descendants without scaling care produces fragmentation, extraction, and inherited instability.', intelligence: 'scalable care', issue: 'community fragmentation', caution: 'Growth metrics alone misread this wā; expansion must widen responsibility, not just numbers.' },
  15: { hawaiianTitle: 'Wā o ke Kauoha a me ke Kuleana', englishTitle: 'Charge and Responsibility', movement: 'Carrying Weight into Conduct', metaphor: 'the hearth', crisis: 'When inheritance is framed as entitlement, charge becomes possession and kuleana is abandoned.', intelligence: 'discernment of weight', issue: 'intergenerational justice', caution: 'A common misread is moralizing duty as guilt; this wā frames duty as relational clarity and action.' },
  16: { hawaiianTitle: 'Wā o ke Ao Kanaka', englishTitle: 'Human Realm in Light', movement: 'Seeing Consequence in the Eye', metaphor: 'the eye in the gable', crisis: 'If consequence is ignored, human agency becomes blind force and the full arc is betrayed.', intelligence: 'consequence as vision', issue: 'governance and climate accountability', caution: 'The final reduction is to read culmination as endpoint. This wā begins lived obligation.', arc: 'This is the 16th wā movement. You have crossed from the deep breathing of Pō alone, through coral and sea and shoot and root, to this moment: the human standing in Ao with Lono in the eye — carrying the dark within, seeing consequence as obligation, and knowing that to be human is to be small among animals and responsible for everything. This page does not end the learning. It begins the living.' }
};

const KUMULIPO_WA_SCIENCE_MAP = {
  1: ['quantum', 'string'],
  2: ['quantum', 'string'],
  3: ['string'],
  4: ['darwin'],
  5: ['darwin'],
  6: [],
  7: [],
  8: ['darwin'],
  9: ['quantum'],
  10: ['quantum', 'string'],
  11: ['string'],
  12: [],
  13: ['darwin'],
  14: ['darwin', 'quantum'],
  15: ['darwin'],
  16: ['darwin', 'quantum', 'string']
};

function buildScientificResonanceSection({ waNumber, deep, config }) {
  const frameworks = KUMULIPO_WA_SCIENCE_MAP[waNumber] || [];

  const blocks = {
    darwin: {
      title: 'Resonance with Charles Darwin · Evolution by Descent',
      paragraphs: [
        `${config.waLabel} resonates with Darwinian descent where branching continuity matters: forms emerge through deep time, and no being stands outside lineage. The Kumulipo holds this as genealogical relation rather than mechanism language.`,
        'Darwinian frameworks explain diversification through natural selection and inherited variation. This wā adds an ethical register: descent carries kuleana, so genealogy is obligation, not entitlement.'
      ],
      alignment: 'Both frameworks place humans within a broader lineage rather than above other beings.',
      difference: 'Darwinian theory explains mechanism; this wā centers relational and ethical consequence.'
    },
    quantum: {
      title: 'Resonance with Quantum Theory · Entanglement and Observation',
      paragraphs: [
        `${config.waLabel} resonates with quantum non-separability in how relation precedes isolated units. The chant framework treats beings as already interconnected within one unfolding field of emergence.`,
        waNumber === 16
          ? 'At Wā 16, Lono-i-ka-maka sharpens this resonance: seeing is participatory. Observation is not detached; it changes what becomes actionable and binds witness to response.'
          : waNumber === 9
            ? 'At Wā 9, the turn toward ao resonates with threshold observation: visibility changes the field, yet pō remains active as source-depth within what appears.'
            : 'Quantum descriptions often model measurement and collapse mathematically. This wā frames participation genealogically and ethically, emphasizing conduct rather than instrument readout.'
      ],
      alignment: 'Both frameworks reject a fully detached observer and emphasize relation over isolation.',
      difference: 'Quantum theory seeks predictive formalism; this wā seeks relational orientation and kuleana in practice.'
    },
    string: {
      title: 'Resonance with String Theory · Vibrational Emergence and Hidden Dimensions',
      paragraphs: [
        `${config.waLabel} resonates with string-theory intuitions where visible form emerges from deeper, less-visible structure. The chant describes emergence from folded or hidden substrata in ways that invite parallel description, not equivalence.`,
        waNumber === 16
          ? 'The naming of Kelea-nui-noho-ana-ʻapiʻapi in this threshold aligns with the image of folded structure: what appears in ao depends on what remains concealed and compressed in depth.'
          : waNumber === 11
            ? 'The bent geometry of piʻo in this threshold echoes curved and folded spatial imagination. The Kumulipo treats this as cosmological relation, while string theory treats it as mathematical structure.'
            : 'String frameworks pursue mathematically constrained models of hidden dimensions and vibration. This wā contributes genealogical meaning and relational consequence to that pattern language.'
      ],
      alignment: 'Both describe visible reality as dependent on deeper folded or hidden structures.',
      difference: 'String theory is mathematical and test-oriented; this wā is genealogical, ethical, and place-anchored.'
    }
  };

  const renderedBlocks = frameworks.map(key => {
    const item = blocks[key];
    if (!item) return '';
    return `
      <h5>${item.title}</h5>
      <p>${item.paragraphs[0]}</p>
      <p>${item.paragraphs[1]}</p>
      <p><strong>Key alignment:</strong> ${item.alignment}</p>
      <p><strong>Key difference:</strong> ${item.difference}</p>
    `;
  }).join('');

  const scopeNote = frameworks.length
    ? ''
    : '<p>This wā is carried primarily through genealogical and ethical description. Scientific resonance is intentionally minimal here to avoid forced comparison and preserve epistemic integrity.</p>';

  const contextualBridge = `<p><strong>Context in this wā:</strong> ${config.waLabel} is working through ${deep.movement.toLowerCase()} with a specific warning: ${deep.crisis} Resonance is useful only if it helps protect ${deep.intelligence} in lived decisions.</p>`;
  const methodBoundary = '<p><strong>Method boundary:</strong> Scientific frameworks aim for formal explanation and predictive scope, while the Kumulipo here provides genealogical orientation, protocol memory, and kuleana-bearing conduct.</p>';
  const readingGuidance = '<p><strong>Reading guidance:</strong> Use these parallels to sharpen pattern recognition, then return to the chant line, language, and place-based obligations as the primary interpretive authority.</p>';

  return `
  <section class="kumu-section kumu-reveal">
    <h4>Scientific Resonances · Parallel Descriptions</h4>
    <p><em>The following comparisons are not claims of equivalence or prediction. They are invitations to see how different epistemologies, genealogical and scientific, describe related phenomena of emergence, differentiation, and entanglement. Each framework honors its own methods and purposes.</em></p>
    ${contextualBridge}
    ${scopeNote}
    ${renderedBlocks}
    ${methodBoundary}
    ${readingGuidance}
    <h5>Caution · What These Resonances Do Not Mean</h5>
    <p>These resonances do not mean the Kumulipo predicted evolution, quantum theory, or string theory. They do not mean science proves the Kumulipo. They indicate parallel descriptions across distinct epistemologies that can deepen understanding of both without reducing either one.</p>
  </section>
  `;
}

function getDefaultIntracrisesForWa(waNumber) {
  const map = {
    1: [
      { tension: 'Potential vs. Form', question: 'How can origin remain fertile depth once form begins to appear?' },
      { tension: 'Naming vs. Possessing', question: 'How do we name first emergence without claiming ownership over it?' }
    ],
    2: [
      { tension: 'Abundance vs. Extraction', question: 'How is marine multiplicity protected from becoming an inventory mindset?' },
      { tension: 'Difference vs. Separation', question: 'How can many forms emerge without losing genealogical kinship?' }
    ],
    3: [
      { tension: 'Foundation vs. Visibility', question: 'Why are support layers hardest to protect before collapse is visible?' },
      { tension: 'Nourishment vs. Throughput', question: 'When does feeding life become mere production logic?' }
    ],
    4: [
      { tension: 'Smallness vs. Significance', question: 'How do we keep small transitional life central to meaning?' },
      { tension: 'Movement vs. Stability', question: 'What must remain fluid so larger continuity can hold?' }
    ],
    5: [
      { tension: 'Scale vs. Dependency', question: 'How do larger beings remain accountable to foundational systems?' },
      { tension: 'Presence vs. Dominance', question: 'When does visibility begin to masquerade as entitlement?' }
    ],
    6: [
      { tension: 'Boundary vs. Wall', question: 'How can boundaries guide relation without becoming separation?' },
      { tension: 'Mobility vs. Belonging', question: 'How does crossing domains deepen, rather than dilute, kuleana?' }
    ],
    7: [
      { tension: 'Growth vs. Limit', question: 'How can terrestrial growth stay aligned with watershed limits?' },
      { tension: 'Rootedness vs. Drift', question: 'What practices keep land emergence tied to prior ocean genealogies?' }
    ],
    8: [
      { tension: 'Human Attention vs. More-than-Human Value', question: 'How do we resist centering humans when animal kinship is named?' },
      { tension: 'Care vs. Control', question: 'When does protection language become domination language?' }
    ],
    9: [
      { tension: 'Light vs. Depth', question: 'How can turning toward ao avoid rejecting ancestral pō?' },
      { tension: 'Urgency vs. Ripening', question: 'What must be waited for at thresholds of transformation?' }
    ],
    10: [
      { tension: 'Memory vs. Abstraction', question: 'How is naming kept relational instead of becoming empty taxonomy?' },
      { tension: 'Order vs. Rigidity', question: 'When does structure stop serving life and begin to harden power?' }
    ],
    11: [
      { tension: 'Height vs. Humility', question: 'How can elevated position deepen service rather than entitlement?' },
      { tension: 'Rank vs. Reciprocity', question: 'What ensures high lines remain answerable to low foundations?' }
    ],
    12: [
      { tension: 'Authority vs. Stewardship', question: 'How does governance remain a relational duty instead of command?' },
      { tension: 'Protocol vs. Access', question: 'How can inclusion grow without erasing ancestral discipline?' }
    ],
    13: [
      { tension: 'Emergence vs. Exceptionalism', question: 'How can human arrival be read as inclusion, not crowning?' },
      { tension: 'Identity vs. Obligation', question: 'When lineage is named, what actions must follow?' }
    ],
    14: [
      { tension: 'Expansion vs. Coherence', question: 'How does widening descendant life avoid fragmentation?' },
      { tension: 'Scale vs. Intimacy', question: 'What keeps care personal as communities grow larger?' }
    ],
    15: [
      { tension: 'Charge vs. Burden', question: 'How is inherited duty carried without collapsing into despair?' },
      { tension: 'Legacy vs. Extraction', question: 'When does inheritance become possession instead of stewardship?' }
    ],
    16: [
      { tension: 'Vision vs. Action', question: 'How does seeing consequence become shared governance, not private insight?' },
      { tension: 'Culmination vs. Continuation', question: 'What keeps this ending as a beginning of lived practice?' }
    ]
  };

  return map[waNumber] || [
    { tension: 'Visibility vs. Depth', question: 'How can this wā move into clearer form without abandoning ancestral depth?' },
    { tension: 'Inheritance vs. Entitlement', question: 'When lineage is named, what keeps it as kuleana rather than possession?' }
  ];
}

function buildKumulipoWaContent(config) {
  const waNumber = Number((String(config.waLabel || '').match(/Wā\s+(\d+)/) || [])[1] || 0);
  const pedagogy = KUMULIPO_WA_PEDAGOGY[waNumber] || {};
  const deep = KUMULIPO_WA_DEEP_MAP[waNumber] || KUMULIPO_WA_DEEP_MAP[1];
  const previousDeep = KUMULIPO_WA_DEEP_MAP[Math.max(1, waNumber - 1)] || null;
  const nextDeep = KUMULIPO_WA_DEEP_MAP[Math.min(16, waNumber + 1)] || null;

  const sourceTag = text => `<span class="kumu-wa-source-tag">${text}</span>`;

  const safeLine = index => {
    if (!Array.isArray(config.lines) || !config.lines.length) return 'No chant line selected.';
    return config.lines[index] || config.lines[0];
  };

  const escapeKumu = value => String(value == null ? '' : value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

  const objectives = [
    `Name the central movement in this wā and explain how it transforms relation without implying linear progress.`,
    `Recognize the specific crisis in this wā and describe what is lost when it is ignored or misused.`,
    `Practice ${deep.intelligence} by connecting this wā to a real decision in community, governance, family, or place.`,
    `Follow how this wā carries pō into ao while preparing ${nextDeep ? `Wā ${waNumber + 1}` : 'ongoing lived kuleana beyond the chant'}.`
  ].slice(0, 5);

  const objectiveReveals = [
    `Knowledge reveal: The movement is ${deep.movement.toLowerCase()}, and its purpose is relational transformation rooted in ${deep.metaphor}, not linear advancement or human supremacy.`,
    `Knowledge reveal: The crisis in this wā is ${deep.crisis.toLowerCase()} The loss is practical: weakened kuleana, damaged continuity, and decisions detached from consequence.`,
    `Knowledge reveal: ${deep.intelligence} becomes visible when choices are made with genealogy as obligation, especially where short-term gain conflicts with long-term relation.`,
    `Knowledge reveal: This wā keeps pō active inside ao; it receives from ${previousDeep ? `Wā ${waNumber - 1}` : 'pure beginning'} and prepares ${nextDeep ? `Wā ${waNumber + 1}` : 'lived practice beyond the chant'} in one unbroken arc.`
  ];

  const objectiveTitles = [
    'Movement Clarity',
    'Crisis Visibility',
    'Practice Intelligence',
    'Continuity Thread'
  ];

  const objectiveContext = [
    'How this wā shifts orientation',
    'Where failure modes become visible',
    'How capacity becomes lived conduct',
    'How this wā links backward and forward'
  ];

  const objectiveRows = objectives.map((objective, index) => `
    <article class="kumu-wa-objective-card">
      <h5>${objectiveTitles[index] || `Objective ${index + 1}`}</h5>
      <p class="kumu-wa-objective-card__context">${objectiveContext[index] || 'Learning orientation'}</p>
      <p><strong>${objective}</strong></p>
      <p>${objectiveReveals[index] || ''}</p>
    </article>
  `).join('');

  const selectionNote = config.selectionNote || `These lines were selected because they illuminate ${deep.metaphor} and show how ${config.waLabel} holds both emergence and risk. The Hawaiian lines remain the primary source; the English is an interpretive aid for orientation.`;

  const foundationLenses = [
    `${config.waLabel} should be approached as one movement in an unbroken genealogical arc, not a standalone episode.`,
    `This wā is not a story of human ascent; it trains ${deep.intelligence} inside a living more-than-human chain.`,
    `${previousDeep ? `It continues Wā ${waNumber - 1} by carrying ${previousDeep.movement.toLowerCase()} into ${deep.movement.toLowerCase()}.` : 'It opens the sequence by naming pure beginning in pō before visible differentiation.'}`,
    `${nextDeep ? `It prepares Wā ${waNumber + 1} by making possible ${nextDeep.movement.toLowerCase()}.` : 'It prepares the learner to leave the page and begin lived kuleana.'}`,
    `Pō is carried into ao here as foundation and memory; light does not cancel darkness, it reveals responsibility inside it.`
  ];

  const vocabSource = (config.vocabulary && config.vocabulary.length
    ? config.vocabulary
    : pedagogy.vocabulary && pedagogy.vocabulary.length
      ? pedagogy.vocabulary
      : [
          { term: 'Pō', meaning: 'Generative ancestral darkness that remains active in every emergence.' },
          { term: 'Ao', meaning: 'Realm of visibility where obligation becomes conduct, not supremacy.' },
          { term: 'Moʻokūʻauhau', meaning: 'Genealogical continuity that binds beings, places, and duties.' },
          { term: 'Kuleana', meaning: 'Inherited charge to respond in right relation.' }
        ]
  ).slice(0, 6);

  const vocab = [...vocabSource];
  if (!vocab.some(item => /pō|po/i.test(item.term))) {
    vocab.push({ term: 'Pō', meaning: 'In this wā, pō is carried as ancestral depth shaping interpretation and responsibility.' });
  }
  if (!vocab.some(item => /ao/i.test(item.term))) {
    vocab.push({ term: 'Ao', meaning: 'In this wā, ao marks visibility with accountability, not a break from origin.' });
  }

  const vocabularyRows = vocab.slice(0, 6).map(item => `
    <tr>
      <td><strong>${item.term}</strong></td>
      <td>${item.meaning}</td>
    </tr>
  `).join('');

  const intracrises = (config.intracrises && config.intracrises.length
    ? config.intracrises
    : getDefaultIntracrisesForWa(waNumber)
  ).slice(0, 4);

  const toGuidance = text => String(text || '')
    .replace(/\?+$/g, '')
    .replace(/^How\s+/i, 'Practice ')
    .replace(/^What\s+/i, 'Apply ')
    .replace(/^When\s+/i, 'Notice when ');

  const intracrisisRows = intracrises.map(item => `
    <tr>
      <td>${item.tension}</td>
      <td>${toGuidance(item.question)}.</td>
    </tr>
  `).join('');

  const modernRowsRaw = (config.parallels || []).slice(0, 4);
  const modernRows = (modernRowsRaw.length ? modernRowsRaw : [
    { title: 'Systems Thinking', body: 'Helps modern learners notice relational pattern and cumulative consequence.' },
    { title: 'Ecology', body: 'Clarifies interdependence and limits extractive interpretations.' }
  ]).map(item => `
    <tr>
      <td>${item.title}</td>
      <td>Modern ${item.title.toLowerCase()} often seeks universal abstraction; this wā stays genealogical, place-based, and protocol-bound.</td>
      <td>${item.body}</td>
    </tr>
  `).join('');

  const deepenStudyPathways = (config.inquiryPrompts && config.inquiryPrompts.length ? config.inquiryPrompts : [
    `Identify where the crisis named in ${config.waLabel} is active in your community and document concrete evidence.`,
    `Trace consequence two steps forward when this wā is misunderstood in governance, education, or family life.`,
    `Map how ${config.waLabel} reinterprets Wā ${Math.max(1, waNumber - 1)} and carries continuity into present practice.`,
    `${nextDeep ? `Protect the conditions this wā requires so Wā ${waNumber + 1} can emerge without distortion.` : 'Carry one clear practice from this wā into daily life so the arc remains living.'}`,
    `Apply smallness-before-grandeur by making one decision that centers more-than-human relation this month.`
  ]).slice(0, 6).map(item => `<li>${toGuidance(item).replace(/\.+$/,'')}.</li>`).join('');

  const misreadingsSource = (config.commonMisreadings && config.commonMisreadings.length
    ? config.commonMisreadings
    : pedagogy.commonMisreadings && pedagogy.commonMisreadings.length
      ? pedagogy.commonMisreadings
      : [
          'Reading this wā as mythic past instead of living orientation.',
          'Treating modern parallels as replacements for Hawaiian source meaning.',
          'Assuming human centrality rather than genealogical inclusion.'
        ])
    .slice(0, 5);

  const misreadings = misreadingsSource.map(item => {
    const cleaned = String(item).replace(/\.$/, '');
    return `<li><strong>"${cleaned}"</strong> — Corrective: Read the chant as living genealogy where relation creates obligation, and keep modern frameworks as orientation aids only.</li>`;
  }).join('');

  const continuityAnchor = waNumber === 1
    ? `
      <p>${sourceTag('Continuity')} Wā 1 is pure beginning in the deep fold of pō: not emptiness, but charged ancestral potential where relation is born before hierarchy.</p>
      <ul>
        <li><strong>Forward to Wā 2:</strong> The first parting of sea multiplicity becomes possible because Wā 1 establishes generative depth and ordered emergence.</li>
        <li><strong>Origin reflection:</strong> At pure beginning, responsibility is seed-form: to witness origin without claiming ownership of it.</li>
      </ul>
    `
    : waNumber === 16
      ? `
        <p>${sourceTag('Continuity')} Wā 16 receives the charge of Wā 15 and places it in sight: consequence must become vision, and vision must become conduct.</p>
        <ul>
          <li><strong>Back to Wā 15:</strong> The hearth of weight becomes the eye in the gable; charge becomes accountable seeing.</li>
          <li><strong>Full-arc reflection:</strong> The sequence from deep fold to eye in the gable teaches one continuity: humans are small among ancestors and responsible for the whole chain.</li>
        </ul>
      `
      : `
        <p>${sourceTag('Continuity')} This wā sits between ${previousDeep.metaphor} and ${nextDeep.metaphor}, carrying forward cumulative continuity rather than linear progress.</p>
        <ul>
          <li><strong>From Wā ${waNumber - 1}:</strong> ${previousDeep.movement} gives the structural conditions this wā receives.</li>
          <li><strong>Toward Wā ${waNumber + 1}:</strong> ${deep.movement} prepares the next movement of ${nextDeep.movement.toLowerCase()}.</li>
          <li><strong>Arc reminder:</strong> Pō remains active within ao here; genealogy names obligation, not entitlement.</li>
        </ul>
      `;

  const culturalContext = `${sourceTag('Cultural reading')} In ${config.waLabel}, ${config.emergence} ${config.relationships} Within the wider Kumulipo arc, ${config.structureRole} The embedded crisis is explicit: ${deep.crisis} This wā prepares ${nextDeep ? `Wā ${waNumber + 1} by training ${deep.intelligence} before the next emergence.` : 'the learner to move from study into lived kuleana beyond this page.'}`;

  const whyAction = config.kuleanaQuestion || `Name one concrete decision you will change this week so ${deep.intelligence} becomes visible in your own place, family, or work.`;
  const whyNow = `${sourceTag('Kuleana now')} ${config.whyNow} In contemporary ${deep.issue}, this wā warns that knowledge without relation becomes extraction. Its intelligence is practical: ${deep.intelligence} as a collective capacity for consequence-aware action. Genealogy here is not memory alone; it is governance, care, and restraint in real decisions. ${whyAction}`;
  const scientificResonancesSection = buildScientificResonanceSection({ waNumber, deep, config });

  const chantExcerpt = Array.isArray(config.lines) && config.lines.length
    ? `
      ${sourceTag('Primary chant')}
      <chant lang="'Olelo Hawaii" title="Selected Kumulipo Lines for Wā ${waNumber}">
${config.lines.join('\n')}
      </chant>
      ${Array.isArray(config.lineTranslations) && config.lineTranslations.length ? `
      ${sourceTag('Interpretive translation')}
      <chant lang="English" title="Interpretive English Translation for Wā ${waNumber}">
${config.lineTranslations.join('\n')}
      </chant>
      ` : ''}
    `
    : `
      <div class="kumu-wa-chant-placeholder">
        <p><strong>Selected Kumulipo lines for this wā will be inserted here.</strong></p>
      </div>
    `;

  const expectedLineCount = Number(config.startLine) && Number(config.endLine)
    ? (Number(config.endLine) - Number(config.startLine) + 1)
    : 0;

  const sourceVersePairs = Array.isArray(config.versePairs) && config.versePairs.length
    ? config.versePairs
    : (window.KUMULIPO_FULL_VERSE_PAIRS && Array.isArray(window.KUMULIPO_FULL_VERSE_PAIRS[String(waNumber)])
      ? window.KUMULIPO_FULL_VERSE_PAIRS[String(waNumber)]
      : []);

  const pairedLines = sourceVersePairs.length
    ? sourceVersePairs.map((pair, index) => ({
        number: pair.number || pair.num || String(index + 1).padStart(4, '0'),
        hawaiian: pair.hawaiian || pair.line || '',
        english: pair.english || pair.translation || ''
      }))
    : (Array.isArray(config.lines) ? config.lines : []).map((line, index) => ({
        number: String(Number(config.startLine || 1) + index).padStart(4, '0'),
        hawaiian: line,
        english: Array.isArray(config.lineTranslations) ? (config.lineTranslations[index] || '') : ''
      }));

  const fullChantExcerpt = pairedLines.length
    ? `
      ${sourceTag('Primary chant first')}
      <div class="kumu-wa-source-meta">
        <span>Wā ${waNumber}</span>
        <span>${pairedLines.length}${expectedLineCount ? ` of ${expectedLineCount}` : ''} numbered line${pairedLines.length === 1 ? '' : 's'}</span>
        ${Number(config.startLine) && Number(config.endLine) ? `<span>Source range ${String(config.startLine).padStart(4, '0')}–${String(config.endLine).padStart(4, '0')}</span>` : ''}
        <span>Hawaiian with English meaning underneath</span>
      </div>
      <div class="kumu-wa-full-chant" data-kumulipo-wa-lines="${waNumber}">
        ${pairedLines.map(pair => `
          <article class="kumu-wa-line-pair">
            <div class="kumu-wa-line-pair__num">${escapeKumu(pair.number)}</div>
            <div class="kumu-wa-line-pair__body">
              <p class="kumu-wa-line-pair__hawaiian">${escapeKumu(pair.hawaiian)}</p>
              ${pair.english ? `<p class="kumu-wa-line-pair__english">${escapeKumu(pair.english)}</p>` : ''}
            </div>
          </article>
        `).join('')}
      </div>
      <p class="kumu-wa-full-chant__note">${config.isCompleteVerse || (expectedLineCount && pairedLines.length >= expectedLineCount) ? `Complete Wā ${waNumber} source chant loaded before the interpretive breakdown.` : `This Wā page is formatted for the complete chant, with ${pairedLines.length}${expectedLineCount ? ` of ${expectedLineCount}` : ''} line pairs currently loaded.`}</p>
    `
    : chantExcerpt;

  const narrativeSection = config.narrativeSection || '';

  const reflectSection = `
<reflect>Reading ${config.waLabel} — what aspect of this Wā most shifts how you understand your relationship with the living world?</reflect>
<reflect>The crisis of this Wā: ${deep.crisis.replace(/\.$/, '')}. Where do you see this pattern active in your own life, community, or place?</reflect>
<reflect>This Wā cultivates ${deep.intelligence}. Name one specific way you could practice this capacity in the coming week.</reflect>
`;

  return `
<section class="kumu-wa-module">
  <section class="kumu-wa-hero kumu-reveal">
    <p class="kumu-wa-hero__eyebrow">Kumulipo Wā Deep Relational Study</p>
    <h2 class="kumu-wa-hero__title">Wā ${waNumber} — ${deep.hawaiianTitle}</h2>
    <p class="kumu-wa-hero__subtitle">${deep.englishTitle} · ${deep.movement}</p>
    <p class="kumu-wa-hero__lead">${config.heroLead}</p>
    ${deep.arc ? `<p class="kumu-wa-arc-statement">${deep.arc}</p>` : ''}
  </section>

  ${narrativeSection}

  <section class="kumu-section kumu-wa-chant-card kumu-wa-chant-card--primary kumu-reveal">
    <h4>Full Kumulipo Verse</h4>
    <p class="kumu-section__intro">Read the chant first. Each source line appears in Hawaiian, with its English meaning directly underneath, before the interpretation and breakdown.</p>
    ${fullChantExcerpt}
  </section>

  <section class="kumu-section kumu-reveal">
    <h4>Foundational Orientation</h4>
    <p><strong>Wā ${waNumber} — ${deep.hawaiianTitle}</strong><br>${deep.englishTitle} · ${deep.movement}</p>
    <p>${sourceTag('Orientation')} This wā centers ${config.emergence} It should be read through ${deep.metaphor} as a living movement that deepens relation and responsibility. The embedded risk is clear: ${deep.crisis} The capacity this wā cultivates is ${deep.intelligence}, which prepares the learner for ${nextDeep ? `Wā ${waNumber + 1}` : 'living this arc in practice'}.</p>
    <p class="kumu-wa-provenance">Provenance note: This title movement is an interpretive compass for learning, not a replacement for the chant itself.</p>
  </section>

  <section class="kumu-section kumu-reveal">
    <h4>Learning Objectives</h4>
    <div class="kumu-wa-objective-grid">
      ${objectiveRows}
    </div>
  </section>

  <section class="kumu-section kumu-reveal">
    <h4>Foundation Lens for Reading</h4>
    <ul>
      ${foundationLenses.map(item => `<li>${item}</li>`).join('')}
    </ul>
  </section>

  <section class="kumu-section kumu-reveal">
    <h4>Vocabulary in Context</h4>
    <table class="kumu-wa-table">
      <thead>
        <tr><th>Term</th><th>Meaning in This Wā</th></tr>
      </thead>
      <tbody>
        ${vocabularyRows}
      </tbody>
    </table>
  </section>

  <section class="kumu-section kumu-reveal">
    <h4>Cultural Context · What Is Emerging</h4>
    <p>${culturalContext}</p>
  </section>

  <section class="kumu-section kumu-reveal">
    <h4>Deeper Interpretation · The Greater Meaning</h4>
    <h5>The Core Movement</h5>
    <p>${sourceTag('Contextual interpretation')} ${deep.movement} is the movement of ${deep.metaphor}: a natural transformation that changes relation without breaking genealogy. In these lines, emergence is not a ladder but an unfolding surface where each form remains accountable to what came before. The chant evidence "${safeLine(0)}" anchors that movement in named relation rather than abstraction. This makes the learner inhabit process, not observe from outside.</p>

    <h5>The Crisis of This Wā</h5>
    <p>${deep.crisis} If this wā is misunderstood, the failure mode is concrete: relation is replaced by extraction, and genealogy is reduced to identity without duty. What is lost is not only cultural memory, but the capacity to make consequence-aware decisions across land, sea, family, and governance. The crisis is therefore a teacher, because it exposes exactly where intelligence is needed.</p>

    <h5>Intracrises (The Tensions Within)</h5>
    <table class="kumu-wa-table">
      <thead>
        <tr><th>Tension</th><th>Tension to Hold</th></tr>
      </thead>
      <tbody>
        ${intracrisisRows}
      </tbody>
    </table>

    <h5>The Intelligence of This Wā</h5>
    <p>This wā cultivates ${deep.intelligence}. In a person, that intelligence appears as disciplined attention to relation before reaction: asking what this action inherits, disturbs, and prepares. In a community, it appears as governance that honors ancestors, protects foundational life, and resists short-term gain that fractures continuity. This is relational intelligence over abstract knowledge: capacity that can be practiced and tested in real conditions.</p>
  </section>

  <section class="kumu-section kumu-reveal">
    <h4>Modern Parallels · Careful Dialogue</h4>
    ${sourceTag('Modern orientation aid')}
    <table class="kumu-wa-table">
      <thead>
        <tr><th>Modern Concept</th><th>How It Differs from the Wā</th><th>Where They Align</th></tr>
      </thead>
      <tbody>
        ${modernRows}
      </tbody>
    </table>
    <callout type="bridge"><strong>Caution:</strong> ${deep.caution}</callout>
  </section>

  ${scientificResonancesSection}

  <section class="kumu-section kumu-reveal">
    <h4>Why This Wā Matters Today · Kuleana Now</h4>
    <p>${whyNow}</p>
  </section>

  <section class="kumu-section kumu-reveal">
    <h4>Deepen Study Pathways</h4>
    <ul>
      ${deepenStudyPathways}
    </ul>
  </section>

  <section class="kumu-section kumu-reveal">
    <h4>Common Misreadings to Avoid</h4>
    <ul>
      ${misreadings}
    </ul>
  </section>

  <section class="kumu-section kumu-reveal">
    <h4>Continuity Anchor</h4>
    ${continuityAnchor}
  </section>

  ${reflectSection}
</section>
`;
}

function buildKumulipoWaSummaryCards() {
  const cards = Array.from({ length: 16 }, (_, index) => {
    const wa = index + 1;
    const deep = KUMULIPO_WA_DEEP_MAP[wa];
    const essence = `Wā ${wa} trains ${deep.intelligence} through ${deep.movement.toLowerCase()}, carrying pō into ao without surrendering relational obligation.`;
    const imagePrompt = `Visualize ${deep.metaphor} in an ocean-to-sky Hawaiian cosmological sequence, honoring genealogy, smallness before grandeur, and cumulative continuity from Wā ${wa} to Wā ${Math.min(16, wa + 1)}.`;
    const thresholdQuestion = wa === 16
      ? 'How will you practice consequence as vision this month so learning becomes lived kuleana?'
      : `What must you carry from Wā ${wa} so Wā ${wa + 1} can emerge without distortion in your own context?`;

    return `
      <article class="kumu-wa-bridge-card">
        <h5>Wā ${wa} · ${deep.movement}</h5>
        <p><strong>Essence:</strong> ${essence}</p>
        <p><strong>Image prompt:</strong> ${imagePrompt}</p>
        <p><strong>Threshold question:</strong> ${thresholdQuestion}</p>
      </article>
    `;
  }).join('');

  return `
<section class="kumu-section kumu-reveal">
  <h4>Kumulipo Wā Threshold Summary Cards (1–16)</h4>
  <p>Use these cards as transitions between deep study pages. They are not replacements for the full lessons; they are navigational anchors for movement, continuity, and kuleana.</p>
  <div class="kumu-wa-bridge-grid">
    ${cards}
  </div>
</section>
`;
}


/* LKP Culture — Kanaka Maoli */
(window._LKP_CULTURES = window._LKP_CULTURES || []).push(
    {
      id:      'kanaka',
      name:    'Kānaka Maoli',
      emoji:   '🌺',
      tagline: 'Hawaiian Indigenous Knowledge',
      theme:   'emerald',
      status:  'live',
      intro:   'The Native Hawaiian people developed one of the most sophisticated civilizations in the Pacific over more than 1,500 years. These lessons explore the depth of Hawaiian knowledge — from cosmic creation to ecological engineering — as a living tradition, not a historical artifact.',

      modules: [

        /* ── MODULE 1: COSMOLOGY ── */
        {
          id:    'kanaka-cosmology',
          title: 'Cosmology & Creation',
          emoji: '🌊',
          desc:  'The Hawaiian understanding of the origins of the cosmos, life, and humanity.',
          lessons: [
            {
              id:       'km-kumulipo',
              num:      'KM·01',
              title:    'The Kumulipo — Sacred Chant of Creation',
              readTime: '30 min',
              content: `
<section class="kumu-hero kumu-reveal">
  <p class="kumu-hero__eyebrow">Kānaka Maoli · Moʻokūʻauhau of Creation</p>
  <h2 class="kumu-hero__title">Kumulipo</h2>
  <p class="kumu-hero__subtitle">A genealogy of existence</p>
  <p class="kumu-hero__lead">Two thousand one hundred and two lines in sixteen wā. The chant opens in Pō, the deep night, and closes by naming the chiefs of Hawaiʻi Island. Everything between is genealogy: coral, sea creatures, plants, insects, birds, gods and people, each one born.</p>
</section>

<facts>2,102::Lines in the chant|16::Wā, or sections|306::Times the word hanau, born, is sung|Lono-i-ka-makahiki::The name on its last line</facts>

<p class="kumu-section__intro">The chant comes first on this page: the Hawaiian, then Beckwith’s English. The readings that follow are this writing’s commentary. Where science enters, each claim says how well established it is. Nothing here asks the chant to prove anything.</p>

<!-- KM_KUMULIPO_SOURCE_INSERT -->

<section class="kumu-section kumu-reveal">
  <h4>The movement of the opening</h4>
  <p>Before reading any single word, listen to how the twelve lines move. Four lines begin <em>“O ke au”</em>, at the time: the earth turning hot, the heavens turning, the sun darkened, the Pleiades rising. Then the chant stops naming the sky and begins naming sources: <em>walewale</em>, the slime that is the source of the earth; the source of darkness, the source of night. The darkness thickens by repetition, <em>lipolipo, lipolipo</em>, until there is <em>“po wale hoʻi”</em>, nothing but night. And from that point, with no maker named, <em>“Hanau ka po”</em>: the night gave birth (<src ref="beckwith-1951" at="lines 1–12">lines 1–12</src>).</p>
  <p>The order is turning, then source, then depth, then birth. The chant does not describe a world made. It describes conditions that deepen until they become generative.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Seven words, read in the chant’s own voice</h4>
  <p>Each of these words carries more than one English gloss. The readings below come from how the words are used and translated inside the chant itself, line by line, rather than from a single dictionary definition.</p>
  <dl class="kumu-words">
    <dt>Pō</dt>
    <dd>Night and darkness, and also a parent: <em>“Hanau ka po”</em>, the night gave birth (<src ref="beckwith-1951" at="line 12">line 12</src>). In the second wā two nights are named as a couple, Pō-uliuli the male and Pō-wehiwehi the female, and fish are born to them (<src ref="beckwith-1951" at="lines 134–138">lines 134–138</src>). Later <em>pō</em> names an age: <em>“ke au o ka po kinikini”</em>, the time when people multiplied (<src ref="beckwith-1951" at="line 596">line 596</src>). Pō is condition, ancestor and era at once.</dd>
    <dt>Au</dt>
    <dd>Beckwith most often translates it “time”: <em>“O ke au…”</em>, at the time (<src ref="beckwith-1951" at="lines 1–5">lines 1–5</src>); <em>“O lewa ke au”</em>, the time passes (<src ref="beckwith-1951" at="line 121">line 121</src>). Late in the chant the same word is a current of the sea: <em>“Hanau ka ʻino, hanau ke au”</em>, born was rough weather, born the current (<src ref="beckwith-1951" at="line 1531">line 1531</src>). Time in this chant moves the way water moves, and it too is born.</dd>
    <dt>Kahuli</dt>
    <dd>The verb of the first two lines, rendered by Beckwith once as “became” (the earth became hot) and once as “turned about” (the heavens turned about) (<src ref="beckwith-1951" at="lines 1–2">lines 1–2</src>). The chant begins with a change of state, not a first thing.</dd>
    <dt>Kumu</dt>
    <dd>Source, foundation: <em>“hoʻokumu honua”</em>, the source of the earth; <em>“ke kumu o ka lipo”</em>, the source of the darkness (<src ref="beckwith-1951" at="lines 6–8">lines 6–8</src>). The chant’s own name joins this word to the next.</dd>
    <dt>Lipo</dt>
    <dd>Deep darkness. The chant doubles it, <em>lipolipo</em>, and Beckwith gives two English phrases for the doubling: the intense darkness, the deep darkness (<src ref="beckwith-1951" at="line 9">line 9</src>). <em>Kumulipo</em>, the first being born and the name of the whole chant, holds both words: source and depth of darkness (<src ref="beckwith-1951" at="lines 7, 13">lines 7 and 13</src>).</dd>
    <dt>Hānau</dt>
    <dd>To be born, to give birth. It is the chant’s engine: the word appears 306 times in Beckwith’s text. Almost nothing in the Kumulipo is made, placed or commanded. It is born, and so it has parents, siblings and descendants.</dd>
    <dt>Ao</dt>
    <dd>Day, light. It is absent from the opening. The first seven wā each close with the same refrain, <em>“Po—no”</em>, still it is night (<src ref="beckwith-1951" at="lines 122, 272, 377, 480, 538, 565, 594">e.g. line 122</src>). The eighth wā, in which people are born, closes instead with <em>“Ua ao”</em>, it is day, and so does the ninth (<src ref="beckwith-1951" at="wā 8–9, after lines 643 and 671">end of wā 8 and 9</src>). People are born in the day: <em>“ʻOlohelohe kane hanau i ke ao”</em>, naked was man born in the day (<src ref="beckwith-1951" at="line 633">line 633</src>).</dd>
  </dl>
  <p>That last word gives the whole chant its shape. The Kumulipo is not divided simply into nature and people. It is divided into night and day, with the turning point at the birth of human beings.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>The first births</h4>
  <p>The first beings the night brings forth are a pair: <em>Kumulipo</em>, a male, and <em>Poʻele</em>, a female (<src ref="beckwith-1951" at="lines 13–14">lines 13–14</src>). Then the first living creature: <em>“Hanau ka ʻUku-koʻakoʻa, hanau kana, he ʻAkoʻakoʻa, puka”</em>, born was the coral polyp, born was the coral, came forth (<src ref="beckwith-1951" at="line 15">line 15</src>). From the coral the chant moves outward through the reef: the earthworm, the starfish, the sea cucumber, the sea urchins in their kinds, limpets, cowries and shellfish, each born, each with “his child” (<src ref="beckwith-1951" at="lines 16–33">lines 16–33</src>).</p>
  <p>The smallest builder of the reef stands at the head of the line. Everything that follows, including the chiefs of the last line, descends through a genealogy that began with it.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Sea and land, born as guardians of each other</h4>
  <p>Then the chant begins a pattern it repeats again and again. A being of the sea is born, and a being of the land is born to guard it.</p>
  <chant lang="ʻŌlelo Hawaiʻi" title="Lines 34–39">
Hanau kane ia Waiʻololi, o ka wahine ia Waiʻolola
Hanau ka Ekaha noho i kai
Kiaʻi ia e ka Ekahakaha noho i uka
He po uheʻe i ka wawa
He nuku, he wai ka ʻai a ka laʻau
O ke Akua ke komo, ʻaʻoe komo kanaka
  </chant>
  <primary-source cite="Martha Warren Beckwith, translation, The Kumulipo (1951), lines 34–39">
Born was man for the narrow stream, the woman for the broad stream
Born was the Ekaha moss living in the sea
Guarded by the Ekahakaha fern living on land
Darkness slips into light
Earth and water are the food of the plant
The god enters, man can not enter
  </primary-source>
  <p>The pairs continue: seagrass guarded by landgrass, sea moss by a taro plant, seaweed by sugarcane (<src ref="beckwith-1951" at="lines 40–60">lines 40–60</src>). In the second wā the fish are paired the same way: the squid, <em>heʻe</em>, guarded by the <em>walaheʻe</em> shrub on land (<src ref="beckwith-1951" at="lines 185–186">lines 185–186</src>); the <em>ʻoʻopu</em> of the sea by the <em>ʻoʻopu</em> of fresh water (<src ref="beckwith-1951" at="lines 191–192">lines 191–192</src>). Often the names echo each other, so that the kinship can be heard in the words themselves.</p>
  <p>Notice also the line <em>“The god enters, man can not enter.”</em> At this point in the genealogy there are no people yet. The world is already full and already related before humans arrive.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>A genealogy of existence</h4>
  <p>Many genealogies begin with a founding ancestor. This one begins before any ancestor, with the conditions of existence: heat, turning, slime, depth, night. Human ancestry in the Kumulipo therefore runs back through the coral, the reef creatures, the plants of shore and upland, the fish, the flying things, the crawling things, the pig, the rat and the dog, before it reaches the first human births in the eighth wā.</p>
  <p>Genealogy here is more than descent. To be placed in a line is to be given relatives, and relatives carry obligations. A chant that makes coral and seaweed into elder kin is also a statement about how people should stand toward them.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>A genealogy that ends in a chief</h4>
  <p>The same chant that begins with the coral polyp ends by naming the rulers of Hawaiʻi Island. Its final lines give the chiefship to ʻI, with the right to offer human sacrifice and to cut ʻōhiʻa wood for images, and then pass to Ahu-a-ʻI and to Lono-i-ka-makahiki (<src ref="beckwith-1951" at="lines 2098–2102">lines 2098–2102</src>).</p>
  <chant lang="ʻŌlelo Hawaiʻi" title="The closing lines (2098–2102)">
O ʻI, ia ʻI ka moku, ka haina kanaka
Ke kaulana ʻaina i Pakini
Ka ʻohiʻa ko, ke kuʻina o ka moku o Hawaiʻi
Ia Ahu, ia Ahu-a-ʻI, ia Lono
Ia Lono-i-ka-makahiki hoʻi
  </chant>
  <primary-source cite="Martha Warren Beckwith, translation, The Kumulipo (1951), lines 2098–2102">
ʻI, to ʻI is the chiefship, the right to offer human sacrifice
The ruler over the land section of Pakini
With the right to cut down ʻohiʻa wood for images, the protector of the island of Hawaiʻi
To Ahu, Ahu son of ʻI, to Lono
To Lono-i-ka-makahiki
  </primary-source>
  <p>A chiefly line is given its standing by being placed at the end of everything that has been born since the night. The cosmology and the genealogy are one text. The chief’s authority and the chief’s kinship with the reef come from the same lines, and reading one without the other loses what the chant is doing.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>The opening and modern cosmology</h4>
  <p>Modern cosmology also describes a universe that was not made all at once but changed. <span class="kumu-tier kumu-tier--established">Established</span> The universe was once far hotter and denser than it is now, and it has been expanding and cooling for about 13.8 billion years (<src ref="planck-2018">Planck 2018</src>). For roughly its first 380,000 years it was an opaque plasma that light could not cross. When it cooled enough for atoms to form, light travelled freely; that light is still measured today as the cosmic microwave background. Then followed a long era before the first stars, often called the cosmic dark ages. Stars, galaxies, heavier elements, planets and, much later, life emerged step by step, each stage building on the one before.</p>
  <p>The resemblance with the chant is in the shape: a beginning in heat and darkness, then a movement in which conditions deepen until something new can be born. Complexity emerges through transformation rather than through a single act.</p>
  <p>The differences matter just as much. The chant’s opening is not set before the stars: it already has a sun to be darkened, a moon made to shine and the Pleiades rising (<src ref="beckwith-1951" at="lines 3–5">lines 3–5</src>). Its first line speaks of <em>honua</em>, the earth, and its sky is the sky seen from these islands. <span class="kumu-tier kumu-tier--established">Established</span> The Big Bang theory describes how a hot, dense universe evolved; it does not describe a moment of creation from nothing, and physics cannot yet say what, if anything, came “before.”</p>
  <p>So Pō should not be equated with the quantum vacuum, a singularity, dark matter or dark energy. Each of those has a precise meaning in physics, and Pō has its own meanings in the chant: night, parent, era. What makes the conversation interesting is not that the chant predicted the Big Bang. It did not need to. It is that two very different traditions of thought, watching the world in very different ways, both arrived at a beginning that is a process rather than a thing.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>The order of births and the evolutionary record</h4>
  <p>The chant’s order of life invites comparison with evolutionary biology. Set the two side by side honestly and both the resonances and the differences become visible.</p>
  <table class="kumu-compare">
    <thead><tr><th>In the chant</th><th>In the scientific record</th><th>Together</th></tr></thead>
    <tbody>
      <tr><td>Slime, <em>walewale</em>, is the source of the earth (line 6)</td><td>The earliest life known was microbial and aquatic, more than 3.5 billion years ago</td><td>A resonance readers often notice; the chant itself names no microbes</td></tr>
      <tr><td>Coral polyp first, then starfish, sea cucumbers, urchins, shellfish (wā 1)</td><td>Cnidarians, the group that includes corals, are among the early branches of the animal tree; sea stars, urchins and molluscs are known from the Cambrian, over 500 million years ago</td><td>Close in spirit: life first appears in the sea, among simple animals</td></tr>
      <tr><td>Sea plants and land plants born together as guardian pairs (wā 1)</td><td>Land plants appear around 470 million years ago, after the first fish</td><td>Different: the chant pairs by relationship, not by date</td></tr>
      <tr><td>Fish, sharks and the porpoise born together in the sea (wā 2, line 138)</td><td>Porpoises are mammals whose ancestors returned to the sea about 50 million years ago</td><td>Different: the chant groups by where beings live and move, not by lineage</td></tr>
      <tr><td>Insects and birds together, “and flew” (wā 3, lines 286, 296)</td><td>Insects flew more than 300 million years ago; birds appear about 150 million years ago</td><td>Different: grouped by the shared act of flight</td></tr>
      <tr><td>The sea creeps to land; crawlers, turtles, geckos (wā 4, lines 380–403)</td><td>Turtles are older than birds; animals moved from water to land long before either</td><td>A striking image of sea becoming land, in a different order</td></tr>
      <tr><td>Pig, rat, dog (wā 5–7), then people (wā 8)</td><td>In Hawaiʻi, pigs, dogs and rats arrived with voyaging people</td><td>A cultural order: the companions of people stand next to people</td></tr>
    </tbody>
  </table>
  <p><span class="kumu-tier kumu-tier--established">Established</span> Evolutionary biology describes branching lineages from common ancestors, shaped by variation, inheritance and natural selection. It has no direction toward humans; people are one twig among millions. The Kumulipo is also a branching genealogy, but its branches lead somewhere on purpose: toward the chiefs whose names close it. One is a description of how lineages diverge; the other is a statement of who is related to whom, and what that relationship asks.</p>
  <p>What the chant does show, unmistakably, is careful observation: parents and young among shellfish and urchins, fish matched by habitat, plants of the shore matched to plants of the upland, crawling things emerging where sea meets land. Calling it “an ancient Darwin” would flatten both. It is better read as an independent way of ordering the living world, built from close attention and from genealogy.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Relationship, emergence and the physics of the very small</h4>
  <p>The chant’s own claim is simple and strong: things exist because they are born, and to be born is to be in relationship. Nothing in the Kumulipo stands alone; every being is somebody’s child. Contemporary physics raises questions that sit near this idea. It is worth being exact about which parts are measured, which are proposed, and which are only comparison.</p>
  <p><span class="kumu-tier kumu-tier--established">Established</span> Quantum mechanics is among the most precisely tested theories in science. A quantum system can be described as a superposition of possibilities, and measurement yields definite outcomes with calculable probabilities. Entangled particles show correlations that no description of each particle alone can explain; these correlations have been confirmed in many experiments. In quantum field theory, the lowest-energy state, the vacuum, is not simply empty: it has measurable effects. Large-scale structure, from atoms to organisms, emerges from these underlying rules without being visible in them.</p>
  <p><span class="kumu-tier kumu-tier--leading">Leading account, not confirmed</span> Many cosmologists hold that the seeds of galaxies were tiny quantum fluctuations stretched across space by an early burst of expansion called inflation. The pattern of the cosmic microwave background is consistent with this, but inflation itself has not been directly confirmed.</p>
  <p><span class="kumu-tier kumu-tier--speculative">Speculative</span> Quantum gravity, string theory and quantum cosmology try to describe the earliest moments and the fabric of space and time. None yet has experimental support. Some interpretations of quantum mechanics, such as relational readings, propose that physical properties exist only in relation to other systems. These are philosophical interpretations, debated among physicists.</p>
  <p><span class="kumu-tier kumu-tier--comparison">Comparison</span> Here the conversation with the chant becomes thoughtful rather than literal. Pō is not a wavefunction, and <em>hānau</em> is not measurement. But both traditions ask how definite things come out of conditions that are not yet things, and both suggest that what something is depends on what it is related to. The chant answers through genealogy; physics answers through mathematics and experiment. Neither needs the other’s vocabulary to be meaningful, and each can sharpen the questions we bring to the other.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Relatives, not resources</h4>
  <p>The guardian pairs, sea plant and land plant, sea fish and freshwater fish, describe a world held together by relationship. Ecology describes something similar in its own language: ecosystems in which species depend on one another, where reefs shelter fish, where what happens upland reaches the sea through streams, where symbiosis and interdependence are the norm rather than the exception. Coral itself lives in partnership with algae inside its tissues; the first living creature in the chant is, in modern biology, a symbiosis.</p>
  <p>In Hawaiian thought, relationship brings <em>kuleana</em>, responsibility. To call the reef, the forest and the stream elder kin is to accept obligations toward them, the practice spoken of as <em>mālama ʻāina</em>, caring for the land, and <em>aloha ʻāina</em>, love for the land. A resource can be used up. A relative has to be cared for. The question the chant leaves with a modern reader is what would change if we took that distinction seriously.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>In conversation with other traditions</h4>
  <p>Night as a beginning appears across the world, but not always for the same reason, and the reason matters.</p>
  <ul>
    <li><strong>Shared ancestry.</strong> Tahitian and Māori traditions also begin in pō, and also tell existence as genealogy. These are relatives of the Kumulipo: Polynesian peoples carried these ideas with them as they voyaged, and the likeness is inherited.</li>
    <li><strong>Independent parallels.</strong> Kemet’s Nun, the dark primordial waters, and the Vedic Nāsadīya hymn, which begins with darkness hidden in darkness, reach toward a similar beginning with no known contact with Hawaiʻi. The likeness here says something about what people everywhere have wondered, not about a shared source.</li>
    <li><strong>Modern interpretation.</strong> Readings that link the Kumulipo to evolution or to cosmology, including the ones on this page, are interpretations made by modern readers. They belong to the conversation, not to the chant.</li>
  </ul>
  <p>The threads below follow each of these, and say which kind of relationship each one is.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>How the chant reached us</h4>
  <p>The Kumulipo was carried in memory and voice before it was carried on paper. It was later printed in Hawaiian (<src ref="kalakaua-1889">Kalākaua, 1889</src>), translated into English by Queen Liliʻuokalani (<src ref="liliuokalani-1897">Liliʻuokalani, 1897</src>), and edited with a new translation by Martha Warren Beckwith (<src ref="beckwith-1951">Beckwith, 1951</src>). Every English line on this page is Beckwith’s, read through David Stampe’s line-by-line interlinear. Each of those works is a different act of keeping: a king printing his people’s chant, a deposed queen translating it, a scholar editing it for readers who would never hear it chanted.</p>
  <p>Further study begins with Hawaiian scholarship, above all Rubellite Kawena Johnson’s work on the chant (<src ref="johnson-1981">Johnson, 1981</src>), and with the <em>Hawaiian Dictionary</em> of Pukui and Elbert (<src ref="pukui-elbert-1986">Pukui and Elbert</src>). Neither has yet been read for this page, so neither is quoted.</p>
</section>

<!-- CV_CREATION_ARC -->


<reflect title="Questions to sit with">
The chant’s first word for the source of everything is night, and its turning point is the coming of day with the birth of people. What changes when a beginning is imagined as darkness rather than light?
The chant and evolutionary biology both describe life as a family that branches. Where do they agree, where do they differ, and what is each one for?
If the reef, the stream and the forest are elder relatives, what responsibilities follow, and how would you live them?
</reflect>
`
            },
            {
              id:       'km-wakea',
              num:      'KM·02',
              title:    'Wākea & Papahānaumoku — The Sky Father and Earth Mother',
              readTime: '8 min',
              content: `
<p class="lead">Beyond the Kumulipo's cosmic genealogy, the creation narrative of <strong>Wākea</strong> (sky father) and <strong>Papahānaumoku</strong> (earth mother) provides the deepest spiritual framework for the Hawaiian relationship to land, family, and food. This is the story that makes kalo the elder sibling of all human beings.</p>

<facts>Wākea::Sky Father — Wide Expanse|Papahānaumoku::She Who Births Islands|Hāloa::Elder Sibling — Sacred Kalo|Aloha ʻĀina::Love of Land as Genealogical Obligation</facts>

<h4>The Names Themselves</h4>
<p><strong>Wākea</strong> means "wide expanse" — the sky, infinite space, the masculine expansive principle. <strong>Papahānaumoku</strong> means "she who gives birth to islands" — Papa (flat foundation, earth) + hānau (to give birth) + moku (island). The earth mother is literally defined by her generative act: birthing the islands of Hawaiʻi.</p>

<h4>The Birth of Hāloa</h4>
<p>Wākea and Papahānaumoku had a child together — but this child was stillborn, born too early and not fully formed. Rather than discarding this child, they planted the baby in the earth. From that sacred burial, the first <strong>kalo</strong> (taro) plant grew. Its name: <strong>Hāloa-naka</strong> — "the trembling long stalk."</p>
<p>Wākea and Papahānaumoku had a second child — this one fully alive, fully human. This child was named <strong>Hāloa</strong> — named in honor of his elder sibling, the kalo plant that preceded him and nourished him.</p>

<callout>This genealogy is one of the most ethically profound ecological relationships in any culture's tradition. Kalo is not a crop. Kalo is your elder sibling. To pull taro from the ground is not agriculture — it is receiving nourishment from your ancestor. To damage or waste kalo is to disrespect your elder. To tend the loʻi is to fulfill your obligation to your family. The entire Hawaiian relationship to land, food, and agriculture flows from this genealogical truth.</callout>

<h4>The Islands as Family</h4>
<p>The islands themselves are children of Papahānaumoku and Wākea — born in sequence, each with its own name and personality. Hawaiʻi (the Big Island) is the eldest, then Maui, Kahoʻolawe, Lānaʻi, Molokaʻi, Oʻahu, Kauaʻi, Niʻihau. Each island is not a place — it is a being, a family member, an ancestor. <strong>Aloha ʻāina</strong> — love of the land — is not a sentiment. It is the natural expression of knowing that the land is your relative.</p>

<reflect>
How does kalo being your elder sibling change the meaning of food, farming, and wasting food?
What does aloha ʻāina demand in practice when the land is literally your ancestor?
How does the Wākea-Papahānaumoku story reframe the relationship between identity, land, and belonging?
</reflect>
`
            },
          ]
        },

        {
          id:    'kanaka-kumulipo-wa',
          title: 'Kumulipo Wā Deep Study',
          emoji: '🌌',
          desc:  'Dedicated lesson pages for each of the 16 Wā, each with its own focus and modern dialogue.',
          lessons: [
            {
              id:       'km-wa-01',
              num:      'KM·W01',
              title:    'Wā ʻAkahi — Before the World Had Taken Form',
              readTime: '35 min',
              image:    'assets/images/kumulipo/wa-1.png',
              content: `
<section class="kumu-hero kumu-reveal">
  <p class="kumu-hero__eyebrow">Kumulipo · Ka Wā ʻAkahi · Lines 1–122</p>
  <h2 class="kumu-hero__title">Wā ʻAkahi — Before the World Had Taken Form</h2>
  <p class="kumu-hero__subtitle">Pō, transformation, and the emergence of existence</p>
</section>

<section class="kumu-section kumu-reveal">
  <p class="lead">Most genealogies begin with a person. The Kumulipo begins before there is anyone to begin with. Its first wā spends twelve lines on conditions alone: heat, turning, a darkened sun, a rising star cluster, slime, the source of darkness, the source of night. Only then does anything get born, and what is born first is not a hero or a god but a pair of names, then a coral polyp. By the time this wā closes, one hundred and twenty-two lines later, the reef is alive, the streams have been named, the shore is lined with guardians, the plants are fed, and a god has walked through with a water gourd. No human being has appeared. It is still night.</p>
  <p>That is the first thing worth sitting with. A chant whose final lines establish the standing of the chiefs of Hawaiʻi Island chose to open with the condition of the world before the world had taken form, and to let a long stretch of existence unfold before any person enters it. Whatever else the Kumulipo is, it is an argument about where human beings belong: late, and inside something much larger than themselves.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>The Conditions of Existence</h4>
  <kumu-passage wa="1" lines="1-5" title="At the time when"></kumu-passage>
  <p>Four of the first five lines begin with the same three words, <em>O ke au</em>. Beckwith renders them “at the time when,” and the English is accurate, but it flattens something. <em>Au</em> in this chant is not a fixed moment. When the first wā closes, the chant says <em>“O lewa ke au,”</em> the time passes, the time swings or drifts (<src ref="beckwith-1951" at="line 121">line 121</src>). Much later the same word names a current of the sea, and the current is itself born: <em>“Hanau ka ʻino, hanau ke au,”</em> born was rough weather, born the current (<src ref="beckwith-1951" at="line 1531">line 1531</src>). The chant’s word for time is a word that moves the way water moves. So the opening is not a list of dates. It is four movements, each one already underway when the chant finds it.</p>
  <p>The first two movements share a verb. <em>Kahuli</em> is what the earth does when it becomes hot, <em>kahuli wela ka honua</em>, and what the heavens do when they turn about, <em>kahuli lole ka lani</em>. Beckwith gives the word two different English verbs, “became” and “turned about,” because English needs two. The Hawaiian needs one. Its sense is overturning, a change of state, the kind of change in which something becomes other than it was. Earth and sky, <em>honua</em> and <em>lani</em>, are introduced together and both are introduced in the act of transformation. Neither is described at rest.</p>
  <p>Then the light changes. The sun is darkened, <em>kukaʻiaka ka la</em>, and the moon is made to shine. And then a precise astronomical marker: <em>“O ke au o Makaliʻi ka po,”</em> the time of the rise of the Pleiades. Makaliʻi is not an abstraction. It is a particular cluster of stars, watched and named by people who navigated and planted by the sky. The chant’s first moments are set under a sky that could be pointed to. Whatever this beginning is, it is witnessed from somewhere.</p>

  <kumu-passage wa="1" lines="6-12" title="The source of the darkness"></kumu-passage>
  <p>With the sixth line the chant stops describing the sky and begins naming sources. <em>“O ka walewale hoʻokumu honua ia,”</em> the slime, this was the source of the earth. <em>Walewale</em>, in Beckwith’s English, is slime: soft, wet, not yet formed, and the chant places it at the foundation: <em>hoʻokumu</em>, to make into a <em>kumu</em>, a source or foundation. The earth begins as something unformed but already material.</p>
  <p>Then the word <em>kumu</em> doubles back on itself. <em>“O ke kumu o ka lipo, i lipo ai,”</em> the source of the darkness that made darkness. <em>“O ke kumu o ka Po, i po ai,”</em> the source of the night that made night. These are not descriptions of darkness. They are statements about where darkness comes from, and the answer the grammar gives is recursive: darkness has a source, and the source is what makes the darkness dark. The chant is reaching behind its own first condition.</p>
  <p><em>Lipo</em> is deep darkness, the darkness of deep water, and the chant intensifies it by repetition: <em>“O ka lipolipo, o ka lipolipo,”</em> the intense darkness, the deep darkness. Beckwith again needs two English phrases for one doubled Hawaiian word. The next line distributes the darkness across both lights, <em>“o ka lipo o ka la, o ka lipo o ka po,”</em> darkness of the sun, darkness of the night, until there is nothing left to name but <em>“Po wale hoʻi,”</em> nothing but night. And then, without any maker standing outside it, <em>“Hanau ka po,”</em> the night gave birth.</p>
  <p>The name of the entire chant is written into this passage. <em>Kumulipo</em> joins the two words that line seven sets side by side, <em>kumu</em> and <em>lipo</em>: source, and deep darkness. The chant names itself after the place its own language has been trying to reach.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>An evolving universe</h4>
  <p>It is difficult to read these twelve lines without thinking of what modern cosmology has learned about the early universe, and the comparison deserves to be made carefully, because the most interesting part of it is the shape rather than the details.</p>
  <p>The observational foundation of modern cosmology is that the universe has a history. It was once far hotter and denser than it is now, and it has been expanding and cooling ever since. The decisive evidence arrived almost by accident in 1965, when Arno Penzias and Robert Wilson found an unexplained, uniform microwave signal coming from every direction in the sky (<src ref="penzias-wilson-1965">Penzias & Wilson 1965</src>). It was the cooled light of the early universe itself, released when the cosmos had thinned and cooled enough, roughly 380,000 years after its hot beginning, for atoms to form and light to travel freely. Measurements of that cosmic microwave background by the Planck satellite now put the age of the universe at about 13.8 billion years (<src ref="planck-2018">Planck 2018</src>). After that release of light came a long era with no stars at all, which astronomers call the cosmic dark ages, before gravity gathered matter into the first stars and galaxies. Heavier elements were forged inside those stars; planets formed from their remains; and on at least one planet, chemistry became life.</p>
  <p>Set beside the chant, the resonance is in the movement. Both describe a beginning in heat. Both describe a beginning that is not a single act but a sequence of conditions, each preparing the next. Both describe a darkness that is not empty but pregnant, a period in which nothing visible has yet formed and yet everything that will form is being prepared. In both, structure and complexity emerge through transformation rather than through assembly by an outside hand.</p>
  <p>The differences are just as instructive. The chant’s opening already contains a sun to be darkened, a moon to be made to shine, and the Pleiades rising; in cosmology, stars come long after the beginning, and the Sun is a latecomer of about four and a half billion years. The chant speaks of <em>honua</em>, the earth, and <em>lani</em>, the sky above it, not of a universe expanding from a dense state. Its first condition is turning and heat seen from the ground, not a temperature in a model. To say that the Kumulipo describes the Big Bang would be to make it answer a question it did not ask.</p>
  <p>What can be said is that two very different ways of knowing, one built from genealogy and close observation of the world and the other from mathematics, telescopes and measurement, both arrived at a beginning that is a process. And both arrived at the idea that the present world is the descendant of an earlier, darker, hotter, less differentiated condition. That convergence is worth taking seriously, not as proof of anything, but as evidence of how far careful human thought can reach toward the same question from different directions.</p>
  <p>Cosmology also has its own unanswered version of line seven. The Big Bang theory describes how a hot, dense universe evolved; it does not describe a first moment, and it cannot say what, if anything, came before. In 1981 Alan Guth proposed that the very early universe passed through a brief period of extremely rapid expansion, inflation, which would explain why the cosmos looks so uniform (<src ref="guth-1981">Guth 1981</src>). Inflation is now the leading account of the earliest moments and its predictions fit the microwave background well, but it has not been directly confirmed. Further back still, physicists such as James Hartle and Stephen Hawking have proposed mathematical descriptions of the universe as a whole, in which the question “what came before the beginning” may have no meaning at all (<src ref="hartle-hawking-1983">Hartle & Hawking 1983</src>). Quantum cosmology, quantum gravity and string theory continue that search, without experimental confirmation so far. Modern physics, in other words, is still asking for <em>ke kumu o ka lipo</em>, the source of the darkness that made darkness. It has not found it.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>When Darkness Gives Birth</h4>
  <kumu-passage wa="1" lines="12-14" title="Hanau ka po"></kumu-passage>
  <p><em>Hānau</em> is the verb that carries the entire Kumulipo. It occurs more than three hundred times in Beckwith’s text, and almost nothing in the chant comes into being any other way. Things are not made, placed, spoken into existence or commanded. They are born. To be born is to have a parent, and to have a parent is to belong to a line, so the choice of this one verb turns the whole of existence into a family.</p>
  <p>That is why <em>“Hanau ka po”</em> matters so much. In many traditions darkness is what precedes creation, the blank before the act. Here darkness is the first parent. Pō does not wait to be filled with light; Pō gives birth. And Pō keeps that role throughout the chant. In the second wā two nights, Pō-uliuli and Pō-wehiwehi, are named as male and female and the fish are born to them (<src ref="beckwith-1951" at="lines 136–138">lines 136–138</src>); in later wā the parent nights carry new names that track a slow dawning. Pō is a condition, an ancestor and an era all at once, and the chant never treats these as separate meanings.</p>
  <p>The first births are a pair. <em>Kumulipo</em>, a male, and <em>Pōʻele</em>, a female, both born <em>i ka pō</em>, in the night. The first is named for source and depth of darkness; the second carries <em>pō</em> and <em>ʻele</em>, the black of night, in her name. The chant’s first beings are not things but complementary principles, and they are complementary in the way the chant understands everything: as male and female, as a pairing from which further birth becomes possible. The pattern returns again and again. Sea and land are paired in this wā; nights are paired as parents in the next ones; in the eighth wā the refrain “man for the narrow stream, woman for the broad stream,” sung over every creature since line 34, finally becomes the birth of people. Complementarity is not an idea the chant illustrates. It is how the chant generates.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Potential, relation and emergence</h4>
  <p>Physics offers a striking set of questions to bring into conversation with this passage, provided the conversation is held honestly.</p>
  <p>In quantum field theory, the framework that underlies nearly all of modern particle physics, the lowest-energy state of a field, the vacuum, is not simply nothing. It has structure and measurable effects. One of them, predicted by Hendrik Casimir in 1948, is a tiny force that draws two uncharged metal plates together in empty space because of the way the vacuum is constrained between them; Steven Lamoreaux measured it directly in 1997 (<src ref="lamoreaux-1997">Lamoreaux 1997</src>). An empty-looking state turns out to be full of potential that shapes what can happen in it.</p>
  <p>Quantum mechanics also describes systems as existing in superpositions of possibilities, with definite outcomes appearing only when they interact with something that registers them, and with probabilities that can be calculated exactly. And it describes entanglement: two particles that have interacted can share a single state, so that measurements on one are correlated with measurements on the other in ways no account of each particle alone can explain. Alain Aspect and his colleagues demonstrated these correlations in 1982 (<src ref="aspect-1982">Aspect et al. 1982</src>), and in 2015 a team led by Bas Hensen closed the remaining experimental loopholes with electrons separated by more than a kilometre (<src ref="hensen-2015">Hensen et al. 2015</src>). Whatever entanglement ultimately means, it is real: relationship, in quantum physics, is not secondary to the things related.</p>
  <p>Some physicists have taken that further. Carlo Rovelli’s relational interpretation proposes that the properties of a physical system exist only relative to other systems, so that there is no view from nowhere in which things simply have their values (<src ref="rovelli-1996">Rovelli 1996</src>). This is an interpretation, debated among physicists, not an experimental result. And the condensed-matter physicist Philip Anderson argued in a famous essay that at each new level of complexity genuinely new properties emerge that cannot be read off the level below, “more is different” (<src ref="anderson-1972">Anderson 1972</src>).</p>
  <p>None of this makes Pō a quantum vacuum, and <em>hānau</em> is not wavefunction collapse. The concepts belong to different systems of knowledge, with different purposes and different kinds of evidence, and forcing one into the other’s vocabulary would diminish both. But the questions do meet. How do definite forms arise from a condition that is not yet a form? Is a thing what it is in itself, or what it is in relation? Does the world come into being by assembly from parts, or by emergence from a deeper condition that already holds its potential? The Kumulipo answers through genealogy: a generative darkness, a complementary pair, and birth. Physics answers through equations and experiment, and its answers are still incomplete. Reading the two together does not resolve either. It sharpens both.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>The Emergence and Diversification of Life</h4>
  <kumu-passage wa="1" lines="15-19" title="Born was the coral polyp"></kumu-passage>
  <p>The first living creature in the chant is the coral polyp, <em>ʻuku-koʻakoʻa</em>, and the line distinguishes the polyp from what it builds: born was the coral polyp, born was the coral, came forth. The tiny animal and the reef it makes are named separately and in order, the maker before the made. Whoever composed this line knew that the hard coral of the reef is produced by something small and alive.</p>
  <p>Then the reef fills. The grub that digs and heaps up earth and its child the earthworm; the starfish and its child the small starfish; the sea cucumber and its child the small sea cucumber; then the sea urchins in their kinds: the short-spiked, the smooth, the long-spiked, the ring-shaped, the thin-spiked (<src ref="beckwith-1951" at="lines 16–23">lines 16–23</src>). The formula is precise and repeated: <em>hānau</em> a creature, <em>kana keiki</em> its child, <em>puka</em> came forth.</p>
  <kumu-passage wa="1" lines="26-33" title="His child came forth"></kumu-passage>
  <p>Look at what the pairs record. Often the “child” is a smaller form of the parent: the big limpet <em>makaiauli</em> and the small limpet <em>ʻopihi</em>, the cowry and the small cowry, the conch and the small conch. Elsewhere the child is a related but different creature: the mussel and the hermit crab, the naka shellfish and the rock oyster. The chant is sorting the life of the shore by resemblance, size, habitat and association, the way anyone who gathers on a reef for generations comes to know it, and it expresses that knowledge as kinship. The urchins alone are distinguished into five kinds by their spines and shapes. This is taxonomy, in the literal sense of ordering by name, carried in memory and sung.</p>
  <p>The list also moves. It begins in the reef, and its last births are the freshwater shellfish, <em>“Hanau ka Wi, o ke Kiki kana keiki,”</em> born was the fresh water shellfish, his child the small fresh water shellfish (line 33). The genealogy has followed the water inland, out of the sea and into the streams, which is exactly where the next movement of the wā begins.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>What biology now knows of these beginnings</h4>
  <p>The oldest widely accepted evidence of life on Earth is microbial, and it comes from the sea. In 2006 Abigail Allwood and her colleagues described a fossil stromatolite reef in Western Australia, layered structures built by microbial communities about 3.43 billion years ago (<src ref="allwood-2006">Allwood et al. 2006</src>). Claims of even older traces exist, such as tubes and filaments reported from rocks in Quebec that may be 3.77 billion years old or more (<src ref="dodd-2017">Dodd et al. 2017</src>), but those remain contested. Either way, the first life we can find was aquatic, communal, and reef-building long before there were animals.</p>
  <p>Animals came much later, within roughly the last six to seven hundred million years. Among the early-branching animal lineages are the cnidarians, the group that includes corals and jellyfish; the exact order of the very first branches, sponges, comb jellies and cnidarians, is still being worked out from genome-scale comparisons such as Casey Dunn and colleagues’ 2008 study of the animal tree (<src ref="dunn-2008">Dunn et al. 2008</src>). Sea stars, sea urchins and sea cucumbers, the echinoderms, and the shelled molluscs are known as fossils from more than five hundred million years ago. In broad outline, then, the chant’s first creatures are among the oldest kinds of animal that exist.</p>
  <p>And the coral polyp has a remarkable secret. Reef-building corals live in intimate partnership with single-celled algae inside their own tissues. The algae photosynthesise and pass food to the coral; the coral shelters the algae and supplies them with nutrients. In 1977 Leonard Muscatine and James Porter argued that this mutualism is what allows reefs to flourish in tropical waters that are otherwise poor in nutrients (<src ref="muscatine-porter-1977">Muscatine & Porter 1977</src>). The first living being in the Kumulipo is, in modern biology, not one being but a relationship.</p>
  <p>The comparison has to be held at the right distance. The chant does not describe microbes, or common ancestry, or natural selection, and evolutionary biology does not describe kinship obligations or a line that leads to chiefs. Evolution is a branching process with no destination; people are one twig among millions, not the purpose of the tree. The Kumulipo is also a branching genealogy, but it is told toward someone. What the two share is the conviction that the living world is one family with a deep history, that the simplest sea creatures stand near its beginning, and that human beings arrive late into a world already full of relatives. That a chant composed without microscopes or fossils placed the coral polyp at the head of the line is not proof of anything. It is a sign of how closely its composers watched the world.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>The Relationship Between Kai and Uka</h4>
  <kumu-passage wa="1" lines="34-39" title="Guarded by the fern living on land"></kumu-passage>
  <p>From line 34 the wā changes rhythm. A being is born <em>noho i kai</em>, living in the sea, and a being <em>noho i uka</em>, living inland, guards it: <em>kiaʻi</em>, to watch over, to keep. Then five lines follow that will return, almost unchanged, after every pair. Thirteen times the chant does this, and in those seventy-eight lines the shoreline of the islands becomes a line of guardians.</p>
  <p>The pairs are not arbitrary. Very often the guardian’s name echoes the guarded: the <em>ekaha</em> moss of the sea and the <em>ekahakaha</em> fern of the land; the <em>kele</em> seaweed and the <em>ekele</em> plant; the <em>kala</em> seaweed and the <em>ʻākala</em> vine; the <em>lipuʻupuʻu</em> and the <em>lipuʻu</em>; the hairy seaweed <em>huluwaena</em> and the hairy pandanus vine <em>huluhulu-ʻieʻie</em> (<src ref="beckwith-1951" at="lines 35–36, 77–78, 83–84, 89–90, 107–108">lines 35–108</src>). The kinship is carried in the sound of the names. In some pairs the likeness is also in the body, the hairy seaweed watched over by the hairy vine. In others it lives only in the word. Either way, the language itself refuses to let sea and land be strangers.</p>
  <kumu-passage wa="1" lines="107-111" title="The last of the thirteen"></kumu-passage>
  <p>The refrain makes three statements, and each one rewards attention. <em>“He po uheʻe i ka wawa,”</em> darkness slips into light, in Beckwith’s English: even here, in a wā that will end in night, the darkness is not still. <em>“He nuku, he wai ka ʻai a ka laʻau,”</em> earth and water are the food of the plant: a plain and accurate statement about how plants live, from soil and water. And <em>“O ke Akua ke komo, ʻaʻoe komo kanaka,”</em> the god enters, man can not enter: a reminder of where we are in the genealogy. The world is already full, already paired, already fed. People have not yet been born into it.</p>
  <p>The refrain is also a frame that the chant will keep using and keep changing. In the second wā the food line becomes <em>“he nuku, he kai ka ʻai a ka iʻa,”</em> earth and sea are the food of the fish; in the third, fruit and flesh are the food of the bird; in the fourth, the food of the crawlers. Over four wā the line becomes a small, exact survey of who is fed by what.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>A watershed in thirteen pairs</h4>
  <p>Read as a whole, this movement describes something that Hawaiian land and water management made into an institution. The <em>ahupuaʻa</em>, the traditional land division running from the uplands to the sea, followed the logic of a watershed: what happens in the forest reaches the streams, what the streams carry reaches the shore, and the fishponds and reefs depend on the health of everything above them. The chant’s pairing of upland and shore, and its line “man for the narrow stream, woman for the broad stream” sung over every pair, belong to the same way of seeing. The connection between <em>uka</em> and <em>kai</em> is not a boundary. It is a relationship that has to be kept.</p>
  <p>Contemporary ecology describes the same connection in its own terms: nutrients and sediment moving from land to sea, freshwater shaping coastal life, and reefs depending on what the land sends down. It also offers a precise way to see one of the chant’s pairings. Land plants descend from green algae that lived in water; the move onto land was one of the great transitions in the history of life, worked out in detail through comparisons of living plants and algae (<src ref="delwiche-cooper-2015">Delwiche & Cooper 2015</src>). Some water plants and the plants of the land really are related by descent. But many of the seaweeds the chant names belong to the red and brown algae, which are only distantly related to land plants. The chant pairs by name, place and mutual care, not by lineage. Its claim is not that the fern is the moss’s descendant. It is that they belong to each other, and that claim stands on its own ground.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Line 81</h4>
  <p>One line in this movement needs to be named. In David Stampe’s interlinear text of Beckwith’s edition, line 81 is blank. The pattern around it is unmistakable: after the <em>kele</em> and <em>ekele</em> pair of lines 77–78, the refrain runs <em>“He po uheʻe i ka wawa”</em> (79), <em>“He nuku, he wai ka ʻai a ka laʻau”</em> (80), and the third refrain line, <em>“O ke Akua ke komo, ʻaʻoe komo kanaka,”</em> belongs at 81. The full chant on this platform shows that line there, faintly, and marks it as supplied. It has not yet been checked against Beckwith’s printed page or against Kalākaua’s 1889 Hawaiian text (<src ref="kalakaua-1889">Kalākaua 1889</src>), and until it is, it is presented as a reconstruction rather than as the chant.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Fullness Within Pō</h4>
  <kumu-passage wa="1" lines="112-122" title="Still it is night"></kumu-passage>
  <p>After the last guardian pair a figure appears: <em>“O ke kane huawai, Akua kena,”</em> the man with the water gourd, he is a god. Water from his gourd makes the withered vine flourish, and the plant top develops freely. Beckwith’s English does not name him, and neither will this writing. What matters here is what he brings, which is water, and what water brings, which is growth.</p>
  <p>Then the chant does something it does nowhere else so densely. <em>“O piha, o pihapiha,”</em> fruitful, very fruitful. <em>“O piha-u, o piha-a,”</em> spreading here, spreading there. <em>“O piha-e, o piha-o,”</em> spreading this way, spreading that way. <em>Piha</em> is fullness, and the chant multiplies it the way abundance multiplies, by repetition and then by turning the word through vowel after vowel, <em>u, a, e, o</em>, as if the fullness were spreading out across the sounds of the language itself. Then the structure of the world: <em>“O ke koʻo honua paʻa ka lani,”</em> propping up earth, holding up the sky. The earth and sky that were turning and overturning in the first two lines now stand, supported and held.</p>
  <p>And then, after all of this, <em>“O lewa ke au, ia Kumulipo ka po,”</em> the time passes, this night of Kumulipo. <em>“Po—no.”</em> Still it is night.</p>
  <p>It would have been easy for the chant to end its first wā with light. It has a world full of life, a reef and a shoreline and streams, plants fed by earth and water, a god bringing growth, the sky held up. Instead it says that the night continues. The first wā’s deepest claim may be exactly this: that a world can be complete, abundant, related and meaningful while it is still dark, and before any human being is there to see it. The value of the reef and the fern does not wait for an observer. Light, when it comes, will come into a world that was already whole. The chant will hold that note for six more wā, closing each one with <em>“Po—no,”</em> until people are born in the eighth and the refrain finally turns: <em>“Ua ao,”</em> it is day.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Before the world had taken form</h4>
  <p>Taken as a whole, Wā ʻAkahi moves through four kinds of becoming. It begins with conditions, heat, turning, darkness and source, and reaches behind them for the source of darkness itself. It turns darkness into a parent and gives that parent a complementary pair of children. It brings forth life from the smallest builder of the reef and lets that life diversify across the shore and inland along the water. And it binds sea and land into a single household of guardians, fed and flourishing, before closing in a night that is not empty but full.</p>
  <p>Modern cosmology, physics and biology each touch part of this movement: an evolving universe that began hot and dark, a vacuum that is not nothing, relations that are as real as the things related, life that began in the sea and grew through partnership. None of them says what the chant says, and the chant does not say what they say. What the Kumulipo offers is a way of holding all of it at once, as one genealogy, in which every condition and every creature is somebody’s child, and in which human beings, when they come, will come as relatives rather than as owners.</p>
  <p>The night continues into <a href="#km-wa-02">Wā ʻElua</a>, where two nights, a male darkness and a female darkness, become the parents of the fish. For the chant as a whole, return to <a href="#km-kumulipo">the Kumulipo</a>.</p>
</section>

<kumu-connections>{"concepts":[
 {"kind":"hawaiian","name":"Au: time that moves like water","passage":"1-5","note":"Time at the opening, time that passes at line 121, and a current that is born at line 1531.","refs":["beckwith-1951"]},
 {"kind":"hawaiian","name":"Kahuli: transformation","passage":"1-2","note":"One verb for the earth becoming hot and the heavens turning about.","refs":["beckwith-1951"]},
 {"kind":"hawaiian","name":"Kumu and lipo: the name of the chant","passage":"6-12","note":"Source and deep darkness, set side by side in line 7.","refs":["beckwith-1951"]},
 {"kind":"hawaiian","name":"Hānau and Pō: darkness as parent","passage":"12-14","note":"Hanau ka po; Kumulipo and Pōʻele as the first complementary pair.","refs":["beckwith-1951"],"links":["km-wa-02","km-wa-08"]},
 {"kind":"cosmology","name":"An evolving universe","passage":"1-12","note":"A hot, dense beginning, expansion and cooling, the microwave background, and the dark ages before the first stars.","refs":["penzias-wilson-1965","planck-2018"]},
 {"kind":"cosmology","name":"Inflation and quantum cosmology","passage":"6-12","note":"Leading and speculative accounts of the earliest moments; the search for the source behind the beginning.","refs":["guth-1981","hartle-hawking-1983"]},
 {"kind":"physics","name":"A vacuum that is not empty","passage":"12-14","note":"The Casimir force, measured in 1997.","refs":["lamoreaux-1997"]},
 {"kind":"physics","name":"Entanglement and relation","passage":"12-14","note":"Correlations confirmed experimentally; the relational interpretation is philosophical and debated.","refs":["aspect-1982","hensen-2015","rovelli-1996"]},
 {"kind":"philosophy","name":"Emergence: more is different","passage":"12-14","refs":["anderson-1972"]},
 {"kind":"biology","name":"Life began in the sea","passage":"15-19","note":"Stromatolites 3.43 billion years old; older claims contested.","refs":["allwood-2006","dodd-2017"]},
 {"kind":"biology","name":"Early animal branches","passage":"15-33","note":"Cnidarians, echinoderms and molluscs among the oldest animal groups.","refs":["dunn-2008"]},
 {"kind":"biology","name":"Coral as partnership","passage":"15-15","note":"The coral polyp lives in mutualism with algae.","refs":["muscatine-porter-1977"]},
 {"kind":"ecology","name":"Kai and uka: a watershed of guardians","passage":"34-111","note":"Thirteen sea beings guarded by land beings; the logic of the ahupuaʻa.","links":["km-malamaina"]},
 {"kind":"biology","name":"Land plants from water algae","passage":"34-39","note":"A real line of descent for some pairs, not for most of the seaweeds named.","refs":["delwiche-cooper-2015"]},
 {"kind":"tradition","name":"Beginning in pō elsewhere","note":"Shared ancestry with Tahitian and Māori beginnings in pō; independent parallels in Kemet's Nun and the Vedic Nāsadīya hymn.","links":["th-taaroa","mi-te-po","ke-nun","vd-nasadiya"]}
]}</kumu-connections>
`
            },
            {
              id:       'km-wa-02',
              num:      'KM·W02',
              title:    'Wā ʻElua — Born of Two Nights',
              readTime: '25 min',
              image:    'assets/images/kumulipo/wa-2.png',
              content: `
<section class="kumu-hero kumu-reveal">
  <p class="kumu-hero__eyebrow">Kumulipo · Ka Wā ʻElua · Lines 123–272</p>
  <h2 class="kumu-hero__title">Wā ʻElua — Born of Two Nights</h2>
  <p class="kumu-hero__subtitle">The fish, the open sea, and the guardians of the shore</p>
</section>

<section class="kumu-section kumu-reveal">
  <p class="lead">The first wā began with conditions and ended in a fullness that was still night. The second begins with parents. Darkness, which was a single source in the opening lines, now divides into two, a male night and a female night, and the beings born to them are the fish. For one hundred and fifty lines the chant fills the sea: shark and goatfish, aku and ʻahi, mullet young and grown, eels and octopus, the train of great creatures passing in the deep. Then it returns to the shore and binds each fish to a guardian on land, and it closes on a sea so crowded with coral and life that the land disappears into it.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Two nights as parents</h4>
  <kumu-passage wa="2" lines="123-137" title="Pō-uliuli the male, Pō-wehiwehi the female"></kumu-passage>
  <p>The wā opens with a child born to Pō-wehiwehi and cradled by Pō-uliuli, and with a strange, sensuous sequence that Beckwith herself marks with question marks: a wrestler and a pusher, a sacred scent from a gourd stem, a stench that breaks forth, one who swells and straddles, and then <em>“O na wai ehiku e lana wale,”</em> the seven waters just float (<src ref="beckwith-1951" at="lines 124–131">lines 124–131</src>). The language is bodily. Whatever is happening here, it is a conception and a birth, and the child that comes is a fish, the <em>hilu</em>, resting with spreading tail-fin.</p>
  <p>Only then does the chant name the parents plainly, and the naming is the point. The chant gives the sense of both names itself, at the end of this wā: the little ones seek <em>ke au ia uliuli</em>, the dark places, and the ocean is <em>powehiwehi</em>, in Beckwith’s English very dark and obscure (<src ref="beckwith-1951" at="lines 267–268">lines 267–268</src>). In the first wā, Pō was the source. Here Pō has become a couple, and the sea’s creatures are their children. The chant has moved from a darkness that gives birth to a darkness that pairs, and every birth that follows in the Kumulipo will come through a pairing.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>In the sea there swimming</h4>
  <kumu-passage wa="2" lines="138-145" title="I ke kai la holo"></kumu-passage>
  <p>The rhythm changes completely. Each line now carries two births and ends with the same phrase, <em>i ke kai la holo</em>, in the sea there swimming. Twenty-nine lines end this way. Read aloud, the passage moves like a school of fish turning together, and it is easy to hear why a chant meant to be performed would build a list like this: the repetition carries the voice, and the voice carries the memory.</p>
  <p>The pairs are knowledge, not ornament. Some are bound by sound, <em>mau</em> and <em>maumau</em>, <em>nake</em> and <em>make</em>, <em>ehu</em> and <em>nehu</em>. Others record life stages: <em>“Hanau ka ʻAmaʻama, hanau ka ʻAnae,”</em> born is the mullet, born the adult mullet (<src ref="beckwith-1951" at="line 152">line 152</src>). The <em>ʻamaʻama</em> and the <em>ʻanae</em> are the same fish at different sizes, and a people who raised mullet in fishponds needed names for each stage. The aku and the ʻahi, the ʻōpelu and the akule, are named together as they are caught together (<src ref="beckwith-1951" at="lines 150–151">lines 150–151</src>). This is a fishing people’s ichthyology, set to rhythm.</p>
  <p>The first pair of all, though, contains a creature biology would not call a fish. <em>“Hanau ka iʻa, hanau ka Naiʻa i ke kai la holo,”</em> born is the fish, born the porpoise, in the sea there swimming (<src ref="beckwith-1951" at="line 138">line 138</src>). Porpoises and dolphins are mammals. Their ancestors walked on land, and the fossil record shows in remarkable detail how they returned to the water: in 2007 Hans Thewissen and his colleagues described a small deer-like animal from India, about 48 million years old, whose bones show it already spent much of its life wading, and which they placed close to the origin of whales (<src ref="thewissen-2007">Thewissen et al. 2007</src>). By lineage, the <em>naiʻa</em> is closer to the pig of the fifth wā than to the shark of this one.</p>
  <p>The chant is not wrong about this. It is answering a different question. It orders the living world by where beings live and how they move, and in that order the porpoise belongs with the fish, born of the same nights, swimming in the same sea. Evolutionary biology orders the world by descent, and in that order the porpoise is a mammal that went back to the water. Both are true descriptions; they are built for different purposes. What is striking is that the chant’s word <em>naiʻa</em> stands apart from <em>iʻa</em> in the very same line, as if the composer knew it was a fish, and also not quite.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Guardians of the shore</h4>
  <kumu-passage wa="2" lines="185-192" title="The heʻe and the walaheʻe; the ʻoʻopu of sea and stream"></kumu-passage>
  <p>From line 167 the pattern of the first wā returns. A fish is born <em>noho i kai</em>, living in the sea, and a being of the land guards it. Fifteen times. The echoes are even denser than in the first wā: the <em>weke</em> fish and the <em>wauke</em> plant, the <em>ʻaʻawa</em> and the <em>ʻawa</em>, the <em>kauwila</em> eel and the <em>kauila</em> tree, the <em>laumilo</em> eel and the <em>milo</em>, the <em>umaumalei</em> eel and the <em>ʻūlei</em> (<src ref="beckwith-1951" at="lines 197–240">lines 197–240</src>).</p>
  <kumu-passage wa="2" lines="233-240" title="Weke and wauke, ʻaʻawa and ʻawa"></kumu-passage>
  <p>Look at who the guardians are. Wauke, whose bark was beaten into kapa. ʻAwa, the drink of ceremony and hospitality. Kukui, the candlenut, for light and oil. Kou and milo, the shade trees whose wood became bowls. Hau, for cordage. The uhi yam. The fish of the sea are joined, name by name, to the plants on which island life depended. The shoreline the chant describes is not wilderness; it is the inhabited, cultivated, worked edge where people lived between the reef and the garden.</p>
  <p>And the refrain has changed. In the first wā it said <em>“he nuku, he wai ka ʻai a ka laʻau,”</em> earth and fresh water are the food of the plant. Here it says <em>“he nuku, he kai ka ʻai a ka iʻa,”</em> earth and sea are the food of the fish (<src ref="beckwith-1951" at="line 170">line 170</src>). The chant itself supplies both words: <em>kai</em> is the sea of <em>noho i kai</em>, and <em>iʻa</em> is the fish of line 138. The interlinear text repeats Beckwith’s English from the first wā beneath this new line, so the passage above shows “Earth and water are the food of the plant” under a Hawaiian line that no longer says it. The change is small and exact: plants are fed by fresh water, fish by the sea. Whoever shaped this refrain kept its frame and changed the one word that had to change.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>The ʻoʻopu, between two waters</h4>
  <p>One pair deserves a closer look. <em>“Hanau ka ʻOʻopukai noho i kai, Kiaʻi ia e ka ʻOʻopuwai noho i uka,”</em> born is the ʻoʻopu living in the sea, guarded by the ʻoʻopu living in fresh water (<src ref="beckwith-1951" at="lines 191–192">lines 191–192</src>). Here the guardian is not a plant but another fish with the same name, distinguished only by its water: <em>kai</em> and <em>wai</em>.</p>
  <p>Hawaiʻi’s native freshwater gobies, the ʻoʻopu, live a double life that biologists call amphidromy. They spawn in streams; their newly hatched larvae are swept down to the ocean, where they drift and grow; and the young fish then return to the stream mouths and climb back up into the mountains where they spend their adult lives. Some climb waterfalls tens of metres high to do it. One species, the ʻoʻopu nōpili, climbs using its mouth as a sucker, and Joshua Cullen and colleagues have shown how the same mouth movements serve both for feeding and for inching up wet rock (<src ref="cullen-2013">Cullen et al. 2013</src>). An ʻoʻopu is, quite literally, a creature of both <em>kai</em> and <em>wai</em>, and its life depends on the stream running unbroken from the mountain to the sea.</p>
  <p>Whether the composer had that life cycle in mind cannot be known. But the line names exactly the relationship that the fish’s life embodies, and it names it as guardianship. Modern stream management in Hawaiʻi has had to learn the same lesson the hard way: where streams are diverted or blocked, the ʻoʻopu cannot complete their lives. The chant’s pairing of sea-ʻoʻopu and stream-ʻoʻopu reads, now, like a statement of what must be kept connected.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>A sea too full to see the land</h4>
  <kumu-passage wa="2" lines="256-264" title="The train passing by"></kumu-passage>
  <p>After the last guardian pair the chant leaves the shore for the open ocean. The <em>palaoa</em> pass in a train, milling in the depths; the long lines of ʻōpule fish follow; <em>“Manoa wale ke kai ia lakou,”</em> the sea is thick with them. Beckwith translated <em>palaoa</em> as “walrus,” and marked her own doubt with a question mark. There are no walruses in Hawaiian waters. <em>Palaoa</em> is the word for whale ivory, the material of the <em>lei palaoa</em>, the hook-shaped pendant of the aliʻi, and the train of great creatures passing in the depths is far more likely to be whales. It is a small reminder that a translation, even a careful one, carries the translator’s world.</p>
  <kumu-passage wa="2" lines="265-272" title="The land disappears into them"></kumu-passage>
  <p>The wā ends by returning to coral. The polyp of the first wā has become <em>pulehulehu hakoʻakoʻa</em>, innumerable coral ridges, low, heaped up, jagged. The little ones seek the dark places. The ocean is very dark, <em>powehiwehi</em>, carrying the name of the mother night with which the wā began. <em>“He kai koʻakoʻa no ka uli o Paliuli,”</em> a sea of coral like the green heights of Paliuli, the legendary land of abundance; <em>“O heʻe wale ka ʻaina ia lakou,”</em> the land disappears into them.</p>
  <p>The image is extraordinary. Life in the sea has grown so full that it swallows the shore. The reef, which began as a single polyp, has become a landscape as rich as the uplands. And the wā closes where it began, inside the night, <em>“Po—no.”</em> The second movement of the Kumulipo has filled the ocean. The third will lift life into the air.</p>
  <p>The fish of two nights lead into <a href="#km-wa-03">Wā ʻEkolu</a>, where crawling parents give birth to children that fly. Before them is <a href="#km-wa-01">Wā ʻAkahi</a>, the night that gives birth.</p>
</section>

<kumu-connections>{"concepts":[
 {"kind":"hawaiian","name":"Pō as a pair: Pō-uliuli and Pō-wehiwehi","passage":"123-137","note":"Darkness becomes male and female; the fish are their children.","refs":["beckwith-1951"],"links":["km-wa-01"]},
 {"kind":"hawaiian","name":"Names for life stages","passage":"138-145","note":"ʻAmaʻama and ʻanae: the mullet at two sizes (line 152).","refs":["beckwith-1951"]},
 {"kind":"biology","name":"The porpoise: a fish by habitat, a mammal by descent","passage":"138-145","note":"Whales and dolphins descend from land mammals that returned to the water.","refs":["thewissen-2007"]},
 {"kind":"hawaiian","name":"The refrain changes: kai and iʻa","passage":"185-192","note":"Earth and sea are the food of the fish (line 170).","refs":["beckwith-1951"]},
 {"kind":"ecology","name":"Guardians as the useful plants of island life","passage":"233-240","note":"Wauke, ʻawa, kukui, kou, milo, hau, uhi.","links":["km-malamaina"]},
 {"kind":"ecology","name":"The ʻoʻopu: one life between sea and stream","passage":"185-192","note":"Amphidromy and waterfall climbing; streams that must stay connected.","refs":["cullen-2013"]},
 {"kind":"history","name":"Palaoa: walrus or whale?","passage":"256-264","note":"Beckwith's query, and whale ivory in the lei palaoa."},
 {"kind":"hawaiian","name":"Coral returns as a landscape","passage":"265-272","note":"Innumerable coral ridges; the land disappears into them.","links":["km-wa-01"]}
]}</kumu-connections>
`
            },
            {
              id:       'km-wa-03',
              num:      'KM·W03',
              title:    'Wā ʻEkolu — The Ones That Flew',
              readTime: '25 min',
              image:    'assets/images/kumulipo/wa-3.png',
              content: `
<section class="kumu-hero kumu-reveal">
  <p class="kumu-hero__eyebrow">Kumulipo · Ka Wā ʻEkolu · Lines 273–377</p>
  <h2 class="kumu-hero__title">Wā ʻEkolu — The Ones That Flew</h2>
  <p class="kumu-hero__subtitle">Flight, the birds of forest and shore, and the first breaking of dawn</p>
</section>

<section class="kumu-section kumu-reveal">
  <p class="lead">The third wā lifts the genealogy into the air. Again a male night and a female night are the parents, but their names have changed: black night and groping night, a darkness that has begun to feel its way. What they bring forth is a pattern unlike anything before it, a parent that crawls and a child that flies, repeated until the list turns from insects into birds. Birds of the forest, the shore and the open ocean fill the land. And at the end, for the first time, the chant lets light in.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Black night and groping night</h4>
  <kumu-passage wa="3" lines="273-281" title="Overshadowed was the sea, overshadowed the land"></kumu-passage>
  <p>The wā opens on a pair, <em>“O kane ia, o ka wahine kela,”</em> a male this, the female that, and then gives each a time: the male born <em>i ke auau po-ʻeleʻele</em>, in the time of black darkness, and the female <em>i ke auau po-haha</em>, in the time of groping in the darkness. Two lines later they are named outright as Pō-ʻeleʻele and Pōhaha (<src ref="beckwith-1951" at="lines 282–283">lines 282–283</src>). The nights of the second wā were deep and obscure. These have texture: one is simply black, the other is a darkness in which something is reaching, feeling its way forward.</p>
  <p>Their shadow covers everything at once, <em>hoʻohaha</em>: the sea, the land, the streams, the mountains, even the dimly brightening night. Then a plant appears, the <em>haha</em>, growing nine dark leaves, and the chant calls them <em>“leaves of high chiefs.”</em> Before a single bird has been born, the language of rank has entered the genealogy. The Kumulipo never forgets for long who it is being sung for.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>A parent that crawls, a child that flies</h4>
  <kumu-passage wa="3" lines="285-296" title="Puka kana keiki, lele"></kumu-passage>
  <p>The formula is two lines long and it does not vary. <em>Hānau</em> a parent, <em>ka makua</em>; <em>puka kana keiki</em>, out came its child, and the child <em>lele</em>, flew. The wood borer’s child is a flying thing. The caterpillar’s child is a moth. The ant’s child is a dragonfly; the grub’s, a grasshopper; the pinworm’s, a fly. And then the parent is <em>hualua</em>, which Beckwith renders, with a question mark, as an egg, and the child is <em>manu</em>, a bird. Every parent belongs to the ground or the wood. Every child belongs to the air.</p>
  <p>One of these pairs is exactly what biology would say. A moth does come out of a caterpillar; they are the same animal at two stages of one life, transformed through the pupa. Insects with this kind of complete metamorphosis, beetles, moths, flies, wasps, are the most diverse animals on Earth, and how such a radical transformation evolved has been a long-standing puzzle. James Truman and Lynn Riddiford proposed in 1999 that the larva is, in effect, an earlier developmental stage extended into a separate way of life, with the adult form held in reserve until the right signal (<src ref="truman-riddiford-1999">Truman & Riddiford 1999</src>). Insects themselves were among the first animals to live on land and the first of all to fly; a large genomic study led by Bernhard Misof dated their origin to more than four hundred and seventy million years ago, and the origin of flight among them to around four hundred million (<src ref="misof-2014">Misof et al. 2014</src>). Wings came to insects long before they came to any vertebrate.</p>
  <p>Other pairs are not life stages at all. An ant does not become a dragonfly, and a pinworm does not become a fly. The chant is not a manual of entomology. What it records, unmistakably, is the most visible fact about many winged insects: they begin as something that crawls, burrows or bores, and they end as something that flies. The caterpillar and the moth make the pattern undeniable; the chant extends it to the others as kinship. It turns a careful observation into a genealogy, and the genealogy into a single image, the ground giving rise to the air.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Birds of the forest, the shore and the sea</h4>
  <kumu-passage wa="3" lines="297-310" title="The birds"></kumu-passage>
  <p>Once the bird is born the list belongs to birds, and it is not a random list. It begins on the shore: the <em>ʻūlili</em>, the wandering tattler, parent of the <em>kōlea</em>, the Pacific golden plover; the <em>ʻakekeke</em>, the turnstone. It moves into the forest: the <em>ʻelepaio</em>, the <em>ʻapapane</em>, the <em>mamo</em> and the <em>ʻōʻō</em>. It goes out to sea: the <em>mōlī</em> or albatross, the <em>ʻiwa</em> or frigate bird, the tropic bird <em>koaʻa</em> and the red-tailed <em>kaula</em> (<src ref="beckwith-1951" at="lines 311–320">lines 311–320</src>). It returns to the shore with the curlew and the stilt, the <em>kioea</em> and the <em>kukuluaeʻo</em>, and ends with the heron, <em>aukuʻu</em>. In a few dozen lines the chant names the birds of every habitat in the islands.</p>
  <p>Several of these birds do not stay. The kōlea breeds in the Arctic and spends its winters in Hawaiʻi, crossing thousands of kilometres of open ocean twice a year without a place to land. In 1967 David Johnston and a colleague published one of the first studies of how much fat a plover must carry to make that flight (<src ref="johnston-1967">Johnston 1967</src>). The ʻakekeke and the ʻūlili make similar journeys. People who navigated by the sky and the sea knew these birds as arrivals and departures, and their appearance in the chant beside the forest birds that never leave is a quiet record of a world connected far beyond its own shores.</p>
  <p>Other names on the list now carry a different weight. The <em>mamo</em> of Hawaiʻi Island has not been seen since the end of the nineteenth century, and the last of the <em>ʻōʻō</em>, on Kauaʻi, was heard in the late 1980s. Many of the native forest birds that survive now live only at high elevations, above the reach of the mosquitoes that carry avian malaria; Charles van Riper and his colleagues documented in 1986 how that introduced disease shaped where Hawaiian forest birds can still live (<src ref="vanriper-1986">van Riper et al. 1986</src>). The chant names these birds as relatives, born of the same nights as everything else. Some of those relatives are gone. A genealogy that was once a record of abundance has become, in part, a record of loss.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Land birds, sea birds, and the refrain again</h4>
  <kumu-passage wa="3" lines="323-334" title="Hanau manu ka ʻaina, hanau manu ke kai"></kumu-passage>
  <p>The flocks come down to the shore in ranks, cover the beach and the land of Kāne’s hidden island, and the chant sums up the whole movement in two lines: land birds were born, sea birds were born. Then the guardian pattern of the first two wā returns, but the guardians are now birds. The stingray, <em>lupe</em>, is guarded by the stormy petrel, <em>lupeakeke</em>; the <em>noio</em> by the hawk, <em>ʻio</em>; the <em>hehe</em> by the nēnē; the noio again by the owl, <em>pueo</em> (<src ref="beckwith-1951" at="lines 330–361">lines 330–361</src>). The echoing names are still there, <em>lupe</em> and <em>lupeakeke</em>, <em>noio</em> and <em>ʻio</em>.</p>
  <p>And the refrain has changed for the third time. Plants were fed by fresh water, fish by the sea. Now the one who eats is <em>manu</em>, the bird, and the food is <em>“he hua, he ʻiʻo,”</em> fruit or seed, and flesh (<src ref="beckwith-1951" at="line 333">line 333</src>). As in the second wā, the interlinear repeats Beckwith’s English from the first wā beneath this new line, so the passage above shows “Earth and water are the food of the plant” under Hawaiian that now speaks of birds. The change is, again, exact. Birds eat seeds and fruit; birds eat flesh and fish. Over three wā the refrain has become a small survey of who is fed by what, kept by changing only the words that had to change.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Dawn begins, and still it is night</h4>
  <kumu-passage wa="3" lines="365-377" title="A time of dawn indeed for Pohaha"></kumu-passage>
  <p>The closing passage is the first in the Kumulipo to speak of light. Birds fly in a flock so thick it shuts out the sun. The earth is covered with <em>“na keiki manu a ka pohaha,”</em> the fledglings of the night breaking into dawn. <em>“He au pohaha wale,”</em> the time when the dawning light spreads abroad. The female night of this wā, Pōhaha, the groping night, has become the night of dawning; her time is <em>“a time of dawn indeed.”</em> The male night stays dark: <em>“O po wale ke au ia Poʻeleʻele,”</em> darkness alone for Pō-ʻeleʻele.</p>
  <p>There is a quiet logic in giving the dawn to the groping night. Groping is what one does in the dark when one is beginning to move toward something. The darkness that reaches becomes the darkness that begins to brighten. And the first creatures of the dawn are the young birds, the ones that fly up toward it.</p>
  <p>Yet the wā still ends <em>“Po—no.”</em> Dawn has begun, but it is not day. The Kumulipo refuses to leap from darkness to light. It lets light grow inside the night, wā by wā, and it will not say <em>ao</em> until people are born in the eighth. Between here and there are the crawlers of the fourth wā, the pig of the fifth, the rats of the sixth and the dog of the seventh, and the parent nights will keep changing their names as the darkness slowly leaves.</p>
  <p>The flying ones lead into <a href="#km-wa-04">Wā ʻEhā</a>, where the sea creeps onto the land and the crawlers are born. Before them is <a href="#km-wa-02">Wā ʻElua</a>, the fish born of two nights.</p>
</section>

<kumu-connections>{"concepts":[
 {"kind":"hawaiian","name":"Pō-ʻeleʻele and Pōhaha: black night and groping night","passage":"273-281","note":"The parent nights gain texture; Pōhaha becomes the night of dawning.","refs":["beckwith-1951"],"links":["km-wa-02"]},
 {"kind":"hawaiian","name":"Rank before birds: leaves of high chiefs","passage":"273-281","refs":["beckwith-1951"]},
 {"kind":"biology","name":"Metamorphosis: the caterpillar and the moth","passage":"285-296","note":"One animal at two stages of life.","refs":["truman-riddiford-1999"]},
 {"kind":"biology","name":"Insects were the first to fly","passage":"285-296","note":"Insect origins over 470 million years ago; flight around 400 million.","refs":["misof-2014"]},
 {"kind":"ecology","name":"Migrating shorebirds: the kōlea","passage":"297-310","note":"Arctic breeding, Hawaiian winters, ocean crossings.","refs":["johnston-1967"]},
 {"kind":"ecology","name":"Forest birds lost: mamo and ʻōʻō","passage":"297-310","note":"Extinction and avian malaria in Hawaiian forest birds.","refs":["vanriper-1986"],"links":["km-malamaina"]},
 {"kind":"hawaiian","name":"The refrain changes: hua and ʻiʻo, the food of the bird","passage":"323-334","refs":["beckwith-1951"],"links":["km-wa-01","km-wa-02"]},
 {"kind":"hawaiian","name":"Dawn inside the night","passage":"365-377","note":"The first light in the chant, and still Po—no.","refs":["beckwith-1951"],"links":["km-wa-08"]}
]}</kumu-connections>
`
            },
            {
              id:       'km-wa-04',
              num:      'KM·W04',
              title:    'Wā ʻEhā — The Sea Creeps Onto the Land',
              readTime: '25 min',
              image:    'assets/images/kumulipo/wa-4.png',
              content: `
<section class="kumu-hero kumu-reveal">
  <p class="kumu-hero__eyebrow">Kumulipo · Ka Wā ʻEhā · Lines 378–480</p>
  <h2 class="kumu-hero__title">Wā ʻEhā — The Sea Creeps Onto the Land</h2>
  <p class="kumu-hero__subtitle">Kolo: the shoreline, the egg-layers, and the family of crawlers</p>
</section>

<section class="kumu-section kumu-reveal">
  <p class="lead">The first three wā filled the reef, the open sea and the air. The fourth goes to the place between them, the shoreline, and it begins with a movement rather than a creature: the sea creeping up onto the land, backward and forward. From that movement comes the family of crawlers. Two nights give birth to beings named for the way they reproduce, those who lay eggs, and their children roll about in the sand. Turtles, geckos and clinging things are born, every sea creature is guarded by a namesake on land, and the wā ends in a land of crawlers, still in night.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Kolo: one word for the tide and the creature</h4>
  <kumu-passage wa="4" lines="378-384" title="The sea creeps up to the land"></kumu-passage>
  <p>The verb of this wā is <em>kolo</em>, to creep or crawl, and the chant gives it first not to an animal but to the sea. <em>“O hoʻokaha ke kai i ka ʻaina,”</em> the sea creeps up to the land; <em>“O kolo aku, o kolo mai,”</em> creeps backward, creeps forward. Anyone who has watched a tide come in over a reef flat knows the motion exactly. And out of that motion comes <em>“ka ohana o kolo,”</em> the family of crawlers. The movement of the water and the movement of the creatures born at its edge are named with the same word.</p>
  <p>That is a remarkable way to begin. The chant does not say that creatures crawled out of the sea. It says the sea itself crawled, and that crawling produced a family. The shoreline is not a border between two worlds but a moving place where one becomes the other, and this wā is born there.</p>
  <p>Science tells a story of its own about that edge. Some 375 million years ago, in shallow streams and coastal waters, fish with sturdy fins began to support their bodies against the bottom and to lift their heads. In 2006 Edward Daeschler, Neil Shubin and Farish Jenkins described one of them, <em>Tiktaalik</em>, a fish with a neck, a flattened head and fins with wrist-like bones, caught between water and land (<src ref="daeschler-2006">Daeschler et al. 2006</src>). From animals like it came the four-limbed creatures that would eventually walk, and among their descendants, everything in this wā that crawls on land. The chant’s image and the fossil record meet at the same place: the shallow margin where the sea and the land overlap.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Those who produce eggs</h4>
  <kumu-passage wa="4" lines="385-395" title="Here they are laid, here they roll about"></kumu-passage>
  <p>Again two nights are the parents, and again their names have moved: <em>Pō-panopano</em>, the male, dark and deep, and <em>Pō-lalo-wehi</em>, the female. What they bring forth is named not by its body but by how it reproduces: <em>“Hanau kanaka hoʻoluʻa hua,”</em> those who produce eggs. The next lines watch the eggs closely, <em>“here they are laid, here they roll about,”</em> and then the young: <em>“Kakaʻa kamaliʻi heʻe puʻeone,”</em> the children roll about, play in the sand.</p>
  <p>It is hard to read that line without seeing a nesting beach. Sea turtles spend their lives in the ocean but return to sandy beaches to lay their eggs, and the hatchlings scramble down the sand to the water. Geckos, too, lay eggs, tucked into crevices. The chant names the egg-layers as a family before naming any of them individually, and it places their children in the sand, which is precisely where a turtle’s children begin.</p>
  <p>There is a deeper resonance in the naming. One of the great transitions in the history of animals was the egg that could be laid on land. Amphibians, like the earliest four-limbed animals, must return to water to breed. Reptiles, and the birds and mammals that descended from the same lineage, evolved an egg with its own protective membranes and shell, a private pond carried inside a shell, which freed them from the water entirely. The chant does not say this. But its own sequence is telling: the sea creeps onto the land, and the first beings born there are named as layers of eggs.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>The night gives birth</h4>
  <kumu-passage wa="4" lines="396-412" title="Hanau ka po ia…"></kumu-passage>
  <p>Then comes one of the most rhythmic passages in the chant. Line after line begins with the night: <em>Hanau ka po</em>, the night gives birth; <em>Kukaʻa ka po</em>, the night is swollen; <em>Kulia ka po</em>, the night produces; <em>Kulaʻa ka po</em>, the night is pregnant. The verbs change, but the night is always the parent, and its children are described by their bodies and their ways of moving: rough-backed turtles, horn-billed turtles, dark-red turtles; the small lobster; sluggish geckos and sleek-skinned geckos; clinging creatures, rough ones, sharp-nosed ones, great fat ones, mud dwellers, track leavers.</p>
  <p>This is description from life. The rough back of one turtle and the beak of another; the slowness of one gecko and the sleek skin of another; the creatures that cling, and the ones known only by the tracks they leave in mud. The list moves between sea and land without marking the boundary, because these are shoreline beings: turtles that live at sea and nest on land, lobsters among the rocks, geckos on the walls of the land, crabs and their tracks across the flats.</p>
  <p>The order is the chant’s own, and it is worth comparing honestly with the order of the fossil record. In the chant the birds of the third wā come before the turtles and geckos of this one. In evolutionary history it is the other way around. Turtles are among the oldest living reptile lineages; Rainer Schoch and Hans-Dieter Sues described in 2015 a stem-turtle from about 240 million years ago, <em>Pappochelys</em>, that shows the shell beginning to form (<src ref="schoch-sues-2015">Schoch & Sues 2015</src>). Birds came much later, descending from a lineage of dinosaurs, which is to say from reptiles. The chant’s sequence follows a different logic, from the air of the third wā down to the ground of the fourth, and from the sea onto the shore. It is not a chronology of species. It is a genealogy of places and ways of living.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Nine namesakes</h4>
  <kumu-passage wa="4" lines="413-418" title="The honu and the kuhonua"></kumu-passage>
  <p>The guardian pattern of the first three wā returns for the fourth time, and here every pair echoes. The <em>honu</em>, the turtle, is guarded by the <em>kuhonua</em>, a maile seedling. The <em>wili</em>, a sea-borer, is guarded by the <em>wiliwili</em> tree; the <em>aio</em>, a sea-worm, by the <em>naio</em>; the <em>okea</em> by the <em>ahakea</em>; the <em>wana</em> by the <em>wanawana</em>; the <em>nene</em> shellfish by the <em>manene</em> grass; the <em>liko</em> by the <em>piko</em>; the <em>opeope</em> jellyfish by the <em>oheohe</em> bamboo; the <em>nananana</em>, a sea spider, by the <em>nonanona</em> (<src ref="beckwith-1951" at="lines 414–463">lines 414–463</src>). Nine pairs, nine echoes.</p>
  <kumu-passage wa="4" lines="438-441" title="The wana and the wanawana"></kumu-passage>
  <p>In one pair the echo is also a likeness. The <em>wana</em> is the long-spined sea urchin, and the guardian Beckwith names is the thorny <em>wanawana</em> plant. The spines of the sea are matched by the thorns of the land. In others the likeness lives only in sound. Either way the shoreline is sewn together, one name on each side, until it is impossible to hear the sea without hearing the land.</p>
  <p>The refrain has changed for the fourth time. Plants were fed by fresh water, fish by the sea, birds by fruit and flesh. Now the one who eats is <em>kolo</em>, the crawler, the word this wā has used since its first lines: <em>“He nuku, he laʻi ka ʻai a kolo”</em> (<src ref="beckwith-1951" at="line 417">line 417</src>). The food has changed too, to <em>laʻi</em>, and the sense of that word here is one to read with Hawaiian scholars and dictionaries before saying more. As in the earlier wā, the interlinear repeats Beckwith’s English from the first wā beneath this line. What is clear is that the refrain, across four wā, has become a careful account of who is fed by what.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>The land of crawlers</h4>
  <kumu-passage wa="4" lines="467-480" title="Go in the land of crawlers"></kumu-passage>
  <p>The wā ends with the crawlers in motion, and the chant does not admire them. They go creeping and crawling with a dancing motion, tails swinging; sullen, they poke about the dunghill; filth is their food, they devour it, eat and rest, eat and belch it up. Then a striking comparison: <em>“Ka ʻai [a]na a kauwa hewahewa,”</em> eating like common people, in Beckwith’s English. <em>Kauwā</em> named the lowest and most despised rank in old Hawaiian society, and the chant uses it to describe the eating of animals that live low to the ground. The leaves of high chiefs in the third wā and the low eating of the fourth show that this genealogy of creatures is being told by people who lived in a ranked world, and who saw that world reflected even in the beings of the shore.</p>
  <p>Then the close: they move about and become heated, stagger as they go, go in the land of crawlers, <em>“Hanau ka ohana o Kolo i ka po,”</em> the family of crawlers born in the night. <em>“Po—no.”</em> Four wā have now ended in night. The sea, the air and the shore are full. The next wā will bring a creature that does not merely live on the land but changes it.</p>
  <p>The crawlers lead into <a href="#km-wa-05">Wā ʻElima</a>, the Night-digger and the pig. Before them is <a href="#km-wa-03">Wā ʻEkolu</a>, the ones that flew.</p>
</section>

<kumu-connections>{"concepts":[
 {"kind":"hawaiian","name":"Kolo: the tide and the creature share a word","passage":"378-384","refs":["beckwith-1951"]},
 {"kind":"biology","name":"From water to land: Tiktaalik","passage":"378-384","note":"A fish with a neck and wrist-like fin bones, about 375 million years old.","refs":["daeschler-2006"]},
 {"kind":"hawaiian","name":"Hoʻoluʻa hua: those who produce eggs","passage":"385-395","note":"Children rolling in the sand; a nesting beach.","refs":["beckwith-1951"]},
 {"kind":"biology","name":"Turtles older than birds","passage":"396-412","note":"A 240-million-year-old stem-turtle; the chant orders by place, not by date.","refs":["schoch-sues-2015"],"links":["km-wa-03"]},
 {"kind":"hawaiian","name":"Nine echoing pairs","passage":"413-418","note":"Honu and kuhonua, wana and wanawana, liko and piko.","refs":["beckwith-1951"],"links":["km-wa-01","km-wa-02"]},
 {"kind":"hawaiian","name":"The refrain changes: the food of the crawlers","passage":"413-418","refs":["beckwith-1951"]},
 {"kind":"history","name":"Rank in the language of animals","passage":"467-480","note":"Kauwā hewahewa: eating like the lowest rank.","refs":["beckwith-1951"],"links":["km-wa-05"]}
]}</kumu-connections>
`
            },
            {
              id:       'km-wa-05',
              num:      'KM·W05',
              title:    'Wā ʻElima — The Night-Digger',
              readTime: '25 min',
              image:    'assets/images/kumulipo/wa-5.png',
              content: `
<section class="kumu-hero kumu-reveal">
  <p class="kumu-hero__eyebrow">Kumulipo · Ka Wā ʻElima · Lines 481–538</p>
  <h2 class="kumu-hero__title">Wā ʻElima — The Night-Digger</h2>
  <p class="kumu-hero__subtitle">The pig, the land it heaps up, and the many kinds who follow</p>
</section>

<section class="kumu-section kumu-reveal">
  <p class="lead">Every being born so far has lived in the world as it found it. The fifth wā brings a being that changes the world. A night called Kapokanokano, the Night-digger, takes a dark night as his wife, and with a beaked nose that digs the earth he heaps up the land, walls it in front and behind, and works the water taro patches. The land increases tenfold. Then the night gives birth to a long rush of kinds, named by their heads, their bodies, their roles and their natures, a whole society before any single ancestor. The genealogy is turning toward people.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>The nose that digs the earth</h4>
  <kumu-passage wa="5" lines="481-490" title="The pig child is born"></kumu-passage>
  <p>The parents of this wā are again two nights, but the male is now named for what he does. <em>Kapokanokano</em> is the Night-digger, and his work is described with the precision of someone who has watched it: <em>“O ke kanokano o ka ihu nuku ʻeli honua,”</em> the beaked nose that digs the earth; <em>“Eʻeku i ka moku e kupu a puʻu,”</em> let it dig at the land, increase it, heap it up; walling it up at the back, walling it up in front. The female is Pō-lalo-uli, and her descendants are dark-skinned, <em>ʻiliuli</em>, a new generation.</p>
  <p>The child is named only after the work has been described: <em>“O ke kama a puaʻa i hanau,”</em> the pig child is born. The pig enters the Kumulipo as a digger before it enters as an animal.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Tenfold the land</h4>
  <kumu-passage wa="5" lines="491-499" title="The pig of highest rank"></kumu-passage>
  <p>What the digging produces is not damage but cultivation. The pig child lodges inland in the bush and <em>“hoʻomaha i ka loʻiloʻi o Loʻiloa,”</em> cultivates the water taro patches of Loʻiloa. And the result is increase: <em>“O ʻumi he au ka moku, O ʻumi he au ka ʻaina,”</em> tenfold is the increase of the island, tenfold the increase of the land. The rooting that turns soil becomes, in the chant’s language, the work that makes a <em>loʻi</em> and multiplies the land.</p>
  <p>The pig also has rank. <em>“O ka maʻawe hulu hiwa o ka puaʻa,”</em> the ancient line of the pig of chief blood; <em>“Hanau ka puaʻa hiwahiwa i ke au,”</em> the pig of highest rank born in the time. <em>Hiwa</em>, black, was the colour of the most sacred offerings, and a pig of chief blood belongs to the world of the aliʻi and the gods. The genealogy of creatures and the genealogy of rank are now running side by side.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>A relative who came by canoe</h4>
  <p>The pig is not native to Hawaiʻi. It arrived with the voyaging ancestors of Kānaka Maoli, carried across thousands of kilometres of ocean together with dogs, chickens and the plants people needed to live. Ancient DNA has traced the pigs of the Pacific back through Island Southeast Asia; a large study led by Greger Larson in 2007 showed that the pigs carried into Oceania belong to a distinctive lineage that travelled with the expansion of people through the islands (<src ref="larson-2007">Larson et al. 2007</src>). The pig of this wā is, in that sense, a voyager. Its arrival is bound to the arrival of the people who would compose this chant.</p>
  <p>The pig of today’s Hawaiian forests is a harder story. Feral pigs, descended from both Polynesian pigs and the larger European pigs introduced after 1778, are now among the most destructive animals in the native forest. Their rooting tears up the forest floor and the plants that grow there, spreads the seeds of invasive species, and leaves wallows where mosquitoes breed; a review by Sérgio Nogueira-Filho and colleagues in 2009 gathered the evidence for these effects across the islands (<src ref="nogueira-filho-2009">Nogueira-Filho et al. 2009</src>). The mosquitoes carry the avian malaria that has pushed many native forest birds, the relatives named in the third wā, toward extinction.</p>
  <p>The chant’s pig and the forest’s pig are the same animal held in two different relationships. In the Kumulipo the digging is held inside cultivation, inside the <em>loʻi</em>, inside a genealogy of rank and obligation, and its result is a land increased tenfold. In the forest it has no such place, and the same rooting that once heaped up taro land now undoes a forest that evolved for millions of years without any digging animal at all. The difference is not in the pig. It is in whether the relationship that held it is still intact. That may be one of the most direct lessons the Kumulipo offers to the present: a powerful relative is a blessing inside right relationship and a danger outside it.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>The many kinds</h4>
  <kumu-passage wa="5" lines="500-511" title="Born were the peaked-heads…"></kumu-passage>
  <p>Then the night gives birth, and the chant names twenty-eight kinds in a single rush. The first are named by their heads, <em>poʻo</em>: the peaked-heads, the flat-heads, the angular-heads, the round-heads, the dark-heads. Then by roles and temperaments. Every line follows the same form: a name is born, and then the name is explained by doubling it, <em>he lawalawa kela</em>, they were workers; <em>he hilahila kona</em>, bashful were they; <em>he eweewe kona</em>, they were home lovers.</p>
  <kumu-passage wa="5" lines="518-529" title="…the messengers, the war leaders, the high chiefs"></kumu-passage>
  <p>Read as a whole, the list is a survey of a society: its labourers and favourites, its messengers and war leaders, its high chiefs, its timid and its stalwart, its stingy and its generous, its home lovers and its stragglers. It is placed here, before Laʻilaʻi and Kiʻi are born in the eighth wā, before any single human ancestor has a name. It is as if the genealogy must first make room for every kind of person, every body and every temperament and every role, before it can begin to trace any one line through them.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Reading a 1951 translation</h4>
  <p>This is the passage where Beckwith’s English most needs care. Several of her renderings carry the assumptions of her own time. For <em>Poʻohaole</em> she gives <em>“the fair-haired, they were strangers”</em> (line 505); for <em>Hulu</em>, <em>“the slave class, and wild was their nature”</em> (line 513); for <em>Huelo-maewa</em>, <em>“the mixed breeds, they had no fixed line of descent”</em> (line 525). These are one scholar’s readings of short, doubled Hawaiian names, and she marks her own uncertainty elsewhere in the same list. They remain visible in the full chant, because they are what her edition says and a reader deserves to see them.</p>
  <p>They are not the last word on what these lines mean. The names are built from words that carry many senses, and the passage has been read in other ways by Hawaiian scholars. This is one of the places where Queen Liliʻuokalani’s translation (<src ref="liliuokalani-1897">Liliʻuokalani 1897</src>) and Rubellite Kawena Johnson’s study of the chant (<src ref="johnson-1981">Johnson 1981</src>) most need to be read beside Beckwith before anything firm is said. Neither has yet been read for this platform, and so neither is quoted.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>The gourd of desire</h4>
  <kumu-passage wa="5" lines="530-538" title="With desire to extend the family line"></kumu-passage>
  <p>The wā closes on increase. The children of Loʻiloa multiply; the virgin land springs into bloom; <em>“E kuʻu mai ana i ka ipu makemake,”</em> the gourd of desire is loosened, <em>“with desire to extend the family line,”</em> to carry on the fruit of Oma’s descendants, the generations from the Night-digger. The language of genealogy has become the language of human longing. The digging of the pig, the blooming of the land and the desire for descendants are one movement.</p>
  <p>And still it is night, <em>“Po—no,”</em> for the fifth time. But the night is no longer what it was. The next two wā will give the parent nights new names, the night falling away and the night creeping away, as the darkness begins to leave.</p>
  <p>The Night-digger leads into <a href="#km-wa-06">Wā ʻEono</a>, where the rats take their little tolls from the harvest. Before it is <a href="#km-wa-04">Wā ʻEhā</a>, the sea creeping onto the land.</p>
</section>

<kumu-connections>{"concepts":[
 {"kind":"hawaiian","name":"Kapokanokano, the Night-digger","passage":"481-490","note":"The pig named for its work before its body.","refs":["beckwith-1951"]},
 {"kind":"hawaiian","name":"Tenfold the land: digging as cultivation","passage":"491-499","note":"The loʻi of Loʻiloa; the pig of chief blood.","refs":["beckwith-1951"],"links":["km-malamaina"]},
 {"kind":"history","name":"The pig as voyager","note":"Ancient DNA traces Pacific pigs through Island Southeast Asia.","refs":["larson-2007"],"links":["km-wa-06","km-wa-07"]},
 {"kind":"ecology","name":"The feral pig and the native forest","note":"Rooting, invasive seeds, mosquito wallows and avian malaria.","refs":["nogueira-filho-2009","vanriper-1986"],"links":["km-wa-03"]},
 {"kind":"hawaiian","name":"Twenty-eight kinds of people","passage":"500-529","refs":["beckwith-1951"],"links":["km-wa-08"]},
 {"kind":"history","name":"Reading a 1951 translation","passage":"500-529","note":"Beckwith's renderings of lines 505, 513 and 525, and the readings still needed.","refs":["liliuokalani-1897","johnson-1981"]}
]}</kumu-connections>
`
            },
            {
              id:       'km-wa-06',
              num:      'KM·W06',
              title:    'Wā ʻEono — Little Tolls from the Land',
              readTime: '25 min',
              image:    'assets/images/kumulipo/wa-6.png',
              content: `
<section class="kumu-hero kumu-reveal">
  <p class="kumu-hero__eyebrow">Kumulipo · Ka Wā ʻEono · Lines 539–565</p>
  <h2 class="kumu-hero__title">Wā ʻEono — Little Tolls from the Land</h2>
  <p class="kumu-hero__subtitle">Cultivation, its keepers, and the small ones who take their share</p>
</section>

<section class="kumu-section kumu-reveal">
  <p class="lead">The fifth wā ended with the land in bloom and the desire to extend the family line. The sixth opens inside a cultivated world. Lines of chiefs spring up, the fields are full of kapu, food grows by the water courses and by the sea, and it is heaped up. Into that abundance come the rats, small, whiskered, hiding here and there, taking their little tolls from the land and from the water. The chant does not curse them. It gives them parents, and the names of those parents tell us that the night itself is beginning to leave.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>A cultivated world, full of kapu</h4>
  <kumu-passage wa="6" lines="539-545" title="Cultivation arises, full of taboos"></kumu-passage>
  <p>The wā begins where the last one left off, with rank and with food. <em>“O kupukupu kahili o Kua-ka-mano,”</em> many new lines of chiefs spring up; <em>“O kuku ka mahimahi, o ka pihapiha kapu,”</em> cultivation arises, full of kapu. The two belong together. In the world this chant comes from, the growing of food was bound up with the order of chiefs and gods, with seasons of restriction and release, and with obligations owed upward and downward.</p>
  <p>Beckwith brackets lines 541 and 542 and marks them with a question: <em>“They go about scratching at the wet lands / It sprouts, the first blades appear, the food is ready.”</em> Her uncertainty is worth keeping in view; she is not sure who is doing the scratching, or how the lines should be divided. What is clear is the movement: food grown by the water courses, food grown by the sea, <em>“Ka henehene a lualua,”</em> plentiful and heaped up.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>The ones who mark the seasons</h4>
  <kumu-passage wa="6" lines="546-555" title="Little tolls from the land"></kumu-passage>
  <p>Then the rats appear, and the chant watches them as closely as it watched the eggs of the fourth wā. The parent rats dwell in holes, <em>noho poʻopoʻo</em>; the little rats huddle together, <em>noho pupiʻi</em>. They leave traces of their nibbling. Their whiskers stand up. They hide here and there. <em>“He ʻiole ko uka, he ʻiole ko kai,”</em> a rat in the upland, a rat by the sea, and a rat running beside the wave.</p>
  <p>Two lines give them a place in the order of things. <em>“O ka hulu ai malama,”</em> Beckwith’s <em>“those who mark the seasons”</em>; and <em>“ʻUku liʻi o ka ʻaina, ʻuku liʻi o ka wai,”</em> little tolls from the land, little tolls from the water courses. The word <em>ʻuku</em> carries the sense of a payment or a due. The rats take a share of the harvest, and the chant names that share as a toll, as if they were small collectors owed something by the cultivated land. A pest is being described in the language of obligation.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>A rat that crossed the ocean</h4>
  <p>The rat of these lines is almost certainly <em>Rattus exulans</em>, the Pacific rat, and like the pig of the fifth wā it did not reach Hawaiʻi on its own. It travelled in voyaging canoes, whether carried deliberately as food or simply as a stowaway in the cargo. Because it cannot cross open ocean without people, its genetic lineages can be read as a record of human voyages. In 2004 Elizabeth Matisoo-Smith and Judith Robins used mitochondrial DNA from Pacific rats across the islands to trace the routes by which people had moved through the Pacific (<src ref="matisoo-smith-robins-2004">Matisoo-Smith &amp; Robins 2004</src>). The little one who takes tolls from the land is also a witness to the voyage that brought the people who would chant about it.</p>
  <p>The rat also changed the islands it reached. Hawaiʻi had no land mammals besides a bat before people arrived, and its plants and ground-nesting birds had evolved without anything that ate seeds and eggs at the forest floor. Archaeological and pollen work on Oʻahu by J. Stephen Athens and colleagues found the lowland forest and many of its birds declining early in the human period, and argued that the Pacific rat may have played a large part alongside human clearing and fire (<src ref="athens-2002">Athens et al. 2002</src>). The rat’s small tolls, multiplied across an island that had never paid them before, were not small at all.</p>
  <p>The chant holds both of these truths without choosing between them. It is clear that the rats eat from the land and from the water; it does not pretend they are harmless. But it gives them a genealogy, parents and a time of birth, and it calls what they take by a word for what is owed. Even the creature that diminishes the harvest belongs to the family of the world.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>The night falling away</h4>
  <kumu-passage wa="6" lines="556-565" title="Child of the Night-falling-away"></kumu-passage>
  <p>The parents of this wā are named at the end, not the beginning: <em>Pōhiolo</em>, the Night-falling-away, and <em>Pōneʻeaku</em>, the Night-creeping-away. Since the first wā the parent nights have carried names of depth and darkness. Now, for the first time, their names describe the night leaving. The rat child is <em>“He pepe kama a ka po, hiolo i hanau,”</em> a tiny child born as the darkness falls away; <em>“He lele kama a laua o ka po neʻe aku,”</em> a springing child born as the darkness creeps away.</p>
  <p>It is a striking choice. The smallest, most ordinary creature of the household and the field is the one born at the moment the night begins to go. The great dawn of the Kumulipo does not arrive with a thunderclap. It is first noticed by something small moving quickly at the edge of the cultivated land, in the grey before light. And still, at the close, <em>“Po—no,”</em> it is night. The leaving has begun; it has not ended.</p>
  <p>The night creeping away leads into <a href="#km-wa-07">Wā ʻEhiku</a>, the last of the nights of Pō, where fear falls on the mountain top and the dog child is born. Before it is <a href="#km-wa-05">Wā ʻElima</a>, the Night-digger.</p>
</section>

<kumu-connections>{"concepts":[
 {"kind":"hawaiian","name":"Cultivation full of kapu","passage":"539-545","note":"Lines of chiefs and the growing of food belong together.","refs":["beckwith-1951"],"links":["km-wa-05"]},
 {"kind":"hawaiian","name":"ʻUku liʻi: the little tolls","passage":"546-555","note":"The rats' share named in the language of what is owed.","refs":["beckwith-1951"]},
 {"kind":"history","name":"The Pacific rat as a record of voyaging","note":"Rat mtDNA traces the routes of human settlement.","refs":["matisoo-smith-robins-2004"],"links":["km-wa-05","km-wa-07"]},
 {"kind":"ecology","name":"Rats and the lowland forest of Oʻahu","note":"Early decline of lowland forest and birds, with the rat as a likely factor.","refs":["athens-2002"],"links":["km-wa-03"]},
 {"kind":"cosmology","name":"Pōhiolo and Pōneʻeaku: the night begins to leave","passage":"556-565","refs":["beckwith-1951"],"links":["km-wa-07","km-wa-08"]}
]}</kumu-connections>
`
            },
            {
              id:       'km-wa-07',
              num:      'KM·W07',
              title:    'Wā ʻEhiku — Fear Falls on the Mountain Top',
              readTime: '25 min',
              image:    'assets/images/kumulipo/wa-7.png',
              content: `
<section class="kumu-hero kumu-reveal">
  <p class="kumu-hero__eyebrow">Kumulipo · Ka Wā ʻEhiku · Lines 566–594</p>
  <h2 class="kumu-hero__title">Wā ʻEhiku — Fear Falls on the Mountain Top</h2>
  <p class="kumu-hero__subtitle">The last night of Pō, the dog child, and the ones who came from afar</p>
</section>

<section class="kumu-section kumu-reveal">
  <p class="lead">This is the last wā of the night. Everything after it belongs to the time of light. And the voice that opens it is close and personal: the chant speaks as <em>I</em>, standing somewhere and feeling something. Fear falls upon me on the mountain top. Fear of the night passing, of the night approaching, of the pregnant night, of the breach of the law. Out of that fear is born the dog child, offered at the oven, naked in the cold and the heat, walking the road to Mālama. Then new growth comes out of the slime, and the wā closes on a line that seems to look outward across the sea: born in the time when men came from afar.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>A voice on the mountain</h4>
  <kumu-passage wa="7" lines="566-574" title="Fear falls upon me on the mountain top"></kumu-passage>
  <p><em>“O kau ke anoano, iaʻu kualono,”</em> fear falls upon me on the mountain top. Through six wā the chant has spoken mostly as a genealogist, naming who was born and to whom; only once, in the fourth wā, did a <em>kuʻu</em>, a “my”, slip in. Here a speaker stands somewhere, high on a ridge, and feels something. The word <em>kualono</em> places us on the upper slopes, the edge between the cultivated land and the realm above it.</p>
  <p>What follows is a list of fears, built with the same doubling that has carried the whole chant. <em>He ano no ka po haneʻe aku</em>, fear of the passing night; <em>he ano no ka po haneʻe mai</em>, fear of the night approaching; <em>he ano no ka po pihapiha</em>, fear of the pregnant night; <em>he ano no ka haʻihaʻi</em>, fear of the breach of the law. Then dread, <em>weliweli</em>, of the place of offering and the narrow trail, of the food and what remains of it; and then awe, <em>ʻiliʻilihia</em>, of the night approaching.</p>
  <p>Read in sequence, these are not the fears of a child in the dark. They are the fears of someone who lives inside an order of kapu: the danger of breaking a law, the dread that surrounds a place of offering, the care needed with sacred food and its remainders. The night is leaving, and what the speaker feels at its leaving is the weight of everything that must be done rightly. In much of the world, the movement from darkness into light is told as relief. Here it begins with reverent fear, and the chant does not hurry past it.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>The dog child</h4>
  <kumu-passage wa="7" lines="575-588" title="A dog child of the Night-creeping-away"></kumu-passage>
  <p>From that awe the dog is born, <em>“He ʻilio kama a ka po heʻe mai,”</em> a dog child of the night creeping hither. The chant names its kinds by colour and coat: <em>ʻiʻi</em> and <em>ʻaʻa</em>, which Beckwith gives as dark red and brindled, and the hairless dog, <em>ʻilio ʻolohe</em>. And it names its purpose plainly: <em>“He ʻilio alana na ka ʻaʻalua,”</em> a dog as an offering for the oven. The dog of this wā is a sacrificial animal and a food animal, and the chant moves straight from it to the language of supplication.</p>
  <p>Then the voice softens. <em>“O mihi i ke anuanu, huluhulu ʻole,”</em> pitiful in the cold without covering; <em>“o mihi i ka welawela i ke ʻaʻahu ʻole,”</em> pitiful in the heat without a garment. The hairless dog goes naked on the way to Mālama, where the night ends for the children of night. Its companion is the driving Hula wind, and it is the younger brother of the naked ones, the ʻOlohe. Beckwith marks lines 585 and 586 with a question; their meaning is not settled.</p>
  <p>There is tenderness here, in a passage about an animal raised to be offered. The chant does not see a contradiction. The dog is a relative, pitied in the cold, given a road and a companion wind, and it is also what is given to the gods. To offer something was not to treat it as worthless. It was to give what mattered.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Voyagers, all three</h4>
  <p>The dog completes a set. The pig of the fifth wā, the rat of the sixth and the dog of the seventh were the three animals that Polynesian voyagers carried with them, together with the chicken. None of them could have reached Hawaiʻi without people. Ancient DNA from dog remains across the Pacific shows that their history is not simple; a study led by Karen Greig in 2018 found evidence for more than one movement of dogs into the region (<src ref="greig-2018">Greig et al. 2018</src>). Like the rat, the dog is a living trace of the voyage.</p>
  <p>It is worth noticing where the chant places these three. They are born in the last wā of night, after the reef and the sea and the forest and the crawlers, and immediately before the wā in which people are born. In the order of the Kumulipo, the animals that came with people arrive just before people do. Whether or not the composers meant it as history, the sequence matches the order in which these beings would have entered the islands: the land and its life first, then the animals of the canoe, then the people who carried them.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Out from the slime</h4>
  <kumu-passage wa="7" lines="589-594" title="Born in the time when men came from afar"></kumu-passage>
  <p>The wā ends with four lines built on one word, <em>peʻapeʻa</em>: <em>“Puka ka peʻapeʻa lohelohe… huluhulu… lau manamana… haneʻe aku.”</em> Beckwith reads them as growth: <em>“Out from the slime come rootlets… young growth… branching leaves… outgrowth.”</em> It is one reading. In ordinary Hawaiian the Hawaiian bat is called <em>ʻōpeʻapeʻa</em>, and a reader may wonder whether these lines also carry that sense. This platform has not yet read the other translations of this passage, and so the question is left open.</p>
  <p>The last line before the close carries a word worth stopping on:<em>“A ka po heʻenalu mai i hanau,”</em> which Beckwith renders <em>“Born in the time when men came from afar.”</em> The Hawaiian is <em>heʻenalu</em>, surf riding; literally, the night that came riding in on the waves. Beckwith’s English takes it as an arrival over the sea. Archaeology now places the first settlement of the most remote islands of East Polynesia, Hawaiʻi among them, within a few centuries around the end of the first millennium AD, in a rapid burst of voyaging; a 2011 study by Janet Wilmshurst and colleagues made that case from a large set of radiocarbon dates (<src ref="wilmshurst-2011">Wilmshurst et al. 2011</src>). A line about a night that came in riding the waves sits at exactly the point in the chant where the voyagers’ animals have been born and the people are about to be.</p>
  <p>And then, for the seventh and last time, <em>“Po—no.”</em> Still it is night. It is the final night. The next wā will close not with <em>Pō</em> but with <em>Ao</em>, the light.</p>
  <p>The last night opens into <a href="#km-wa-08">Wā ʻEwalu</a>, the coming of light and the birth of Laʻilaʻi, Kiʻi and Kāne. Before it is <a href="#km-wa-06">Wā ʻEono</a>, the night falling away.</p>
</section>

<kumu-connections>{"concepts":[
 {"kind":"philosophy","name":"Fear at the leaving of night","passage":"566-574","note":"The first-person voice; fear of the breach of law and dread of the place of offering.","refs":["beckwith-1951"]},
 {"kind":"hawaiian","name":"The dog child and the offering","passage":"575-588","note":"An animal both pitied and offered.","refs":["beckwith-1951"]},
 {"kind":"history","name":"The animals of the canoe","note":"Pig, rat and dog as voyagers; ancient dog mitogenomes.","refs":["greig-2018","matisoo-smith-robins-2004","larson-2007"],"links":["km-wa-05","km-wa-06"]},
 {"kind":"hawaiian","name":"Peʻapeʻa: an open question","passage":"589-592","note":"Beckwith's reading as growth, and the question it leaves.","refs":["beckwith-1951"]},
 {"kind":"history","name":"Heʻenalu: the night that came riding the waves","passage":"593-594","note":"Line 593 beside the dating of East Polynesian settlement.","refs":["wilmshurst-2011"],"links":["km-wa-08"]}
]}</kumu-connections>
`
            },
            {
              id:       'km-wa-08',
              num:      'KM·W08',
              title:    'Wā ʻEwalu — It Is Day',
              readTime: '25 min',
              image:    'assets/images/kumulipo/wa-8.png',
              content: `
<section class="kumu-hero kumu-reveal">
  <p class="kumu-hero__eyebrow">Kumulipo · Ka Wā ʻEwalu · Lines 595–643</p>
  <h2 class="kumu-hero__title">Wā ʻEwalu — It Is Day</h2>
  <p class="kumu-hero__subtitle">People, gods and the first light, born in the same breath</p>
</section>

<section class="kumu-section kumu-reveal">
  <p class="lead">Seven times the chant has closed on the same word: <em>Pō</em>, still it is night. The eighth wā closes differently. Before it gets there, people are born: by the hundreds, wave after wave, man for the narrow stream and woman for the broad stream. Then four names in four lines, Laʻilaʻi a woman, Kiʻi a man, Kāne a god, Kanaloa the octopus, and with the fourth a cry goes up, <em>A—o</em>, light. Humans and gods enter the world together, as siblings, at the same moment as the day.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Wave after wave</h4>
  <kumu-passage wa="8" lines="595-610" title="Born were men by the hundreds"></kumu-passage>
  <p>The wā opens on a child, <em>“O kama auliʻi, auliʻi anei,”</em> well-formed is the child, well-formed now, and on two names for the time: <em>ka pō kinikini</em>, the time when people multiplied, and <em>ka pō heʻenalu mamao</em>, the time of the far wave-riding, which Beckwith renders <em>“when men came from afar.”</em> The seventh wā ended on that phrase. The eighth picks it up and repeats it, as if to say that the people who now appear are the ones who arrived over the sea.</p>
  <p>They come in numbers. <em>“Hanau kanaka o mehelau,”</em> born were people by the hundreds; <em>“Ahinahina wale kanaka e kakaʻi nei,”</em> wave after wave of people moving in company. The first humans of the Kumulipo are not a single pair in a garden. They are a multitude, moving together, already plural before any individual is named. And the chant marks a difference between them and the gods: <em>“Haʻulaʻula wale ka lae o ke akua, haʻeleʻele ko ke kanaka,”</em> ruddy the forehead of the god, dark that of the person. Then calm settles over the time, <em>hoʻomalino</em>, <em>hoʻolaʻilaʻi</em>, and from that calm comes the first name.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Laʻilaʻi, Kiʻi, Kāne, Kanaloa</h4>
  <kumu-passage wa="8" lines="611-615" title="Born was Laʻilaʻi a woman"></kumu-passage>
  <p><em>“I kapaia Laʻilaʻi ilaila,”</em> it was called Laʻilaʻi then, Calmness. The calm that settled over the time becomes the name of a woman, and she is born first. <em>Hanau Laʻilaʻi he wahine</em>, a woman; <em>hanau Kiʻi he kane</em>, a man; <em>hanau Kane he akua</em>, a god; <em>hanau o Kanaloa, o ka heʻe-haunawela ia</em>, Kanaloa, the hot-striking octopus. And in the same line as Kanaloa, the cry: <em>A—o</em>.</p>
  <p>The order matters. The chant does not create people and then have the gods make them, nor does it set the gods above and before. A woman, a man and two of the great akua are born in four consecutive lines, from the same night, at the same turning of time. In the genealogy of the Kumulipo, Kāne and Kanaloa are the siblings of Laʻilaʻi and Kiʻi. The relationship between people and gods is not that of maker and made. It is the relationship of an older and younger generation of one family, and before long Laʻilaʻi herself will live with Kāne (line 682), joining the two lines again.</p>
  <p>The cry <em>A—o</em> is placed with Kanaloa, the octopus. The <em>heʻe</em> was born long before, in the second wā, <em>“Hanau ka Heʻe noho i kai,”</em> living in the sea and guarded on land by the walaheʻe shrub (line 185, in <a href="#km-wa-02">Wā ʻElua</a>). And through all the nights the refrain has carried the same sound: <em>“He po uheʻe i ka wawa,”</em> darkness slips into light. At the moment the light finally comes, the chant names Kanaloa as <em>ka heʻe-haunawela</em>, and the one who slips is born as a god. Whether or not the sound was meant as a link, the chant lets the reader hear it.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Where the first people came from</h4>
  <p>The chant’s people arrive in waves and multiply. Genetic research on the peopling of the Pacific has its own version of that story. Ancient DNA from some of the earliest people in Vanuatu and Tonga, associated with the Lapita culture of around three thousand years ago, showed that those first voyagers carried ancestry largely from East Asia, and that the ancestry of Papuan populations reached the region later (<src ref="skoglund-2016">Skoglund et al. 2016</src>). A study of modern Polynesian genomes led by Alexander Ioannidis in 2021 went further and reconstructed the sequence in which the islands of Polynesia were settled, from west to east, with the most remote islands reached last, in a series of voyages each founded by relatively small groups (<src ref="ioannidis-2021">Ioannidis et al. 2021</src>).</p>
  <p>The two accounts are not the same kind of knowledge, and neither should be bent to fit the other. The Kumulipo is a genealogy, a statement of who is related to whom and through which line a chief’s descent reaches back to the beginning. Population genetics is a statistical reconstruction of ancestry. But they share a striking shape: people who appear not as a single created pair but as many, arriving in waves, moving together across water, multiplying from small beginnings into a multitude. <em>Kinikini</em>, the time when people multiplied, and <em>heʻenalu mamao</em>, the far wave-riding, would serve as names for either story.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>From groping to first light</h4>
  <kumu-passage wa="8" lines="621-643" title="Man spread abroad, man was here now"></kumu-passage>
  <p>After a chanted passage of hollowing, <em>kupo, kupa, kupakupa</em>, the chant returns to Laʻilaʻi, who lives as a woman of the time when people multiplied, and names her descendants. Beckwith glosses the names, and read in her English they trace a slow waking. <em>Hahapoʻele</em>, Groping-one; <em>Hapopo</em>, Dim-sighted; <em>Maila</em>, called <em>Lopalapala</em>, Clothed-in-leaves, also called <em>ʻOlohe</em>, Naked. Then <em>Laʻiʻolo</em>; <em>Kapopo</em>, Expected-day; <em>Poʻele-i</em>, Midnight, and <em>Poʻele-a</em>, First-light; and the youngest, <em>Wehiloa</em>, Opening-wide.</p>
  <p>If the glosses are right, the first human generations are named for the movement from darkness into seeing: groping, dim sight, waiting for day, midnight, first light, opening wide. The genealogy of people repeats in small the movement of the whole chant from Pō to Ao. And then the wā closes: <em>“O kanaka lele wale, o kanaka nei la,”</em> people spread abroad, people were here now. <em>Ua a—o—</em>. It is day.</p>
  <p>The first light leads into <a href="#km-wa-09">Wā ʻEiwa</a>, where Laʻilaʻi ascends between earth and heaven. Before it is <a href="#km-wa-07">Wā ʻEhiku</a>, the last of the nights.</p>
</section>

<kumu-connections>{"concepts":[
 {"kind":"hawaiian","name":"Kinikini and heʻenalu mamao","passage":"595-610","note":"The time when people multiplied; the far wave-riding.","refs":["beckwith-1951"],"links":["km-wa-07"]},
 {"kind":"tradition","name":"People and gods as siblings","passage":"611-615","note":"Laʻilaʻi, Kiʻi, Kāne and Kanaloa born in four lines.","refs":["beckwith-1951"],"links":["km-wa-09","km-wa-02"]},
 {"kind":"cosmology","name":"The first Ao","passage":"615","note":"The cry A—o with Kanaloa, and the close Ua a—o—.","refs":["beckwith-1951"]},
 {"kind":"history","name":"The peopling of the Pacific","note":"Lapita ancestry and the settlement sequence of Polynesia.","refs":["skoglund-2016","ioannidis-2021","wilmshurst-2011"]},
 {"kind":"hawaiian","name":"Names of waking","passage":"627-643","note":"Groping-one to Opening-wide: the first generations named for the dawn.","refs":["beckwith-1951"]}
]}</kumu-connections>
`
            },
            {
              id:       'km-wa-09',
              num:      'KM·W09',
              title:    'Wā ʻEiwa — The Woman of Mysterious Body',
              readTime: '25 min',
              image:    'assets/images/kumulipo/wa-9.png',
              content: `
<section class="kumu-hero kumu-reveal">
  <p class="kumu-hero__eyebrow">Kumulipo · Ka Wā ʻEiwa · Lines 644–672</p>
  <h2 class="kumu-hero__title">Wā ʻEiwa — The Woman of Mysterious Body</h2>
  <p class="kumu-hero__subtitle">Laʻilaʻi between earth and heaven, and the fire that makes people</p>
</section>

<section class="kumu-section kumu-reveal">
  <p class="lead">The eighth wā brought people into the daylight. The ninth turns back to the woman who was born first among them and looks at her again, more closely and more strangely. The earth trembles, the heavens split, and Laʻilaʻi climbs from one to the other. She is called a woman of mysterious body. She lives with Kiʻi, and with Kāne. She returns upward to a land where the gods dwell, and there the earth breaks open and she gives birth. The same children named in the eighth wā are born again here, from another angle. The genealogy is being told twice, once from the side of people and once from the side of the heavens.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Earth trembling, heaven split</h4>
  <kumu-passage wa="9" lines="644-653" title="This woman ascends to heaven"></kumu-passage>
  <p>The wā opens with an earthquake. <em>“O Laʻilaʻi, o Olaʻi-ku-honua,”</em> Beckwith’s <em>“Still, trembling stands earth”</em>; the name of the woman and the word for an earth tremor, <em>ōlaʻi</em>, sit side by side. <em>“O Wela, o Owe, o owa ka lani,”</em> hot, rumbling, split is the heaven. Into that opening Laʻilaʻi rises: <em>“Oia wahine piʻilani a piʻilani no,”</em> this woman ascends to heaven, ascends right up to heaven. She reaches toward the forest, tries to touch the earth, and the earth splits.</p>
  <p>The Laʻilaʻi of the eighth wā was Calmness, born from a tranquil time. Here the same name moves with tremor and split. The chant does not resolve the two. She is calm and she is upheaval; she belongs to the earth and she climbs to the heavens. The first woman of the Kumulipo is not a simple figure.</p>
  <p>Her descendants show a sign. The children of Kiʻi spring from the brain, come out, fly up to the heavens; they show <em>“ke aka ʻula haʻihaʻilona,”</em> the ruddy tint by which they were known, reddish hair at the forehead, a reddish beard. In the eighth wā the chant set the ruddy forehead of the gods against the dark forehead of people. Now the descendants of Kiʻi carry the ruddy sign. The line of people is beginning to show the marks of the gods.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>The fire that makes people</h4>
  <kumu-passage wa="9" lines="654-660" title="From the female firestick comes the fire that makes men"></kumu-passage>
  <p>Her line is <em>“ka hanauna a ia wahine hoʻopahaʻohaʻo,”</em> the offspring of that mysterious woman; she is the woman of ʻIliponi, of within ʻIʻipakalani. And then a line that Beckwith puts in quotation marks, as if it were a saying: <em>“No ka ʻaunaki kuku wela ahi kanaka,”</em> from the female firestick comes the fire that makes people. In the Hawaiian way of making fire, a hard stick is rubbed along a groove in a softer piece of wood until the dust smoulders. The chant names the lower piece, the one that receives, as female, and makes it the source of the fire from which people come.</p>
  <p>Fire stands near the beginning of the human story in more than one tradition. Archaeologists have long argued over when people first controlled fire, and a review by John Gowlett in 2016 described that history as long and convoluted, a gradual process of learning to use, keep and finally make fire over a very long span of time (<src ref="gowlett-2016">Gowlett 2016</src>). The Kumulipo does not tell that history. It makes a different claim: that the fire of making, the friction of two pieces of wood, is itself an image of how people come to be. Generation, in this line, is something rubbed into being between a female and a male, and the warmth that results is human life.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Kino pahaʻohaʻo</h4>
  <kumu-passage wa="9" lines="657-664" title="A woman of mysterious body was this"></kumu-passage>
  <p>She dwells in Nuʻumealani, <em>“ʻaina a ka aoa i noho ai,”</em> a land where the gods dwelt. She strips the dark leaves of the koa. <em>“He wahine kino pahaʻohaʻo wale keia,”</em> a woman of mysterious body was this. She lives with Kiʻi, she lives with Kāne. And the time of her multitude is forgotten.</p>
  <p>The phrase <em>kino pahaʻohaʻo</em>, mysterious body, will return. Far later in the chant, in the genealogy that comes down through Wākea, a woman is named in almost the same words: <em>“O Haumea kino pahaʻohaʻo, o Haumea kino papawalu,”</em> Haumea of mysterious forms, Haumea of eightfold forms (line 1772, in <a href="#km-wa-13">Wā ʻUmikūmākolu</a>). The chant then says of Haumea that she was born again and again, recognised in one generation after another, <em>“o Haumea no ia,”</em> this was Haumea. The Kumulipo does not say in so many words that the Laʻilaʻi of the ninth wā is Haumea. But it describes them with the same words, it places both with the land of the gods, and it gives both a body that cannot be held to one form. The connection is the chant’s own to make, and it is left here as the chant leaves it, for the reader to hear.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>The earth broke open</h4>
  <kumu-passage wa="9" lines="665-672" title="Was pregnant there, the earth broke open"></kumu-passage>
  <p><em>“Oia no ke hoʻi iluna,”</em> she returned again upward; she dwelt in the sacred forest of the gods in Nuʻumealani. <em>“Hoʻokauhua ilaila, hoʻowa i ka honua,”</em> she was pregnant there, and the earth broke open. And then the births: Hahapoʻele, Groping-one; Hapopo, Dim-sighted; ʻOlohelohe, the Naked-one, last born. These are the same names that the eighth wā gave as the children of Laʻilaʻi (lines 627 to 630). The ninth wā has not moved forward in time. It has gone back and told the same births again, this time as an event in the land of the gods, where the earth splits to let them through.</p>
  <p>That doubling is one of the most important things to notice about the Kumulipo as it moves into the age of people. A genealogy is not only a list. It can be told from more than one side, and each telling adds a relationship. Told from below, Laʻilaʻi is a woman of the time when people multiplied, and her children are the first generations waking toward light. Told from above, she is a woman of mysterious body in the forest of the gods, and the same children are born out of a breaking of the earth. Both are true in the chant. The people of the Kumulipo belong to both worlds from their first generation.</p>
  <p><em>“Ua—ao—.”</em> It is day, for the second time. From here the chant becomes a genealogy of named chiefs, and the long lists begin.</p>
  <p>The day continues into <a href="#km-wa-10">Wā ʻUmi</a>, where Laʻilaʻi returns to live with Kāne and the lines of chiefs begin. Before it is <a href="#km-wa-08">Wā ʻEwalu</a>, the first day.</p>
</section>

<kumu-connections>{"concepts":[
 {"kind":"hawaiian","name":"Laʻilaʻi and ōlaʻi: calm and tremor","passage":"644-653","refs":["beckwith-1951"],"links":["km-wa-08"]},
 {"kind":"tradition","name":"The female firestick","passage":"656","note":"Fire-making by friction as an image of generation.","refs":["beckwith-1951"]},
 {"kind":"history","name":"The human history of fire","note":"A long, gradual process of using, keeping and making fire.","refs":["gowlett-2016"]},
 {"kind":"hawaiian","name":"Kino pahaʻohaʻo: Laʻilaʻi and Haumea","passage":"657-664","note":"The same epithet at lines 660 and 1772.","refs":["beckwith-1951"],"links":["km-wa-13","km-wa-15"]},
 {"kind":"tradition","name":"One genealogy told from two sides","passage":"665-672","note":"Lines 668-670 repeat the births of lines 627-630.","refs":["beckwith-1951"],"links":["km-wa-08","km-wa-10"]}
]}</kumu-connections>
`
            },
            {
              id:       'km-wa-10',
              num:      'KM·W10',
              title:    'Wā ʻUmi — The Elder and the Younger Line',
              readTime: '20 min',
              image:    'assets/images/kumulipo/wa-10.png',
              content: `
<section class="kumu-hero kumu-reveal">
  <p class="kumu-hero__eyebrow">Kumulipo · Ka Wā ʻUmi · Lines 673–707</p>
  <h2 class="kumu-hero__title">Wā ʻUmi — The Elder and the Younger Line</h2>
  <p class="kumu-hero__subtitle">Laʻilaʻi, Kiʻi and Kāne, and the quarrel that decided rank</p>
</section>

<section class="kumu-section kumu-reveal">
  <p class="lead">With the tenth wā the Kumulipo becomes the genealogy of a chiefly house, and the first thing it records is a dispute. Laʻilaʻi has children with Kiʻi and with Kāne. There is whispering and sulking. Kāne falls silent, then grows jealous, suspects a secret union, and is driven off with stones. And out of the quarrel comes a ruling that would matter for every generation after: the children of the elder line will be lords, and the line runs first through Laʻilaʻi and first through Kiʻi. A human ancestor, not a god, stands at the head of the senior line.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>The wall and the post</h4>
  <kumu-passage wa="10" lines="673-681" title="Come hither, Laʻilaʻi"></kumu-passage>
  <p>The wā opens on an image Beckwith marks as uncertain: <em>“O mai la, o Laʻilaʻi ka paia,”</em> come hither, Laʻilaʻi, the wall; <em>“O Kane a Kapokinikini ka pou, o Kiʻi ka mahu,”</em> Kāne of Kapokinikini the post, Kiʻi the quiet one. Whatever the lines mean exactly, they place three figures in the frame of a house: a wall, a post, and one who is still. Then the children: Laʻiʻoloʻolo, Kamahaʻina the first-born, Kamamule, Kamakalua the second child, a girl; and then, again, <em>Poʻele-i</em>, Midnight, <em>Poʻele-a</em>, First-light, and <em>Wehi-wela-wehi-loa</em>, opening to the heat, opening wide. The names of waking from the eighth wā return, now as the children of a household.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Whispering, sulking, silence</h4>
  <kumu-passage wa="10" lines="682-696" title="Kāne kept silence, refused to speak"></kumu-passage>
  <p><em>“Hoʻi hou Laʻilaʻi noho ia Kane,”</em> Laʻilaʻi returned and lived with Kāne, and three children are born: Haʻi, Haliʻa, and Hakea, Fair-haired. Then the chant does something it has not done before. It records a mood, and it does it in sound. <em>“Hanau ka muki, muka, mukekeke,”</em> there was whispering, lip-smacking and clucking; <em>mulea, kukuku, kunenewa</em>, smacking, tut-tutting, head-shaking; <em>moku, monu, mumule ana</em>, sulking, sullenness, silence. The words click and murmur like the gossip they describe.</p>
  <p><em>“Mumule wale ana Kane i ka mule,”</em> Kāne kept silence, refused to speak. He is sullen, angry, resentful. Lines 692 and 693 are obscure, and Beckwith marks them with a question; they seem to speak of a hidden father. What is clear is the choice that follows: <em>“Hoʻole ka lani iaia muli wale,”</em> the chiefess refused him the youngest, and gave the sacred <em>ʻape</em> to Kiʻi; and she slept with Kiʻi.</p>
  <p>This is the first time the Kumulipo tells a story with feeling in it, rather than a sequence of births. It is worth noticing what that story is about. Not the creation of the world, not a battle between gods, but jealousy in a household over who fathered which child, and therefore over who comes first. In a genealogy whose purpose was to establish the rank of a chief, this is the question that matters most.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>The children of the elder would be lord</h4>
  <kumu-passage wa="10" lines="697-707" title="First through Laʻilaʻi, first through Kiʻi"></kumu-passage>
  <p>Kāne suspects the first-born, suspects Kiʻi and Laʻilaʻi of a secret union. They pelt him with stones. A spear is hurled; he shouts aloud: <em>“O kaʻu hoʻailona ia, ka ka muli,”</em> this is fallen to my lot, for the younger line. And the ruling follows: <em>“O ka ewe o kana muli i muli ai,”</em> his descendants would belong to the younger line; <em>“Haku ai kama hanau mua,”</em> the children of the elder would be lord; <em>“Imua ia Laʻilaʻi, imua ia Kiʻi,”</em> first through Laʻilaʻi, first through Kiʻi.</p>
  <p>Hawaiian has distinct words for this relationship: the <em>kaikuaʻana</em>, the elder sibling or the senior line, and the <em>kaikaina</em>, the younger. Rank, inheritance and the right to lead followed seniority of descent, and a chief’s genealogy was the proof of where they stood. The tenth wā gives that order its origin. Kāne, a god, is placed in the younger line. Kiʻi and Laʻilaʻi, the human ancestors, are placed first. The chiefs who trace descent from them stand in the senior line, ahead even of the descendants of a god.</p>
  <p>Polynesian societies across the Pacific shared this concern with seniority, and scholars who reconstruct ancestral Polynesian social life from shared vocabulary and archaeology, such as Patrick Kirch and Roger Green, treat it as part of an inheritance older than any single island (<src ref="kirch-green-2001">Kirch &amp; Green 2001</src>). The Kumulipo’s version is its own. It does not simply assert that the elder line rules. It tells how the order was decided, through jealousy and stones and a shouted claim, and so it admits that rank has a history, and that the history was contested.</p>
  <p><em>“Ka laua kama hanau lani la,”</em> the child of the two, born in the heavens. <em>“Puka—,”</em> came forth. The wā closes not on night or day but on emergence, and from here the names begin to pour out.</p>
  <p>The senior line leads into <a href="#km-wa-11">Wā ʻUmikūmākahi</a>, the longest wā, hundreds of names in descent. Before it is <a href="#km-wa-09">Wā ʻEiwa</a>, Laʻilaʻi between earth and heaven.</p>
</section>

<kumu-connections>{"concepts":[
 {"kind":"hawaiian","name":"Sound as mood: muki, muka, mukekeke","passage":"686-691","refs":["beckwith-1951"]},
 {"kind":"tradition","name":"Kaikuaʻana and kaikaina: the elder and younger line","passage":"697-707","note":"Kāne placed in the younger line; first through Laʻilaʻi and Kiʻi.","refs":["beckwith-1951","kirch-green-2001"],"links":["km-wa-11","km-wa-12"]},
 {"kind":"history","name":"Rank that has a history","note":"The chant tells how the order of seniority was contested and decided.","refs":["beckwith-1951"],"links":["km-wa-08","km-wa-09"]}
]}</kumu-connections>
`
            },
            {
              id:       'km-wa-11',
              num:      'KM·W11',
              title:    'Wā ʻUmikūmākahi — Eight Hundred Pairs',
              readTime: '20 min',
              image:    'assets/images/kumulipo/wa-11.png',
              content: `
<section class="kumu-hero kumu-reveal">
  <p class="kumu-hero__eyebrow">Kumulipo · Ka Wā ʻUmikūmākahi · Lines 708–1545</p>
  <h2 class="kumu-hero__title">Wā ʻUmikūmākahi — Eight Hundred Pairs</h2>
  <p class="kumu-hero__subtitle">The longest wā: a genealogy held in memory, and the flood that ends it</p>
</section>

<section class="kumu-section kumu-reveal">
  <p class="lead">The eleventh wā is longer than the first ten together. After a short opening about Laʻilaʻi and her children, it becomes a single list: some eight hundred lines, each holding a husband’s name and a wife’s, generation after generation. Beckwith gives almost no English for them. Then, at the very end, the sea rises, the earth shakes, Wākea is named for the first time, and the whole multitude is lost in the passing night. This writing does not walk through every pair. The full list is in the chant view. What follows looks at how such a list is built, why it was kept, and what happens when it ends.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>She came bending down over Kiʻi</h4>
  <kumu-passage wa="11" lines="708-718" title="The earth swarmed with her offspring"></kumu-passage>
  <p>The wā begins with Laʻilaʻi once more, as a woman living among chiefs, <em>“a piʻo lani no,”</em> which Beckwith renders as married to her brother. <em>Piʻo</em> is the arch, the bending of a rainbow back to the ground it rose from, and in Hawaiian it named the highest rank of chiefly marriage, a union within the same senior line. <em>“Noho no iluna a iho piʻo ia Kiʻi,”</em> she lived above and came bending down over Kiʻi; <em>“Weli ai ka honua i na keiki,”</em> the earth swarmed with her offspring.</p>
  <p>Kamahaʻina the first-born, Kamamule the younger, Kamamainau the middle, Kamakulua the little one; Kamahaʻina lives as husband to Haliʻa; and then <em>“Hanau o Loaʻa ke kane,”</em> born was Loaʻa, the husband. From line 718 the form changes and does not change back for eight hundred lines: <em>Loaʻa ke kane — Nakelea ka wahine</em>, Loaʻa the man, Nakelea the woman. After that, only the names remain, joined by a dash.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>How a list of names is built</h4>
  <p>A list of eight hundred pairs sounds like something no one could hold in mind. Read closely, it turns out not to be a flat list at all. The names come in families, and the families have patterns that a chanter could follow.</p>
  <kumu-passage wa="11" lines="741-750" title="Pulu, Puluka, Pulukene…"></kumu-passage>
  <p>Some runs are built on a shared stem. Here the husbands are <em>Pulu, Puluka, Pulukene, Pulumakau, Pulukea</em>, and the wives <em>Lepea, Lelepe, Lelekau, Lelemau</em>: one root, varied line by line, so that each name leads to the next.</p>
  <kumu-passage wa="11" lines="1089-1112" title="Akahi, palua, puʻukolu…"></kumu-passage>
  <p>Other runs count. In lines 1089 to 1093 the husbands are <em>Akahi</em>-, <em>Palua</em>-, <em>Puʻukolu</em>-, <em>Puʻuhā</em>-, <em>Puʻulima</em>-, one, two, three, four, five, each followed by the same ending. Lines 1094 to 1098 count again, <em>Akahi, Palua, Paukolu, Puʻuhā, Pulima</em>; lines 1104 to 1108 count a third time, <em>Panakahi-, Panalua-, Panakolu-, Panahā-, Lewelima-</em>. And in each of the longer series, the sixth to ninth places are filled by the same four elements, <em>-akae-, -mauli-, -koʻiele-, -kuaiwa-</em>, in the same order. Whether these four were themselves counting words is not something this platform has confirmed; what is plain is that they work as a fixed sequence the chanter could rely on.</p>
  <p>Psychologists who study long oral traditions, such as ballads, epics and counting-out rhymes, have described how rhythm, sound, repetition and fixed structure work together to make very long texts memorable, each cue narrowing what can come next (<src ref="rubin-1995">Rubin 1995</src>). The eleventh wā shows those tools at work in Hawaiian form: names paired by gender, built on shared stems, counted in series, ending in shared suffixes. It is a genealogy, and it is also an instrument for remembering one.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Why keep eight hundred names</h4>
  <p>The Kumulipo was composed for a chief, and its genealogy is the proof of that chief’s place. A line that reached back through hundreds of generations to Laʻilaʻi and Kiʻi, and through them to the first night, was a line no rival could easily match. The eleventh wā is where that depth is built. Its length is not padding. It is the measure of how far back the line could be followed, and the chanter who could recite it without faltering was demonstrating, aloud and in public, that the line was unbroken.</p>
  <p>That gives the list a different kind of meaning from the earlier wā. The first wā asked to be read slowly, line by line. The eleventh asks to be heard as a whole, the way one hears the length of a voyage in the number of days it took. Each pair is a generation; each generation is a marriage; the unbroken run of marriages is the claim. Most of the names may never have belonged to remembered individuals with their own stories. Their work is to fill the distance between the age of the first people and the age of chiefs.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>The sea rises</h4>
  <kumu-passage wa="11" lines="1529-1545" title="The sea rages, rises over the beach"></kumu-passage>
  <p>The last pair, Loʻipo and Kilika, gives birth, and the list breaks open. <em>“Hanau ka ʻino, hanau ke au,”</em> born was rough weather, born the current; the booming of the sea, the breaking of foam; the roaring, advancing and receding of waves, the rumbling sound, <em>ka honua naueue</em>, the earthquake. <em>“Hoʻiloli ke kai, piʻi ka mauna,”</em> the sea rages and, in the Hawaiian, rises to the mountain; Beckwith softens it to <em>“rises over the beach.”</em> It rises silently to the inhabited places, rises gradually up over the land. Beckwith gives no English for lines 1537 and 1538 and prints only dots.</p>
  <p>A great wave that follows an earthquake and climbs toward the mountain is something the islands know. The Hawaiian Ridge has repeatedly shed enormous parts of its volcanoes into the sea; in 1989 James Moore, David Clague and Robin Holcomb mapped giant submarine landslides on its flanks, some among the largest on Earth (<src ref="moore-1989">Moore et al. 1989</src>). Such collapses, like large earthquakes, can drive waves far up a coast. The Kumulipo does not describe a particular event, and it would be wrong to make it into a geological record. But the chant’s sequence, earthquake, booming sea, a wave that rises silently toward the houses and the mountain, is the sequence of a tsunami, told by people who lived on islands that knew them.</p>
  <p>In the middle of the flood the chant names a new figure: <em>“Hanau o Poelua i ke alo o Wakea,”</em> born is Second-night on the lineage of Wākea. It is the first time Wākea appears in the Kumulipo. The stormy night is born, the night of plenty, the cock on the back of Wākea. Then the ending: the line of Kupolo-liʻili-aliʻi-mua-o-loʻipo, the first chief of the dim past, is ended. He was named long before, in the eighth wā, as the younger child at the first dawn (line 619); now his line closes; dead is the current sweeping in from the navel of the earth, a warrior wave. <em>“Hua na lau la nalo, nalo i ka po liolio,”</em> many who came vanished, lost in the passing night.</p>
  <p>Eight hundred generations end in a flood, and out of it the chant brings Wākea, whose line leads to Hāloa and to people as Hawaiians know them. The flood is a boundary between one age of the genealogy and the next.</p>
  <p>The flood leads into <a href="#km-wa-12">Wā ʻUmikūmālua</a>, Wākea, Papa and the birth of Hāloa. Before it is <a href="#km-wa-10">Wā ʻUmi</a>, the elder and the younger line.</p>
</section>

<kumu-connections>{"concepts":[
 {"kind":"hawaiian","name":"Piʻo: the arch of the highest marriage","passage":"708-718","refs":["beckwith-1951"],"links":["km-wa-10"]},
 {"kind":"philosophy","name":"An instrument for remembering","passage":"1089-1112","note":"Shared stems, counted series and fixed endings as aids to memory.","refs":["rubin-1995"]},
 {"kind":"tradition","name":"Depth of descent as proof of rank","refs":["beckwith-1951"],"links":["km-wa-10","km-wa-12"]},
 {"kind":"ecology","name":"Earthquake, wave, and the Hawaiian Ridge","passage":"1530-1538","note":"Giant submarine landslides; the sequence of a tsunami.","refs":["moore-1989"]},
 {"kind":"tradition","name":"Wākea first named","passage":"1539-1545","refs":["beckwith-1951"],"links":["km-wa-12","km-wa-13"]}
]}</kumu-connections>
`
            },
            {
              id:       'km-wa-12',
              num:      'KM·W12',
              title:    'Wā ʻUmikūmālua — Toward Wākea and Papa',
              readTime: '20 min',
              image:    'assets/images/kumulipo/wa-12.png',
              content: `
<section class="kumu-hero kumu-reveal">
  <p class="kumu-hero__eyebrow">Kumulipo · Ka Wā ʻUmikūmālua · Lines 1546–1734</p>
  <h2 class="kumu-hero__title">Wā ʻUmikūmālua — Toward Wākea and Papa</h2>
  <p class="kumu-hero__subtitle">Mountain and ocean, upland and sea, and the birth of Hāloa</p>
</section>

<section class="kumu-section kumu-reveal">
  <p class="lead">After the flood, the genealogy begins again. The twelfth wā is another long run of paired names, close to two hundred, and like the eleventh it gives almost no English. But its names are different. They are full of landscape: buds and hillocks, mountains, cliffs, uplands and seas. Husbands and wives are paired as opposites that complete each other. Near the end, Kāne and Kanaloa appear as twins, the counting returns with the names of Wākea and Papa hidden inside it, and the wā closes on one line that carries the whole weight of the genealogy: Wākea lived with Haumea, with Papa, with Haohokakalani, and Hāloa was born.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>From hillock to mountain</h4>
  <kumu-passage wa="12" lines="1546-1562" title="Opuʻupuʻu the man, Laʻaniha the woman"></kumu-passage>
  <p>The first husband is <em>Opuʻupuʻu</em>, and the eleven that follow share his stem: <em>Opuʻupe, Opuʻumauna, Opuʻuhaha</em>, through to <em>Opuʻukalalele</em>. An <em>opuʻu</em> is a bud, and the swelling of a hill. Then the stem changes to <em>Mauna</em>: <em>Maunanui</em>, great mountain; <em>Maunaneʻe</em>; <em>Maunapapapa</em>; <em>Maunahaʻahaʻa</em>, low mountain; <em>Maunahiolo</em>, the mountain falling away. And then <em>Puʻukahonua</em>, hill of the earth. The genealogy that the flood had ended begins again as a landscape rising out of the water: bud, swelling, mountain.</p>
  <p>It would be easy to make too much of this; these are names of people in a genealogy, not a description of geology. But the order is suggestive. The eleventh wā ended with the sea rising to the mountain. The twelfth begins by naming mountains, as if the land were being called back up.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Mountain and ocean</h4>
  <kumu-passage wa="12" lines="1574-1586" title="Kalolomauna and Kaloloamoana"></kumu-passage>
  <p>In the middle of the wā a husband is named <em>Hawaiʻi</em> (line 1574), and around him the pairs begin to mirror each other. <em>Kalolomauna — Kaloloamoana</em>, of the mountain and of the ocean. <em>Punalauka — Punalakai</em>, the spring of the upland and the spring of the sea. <em>Piheʻeluna — Piheʻelalo</em>, above and below. <em>Palipali — Palimoe</em>, the steep cliff and the cliff lying down.</p>
  <p>These are not random names. They are the great complementary pairs of Hawaiian thought, <em>uka</em> and <em>kai</em>, upland and sea; <em>luna</em> and <em>lalo</em>, above and below; <em>mauna</em> and <em>moana</em>, mountain and ocean. The same pairing ran through the first wā, where every creature of the sea was guarded by a plant of the land. Here it becomes marriage. Each couple is a whole made of two halves, and each generation is a joining of the two sides of the world.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>One name seeds the next</h4>
  <kumu-passage wa="12" lines="1690-1696" title="Pahiolo, Lanipahiolo…"></kumu-passage>
  <p>Late in the wā the list does something else that helps it hold together. In line 1690 the wife is <em>Pahiolo</em>; in line 1691 the husband is <em>Lanipahiolo</em>. His wife is <em>Mukumulani</em>; the next husband is <em>Hoʻomukulani</em>. His wife is <em>Newaʻa</em>; the next husband is <em>Hoʻonewa</em>. Then <em>Kuaʻaʻala</em> and <em>Lanukuʻaʻaʻala</em>; then <em>Pilimeha-e</em> and <em>Hoʻopilimeha-e</em>. Each mother’s name is carried into the name of the next generation’s father, and the chanter moving down the list hears the next name already sounding in the last one. It is a genealogy in which the generations are linked in sound as well as in descent.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Twins, and a count toward Wākea</h4>
  <kumu-passage wa="12" lines="1710-1734" title="O Kāne he mau māhoe, o Kanaloa he mau māhoe"></kumu-passage>
  <p>Near the end the pattern breaks. <em>“Hanau Paliku,”</em> Paliku is born, alone. Then <em>Ololo</em>, <em>Ololohonua</em>, and <em>Kumuhonua</em>, a name that means the foundation or source of the earth. And then a line unlike any other in the list: <em>“O Kane he mau mahoe, o Kanaloa he mau mahoe,”</em> Kāne a twin, Kanaloa a twin. The two akua who were born as siblings of the first people in the eighth wā appear again, deep in the genealogy, as twins.</p>
  <p>Then the counting comes back, and this time it is shared between husband and wife. <em>Kahi</em>anahinakiʻiakea and <em>Lua</em>anahinakiʻipapa, one and two; <em>Kolu</em>- and <em>Haʻa</em>-, three and four; <em>Lima</em>- and <em>Ono</em>-, five and six; <em>Hiku</em>- and <em>Walu</em>-, seven and eight; <em>Iwa</em>- and <em>Lohanahana</em>-, nine and a closing name. The husbands’ names all end in <em>-kiʻiakea</em> and the wives’ in <em>-kiʻipapa</em>. Inside those endings are <em>akea</em>, the wide expanse, which echoes the name Wākea, and <em>papa</em>, the foundation, which is the name Papa. The genealogy is counting down toward them, couple by couple, before it names them.</p>
  <p>And then it does: <em>“Wakea i noho ia Haumea, ia Papa, ia Haohokakalani, hanau o Haloa,”</em> Wākea lived with Haumea, with Papa, with Haohokakalani, and Hāloa was born. Beckwith gives no English for the line (<src ref="beckwith-1951">Beckwith 1951</src>), and the chant gives no more. One woman under three names, or three women; the line does not say. In the thirteenth wā Haumea will be recognised again and again under different names, which suggests that, for this chant, a single woman can be known by many. <em>“O Haloa—no,”</em> it is Hāloa.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Hāloa</h4>
  <p>Here the Kumulipo only names Hāloa. It will return to him at the end of the next wā, in two lines that tell his story in the briefest form: <em>“Kanu ia Haloa ulu hahaloa,”</em> Hāloa was buried, and a long taro stalk grew (line 1811, in <a href="#km-wa-13">Wā ʻUmikūmākolu</a>). Other moʻolelo tell it more fully: a first child of Wākea’s line born without life and buried, from whose body grew the kalo, and a second child, also named Hāloa, from whom Hawaiian people descend. In that telling the kalo is the elder sibling and people the younger, and the elder feeds the younger while the younger cares for the elder. Those fuller moʻolelo have not yet been read for this platform from a named source, so they are given here only in outline.</p>
  <p>What the Kumulipo itself does is set Hāloa at the end of a wā in which every couple joined upland and sea, mountain and ocean. After more than seventeen hundred lines, the genealogy arrives at a name that, for many Hawaiians, means the relationship between people and the land that feeds them. The tenth wā settled who is elder and who is younger. Here, at the close of the twelfth, the chant reaches the ancestor through whom that question becomes a question about land and food.</p>
  <p>Hāloa leads into <a href="#km-wa-13">Wā ʻUmikūmākolu</a>, where Haumea is born again and again. Before it is <a href="#km-wa-11">Wā ʻUmikūmākahi</a>, the eight hundred pairs and the flood.</p>
</section>

<kumu-connections>{"concepts":[
 {"kind":"hawaiian","name":"Opuʻu to Mauna: names that rise","passage":"1546-1562","refs":["beckwith-1951"],"links":["km-wa-11"]},
 {"kind":"philosophy","name":"Uka and kai, luna and lalo: marriage as a whole of two halves","passage":"1574-1586","refs":["beckwith-1951"],"links":["km-wa-01"]},
 {"kind":"philosophy","name":"Names linked in sound across generations","passage":"1690-1696","refs":["rubin-1995"],"links":["km-wa-11"]},
 {"kind":"tradition","name":"Kāne and Kanaloa as twins","passage":"1714","refs":["beckwith-1951"],"links":["km-wa-08"]},
 {"kind":"hawaiian","name":"Counting toward Ākea and Papa","passage":"1727-1731","refs":["beckwith-1951"]},
 {"kind":"tradition","name":"Wākea, Haumea, Papa and Hāloa","passage":"1734","note":"The line that closes the wā; Hāloa and the kalo return at line 1811.","refs":["beckwith-1951"],"links":["km-wa-13","km-wa-15"]}
]}</kumu-connections>
`
            },
            {
              id:       'km-wa-13',
              num:      'KM·W13',
              title:    'Wā ʻUmikūmākolu — Haumea of Many Forms',
              readTime: '20 min',
              image:    'assets/images/kumulipo/wa-13.png',
              content: `
<section class="kumu-hero kumu-reveal">
  <p class="kumu-hero__eyebrow">Kumulipo · Ka Wā ʻUmikūmākolu · Lines 1735–1813</p>
  <h2 class="kumu-hero__title">Wā ʻUmikūmākolu — Haumea of Many Forms</h2>
  <p class="kumu-hero__subtitle">Papa who gives birth to islands, the first kapu, and the taro that grew from Hāloa</p>
</section>

<section class="kumu-section kumu-reveal">
  <p class="lead">The thirteenth wā is short, and it is one of the densest in the chant. It begins with another run of paired names, many of them built on <em>papa</em>, the foundation. Then the pairs give way to a story. Haumea is born, and then born again under other names, and recognised each time: Haumea of mysterious forms, of eightfold forms, of thousands upon thousands of forms. Her children come from the brain. Papa appears as the one who gives birth to islands, lives with Wākea, and is deceived. Out of that deception come the kapu, the rules of the house and the food. And the wā ends where the last one began: Hāloa is buried, and a long taro stalk grows.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Layers of Papa</h4>
  <kumu-passage wa="13" lines="1735-1754" title="Kapapaluna and Kapapailalo"></kumu-passage>
  <p>The pairs at the opening are built on one word. <em>Kapapanuinuiauakea</em>; <em>Kapapaku — Kapapamoe</em>, the standing layer and the lying layer; <em>Kapapaluna — Kapapailalo</em>, the upper layer and the lower; <em>Kapapauli — Kapapapoha</em>. A <em>papa</em> is a flat stratum, a foundation, a layer of rock or reef. The list stacks one on another, upper and lower, standing and lying, the way the earth is laid down. And among them the far wave-riding of the seventh and eighth wā returns as a name, <em>Ka-pō-heʻenalu</em>, and then <em>Papaheʻenalu</em>. The genealogy is gathering the layers on which the next figures will stand.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Haumea was recognised, this was Haumea</h4>
  <kumu-passage wa="13" lines="1760-1778" title="Haumea of mysterious forms"></kumu-passage>
  <p>Four daughters are born, each living with a husband: Laumiha with Kū-the-lord-of-heaven, Kahaʻula with Kū-overturning-earth, Kahakauakoko with Kū-the-brown-haired-chief, and <em>“Hanau o Haumea he wahine, i noho ia Kanaloa-akua,”</em> Haumea, who lived with the god Kanaloa. Then more women are born, Hina-of-abundant-food-plants, Huhune, Haunuʻu, Haulani, and at the last of them the chant stops: <em>“Hanau o Hikapuanaiea he wahine, ike [i]a Haumea, o Haumea no ia,”</em> born was Hikapuanaiea, a woman; Haumea was recognised, this was Haumea.</p>
  <p>The woman born under a new name turns out to be Haumea again. And the chant breaks into praise: <em>“O Haumea kino pahaʻohaʻo, o Haumea kino papawalu,”</em> Haumea of mysterious forms, Haumea of eightfold forms; of four-hundred-thousand-fold forms, of four-thousand-fold forms; <em>“I manomano i ka lehulehu o na kino,”</em> with thousands upon thousands of forms. <em>“Laha Haumea i na moʻopuna,”</em> Haumea spread through her grandchildren.</p>
  <p>This is a different idea of a person from the one the genealogy has used so far. In the long lists each name was one generation. Haumea is not held by a single place in the line. She is born, and born again among her own descendants, recognised in a woman of a later generation, so that the genealogy loops back through her. The words used for her, <em>kino pahaʻohaʻo</em>, are the words the ninth wā used for Laʻilaʻi, the first woman (line 660). The chant does not say they are one. It describes them in the same terms, and it leaves the reader to notice.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Born from the brain</h4>
  <kumu-passage wa="13" lines="1779-1791" title="Her children came out from the brain"></kumu-passage>
  <p>Haumea’s children are not born in the ordinary way. <em>“Oia wahine hanau manawa i na keiki,”</em> this woman bore children through the <em>manawa</em>, the soft place on a newborn’s head; <em>“Hanau keiki puka ma ka lolo,”</em> her children came out from the brain. Laumiha, Kahaʻula, Kahakauakoko, the daughters named at the start of the story, are named again, each <em>hanau ma ka lolo</em>, born from the brain. The ninth wā already said this of the children of Kiʻi (line 649). It marks the descendants of these women as born of the head, the most sacred part of the body, and so as different in kind from the lines around them.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Papa who gives birth to islands</h4>
  <kumu-passage wa="13" lines="1792-1801" title="Great-Papa-giving-birth-to-islands"></kumu-passage>
  <p>Then three names in three lines: <em>Papa-huli-honua</em>, Papa who turns to the earth; <em>Papa-huli-lani</em>, Papa who turns to the heavens; <em>Papa-nui-hanau-moku</em>, great Papa who gives birth to islands. <em>“O Papa i noho ia Wakea,”</em> Papa lived with Wākea. The foundation layers that opened the wā have become a woman, and the woman gives birth to land.</p>
  <p>Islands that are born one after another are what the Hawaiian chain is. The islands are the summits of volcanoes formed as the Pacific plate moves over a source of heat deep in the mantle; each island is carried away from the source as a new one forms behind it, so that the chain runs from old, worn islands in the northwest to young, active ones in the southeast. The line of islands and seamounts continues far beyond Hawaiʻi into the Emperor Seamounts, and the sharp bend between the two chains was dated by Warren Sharp and David Clague in 2006 to about fifty million years ago, recording a change in the plate’s motion (<src ref="sharp-clague-2006">Sharp &amp; Clague 2006</src>). The chant knows none of this, and it should not be read as if it did. But <em>hānau moku</em>, giving birth to islands, is an apt name for a process in which one source brings forth island after island, each a child of the same mother.</p>
  <p>The story turns at once. <em>“Hanau inaina ke keʻu,”</em> born was jealousy, anger; <em>“Hoʻopunini ia Papa e Wakea,”</em> Papa was deceived by Wākea. Wākea orders the sun and the moon; he assigns the night to Kāne for the younger, and the night to Hilo for the first-born. The genealogy of the gods becomes the ordering of time.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Kapu, and the taro that grew</h4>
  <kumu-passage wa="13" lines="1802-1813" title="Hāloa was buried, a long taro stalk grew"></kumu-passage>
  <p>Out of the deception come the kapu. <em>“Kapu kipaepae ka hanuʻu,”</em> kapu the house platform, the place of sitting; kapu the house where Wākea lived; and then, in Beckwith’s English, a run of kapu on plants: the acrid <em>ʻape</em>, the bitter <em>ʻākia</em>, the narcotic <em>ʻauhuhu</em>, the <em>ʻuhaloa</em> for long life, the bitter part of the taro leaf, and <em>“ka haloa ku ma ka peʻa,”</em> the taro stalk that stood by the woman’s kapu house. The Kumulipo places the origin of these kapu here, in the house of Wākea and Papa, at the moment of a broken trust. The rules that ordered daily life begin, in the chant, as a response to a wrong.</p>
  <p>And then: <em>“Kanu ia Haloa ulu hahaloa,”</em> Hāloa was buried, a long taro stalk grew; <em>“O ka lau o Haloa i ke ao la,”</em> the offspring of Hāloa into the day. The name that closed the twelfth wā is planted in the thirteenth. In two lines the chant tells what other moʻolelo tell at length: the kalo grows from the buried Hāloa, and the descendants of Hāloa come into the light. The elder sibling is the plant; the younger are the people. <em>“Pu—ka—,”</em> came forth.</p>
  <p>The descendants of Hāloa lead into <a href="#km-wa-14">Wā ʻUmikūmāhā</a>. Before it is <a href="#km-wa-12">Wā ʻUmikūmālua</a>, the count toward Wākea and Papa.</p>
</section>

<kumu-connections>{"concepts":[
 {"kind":"hawaiian","name":"Papa: layer, foundation, woman","passage":"1735-1754","refs":["beckwith-1951"],"links":["km-wa-12"]},
 {"kind":"tradition","name":"Haumea recognised again and again","passage":"1760-1778","note":"Kino pahaʻohaʻo at lines 660 and 1772.","refs":["beckwith-1951"],"links":["km-wa-09","km-wa-15"]},
 {"kind":"hawaiian","name":"Born from the brain","passage":"1779-1791","refs":["beckwith-1951"],"links":["km-wa-09"]},
 {"kind":"ecology","name":"Hānau moku: islands born from one source","passage":"1792-1795","note":"The Hawaiian-Emperor chain and its bend.","refs":["sharp-clague-2006"]},
 {"kind":"tradition","name":"The origin of kapu in the house of Wākea","passage":"1796-1810","refs":["beckwith-1951"]},
 {"kind":"tradition","name":"Hāloa and the kalo","passage":"1810-1813","note":"The elder sibling as plant, the younger as people.","refs":["beckwith-1951"],"links":["km-wa-12"]}
]}</kumu-connections>
`
            },
            {
              id:       'km-wa-14',
              num:      'KM·W14',
              title:    'Wā ʻUmikūmāhā — The Swinging Stars',
              readTime: '20 min',
              image:    'assets/images/kumulipo/wa-14.png',
              content: `
<section class="kumu-hero kumu-reveal">
  <p class="kumu-hero__eyebrow">Kumulipo · Ka Wā ʻUmikūmāhā · Lines 1814–1929</p>
  <h2 class="kumu-hero__title">Wā ʻUmikūmāhā — The Swinging Stars</h2>
  <p class="kumu-hero__subtitle">Fixed stars, Hina who floated in the sea, and the cock on the ridgepole</p>
</section>

<section class="kumu-section kumu-reveal">
  <p class="lead">The fourteenth wā begins as another list of couples and then lifts its eyes. Wākea is named again, a man of great bundles is born, and everything is gathered and set fast with Makaliʻi, the Pleiades. Then, for some fifty lines, the chant names the stars: <em>lewa</em>, it swings, this one; <em>lewa</em>, that one. After the stars comes Hina, found floating in the sea as a bailing gourd, from whose body come corals, eels, sea urchins and stone. The wā ends with a cock scratching Wākea’s back, flying to the ridgepole, and becoming lord, while heaven and earth shake.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Fixed fast with Makaliʻi</h4>
  <kumu-passage wa="14" lines="1841-1850" title="Fixed are the stars suspended in the sky"></kumu-passage>
  <p>After some twenty-seven pairs of names, the list opens into sentences again. Kupulanakehau lives with Kahiko-luamea, and a child is born: <em>“O Wakea no ia,”</em> this was Wākea. The ancestor whose name the twelfth wā counted toward and whose house the thirteenth filled with kapu is given his own parents here, as the genealogy circles back to place him. His youngest sibling is <em>“kanaka ʻopeʻope nui,”</em> a man of great bundles. And then: <em>“Huihui a kau io Makaliʻi, pa—ʻa,”</em> collected and placed with Makaliʻi, fixed fast; <em>“Paʻa na hoku kau i ka lewa,”</em> fixed are the stars suspended in the sky.</p>
  <p>Makaliʻi is the Pleiades, and in the Hawaiian year its rising in the evening sky marked the season of Makahiki. The first line of the Kumulipo already named it: <em>“O ke au o Makaliʻi ka po,”</em> the time of the rise of the Pleiades (line 5). Near the end of the chant the same cluster returns, now as the fastening point of all the stars. The cosmos that began in the time of Makaliʻi is, in the fourteenth wā, held in place by it.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Lewa: a sky that moves</h4>
  <kumu-passage wa="14" lines="1851-1888" title="There swings Kaʻawela…"></kumu-passage>
  <p>Then the stars, two to a line, each with the same verb: <em>“Lewa Kaʻawela, lewa Kupoilaniua,”</em> Kaʻawela swings, Kupoilaniua swings. <em>Lewa</em> is to float, to hang, to swing. The stars are fixed, <em>paʻa</em>, and they swing. Both are true of the night sky: the stars keep their places relative to one another, and the whole sky turns, each star rising in the east, swinging overhead and setting in the west. A list that says <em>paʻa</em> and then <em>lewa</em> fifty times is describing the sky as a navigator sees it.</p>
  <p>Some of the names are given places: Wainaku, Beckwith notes, was the patron star of Hilo; Wailea of Maui; Poloʻula of Oʻahu; Kalalani of Lānaʻi; Kaʻalolo of Niʻihau. Others she ties to stars in European astronomy, and here her notes need care. She identifies <em>ʻAʻa</em> as Sirius (line 1873), <em>Hikikauelia</em> as the Sirius of navigators (line 1883), and <em>Hikikaulonomeha</em> as the Sirius of astrologers (line 1884): three Hawaiian names for one star. That may reflect different traditions of naming, or it may show how uncertain the identifications are. Star names were held by specialists and differed between islands and schools, and many of Beckwith’s brackets should be read as suggestions, not settled facts.</p>
  <p>Knowing the stars, where each rises and sets, was the knowledge on which voyaging across the Pacific depended. In the 1970s the anthropologist Ben Finney and others argued, against those who believed the islands had been settled by drift, that Polynesian voyaging canoes could be sailed and navigated deliberately over long distances, and the voyages of the canoe Hōkūleʻa were undertaken partly to test it (<src ref="finney-1977">Finney 1977</src>). The swinging stars of the fourteenth wā are a catalogue of the sky that such voyaging needed, set inside a genealogy of chiefs.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>The Seven, counted</h4>
  <kumu-passage wa="14" lines="1895-1902" title="Swing the Seven, na Hiku"></kumu-passage>
  <p>One cluster is counted star by star: <em>“Lewa na Hiku, lewa Hiku-kahi,”</em> the Seven swing, the first of the Seven swings; <em>Hiku-alua, Hiku-kolu, Hiku-ahā, Hiku-lima, Hiku-ono, Hiku-pau</em>, the second to the sixth, and the last. Beckwith takes <em>na Hiku</em> as the Big Dipper. The same counting that held the long genealogies together in the eleventh and twelfth wā is used here to hold a constellation. Then the stars become seed: <em>“Lu ka ʻanoʻano Makaliʻi, ʻanoʻano ka lani,”</em> sown was the seed of Makaliʻi, seed of the heavens; <em>“Lu ka ʻanoʻano akua, he akua ka la,”</em> sown was the seed of the gods, the sun is a god.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Hina who floated in the sea</h4>
  <kumu-passage wa="14" lines="1903-1913" title="Hina-ia-ka-malama floated as a bailing gourd"></kumu-passage>
  <p>Among the seeds is <em>“ka ʻanoʻano a Hina,”</em> the seed of Hina, and the chant turns to her story. Hina-ia-ka-malama, Hina-in-the-moon, is found by Wākea in the deep sea, in a sea of coral, a turbulent sea. She floats as a bailing gourd, <em>he ka</em>, and is hung up in the canoes, and so is called Hina-the-bailer. Taken ashore and set by the fire, she gives birth: <em>“Hanau koʻakoʻa, hanau ka puhi,”</em> born were corals, born the eels; the small and large sea urchins; <em>“Hanau ka ʻeleku, hanau ke ʻa,”</em> the black stone, the volcanic stone. And so she is called <em>Hina-halakoʻa</em>, the woman from whose womb come various forms.</p>
  <p>The chant began, in the first wā, with the birth of the coral polyp out of the slime of the night. Here, near its end, coral is born again, this time from a woman found floating in the sea, a moon goddess who becomes a bailer in a voyaging canoe. The reef, the eel and the urchin of the first wā are given a second mother within the genealogy of chiefs. Like Haumea in the thirteenth wā, Hina is a woman of many forms, and through her the oldest creatures of the chant are drawn into the family of Wākea.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>The cock on the ridgepole</h4>
  <kumu-passage wa="14" lines="1914-1929" title="The cock was lord"></kumu-passage>
  <p>Hina craves food, and Wākea goes to fetch it. He sets up images, <em>kiʻi</em>, on a platform, in a neat row; and, <em>“Kiʻi Wakea moe ia Hina-kaweoʻa,”</em> Wākea as an image sleeps with Hina-kaweʻoa. Born is the cock, and it perches on Wākea’s back. It scratches his back. Wākea is jealous, vexed, annoyed; he thrusts it away and it flies to the ridgepole. <em>“O ka moa i kaupaku, o ka moa i ka haku,”</em> the cock was on the ridgepole, the cock was lord. The eleventh wā had already named <em>“ka moa i ke kua o Wakea,”</em> the cock on the back of Wākea (line 1542). Now the chant tells what happened to it.</p>
  <p>What the episode means is not settled here. What can be seen is its shape. A child born of Wākea’s disguise sits on his back, scratches him, is pushed away, and rises above him to the highest point of the house. The one who was thrust off becomes lord. The tenth wā turned on the same reversal, a god placed in the younger line and the human children made first. The chant keeps returning to the idea that rank is not simply given. It is contested, displaced, and claimed.</p>
  <p><em>“O ka ʻanoʻano ia a Kaʻeoʻeo, e halakau nei i ka lewa,”</em> this was the seed of the high one, begotten in the heavens. <em>“Ua lewa ka lani, ua lewa ka honua,”</em> the heavens shook, the earth shook; the same word that made the stars swing now moves heaven and earth. <em>“I ka Nuʻu no,”</em> even to the sacred places.</p>
  <p>The shaking of heaven and earth leads into <a href="#km-wa-15">Wā ʻUmikūmālima</a>, Haumea of Nuʻumea and the time of Māui. Before it is <a href="#km-wa-13">Wā ʻUmikūmākolu</a>, Haumea of many forms.</p>
</section>

<kumu-connections>{"concepts":[
 {"kind":"cosmology","name":"Makaliʻi at the beginning and near the end","passage":"1849-1850","note":"Line 5 and line 1849.","refs":["beckwith-1951"],"links":["km-wa-01"]},
 {"kind":"cosmology","name":"Paʻa and lewa: a sky fixed and turning","passage":"1851-1888","refs":["beckwith-1951"]},
 {"kind":"history","name":"Reading Beckwith’s star identifications","passage":"1873-1884","note":"Three names identified as Sirius.","refs":["beckwith-1951"]},
 {"kind":"history","name":"Stars and voyaging","refs":["finney-1977"],"links":["km-wa-07","km-wa-08"]},
 {"kind":"tradition","name":"Hina-halakoʻa: the coral born again","passage":"1903-1913","refs":["beckwith-1951"],"links":["km-wa-01","km-wa-13"]},
 {"kind":"tradition","name":"The cock that became lord","passage":"1914-1929","refs":["beckwith-1951"],"links":["km-wa-10","km-wa-11"]}
]}</kumu-connections>
`
            },
            {
              id:       'km-wa-15',
              num:      'KM·W15',
              title:    'Wā ʻUmikūmālima — Haumea of Nuʻumea, and Māui',
              readTime: '20 min',
              image:    'assets/images/kumulipo/wa-15.png',
              content: `
<section class="kumu-hero kumu-reveal">
  <p class="kumu-hero__eyebrow">Kumulipo · Ka Wā ʻUmikūmālima · Lines 1930–2048</p>
  <h2 class="kumu-hero__title">Wā ʻUmikūmālima — Haumea of Nuʻumea, and Māui</h2>
  <p class="kumu-hero__subtitle">A woman of many bodies grows old; a trickster hooks the islands and snares the sun</p>
</section>

<section class="kumu-section kumu-reveal">
  <p class="lead">The fifteenth wā tells two stories that bracket a short run of names. The first is Haumea’s, the woman of many forms from the thirteenth wā. She leaves her land in jealousy, crosses to Kalihi, enters a breadfruit tree and becomes it, lives with her children and grandchildren generation after generation, and at last is seen for what time has made her: wrinkled, shrivelled, cast off. The second is Māui’s. Born of Hina-of-the-fire, he fights his nine strifes, fishes with the hook Manaiakalani to draw the islands together, snares the sun, and dies on the windward coast of Oʻahu. Between them the line of chiefs passes through ʻUlu and Nanaʻulu.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Haumea becomes a breadfruit tree</h4>
  <kumu-passage wa="15" lines="1930-1945" title="She became a breadfruit tree"></kumu-passage>
  <p><em>“O Haumea wahine o Nuʻumea i Kukuihaʻa,”</em> Haumea, woman of Nuʻumea. She comes from Paliuli and Kuaihealani, lands of the far and the sacred, and at the parting of earth and heaven she leaves, <em>“jealous of her husband’s second mate.”</em> She comes to the land of Lua, becomes the wife of Makea, and then <em>“O Haumea wahine o Kalihi o Koʻolau,”</em> a woman of Kalihi in Koʻolau, on the edge of the cliff. There she enters a growing tree: <em>“Komo i ka ʻulu, he ʻulu ia,”</em> she entered a breadfruit and became breadfruit; <em>“O kino ʻulu, o pahu ʻulu, o lau ʻulu ia nei,”</em> a breadfruit body, trunk and leaves. <em>“He lau kino o ia wahine o Haumea,”</em> many forms had this woman.</p>
  <p>The breadfruit, like the pig, the rat and the dog, came to Hawaiʻi in voyaging canoes. It is grown from cuttings and root shoots, and many of its varieties in the eastern Pacific produce few or no seeds, so it could only spread where people carried it. A genetic study by Nyree Zerega, Diane Ragone and Timothy Motley in 2004 traced the complex origins of breadfruit from New Guinea and the islands to its east, and used its spread as evidence for the movements of people across Oceania (<src ref="zerega-2004">Zerega et al. 2004</src>). In the Kumulipo, the ancestor of many forms takes one of her bodies as the tree that came with the voyagers and fed them.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Mysterious in the way she lived</h4>
  <kumu-passage wa="15" lines="1946-1966" title="Haumea was seen to be shrivelled"></kumu-passage>
  <p><em>“O Haumea nui aiwaiwa,”</em> great Haumea was mysterious, and mysterious in the way she lived: <em>“Nonoho i na moʻopuna, i ka moemoe i na keiki,”</em> she lived with her grandchildren, she slept with her children. The chant names them one by one, Kauakahi, Kauahulihonua, Hāloa, Waia, Hinanalo, Nanakahili, Wailoa, most with a wife whose name is one of the women born in the thirteenth wā. Beckwith marks the relationship in each line with a question. It is the same pattern the thirteenth wā described as rebirth, Haumea recognised again in a woman of a later generation, now told from the other side: the ancestor returning as the partner of her own descendants.</p>
  <p>Then the recognition becomes harsh. <em>“Hanau o Kiʻo, ike [i]a Haumea,”</em> Kiʻo was born, Haumea was recognised; <em>“Ike [i]a o Haumea he piʻaluʻalu,”</em> Haumea was seen to be shrivelled. Cold, sour, wrinkled behind and before, a woman generations old. The chant that praised her thousands of forms now describes her age without softening it. A being who renews herself through her descendants is, at last, seen; and once seen, she is let go. <em>“Ia Kiʻo laha na liʻi,”</em> with Kiʻo came forth the chiefs.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>ʻUlu and Nanaʻulu</h4>
  <kumu-passage wa="15" lines="1967-1984" title="Born was ʻUlu, born Nanaʻulu"></kumu-passage>
  <p>A short line of couples follows Kiʻo, and in it a pair of brothers: <em>“Hanau o ʻUlu, hanau o Nanaʻulu.”</em> Later Hawaiian genealogies often treat ʻUlu and Nanaʻulu as the heads of two great chiefly lines; the Kumulipo follows ʻUlu’s line, couple by couple, down to Akalana and Hina-a-ke-ahi, Hina-of-the-fire. Their sons are the Māui: Māui the first, Māui the middle, Māui-kiʻikiʻi, and Māui-a-ka-malo, Māui-of-the-loincloth.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>The strifes of Māui</h4>
  <kumu-passage wa="15" lines="1985-2009" title="That was Māui’s first strife"></kumu-passage>
  <p>Māui’s birth is strange. Hina-of-the-fire conceives, and <em>“He huamoa ke keiki a Hina,”</em> the child of Hina was delivered in the shape of an egg; she had not slept with a fowl, yet a fowl was born; the child chirped, and Hina was puzzled. The same line about Hina’s egg appeared, without explanation, in the middle of the star list of the fourteenth wā (line 1889). Here it finds its story.</p>
  <p>Then Māui’s life is told as a series of <em>ua</em>, which Beckwith renders as strifes, and they are counted: <em>“O ka ua mua ia a Maui,”</em> that was Māui’s first strife, against the two guards of the cave, Hina’s brothers; the second, fetching the black ʻawa of Kāne and Kanaloa; the third, the quarrel over the ʻawa strainer; the fourth, the bamboo of Kāne and Kanaloa; the fifth and sixth at the enclosure and tower of the heiau. The counting that held the genealogies together now holds together a hero’s deeds. And between them Māui asks who his father is, and Hina answers that the loincloth of Kalana is his father.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Drawing the lands of old ocean together</h4>
  <kumu-passage wa="15" lines="2010-2034" title="Manaiakalani, that is the hook"></kumu-passage>
  <p>Hina longs for fish, and sends Māui to his father for the line and hook: <em>“O Manai-a-ka-lani o ka makau ia, o ka lou [a]na o na moku e hui ka moana kahiko,”</em> Manaiakalani, that is the hook, for drawing together the lands of old ocean. Māui seizes Hina’s great mudhen, the sister bird, for bait, and hooks Pimoe, the lordly fish that shouts over the ocean; Kāne and Kanaloa are shaken from their foundation. Pimoe lives only through the tailfin. Then Hina-the-bailer is carried off by Peʻapeʻa, the eight-eyed, and Māui’s last strife is to rescue her.</p>
  <p>In the thirteenth wā Papa gave birth to islands. Here Māui pulls them up and draws them together. The chant holds both: islands born from a mother, and islands hauled from the sea by a hero with a hook. Neither replaces the other. They are two relationships to the same land, one of descent and one of deed.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Summer became Māui’s</h4>
  <kumu-passage wa="15" lines="2035-2048" title="The battle of Māui with the sun"></kumu-passage>
  <p><em>“Kilika ke kaua a Maui i ka La,”</em> Beckwith’s <em>“everyone knows about the battle of Maui with the sun.”</em> The chant does not retell it; it assumes the listener knows. With the loop of his snaring rope, <em>“Lilo makaliʻi i ka La, lilo ke kau ia Maui,”</em> makaliʻi became the sun’s, <em>kau</em> became Māui’s. Beckwith reads these as winter and summer and marks the first with a question. The two Hawaiian seasons, <em>hoʻoilo</em> and <em>kau</em>, are divided here between the sun and Māui: the long days of the warm season are what Māui won. The name Makaliʻi, which opened the chant and fastened the stars in the fourteenth wā, returns as the name of the season the sun kept.</p>
  <p>Then Māui goes around Hawaiʻi, around Maui, around Kauaʻi, around Oʻahu, and the chant ends his life in a precise place: his afterbirth at Kahuluʻu, his navel cord at Waikāne, and his death at Hakipuʻu in Kualoa, places on the windward coast of Oʻahu. A shape-shifter who belonged to every island is given a birthplace and a grave. <em>“He moku—no,”</em> a chief indeed.</p>
  <p>Māui leads into <a href="#km-wa-16">Wā ʻUmikūmāono</a>, the last wā, down to Lono-i-ka-makahiki. Before it is <a href="#km-wa-14">Wā ʻUmikūmāhā</a>, the swinging stars.</p>
</section>

<kumu-connections>{"concepts":[
 {"kind":"tradition","name":"Haumea’s breadfruit body","passage":"1930-1945","refs":["beckwith-1951"],"links":["km-wa-13"]},
 {"kind":"ecology","name":"Breadfruit as a voyager","note":"Origins of breadfruit and human migration in Oceania.","refs":["zerega-2004"],"links":["km-wa-05","km-wa-06","km-wa-07"]},
 {"kind":"tradition","name":"Haumea seen at last","passage":"1946-1966","refs":["beckwith-1951"],"links":["km-wa-09","km-wa-13"]},
 {"kind":"tradition","name":"The counted strifes of Māui","passage":"1985-2034","refs":["beckwith-1951"],"links":["km-wa-11"]},
 {"kind":"cosmology","name":"Islands born and islands drawn up","passage":"2010-2034","refs":["beckwith-1951"],"links":["km-wa-13"]},
 {"kind":"cosmology","name":"Makaliʻi and kau: the seasons divided","passage":"2035-2038","refs":["beckwith-1951"],"links":["km-wa-01","km-wa-14"]},
 {"kind":"hawaiian","name":"Kahuluʻu, Waikāne, Kualoa","passage":"2044-2048","refs":["beckwith-1951"]}
]}</kumu-connections>
`
            },
            {
              id:       'km-wa-16',
              num:      'KM·W16',
              title:    'Wā 16 — Wā o ke Ao Kanaka: Human Realm in Light',
              readTime: '7 min',
              image:    'assets/images/kumulipo/wa-16.png',
              content: buildKumulipoWaContent({
                waLabel: 'Wā 16 — The Human Realm in Ao',
                heroSubtitle: 'Wā o ke Ao Kanaka · Culmination in Living Responsibility',
                heroLead: 'Wā 16 culminates the sequence in human life under light, defined not by dominion but by stewardship and relational intelligence.',
                lines: KUMULIPO_WA_16_LINES,
                lineTranslations: KUMULIPO_WA_16_TRANSLATIONS,
                startLine: 2049,
                endLine: 2102,
                emergence: 'Human social-ethical accountability across land, sea, sky, and community.',
                relationships: 'This wā integrates ancestry, ecology, governance, and spiritual responsibility into lived human practice.',
                structureRole: 'Wā 16 completes the unfolding sequence by defining humanity through kuleana within creation.',
                deeper: 'Wā 16 is culmination-as-commitment. The Kumulipo does not end with human superiority; it ends with responsibility. Humanity is the stage where relational knowledge must be enacted to sustain balance.',
                parallels: [
                  {
                    title: 'Integrated Systems',
                    body: 'This can be compared to integrated systems stewardship that links social, ecological, and ethical domains.'
                  },
                  {
                    title: 'Complexity and Governance',
                    body: 'This parallels complexity-aware governance where long-term resilience depends on relational decision making.'
                  },
                  {
                    title: 'Consciousness and Responsibility',
                    body: 'As a metaphor, this resonates with consciousness studies that connect awareness with ethical action.'
                  }
                ],
                whyNow: 'Wā 16 matters today because it offers a profound framework for identity, sustainability, and cultural memory: to be human is to mālama relationships that make life possible.'
              })
            },
            {
              id:       'km-threshold-summary-cards',
              num:      'KM·SC1',
              title:    'Kumulipo Wā Summary Cards — 16 Threshold Quick Reference',
              readTime: '10 min',
              content: buildKumulipoWaSummaryCards()
            }
          ]
        },

        /* ── MODULE 2: NAVIGATION ── */
        {
          id:    'kanaka-navigation',
          title: 'Wayfinding & Navigation',
          emoji: '⭐',
          desc:  'The science and art of navigating the Pacific by stars, swells, birds, and sky.',
          lessons: [
            {
              id:       'km-starcompass',
              num:      'KM·03',
              title:    'The Star Compass — Navigating by Hōkūleʻa and 150 Stars',
              readTime: '10 min',
              content: `
<p class="lead">For over a thousand years before European contact, Polynesian navigators sailed vast stretches of open ocean across the largest ocean on Earth — without compasses, maps, or instruments. They used the stars, ocean swells, wind, cloud formations, bird behavior, and the color and temperature of the water itself. This is not primitive navigation. It is one of humanity's greatest scientific and intellectual achievements.</p>

<facts>Hokūleʻa::Zenith Star of Hawaiʻi (Arcturus)|32::Star Houses on the Horizon Compass|~150–200::Stars Memorized by Master Navigators|2,500 mi::Hawaiʻi to Tahiti (open ocean)</facts>

<h4>The Star Compass</h4>
<p>Hawaiian navigators built a mental star compass by dividing the horizon into <strong>32 houses</strong> — directions defined by where specific stars rise and set on the horizon. Every star rises in the east and sets in the west at a consistent bearing, varying only with the observer's latitude. A navigator memorized each star's rising and setting points and used them to know direction at any hour of the night.</p>
<p>The zenith star of Hawaiʻi — the star that passes directly overhead — is <strong>Hōkūleʻa (Arcturus)</strong>. When Hōkūleʻa sits directly overhead, you are at the latitude of Hawaiʻi (~21°N). Navigators used the zenith star as a latitude fix: when it's overhead, you're home.</p>

<h4>Reading the Ocean Swells</h4>
<p>Stars only work on clear nights. The deeper art involved reading the ocean itself. The Pacific has <strong>deep ocean swells</strong> — long, regular waves generated by distant weather systems — that travel in consistent directions regardless of local wind. A skilled navigator could feel these swells through the hull of the canoe and through their own body lying on the deck with eyes closed.</p>

<h4>Other Signs of Land and Direction</h4>
<ul>
<li><strong>Birds:</strong> The kōlea (golden plover) migrates between Hawaiʻi and Alaska on a known path. Specific seabirds are only found within certain distances of land — their presence signals an island before it is visible on the horizon.</li>
<li><strong>Cloud formations:</strong> Islands create distinctive stationary cloud formations 20–30 miles away. Cumulus clouds tend to form and remain over land due to heat differentials. A cloud that doesn't move on a clear day often means land beneath it.</li>
<li><strong>Ocean color and smell:</strong> Near islands the water changes color from reef sediment and freshwater runoff. Vegetation can be smelled 20 miles offshore on the right wind.</li>
<li><strong>Phosphorescence:</strong> Underwater phosphorescence patterns change near islands. Current directions shift around landmasses in predictable ways.</li>
</ul>

<callout>Kilokilo Hōkū — "star gazing" — was a sacred science. The navigator held not just technical knowledge but spiritual responsibility: every life on the canoe depended on their clarity of mind and their relationship with the stars, wind, and ocean. Navigation was a practice of alignment — with the natural world and with oneself.</callout>

<reflect>
What does it mean to navigate by relationship with the natural world rather than by instrument?
How does memorizing 150 stars as reliable friends change the navigator's understanding of the night sky?
Where in your own life could sustained observation of natural patterns serve as orientation?
</reflect>
`
            },
            {
              id:       'km-hokuleaa',
              num:      'KM·04',
              title:    'Hōkūleʻa — The Voyaging Canoe & the Revival of Wayfinding',
              readTime: '8 min',
              content: `
<p class="lead">By the mid-20th century, traditional wayfinding had been nearly completely lost. In 1973, the Polynesian Voyaging Society was founded with a mission: prove that ancient Polynesians could have intentionally sailed and settled the Pacific — and revive the knowledge that nearly died. The result was one of the most important cultural achievements of the 20th century.</p>

<facts>1973::Polynesian Voyaging Society Founded|1976::First Voyage Hawaiʻi to Tahiti|62 ft::Length of Hōkūleʻa|2014–2017::Worldwide Voyage (Mālama Honua)</facts>

<h4>Building Hōkūleʻa</h4>
<p><strong>Hōkūleʻa</strong> — named for Arcturus, the zenith star of Hawaiʻi — is a 62-foot double-hulled voyaging canoe modeled on traditional designs from petroglyphs, oral tradition, and the accounts of early European observers. She was built by hand and launched in 1975. In <strong>1976</strong>, navigator <strong>Mau Piailug</strong> of Satawal, Micronesia — one of the last living traditional navigators in the Pacific — guided Hōkūleʻa from Hawaiʻi to Tahiti using only traditional navigation. No instruments. No compass. No maps. 2,500 miles of open ocean in 30 days.</p>

<h4>Nainoa Thompson and the Hawaiian Revival</h4>
<p><strong>Nainoa Thompson</strong> (born 1953, Oʻahu) became the apprentice of Mau Piailug and dedicated years to rebuilding the star compass from first principles — studying astronomy, memorizing star paths, learning to feel the swells. In 1980, he became the first Hawaiian in approximately 600 years to navigate by the stars alone. He has since guided Hōkūleʻa and sister canoes on voyages throughout the Pacific, to Japan, and on the Mālama Honua (2014–2017) worldwide voyage — 47,000 miles across 27 countries.</p>

<callout type="gold">The revival of wayfinding was not only a technical achievement. It was a cultural and spiritual restoration. When Hawaiian youth learned that their ancestors had navigated half the globe by the stars, the shame that colonialism had planted — the idea that Hawaiian knowledge was primitive — began to dissolve. The canoe became a vehicle not just of navigation but of healing.</callout>

<h4>What Hōkūleʻa Proved</h4>
<p>Hōkūleʻa's voyages answered definitively: Did Polynesian people intentionally navigate and settle the Pacific, or did they drift there by accident? They navigated. Every island in Polynesia — from Aotearoa to Rapa Nui to Hawaiʻi — was found, settled, and connected by intentional, skilled, deeply scientific ocean navigation. It was not luck. It was genius.</p>

<reflect>
How does proving intentional Pacific navigation change the historical narrative about Polynesian peoples?
What does the Hōkūleʻa revival suggest about what else might be reclaimed when a culture reconnects with suppressed knowledge?
What forms of knowledge in your own community might need a similar act of revival?
</reflect>
`
            }
          ]
        },

        /* ── MODULE 3: LAND & ECOLOGY ── */
        {
          id:    'kanaka-land',
          title: 'Land, Ecology & Governance',
          emoji: '🌿',
          desc:  'The ahupuaʻa system, loʻi kalo, and loko iʻa — Hawaiian ecological intelligence.',
          lessons: [
            {
              id:       'km-ahupuaa',
              num:      'KM·05',
              title:    'The Ahupuaʻa — A Complete World in One Land Division',
              readTime: '10 min',
              content: `
<p class="lead">The ahupuaʻa is one of the most sophisticated land and resource management systems ever developed by any civilization on Earth. It was not just a political boundary — it was a complete ecological unit, a living system designed to sustain human communities in perfect relationship with their environment, from the highest mountain peak to the deepest ocean.</p>

<h4>What the Word Means</h4>
<p><strong>Ahu</strong> (altar/mound) + <strong>Puaʻa</strong> (pig) = a stone altar topped with the carved image of a pig's head, placed at territorial boundaries. When traveling along a ridge or coastal road and encountering an ahu puaʻa, you knew you were crossing from one community's land into another. These physical markers expressed a sophisticated system of resource sovereignty.</p>

<h4>The Shape: Mountain to Sea</h4>
<p>Each ahupuaʻa ran in a wedge shape from the mountain ridgeline (<em>mauka</em>) to the sea (<em>makai</em>), following a watershed. This design meant every ahupuaʻa had access to every ecological zone needed for complete human survival:</p>

<ul>
<li><strong>Wao Akua</strong> (Realm of the Gods) — High mountain forest, cloud cover, the source of all fresh water. Sacred, protected.</li>
<li><strong>Wao Koa</strong> (Realm of Warriors) — Upland forest. Timber for canoes, medicine plants, bird feathers for aliʻi regalia.</li>
<li><strong>Wao Kanaka</strong> (Realm of People) — Agricultural lands. Loʻi kalo (taro paddies), gardens, sweet potato fields.</li>
<li><strong>Kahakai</strong> (Coastline) — Loko iʻa (fishponds), salt production, shoreline fishing.</li>
<li><strong>Kai</strong> (The Sea) — The ahupuaʻa extended into the ocean: offshore fishing zones, seaweed harvesting, canoe navigation routes.</li>
</ul>

<callout>The ahupuaʻa sustained a Hawaiian population estimated at 300,000 to 1,000,000 people — entirely from island resources, without external trade — for over 1,000 years. No landfill. No watershed pollution. Complete circularity of nutrients from mountain to sea and back. Modern ecological sustainability science is still catching up to what Hawaiian communities understood a millennium ago.</callout>

<reflect>
How does the mountain-to-sea design of the ahupuaʻa reflect an understanding of ecology that modern land management often lacks?
What does resource sovereignty look like when each community has built-in access to every ecological zone it needs?
If you were designing a sustainable community land system today, what elements of the ahupuaʻa would you want to preserve?
</reflect>
`
            },
            {
              id:       'km-loikalo',
              num:      'KM·06',
              title:    'Loʻi Kalo & Loko Iʻa — Sacred Agriculture and Aquaculture',
              readTime: '10 min',
              content: `
<p class="lead">Two systems defined Hawaiian food sovereignty at a level unmatched in the pre-contact Pacific: the <strong>loʻi kalo</strong> (wetland taro paddies) and the <strong>loko iʻa</strong> (fishponds). Together they formed the nutritional foundation of Hawaiian civilization — one rooted in the land, one in the sea, both expressing the understanding that food production is a spiritual act.</p>

<h4>Loʻi Kalo — The Sacred Taro Paddy</h4>
<p>Kalo (taro) is the elder sibling of humanity in Hawaiian tradition (see KM·02). To cultivate kalo is to tend your ancestor. Loʻi kalo are sophisticated hydraulic systems fed by <strong>ʻauwai</strong> — irrigation channels redirecting mountain stream water through the paddies in continuous flow. This flow oxygenates the water, regulates temperature, delivers nutrients from the mountains, and carries waste downstream.</p>

<facts>300+::Named Varieties of Kalo|~1000 yrs::Continuous Wetland Agriculture|400+::Fishponds at European Contact|Mākāhā::The Self-Regulating Sluice Gate</facts>

<twocol left="ʻAuwai — The Water System" right="Biodiversity of Kalo">Hawaiian farmers built sophisticated ʻauwai networks that could irrigate dozens of loʻi from a single mountain stream. The channels were engineered for gravity flow, minimal evaporation, and nutrient transport. They required constant maintenance — cleaning, repair, flow management — and this maintenance was a community obligation, not an individual one. The water belonged to everyone.||Hawaiian farmers cultivated over 300 named varieties of kalo, each with distinct flavors, textures, colors, and preferred growing conditions. Some varieties grew in wet loʻi; others in dry fields (kula). Some were prized for eating; others for making poi; others for their medicinal properties. This biodiversity was itself a form of resilience — no single disease or drought could destroy the entire food supply.</twocol>

<h4>The Genius of the Mākāhā</h4>
<p>The loko kuapā (walled coastal fishpond) uses a mākāhā — a sluice gate built into the stone wall, sized so that juvenile fish can swim through the openings into the pond, feeding on the abundant algae inside. As the fish grow, they become too large to pass back through the gate. They are effectively self-harvesting. The fishpond ecosystem is self-sustaining.</p>

<callout>The loʻi kalo and loko iʻa together embodied the principle of mālama ʻāina — caring for the land. Not as a philosophical abstraction, but as daily practice: you maintain the ʻauwai channels, you observe the mākāhā, you harvest sustainably, you return nutrients to the system. The land and sea care for you only as long as you care for them.</callout>

<reflect>
How does tending the loʻi kalo as an act of caring for your elder sibling change the meaning of agricultural labor?
What does the mākāhā's self-regulating design teach about the difference between extraction and managed reciprocity?
Where in contemporary life do you see systems that operate on continuous flow and return rather than take-and-discard?
</reflect>
`
            }
          ]
        },

        /* ── MODULE 4: LANGUAGE & ARTS ── */
        {
          id:    'kanaka-language',
          title: 'Language, Hula & Sacred Arts',
          emoji: '🗣️',
          desc:  'ʻŌlelo Hawaiʻi, hula as living text, and the arts as knowledge systems.',
          lessons: [
            {
              id:       'km-olelo',
              num:      'KM·07',
              title:    'ʻŌlelo Hawaiʻi — The Hawaiian Language',
              readTime: '8 min',
              content: `
<p class="lead">ʻŌlelo Hawaiʻi is one of the most musical languages in the world — built from 5 vowels and 8 consonants, every word a meditation on sound and meaning. It is also a language that nearly died within living memory, and whose revival is one of the most remarkable acts of cultural resistance and restoration in modern history.</p>

<facts>5::Vowels (a, e, i, o, u)|8::Consonants (h, k, l, m, n, p, w, ʻokina)|~1778::Estimated 500,000 Hawaiian speakers|~1981::Fewer than 50 children fluent</facts>

<h4>The Structure of Meaning</h4>
<p>Hawaiian is a polysynthetic language — single words carry layers of compressed meaning. The word <strong>aloha</strong> alone contains: love, peace, compassion, grace, mercy, kindness, the breath of life (alo = presence + ha = breath). Every place name in Hawaiʻi is a story, an ecological observation, or a genealogical record. <strong>Waikīkī</strong> means "spouting waters." <strong>Honolulu</strong> means "protected bay." The landscape was a living text, and the language was the key to reading it.</p>

<h4>The Banning of the Language</h4>
<p>After the illegal overthrow of the Hawaiian Kingdom in 1893, and annexation by the United States in 1898, ʻōlelo Hawaiʻi was banned from schools in 1896. Children were punished for speaking Hawaiian at school. By 1981, fewer than 50 children spoke Hawaiian as their first language. A language that had carried 2,102 lines of the Kumulipo, generations of genealogy, and an entire ecological knowledge system was nearly gone within three generations.</p>

<callout type="gold">In 1983, a group of Hawaiian educators and families created the first Hawaiian language immersion preschool — Pūnana Leo (Language Nest). Today, there are over 20 Pūnana Leo schools and a full Hawaiian-medium school system from preschool through university. An estimated 18,000–20,000 people now speak Hawaiian with varying fluency. The language is not just surviving — it is being transmitted to a new generation of children for whom Hawaiian is their first language.</callout>

<reflect>
Why did colonizers specifically target ʻōlelo Hawaiʻi — what did they understand about language that their suppression policy reveals?
What is contained inside a language that cannot be fully translated into another, and what does that mean for cultural loss?
How does the fact that every Hawaiian place name carries ecological and historical meaning change how you understand the relationship between language and land?
</reflect>
`
            },
            {
              id:       'km-hula',
              num:      'KM·08',
              title:    'Hula — The Body as Sacred Text',
              readTime: '8 min',
              content: `
<p class="lead">Hula is not a performance. It is a technology for the preservation and transmission of knowledge. Every movement — every gesture of the hand, every step of the foot, every expression of the face — encodes specific meaning: genealogy, geography, natural phenomenon, spiritual practice, historical event. The dancer's body is a living library.</p>

<h4>Two Forms of Hula</h4>
<p><strong>Hula kahiko</strong> (ancient hula) — performed with chant (oli or mele) and traditional percussion instruments (pahu drum, ipu gourd). This is ceremonial hula, rooted in the heiau tradition. It was performed for the gods, for the aliʻi, and for specific ritual occasions. The knowledge contained in hula kahiko was considered sacred and was transmitted only through formal apprenticeship with a kumu hula (hula teacher/master).</p>
<p><strong>Hula ʻauana</strong> (modern hula) — developed in the 19th century with Western musical influence, using guitar and ukulele. More accessible and celebratory, but still grounded in the same movement vocabulary and narrative tradition.</p>

<h4>The Hālau Hula</h4>
<p>The hālau hula (hula school) is a sacred institution. The relationship between <strong>kumu hula</strong> (teacher, literally "source of hula") and <strong>haumāna</strong> (student) is not merely educational — it is genealogical and spiritual. The kumu transmits not just technique but the akua (spiritual essence) of the tradition.</p>

<callout>When missionaries banned hula in the 1820s, calling it "licentious and heathen," they understood something important about it — they just understood it wrong. Hula was dangerous to colonialism precisely because it was the primary vehicle for transmitting Hawaiian identity, history, and values. The fact that hula survived, was revived in the Hawaiian Renaissance of the 1970s, and now thrives worldwide is one of the most powerful acts of cultural preservation in human history.</callout>

<reflect>
If hula is a technology for knowledge transmission, what does that imply about the body as a medium of cultural memory?
Why would colonizers target hula specifically — what does its suppression reveal about the relationship between artistic practice and power?
How does understanding art as a knowledge system change the way you value or practice any creative form in your own life?
</reflect>
`
            }
          ]
        },

        /* ── MODULE 5: HEALING & PLANT MEDICINE ── */
        {
          id:    'kanaka-healing',
          title: 'Healing & Plant Medicine',
          emoji: '🌿',
          desc:  'Laʻau lapaʻau — the sacred art of Hawaiian plant medicine and the kahuna healers.',
          lessons: [
            {
              id:       'km-laau',
              num:      'KM·09',
              title:    'Laʻau Lapaʻau — The Sacred Art of Hawaiian Plant Medicine',
              readTime: '16 min',
              content: `
<p class="lead"><em>Laʻau lapaʻau</em> — Hawaiian plant medicine — is one of the most sophisticated healing systems developed in the Pacific. For over a thousand years before Western contact, Kānaka Maoli healers called <strong>kahuna lapaʻau</strong> maintained deep botanical knowledge of hundreds of native and Polynesian-introduced plants, combining physical remedies with spiritual practice, prayer, and an understanding that healing is never separate from the relationship between person, family, land, and cosmos. This is not folk medicine. It is a complete medical science.</p>

<facts>300+::Medicinal plants used|~1,000 yrs::Of recorded practice|Kahuna::Trained specialists|Living::Tradition today</facts>

<h4>The Kahuna Lapaʻau — Healers of the Highest Order</h4>
<p>A <strong>kahuna lapaʻau</strong> (healing kahuna) was not simply an herbalist. The word <em>kahuna</em> means "keeper of the secret" or "master of a craft" — and the craft of healing required years, sometimes decades, of apprenticeship under an established healer. Training was oral, rigorous, and sacred. A kahuna lapaʻau learned:</p>
<ul>
<li>The identity, preparation, and proper harvesting of medicinal plants</li>
<li>The prayers (<em>pule</em>) associated with each plant and condition</li>
<li>Diagnosis through observation, questioning, and spiritual discernment</li>
<li>The timing of treatments according to lunar cycles and seasons</li>
<li>The kapu (sacred protocols) governing medicine — when to harvest, how to approach plants with respect, how to prepare and administer remedies</li>
<li>The relationship between emotional and spiritual states and physical illness</li>
</ul>
<p>There were many types of kahuna healers, each with specific specializations: the <strong>kahuna hāhā</strong> diagnosed illness through physical examination and touch; the <strong>kahuna pule</strong> healed through prayer and spiritual intervention; the kahuna lapaʻau worked specifically with plant-based medicines. These roles sometimes overlapped in a single healer, and often collaborated.</p>

<h4>Key Medicinal Plants of Hawaiʻi</h4>
<p>Of the hundreds of plants in the Hawaiian pharmacopoeia, the following were among the most foundational — carried across the Pacific in the voyaging canoes, cultivated in the ahupuaʻa system, and integrated into daily life as both food and medicine.</p>

<div class="cv-plant-grid">
  <div class="cv-plant-card">
    <div class="cv-plant-name">Noni <span class="cv-plant-latin">Morinda citrifolia</span></div>
    <div class="cv-plant-body"><p>Called the "pain killer tree" in Polynesia, noni was one of the most versatile medicines in the Hawaiian tradition. The fruit, leaves, bark, and roots all had documented uses. Fruit juice was used for high blood pressure, diabetes-related conditions, digestive complaints, and general immune support. Leaves were heated and applied as poultices for joint pain and skin conditions. Modern research has confirmed many of noni's bioactive compounds including damnacanthal, scopoletin, and proxeronine.</p></div>
  </div>
  <div class="cv-plant-card">
    <div class="cv-plant-name">ʻŌlena <span class="cv-plant-latin">Curcuma longa — Turmeric</span></div>
    <div class="cv-plant-body"><p>ʻŌlena (turmeric) was brought to Hawaiʻi by the first Polynesian voyagers and held deep medicinal and ceremonial significance. It was used to treat respiratory infections — the juice squeezed into the nostrils for sinus conditions. Also used for ear infections, skin inflammations, and as a purifying agent in ceremony. The active compound curcumin is now one of the most studied anti-inflammatory substances in modern pharmacology — confirming what Kānaka Maoli healers knew for over a thousand years.</p></div>
  </div>
  <div class="cv-plant-card">
    <div class="cv-plant-name">Kalo <span class="cv-plant-latin">Colocasia esculenta — Taro</span></div>
    <div class="cv-plant-body"><p>Kalo is the sacred elder sibling of the Kānaka Maoli people. As medicine, kalo leaves were used in poultices for skin irritations and minor wounds. The corm was cooked into preparations for digestive disorders. The starchy gel from cooked kalo soothed inflammation internally and externally. Beyond its medicinal properties, kalo represents the deep inseparability of food and medicine in Hawaiian tradition — properly cultivated and consumed food is itself preventive medicine.</p></div>
  </div>
  <div class="cv-plant-card">
    <div class="cv-plant-name">Kukui <span class="cv-plant-latin">Aleurites moluccana — Candlenut</span></div>
    <div class="cv-plant-body"><p>The kukui tree — now the official state tree of Hawaiʻi — was a complete pharmacy in itself. Nut oil was used for burns, chapped skin, and sunburn. Roasted kernels were used as a laxative. The sap from the bark treated mouth sores and thrush. Ash of burned kukui nuts mixed with salt was applied to gum infections and toothaches. Kukui (light) also represented knowledge and enlightenment — leis made from kukui nuts were worn by aliʻi and hula dancers.</p></div>
  </div>
  <div class="cv-plant-card">
    <div class="cv-plant-name">Kī <span class="cv-plant-latin">Cordyline fruticosa — Ti Plant</span></div>
    <div class="cv-plant-body"><p>Kī (ti plant) held immense spiritual and medicinal power. The leaves were used to wrap hot stones in steam treatments — the original Hawaiian steam therapy. Kī was used in purification rituals, planted around homes for protection, and carried by healers during ceremonies. The spiritual and medicinal properties of kī were considered inseparable — plants used in healing were understood to carry mana, and that mana was activated through proper prayer and protocol.</p></div>
  </div>
  <div class="cv-plant-card">
    <div class="cv-plant-name">Māmaki <span class="cv-plant-latin">Pipturus albidus</span></div>
    <div class="cv-plant-body"><p>Māmaki is one of Hawaiʻi's most beloved native plants and one of the few endemic plants widely used medicinally. As a tea, māmaki leaves were consumed to support overall health, strengthen the immune system, and aid recovery from illness. It was used for high blood pressure, liver conditions, and as a general tonic. Modern research has identified polyphenols, chlorogenic acid, and rutin in māmaki — compounds associated with antioxidant, anti-inflammatory, and cardioprotective effects.</p></div>
  </div>
  <div class="cv-plant-card">
    <div class="cv-plant-name">ʻAwa <span class="cv-plant-latin">Piper methysticum — Kava</span></div>
    <div class="cv-plant-body"><p>ʻAwa (kava) was one of the most significant ceremonially and medicinally important plants brought by Polynesian voyagers. Used across the Pacific for thousands of years, ʻawa was consumed in ritual ceremonies to open communication with ancestral spirits. Medicinally, it functioned as a powerful anxiolytic and muscle relaxant — used to ease pain, calm anxiety, and treat insomnia. The kavalactones in kava are now confirmed by modern science to have sedative, anxiolytic, and analgesic properties.</p></div>
  </div>
  <div class="cv-plant-card">
    <div class="cv-plant-name">ʻUhaloa <span class="cv-plant-latin">Waltheria indica</span></div>
    <div class="cv-plant-body"><p>ʻUhaloa was one of the primary respiratory plants in the Hawaiian pharmacopoeia. The root and bark were chewed or brewed into preparations for sore throats, coughs, and respiratory infections. It was considered one of the most reliable treatments for throat conditions. The plant demonstrates the remarkable specificity of Hawaiian botanical knowledge — healers understood that different preparations of ʻuhaloa worked differently depending on whether the condition was in the upper or lower respiratory tract.</p></div>
  </div>
</div>

<h4>Kapu and the Ethics of Healing</h4>
<p>The kapu system — often misrepresented as merely a set of restrictions — was in reality a sophisticated framework for maintaining balance (<em>pono</em>) between human activity and the natural and spiritual worlds. In the context of laʻau lapaʻau, kapu governed:</p>
<ul>
<li><strong>Harvesting protocols:</strong> Plants were gathered at specific times, in specific ways, with prayers offered before and after. Taking more than needed was forbidden. The first of a harvest was often returned as an offering.</li>
<li><strong>Gender protocols:</strong> Some plants and preparations were specific to women's medicine, others to men's.</li>
<li><strong>Preparation environments:</strong> The space where medicine was prepared was considered sacred. Certain activities and presences were restricted during preparation.</li>
<li><strong>The healer's conduct:</strong> The kahuna lapaʻau maintained personal purity — physical, emotional, spiritual — as a prerequisite for effective healing. A healer in conflict or imbalance could not effectively channel the healing mana of plants.</li>
</ul>

<h4>Pule — Prayer as Medicine</h4>
<p>No preparation of laʻau lapaʻau was complete without <strong>pule</strong> (prayer). The pule was not decoration on top of the medicine — it was understood to be integral to activating the plant's healing properties. Plants held <em>mana</em> — spiritual power — and that mana was accessed and directed through the proper prayers, spoken by a qualified kahuna who had earned the right to call upon those forces.</p>
<p>Specific pule existed for specific plants and conditions. The healer also prayed with and for the patient, addressing not just the physical symptoms but the spiritual and relational conditions that might have opened the person to illness. Hawaiian healing understood that illness was often a symptom of a disrupted relationship — with family, with land, with the divine — and that lasting healing required addressing all levels simultaneously.</p>

<h4>The Modern Revival</h4>
<p>The Hawaiian cultural renaissance of the 1970s brought renewed attention to laʻau lapaʻau. Efforts to document, preserve, and revive traditional healing knowledge have been led by organizations including <strong>Papa Ola Lōkahi</strong> (the Native Hawaiian Health Care consortium), the University of Hawaiʻi's ethnobotany and Hawaiian Studies programs, and individual kahuna who maintained the tradition through generations of suppression.</p>

<callout>Laʻau lapaʻau reveals a principle at the heart of Kānaka Maoli knowledge: that the land — the <em>ʻāina</em> — provides everything needed for human health and flourishing. The plants are not resources to be extracted but relatives to be respected. The healer is not separate from the land but its student and steward. This is not a metaphor. It is the operating system of an entire civilization.</callout>

<reflect>
How does the integration of pule, protocol, and botanical knowledge in laʻau lapaʻau challenge modern distinctions between medicine and spirituality?
What is the significance of a healing tradition that requires the healer to maintain personal purity and balance as a prerequisite for effective treatment?
How might healthcare change if it operated from the premise that illness is often a symptom of disrupted relationship — with family, land, or the divine?
</reflect>
`
            }
          ]
        }

      ] // end kanaka modules
    }
);