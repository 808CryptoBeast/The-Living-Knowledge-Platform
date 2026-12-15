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

<section class="kumu-section kumu-reveal">
  <h4>The sixteen wā</h4>
  <p class="kumu-section__intro">Each wā has its own writing. Begin wherever you like.</p>
  <ul>
    <li><a href="#km-wa-01">Wā 1 — Wā o ke Koʻa: Pō and Foundational Marine Emergence</a></li>
    <li><a href="#km-wa-02">Wā 2 — Wā o nā Mea o ke Kai: Sea Multiplicity</a></li>
    <li><a href="#km-wa-03">Wā 3 — Wā o nā Mea Lele: Insects, Birds, and the Flying World</a></li>
    <li><a href="#km-wa-04">Wā 4 — Wā o nā Mea Kolo: Small and Transitional Forms</a></li>
    <li><a href="#km-wa-05">Wā 5 — Wā o ka Puaʻa: Pigs and Human Social Diversity</a></li>
    <li><a href="#km-wa-06">Wā 6 — Wā o ka ʻIole: Chiefly Lines, Cultivation, and Rats</a></li>
    <li><a href="#km-wa-07">Wā 7 — Wā o ka ʻĪlio: Dogs, Bats, and Sacred Dread</a></li>
    <li><a href="#km-wa-08">Wā 8 — Wā o Laʻilaʻi: Human Emergence</a></li>
    <li><a href="#km-wa-09">Wā 9 — Wā o ka Huli i ke Ao: Turning Toward Light</a></li>
    <li><a href="#km-wa-10">Wā 10 — Wā o nā Kūpuna Akua: Ancestral Divine Genealogies</a></li>
    <li><a href="#km-wa-11">Wā 11 — Wā o nā Hanauna Kiʻekiʻe: High Genealogical Lines</a></li>
    <li><a href="#km-wa-12">Wā 12 — Wā o nā Pili Aliʻi: Chiefly Relational Lines</a></li>
    <li><a href="#km-wa-13">Wā 13 — Wā o ka Hānau Moʻokūʻauhau: Human Genealogical Emergence</a></li>
    <li><a href="#km-wa-14">Wā 14 — Wā o ka Hoʻonui Hanauna: Expansion of Descendant Lines</a></li>
    <li><a href="#km-wa-15">Wā 15 — Wā o ke Kauoha a me ke Kuleana: Charge and Responsibility</a></li>
    <li><a href="#km-wa-16">Wā 16 — Wā o ke Ao Kanaka: Human Realm in Light</a></li>
  </ul>
</section>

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
              title:    'Wā 1 — Wā o ke Koʻa: Pō and Foundational Marine Emergence',
              readTime: '20 min',
              image:    'assets/images/kumulipo/wa-1.png',
              content: `
<section class="kumu-hero kumu-reveal">
  <p class="kumu-hero__eyebrow">Kumulipo · Ka Wā Akahi · Lines 1–122</p>
  <h2 class="kumu-hero__title">Wā 1 — The Night That Gives Birth</h2>
  <p class="kumu-hero__subtitle">Wā o ke Koʻa · Pō and the first life of the sea</p>
  <p class="kumu-hero__lead">The first wā moves from heat and darkness to a reef, from the reef to the streams, and from the sea onto the land. By its end the world is full of living things. There are no people yet, and it is still night.</p>
</section>

<facts>122::Lines in this wā|13::Sea beings, each guarded by a land being|0::People: “the god enters, man can not enter”|Po—no::Its last word: still it is night</facts>

<section class="kumu-section kumu-reveal">
  <h4>The chant</h4>
  <p class="kumu-section__intro">The whole of Wā 1 is here, Hawaiian with Beckwith’s English beneath each line. Read it first, or return to it as you go.</p>
  <details class="kumu-wa-whole" open>
  <summary>The whole of Wā 1 · lines 1–122 · Hawaiian with Beckwith’s English</summary>
  <div class="kumu-wa-full-chant" data-kumulipo-wa-lines="1">
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0001</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O ke au i kahuli wela ka honua</p><p class="kumu-wa-line-pair__english">At the time when the earth became hot</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0002</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O ke au i kahuli lole ka lani</p><p class="kumu-wa-line-pair__english">At the time when the heavens turned about</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0003</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O ke au i kukaʻiaka ka la</p><p class="kumu-wa-line-pair__english">At the time when the sun was darkened</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0004</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">E hoʻomalamalama i ka malama</p><p class="kumu-wa-line-pair__english">To cause the moon to shine</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0005</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O ke au o Makaliʻi ka po</p><p class="kumu-wa-line-pair__english">The time of the rise of the Pleiades</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0006</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O ka walewale hoʻokumu honua ia</p><p class="kumu-wa-line-pair__english">The slime, this was the source of the earth</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0007</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O ke kumu o ka lipo, i lipo ai</p><p class="kumu-wa-line-pair__english">The source of the darkness that made darkness</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0008</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O ke kumu o ka Po, i po ai</p><p class="kumu-wa-line-pair__english">The source of the night that made night</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0009</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O ka lipolipo, o ka lipolipo</p><p class="kumu-wa-line-pair__english">The intense darkness, the deep darkness</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0010</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O ka lipo o ka la, o ka lipo o ka po</p><p class="kumu-wa-line-pair__english">Darkness of the sun, darkness of the night</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0011</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Po wale ho--ʻi</p><p class="kumu-wa-line-pair__english">Nothing but night</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0012</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka po</p><p class="kumu-wa-line-pair__english">The night gave birth</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0013</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau Kumulipo i ka po, he kane</p><p class="kumu-wa-line-pair__english">Born was Kumulipo in the night, a male</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0014</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau Poʻele i ka po, he wahine</p><p class="kumu-wa-line-pair__english">Born was Poʻele in the night, a female</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0015</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka ʻUku-koʻakoʻa, hanau kana, he ʻAkoʻakoʻa, puka</p><p class="kumu-wa-line-pair__english">Born was the coral polyp, born was the coral, came forth</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0016</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ke Koʻe-enuhe ʻeli hoʻopuʻu honua</p><p class="kumu-wa-line-pair__english">Born was the grub that digs and heaps up the earth, came forth</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0017</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau kana, he Koʻe, puka</p><p class="kumu-wa-line-pair__english">Born was his [child] an earthworm, came forth</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0018</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Peʻa, ka Peʻapeʻa kana keiki puka</p><p class="kumu-wa-line-pair__english">Born was the starfish, his child the small starfish came forth</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0019</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Weli, he Weliweli kana keiki, puka</p><p class="kumu-wa-line-pair__english">Born was the sea cucumber, his child the small sea cucumber came forth</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0020</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka ʻIna, ka ʻIna</p><p class="kumu-wa-line-pair__english">Born was the sea urchin, the sea urchin [tribe]</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0021</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau kana, he Halula, puka</p><p class="kumu-wa-line-pair__english">Born was the short-spiked sea urchin, came forth</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0022</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Hawaʻe, o ka Wana-ku kana keiki, puka</p><p class="kumu-wa-line-pair__english">Born was the smooth sea urchin, his child the long-spiked came forth</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0023</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Haʻukeʻuke, o ka ʻUhalula kana keiki, puka</p><p class="kumu-wa-line-pair__english">Born was the ring-shaped sea urchin, his child the thin-spiked came forth</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0024</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Piʻoe, o ka Pipi kana keiki, puka</p><p class="kumu-wa-line-pair__english">Born was the barnacle, his child the pearl oyster came forth</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0025</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Papaua, o ka ʻOlepe kana keiki, puka</p><p class="kumu-wa-line-pair__english">Born was the mother-of-pearl, his child the oyster came forth</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0026</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Nahawele, o ka Unauna kana keiki, puka</p><p class="kumu-wa-line-pair__english">Born was the mussel, his child the hermit crab came forth</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0027</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Makaiauli, o ka ʻOpihi kana keiki, puka</p><p class="kumu-wa-line-pair__english">Born was the big limpet, his child the small limpet came forth</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0028</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Leho, o ka Puleholeho kana keiki, puka</p><p class="kumu-wa-line-pair__english">Born was the cowry, his child the small cowry came forth</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0029</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Naka, o ke Kupekala kana keiki, puka</p><p class="kumu-wa-line-pair__english">Born was the naka shellfish, the rock oyster his child came forth</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0030</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Makaloa, o ka Pupuʻawa kana keiki, puka</p><p class="kumu-wa-line-pair__english">Born was the drupa shellfish, his child the bitter white shell fish came forth</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0031</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka ʻOle, o ka ʻOleʻole kana keiki, puka</p><p class="kumu-wa-line-pair__english">Born was the conch shell, his child the small conch shell came forth</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0032</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Pipipi, o ke Kupeʻe kana keiki, puka</p><p class="kumu-wa-line-pair__english">Born was the nerita shellfish, the sand-burrowing shellfish his child came forth</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0033</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Wi, o ke Kiki kana keiki, puka</p><p class="kumu-wa-line-pair__english">Born was the fresh water shellfish, his child the small fresh water shellfish came forth</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0034</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau kane ia Waiʻololi, o ka wahine ia Waiʻolola</p><p class="kumu-wa-line-pair__english">Born was man for the narrow stream, the woman for the broad stream</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0035</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Ekaha noho i kai</p><p class="kumu-wa-line-pair__english">Born was the Ekaha moss living in the sea</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0036</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Kiaʻi ia e ka Ekahakaha noho i uka</p><p class="kumu-wa-line-pair__english">Guarded by the Ekahakaha fern living on land</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0037</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He po uheʻe i ka wawa</p><p class="kumu-wa-line-pair__english">Darkness slips into light</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0038</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He nuku, he wai ka ʻai a ka laʻau</p><p class="kumu-wa-line-pair__english">Earth and water are the food of the plant</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0039</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O ke Akua ke komo, ʻaʻoe komo kanaka</p><p class="kumu-wa-line-pair__english">The god enters, man can not enter</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0040</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O kane ia Waiʻololi, o ka wahine ia Waiʻolola</p><p class="kumu-wa-line-pair__english">Man for the narrow stream, woman for the broad stream</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0041</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka ʻAkiʻaki noho i kai</p><p class="kumu-wa-line-pair__english">Born was the tough seagrass living in the sea</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0042</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Kiaʻi ia e ka Manienie-ʻakiʻaki noho i uka</p><p class="kumu-wa-line-pair__english">Guarded by the tough landgrass living on land</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0043</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He po uheʻe i ka wawa</p><p class="kumu-wa-line-pair__english">Darkness slips into light</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0044</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He nuku, he wai ka ʻai a ka laʻau</p><p class="kumu-wa-line-pair__english">Earth and water are the food of the plant</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0045</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O ke Akua ke komo, ʻaʻoe komo kanaka</p><p class="kumu-wa-line-pair__english">The god enters, man can not enter</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0046</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O kane ia Waiʻololi, o ka wahine ia Waiʻolola</p><p class="kumu-wa-line-pair__english">Man for the narrow stream, woman for the broad stream</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0047</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka ʻAʻalaʻula noho i kai</p><p class="kumu-wa-line-pair__english">Born was the ʻAlaʻala moss living in the sea</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0048</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Kiaʻi ia e ka ʻAlaʻala-wai-nui noho i uka</p><p class="kumu-wa-line-pair__english">Guarded by the ʻAlaʻala mint living on land</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0049</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He po uheʻe i ka wawa</p><p class="kumu-wa-line-pair__english">Darkness slips into light</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0050</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He nuku, he wai ka ʻai a ka laʻau</p><p class="kumu-wa-line-pair__english">Earth and water are the food of the plant</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0051</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O ke Akua ke komo, ʻaʻoe komo kanaka</p><p class="kumu-wa-line-pair__english">The god enters, man can not enter</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0052</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O kane ia Waiʻololi, o ka wahine ia Waiʻolola</p><p class="kumu-wa-line-pair__english">Man for the narrow stream, woman for the broad stream</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0053</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Manauea noho i kai</p><p class="kumu-wa-line-pair__english">Born was the Manauea moss living in the sea</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0054</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Kiaʻi ia e ke Kalo-manauea noho i uka</p><p class="kumu-wa-line-pair__english">Guarded by the Manauea taro plant living on land</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0055</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He po uheʻe i ka wawa</p><p class="kumu-wa-line-pair__english">Darkness slips into light</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0056</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He nuku, he wai ka ʻai a ka laʻau</p><p class="kumu-wa-line-pair__english">Earth and water are the food of the plant</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0057</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O ke Akua ke komo, ʻaʻoe komo kanaka</p><p class="kumu-wa-line-pair__english">The god enters, man can not enter</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0058</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O kane, ia Waiʻololi, o ka wahine ia Waiʻolola</p><p class="kumu-wa-line-pair__english">Man for the narrow stream, woman for the broad stream</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0059</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ke Koʻeleʻele noho i kai</p><p class="kumu-wa-line-pair__english">Born was the Koʻele seaweed living in the sea</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0060</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Kiaʻi ia e ke ko Punapuna, ko ʻeleʻele, noho i uka</p><p class="kumu-wa-line-pair__english">Guarded by the long-jointed sugarcane, the ko ʻeleʻele, living on land</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0061</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He po uheʻe i ka wawa</p><p class="kumu-wa-line-pair__english">Darkness slips into light</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0062</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He nuku, he wai ka ʻai a ka laʻau</p><p class="kumu-wa-line-pair__english">Earth and water are the food of the plant</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0063</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O ke Akua ke komo, ʻaʻoe komo kanaka</p><p class="kumu-wa-line-pair__english">The god enters, man can not enter</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0064</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O kane ia Waiʻololi, o ka wahine ia Waiʻolola</p><p class="kumu-wa-line-pair__english">Man for the narrow stream, woman for the broad stream</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0065</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Puaki noho i kai</p><p class="kumu-wa-line-pair__english">Born was the Puaki seaweed living in the sea</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0066</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Kiaʻi ia e ka Lauaki noho i uka</p><p class="kumu-wa-line-pair__english">Guarded by the Akiaki rush living on land</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0067</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He po uheʻe i ka wawa</p><p class="kumu-wa-line-pair__english">Darkness slips into light</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0068</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He nuku, he wai ka ʻai a ka laʻau</p><p class="kumu-wa-line-pair__english">Earth and water are the food of the plant</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0069</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O ke Akua ke komo, ʻaʻoe komo kanaka</p><p class="kumu-wa-line-pair__english">The god enters, man can not enter</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0070</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O kane ia Waiʻololi, o ka wahine ia Waiʻolola</p><p class="kumu-wa-line-pair__english">Man for the narrow stream, woman for the broad stream</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0071</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Kakalamoa noho i kai</p><p class="kumu-wa-line-pair__english">Born was the Kakalamoa living in the sea</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0072</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Kiaʻi ia e ka Moamoa noho i uka</p><p class="kumu-wa-line-pair__english">Guarded by the moamoa plant living on land</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0073</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He po uheʻe i ka wawa</p><p class="kumu-wa-line-pair__english">Darkness slips into light</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0074</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He nuku, he wai ka ʻai a ka laʻau</p><p class="kumu-wa-line-pair__english">Earth and water are the food of the plant</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0075</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O ke Akua ke komo, ʻaʻoe komo kanaka</p><p class="kumu-wa-line-pair__english">The god enters, man can not enter</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0076</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O kane ia Waiʻololi, o ka wahine ia Waiʻolola</p><p class="kumu-wa-line-pair__english">Man for the narrow stream, woman for the broad stream</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0077</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka limu Kele noho i kai</p><p class="kumu-wa-line-pair__english">Born was the Kele seaweed living in the sea</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0078</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Kiaʻi ia e ka Ekele noho i uka</p><p class="kumu-wa-line-pair__english">Guarded by the Ekele plant living on land</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0079</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He po uheʻe i ka wawa</p><p class="kumu-wa-line-pair__english">Darkness slips into light</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0080</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He nuku, he wai ka ʻai a ka laʻau</p><p class="kumu-wa-line-pair__english">Earth and water are the food of the plant</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0081</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O ke Akua ke komo, ʻaʻoe komo kanaka</p><p class="kumu-wa-line-pair__english">The god enters, man can not enter</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0082</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O kane ia Waiʻololi, o ka wahine ia Waiʻolola</p><p class="kumu-wa-line-pair__english">Man for the narrow stream, woman for the broad stream</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0083</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka limu Kala noho i kai</p><p class="kumu-wa-line-pair__english">Born was the Kala seaweed living in the sea</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0084</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Kiaʻi ia e ka ʻAkala noho i uka</p><p class="kumu-wa-line-pair__english">Guarded by the ʻAkala vine living on land</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0085</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He po uheʻe i ka wawa</p><p class="kumu-wa-line-pair__english">Darkness slips into light</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0086</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He nuku, he wai ka ʻai a ka laʻau</p><p class="kumu-wa-line-pair__english">Earth and water are the food of the plant</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0087</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O ke Akua ke komo, ʻaʻoe komo kanaka</p><p class="kumu-wa-line-pair__english">The god enters, man can not enter</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0088</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O kane ia Waiʻololi, o ka wahine ia Waiʻolola</p><p class="kumu-wa-line-pair__english">Man for the narrow stream, woman for the broad stream</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0089</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Lipuʻupuʻu noho i kai</p><p class="kumu-wa-line-pair__english">Born was the Lipuʻupuʻu living in the sea</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0090</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Kiaʻi ia e ka Lipuʻu, noho i uka</p><p class="kumu-wa-line-pair__english">Guarded by the Lipuʻu living on land</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0091</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He po uheʻe i ka wawa</p><p class="kumu-wa-line-pair__english">Darkness slips into light</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0092</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He nuku, he wai ka ʻai a ka laʻau</p><p class="kumu-wa-line-pair__english">Earth and water are the food of the plant</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0093</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O ke Akua ke komo, ʻaʻoe komo kanaka</p><p class="kumu-wa-line-pair__english">The god enters, man can not enter</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0094</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O kane ia Waiʻololi, o ka wahine ia Waiʻolola</p><p class="kumu-wa-line-pair__english">Man for the narrow stream, woman for the broad stream</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0095</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Loloa, noho i kai</p><p class="kumu-wa-line-pair__english">Born was the Long-one living at sea</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0096</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Kiaʻi ia e ka Kalamaloloa, noho i uka</p><p class="kumu-wa-line-pair__english">Guarded by the Long-torch living on land</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0097</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He po uheʻe i ka wawa</p><p class="kumu-wa-line-pair__english">Darkness slips into light</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0098</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He nuku, he wai ka ʻai a ka laʻau</p><p class="kumu-wa-line-pair__english">Earth and water are the food of the plant</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0099</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O ke Akua ke komo, ʻaʻoe komo kanaka</p><p class="kumu-wa-line-pair__english">The god enters, man can not enter</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0100</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O kane ia Waiʻololi, o ka wahine ia Waiʻolola</p><p class="kumu-wa-line-pair__english">Man for the narrow stream, woman for the broad stream</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0101</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Ne, noho i kai</p><p class="kumu-wa-line-pair__english">Born was the Ne seaweed living in the sea</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0102</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Kiaʻi ia e ka Neneleau noho i uka</p><p class="kumu-wa-line-pair__english">Guarded by the Neneleau [sumach] living on land</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0103</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He po uheʻe i ka wawa</p><p class="kumu-wa-line-pair__english">Darkness slips into light</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0104</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He nuku, he wai ka ʻai a ka laʻau</p><p class="kumu-wa-line-pair__english">Earth and water are the food of the plant</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0105</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O ke Akua ke komo, ʻaʻoe komo kanaka</p><p class="kumu-wa-line-pair__english">The god enters, man can not enter</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0106</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O kane ia Waiʻololi, o ka wahine ia Waiʻolola</p><p class="kumu-wa-line-pair__english">Man for the narrow stream, woman for the broad stream</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0107</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Huluwaena, noho i kai</p><p class="kumu-wa-line-pair__english">Born was the hairy seaweed living in the sea</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0108</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Kiaʻi ia e ka Huluhulu-ʻieʻie noho i uka</p><p class="kumu-wa-line-pair__english">Guarded by the hairy pandanus vine living on land</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0109</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He po uheʻe i ka wawa</p><p class="kumu-wa-line-pair__english">Darkness slips into light</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0110</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He nuku, he wai ka ʻai a ka laʻau</p><p class="kumu-wa-line-pair__english">Earth and water are the food of the plant</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0111</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O ke Akua ke komo, ʻaʻoe komo kanaka</p><p class="kumu-wa-line-pair__english">The god enters, man can not enter</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0112</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O ke kane huawai, Akua kena</p><p class="kumu-wa-line-pair__english">The man with the water gourd, he is a god</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0113</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O kalina a ka wai i hoʻoulu ai</p><p class="kumu-wa-line-pair__english">Water that causes the withered vine to flourish</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0114</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O ka huli hoʻokawowo honua</p><p class="kumu-wa-line-pair__english">Causes the plant top to develop freely</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0115</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O paia [ʻa] i ke auau ka manawa</p><p class="kumu-wa-line-pair__english">Multiplying in the passing time</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0116</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O heʻe au loloa ka po</p><p class="kumu-wa-line-pair__english">The long night slips along</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0117</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O piha, o pihapiha</p><p class="kumu-wa-line-pair__english">Fruitful, very fruitful</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0118</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O piha-u, o piha-a</p><p class="kumu-wa-line-pair__english">Spreading here, spreading there</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0119</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O piha-e, o piha-o</p><p class="kumu-wa-line-pair__english">Spreading this way, spreading that way</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0120</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O ke koʻo honua paʻa ka lani</p><p class="kumu-wa-line-pair__english">Propping up earth, holding up the sky</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0121</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O lewa ke au, ia Kumulipo ka po</p><p class="kumu-wa-line-pair__english">The time passes, this night of Kumulipo</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0122</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Po--no</p><p class="kumu-wa-line-pair__english">Still it is night</p></div></article>
  </div>
</details>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Four movements</h4>
  <p>Wā 1 has a clear shape, and it is worth seeing whole before looking closer.</p>
  <ul>
    <li><strong>Lines 1–12, conditions.</strong> Heat, turning, slime, the source of darkness, deep night. Then <em>“Hanau ka po”</em>, the night gave birth (<src ref="beckwith-1951" at="lines 1–12">lines 1–12</src>).</li>
    <li><strong>Lines 13–33, the reef.</strong> Kumulipo and Poʻele, then the coral polyp, then starfish, sea cucumbers, sea urchins, oysters, limpets, cowries, conchs, each with its child (<src ref="beckwith-1951" at="lines 13–33">lines 13–33</src>).</li>
    <li><strong>Lines 34–111, sea and land.</strong> Thirteen times a being of the sea is born and a being of the land guards it, each time followed by the same refrain (<src ref="beckwith-1951" at="lines 34–111">lines 34–111</src>).</li>
    <li><strong>Lines 112–122, fullness.</strong> A god with a water gourd, growth spreading in every direction, earth propped up and sky held up, and the closing word: <em>“Po—no”</em>, still it is night (<src ref="beckwith-1951" at="lines 112–122">lines 112–122</src>).</li>
  </ul>
</section>

<section class="kumu-section kumu-reveal">
  <h4>From the reef to the stream</h4>
  <p>The reef list does not stay in the sea. Its last birth is <em>“Hanau ka Wi, o ke Kiki kana keiki, puka”</em>, born was the fresh water shellfish, his child the small fresh water shellfish came forth (<src ref="beckwith-1951" at="line 33">line 33</src>). The very next line turns to the streams themselves: <em>“Hanau kane ia Waiʻololi, o ka wahine ia Waiʻolola”</em>, born was man for the narrow stream, the woman for the broad stream (<src ref="beckwith-1951" at="line 34">line 34</src>).</p>
  <p>The chant has followed the water inland, from coral to the shellfish of fresh water, and from there to the shore and the uplands. Its movement is a movement through a landscape that anyone who has walked from reef to stream mouth to valley would recognise.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Thirteen guardians and a refrain</h4>
  <p>The longest part of Wā 1 is built from one pattern, repeated thirteen times. A sea being is born, <em>“noho i kai”</em>, living in the sea. A land being guards it, <em>“noho i uka”</em>, living on land. Then the same five lines return.</p>
  <chant lang="ʻŌlelo Hawaiʻi" title="Lines 41–46">
Hanau ka ʻAkiʻaki noho i kai
Kiaʻi ia e ka Manienie-ʻakiʻaki noho i uka
He po uheʻe i ka wawa
He nuku, he wai ka ʻai a ka laʻau
O ke Akua ke komo, ʻaʻoe komo kanaka
O kane ia Waiʻololi, o ka wahine ia Waiʻolola
  </chant>
  <primary-source cite="Martha Warren Beckwith, translation, The Kumulipo (1951), lines 41–46">
Born was the tough seagrass living in the sea
Guarded by the tough landgrass living on land
Darkness slips into light
Earth and water are the food of the plant
The god enters, man can not enter
Man for the narrow stream, woman for the broad stream
  </primary-source>
  <p>Listen to the names. Again and again the land guardian’s name echoes the sea being’s: the <em>Kele</em> seaweed and the <em>Ekele</em> plant (<src ref="beckwith-1951" at="lines 77–78">lines 77–78</src>), the <em>Kala</em> seaweed and the <em>ʻAkala</em> vine (<src ref="beckwith-1951" at="lines 83–84">lines 83–84</src>), the <em>Lipuʻupuʻu</em> and the <em>Lipuʻu</em> (<src ref="beckwith-1951" at="lines 89–90">lines 89–90</src>), the hairy seaweed <em>Huluwaena</em> and the hairy pandanus vine <em>Huluhulu-ʻieʻie</em> (<src ref="beckwith-1951" at="lines 107–108">lines 107–108</src>). The kinship is carried in sound. Whatever else these pairs mean, they can be heard as relatives.</p>
  <p>The refrain makes three statements every time. <em>“Darkness slips into light”</em> is Beckwith’s English for <em>“He po uheʻe i ka wawa”</em>; it says that even here, in the first wā, night is already moving. <em>“Earth and water are the food of the plant”</em> is a plain, accurate observation: plants live from soil and water. And <em>“The god enters, man can not enter”</em> marks where we are in the genealogy. The world is already full, already paired, already fed, and people have not yet been born into it.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>What biology adds, and where it differs</h4>
  <p><span class="kumu-tier kumu-tier--established">Established</span> Reef-building corals live in partnership with single-celled algae inside their own tissues; the algae make food from sunlight and the coral gives them shelter. The first living creature the chant names is, in modern biology, a partnership.</p>
  <p><span class="kumu-tier kumu-tier--established">Established</span> Land plants descend from green algae that lived in water. In that sense there is a real line of descent between some water plants and the plants of the land.</p>
  <p><span class="kumu-tier kumu-tier--comparison">Comparison</span> That makes the guardian pairs a striking place for conversation. But the pairs are not a botanical claim. Many of the seaweeds named in the chant belong to groups, such as the red and brown seaweeds, that are only distantly related to land plants. The chant pairs beings by name, by place and by mutual care, not by lineage. Its claim is that sea and land belong to each other, and that claim stands on its own.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Fullness, and still night</h4>
  <chant lang="ʻŌlelo Hawaiʻi" title="Lines 116–122">
O heʻe au loloa ka po
O piha, o pihapiha
O piha-u, o piha-a
O piha-e, o piha-o
O ke koʻo honua paʻa ka lani
O lewa ke au, ia Kumulipo ka po
Po—no
  </chant>
  <primary-source cite="Martha Warren Beckwith, translation, The Kumulipo (1951), lines 116–122">
The long night slips along
Fruitful, very fruitful
Spreading here, spreading there
Spreading this way, spreading that way
Propping up earth, holding up the sky
The time passes, this night of Kumulipo
Still it is night
  </primary-source>
  <p>The wā ends in abundance: <em>piha</em>, full, repeated and turned in every direction. Just before this a god appears, <em>“O ke kane huawai, Akua kena”</em>, the man with the water gourd, he is a god, with water that makes the withered vine flourish (<src ref="beckwith-1951" at="lines 112–113">lines 112–113</src>). Beckwith’s English does not name him, and neither does this writing.</p>
  <p>Then the chant does something quiet and remarkable. After all this life, it does not announce light. It says the time passes, this night of Kumulipo, and then: still it is night. Fullness does not require day. The first wā teaches that a world can be complete, fed and related while the night continues.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Where this leads</h4>
  <p>The night continues into <a href="#km-wa-02">Wā 2</a>, where two nights, Pō-uliuli and Pō-wehiwehi, become parents of the fish. For the whole chant, its sixteen wā and its readings alongside cosmology and evolution, return to <a href="#km-kumulipo">the Kumulipo</a>.</p>
  <p class="cv-source-note">Hawaiian text and English from <src ref="beckwith-1951" at="lines 1–122">Beckwith’s 1951 edition</src>, read through David Stampe’s interlinear. Line 81 is blank in the interlinear; it is given here as the refrain line that the pattern requires.</p>
</section>

<reflect title="Questions to sit with">
Thirteen times the chant pairs a being of the sea with a guardian on land. What would it mean to see a shoreline as a line of guardians rather than a boundary?
The refrain says “the god enters, man can not enter.” What is the world like before people, and what does it ask of the people who arrive later?
The wā ends full of life and still in night. Where in your own experience has fullness come before clarity?
</reflect>
`
            },
            {
              id:       'km-wa-02',
              num:      'KM·W02',
              title:    'Wā 2 — Wā o nā Mea o ke Kai: Sea Multiplicity',
              readTime: '20 min',
              image:    'assets/images/kumulipo/wa-2.png',
              content: `
<section class="kumu-hero kumu-reveal">
  <p class="kumu-hero__eyebrow">Kumulipo · Ka Wā Elua · Lines 123–272</p>
  <h2 class="kumu-hero__title">Wā 2 — Two Nights and the Swimming Ones</h2>
  <p class="kumu-hero__subtitle">Wā o nā Mea o ke Kai · the fish, and their guardians on land</p>
  <p class="kumu-hero__lead">The second wā is born from two nights, one male and one female. From them come the fish, named in pairs, “in the sea there swimming.” Then the pattern of the first wā returns: each fish of the sea is guarded by a plant or tree of the land. It closes on a sea so full that the land disappears into it, and it is still night.</p>
</section>

<facts>150::Lines in this wā|29::Lines that end “i ke kai la holo”|15::Fish, each guarded by a being of the land|Po—no::Its last word: still it is night</facts>

<section class="kumu-section kumu-reveal">
  <h4>The chant</h4>
  <p class="kumu-section__intro">The whole of Wā 2, Hawaiian with Beckwith’s English beneath each line.</p>
  <details class="kumu-wa-whole" open>
  <summary>The whole of Wā 2 · lines 123–272 · Hawaiian with Beckwith’s English</summary>
  <div class="kumu-wa-full-chant" data-kumulipo-wa-lines="2">
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0123</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau kama a ka Powehiwehi</p><p class="kumu-wa-line-pair__english">Born is a child to Po-wehiwehi</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0124</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hoʻoleilei ka lana a ka Pouliuli</p><p class="kumu-wa-line-pair__english">Cradled in the arms of Po-uliuli[?]</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0125</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O Mahiuma, o Maʻapuia</p><p class="kumu-wa-line-pair__english">A wrestler, a pusher [?]</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0126</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O noho i ka ʻaina o Pohomiluamea</p><p class="kumu-wa-line-pair__english">Dweller in the land of Poho-mi-luamea</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0127</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Kukala mai ka Haipu-aalamea</p><p class="kumu-wa-line-pair__english">The sacred scent from the gourd stem proclaims [itself]</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0128</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O naha wilu ke au o Uliuli</p><p class="kumu-wa-line-pair__english">The stench breaks forth in the time of infancy</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0129</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O hoʻohewahewa a kumalamala</p><p class="kumu-wa-line-pair__english">He is doubtful and stands swelling</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0130</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O pohouli a pohoʻeleʻele</p><p class="kumu-wa-line-pair__english">He crooks himself and straddles</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0131</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O na wai ehiku e lana wale</p><p class="kumu-wa-line-pair__english">The seven waters just float</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0132</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau kama a hilu, a holo</p><p class="kumu-wa-line-pair__english">Born is the child of the hilu fish and swims</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0133</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O ka hilu ia pewa Iala kau</p><p class="kumu-wa-line-pair__english">The hilu fish rests with spreading tail-fin</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0134</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O kau[l]ana a Pouliuli</p><p class="kumu-wa-line-pair__english">A child of renown for Po-uliuli</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0135</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O kuemiemi a Powehiwehi</p><p class="kumu-wa-line-pair__english">A little one for Po-wehiwehi</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0136</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O Pouliuli ke kane</p><p class="kumu-wa-line-pair__english">Po-uliuli the male</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0137</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O Powehiwehi ka wahine</p><p class="kumu-wa-line-pair__english">Po-wehiwehi the female</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0138</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka iʻa, hanau ka Naiʻa i ke kai la holo</p><p class="kumu-wa-line-pair__english">Born is the lʻa [fish], born the Naiʻa [porpoise] in the sea there swimming</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0139</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Mano, hanau ka Moano, i ke kai la holo,</p><p class="kumu-wa-line-pair__english">Born is the Mano [shark], born the Moano [goatfish] in the sea there swimming</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0140</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Mau, hanau ka Maumau i ke kai la holo</p><p class="kumu-wa-line-pair__english">Born is the Mau, born the Maumau in the sea there swimming</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0141</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Nana, hanau ka Mana i ke kai la holo</p><p class="kumu-wa-line-pair__english">Born is the Nana, born the Mana fish in the sea there swimming</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0142</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Nake, hanau ka Make i ke kai la holo</p><p class="kumu-wa-line-pair__english">Born is the Nake, born the Make in the sea there swimming</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0143</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Napa, hanau ka Nala i ke kai la holo</p><p class="kumu-wa-line-pair__english">Born is the Napa, born the Nala in the sea there swimming</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0144</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Pala, hanau ke Kala i ke kai la holo</p><p class="kumu-wa-line-pair__english">Born is the Pala, born the Kala [sturgeon ?] in the sea there swimming</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0145</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Paka, hanau ka Papa i ke kai la holo</p><p class="kumu-wa-line-pair__english">Born is the Paka eel, born is the Papa [crab] in die sea there swimming</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0146</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ke Kalakala, hanau ka Huluhulu i ke kai la holo</p><p class="kumu-wa-line-pair__english">Born is the Kalakala, born the Huluhulu [sea slug] in the sea there swimming</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0147</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Halahala, hanau ka Palapala i ke kai la holo</p><p class="kumu-wa-line-pair__english">Born is the Halahala, born the Palapala in the sea there swimming</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0148</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Peʻa, hanau ka Lupe i ke kai la holo</p><p class="kumu-wa-line-pair__english">Born is the Peʻa [octopus], born is the Lupe [sting ray] in the sea there swimming</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0149</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ke Ao, hanau ke Awa i ke kai la holo</p><p class="kumu-wa-line-pair__english">Born is the Ao, born is the ʻAwa [milkfish] in the sea there swimming</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0150</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ke Aku, hanau ke ʻAhi i ke kai la holo,</p><p class="kumu-wa-line-pair__english">Born is the Aku [bonito], born the Ahi [albacore] in the sea there swimming</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0151</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Opelu, hanau ke Akule i ke kai la holo</p><p class="kumu-wa-line-pair__english">Born is the Opelu [mackerel], born the Akule fish in the sea there swimming</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0152</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka ʻAmaʻama, hanau ka ʻAnae i ke kai la holo</p><p class="kumu-wa-line-pair__english">Born is the ʻAmaʻama [mullet], born the ʻAnae [adult mullet] in the sea there swimming</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0153</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Ehu, hanau ka Nehu i ke kai la holo</p><p class="kumu-wa-line-pair__english">Born is the Ehu, born the Nehu fish in the sea there swimming</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0154</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka ʻIao, hanau ka ʻAoʻao i ke kai la holo</p><p class="kumu-wa-line-pair__english">Born is the ʻIno, born the ʻAoʻao in the sea there swimming</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0155</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka ʻOno, hanau ke Omo i ke kai la holo</p><p class="kumu-wa-line-pair__english">Born is the ʻOno fish, born the Omo in the sea there swimming</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0156</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Pahau, hanau ka Lauhau i ke kai la holo</p><p class="kumu-wa-line-pair__english">Born is the Pahau, born is the Lauhau in the sea there swimming</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0157</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Moi, hanau ka Loʻiloʻi i ke kai la holo</p><p class="kumu-wa-line-pair__english">Born is the Moi [threadfin], born the Loʻiloʻi in the sea there swimming</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0158</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Mao, hanau ka Maomao, i ke kai la holo</p><p class="kumu-wa-line-pair__english">Born is the Mao, born is the Maomao in the sea there swimming</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0159</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ke Kaku, hanau ke Aʻuaʻu i ke kai la holo</p><p class="kumu-wa-line-pair__english">Born is the Kaku, born the Aʻuaʻu in the sea there swimming</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0160</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ke Kupou, hanau ke Kupoupou i ke kai la holo</p><p class="kumu-wa-line-pair__english">Born is the Kupou, born the Kupouposu in the sea there swimming</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0161</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Weke, hanau ka Lele i ke kai la holo</p><p class="kumu-wa-line-pair__english">Born is the Weke [mackerel ? ], born the Lele in the sea there swimming</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0162</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Palani, hanau ka Nukumomi i ke kai la holo</p><p class="kumu-wa-line-pair__english">Born is the Palani [sturgeon], born the Nukumoni [cavalla] in the sea there swimming</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0163</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Ulua, hanau ka Hahalua i ke kai la holo</p><p class="kumu-wa-line-pair__english">Born is the Ulua fish, born the Hahalua [devilfish] in the sea there swimming</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0164</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka ʻAoʻaonui, hanau ka Pakuʻikuʻi i ke kai la holo</p><p class="kumu-wa-line-pair__english">Born is the ʻAoʻaonui born the Pakuʻikuʻi fish in the sea there swimming</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0165</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Maʻiʻiʻi, hanau ka Alaʻihi i ke kai la holo</p><p class="kumu-wa-line-pair__english">Born is the Maʻiʻiʻi fish, born the Alaʻihi fish in the sea there swimming</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0166</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka ʻOʻo, hanau ka ʻAkilolo i ke kai la holo</p><p class="kumu-wa-line-pair__english">Born is the ʻOʻo, born the ʻAkilolo fish in the sea there swimming</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0167</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Nenue, noho i kai</p><p class="kumu-wa-line-pair__english">Born is the Nenue [pickerel] living in the sea</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0168</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Kiaʻi ia e ka Lauhue noho i uka</p><p class="kumu-wa-line-pair__english">Guarded by the Lauhue [gourd plant] living on land</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0169</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He po uheʻe i ka wawa</p><p class="kumu-wa-line-pair__english">Darkness slips into light</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0170</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He nuku, he kai ka ʻai a ka iʻa</p><p class="kumu-wa-line-pair__english">Earth and water are the food of the plant</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0171</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O ke Akua ke komo, ʻaʻoe komo kanaka</p><p class="kumu-wa-line-pair__english">The god enters, man can not enter</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0172</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O kane ia Waiʻololi, o ka wahine ia Waiʻolola</p><p class="kumu-wa-line-pair__english">Man for the narrow stream, woman for the broad stream</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0173</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Pahaha noho i kai</p><p class="kumu-wa-line-pair__english">Born is the Pahaha [young mullet] living in the sea</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0174</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Kiaʻi ia e ka Puhala noho i uka</p><p class="kumu-wa-line-pair__english">Guarded by the Puhala [pandanus] living on land</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0175</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He po uheʻe i ka wawa</p><p class="kumu-wa-line-pair__english">Darkness slips into light</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0176</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He nuku, he kai ka ʻai a ka iʻa</p><p class="kumu-wa-line-pair__english">Earth and water are the food of the plant</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0177</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O ke Akua ke komo, ʻaʻoe komo kanaka</p><p class="kumu-wa-line-pair__english">The god enters, man can not enter</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0178</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O kane ia Waiʻololi, o ka wahine ia Waiʻolola</p><p class="kumu-wa-line-pair__english">Man for the narrow stream, woman for the broad stream</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0179</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Pahau noho i kai</p><p class="kumu-wa-line-pair__english">Born is the Pahau living in the sea</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0180</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Kiaʻi ia e ka Lauhau noho i uka</p><p class="kumu-wa-line-pair__english">Guarded by the Hau tree [hibiscus] living on land</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0181</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He po uheʻe i ka wawa</p><p class="kumu-wa-line-pair__english">Darkness slips into light</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0182</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He nuku, he kai ka ʻai a ka iʻa</p><p class="kumu-wa-line-pair__english">Earth and water are the food of the plant</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0183</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O ke Akua ke komo, ʻaʻoe komo kanaka</p><p class="kumu-wa-line-pair__english">The god enters, man can not enter</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0184</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O kane ia Waiʻololi, o ka wahine ia Waiʻolola</p><p class="kumu-wa-line-pair__english">Man for the narrow stream, woman for the broad stream</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0185</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Heʻe noho i kai</p><p class="kumu-wa-line-pair__english">Born is the Heʻe [squid] living in the sea</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0186</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Kiaʻi ia e ka Walaheʻe noho i uka</p><p class="kumu-wa-line-pair__english">Guarded by the Walaheʻe [shrub] living on land</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0187</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He po uheʻe i ka wawa</p><p class="kumu-wa-line-pair__english">Darkness slips into light</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0188</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He nuku, he kai ka ʻai a ka iʻa</p><p class="kumu-wa-line-pair__english">Earth and water are the food of the plant</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0189</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O ke Akua ke komo, ʻaʻoe komo kanaka</p><p class="kumu-wa-line-pair__english">The god enters, man can not enter</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0190</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O kane ia Waiʻololi, o ka wahine ia Waiʻolola</p><p class="kumu-wa-line-pair__english">Man for the narrow stream, woman for the broad stream</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0191</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka ʻOʻopukai noho i kai</p><p class="kumu-wa-line-pair__english">Born is the ʻOʻopu [gobey fish] living in the sea</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0192</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Kiaʻi ia e ka ʻOʻopuwai noho i uka</p><p class="kumu-wa-line-pair__english">Guarded by the ʻOʻopu [fish] living in fresh water</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0193</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He po uheʻe i ka wawa</p><p class="kumu-wa-line-pair__english">Darkness slips into light</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0194</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He nuku, he kai ka ʻai a ka iʻa</p><p class="kumu-wa-line-pair__english">Earth and water are the food of the plant</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0195</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O ke Akua ke komo, ʻaʻoe komo kanaka</p><p class="kumu-wa-line-pair__english">The god enters, man can not enter</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0196</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O kane ia Waiʻololi, o ka wahine ia Waiʻolola</p><p class="kumu-wa-line-pair__english">Man for the narrow stream, woman for the broad stream</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0197</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka puhi Kauwila noho i kai</p><p class="kumu-wa-line-pair__english">Born is the Kauila eel living in the sea</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0198</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Kiaʻi ia e ka Uwila noho i uka</p><p class="kumu-wa-line-pair__english">Guarded by the Kauila tree living on land</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0199</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He po uheʻe i ka wawa</p><p class="kumu-wa-line-pair__english">Darkness slips into light</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0200</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He nuku, he kai ka ʻai a ka iʻa</p><p class="kumu-wa-line-pair__english">Earth and water are the food of the plant</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0201</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O ke Akua ke komo, ʻaʻoe komo kanaka</p><p class="kumu-wa-line-pair__english">The god enters, man can not enter</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0202</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O kane ia Waiʻololi, o ka wahine ia Waiʻolola</p><p class="kumu-wa-line-pair__english">Man for the narrow stream, woman for the broad stream</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0203</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Umaumalei noho i kai</p><p class="kumu-wa-line-pair__english">Born is the Umaumalei eel living in the sea</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0204</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Kiaʻi ia e ka ʻUlei noho i uka</p><p class="kumu-wa-line-pair__english">Guarded by the ʻUlei tree living on land</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0205</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He po uheʻe i ka wawa</p><p class="kumu-wa-line-pair__english">Darkness slips into light</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0206</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He nuku, he kai ka ʻai a ka iʻa</p><p class="kumu-wa-line-pair__english">Earth and water are the food of the plant</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0207</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O ke Akua ke komo, ʻaʻoe komo kanaka</p><p class="kumu-wa-line-pair__english">The god enters, man can not enter</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0208</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O kane ia Waiʻololi, o ka wahine ia Waiʻolola</p><p class="kumu-wa-line-pair__english">Man for the narrow stream, woman for the broad stream</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0209</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Pakuʻikuʻi noho i kai</p><p class="kumu-wa-line-pair__english">Born is the Pakuʻikuʻi fish living in the sea</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0210</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Kiaʻi ia e ka laʻau Kukui noho i uka</p><p class="kumu-wa-line-pair__english">Guarded by the Kukui tree [candlenut] living on land</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0211</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He po uheʻe i ka wawa</p><p class="kumu-wa-line-pair__english">Darkness slips into light</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0212</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He nuku, he kai ka ʻai a ka iʻa</p><p class="kumu-wa-line-pair__english">Earth and water are the food of the plant</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0213</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O ke Akua ke komo, ʻaʻoe komo kanaka</p><p class="kumu-wa-line-pair__english">The god enters, man can not enter</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0214</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O kane ia Waiʻololi, o ka wahine ia Waiʻolola</p><p class="kumu-wa-line-pair__english">Man for the narrow stream, woman for the broad stream</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0215</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Laumilo noho i kai</p><p class="kumu-wa-line-pair__english">Born is the Laumilo eel living in the sea</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0216</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Kiaʻi ia e ka [laʻau] Milo noho i uka</p><p class="kumu-wa-line-pair__english">Guarded by the Milo tree living on land</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0217</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He po uheʻe i ka wawa</p><p class="kumu-wa-line-pair__english">Darkness slips into light</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0218</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He nuku, he kai ka ʻai a ka iʻa</p><p class="kumu-wa-line-pair__english">Earth and water are the food of the plant</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0219</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O ke Akua ke komo, ʻaʻoe komo kanaka</p><p class="kumu-wa-line-pair__english">The god enters, man can not enter</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0220</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O kane ia, Waiʻololi, o ka wahine ia Waiʻolola</p><p class="kumu-wa-line-pair__english">Man for the narrow stream, woman for the broad stream</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0221</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ke Kupoupou noho i kai</p><p class="kumu-wa-line-pair__english">Born is the Kupoupou fish living in the sea</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0222</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Kiaʻi ia e ke Kou noho i uka</p><p class="kumu-wa-line-pair__english">Guarded by the Kou tree living on land</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0223</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He po uheʻe i ka wawa</p><p class="kumu-wa-line-pair__english">Darkness slips into light</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0224</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He nuku, he kai ka ʻai a ka iʻa</p><p class="kumu-wa-line-pair__english">Earth and water are the food of the plant</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0225</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O ke Akua ke komo, ʻaʻoe komo kanaka</p><p class="kumu-wa-line-pair__english">The god enters, man can not enter</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0226</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O kane ia Waiʻololi, o ka wahine ia Waiʻolola</p><p class="kumu-wa-line-pair__english">Man for the narrow stream, woman for the broad stream</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0227</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Hauliuli noho i kai</p><p class="kumu-wa-line-pair__english">Born is the Hauliuli [snake mackerel] living in the sea</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0228</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Kiaʻi ia e ka Uhi noho i uka</p><p class="kumu-wa-line-pair__english">Guarded by the Uhi yam living on land</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0229</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He po uheʻe i ka wawa</p><p class="kumu-wa-line-pair__english">Darkness slips into light</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0230</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He nuku, he kai ka ʻai a ka iʻa</p><p class="kumu-wa-line-pair__english">Earth and water are the food of the plant</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0231</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O ke Akua ke komo, ʻaʻoe komo kanaka</p><p class="kumu-wa-line-pair__english">The god enters, man can not enter</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0232</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O kane ia Waiʻololi, o ka wahine ia Waiʻolola</p><p class="kumu-wa-line-pair__english">Man for the narrow stream, woman for the broad stream</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0233</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Weke noho i kai</p><p class="kumu-wa-line-pair__english">Born is the Weke [mackerel] living in the sea</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0234</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Kiaʻi ia e ka Wauke noho i uka</p><p class="kumu-wa-line-pair__english">Guarded by the Wauke plant living on land</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0235</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He po uheʻe i ka wawa</p><p class="kumu-wa-line-pair__english">Darkness slips into light</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0236</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He nuku, he kai ka ʻai a ka iʻa</p><p class="kumu-wa-line-pair__english">Earth and water are the food of the plant</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0237</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O ke Akua ke komo, ʻaʻoe komo kanaka</p><p class="kumu-wa-line-pair__english">The god enters, man can not enter</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0238</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O kane ia Waiʻololi, o ka wahine ia Waiʻolola</p><p class="kumu-wa-line-pair__english">Man for the narrow stream, woman for the broad stream</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0239</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka ʻAʻawa noho i kai</p><p class="kumu-wa-line-pair__english">Born is the ʻAʻawa fish living in the sea</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0240</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Kiaʻi ia e ka ʻAwa noho i uka</p><p class="kumu-wa-line-pair__english">Guarded by the ʻAwa plant living on land</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0241</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He po uheʻe i ka wawa</p><p class="kumu-wa-line-pair__english">Darkness slips into light</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0242</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He nuku, he kai ka ʻai a ka iʻa</p><p class="kumu-wa-line-pair__english">Earth and water are the food of the plant</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0243</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O ke Akua ke komo, ʻaʻoe komo kanaka</p><p class="kumu-wa-line-pair__english">The god enters, man can not enter</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0244</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O kane ia Waiʻololi, o ka wahine ia Waiʻolola</p><p class="kumu-wa-line-pair__english">Man for the narrow stream, woman for the broad stream</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0245</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Ulae noho i kai</p><p class="kumu-wa-line-pair__english">Born is the Ulae [lizard fish] living in the sea</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0246</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Kiaʻi ia e ka Mokae noho i uka</p><p class="kumu-wa-line-pair__english">Guarded by the Mokae rush living on land</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0247</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He po uheʻe i ka wawa</p><p class="kumu-wa-line-pair__english">Darkness slips into light</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0248</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He nuku, he kai ka ʻai a ka iʻa</p><p class="kumu-wa-line-pair__english">Earth and water are the food of the plant</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0249</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O ke Akua ke komo, ʻaʻoe komo kanaka</p><p class="kumu-wa-line-pair__english">The god enters, man can not enter</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0250</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O kane ia Waiʻololi, o ka wahine ia Waiʻolola</p><p class="kumu-wa-line-pair__english">Man for the narrow stream, woman for the broad stream</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0251</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Palaoa noho i kai</p><p class="kumu-wa-line-pair__english">Born is the Palaoa [walrus] living in the sea [?]</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0252</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Kiaʻi ia e ka Aoa noho i uka</p><p class="kumu-wa-line-pair__english">Guarded by the Aoa [sandalwood] living on land</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0253</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He po uheʻe i ka wawa</p><p class="kumu-wa-line-pair__english">Darkness slips into light</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0254</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He nuku, he kai ka ʻai a ka iʻa</p><p class="kumu-wa-line-pair__english">Earth and water are the food of the plant</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0255</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O ke Akua ke komo, ʻaʻoe komo kanaka</p><p class="kumu-wa-line-pair__english">The god enters, man can not enter</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0256</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O ke kaʻina a palaoa e kaʻi nei</p><p class="kumu-wa-line-pair__english">The train of walruses passing by [?]</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0257</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">E kuwili o haʻahaʻa i ka moana</p><p class="kumu-wa-line-pair__english">Milling about in the depths of the sea</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0258</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O ka opule kaʻi loloa</p><p class="kumu-wa-line-pair__english">The long lines of opule fish</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0259</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Manoa wale ke kai ia lakou</p><p class="kumu-wa-line-pair__english">The sea is thick with them</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0260</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O kumimi, o ka lohelohe a paʻa</p><p class="kumu-wa-line-pair__english">Crabs and hardshelled creatures</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0261</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O kaʻa monimoni i ke ala</p><p class="kumu-wa-line-pair__english">[They] go swallowing on the way</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0262</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O ke ala o Kolomio o miomio i hele ai</p><p class="kumu-wa-line-pair__english">Rising and diving under swiftly and silently</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0263</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Loaʻa Pimoe i ke polikua</p><p class="kumu-wa-line-pair__english">Pimoe lurks behind the horizon</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0264</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O Hikawainui, o Hikawaina</p><p class="kumu-wa-line-pair__english">On the long waves, the crested waves</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0265</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O pulehulehu hakoʻakoʻa</p><p class="kumu-wa-line-pair__english">Innumerable the coral ridges</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0266</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Ka mene ʻaʻahu waʻawaʻa</p><p class="kumu-wa-line-pair__english">Low, heaped-up, jagged</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0267</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O holi ka pokiʻi i ke au ia uliuli</p><p class="kumu-wa-line-pair__english">The little ones seek the dark places</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0268</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Poʻele wale ka moana powehiwehi</p><p class="kumu-wa-line-pair__english">Very dark is the ocean and obscure</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0269</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He kai koʻakoʻa no ka uli o Paliuli</p><p class="kumu-wa-line-pair__english">A sea of coral like the green heights of Paliuli</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0270</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O heʻe wale ka ʻaina ia lakou</p><p class="kumu-wa-line-pair__english">The land disappears into them</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0271</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O kaha uliuli wale i ka po--la</p><p class="kumu-wa-line-pair__english">Covered by the darkness of night</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0272</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Po--no</p><p class="kumu-wa-line-pair__english">Still it is night</p></div></article>
  </div>
</details>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Two nights as parents</h4>
  <p>Wā 1 began with conditions. Wā 2 begins with parents. A child is born to Pō-wehiwehi and cradled by Pō-uliuli, <em>“the seven waters just float,”</em> and the child is a fish (<src ref="beckwith-1951" at="lines 123–133">lines 123–133</src>). Then the chant names the couple plainly:</p>
  <chant lang="ʻŌlelo Hawaiʻi" title="Lines 136–138">
O Pouliuli ke kane
O Powehiwehi ka wahine
Hanau ka iʻa, hanau ka Naiʻa i ke kai la holo
  </chant>
  <primary-source cite="Martha Warren Beckwith, translation, The Kumulipo (1951), lines 136–138">
Po-uliuli the male
Po-wehiwehi the female
Born is the Iʻa [fish], born the Naiʻa [porpoise] in the sea there swimming
  </primary-source>
  <p>Night is no longer a single source. It has become two, a male darkness and a female darkness, and the fish are their children. Whatever else the second wā says, it says that the beings of the sea are born of a pairing.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>“In the sea there swimming”</h4>
  <p>From line 138 the chant moves in twos: <em>“Hanau ka Mano, hanau ka Moano, i ke kai la holo,”</em> born is the shark, born the goatfish, in the sea there swimming (<src ref="beckwith-1951" at="line 139">line 139</src>). The aku and the ʻahi, the ʻōpelu and the akule, the mullet as <em>ʻamaʻama</em> and again as the grown <em>ʻanae</em> (<src ref="beckwith-1951" at="lines 150–152">lines 150–152</src>). Twenty-nine lines end with the same phrase. Read aloud, they move like a school of fish.</p>
  <p>The pairs are often bound by sound: <em>Mau</em> and <em>Maumau</em>, <em>Nake</em> and <em>Make</em>, <em>Ehu</em> and <em>Nehu</em> (<src ref="beckwith-1951" at="lines 140–153">lines 140–153</src>). Some are kinds of one fish at different ages, as with the mullet. The list records a fishing people’s knowledge: which fish travel together, which change their names as they grow.</p>
  <p><span class="kumu-tier kumu-tier--comparison">Comparison</span> The first pair in the list sets the porpoise, <em>naiʻa</em>, beside the fish (<src ref="beckwith-1951" at="line 138">line 138</src>). In modern biology porpoises are mammals, whose land-dwelling ancestors returned to the sea. The chant groups beings by where they live and how they move, not by lineage. Both are true ways of ordering the world; they answer different questions.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Fish of the sea, guardians of the land</h4>
  <p>From line 167 the pattern of Wā 1 returns. Fifteen times a fish is born <em>“noho i kai,”</em> living in the sea, and a being of the land guards it. The names echo across the shoreline more often than in the first wā:</p>
  <ul>
    <li>the <em>Weke</em> fish and the <em>Wauke</em> plant (<src ref="beckwith-1951" at="lines 233–234">lines 233–234</src>)</li>
    <li>the <em>ʻAʻawa</em> fish and the <em>ʻAwa</em> plant (<src ref="beckwith-1951" at="lines 239–240">lines 239–240</src>)</li>
    <li>the <em>Kauwila</em> eel and the <em>Kauila</em> tree (<src ref="beckwith-1951" at="lines 197–198">lines 197–198</src>)</li>
    <li>the <em>Laumilo</em> eel and the <em>Milo</em> tree (<src ref="beckwith-1951" at="lines 215–216">lines 215–216</src>)</li>
    <li>the <em>Umaumalei</em> eel and the <em>ʻUlei</em> tree (<src ref="beckwith-1951" at="lines 203–204">lines 203–204</src>)</li>
    <li>the <em>Heʻe</em>, octopus or squid, and the <em>Walaheʻe</em> shrub (<src ref="beckwith-1951" at="lines 185–186">lines 185–186</src>)</li>
  </ul>
  <p>The guardians of the land are the useful plants of island life: wauke, whose bark becomes kapa; ʻawa; kukui; kou; milo; hau; the uhi yam. The sea’s fish are joined, name by name, to the plants people lived by.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>A refrain that changes</h4>
  <p>The five-line refrain of Wā 1 returns after each pair, but one line has changed.</p>
  <chant lang="ʻŌlelo Hawaiʻi" title="Line 38 (Wā 1) and line 170 (Wā 2)">
He nuku, he wai ka ʻai a ka laʻau
He nuku, he kai ka ʻai a ka iʻa
  </chant>
  <p>In Wā 1 the food is <em>wai</em>, fresh water, and the one fed is <em>laʻau</em>, the plant (<src ref="beckwith-1951" at="line 38">line 38</src>). In Wā 2 it is <em>kai</em>, the sea, and <em>iʻa</em>, the fish (<src ref="beckwith-1951" at="line 170">line 170</src>). The chant itself gives both words their meaning: <em>“noho i kai,”</em> living in the sea (line 35); <em>“ka iʻa,”</em> the fish (line 138). The interlinear text repeats Beckwith’s English from Wā 1, “Earth and water are the food of the plant,” beneath the new Hawaiian line. Read in the chant’s own words, the line now says that earth and sea are the food of the fish.</p>
  <p>The refrain is not a fixed formula. It changes to fit the beings of each wā: plants are fed by fresh water, fish by the sea. Someone composing it was paying attention to what feeds what.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>The ʻoʻopu of the sea and of the stream</h4>
  <chant lang="ʻŌlelo Hawaiʻi" title="Lines 191–192">
Hanau ka ʻOʻopukai noho i kai
Kiaʻi ia e ka ʻOʻopuwai noho i uka
  </chant>
  <primary-source cite="Martha Warren Beckwith, translation, The Kumulipo (1951), lines 191–192">
Born is the ʻOʻopu [gobey fish] living in the sea
Guarded by the ʻOʻopu [fish] living in fresh water
  </primary-source>
  <p><span class="kumu-tier kumu-tier--established">Established</span> Hawaiʻi’s native freshwater gobies, the ʻoʻopu, live between two worlds. Their newly hatched young are carried down the streams to the ocean, grow there, and then return to climb back up into the streams where they spend their adult lives. Some species climb waterfalls to do it.</p>
  <p><span class="kumu-tier kumu-tier--comparison">Comparison</span> The chant pairs an ʻoʻopu of the sea with an ʻoʻopu of fresh water as guardian and guarded. Whether or not this line was composed with that life cycle in mind, it names a real connection between the sea and the upland that ecologists now study closely: streams that reach the ocean unbroken are what allow these fish to complete their lives.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>A sea too full to see the land</h4>
  <p>After the last guardian pair the chant widens to the open ocean. The <em>palaoa</em> pass in a train; Beckwith translated the word “walrus,” with a question mark, and there are no walruses in Hawaiian waters; <em>palaoa</em> is the word for the whale ivory of the <em>lei palaoa</em>. The long lines of ʻōpule fish follow, <em>“Manoa wale ke kai ia lakou,”</em> the sea is thick with them (<src ref="beckwith-1951" at="lines 256–259">lines 256–259</src>).</p>
  <chant lang="ʻŌlelo Hawaiʻi" title="Lines 265–272">
O pulehulehu hakoʻakoʻa
Ka mene ʻaʻahu waʻawaʻa
O holi ka pokiʻi i ke au ia uliuli
Poʻele wale ka moana powehiwehi
He kai koʻakoʻa no ka uli o Paliuli
O heʻe wale ka ʻaina ia lakou
O kaha uliuli wale i ka po—la
Po—no
  </chant>
  <primary-source cite="Martha Warren Beckwith, translation, The Kumulipo (1951), lines 265–272">
Innumerable the coral ridges
Low, heaped-up, jagged
The little ones seek the dark places
Very dark is the ocean and obscure
A sea of coral like the green heights of Paliuli
The land disappears into them
Covered by the darkness of night
Still it is night
  </primary-source>
  <p>The wā that began with two nights ends inside them again: <em>powehiwehi</em>, the dark and obscure ocean, carries the name of the mother night. The coral of Wā 1 has become ridges beyond counting. The reef is now so full of life that the land vanishes into it.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Where this leads</h4>
  <p>Before this wā is <a href="#km-wa-01">Wā 1</a>, the night that gives birth. After it, in <a href="#km-wa-03">Wā 3</a>, a male and a female night bring forth the first things that fly. For the whole chant, return to <a href="#km-kumulipo">the Kumulipo</a>.</p>
  <p class="cv-source-note">Hawaiian text and English from <src ref="beckwith-1951" at="lines 123–272">Beckwith’s 1951 edition</src>, read through David Stampe’s interlinear. Where the interlinear repeats an English line that no longer matches the Hawaiian, as with line 170, this writing says so rather than quoting it as a translation.</p>
</section>

<reflect title="Questions to sit with">
This wā gives the fish two parents, a male night and a female night. What changes when the source of life is a relationship rather than a single beginning?
The refrain changes from “water is the food of the plant” to “the sea is the food of the fish.” What feeds the life around you, and would you know to change the line?
The ʻoʻopu belongs to both the sea and the stream. What in your own life depends on a connection that must stay unbroken?
</reflect>
`
            },
            {
              id:       'km-wa-03',
              num:      'KM·W03',
              title:    'Wā 3 — Wā o nā Mea Lele: Insects, Birds, and the Flying World',
              readTime: '20 min',
              image:    'assets/images/kumulipo/wa-3.png',
              content: `
<section class="kumu-hero kumu-reveal">
  <p class="kumu-hero__eyebrow">Kumulipo · Ka Wā Ekolu · Lines 273–377</p>
  <h2 class="kumu-hero__title">Wā 3 — The Ones That Flew</h2>
  <p class="kumu-hero__subtitle">Wā o nā Mea Lele · insects, birds, and the first breaking of dawn</p>
  <p class="kumu-hero__lead">A male night and a female night again become parents. This time the children rise: again and again a parent is born and its child comes out “and flew.” Birds of the forest, the shore and the open sea fill the land until they shut out the sun. For the first time the chant speaks of dawn spreading, and still it ends in night.</p>
</section>

<facts>105::Lines in this wā|19::Children who come out “and flew”|6::Sea beings, each guarded by a bird of the land|Po—no::Its last word, even as dawn begins</facts>

<section class="kumu-section kumu-reveal">
  <h4>The chant</h4>
  <p class="kumu-section__intro">The whole of Wā 3, Hawaiian with Beckwith’s English beneath each line.</p>
  <details class="kumu-wa-whole" open>
  <summary>The whole of Wā 3 · lines 273–377 · Hawaiian with Beckwith’s English</summary>
  <div class="kumu-wa-full-chant" data-kumulipo-wa-lines="3">
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0273</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O kane ia, o ka wahine kela</p><p class="kumu-wa-line-pair__english">A male this, the female that</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0274</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O kane hanau i ke auau po-ʻeleʻele</p><p class="kumu-wa-line-pair__english">A male born in the time of black darkness</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0275</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O ka wahine hanau i ke auau po-haha</p><p class="kumu-wa-line-pair__english">The female born in the time of groping in the darkness</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0276</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hoʻohaha ke kai, hoʻohaha ka uka</p><p class="kumu-wa-line-pair__english">Overshadowed was the sea, overshadowed the land</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0277</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hoʻohaha ka wai, hoʻohaha ka mauna</p><p class="kumu-wa-line-pair__english">Overshadowed the streams, overshadowed the mountains</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0278</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hoʻohaha ka po-niuauaeʻaeʻa</p><p class="kumu-wa-line-pair__english">Overshadowed the dimly brightening night</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0279</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Ulu ka Haha na lau eiwa</p><p class="kumu-wa-line-pair__english">The rootstalk grew forming nine leaves</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0280</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Ulu nioniolo ka lau pahiwa</p><p class="kumu-wa-line-pair__english">Upright it grew with dark leaves</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0281</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O hoʻoulu i ka lau palaialiʻi</p><p class="kumu-wa-line-pair__english">The sprout that shot forth leaves of high chiefs</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0282</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau o Po-ʻeleʻele ke kane</p><p class="kumu-wa-line-pair__english">Born was Poʻeleʻele the male</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0283</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Noho ia e Pohaha he wahine</p><p class="kumu-wa-line-pair__english">Lived with Pohaha a female</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0284</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka pua a ka Haha</p><p class="kumu-wa-line-pair__english">The rootstalk sprouted</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0285</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Huhu he makua</p><p class="kumu-wa-line-pair__english">Born was the Wood borer, a parent</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0286</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Puka kana keiki he Huhulele, lele</p><p class="kumu-wa-line-pair__english">Out came its child a flying thing, and flew</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0287</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Peʻelua ka makua</p><p class="kumu-wa-line-pair__english">Born was the Caterpillar, the parent</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0288</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Puka kana keiki he Pulelehua, lele</p><p class="kumu-wa-line-pair__english">Out came its child a Moth, and flew</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0289</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Naonao ka makua</p><p class="kumu-wa-line-pair__english">Born was the Ant, the parent</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0290</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Puka kana keiki he Pinao, lele</p><p class="kumu-wa-line-pair__english">Out came its child a Dragonfly, and flew</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0291</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Unia ka makua</p><p class="kumu-wa-line-pair__english">Born was the Grub, the parent</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0292</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Puka kana keiki he Uhini, lele</p><p class="kumu-wa-line-pair__english">Out came its child the Grasshopper, and flew</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0293</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Naio ka makua</p><p class="kumu-wa-line-pair__english">Born was the Pinworm, the parent</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0294</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Puka kana keiki he Nalo, lele</p><p class="kumu-wa-line-pair__english">Out came its child a Fly, and flew</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0295</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Hualua ka makua</p><p class="kumu-wa-line-pair__english">Born was the egg [?], the parent</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0296</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Puka kana keiki he Manu, lele</p><p class="kumu-wa-line-pair__english">Out came its child a bird, and flew</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0297</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Ulili ka makua</p><p class="kumu-wa-line-pair__english">Born was the Snipe, the parent</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0298</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Puka kana keiki he Kolea, lele</p><p class="kumu-wa-line-pair__english">Out came its child a Plover, and flew</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0299</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ke Aʻo ka makua</p><p class="kumu-wa-line-pair__english">Born was the Aʻo bird, the parent</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0300</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Puka kana keiki he Aʻu, lele</p><p class="kumu-wa-line-pair__english">Out came its child an Aʻu bird, and flew</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0301</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Akekeke ka makua</p><p class="kumu-wa-line-pair__english">Born was the Turnstone, the parent</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0302</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Puka kana keiki he Elepaio, lele</p><p class="kumu-wa-line-pair__english">Out came its child a Fly-catcher, and flew</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0303</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Alae ka makua</p><p class="kumu-wa-line-pair__english">Born was the Mudhen, the parent</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0304</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Puka kana keiki ka Apapane, lele</p><p class="kumu-wa-line-pair__english">Out came its child an Apapane bird, and flew</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0305</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Alala ka makua</p><p class="kumu-wa-line-pair__english">Born was the Crow, the parent</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0306</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Puka kana keiki he Alawi, lele</p><p class="kumu-wa-line-pair__english">Out came its child an Alawi bird, and flew</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0307</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka ʻEʻea ka makua</p><p class="kumu-wa-line-pair__english">Born was the ʻEʻea bird, the parent</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0308</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Puka kana keiki he Alaiaha, lele</p><p class="kumu-wa-line-pair__english">Out came its child an Alaaiaha bird, and flew</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0309</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Mamo ka makua</p><p class="kumu-wa-line-pair__english">Born was the Mamo honey-sucker, the parent</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0310</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Puka kana keiki he ʻOʻo, lele</p><p class="kumu-wa-line-pair__english">Out came its child an ʻOʻo bird, and flew</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0311</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Moho he makua</p><p class="kumu-wa-line-pair__english">Born was the Rail, the parent</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0312</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Puka kana keiki he Moli, lele</p><p class="kumu-wa-line-pair__english">Out came its child a brown Albatross, and flew</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0313</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ke Kikiki ka makua</p><p class="kumu-wa-line-pair__english">Born was the Akikiki creeper, the parent</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0314</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Puka kana keiki he Ukihi, lele</p><p class="kumu-wa-line-pair__english">Out came its child an Ukihi bird, and flew</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0315</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ke Kioea ka makua</p><p class="kumu-wa-line-pair__english">Born was the Curlew, the parent</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0316</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Puka kana keiki he Kukuluaeʻo, lele</p><p class="kumu-wa-line-pair__english">Out came its child a Stilt, and flew</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0317</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka ʻIwa ka makua</p><p class="kumu-wa-line-pair__english">Born was the Frigate bird, the parent</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0318</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Puka kana keiki he Koaʻa, lele</p><p class="kumu-wa-line-pair__english">Out came its child a Tropic bird, and flew</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0319</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ke Kala ka makua</p><p class="kumu-wa-line-pair__english">Born was the migrating gray-backed Tern, the parent</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0320</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Puka kana keiki he Kaula, lele</p><p class="kumu-wa-line-pair__english">Out came its child a red-tailed Tropic-bird, and flew</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0321</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Unana ka makua</p><p class="kumu-wa-line-pair__english">Born was the Unana bird, the parent</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0322</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Puka kana keiki he Aukuʻu, lele</p><p class="kumu-wa-line-pair__english">Its offspring the Heron came out and flew</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0323</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O ka lele anei auna</p><p class="kumu-wa-line-pair__english">Flew hither in flocks</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0324</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O kahakaʻi a lalani</p><p class="kumu-wa-line-pair__english">On the seashore in ranks</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0325</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O hoʻonohonoho a paʻa ka pae</p><p class="kumu-wa-line-pair__english">Settled down and covered the beach</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0326</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Paʻa ka aina o Kanehunamoku</p><p class="kumu-wa-line-pair__english">Covered the land of Kane’s-hidden-island</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0327</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau manu ka ʻaina</p><p class="kumu-wa-line-pair__english">Land birds were born</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0328</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau manu ke kai</p><p class="kumu-wa-line-pair__english">Sea birds were born</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0329</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau kane ia Waiʻololi, o ka wahine ia Waiʻolola</p><p class="kumu-wa-line-pair__english">Man born for the narrow stream, woman for the broad stream</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0330</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Lupe noho i kai</p><p class="kumu-wa-line-pair__english">Born was the Stingray, living in the sea</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0331</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Kiaʻi ia e ka Lupeakeke noho i uka</p><p class="kumu-wa-line-pair__english">Guarded by the Stormy-petrel living on land</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0332</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He po uheʻe i ka wawa</p><p class="kumu-wa-line-pair__english">Darkness slips into light</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0333</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He hua, heʻiʻo ka ʻai a ka manu</p><p class="kumu-wa-line-pair__english">Earth and water are the food of the plant</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0334</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O ke Akua ke komo, ʻaʻoe komo kanaka</p><p class="kumu-wa-line-pair__english">The god enters, man can not enter</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0335</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau kane ia Waiʻololi, o ka wahine ia Waiʻolola</p><p class="kumu-wa-line-pair__english">Man for the narrow stream, woman for the broad stream</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0336</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Noio noho i kai</p><p class="kumu-wa-line-pair__english">Born was the Sea-swallow, living at sea</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0337</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Kiaʻi ia e ka ʻIo noho i uka</p><p class="kumu-wa-line-pair__english">Guarded by the Hawk living on land</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0338</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He po uheʻe i ka wawa</p><p class="kumu-wa-line-pair__english">Darkness slips into light</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0339</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He hua, he ʻiʻo ka ʻai a ka manu</p><p class="kumu-wa-line-pair__english">Earth and water are the food of the plant</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0340</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O ke Akua ke komo, ʻaʻoe komo kanaka</p><p class="kumu-wa-line-pair__english">The god enters, man can not enter</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0341</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O kane ia Waiʻololi, o ka wahine ia Waiʻolola</p><p class="kumu-wa-line-pair__english">Man for the narrow stream, woman for the broad stream</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0342</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ke Kolea-a-moku noho i kai</p><p class="kumu-wa-line-pair__english">Born was the Duck of the islands, living at sea</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0343</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Kiaʻi ia e ke Kolea-lele noho i uka</p><p class="kumu-wa-line-pair__english">Guarded by the Wild-duck living on land</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0344</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He po uheʻe i ka wawa</p><p class="kumu-wa-line-pair__english">Darkness slips into light</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0345</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He hua, he ʻiʻo ka ʻai a ka manu</p><p class="kumu-wa-line-pair__english">Earth and water are the food of the plant</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0346</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O ke Akua ke komo, ʻaʻoe komo kanaka</p><p class="kumu-wa-line-pair__english">The god enters, man can not enter</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0347</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O kane ia Waiʻololi, o ka wahine ia Waiʻolola</p><p class="kumu-wa-line-pair__english">Man for the narrow stream, woman for the broad stream</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0348</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Hehe noho i kai</p><p class="kumu-wa-line-pair__english">Born was the Hehe, living at sea</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0349</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Kiaʻi ia e ka Nene noho i uka</p><p class="kumu-wa-line-pair__english">Guarded by the Nene [goose] living on land</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0350</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He po uheʻe i ka wawa</p><p class="kumu-wa-line-pair__english">Darkness slips into light</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0351</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He hua, he ʻiʻo ka ʻai a ka manu</p><p class="kumu-wa-line-pair__english">Earth and water are the food of the plant</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0352</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O ke Akua ke komo, ʻaʻoe komo kanaka</p><p class="kumu-wa-line-pair__english">The god enters, man can not enter</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0353</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O kane, ia Waiʻololi, o ka wahine ia Waiʻolola,</p><p class="kumu-wa-line-pair__english">Man for the narrow stream, woman for the broad stream</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0354</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Aukuʻu noho i kai</p><p class="kumu-wa-line-pair__english">Born was the Aukuʻu, living by the sea</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0355</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Kiaʻi ia e ka ʻEkupuʻu noho i uka</p><p class="kumu-wa-line-pair__english">Guarded by the Ekupuʻu bird living on land</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0356</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He po uheʻe i ka wawa</p><p class="kumu-wa-line-pair__english">Darkness slips into light</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0357</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He hua, he iʻo ka ʻai a ka manu</p><p class="kumu-wa-line-pair__english">Earth and water are the food of the plant</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0358</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O ke Akua ke komo, ʻaʻoe komo kanaka</p><p class="kumu-wa-line-pair__english">The god enters, man can not enter</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0359</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O kane, ia Waiʻololi, o ka wahine ia Waiʻolola</p><p class="kumu-wa-line-pair__english">Man for the narrow stream, woman for the broad stream</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0360</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Noio noho i kai</p><p class="kumu-wa-line-pair__english">Born was the Noddy [noio], living at sea</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0361</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Kiaʻi ia e ka Pueo noho i uka</p><p class="kumu-wa-line-pair__english">Guarded by the Owl [pueo] living on land</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0362</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He po uheʻe i ka wawa</p><p class="kumu-wa-line-pair__english">Darkness slips into light</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0363</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He hua, he ʻiʻo ka ʻai a ka manu</p><p class="kumu-wa-line-pair__english">Earth and water are the food of the plant</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0364</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O ke Akua ke komo, ʻaʻoe komo kanaka</p><p class="kumu-wa-line-pair__english">The god enters, man can not enter</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0365</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O ka leina keia a ka manu o Halulu</p><p class="kumu-wa-line-pair__english">This is the flying place of the bird Halulu</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0366</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O Kiwaʻa, o ka manu kani halau</p><p class="kumu-wa-line-pair__english">Of Kiwaʻa, the bird that cries over the canoe house</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0367</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O ka manu lele auna a paʻa ka La</p><p class="kumu-wa-line-pair__english">Birds that fly in a flock shutting out the sun</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0368</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Paʻa ka honua i na keiki manu a ka pohaha</p><p class="kumu-wa-line-pair__english">The earth is covered with the fledgelings of the night breaking into dawn</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0369</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He au pohaha wale i ka mu-ká</p><p class="kumu-wa-line-pair__english">The time when the dawning light spreads abroad</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0370</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O ka hahu ʻape manewanewa</p><p class="kumu-wa-line-pair__english">The young weak ʻape plant rises</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0371</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O ka holili haʻape lau manamana</p><p class="kumu-wa-line-pair__english">A tender plant with spreading leaves</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0372</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O ka manamana o ka hanau po</p><p class="kumu-wa-line-pair__english">A branching out of the nightborn</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0373</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O po wale kela</p><p class="kumu-wa-line-pair__english">Nothing but darkness that</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0374</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O po wale keia</p><p class="kumu-wa-line-pair__english">Nothing but darkness this</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0375</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O po wale ke au ia Poʻeleʻele</p><p class="kumu-wa-line-pair__english">Darkness alone for Poʻeleʻele</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0376</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O poni wale ke au ia Pohaha, ka po</p><p class="kumu-wa-line-pair__english">A time of dawn indeed for Pohaha</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0377</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Po--no</p><p class="kumu-wa-line-pair__english">Still it is night</p></div></article>
  </div>
</details>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Black night and groping night</h4>
  <chant lang="ʻŌlelo Hawaiʻi" title="Lines 273–277">
O kane ia, o ka wahine kela
O kane hanau i ke auau po-ʻeleʻele
O ka wahine hanau i ke auau po-haha
Hoʻohaha ke kai, hoʻohaha ka uka
Hoʻohaha ka wai, hoʻohaha ka mauna
  </chant>
  <primary-source cite="Martha Warren Beckwith, translation, The Kumulipo (1951), lines 273–277">
A male this, the female that
A male born in the time of black darkness
The female born in the time of groping in the darkness
Overshadowed was the sea, overshadowed the land
Overshadowed the streams, overshadowed the mountains
  </primary-source>
  <p>Wā 2 gave the fish two nights as parents. Wā 3 does the same with new names: Pō-ʻeleʻele, black night, the male, and Pōhaha, the night of groping, the female (<src ref="beckwith-1951" at="lines 282–283">lines 282–283</src>). Their shadow falls over sea, land, streams and mountains, the whole island at once. Then a plant: the <em>haha</em> rootstalk grows nine dark leaves, <em>“leaves of high chiefs”</em> (<src ref="beckwith-1951" at="lines 279–281">lines 279–281</src>). Even before the birds, the chant has begun to speak of rank.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>A parent that crawls, a child that flies</h4>
  <p>Then comes the pattern that gives this wā its name. Each pair of lines names a parent, <em>“ka makua,”</em> and a child that comes out and flies:</p>
  <chant lang="ʻŌlelo Hawaiʻi" title="Lines 285–290">
Hanau ka Huhu he makua
Puka kana keiki he Huhulele, lele
Hanau ka Peʻelua ka makua
Puka kana keiki he Pulelehua, lele
Hanau ka Naonao ka makua
Puka kana keiki he Pinao, lele
  </chant>
  <primary-source cite="Martha Warren Beckwith, translation, The Kumulipo (1951), lines 285–290">
Born was the Wood borer, a parent
Out came its child a flying thing, and flew
Born was the Caterpillar, the parent
Out came its child a Moth, and flew
Born was the Ant, the parent
Out came its child a Dragonfly, and flew
  </primary-source>
  <p>The wood borer, the caterpillar, the ant, the grub, the pinworm: each parent belongs to the ground. Each child belongs to the air: a flying thing, a moth, a dragonfly, a grasshopper, a fly (<src ref="beckwith-1951" at="lines 285–294">lines 285–294</src>). Then the parent is an egg and the child is a bird, <em>“Puka kana keiki he Manu, lele”</em> (<src ref="beckwith-1951" at="lines 295–296">lines 295–296</src>), and from there the birds take over the list.</p>
  <p><span class="kumu-tier kumu-tier--established">Established</span> A moth does come from a caterpillar: they are the same animal at two stages of one life, joined by metamorphosis. Many winged insects begin as crawling or burrowing young.</p>
  <p><span class="kumu-tier kumu-tier--comparison">Comparison</span> The chant names this as parent and child, which is not how biology describes it, and several of its pairs are not life stages at all; an ant does not become a dragonfly. But the movement it describes, from what crawls to what flies, is something anyone who has watched a caterpillar would recognise. The chant turns an observation into a genealogy.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Birds of the forest, the shore and the sea</h4>
  <p>The birds that follow are not a random list. They come from every part of Hawaiian life:</p>
  <ul>
    <li><strong>Shore and migrating birds:</strong> the <em>ʻūlili</em> or snipe, parent of the <em>kōlea</em> or plover; the <em>ʻakekeke</em> or turnstone; the <em>kioea</em> or curlew, parent of the <em>kukuluaeʻo</em> or stilt (<src ref="beckwith-1951" at="lines 297–316">lines 297–316</src>).</li>
    <li><strong>Forest birds:</strong> the <em>ʻelepaio</em>, the <em>ʻapapane</em>, the <em>mamo</em> and the <em>ʻōʻō</em> (<src ref="beckwith-1951" at="lines 302–310">lines 302–310</src>).</li>
    <li><strong>Seabirds:</strong> the <em>mōlī</em> or albatross, the <em>ʻiwa</em> or frigate bird, the tropic birds <em>koaʻe</em> and <em>kaʻula</em> (<src ref="beckwith-1951" at="lines 311–320">lines 311–320</src>).</li>
  </ul>
  <p><span class="kumu-tier kumu-tier--established">Established</span> The kōlea, the Pacific golden plover, flies each year between its breeding grounds in the Arctic and its winters in Hawaiʻi, thousands of kilometres over open ocean. Several of the forest birds named here no longer exist: the Hawaiʻi mamo was last seen in the late nineteenth century, and the last of the ʻōʻō species disappeared in the 1980s.</p>
  <p>That gives this list a weight it did not have when it was composed. The chant names these birds as relatives, born of the night like everything else. Some of those relatives are now gone. A genealogy can also be a record of what has been lost.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Land birds, sea birds, and a refrain that changes again</h4>
  <p>The flocks come down to the shore <em>“in ranks,”</em> cover the beach and the land of Kāne’s hidden island, and the chant sums it up: <em>“Hanau manu ka ʻaina, Hanau manu ke kai,”</em> land birds were born, sea birds were born (<src ref="beckwith-1951" at="lines 323–328">lines 323–328</src>). Then the guardian pattern of Wā 1 and 2 returns, now with birds as the guardians: the stingray, <em>lupe</em>, guarded by the stormy petrel, <em>lupeakeke</em>; the <em>noio</em> by the hawk, <em>ʻio</em>; the <em>hehe</em> by the <em>nēnē</em>; the <em>noio</em> again by the owl, <em>pueo</em> (<src ref="beckwith-1951" at="lines 330–361">lines 330–361</src>).</p>
  <chant lang="ʻŌlelo Hawaiʻi" title="Lines 38, 170 and 339">
He nuku, he wai ka ʻai a ka laʻau
He nuku, he kai ka ʻai a ka iʻa
He hua, he ʻiʻo ka ʻai a ka manu
  </chant>
  <p>For the third time the refrain’s food line changes. Plants were fed by fresh water, fish by the sea. Now the one who eats is <em>manu</em>, the bird (<src ref="beckwith-1951" at="line 296">line 296</src>), and the food is <em>hua</em> and <em>ʻiʻo</em>, which in everyday Hawaiian name fruit or seed, and flesh (<src ref="beckwith-1951" at="line 339">line 339</src>). Birds that eat seeds and fruit, birds that eat fish and flesh. As in Wā 2, the interlinear repeats Beckwith’s English from Wā 1 beneath this line, so it is not quoted here as her translation.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Dawn begins, and still it is night</h4>
  <chant lang="ʻŌlelo Hawaiʻi" title="Lines 367–377">
O ka manu lele auna a paʻa ka La
Paʻa ka honua i na keiki manu a ka pohaha
He au pohaha wale i ka mu-ká
O ka hahu ʻape manewanewa
O ka holili haʻape lau manamana
O ka manamana o ka hanau po
O po wale kela
O po wale keia
O po wale ke au ia Poʻeleʻele
O poni wale ke au ia Pohaha, ka po
Po—no
  </chant>
  <primary-source cite="Martha Warren Beckwith, translation, The Kumulipo (1951), lines 367–377">
Birds that fly in a flock shutting out the sun
The earth is covered with the fledgelings of the night breaking into dawn
The time when the dawning light spreads abroad
The young weak ʻape plant rises
A tender plant with spreading leaves
A branching out of the nightborn
Nothing but darkness that
Nothing but darkness this
Darkness alone for Poʻeleʻele
A time of dawn indeed for Pohaha
Still it is night
  </primary-source>
  <p>This is the first time the chant lets light in. The female night, Pōhaha, the groping night, is now the night <em>“breaking into dawn,”</em> and her time is <em>“a time of dawn indeed.”</em> The male night stays dark. The birds are her fledglings; they rise so thickly they shut out the sun.</p>
  <p>And yet the wā still closes <em>“Po—no.”</em> Dawn has begun, but it is not yet day. The chant does not leap from darkness into light. It lets light grow inside the night, one wā at a time, and it will not say <em>“ao”</em> until people are born in Wā 8.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Where this leads</h4>
  <p>Before this wā is <a href="#km-wa-02">Wā 2</a>, the fish born of two nights. After it, in <a href="#km-wa-04">Wā 4</a>, the sea creeps up onto the land and the crawling things are born. For the whole chant, return to <a href="#km-kumulipo">the Kumulipo</a>.</p>
  <p class="cv-source-note">Hawaiian text and English from <src ref="beckwith-1951" at="lines 273–377">Beckwith’s 1951 edition</src>, read through David Stampe’s interlinear. Where the interlinear repeats an English line that no longer matches the Hawaiian, as in the refrain, this writing says so rather than quoting it as a translation.</p>
</section>

<reflect title="Questions to sit with">
In this wā what crawls gives birth to what flies. Where have you seen something grounded become something that rises?
Some of the birds named here as relatives are now extinct. What does it mean to keep a genealogy that includes the lost?
Light begins in this wā, but the chant still says “still it is night.” What changes when clarity is allowed to grow slowly rather than arrive all at once?
</reflect>
`
            },
            {
              id:       'km-wa-04',
              num:      'KM·W04',
              title:    'Wā 4 — Wā o nā Mea Kolo: Small and Transitional Forms',
              readTime: '20 min',
              image:    'assets/images/kumulipo/wa-4.png',
              content: `
<section class="kumu-hero kumu-reveal">
  <p class="kumu-hero__eyebrow">Kumulipo · Ka Wā Ehā · Lines 378–480</p>
  <h2 class="kumu-hero__title">Wā 4 — The Sea Creeps Onto the Land</h2>
  <p class="kumu-hero__subtitle">Wā o nā Mea Kolo · the crawlers, the egg-layers, and the turtles</p>
  <p class="kumu-hero__lead">The sea creeps up to the land, backward and forward, and from that movement comes the family of crawlers. Two nights give birth to those who lay eggs; their children roll about in the sand. Turtles, geckos and clinging things are born, each sea creature is guarded by a namesake on land, and it is still night.</p>
</section>

<facts>103::Lines in this wā|9::Sea creatures, each guarded by a namesake on land|“ka ʻai a kolo”::The refrain now feeds the crawlers|Po—no::Its last word: still it is night</facts>

<section class="kumu-section kumu-reveal">
  <h4>The chant</h4>
  <p class="kumu-section__intro">The whole of Wā 4, Hawaiian with Beckwith’s English beneath each line.</p>
  <details class="kumu-wa-whole" open>
  <summary>The whole of Wā 4 · lines 378–480 · Hawaiian with Beckwith’s English</summary>
  <div class="kumu-wa-full-chant" data-kumulipo-wa-lines="4">
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0378</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">E kukulu i ke ʻahiʻa a laʻa la</p><p class="kumu-wa-line-pair__english">Plant the ʻahiʻa and cause it to propagate</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0379</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O ka ʻape aumoa ka hiwa uli</p><p class="kumu-wa-line-pair__english">The dusky black ʻape plant</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0380</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O hoʻokaha ke kai i ka ʻaina</p><p class="kumu-wa-line-pair__english">The sea creeps up to the land</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0381</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O kolo aku, o kolo mai</p><p class="kumu-wa-line-pair__english">Creeps backward, creeps forward</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0382</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O hoʻohua ka ohana o kolo</p><p class="kumu-wa-line-pair__english">Producing the family of crawlers</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0383</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O kolo kua, o kolo alo</p><p class="kumu-wa-line-pair__english">Crawling behind, crawling in front</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0384</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O pane[ʻe] ke alo, o hoʻohonua ke kua</p><p class="kumu-wa-line-pair__english">Advancing the front, settling down at the back</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0385</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O ke alo o kuʻu milimili nanea</p><p class="kumu-wa-line-pair__english">The front of my cherished one [?]</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0386</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O panoia, o panopano</p><p class="kumu-wa-line-pair__english">He is dark, splendid,</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0387</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O kane o ka Popanopano i hanau</p><p class="kumu-wa-line-pair__english">Popanopano is born as a male [?]</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0388</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O ka Popanopano ke kane</p><p class="kumu-wa-line-pair__english">Popanopano, the male</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0389</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O Polalowehi ka wahine</p><p class="kumu-wa-line-pair__english">Po-lalo-wehi, the female</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0390</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau kanaka hoʻoluʻa hua</p><p class="kumu-wa-line-pair__english">Gave birth to those who produce eggs</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0391</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hoʻohua a lau i ka po aʻe nei</p><p class="kumu-wa-line-pair__english">Produce and multiply in the passing night</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0392</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">la nei la hoʻokuʻukuʻu</p><p class="kumu-wa-line-pair__english">Here they are laid</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0393</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Ia nei la hoʻokaʻakaʻa</p><p class="kumu-wa-line-pair__english">Here they roll about</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0394</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Kakaʻa kamaliʻi heʻe puʻeone</p><p class="kumu-wa-line-pair__english">The children roll about, play in the sand</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0395</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O kama a ka Popanopano i hanau</p><p class="kumu-wa-line-pair__english">Child of the night of black darkness is born</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0396</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka po</p><p class="kumu-wa-line-pair__english">The night gives birth</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0397</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka po ia milinanea</p><p class="kumu-wa-line-pair__english">The night gives birth to prolific ones</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0398</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Kukaʻa ka po ia kiʻi nanaʻa</p><p class="kumu-wa-line-pair__english">The night is swollen with plump creatures</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0399</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka po ia honu kua nanaka</p><p class="kumu-wa-line-pair__english">The night gives birth to rough-backed turtles</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0400</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Kulia ka po ia ʻea kua neneke</p><p class="kumu-wa-line-pair__english">The night produces horn-billed turtles</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0401</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka po ia ka ʻula makuʻe</p><p class="kumu-wa-line-pair__english">The night gives birth to dark-red turtles</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0402</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Kulaʻa ka po ia ka ʻula liʻi</p><p class="kumu-wa-line-pair__english">The night is pregnant with the small lobster</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0403</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka po ia moʻonanea</p><p class="kumu-wa-line-pair__english">The night gives birth to sluggish-moving geckos</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0404</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Kukele ka po ia moʻoni[a]nia</p><p class="kumu-wa-line-pair__english">Slippery is the night with sleek-skinned geckos</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0405</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka po ia pilipili</p><p class="kumu-wa-line-pair__english">The night gives birth to clinging creatures</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0406</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Kukala ka po ia kalakala</p><p class="kumu-wa-line-pair__english">The night proclaims rough ones</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0407</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka po ia kaʻukaʻu</p><p class="kumu-wa-line-pair__english">The night gives birth to deliberate creatures</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0408</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Kuemi ka po ia palaka</p><p class="kumu-wa-line-pair__english">The night shrinks from the ineffective</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0409</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka po ia ka ihu kunini</p><p class="kumu-wa-line-pair__english">The night gives birth to sharp-nosed creatures</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0410</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Kueli ka po ia kupelepele</p><p class="kumu-wa-line-pair__english">Hollowed is the night for great fat ones</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0411</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka po ia kele</p><p class="kumu-wa-line-pair__english">The night gives birth to mud dwellers</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0412</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Kali ka po ia mehe[u]he[u]</p><p class="kumu-wa-line-pair__english">The night lingers for track leavers</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0413</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau kane ia Waiʻololi, o ka wahine ia Waiʻolola</p><p class="kumu-wa-line-pair__english">Born is the male for the narrow stream, the female for the broad stream</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0414</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Honua noho i kai</p><p class="kumu-wa-line-pair__english">Born is the turtle [Honu] living in the sea</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0415</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Kiaʻi ia e ke Kuhonua noho i uka</p><p class="kumu-wa-line-pair__english">Guarded by the Maile seedling [Kuhonua] living on land</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0416</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He po uheʻe i ka wawa</p><p class="kumu-wa-line-pair__english">Darkness slips into light</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0417</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He nuku, he laʻi ka ʻai a kolo</p><p class="kumu-wa-line-pair__english">Earth and water are the food of the plant</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0418</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O ke Akua ke komo, ʻaʻoe komo kanaka</p><p class="kumu-wa-line-pair__english">The god enters, man can not enter</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0419</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O kane ia Waiʻololi, o ka wahine ia Waiʻolola</p><p class="kumu-wa-line-pair__english">Man for the narrow stream, woman for the broad stream</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0420</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Wili noho i kai</p><p class="kumu-wa-line-pair__english">Born is the sea-borer [Wili] living in the sea</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0421</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Kiaʻi ia e ka Wiliwili noho i uka</p><p class="kumu-wa-line-pair__english">Guarded by the Wiliwili tree living on land</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0422</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He po uheʻe i ka wawa</p><p class="kumu-wa-line-pair__english">Darkness slips into light</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0423</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He nuku, he laʻi ka ʻai a kolo</p><p class="kumu-wa-line-pair__english">Earth and water are the food of the plant</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0424</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O ke Akua ke komo, ʻaʻoe komo kanaka</p><p class="kumu-wa-line-pair__english">The god enters, man can not enter</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0425</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O kane ia Waiʻololi, o ka wahine ia Waiʻolola</p><p class="kumu-wa-line-pair__english">Man for the narrow stream, woman for the broad stream</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0426</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Aio noho i kai</p><p class="kumu-wa-line-pair__english">Born is the sea-worm living in the sea</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0427</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Kiaʻi ia e ka Naio noho i uka</p><p class="kumu-wa-line-pair__english">Guarded by the bastard-sandalwood living on land</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0428</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He po uheʻe i ka wawa</p><p class="kumu-wa-line-pair__english">Darkness slips into light</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0429</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He nuku, he laʻi ka ʻai a kolo</p><p class="kumu-wa-line-pair__english">Earth and water are the food of the plant</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0430</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O ke Akua ke komo, ʻaʻoe komo kanaka</p><p class="kumu-wa-line-pair__english">The god enters, man can not enter</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0431</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O kane ia Waiʻololi, o ka wahine ia Waiʻolola</p><p class="kumu-wa-line-pair__english">Man for the narrow stream, woman for the broad stream</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0432</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Okea noho i kai</p><p class="kumu-wa-line-pair__english">Born is the Okea living in the sea</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0433</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Kiaʻi ia e ka Ahakea noho i uka</p><p class="kumu-wa-line-pair__english">Guarded by the Ahakea tree living on land</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0434</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He po uheʻe i ka wawa</p><p class="kumu-wa-line-pair__english">Darkness slips into light</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0435</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He nuku, he laʻi ka ʻai a kolo</p><p class="kumu-wa-line-pair__english">Earth and water are the food of the plant</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0436</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O ke Akua ke komo, ʻaʻoe komo kanaka</p><p class="kumu-wa-line-pair__english">The god enters, man can not enter</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0437</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O kane ia, Waiʻololi, o ka wahine ia Waiʻolola</p><p class="kumu-wa-line-pair__english">Man for the narrow stream, woman for the broad stream</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0438</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Wana noho i kai</p><p class="kumu-wa-line-pair__english">Born is the sea-urchin [Wana] living in the sea</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0439</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Kiaʻi ia e ka Wanawana noho i uka</p><p class="kumu-wa-line-pair__english">Guarded by the thorny Wanawana plant living on land</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0440</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He po uheʻe i ka wawa</p><p class="kumu-wa-line-pair__english">Darkness slips into light</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0441</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He nuku, he laʻi ka ʻai a kolo</p><p class="kumu-wa-line-pair__english">Earth and water are the food of the plant</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0442</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O ke Akua ke komo, ʻaʻoe komo kanaka</p><p class="kumu-wa-line-pair__english">The god enters, man can not enter</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0443</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O kane ia Waiʻololi, o ka wahine ia Waiʻolola</p><p class="kumu-wa-line-pair__english">Man for the narrow stream, woman for the broad stream</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0444</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Nene noho i kai</p><p class="kumu-wa-line-pair__english">Born is the Nene shellfish living in the sea</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0445</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Kiaʻi ia e ka Manene noho i uka</p><p class="kumu-wa-line-pair__english">Guarded by the Manene grass living on land</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0446</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He po uheʻe i ka wawa</p><p class="kumu-wa-line-pair__english">Darkness slips into light</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0447</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He nuku, he laʻi ka ʻai a kolo</p><p class="kumu-wa-line-pair__english">Earth and water are the food of the plant</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0448</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O ke Akua ke komo, ʻaʻoe komo kanaka</p><p class="kumu-wa-line-pair__english">The god enters, man can not enter</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0449</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O kane ia Waiʻololi, o ka wahine ia Waiʻolola</p><p class="kumu-wa-line-pair__english">Man for the narrow stream, woman for the broad stream</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0450</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Liko noho i kai</p><p class="kumu-wa-line-pair__english">Born is the Liko living in the sea</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0451</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Kiaʻi ia e ka Piko noho i uka</p><p class="kumu-wa-line-pair__english">Guarded by the Piko tree living on land</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0452</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He po uheʻe i ka wawa</p><p class="kumu-wa-line-pair__english">Darkness slips into light</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0453</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He nuku, he laʻi ka ʻai a kolo</p><p class="kumu-wa-line-pair__english">Earth and water are the food of the plant</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0454</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O ke Akua ke komo, ʻaʻoe komo kanaka</p><p class="kumu-wa-line-pair__english">The god enters, man can not enter</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0455</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O kane ia Waiʻololi, o ka wahine ia Waiʻolola</p><p class="kumu-wa-line-pair__english">Man for the narrow stream, woman for the broad stream</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0456</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Opeope noho i kai</p><p class="kumu-wa-line-pair__english">Born is the Opeope jellyfish living in the sea</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0457</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Kiaʻi ia e ka Oheohe noho i uka</p><p class="kumu-wa-line-pair__english">Guarded by the Oheohe [bamboo] living on land</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0458</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He po uheʻe i ka wawa</p><p class="kumu-wa-line-pair__english">Darkness slips into light</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0459</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He nuku, he laʻi ka ʻai a kolo</p><p class="kumu-wa-line-pair__english">Earth and water are the food of the plant</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0460</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O ke Akua ke komo, ʻaʻoe komo kanaka</p><p class="kumu-wa-line-pair__english">The god enters, man can not enter</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0461</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O kane ia Waiʻololi, o ka wahine ia Waiʻolola</p><p class="kumu-wa-line-pair__english">Man for the narrow stream, woman for the broad stream</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0462</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Nananana noho i kai</p><p class="kumu-wa-line-pair__english">Born is the Nanana [sea spider] living in the sea</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0463</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Kiaʻi ia, e ka Nonanona noho i uka</p><p class="kumu-wa-line-pair__english">Guarded by the Nonanona living on land</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0464</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He po uheʻe i ka wawa</p><p class="kumu-wa-line-pair__english">Darkness slips into light</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0465</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He nuku, he laʻi ka ʻai a kolo</p><p class="kumu-wa-line-pair__english">Earth and water are the food of the plant</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0466</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O ke Akua ke komo, ʻaʻoe komo kanaka</p><p class="kumu-wa-line-pair__english">The god enters, man can not enter</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0467</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O hulahula wale ka neʻe [a]na a kolo</p><p class="kumu-wa-line-pair__english">With a dancing motion they go creeping and crawling</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0468</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O ka maewa huelo ka loloa</p><p class="kumu-wa-line-pair__english">The tail swinging its length</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0469</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O kukonakona o kukonakona</p><p class="kumu-wa-line-pair__english">Sullenly, sullenly</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0470</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hele lu wale i kiʻo [a]na</p><p class="kumu-wa-line-pair__english">They go poking about the dunghill</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0471</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O ka lepo hune ka ʻai, ʻai--a</p><p class="kumu-wa-line-pair__english">Filth is their food, they devour it</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0472</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">ʻAi a kau, ʻai a mu-a</p><p class="kumu-wa-line-pair__english">Eat and rest, eat and belch it up</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0473</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Ka ʻai [a] na a kauwa hewahewa</p><p class="kumu-wa-line-pair__english">Eating like common people</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0474</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">A pilihua wale ka ʻai [a]na</p><p class="kumu-wa-line-pair__english">Distressful is their eating</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0475</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O kele a hana ha-ná</p><p class="kumu-wa-line-pair__english">They move about and become heated</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0476</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O hana mai ulu kunewanewa</p><p class="kumu-wa-line-pair__english">Act as if exhausted</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0477</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Ke newa nei ka hele</p><p class="kumu-wa-line-pair__english">They stagger as they go</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0478</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O hele i ka ʻaina o Kolo</p><p class="kumu-wa-line-pair__english">Go in the land of crawlers</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0479</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka ohana o Kolo i ka po</p><p class="kumu-wa-line-pair__english">The family of crawlers born in the night</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0480</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Po--no</p><p class="kumu-wa-line-pair__english">Still it is night</p></div></article>
  </div>
</details>
</section>

<section class="kumu-section kumu-reveal">
  <h4>The sea creeps up to the land</h4>
  <chant lang="ʻŌlelo Hawaiʻi" title="Lines 380–384">
O hoʻokaha ke kai i ka ʻaina
O kolo aku, o kolo mai
O hoʻohua ka ohana o kolo
O kolo kua, o kolo alo
O pane[ʻe] ke alo, o hoʻohonua ke kua
  </chant>
  <primary-source cite="Martha Warren Beckwith, translation, The Kumulipo (1951), lines 380–384">
The sea creeps up to the land
Creeps backward, creeps forward
Producing the family of crawlers
Crawling behind, crawling in front
Advancing the front, settling down at the back
  </primary-source>
  <p>The verb of this wā is <em>kolo</em>, to creep or crawl, and the chant gives it first to the sea itself. The tide creeps backward and forward over the shore, and out of that motion comes <em>“ka ohana o kolo,”</em> the family of crawlers. The movement of the water and the movement of the creatures are named with the same word. The shoreline, the place where sea and land meet, is where this wā is born.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Those who produce eggs</h4>
  <p>Again two nights are the parents: Pō-panopano, the male, and Pō-lalo-wehi, the female (<src ref="beckwith-1951" at="lines 388–389">lines 388–389</src>). What they bring forth is named by how it reproduces:</p>
  <chant lang="ʻŌlelo Hawaiʻi" title="Lines 390–394">
Hanau kanaka hoʻoluʻa hua
Hoʻohua a lau i ka po aʻe nei
la nei la hoʻokuʻukuʻu
Ia nei la hoʻokaʻakaʻa
Kakaʻa kamaliʻi heʻe puʻeone
  </chant>
  <primary-source cite="Martha Warren Beckwith, translation, The Kumulipo (1951), lines 390–394">
Gave birth to those who produce eggs
Produce and multiply in the passing night
Here they are laid
Here they roll about
The children roll about, play in the sand
  </primary-source>
  <p>Then the night gives birth again and again: to rough-backed turtles, horn-billed turtles, dark-red turtles; to the small lobster; to sluggish geckos and sleek-skinned geckos; to clinging creatures, rough ones, sharp-nosed ones, mud dwellers and track leavers (<src ref="beckwith-1951" at="lines 396–412">lines 396–412</src>). Each line begins with the night: <em>“Hanau ka po ia…,”</em> the night gives birth to.</p>
  <p><span class="kumu-tier kumu-tier--established">Established</span> Sea turtles live in the ocean but come ashore to lay their eggs in sand, and the hatchlings make their way down the beach to the water. Geckos too lay eggs.</p>
  <p><span class="kumu-tier kumu-tier--comparison">Comparison</span> The chant’s picture, eggs laid on the shore and children rolling about in the sand, reads like close observation of a nesting beach. It also sits beside one of the great themes of evolutionary biology: animals with eggs that could be laid on land, rather than in water, were able to leave the water entirely. The chant does not say that. But its own order is telling: the sea creeps onto the land, and the first beings born there are named as egg-layers.</p>
  <p>One difference is worth keeping in view. In the chant the birds of Wā 3 come before the turtles and geckos of Wā 4. In the evolutionary record, birds descend from reptiles, and turtles are far older than birds. The chant’s order follows its own logic, from the air in Wā 3 down to the ground in Wā 4, not the order of the fossil record.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Nine namesakes</h4>
  <p>From line 413 the guardian pattern returns for the fourth time. In this wā every pair echoes. The land guardian’s name repeats or rhymes with the sea creature’s, all nine times:</p>
  <ul>
    <li>the <em>honu</em>, the turtle, guarded by the <em>kuhonua</em>, a maile seedling (<src ref="beckwith-1951" at="lines 414–415">lines 414–415</src>)</li>
    <li>the <em>wili</em>, a sea-borer, guarded by the <em>wiliwili</em> tree (<src ref="beckwith-1951" at="lines 420–421">lines 420–421</src>)</li>
    <li>the <em>aio</em>, a sea-worm, guarded by the <em>naio</em>, bastard sandalwood (<src ref="beckwith-1951" at="lines 426–427">lines 426–427</src>)</li>
    <li>the <em>okea</em> and the <em>ahakea</em> tree (<src ref="beckwith-1951" at="lines 432–433">lines 432–433</src>)</li>
    <li>the <em>wana</em>, the sea urchin, guarded by the thorny <em>wanawana</em> plant (<src ref="beckwith-1951" at="lines 438–439">lines 438–439</src>)</li>
    <li>the <em>nene</em> shellfish and the <em>manene</em> grass (<src ref="beckwith-1951" at="lines 444–445">lines 444–445</src>)</li>
    <li>the <em>liko</em> and the <em>piko</em> tree (<src ref="beckwith-1951" at="lines 450–451">lines 450–451</src>)</li>
    <li>the <em>opeope</em> jellyfish and the <em>oheohe</em> bamboo (<src ref="beckwith-1951" at="lines 456–457">lines 456–457</src>)</li>
    <li>the <em>nananana</em>, a sea spider, and the <em>nonanona</em> (<src ref="beckwith-1951" at="lines 462–463">lines 462–463</src>)</li>
  </ul>
  <p>Some echoes also carry a likeness: the spiny sea urchin is guarded by a thorny plant. Others are carried only in sound. Either way the shore is stitched together, one name on each side.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>The refrain, a fourth time</h4>
  <chant lang="ʻŌlelo Hawaiʻi" title="Lines 38, 170, 339 and 417">
He nuku, he wai ka ʻai a ka laʻau
He nuku, he kai ka ʻai a ka iʻa
He hua, he ʻiʻo ka ʻai a ka manu
He nuku, he laʻi ka ʻai a kolo
  </chant>
  <p>Plants, fish, birds, and now <em>kolo</em>, the crawlers, the word this wā has used from its first lines (<src ref="beckwith-1951" at="lines 381–382, 417">lines 381–382 and 417</src>). The food has changed again: <em>laʻi</em> stands where fresh water, sea, and fruit and flesh stood before. This writing does not guess at that word’s sense here; it is one to read with a Hawaiian dictionary and with Hawaiian scholars. As in Wā 2 and 3, the interlinear repeats the Wā 1 English beneath it.</p>
  <p>Across four wā the refrain has become a small, careful survey of who eats what. Whoever shaped it kept the frame and changed the one line that had to change.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>The land of crawlers</h4>
  <p>The wā ends with the crawlers in motion, <em>“with a dancing motion they go creeping and crawling,”</em> tails swinging, poking about, eating what is low, staggering as they go (<src ref="beckwith-1951" at="lines 467–477">lines 467–477</src>). The chant does not admire them. Their eating is <em>“like common people,”</em> Beckwith’s English for <em>kauwā hewahewa</em>, a phrase that brings the ranks of human society into a description of animals (<src ref="beckwith-1951" at="line 473">line 473</src>). The <em>“leaves of high chiefs”</em> of Wā 3 and the low eating of Wā 4 show that the chant’s genealogy of creatures is already being told by people who lived in a ranked world.</p>
  <chant lang="ʻŌlelo Hawaiʻi" title="Lines 478–480">
O hele i ka ʻaina o Kolo
Hanau ka ohana o Kolo i ka po
Po—no
  </chant>
  <primary-source cite="Martha Warren Beckwith, translation, The Kumulipo (1951), lines 478–480">
Go in the land of crawlers
The family of crawlers born in the night
Still it is night
  </primary-source>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Where this leads</h4>
  <p>Before this wā is <a href="#km-wa-03">Wā 3</a>, the ones that flew. After it, in <a href="#km-wa-05">Wā 5</a>, the pig is born, and the chant moves closer to the world of people. For the whole chant, return to <a href="#km-kumulipo">the Kumulipo</a>.</p>
  <p class="cv-source-note">Hawaiian text and English from <src ref="beckwith-1951" at="lines 378–480">Beckwith’s 1951 edition</src>, read through David Stampe’s interlinear. Where the interlinear repeats an English line that no longer matches the Hawaiian, as in the refrain, this writing says so rather than quoting it as a translation.</p>
</section>

<reflect title="Questions to sit with">
The chant uses one word, kolo, for the tide creeping over the shore and for the creatures born there. What do you notice when a movement of the land and a movement of life share a name?
All nine guardian pairs in this wā echo each other’s names. What relationships in your own place are carried in names?
The chant describes the crawlers in the language of human rank. Where does the way we describe other beings reveal more about us than about them?
</reflect>
`
            },
            {
              id:       'km-wa-05',
              num:      'KM·W05',
              title:    'Wā 5 — Wā o ka Puaʻa: Pigs and Human Social Diversity',
              readTime: '15 min',
              image:    'assets/images/kumulipo/wa-5.png',
              content: `
<section class="kumu-hero kumu-reveal">
  <p class="kumu-hero__eyebrow">Kumulipo · Ka Wā Elima · Lines 481–538</p>
  <h2 class="kumu-hero__title">Wā 5 — The Night-Digger</h2>
  <p class="kumu-hero__subtitle">Wā o ka Puaʻa · the pig, the land it heaps up, and the many kinds who follow</p>
  <p class="kumu-hero__lead">A night called Kapokanokano, the Night-digger, takes Pō-lalo-uli as his wife. With a beaked nose that digs the earth he heaps up the land and works the taro patches, and the land increases tenfold. Then the night gives birth to a long line of kinds, named by their heads, their bodies and their natures. The world of people is coming close. It is still night.</p>
</section>

<facts>58::Lines in this wā|28::Kinds born in one long list|“ʻumi he au”::Tenfold, the increase of the land|Po—no::Its last word: still it is night</facts>

<section class="kumu-section kumu-reveal">
  <h4>The chant</h4>
  <p class="kumu-section__intro">The whole of Wā 5, Hawaiian with Beckwith’s English beneath each line.</p>
  <details class="kumu-wa-whole" open>
  <summary>The whole of Wā 5 · lines 481–538 · Hawaiian with Beckwith’s English</summary>
  <div class="kumu-wa-full-chant" data-kumulipo-wa-lines="5">
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0481</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O kuhele ke au ia Kapokanokano</p><p class="kumu-wa-line-pair__english">The time arrives for Po-kanokano</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0482</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O hoʻomau i ke ahu o Polalouli</p><p class="kumu-wa-line-pair__english">To increase the progeny of Po-lalo-uli</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0483</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O ka uli ʻiliuli makamaka hou</p><p class="kumu-wa-line-pair__english">Dark is the skin of the new generation</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0484</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">ʻIliuli o ka hiwahiwa Polalouli</p><p class="kumu-wa-line-pair__english">Black is the skin of the beloved Po-lalo-uli</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0485</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Moe a wahine ia Kapokanokano</p><p class="kumu-wa-line-pair__english">Who sleeps as a wife to the Night-digger</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0486</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O ke kanokano o ka ihu nuku ʻeli honua</p><p class="kumu-wa-line-pair__english">The beaked nose that digs the earth is erected</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0487</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Eʻeku i ka moku e kupu a puʻu</p><p class="kumu-wa-line-pair__english">Let it dig at the land, increase it, heap it up</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0488</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">E hoʻopalipali [a]na ke kua</p><p class="kumu-wa-line-pair__english">Walling it up at the back</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0489</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hoʻopalipali ke alo</p><p class="kumu-wa-line-pair__english">Walling it up in front</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0490</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O ke kama a puaʻa i hanau</p><p class="kumu-wa-line-pair__english">The pig child is born</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0491</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hoʻohale uka i ka nahelehele</p><p class="kumu-wa-line-pair__english">Lodges inland in the bush</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0492</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hoʻomaha i ka loʻiloʻi o Loʻiloa</p><p class="kumu-wa-line-pair__english">Cultivates the water taro patches of Loʻiloa</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0493</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O ʻumi he au ka moku</p><p class="kumu-wa-line-pair__english">Tenfold is the increase of the island</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0494</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O ʻumi he au ka ʻaina</p><p class="kumu-wa-line-pair__english">Tenfold the increase of the land</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0495</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Ka ʻaina a Kapokanokano i noho ai</p><p class="kumu-wa-line-pair__english">The land where the Night-digger dwelt</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0496</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Oliuliu ke ala i maʻawe nei</p><p class="kumu-wa-line-pair__english">Long is the line of his ancestry</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0497</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O ka maʻawe hulu hiwa o ka puaʻa</p><p class="kumu-wa-line-pair__english">The ancient line of the pig of chief blood</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0498</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka puaʻa hiwahiwa i ke au</p><p class="kumu-wa-line-pair__english">The pig of highest rank born in the time</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0499</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Ke au a Kapokanokano i noho ai</p><p class="kumu-wa-line-pair__english">The time when the Night-digger lived</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0500</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Moe a po ia Polalouli</p><p class="kumu-wa-line-pair__english">And slept with Po-lalo-uli</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0501</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka po</p><p class="kumu-wa-line-pair__english">The night gave birth</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0502</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ke Poʻowaʻawaʻa, he waʻawaʻa kona</p><p class="kumu-wa-line-pair__english">Born were the peaked-heads, they were clumsy ones</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0503</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ke Poʻopahapaha, he pahapaha laha</p><p class="kumu-wa-line-pair__english">Born were the flat-heads, they were braggarts</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0504</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ke Poʻohiwahiwa, he hiwahiwa luna</p><p class="kumu-wa-line-pair__english">Born were the angular-heads, they were esteemed</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0505</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ke Poʻohaole, he haole kela</p><p class="kumu-wa-line-pair__english">Born were the fair-haired, they were strangers</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0506</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ke Poʻomahakea, he keakea ka ʻili</p><p class="kumu-wa-line-pair__english">Born were the blonds, their skin was white</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0507</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ke Poʻoapahu, he huluhulu kala</p><p class="kumu-wa-line-pair__english">Born were those with retreating foreheads, they were bushy haired</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0508</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ke Poʻomeumeu, he meumeu kona</p><p class="kumu-wa-line-pair__english">Born were the blunt-heads, their heads were round</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0509</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ke Poʻoauli, he uliuli kona</p><p class="kumu-wa-line-pair__english">Born were the dark-heads, they were dark</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0510</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Hewahewa, he hewahewa kona</p><p class="kumu-wa-line-pair__english">Born were the common class, they were unsettled</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0511</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Lawalawa, he lawalawa kela</p><p class="kumu-wa-line-pair__english">Born were the working class, they were workers</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0512</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Hoʻoipo, he hoʻoipoipo kona</p><p class="kumu-wa-line-pair__english">Born were the favorites, they were courted</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0513</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Hulu, a he ʻaʻaia kona</p><p class="kumu-wa-line-pair__english">Born were the slave class, and wild was their nature</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0514</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Hulupiʻi, he piʻipiʻi kona</p><p class="kumu-wa-line-pair__english">Born were the cropped-haired, they were the picked men</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0515</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Meleoli, he melamela kona</p><p class="kumu-wa-line-pair__english">Born were the song chanters, they were indolent [?]</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0516</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Haʻupa, he haʻupa nuinui</p><p class="kumu-wa-line-pair__english">Born were the big bellies, big eaters were they</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0517</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Hilahila, he hilahila kona</p><p class="kumu-wa-line-pair__english">Born were the timid ones, bashful were they</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0518</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ke Kenakena, he kenakena ia</p><p class="kumu-wa-line-pair__english">Born were the messengers, they were sent here and there</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0519</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Luheluhe, he luheluhe kona</p><p class="kumu-wa-line-pair__english">Born were the slothful, they were lazy</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0520</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Piʻiʻawaʻawa, he ʻawaʻawa kona</p><p class="kumu-wa-line-pair__english">Born were the stingy, they were sour</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0521</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Liʻiliʻi, he liʻiliʻi kona</p><p class="kumu-wa-line-pair__english">Born were the puny, they were feeble ones</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0522</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Makuakua, he kuakua kona</p><p class="kumu-wa-line-pair__english">Born were the thickset, they were stalwart</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0523</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Halahala, he lei hala kona</p><p class="kumu-wa-line-pair__english">Born were the broad-chested, broad was their badge in battle</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0524</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Eweewe, he eweewe kona</p><p class="kumu-wa-line-pair__english">Born were the family men, they were home lovers</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0525</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Huelo-maewa, he aewe kona</p><p class="kumu-wa-line-pair__english">Born were the mixed breeds, they had no fixed line of descent</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0526</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Hululiha, he lihelihe kona</p><p class="kumu-wa-line-pair__english">Born were the lousy-headed, they were lice infested</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0527</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Pukaua, he kaua hope kona</p><p class="kumu-wa-line-pair__english">Born were the war leaders, men followed after them</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0528</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Meheʻula, he ʻulaʻula ia</p><p class="kumu-wa-line-pair__english">Born were the high chiefs, they were ruddy</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0529</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka Puʻuwelu, he weluwelu kona</p><p class="kumu-wa-line-pair__english">Born were the stragglers, they were dispersed</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0530</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O kana ia welu keia</p><p class="kumu-wa-line-pair__english">Scattered here and there</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0531</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Laha ai kama o Loʻiloa</p><p class="kumu-wa-line-pair__english">The children of Loʻiloa multiplied</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0532</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O ululoa ka ʻaina o Mohala</p><p class="kumu-wa-line-pair__english">The virgin land sprang into bloom</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0533</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">E kuʻu mai ana i ka ipu makemake</p><p class="kumu-wa-line-pair__english">The gourd of desire was loosened</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0534</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O makemake kini peleleu</p><p class="kumu-wa-line-pair__english">With desire to extend the family line</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0535</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O mele ke amo a Oma kini</p><p class="kumu-wa-line-pair__english">To carry on the fruit of Oma’s descendants,</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0536</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">A pili ka hanauna a Kapokanokano</p><p class="kumu-wa-line-pair__english">The generations from the Night-digger</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0537</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">I ka po nei la--</p><p class="kumu-wa-line-pair__english">In that period of the past</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0538</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Po--no</p><p class="kumu-wa-line-pair__english">Still it is night</p></div></article>
  </div>
</details>
</section>

<section class="kumu-section kumu-reveal">
  <h4>The nose that digs the earth</h4>
  <chant lang="ʻŌlelo Hawaiʻi" title="Lines 485–494">
Moe a wahine ia Kapokanokano
O ke kanokano o ka ihu nuku ʻeli honua
Eʻeku i ka moku e kupu a puʻu
E hoʻopalipali [a]na ke kua
Hoʻopalipali ke alo
O ke kama a puaʻa i hanau
Hoʻohale uka i ka nahelehele
Hoʻomaha i ka loʻiloʻi o Loʻiloa
O ʻumi he au ka moku
O ʻumi he au ka ʻaina
  </chant>
  <primary-source cite="Martha Warren Beckwith, translation, The Kumulipo (1951), lines 485–494">
Who sleeps as a wife to the Night-digger
The beaked nose that digs the earth is erected
Let it dig at the land, increase it, heap it up
Walling it up at the back
Walling it up in front
The pig child is born
Lodges inland in the bush
Cultivates the water taro patches of Loʻiloa
Tenfold is the increase of the island
Tenfold the increase of the land
  </primary-source>
  <p>The pig enters the chant as a worker of the land. Its snout digs, heaps up, walls in front and behind, and its work is the work of a farmer: <em>“cultivates the water taro patches.”</em> The result is not damage but increase: <em>“ʻumi he au ka moku,”</em> tenfold the island, tenfold the land. The pig has a long ancestry of its own, <em>“the ancient line of the pig of chief blood,”</em> and <em>“the pig of highest rank”</em> is born in its time (<src ref="beckwith-1951" at="lines 496–498">lines 496–498</src>).</p>
  <p>Wā 4 ended with the crawlers eating low. Wā 5 begins with a being whose digging makes the land fruitful. The chant has moved from creatures that live on the land to a creature that changes it.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>A relative who came by canoe</h4>
  <p><span class="kumu-tier kumu-tier--established">Established</span> Pigs are not native to Hawaiʻi. They came with the voyaging ancestors of Kānaka Maoli, carried across the ocean with dogs, chickens and the plants people needed. The pig of this wā, like the rat and dog of the next two, is a companion of people, and its arrival is bound to theirs.</p>
  <p><span class="kumu-tier kumu-tier--established">Established</span> Today, feral pigs, descended from both Polynesian and later European pigs, are among the most serious threats to Hawaiʻi’s native forests. Their rooting tears up the forest floor, spreads invasive plants and leaves wallows where mosquitoes breed, and mosquitoes carry the avian malaria that has driven many native birds toward extinction.</p>
  <p><span class="kumu-tier kumu-tier--comparison">Comparison</span> The chant’s pig and the forest’s pig are the same animal seen in two relationships. In the chant the digging is held inside cultivation, inside the loʻi, inside a genealogy with obligations. In the forest it has no such place, and the same rooting that once heaped up taro land now undoes a forest. Read alongside the birds lost from Wā 3, this wā asks what happens to a relative when the relationship that held it is broken.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>The many kinds</h4>
  <p>Then the night gives birth, and the chant names twenty-eight kinds in a single rush, each with a phrase about its nature (<src ref="beckwith-1951" at="lines 501–529">lines 501–529</src>). The first are named by their heads, <em>poʻo</em>: peaked, flat, angular, round, dark. Then by role and temperament: workers, favourites, messengers, war leaders, high chiefs; the timid, the stingy, the lazy, the stalwart, the home lovers, the stragglers.</p>
  <chant lang="ʻŌlelo Hawaiʻi" title="Lines 511, 518, 524, 527–528">
Hanau ka Lawalawa, he lawalawa kela
Hanau ke Kenakena, he kenakena ia
Hanau ka Eweewe, he eweewe kona
Hanau ka Pukaua, he kaua hope kona
Hanau ka Meheʻula, he ʻulaʻula ia
  </chant>
  <primary-source cite="Martha Warren Beckwith, translation, The Kumulipo (1951), lines 511, 518, 524, 527–528">
Born were the working class, they were workers
Born were the messengers, they were sent here and there
Born were the family men, they were home lovers
Born were the war leaders, men followed after them
Born were the high chiefs, they were ruddy
  </primary-source>
  <p>The pattern of each line is the same: a name is born, and then the name is explained by doubling it, <em>he lawalawa kela</em>, <em>he eweewe kona</em>. The list reads like a survey of a whole society, its ranks and its characters, before any single human ancestor has been named. It is as if the chant must first make room for every kind of person before it can begin the human genealogy.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Reading a 1951 translation</h4>
  <p>This is the wā where Beckwith’s English most needs care. Several of her renderings carry the assumptions of her own time: she gives <em>“the slave class”</em> for <em>Hulu</em> (line 513), <em>“the mixed breeds, they had no fixed line of descent”</em> for <em>Huelo-maewa</em> (line 525), and <em>“the fair-haired, they were strangers”</em> for <em>Poʻohaole</em> (line 505). These are her readings of short, doubled Hawaiian names, some marked with her own question marks elsewhere in the list. They are quoted here in the full chant because they are what her edition says, and because a reader deserves to see them.</p>
  <p>They should not be taken as the last word on what the Hawaiian lines mean. The names are built from words that carry many senses, and Hawaiian scholars have read this passage in their own ways. This is one of the places where Queen Liliʻuokalani’s translation (<src ref="liliuokalani-1897">Liliʻuokalani, 1897</src>) and Hawaiian scholarship (<src ref="johnson-1981">Johnson, 1981</src>) most need to be read beside Beckwith before anything firm is said. Neither has yet been read for this page.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>The gourd of desire</h4>
  <chant lang="ʻŌlelo Hawaiʻi" title="Lines 531–538">
Laha ai kama o Loʻiloa
O ululoa ka ʻaina o Mohala
E kuʻu mai ana i ka ipu makemake
O makemake kini peleleu
O mele ke amo a Oma kini
A pili ka hanauna a Kapokanokano
I ka po nei la--
Po—no
  </chant>
  <primary-source cite="Martha Warren Beckwith, translation, The Kumulipo (1951), lines 531–538">
The children of Loʻiloa multiplied
The virgin land sprang into bloom
The gourd of desire was loosened
With desire to extend the family line
To carry on the fruit of Oma’s descendants,
The generations from the Night-digger
In that period of the past
Still it is night
  </primary-source>
  <p>The wā closes on increase: children multiply, the land blooms, and <em>“the gourd of desire was loosened, with desire to extend the family line.”</em> The language of genealogy is now the language of human longing. The digging of the pig, the blooming of the land and the desire for descendants are one movement. And still it is night.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Where this leads</h4>
  <p>Before this wā is <a href="#km-wa-04">Wā 4</a>, the sea creeping onto the land. After it, in <a href="#km-wa-06">Wā 6</a>, the rats are born, another companion of people. For the whole chant, return to <a href="#km-kumulipo">the Kumulipo</a>.</p>
  <p class="cv-source-note">Hawaiian text and English from <src ref="beckwith-1951" at="lines 481–538">Beckwith’s 1951 edition</src>, read through David Stampe’s interlinear. Beckwith’s English is hers, and is labelled as hers, including where it reflects the views of her time.</p>
</section>

<reflect title="Questions to sit with">
In the chant the pig’s digging increases the land tenfold; in today’s forests the same digging destroys. What holds a powerful relative in right relationship, and what happens when that is lost?
The chant names twenty-eight kinds of people, by body, role and temperament, before naming any single ancestor. What does it mean that a genealogy makes room for every kind?
Beckwith’s 1951 English carries the assumptions of her time. How do you read an old translation honestly, neither discarding it nor letting it have the last word?
</reflect>
`
            },
            {
              id:       'km-wa-06',
              num:      'KM·W06',
              title:    'Wā 6 — Wā o ka ʻIole: Chiefly Lines, Cultivation, and Rats',
              readTime: '12 min',
              image:    'assets/images/kumulipo/wa-6.png',
              content: `
<section class="kumu-hero kumu-reveal">
  <p class="kumu-hero__eyebrow">Kumulipo · Ka Wā Eono · Lines 539–565</p>
  <h2 class="kumu-hero__title">Wā 6 — The Night Begins to Fall Away</h2>
  <p class="kumu-hero__subtitle">Wā o ka ʻIole · cultivation, the rats, and the little tolls of the land</p>
  <p class="kumu-hero__lead">The shortest wā so far opens on cultivated land, full of kapu, with food grown by the streams and by the sea. Then come the rats: the parents in their holes, the little ones huddled together, taking their small tolls. Their parents are nights with new names, the night falling away and the night creeping away. Darkness is beginning to leave.</p>
</section>

<facts>27::Lines in this wā|“Pohiolo”::The night falling away|“Poneʻeaku”::The night creeping away|Po—no::Its last word: still it is night</facts>

<section class="kumu-section kumu-reveal">
  <h4>The chant</h4>
  <p class="kumu-section__intro">The whole of Wā 6, Hawaiian with Beckwith’s English beneath each line.</p>
  <details class="kumu-wa-whole" open>
  <summary>The whole of Wā 6 · lines 539–565 · Hawaiian with Beckwith’s English</summary>
  <div class="kumu-wa-full-chant" data-kumulipo-wa-lines="6">
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0539</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O kupukupu kahili o Kua-ka-mano</p><p class="kumu-wa-line-pair__english">Many new fines of chiefs spring up</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0540</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O kuku ka mahimahi, o ka pihapiha kapu</p><p class="kumu-wa-line-pair__english">Cultivation arises, full of taboos</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0541</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O ka holo [a]na kuwaluwalu ka linalina</p><p class="kumu-wa-line-pair__english">[They go about scratching at the wet lands</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0542</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Holi [a]na, hoʻomaka, hoʻomakamaka ka ʻai</p><p class="kumu-wa-line-pair__english">It sprouts, the first blades appear, the food is ready] [?]</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0543</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Ka ʻai ana ka piʻipiʻi wai</p><p class="kumu-wa-line-pair__english">Food grown by the water courses</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0544</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Ka ʻai ana ka piʻipiʻi kai</p><p class="kumu-wa-line-pair__english">Food grown by the sea</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0545</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Ka henehene a lualua</p><p class="kumu-wa-line-pair__english">Plentiful and heaped up</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0546</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Noho poʻopoʻo ka ʻiole makua</p><p class="kumu-wa-line-pair__english">The parent rats dwell in holes</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0547</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Noho pupiʻi ka ʻiole liʻiliʻi</p><p class="kumu-wa-line-pair__english">The little rats huddle together</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0548</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O ka hulu ai malama</p><p class="kumu-wa-line-pair__english">Those who mark the seasons</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0549</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">ʻUku liʻi o ka ʻaina</p><p class="kumu-wa-line-pair__english">Little tolls from the land</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0550</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">ʻUku liʻi o ka wai</p><p class="kumu-wa-line-pair__english">Little tolls from the water courses</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0551</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O mehe[u] ka ʻakiʻaki a nei[a] haʻula</p><p class="kumu-wa-line-pair__english">Trace of the nibblings of these brown-coated ones</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0552</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O lihilihi kuku</p><p class="kumu-wa-line-pair__english">With whiskers upstanding</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0553</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O peʻepeʻe a uma</p><p class="kumu-wa-line-pair__english">They hide here and there</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0554</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He ʻiole ko uka, he ʻiole ko kai</p><p class="kumu-wa-line-pair__english">A rat in the upland, a rat by the sea</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0555</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He ʻiole holo i ka uaua</p><p class="kumu-wa-line-pair__english">A rat running beside the wave</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0556</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau laua a ka Pohiolo</p><p class="kumu-wa-line-pair__english">Born to the two, child of the Night-falling-away</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0557</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau laua a ka Poneʻeaku</p><p class="kumu-wa-line-pair__english">Born to the two, child of the Night-creeping-away</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0558</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He neneʻe ka holo a ka ʻiole ʻuku</p><p class="kumu-wa-line-pair__english">The little child creeps as it moves</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0559</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He mahimahi ka lele a ka ʻiole ʻuku</p><p class="kumu-wa-line-pair__english">The little child moves with a spring</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0560</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He lalama i ka ʻiliʻili</p><p class="kumu-wa-line-pair__english">Pilfering at the rind</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0561</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Ka ʻiliʻili hua ʻohiʻa, hua ʻole o ka uka</p><p class="kumu-wa-line-pair__english">Rind of the ʻohiʻa fruit, not a fruit of the upland</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0562</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He pepe kama a ka po, hiolo i hanau</p><p class="kumu-wa-line-pair__english">A tiny child born as the darkness falls away</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0563</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He lele kama a laua o ka po neʻe aku</p><p class="kumu-wa-line-pair__english">A springing child born as the darkness creeps away</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0564</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O kama a uli a kama i ka po, nei la</p><p class="kumu-wa-line-pair__english">Child of the dark and child in the night now here</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0565</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Po--no</p><p class="kumu-wa-line-pair__english">Still it is night</p></div></article>
  </div>
</details>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Food by the streams, food by the sea</h4>
  <p>The wā begins in a cultivated world. <em>“Cultivation arises, full of taboos,”</em> Beckwith renders line 540, and then the food comes up: <em>“Ka ʻai ana ka piʻipiʻi wai, Ka ʻai ana ka piʻipiʻi kai,”</em> food grown by the water courses, food grown by the sea, plentiful and heaped up (<src ref="beckwith-1951" at="lines 540–545">lines 540–545</src>). The pig of Wā 5 dug the taro patches; now the harvest stands ready. Kapu, the ordering of what may and may not be done, has entered the chant together with cultivation.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>The rats and their little tolls</h4>
  <chant lang="ʻŌlelo Hawaiʻi" title="Lines 546–555">
Noho poʻopoʻo ka ʻiole makua
Noho pupiʻi ka ʻiole liʻiliʻi
O ka hulu ai malama
ʻUku liʻi o ka ʻaina
ʻUku liʻi o ka wai
O mehe[u] ka ʻakiʻaki a nei[a] haʻula
O lihilihi kuku
O peʻepeʻe a uma
He ʻiole ko uka, he ʻiole ko kai
He ʻiole holo i ka uaua
  </chant>
  <primary-source cite="Martha Warren Beckwith, translation, The Kumulipo (1951), lines 546–555">
The parent rats dwell in holes
The little rats huddle together
Those who mark the seasons
Little tolls from the land
Little tolls from the water courses
Trace of the nibblings of these brown-coated ones
With whiskers upstanding
They hide here and there
A rat in the upland, a rat by the sea
A rat running beside the wave
  </primary-source>
  <p>This is some of the most closely watched description in the chant: the parent rats in their holes, the young huddled together, the nibble marks, the whiskers, the hiding. And the rats are placed exactly where the harvest is. The food grows by the streams and by the sea; the rats take <em>“little tolls from the land, little tolls from the water courses,”</em> a rat in the upland and a rat by the sea. The chant does not curse them. It names their share.</p>
  <p>They pilfer at the rind of the ʻōhiʻa fruit (<src ref="beckwith-1951" at="lines 560–561">lines 560–561</src>), and they move as rats move: the little one creeps, and then it springs (<src ref="beckwith-1951" at="lines 558–559">lines 558–559</src>).</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>The night falling away</h4>
  <chant lang="ʻŌlelo Hawaiʻi" title="Lines 556–557 and 562–565">
Hanau laua a ka Pohiolo
Hanau laua a ka Poneʻeaku
He pepe kama a ka po, hiolo i hanau
He lele kama a laua o ka po neʻe aku
O kama a uli a kama i ka po, nei la
Po—no
  </chant>
  <primary-source cite="Martha Warren Beckwith, translation, The Kumulipo (1951), lines 556–557 and 562–565">
Born to the two, child of the Night-falling-away
Born to the two, child of the Night-creeping-away
A tiny child born as the darkness falls away
A springing child born as the darkness creeps away
Child of the dark and child in the night now here
Still it is night
  </primary-source>
  <p>Look at the names of the parent nights across the wā. In Wā 2 they were Pō-uliuli and Pō-wehiwehi, deep dark and obscure. In Wā 3, black night and groping night, already breaking into dawn. Here they are <em>Pōhiolo</em> and <em>Pōneʻeaku</em>, the night falling away and the night creeping away. The night is still the parent, but it is leaving. The rats are born at the edge of darkness, and the wā still closes, <em>“Po—no.”</em></p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>A companion that came with people</h4>
  <p><span class="kumu-tier kumu-tier--established">Established</span> The rat of old Hawaiʻi, the Polynesian rat, was carried across the Pacific in voyaging canoes, as the pig was. Wherever Polynesians settled, it came too. On many islands it fed on seeds and on the eggs and young of ground-nesting birds, and it changed island ecosystems.</p>
  <p><span class="kumu-tier kumu-tier--leading">Debated in research</span> How much the rat, rather than people clearing land, contributed to the loss of Hawaiʻi’s lowland forests is still argued among researchers.</p>
  <p><span class="kumu-tier kumu-tier--comparison">Comparison</span> The chant places the rat inside the household of the land: a creature that takes a small toll from the harvest of upland and shore. Modern ecology adds that small tolls, taken by many, over centuries, can reshape a forest. Both are ways of naming the same relationship; one counts it in a single harvest, the other across a thousand years.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Where this leads</h4>
  <p>Before this wā is <a href="#km-wa-05">Wā 5</a>, the Night-digger. After it, in <a href="#km-wa-07">Wā 7</a>, fear and awe fall on the mountain top, and the dog is born of the night creeping away. For the whole chant, return to <a href="#km-kumulipo">the Kumulipo</a>.</p>
  <p class="cv-source-note">Hawaiian text and English from <src ref="beckwith-1951" at="lines 539–565">Beckwith’s 1951 edition</src>, read through David Stampe’s interlinear. Lines 541–542 are bracketed and queried in Beckwith’s own English and are not quoted here.</p>
</section>

<reflect title="Questions to sit with">
The chant names the rats’ share of the harvest as “little tolls” rather than theft. How would it change things to see the small takings of other beings as a share rather than a loss?
The parent nights are now named as falling away and creeping away. What changes in you when darkness begins to leave, before light has fully come?
A single small toll is nothing; many over centuries can reshape a forest. Where in your own life do small takings add up?
</reflect>
`
            },
            {
              id:       'km-wa-07',
              num:      'KM·W07',
              title:    'Wā 7 — Wā o ka ʻĪlio: Dogs, Bats, and Sacred Dread',
              readTime: '12 min',
              image:    'assets/images/kumulipo/wa-7.png',
              content: `
<section class="kumu-hero kumu-reveal">
  <p class="kumu-hero__eyebrow">Kumulipo · Ka Wā Ehiku · Lines 566–594</p>
  <h2 class="kumu-hero__title">Wā 7 — Fear on the Mountain Top</h2>
  <p class="kumu-hero__subtitle">Wā o ka ʻĪlio · awe, the dog, and the last of the night</p>
  <p class="kumu-hero__lead">The seventh wā opens with a voice afraid on a mountain top: afraid of the night going and the night coming, of the breaking of law, of the place of offering. The dog is born of the night creeping away, and offered. Then naked ones walk without covering, young growth comes out from the slime, and the wā ends “in the time when men came from afar.” It is the last wā of night.</p>
</section>

<facts>29::Lines in this wā|“He ano…”::Fear, named five times|“ʻolohe”::The naked ones, who lead toward people|Po—no::The last time a wā ends in night</facts>

<section class="kumu-section kumu-reveal">
  <h4>The chant</h4>
  <p class="kumu-section__intro">The whole of Wā 7, Hawaiian with Beckwith’s English beneath each line.</p>
  <details class="kumu-wa-whole" open>
  <summary>The whole of Wā 7 · lines 566–594 · Hawaiian with Beckwith’s English</summary>
  <div class="kumu-wa-full-chant" data-kumulipo-wa-lines="7">
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0566</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O kau ke anoano, iaʻu kualono</p><p class="kumu-wa-line-pair__english">Fear falls upon me on the mountain top</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0567</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He ano no ka po haneʻe aku</p><p class="kumu-wa-line-pair__english">Fear of the passing night</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0568</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He ano no ka po haneʻe mai</p><p class="kumu-wa-line-pair__english">Fear of the night approaching</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0569</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He ano no ka po pihapiha</p><p class="kumu-wa-line-pair__english">Fear of the pregnant night</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0570</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He ano no ka haʻihaʻi</p><p class="kumu-wa-line-pair__english">Fear of the breach of the law</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0571</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He weliweli ka nuʻu a hoʻomoali</p><p class="kumu-wa-line-pair__english">Dread of the place of offering and the narrow trail</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0572</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He weliweli ka ʻai a keʻe koe koena</p><p class="kumu-wa-line-pair__english">Dread of the food and the waste part remaining</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0573</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He weliweli a ka po haneʻe aku</p><p class="kumu-wa-line-pair__english">Dread of the receding night</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0574</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He ʻiliʻilihia na ka po heʻe mai</p><p class="kumu-wa-line-pair__english">Awe of the night approaching</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0575</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He ʻili[hia] ʻilio kama a ka po h[an]eʻe aku</p><p class="kumu-wa-line-pair__english">Awe of the dog child of the Night-creeping-away</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0576</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He ʻilio kama a ka po heʻe mai</p><p class="kumu-wa-line-pair__english">A dog child of the Night-creeping-hither</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0577</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He ʻilio ʻiʻi, he ʻilio, ʻaʻa</p><p class="kumu-wa-line-pair__english">A dark red dog, a brindled dog</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0578</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He ʻilio ʻolohe na ka lohelohe</p><p class="kumu-wa-line-pair__english">A hairless dog of the hairless ones</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0579</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He ʻilio alana na ka ʻaʻalua</p><p class="kumu-wa-line-pair__english">A dog as an offering for the oven</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0580</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He manu ke haʻi o Pulepule</p><p class="kumu-wa-line-pair__english">Palatable is the sacrifice for supplication</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0581</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O mihi i ke anuanu, huluhulu ʻole</p><p class="kumu-wa-line-pair__english">Pitiful in the cold without covering</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0582</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O mihi i ka welawela i ke ʻaʻahu ʻole</p><p class="kumu-wa-line-pair__english">Pitiful in the heat without a garment</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0583</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hele wale i ke ala o Malama</p><p class="kumu-wa-line-pair__english">He goes naked on the way to Malama</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0584</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Kanahaʻi a ka po i na kama</p><p class="kumu-wa-line-pair__english">[Where] the night ends for the children [of night]</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0585</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Mai ka uluulu a ka welewele--a</p><p class="kumu-wa-line-pair__english">From the growth and the parching [?]</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0586</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Mai ka nahu [a]na a ka nenehe</p><p class="kumu-wa-line-pair__english">From the cutting off and the quiet [?]</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0587</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O Hula ka makani kona hoa</p><p class="kumu-wa-line-pair__english">The driving Hula wind his companion</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0588</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O ke kaikaina muli o ka Lohelohe no</p><p class="kumu-wa-line-pair__english">Younger brother of the naked ones, the ʻOlohe</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0589</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Puka ka peʻapeʻa lohelohe</p><p class="kumu-wa-line-pair__english">Out from the slime come rootlets</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0590</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Puka ka peʻapeʻa huluhulu</p><p class="kumu-wa-line-pair__english">Out from the slime comes young growth</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0591</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Puka ka peʻapeʻa lau manamana</p><p class="kumu-wa-line-pair__english">Out from the slime come branching leaves</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0592</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Puka ka peʻapeʻa haneʻe aku</p><p class="kumu-wa-line-pair__english">Out from the slime comes outgrowth</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0593</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">A ka po heʻenalu mai i hanau</p><p class="kumu-wa-line-pair__english">Born in the time when men came from afar</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0594</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Po--no</p><p class="kumu-wa-line-pair__english">Still it is night</p></div></article>
  </div>
</details>
</section>

<section class="kumu-section kumu-reveal">
  <h4>A voice afraid</h4>
  <chant lang="ʻŌlelo Hawaiʻi" title="Lines 566–572">
O kau ke anoano, iaʻu kualono
He ano no ka po haneʻe aku
He ano no ka po haneʻe mai
He ano no ka po pihapiha
He ano no ka haʻihaʻi
He weliweli ka nuʻu a hoʻomoali
He weliweli ka ʻai a keʻe koe koena
  </chant>
  <primary-source cite="Martha Warren Beckwith, translation, The Kumulipo (1951), lines 566–572">
Fear falls upon me on the mountain top
Fear of the passing night
Fear of the night approaching
Fear of the pregnant night
Fear of the breach of the law
Dread of the place of offering and the narrow trail
Dread of the food and the waste part remaining
  </primary-source>
  <p>Until now the chant has spoken mostly in the third person: born was this, born was that. Here a voice says <em>iaʻu</em>, upon me, and what it feels is fear. Not fear of an animal or a storm, but of the night itself, going and coming and full, and of the human order now in place: <em>“the breach of the law,”</em> <em>“the place of offering.”</em> The kapu that entered with cultivation in Wā 6 has become something one can break, and something to dread.</p>
  <p>This is the threshold before people are born. The chant marks it not with triumph but with awe.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>The dog child of the night creeping away</h4>
  <chant lang="ʻŌlelo Hawaiʻi" title="Lines 575–579">
He ʻili[hia] ʻilio kama a ka po h[an]eʻe aku
He ʻilio kama a ka po heʻe mai
He ʻilio ʻiʻi, he ʻilio, ʻaʻa
He ʻilio ʻolohe na ka lohelohe
He ʻilio alana na ka ʻaʻalua
  </chant>
  <primary-source cite="Martha Warren Beckwith, translation, The Kumulipo (1951), lines 575–579">
Awe of the dog child of the Night-creeping-away
A dog child of the Night-creeping-hither
A dark red dog, a brindled dog
A hairless dog of the hairless ones
A dog as an offering for the oven
  </primary-source>
  <p>The dog is born of the same kind of night as the rats, a night creeping away. It is described by its coat, dark red, brindled, hairless, and by its use: <em>“a dog as an offering for the oven.”</em> In this wā the dog belongs to the world of sacrifice that the voice fears: <em>“palatable is the sacrifice for supplication”</em> (<src ref="beckwith-1951" at="line 580">line 580</src>).</p>
  <p><span class="kumu-tier kumu-tier--established">Established</span> Like the pig and the rat, the dog came to Hawaiʻi in voyaging canoes. Pig, rat and dog, the companions of Wā 5, 6 and 7, are exactly the animals Polynesian voyagers carried with them.</p>
  <p><span class="kumu-tier kumu-tier--comparison">Comparison</span> That makes the order of these three wā striking. In the evolutionary record pigs, rats and dogs are mammals that appeared long before humans, but not in this part of the world. In the chant they come just before people, in the very order that people would have known them: as the animals that travelled with the ancestors. The chant’s sequence here follows the arrival of a people, not the age of a species.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>The naked ones</h4>
  <p>Then the chant turns to someone pitiful: <em>“Pitiful in the cold without covering, pitiful in the heat without a garment,”</em> going naked on the way to Malama, with the driving Hula wind as his companion, <em>“younger brother of the naked ones, the ʻOlohe”</em> (<src ref="beckwith-1951" at="lines 581–588">lines 581–588</src>). The word <em>ʻolohe</em>, hairless, has just been used for a dog (line 578). Now it names the naked ones, and in Wā 8 it will name people: <em>“ʻOlohelohe kane hanau i ke ao,”</em> naked was man born in the day (<src ref="beckwith-1951" at="line 633">line 633</src>). One word carries the chant from the hairless dog to the first humans.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Out from the slime, and the last night</h4>
  <chant lang="ʻŌlelo Hawaiʻi" title="Lines 589–594">
Puka ka peʻapeʻa lohelohe
Puka ka peʻapeʻa huluhulu
Puka ka peʻapeʻa lau manamana
Puka ka peʻapeʻa haneʻe aku
A ka po heʻenalu mai i hanau
Po—no
  </chant>
  <primary-source cite="Martha Warren Beckwith, translation, The Kumulipo (1951), lines 589–594">
Out from the slime come rootlets
Out from the slime comes young growth
Out from the slime come branching leaves
Out from the slime comes outgrowth
Born in the time when men came from afar
Still it is night
  </primary-source>
  <p>The chant began with <em>walewale</em>, the slime that was the source of the earth (<src ref="beckwith-1951" at="line 6">line 6</src>). Here, at the end of the seventh wā, things come out from the slime again: rootlets, young growth, branching leaves, outgrowth. The beginning is renewed just before the great turn. And the next line speaks of people for the first time as arriving: <em>“born in the time when men came from afar.”</em></p>
  <p>Then, for the last time, <em>“Po—no.”</em> Seven wā have ended in night. The eighth will end in day.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Where this leads</h4>
  <p>Before this wā is <a href="#km-wa-06">Wā 6</a>, the night falling away. After it, in <a href="#km-wa-08">Wā 8</a>, people are born, Laʻilaʻi and Kiʻi, Kāne and Kanaloa, and the chant says for the first time, <em>“Ua ao,”</em> it is day. For the whole chant, return to <a href="#km-kumulipo">the Kumulipo</a>.</p>
  <p class="cv-source-note">Hawaiian text and English from <src ref="beckwith-1951" at="lines 566–594">Beckwith’s 1951 edition</src>, read through David Stampe’s interlinear. Lines 585–586 are queried in Beckwith’s own English and are not quoted here.</p>
</section>

<reflect title="Questions to sit with">
On the threshold of human birth the chant speaks not of triumph but of fear and awe. What is the right feeling to bring to a great beginning?
Pig, rat and dog, the animals that travelled with the ancestors, come just before people in the chant. What travels with you, and what does it say about who you are?
One word, ʻolohe, carries the chant from a hairless dog to naked people. What do you share with the beings just before you in the line?
</reflect>
`
            },
            {
              id:       'km-wa-08',
              num:      'KM·W08',
              title:    'Wā 8 — Wā o Laʻilaʻi: Human Emergence',
              readTime: '15 min',
              image:    'assets/images/kumulipo/wa-8.png',
              content: `
<section class="kumu-hero kumu-reveal">
  <p class="kumu-hero__eyebrow">Kumulipo · Ka Wā Ewalu · Lines 595–643</p>
  <h2 class="kumu-hero__title">Wā 8 — Born in the Day</h2>
  <p class="kumu-hero__subtitle">Wā o Laʻilaʻi · the birth of people, and the first “Ua ao”</p>
  <p class="kumu-hero__lead">People are born by the hundreds, in a time when men multiplied and men came from afar. A calm settles, and is named Laʻilaʻi. Laʻilaʻi a woman, Kiʻi a man, Kāne a god and Kanaloa are born. The names of the night turn into names of dawn, people spread abroad, and for the first time in the chant a wā closes not in night but in day.</p>
</section>

<facts>49::Lines in this wā|4::Born together: Laʻilaʻi, Kiʻi, Kāne, Kanaloa|“i ke ao”::Naked was man born in the day|Ua ao::Its last word: it is day</facts>

<section class="kumu-section kumu-reveal">
  <h4>The chant</h4>
  <p class="kumu-section__intro">The whole of Wā 8, Hawaiian with Beckwith’s English beneath each line. Where a line ends in a chanted cry, <em>A—o</em> or <em>Ua a—o—</em>, the cry is printed with the Hawaiian.</p>
  <details class="kumu-wa-whole" open>
  <summary>The whole of Wā 8 · lines 595–643 · Hawaiian with Beckwith’s English</summary>
  <div class="kumu-wa-full-chant" data-kumulipo-wa-lines="8">
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0595</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O kama auli[ʻi], auli[ʻi] anei</p><p class="kumu-wa-line-pair__english">Well-formed is the child, well-formed now</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0596</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O kama i ke au o ka po kinikini</p><p class="kumu-wa-line-pair__english">Child in the time when men multiplied</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0597</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O kama i ke au o ka po heʻenalu mamao</p><p class="kumu-wa-line-pair__english">Child in the time when men came from afar</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0598</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau kanaka o mehelau</p><p class="kumu-wa-line-pair__english">Born were men by the hundreds</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0599</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau kanaka ia Waiʻololi</p><p class="kumu-wa-line-pair__english">Born was man for the narrow stream</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0600</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka wahine ia Waiʻolola</p><p class="kumu-wa-line-pair__english">Born was woman for the broad stream</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0601</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka po Akua</p><p class="kumu-wa-line-pair__english">Born the night of the gods</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0602</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O kanaka i kukuku</p><p class="kumu-wa-line-pair__english">Men stood together</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0603</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O kanaka i momoe</p><p class="kumu-wa-line-pair__english">Men slept together</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0604</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Momoe laua i ka po mamao</p><p class="kumu-wa-line-pair__english">They two slept together in the time long ago</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0605</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Ahinahina wale kanaka e kakaʻi nei</p><p class="kumu-wa-line-pair__english">Wave after wave of men moving in company</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0606</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Haʻulaʻula wale ka lae o ke akua</p><p class="kumu-wa-line-pair__english">Ruddy the forehead of the god</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0607</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Haʻeleʻele ko ke kanaka</p><p class="kumu-wa-line-pair__english">Dark that of man</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0608</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hakeakea wale ka ʻauwae</p><p class="kumu-wa-line-pair__english">White-[bearded] the chin</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0609</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hoʻomalino ke au ia ka po kinikini</p><p class="kumu-wa-line-pair__english">Tranquil was the time when men multiplied</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0610</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hoʻolaʻilaʻi mehe ka po heʻenalu mamao</p><p class="kumu-wa-line-pair__english">Calm like the time when men came from afar</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0611</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">I kapaia Laʻilaʻi ilaila</p><p class="kumu-wa-line-pair__english">It was called Calmness [Laʻilaʻi] then</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0612</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau Laʻilaʻi he wahine</p><p class="kumu-wa-line-pair__english">Born was Laʻilaʻi a woman</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0613</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau Kiʻi he kane</p><p class="kumu-wa-line-pair__english">Born was Kiʻi a man</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0614</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau Kane he akua</p><p class="kumu-wa-line-pair__english">Born was Kane a god</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0615</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau o Kanaloa, o ka heʻe-haunawela ia / A--o</p><p class="kumu-wa-line-pair__english">Born was Kanaloa the hot-striking octopus</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0616</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ka pahu</p><p class="kumu-wa-line-pair__english">The wombs gave birth [?]</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0617</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O Moanaliha</p><p class="kumu-wa-line-pair__english">Ocean-edge</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0618</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Kawaomaʻaukele ko laua hope mai</p><p class="kumu-wa-line-pair__english">The-damp-forest, latter of the two</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0619</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Ku-polo-liʻili-aliʻi-mua-o-loʻi-po kona muli</p><p class="kumu-wa-line-pair__english">The first chief of the dim past dwelling in cold uplands, their younger</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0620</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O ke kanaka ola loa o lau a lau aliʻi</p><p class="kumu-wa-line-pair__english">The man of long life and hundreds upon hundreds of chiefs</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0621</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O kupo, o kupo</p><p class="kumu-wa-line-pair__english">Scoop out, scoop out,</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0622</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O kupa, o kupa, kupakupa, ku--pa</p><p class="kumu-wa-line-pair__english">Hollow out, hollow out, keep hollowing</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0623</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O kupa kupa, kekeʻe ka noho a ka wahine</p><p class="kumu-wa-line-pair__english">Hollow out, hollow out, "the woman sat sideways"</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0624</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O Laʻilaʻi wahine o ka po heʻe[nalu] mamao</p><p class="kumu-wa-line-pair__english">Laʻilaʻi, a woman in the time when men came from afar</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0625</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O Laʻilaʻi wahine [o] ka po kinikini</p><p class="kumu-wa-line-pair__english">Laʻilaʻi, a woman in the time when men multiplied</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0626</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Noho i kanaka o ka po kinikini</p><p class="kumu-wa-line-pair__english">Lived as a woman of the time when men multiplied</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0627</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau o Hahapoʻele he wahine</p><p class="kumu-wa-line-pair__english">Born was Groping-one [Hahapoʻele], a girl</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0628</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau o Hapopo he wahine</p><p class="kumu-wa-line-pair__english">Born was Dim-sighted [Ha-popo], a girl</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0629</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau o Maila i kapa o Lopalapala</p><p class="kumu-wa-line-pair__english">Born was Beautiful [Maila] called Clothed-in-leaves [Lopalapala]</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0630</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O ʻOlohe kekahi inoa</p><p class="kumu-wa-line-pair__english">Naked [ʻOlohe] was another name</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0631</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Noho i ka ʻaina o Lua</p><p class="kumu-wa-line-pair__english">[She] lived in the land of Lua [pit]</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0632</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Kapa ai ia wahi o ʻOlohelohe Lua</p><p class="kumu-wa-line-pair__english">[At] that place called "pit of the ʻOlohe"</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0633</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">ʻOlohelohe kane hanau i ke ao</p><p class="kumu-wa-line-pair__english">Naked was man born in the day</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0634</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">ʻOlohelohe ka wahine hanau i ke au</p><p class="kumu-wa-line-pair__english">Naked the woman born in the upland</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0635</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Noho mai la ia kane</p><p class="kumu-wa-line-pair__english">[She] lived here with man [?]</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0636</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau Laʻiʻolo ia kane</p><p class="kumu-wa-line-pair__english">Born was Creeping-ti-plant [Laʻiʻolo] to man</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0637</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau Kapopo he wahine</p><p class="kumu-wa-line-pair__english">Born was Expected-day [Kapopo], a female</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0638</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau Poʻele-i, hanau Po-ʻele-a</p><p class="kumu-wa-line-pair__english">Born was Midnight [Poʻele-i], born First-light [Poʻele-a]</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0639</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Ko laua hope mai o Wehiloa</p><p class="kumu-wa-line-pair__english">Opening-wide [Wehi-loa] was their youngest</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0640</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Na lakou nei i hanau mai</p><p class="kumu-wa-line-pair__english">These were those who gave birth</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0641</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Ka kikiki, ka makakaka</p><p class="kumu-wa-line-pair__english">The little ones, the older ones</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0642</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Ku nuʻu muiona ka muimui ana</p><p class="kumu-wa-line-pair__english">Ever increasing in number</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0643</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O kanaka lele wale, o kanaka nei la / Ua a--o--</p><p class="kumu-wa-line-pair__english">Man spread abroad, man was here now</p></div></article>
  </div>
</details>
</section>

<section class="kumu-section kumu-reveal">
  <h4>The refrain comes true</h4>
  <p>Through the first four wā, after nearly every pair of sea being and land guardian, the chant sang the same line: <em>“O kane ia Waiʻololi, o ka wahine ia Waiʻolola,”</em> man for the narrow stream, woman for the broad stream (<src ref="beckwith-1951" at="line 40">line 40</src>). It was sung over seaweed and fish, over birds and crawlers, long before any person had been born. Now, in the eighth wā, it happens:</p>
  <chant lang="ʻŌlelo Hawaiʻi" title="Lines 595–600">
O kama auli[ʻi], auli[ʻi] anei
O kama i ke au o ka po kinikini
O kama i ke au o ka po heʻenalu mamao
Hanau kanaka o mehelau
Hanau kanaka ia Waiʻololi
Hanau ka wahine ia Waiʻolola
  </chant>
  <primary-source cite="Martha Warren Beckwith, translation, The Kumulipo (1951), lines 595–600">
Well-formed is the child, well-formed now
Child in the time when men multiplied
Child in the time when men came from afar
Born were men by the hundreds
Born was man for the narrow stream
Born was woman for the broad stream
  </primary-source>
  <p>The line that ran through the whole genealogy of living things was waiting for people. Read backward from here, every repetition of it over the coral and the fish and the birds was a promise. Humans arrive not as strangers to the world but as the fulfilment of a line it had been singing all along.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Calm, and four born together</h4>
  <chant lang="ʻŌlelo Hawaiʻi" title="Lines 609–615">
Hoʻomalino ke au ia ka po kinikini
Hoʻolaʻilaʻi mehe ka po heʻenalu mamao
I kapaia Laʻilaʻi ilaila
Hanau Laʻilaʻi he wahine
Hanau Kiʻi he kane
Hanau Kane he akua
Hanau o Kanaloa, o ka heʻe-haunawela ia
  </chant>
  <primary-source cite="Martha Warren Beckwith, translation, The Kumulipo (1951), lines 609–615">
Tranquil was the time when men multiplied
Calm like the time when men came from afar
It was called Calmness [Laʻilaʻi] then
Born was Laʻilaʻi a woman
Born was Kiʻi a man
Born was Kane a god
Born was Kanaloa the hot-striking octopus
  </primary-source>
  <p>The first named woman is called by the quality of her time: calm, <em>laʻilaʻi</em>. With her are born a man, a god and Kanaloa, named as an octopus. The chant does not separate people from gods at their birth. Woman, man, god and sea creature come in a single breath, and after Kanaloa’s line the chant cries out, <em>“A—o,”</em> the first sound of day (<src ref="beckwith-1951" at="after line 615">after line 615</src>).</p>
  <p>Just before this, the chant describes the gathering people: <em>“Ruddy the forehead of the god, Dark that of man”</em> (<src ref="beckwith-1951" at="lines 606–607">lines 606–607</src>). Gods and people already stand side by side, distinguished by a colour, not by a wall.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Night names turn into dawn names</h4>
  <chant lang="ʻŌlelo Hawaiʻi" title="Lines 633–643">
ʻOlohelohe kane hanau i ke ao
ʻOlohelohe ka wahine hanau i ke au
Noho mai la ia kane
Hanau Laʻiʻolo ia kane
Hanau Kapopo he wahine
Hanau Poʻele-i, hanau Po-ʻele-a
Ko laua hope mai o Wehiloa
Na lakou nei i hanau mai
Ka kikiki, ka makakaka
Ku nuʻu muiona ka muimui ana
O kanaka lele wale, o kanaka nei la
  </chant>
  <primary-source cite="Martha Warren Beckwith, translation, The Kumulipo (1951), lines 633–643">
Naked was man born in the day
Naked the woman born in the upland
[She] lived here with man [?]
Born was Creeping-ti-plant [Laʻiʻolo] to man
Born was Expected-day [Kapopo], a female
Born was Midnight [Poʻele-i], born First-light [Poʻele-a]
Opening-wide [Wehi-loa] was their youngest
These were those who gave birth
The little ones, the older ones
Ever increasing in number
Man spread abroad, man was here now
  </primary-source>
  <p>Read the names of these children as Beckwith translates them: Expected-day, Midnight, First-light, Opening-wide. In earlier wā the parents were nights: deep dark, black, groping, falling away, creeping away. Here the children are the hours of a dawn, from midnight through first light to the opening wide of the day. The genealogy itself becomes a sunrise.</p>
  <p>And the first people are born naked, <em>ʻolohelohe</em>, from the same word family as <em>ʻolohe</em> and <em>lohelohe</em>, which the chant gave to the hairless dog and the naked ones of Wā 7 (<src ref="beckwith-1951" at="lines 578, 588">lines 578 and 588</src>). People are born of the same line as everything before them.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Ua ao</h4>
  <p>Seven wā ended <em>“Po—no,”</em> still it is night. This one ends, after <em>“man spread abroad, man was here now,”</em> with <em>“Ua a—o—”</em>: it is day (<src ref="beckwith-1951" at="after line 643">after line 643</src>). The chant has waited more than six hundred lines to say it, and it says it only when people are present to be born into the day.</p>
  <p>This is the turning point of the whole Kumulipo. It is not a division between nature and humanity, as if people stood apart from the reef, the birds and the pig. It is a division between night and day, and people are the ones born at the turning.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>From afar</h4>
  <p>Twice in this wā people are placed <em>“i ke au o ka po heʻenalu mamao,”</em> in the time when men came from afar (<src ref="beckwith-1951" at="lines 597, 610">lines 597 and 610</src>). The chant remembers human beginnings as both a birth and an arrival.</p>
  <p><span class="kumu-tier kumu-tier--established">Established</span> Modern humans arose in Africa, roughly three hundred thousand years ago, and spread across the world over tens of thousands of years. Hawaiʻi was among the last places on Earth to be reached by people.</p>
  <p><span class="kumu-tier kumu-tier--leading">Leading estimate, contested</span> Radiocarbon studies place the first settlement of Hawaiʻi, by Polynesian voyagers, within a few centuries around AD 1000–1300; one widely cited study gives about AD 1190–1290, and others argue for earlier dates (<src ref="wilmshurst-2011">Wilmshurst et al., 2011</src>).</p>
  <p><span class="kumu-tier kumu-tier--comparison">Comparison</span> The chant holds together what science separates: people born from the night of the world, and people who came from afar over the ocean. Each is true in its own register. A genealogy that begins in Pō and a people who arrived by canoe are not in contradiction; the chant simply refuses to tell one without the other.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Where this leads</h4>
  <p>Before this wā is <a href="#km-wa-07">Wā 7</a>, the last wā of night. After it, in <a href="#km-wa-09">Wā 9</a>, Laʻilaʻi moves between earth and heaven, and the day continues. For the whole chant, return to <a href="#km-kumulipo">the Kumulipo</a>.</p>
  <p class="cv-source-note">Hawaiian text and English from <src ref="beckwith-1951" at="lines 595–643">Beckwith’s 1951 edition</src>, read through David Stampe’s interlinear. The cries <em>A—o</em> and <em>Ua a—o—</em> stand unnumbered after lines 615 and 643 in the interlinear and are printed here with the Hawaiian.</p>
</section>

<reflect title="Questions to sit with">
The line “man for the narrow stream, woman for the broad stream” was sung over every creature before people were born. What does it mean to arrive into a world that was already singing about you?
The children of this wā are named Expected-day, Midnight, First-light and Opening-wide. If your own lineage were named as hours of a day, which hour would you be?
The chant says people were born from the night and also came from afar. How do you hold a story of origin and a story of arrival together?
</reflect>
`
            },
            {
              id:       'km-wa-09',
              num:      'KM·W09',
              title:    'Wā 9 — Wā o ka Huli i ke Ao: Turning Toward Light',
              readTime: '12 min',
              image:    'assets/images/kumulipo/wa-9.png',
              content: `
<section class="kumu-hero kumu-reveal">
  <p class="kumu-hero__eyebrow">Kumulipo · Ka Wā Eiwa · Lines 644–672</p>
  <h2 class="kumu-hero__title">Wā 9 — The Woman Between Earth and Heaven</h2>
  <p class="kumu-hero__subtitle">Wā o ka Huli i ke Ao · Laʻilaʻi, the earth trembling, and the day that stays</p>
  <p class="kumu-hero__lead">The earth trembles and the heaven splits. Laʻilaʻi, the first woman, rises to the heavens and comes down to the forest, lives with Kiʻi and with Kāne, returns upward to the land of the gods, and there gives birth as the earth breaks open. Her children are the same as in Wā 8, told again from her side. The wā ends, as the eighth did, in day.</p>
</section>

<facts>29::Lines in this wā|2::Partners of Laʻilaʻi: Kiʻi and Kāne|“Nuʻumealani”::Land where the gods dwelt|Ua ao::Its last word: it is day</facts>

<section class="kumu-section kumu-reveal">
  <h4>The chant</h4>
  <p class="kumu-section__intro">The whole of Wā 9, Hawaiian with Beckwith’s English beneath each line.</p>
  <details class="kumu-wa-whole" open>
  <summary>The whole of Wā 9 · lines 644–672 · Hawaiian with Beckwith’s English</summary>
  <div class="kumu-wa-full-chant" data-kumulipo-wa-lines="9">
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0644</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O Laʻilaʻi, o Olaʻi-ku-honua</p><p class="kumu-wa-line-pair__english">Still, trembling stands earth</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0645</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O Wela, o Owe, o owa ka lani</p><p class="kumu-wa-line-pair__english">Hot, rumbling, split is the heaven</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0646</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Oia wahine piʻilani a piʻilani no</p><p class="kumu-wa-line-pair__english">This woman ascends to heaven, ascends right up to heaven</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0647</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Piʻiaoa lani i ka nahelehele</p><p class="kumu-wa-line-pair__english">Ascends up toward the forest</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0648</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Onehenehe lele kulani ka honua</p><p class="kumu-wa-line-pair__english">Tries to touch the earth and the earth splits up</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0649</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O kama hoʻi a Kiʻi i ʻoʻili ma ka lolo</p><p class="kumu-wa-line-pair__english">Children of Kiʻi sprung from the brain</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0650</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Puka lele, lele pu i ka lani</p><p class="kumu-wa-line-pair__english">Came out, flew, flew also to the heavens</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0651</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Kau ka ʻomea ke aka ʻula haʻihaʻilona</p><p class="kumu-wa-line-pair__english">Showed the sign, the ruddy tint by which they were known</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0652</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Kau i ka lae, he hua ulu ʻiʻi</p><p class="kumu-wa-line-pair__english">Showed the fine reddish hair at puberty [?]</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0653</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Kau i ka ʻauwae, he huluhulu ʻa</p><p class="kumu-wa-line-pair__english">Showed on the chin a reddish beard</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0654</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Ka hanauna a ia wahine hoʻopahaʻohaʻo</p><p class="kumu-wa-line-pair__english">The offspring of that mysterious woman</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0655</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Ka wahine no ʻIliponi, no loko o ʻIʻipakalani</p><p class="kumu-wa-line-pair__english">The woman of ʻIliponi, of within ʻIʻipakalani</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0656</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">No ka ʻaunaki kuku wela ahi kanaka</p><p class="kumu-wa-line-pair__english">"From the female firestick comes the fire that makes men"</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0657</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Oia wahine noho i Nuʻumealani</p><p class="kumu-wa-line-pair__english">That woman dwelt in Nuʻumealani</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0658</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">ʻAina a ka aoa i noho ai</p><p class="kumu-wa-line-pair__english">Land where the gods dwelt</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0659</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">I hohole pahiwa ka lau koa</p><p class="kumu-wa-line-pair__english">"She stripped the dark leaves of the koa tree"</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0660</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He wahine kino pahaʻohaʻo wale keia</p><p class="kumu-wa-line-pair__english">A woman of mysterious body was this</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0661</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Me ia ia Kiʻi, me ia ia Kane</p><p class="kumu-wa-line-pair__english">She lived with Kiʻi, she lived with Kane</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0662</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Me ia i Kane a ka po kinikini</p><p class="kumu-wa-line-pair__english">She lived with Kane of the time when men multiplied</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0663</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Moe wale ke au o ia kini</p><p class="kumu-wa-line-pair__english">Forgotten is the time of this multitude</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0664</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">He kini ka mamo ka po inaina-u</p><p class="kumu-wa-line-pair__english">A multitude the posterity of the time of child-bearing</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0665</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Oia no ke hoʻi iluna</p><p class="kumu-wa-line-pair__english">She returned again upward</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0666</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O ka laʻa laʻau aoa o Nuʻumealani noho mai</p><p class="kumu-wa-line-pair__english">Dwelt in the sacred forest of the gods in Nuʻumealani</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0667</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hoʻokauhua ilaila, hoʻowa i ka honua</p><p class="kumu-wa-line-pair__english">Was pregnant there, the earth broke open</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0668</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau Hahapoʻele ka wahine</p><p class="kumu-wa-line-pair__english">Born was the woman Groping-one [Haha-poʻele]</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0669</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau Hapopo ilaila</p><p class="kumu-wa-line-pair__english">Born was Dim-sighted [Hapopo], a woman</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0670</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Hanau ʻOlohelohe i muli nei</p><p class="kumu-wa-line-pair__english">Last born was Naked-one, ʻOlohelohe</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0671</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">O ka ʻapana hanauna ia wahine la</p><p class="kumu-wa-line-pair__english">Part of the posterity of that woman</p></div></article>
    <article class="kumu-wa-line-pair"><div class="kumu-wa-line-pair__num">0672</div><div class="kumu-wa-line-pair__body"><p class="kumu-wa-line-pair__hawaiian">Ua--ao--</p></div></article>
  </div>
</details>
</section>

<section class="kumu-section kumu-reveal">
  <h4>The earth trembles</h4>
  <chant lang="ʻŌlelo Hawaiʻi" title="Lines 644–648">
O Laʻilaʻi, o Olaʻi-ku-honua
O Wela, o Owe, o owa ka lani
Oia wahine piʻilani a piʻilani no
Piʻiaoa lani i ka nahelehele
Onehenehe lele kulani ka honua
  </chant>
  <primary-source cite="Martha Warren Beckwith, translation, The Kumulipo (1951), lines 644–648">
Still, trembling stands earth
Hot, rumbling, split is the heaven
This woman ascends to heaven, ascends right up to heaven
Ascends up toward the forest
Tries to touch the earth and the earth splits up
  </primary-source>
  <p>Beckwith translates the opening names as what they describe. <em>Laʻilaʻi</em>, calm, and <em>Olaʻi-ku-honua</em> become “still, trembling stands earth.” <em>Wela</em> and <em>Owe</em> become “hot, rumbling.” The woman and the condition of the world share their names: in Wā 8 she was named for the calm of her time; here her names are a stillness and a trembling of the ground.</p>
  <p>And she moves. She goes up to heaven, comes toward the forest, reaches for the earth, and the earth splits. No one before her in the chant has moved between the levels of the world like this.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>The children of Kiʻi, and a mysterious woman</h4>
  <p>The children of Kiʻi spring <em>“from the brain,”</em> fly up to the heavens, and are known by a sign: a ruddy tint, reddish hair and beard (<src ref="beckwith-1951" at="lines 649–653">lines 649–653</src>). Then the chant names Laʻilaʻi again, <em>“the offspring of that mysterious woman,”</em> and gives her a place: she dwelt in Nuʻumealani, <em>“land where the gods dwelt”</em> (<src ref="beckwith-1951" at="lines 654–658">lines 654–658</src>).</p>
  <chant lang="ʻŌlelo Hawaiʻi" title="Lines 660–662">
He wahine kino pahaʻohaʻo wale keia
Me ia ia Kiʻi, me ia ia Kane
Me ia i Kane a ka po kinikini
  </chant>
  <primary-source cite="Martha Warren Beckwith, translation, The Kumulipo (1951), lines 660–662">
A woman of mysterious body was this
She lived with Kiʻi, she lived with Kane
She lived with Kane of the time when men multiplied
  </primary-source>
  <p>In Wā 8 Laʻilaʻi, Kiʻi and Kāne were born together, a woman, a man and a god. Here she lives with both the man and the god. The human genealogy that will run through the rest of the chant begins with a woman who belongs to both sides, earth and heaven, people and gods.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>The same children, told from her side</h4>
  <chant lang="ʻŌlelo Hawaiʻi" title="Lines 665–672">
Oia no ke hoʻi iluna
O ka laʻa laʻau aoa o Nuʻumealani noho mai
Hoʻokauhua ilaila, hoʻowa i ka honua
Hanau Hahapoʻele ka wahine
Hanau Hapopo ilaila
Hanau ʻOlohelohe i muli nei
O ka ʻapana hanauna ia wahine la
Ua—ao—
  </chant>
  <primary-source cite="Martha Warren Beckwith, translation, The Kumulipo (1951), lines 665–671">
She returned again upward
Dwelt in the sacred forest of the gods in Nuʻumealani
Was pregnant there, the earth broke open
Born was the woman Groping-one [Haha-poʻele]
Born was Dim-sighted [Hapopo], a woman
Last born was Naked-one, ʻOlohelohe
Part of the posterity of that woman
  </primary-source>
  <p>These are the daughters Laʻilaʻi bore in Wā 8: Hahapoʻele, Hapopo, and the one called naked, ʻOlohelohe (<src ref="beckwith-1951" at="lines 627–630">lines 627–630</src>). Wā 9 tells their birth again, but now from the mother’s side, and now in the land of the gods, with the earth breaking open. The chant has begun to do what genealogical chants do: return to a line and tell it again with more depth.</p>
  <p>Notice the daughters’ names, as Beckwith renders them: Groping-one and Dim-sighted. Even in the day, the first children carry the night in their names, the groping of Pōhaha in Wā 3 and the dimness before light. The chant does not let day erase where it came from. And it closes, <em>“Ua—ao—,”</em> it is day, for the second time.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>A note on reading names</h4>
  <p>In this wā almost every name is also a description: calm, trembling, hot, rumbling, groping, dim-sighted, naked. Beckwith often translates the name as its meaning, which lets an English reader feel the world of the chant, but it also hides a choice. A Hawaiian listener hears a name and its meaning at once. An English reader sees either the name or a translation, rarely both. Where the full chant above prints a name in brackets, it is showing that choice: <em>Groping-one [Haha-poʻele]</em>.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Where this leads</h4>
  <p>Before this wā is <a href="#km-wa-08">Wā 8</a>, where people are born in the day. After it, in <a href="#km-wa-10">Wā 10</a>, the chant turns to long lines of descent. For the whole chant, return to <a href="#km-kumulipo">the Kumulipo</a>.</p>
  <p class="cv-source-note">Hawaiian text and English from <src ref="beckwith-1951" at="lines 644–672">Beckwith’s 1951 edition</src>, read through David Stampe’s interlinear. Two lines of this wā (656 and 659) are printed in quotation marks in Beckwith’s English; line 652 is queried by her and is not quoted here.</p>
</section>

<reflect title="Questions to sit with">
Laʻilaʻi lives with a man and with a god, and moves between earth and heaven. What does it mean for a human genealogy to begin with someone who belongs to both?
The chant tells the birth of the same daughters twice, once in Wā 8 and again in Wā 9. What is gained when a story is told again from another side?
The first children of the day are named Groping-one and Dim-sighted. What of your own beginnings do you still carry in your name or your nature?
</reflect>
`
            },
            {
              id:       'km-wa-10',
              num:      'KM·W10',
              title:    'Wā 10 — Wā o nā Kūpuna Akua: Ancestral Divine Genealogies',
              readTime: '7 min',
              image:    'assets/images/kumulipo/wa-10.png',
              content: buildKumulipoWaContent({
                waLabel: 'Wā 10 — The Era of Divine Ancestral Genealogies',
                heroSubtitle: 'Wā o nā Kūpuna Akua · Sacred Lineal Ordering',
                heroLead: 'Wā 10 names sacred ancestral lines, making cosmic order legible through genealogy.',
                lines: KUMULIPO_WA_10_LINES,
                lineTranslations: KUMULIPO_WA_10_TRANSLATIONS,
                startLine: 673,
                endLine: 707,
                emergence: 'Divine ancestral relationships are articulated with greater structure and sequence.',
                relationships: 'This wā links cosmos, ancestry, naming, and sacred continuity in one framework.',
                structureRole: 'Wā 10 introduces explicit genealogical architecture that shapes later human and chiefly lines.',
                deeper: 'Wā 10 shows that knowledge is relational placement. To name is to situate within sacred continuity. The Kumulipo therefore preserves cosmology through genealogy, and genealogy through disciplined memory.',
                parallels: [
                  {
                    title: 'Systems Mapping',
                    body: 'This reflects modern systems mapping where meaning and function arise from relational position.'
                  },
                  {
                    title: 'Pattern Languages',
                    body: 'This resembles structured pattern languages that encode complex order through linked naming.'
                  },
                  {
                    title: 'Consciousness and Memory',
                    body: 'As a metaphor, this can be placed beside consciousness studies that emphasize memory and relation as world-making processes.'
                  }
                ],
                whyNow: 'Wā 10 matters today because cultural memory and naming practices remain crucial for identity, continuity, and respectful stewardship.'
              })
            },
            {
              id:       'km-wa-11',
              num:      'KM·W11',
              title:    'Wā 11 — Wā o nā Hanauna Kiʻekiʻe: High Genealogical Lines',
              readTime: '7 min',
              image:    'assets/images/kumulipo/wa-11.png',
              content: buildKumulipoWaContent({
                waLabel: 'Wā 11 — The Era of High Genealogical Lines',
                heroSubtitle: 'Wā o nā Hanauna Kiʻekiʻe · Layered Lineage Structure',
                heroLead: 'Wā 11 intensifies lineal ordering and inherited placement within sacred continuity.',
                lines: KUMULIPO_WA_11_LINES,
                lineTranslations: KUMULIPO_WA_11_TRANSLATIONS,
                startLine: 708,
                endLine: 1545,
                emergence: 'Higher genealogical lines and layered ancestral sequencing are clarified.',
                relationships: 'This wā links rank with obligation, showing lineal position as ethical responsibility.',
                structureRole: 'Wā 11 refines the social-cosmic architecture that informs later chiefly and human duties.',
                deeper: 'Wā 11 resists status-only readings of lineage. In Kumulipo logic, elevated position means increased kuleana. Leadership and memory are inseparable; authority is accountable to genealogy, land, and future generations.',
                parallels: [
                  {
                    title: 'Nested Systems',
                    body: 'This can be compared to nested systems where levels of organization carry differentiated function and responsibility.'
                  },
                  {
                    title: 'Governance Theory',
                    body: 'This parallels contemporary stewardship models that tie legitimacy to accountability and continuity.'
                  },
                  {
                    title: 'Complex Social Fields',
                    body: 'This resembles relational field models where identity and duty emerge through networked placement.'
                  }
                ],
                whyNow: 'Wā 11 matters today because it reframes leadership away from extraction and toward intergenerational accountability.'
              })
            },
            {
              id:       'km-wa-12',
              num:      'KM·W12',
              title:    'Wā 12 — Wā o nā Pili Aliʻi: Chiefly Relational Lines',
              readTime: '7 min',
              image:    'assets/images/kumulipo/wa-12.png',
              content: buildKumulipoWaContent({
                waLabel: 'Wā 12 — The Era of Chiefly Relational Lines',
                heroSubtitle: 'Wā o nā Pili Aliʻi · Governance Through Genealogy',
                heroLead: 'Wā 12 ties chiefly lines directly to ancestral source, centering authority as relational kuleana.',
                lines: KUMULIPO_WA_12_LINES,
                lineTranslations: KUMULIPO_WA_12_TRANSLATIONS,
                startLine: 1546,
                endLine: 1734,
                emergence: 'Chiefly relational lines and governance obligations rooted in genealogy.',
                relationships: 'This wā binds leadership to sacred continuity, land relationship, and social responsibility.',
                structureRole: 'Wā 12 translates genealogical architecture into political and ethical practice.',
                deeper: 'Wā 12 teaches that governance is never separate from ancestry. The Kumulipo frames political order as a sacred trust: to lead is to maintain balance among people, place, and genealogy.',
                parallels: [
                  {
                    title: 'Stewardship Governance',
                    body: 'This can be compared to modern stewardship-based governance models over extractive command structures.'
                  },
                  {
                    title: 'Relational Ethics',
                    body: 'This parallels ethics frameworks where duty arises from relationship, not individual assertion alone.'
                  },
                  {
                    title: 'Systems Responsibility',
                    body: 'This resembles systems governance ideas in which decision-makers are accountable to whole-network outcomes.'
                  }
                ],
                whyNow: 'Wā 12 matters today because sustainable governance depends on relational legitimacy, cultural memory, and responsibility to land and community.'
              })
            },
            {
              id:       'km-wa-13',
              num:      'KM·W13',
              title:    'Wā 13 — Wā o ka Hānau Moʻokūʻauhau: Human Genealogical Emergence',
              readTime: '7 min',
              image:    'assets/images/kumulipo/wa-13.png',
              content: buildKumulipoWaContent({
                waLabel: 'Wā 13 — The Era of Human Genealogical Emergence',
                heroSubtitle: 'Wā o ka Hānau Moʻokūʻauhau · Humans Within Continuity',
                heroLead: 'Wā 13 introduces human genealogical lines within the same sacred continuity as earlier life forms.',
                lines: KUMULIPO_WA_13_LINES,
                lineTranslations: KUMULIPO_WA_13_TRANSLATIONS,
                startLine: 1735,
                endLine: 1813,
                emergence: 'Human lineages emerge as continuation, not interruption, of creation.',
                relationships: 'This wā places humans in kinship with ocean, land, plants, animals, and ancestors.',
                structureRole: 'Wā 13 marks the transition from cosmic and chiefly structures into human genealogical identity.',
                deeper: 'Wā 13 is a corrective to human exceptionalism. The Kumulipo teaches personhood as relational belonging. Human identity inherits responsibility precisely because it is embedded in pre-existing ancestral and ecological networks.',
                parallels: [
                  {
                    title: 'Evolution and Continuity',
                    body: 'This resonates with modern understandings that humans emerge within broader biological continuity.'
                  },
                  {
                    title: 'Ecological Identity',
                    body: 'This can be compared to ecological identity frameworks where selfhood is constituted through relations.'
                  },
                  {
                    title: 'Consciousness Studies',
                    body: 'As a metaphor, this can be placed beside inquiries into consciousness as relationally situated, not isolated.'
                  }
                ],
                whyNow: 'Wā 13 matters today because identity crises, ecological crises, and social fragmentation all call for kinship-based understandings of humanity.'
              })
            },
            {
              id:       'km-wa-14',
              num:      'KM·W14',
              title:    'Wā 14 — Wā o ka Hoʻonui Hanauna: Expansion of Descendant Lines',
              readTime: '7 min',
              image:    'assets/images/kumulipo/wa-14.png',
              content: buildKumulipoWaContent({
                waLabel: 'Wā 14 — The Era of Expanding Descendant Lines',
                heroSubtitle: 'Wā o ka Hoʻonui Hanauna · Widening Relational Communities',
                heroLead: 'Wā 14 expands descendant lines into wider social worlds while maintaining genealogical continuity.',
                lines: KUMULIPO_WA_14_LINES,
                lineTranslations: KUMULIPO_WA_14_TRANSLATIONS,
                startLine: 1814,
                endLine: 1929,
                emergence: 'Branching descendant relations and expanded peoplehood through continuity of lineage.',
                relationships: 'This wā connects family, community, and ecology as one widening field of relation.',
                structureRole: 'Wā 14 scales genealogy outward into social organization and collective identity.',
                deeper: 'Wā 14 frames expansion as responsibility, not separation. Growth in descendants increases relational obligations to place, memory, and future life. The Kumulipo presents belonging as active practice across generations.',
                parallels: [
                  {
                    title: 'Network Theory',
                    body: 'This can be compared to branching network models where growth increases relational density and interdependence.'
                  },
                  {
                    title: 'Complex Social Systems',
                    body: 'This parallels complexity perspectives in which community resilience depends on connected lineage pathways.'
                  },
                  {
                    title: 'Relational Fields',
                    body: 'As a metaphor, this resembles relational field concepts where identity expands through patterned connection.'
                  }
                ],
                whyNow: 'Wā 14 matters today because sustainable futures require renewed kinship, community memory, and intergenerational cooperation.'
              })
            },
            {
              id:       'km-wa-15',
              num:      'KM·W15',
              title:    'Wā 15 — Wā o ke Kauoha a me ke Kuleana: Charge and Responsibility',
              readTime: '7 min',
              image:    'assets/images/kumulipo/wa-15.png',
              content: buildKumulipoWaContent({
                waLabel: 'Wā 15 — The Era of Charge and Kuleana',
                heroSubtitle: 'Wā o ke Kauoha a me ke Kuleana · Ethics of Inherited Duty',
                heroLead: 'Wā 15 makes explicit that genealogy carries ethical charge: inheritance is obligation, not entitlement.',
                lines: KUMULIPO_WA_15_LINES,
                lineTranslations: KUMULIPO_WA_15_TRANSLATIONS,
                startLine: 1930,
                endLine: 2048,
                emergence: 'Kuleana appears as integral feature of lineage and memory.',
                relationships: 'This wā links ancestry, conduct, stewardship, and intergenerational responsibility.',
                structureRole: 'Wā 15 converts genealogical knowledge into ethical instruction for lived practice.',
                deeper: 'Wā 15 is the ethical pivot of the sequence. The Kumulipo teaches that knowing one\'s place in creation must become action that protects balance. Knowledge without responsibility is incomplete.',
                parallels: [
                  {
                    title: 'Sustainability Ethics',
                    body: 'This reflects modern sustainability ethics where current decisions are evaluated by intergenerational impact.'
                  },
                  {
                    title: 'Systems Stewardship',
                    body: 'This can be compared to stewardship models that prioritize long-term system health over short-term extraction.'
                  },
                  {
                    title: 'Moral Ecology',
                    body: 'This resonates with emerging frameworks that connect ecological integrity and ethical responsibility.'
                  }
                ],
                whyNow: 'Wā 15 matters today because climate, resource, and social crises demand cultures of responsibility rooted in ancestry and care for future generations.'
              })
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