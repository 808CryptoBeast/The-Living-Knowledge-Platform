/* ═══════════════════════════════════════════════════════════════════════════
   LKP THREADS: following one idea across traditions
   File: LKP/js/knowledge/lkp-threads.js

   A thread follows a single question through several knowledge traditions.
   Every stop states HOW it relates to the thread's anchor, so a reader can
   tell inherited kinship from coincidence:

     ancestry        shared ancestry: the traditions descend from a common
                     ancestral people; related words and ideas are inherited
     historical      recorded contact: a tradition or document records people,
                     voyages or institutions moving between them
     parallel        independent parallel: a similar question answered where
                     no contact is known; resemblance is not relationship
     interpretation  contemporary interpretation: a connection drawn by modern
                     readers, including this platform, not by the tradition
     meeting         a comparative writing in The Bridge

   Notes say what the relationship rests on. Add a stop only when that can be
   said with substance.
═══════════════════════════════════════════════════════════════════════════ */

(function registerLkpThreads() {
  'use strict';

  var RELATIONS = {
    anchor:         { label: 'Anchor',                     desc: 'Where this thread begins.' },
    ancestry:       { label: 'Shared ancestry',            desc: 'These traditions descend from a common ancestral people. Related words and ideas are inherited, then developed in each place.' },
    historical:     { label: 'Recorded contact',           desc: 'A tradition or document records people, voyages or institutions moving between them. How far the record can be trusted is discussed in the writing.' },
    parallel:       { label: 'Independent parallel',       desc: 'A similar question answered where no contact is known. The resemblance is worth thinking about; it is not evidence of a relationship.' },
    interpretation: { label: 'Contemporary interpretation', desc: 'A connection drawn by modern readers, including this platform, rather than by the tradition itself.' },
    meeting:        { label: 'Meeting place',              desc: 'A comparative writing in The Bridge, where these traditions are read side by side.' }
  };

  var THREADS = [
    {
      id: 'thread-darkness',
      title: 'Creation from darkness',
      question: 'What was there before the world, and what does it mean that so many traditions begin in night?',
      stops: [
        { lessonId: 'km-kumulipo', kind: 'anchor', note: 'The Kumulipo begins in Pō, the deep night, and the first life is born there: the coral polyp, then the creatures of the sea. Darkness is a source, not an absence.' },
        { lessonId: 'th-taaroa', kind: 'ancestry', note: 'In the chant Henry recorded, Taʻaroa sits alone in his shell, Rumia, in the dark before breaking it open to make the world. Hawaiian and Tahitian descend from a shared ancestral Polynesian language, and the word for night, pō, is part of that inheritance.' },
        { lessonId: 'mi-te-po', kind: 'ancestry', note: 'Māori tradition moves through Te Kore, the void of potential, and Te Pō, the long nights, before Te Ao Mārama, the world of light. The same inherited word for night carries a sequence developed in Aotearoa.' },
        { lessonId: 'ke-nun', kind: 'parallel', note: 'In Kemet, Nun is the dark primordial water from which the creator emerges. No contact with Polynesia is known. The resemblance lies in the question being asked, not in any shared history.' },
        { lessonId: 'vd-nasadiya', kind: 'parallel', note: 'The Nāsadīya Sūkta (Rigveda 10.129) says darkness was hidden by darkness in the beginning, and ends by doubting whether even the highest witness knows. It is a creation hymn that keeps its own uncertainty.' },
        { lessonId: 'br-darkness', kind: 'meeting', note: 'Reads the Kumulipo and Nun side by side, holding their differences in view.' },
        { lessonId: 'br-cosmology-evolution', kind: 'interpretation', note: 'Compares the Kumulipo’s ordered emergence of life with evolutionary biology. That comparison is made by modern readers; the chant does not make it. Read it as a conversation between two ways of knowing, not as proof for either.' }
      ]
    },
    {
      id: 'thread-genealogy-authority',
      title: 'Genealogy and the right to rule',
      question: 'How does descent make someone entitled to lead, and what happens when authority rests on something other than descent?',
      stops: [
        { lessonId: 'th-papa-tupuna', kind: 'anchor', note: 'The Porapora genealogy Henry recorded from Mrs. Charlotte Platt ties named chiefs to marae and to each other. In the Society Islands, a person’s place in such a line is the ground of rank.' },
        { lessonId: 'th-arii', kind: 'ancestry', note: 'Ariʻi rank is inherited, and the right to rule is made visible through investiture with the feathered girdle. Descent and sacred installation work together.' },
        { lessonId: 'pol-paao-pili', kind: 'historical', note: 'Hawaiian tradition records Pāʻao bringing Pili from Kahiki to rule Hawaiʻi Island. Mitchell proposes that the names match a specific Society Islands chiefly house. The tradition records contact; the identifications are a researcher’s proposal, weighed in the writing.' },
        { lessonId: 'mi-whakapapa', kind: 'ancestry', note: 'Whakapapa arranges people, ancestors, land and the living world in sequence. Genealogy is not only a family record here; it is a way of ordering knowledge.' },
        { lessonId: 'bridge-genealogy-ecology', kind: 'meeting', note: 'Follows genealogies that include the living world, not only human ancestors.' },
        { lessonId: 'zh-tianming', kind: 'parallel', note: 'The Mandate of Heaven ties the right to rule to conduct rather than descent alone: a dynasty that governs badly can lose it. It sharpens the question by contrast.' },
        { lessonId: 'ke-maat-politics', kind: 'parallel', note: 'In Kemet the ruler is bound to uphold maʻat, an order prior to the ruler. Authority is answerable to a principle, not only to lineage.' }
      ]
    },
    {
      id: 'thread-right-relationship',
      title: 'Balance and right relationship',
      question: 'What holds a society, and a person, in right relation to others and to the world?',
      stops: [
        { lessonId: 'br-aloha-maat', kind: 'anchor', note: 'Aloha and Maʻat come from peoples with no known contact. This writing reads each on its own foundations before asking what they share.' },
        { lessonId: 'ke-maat', kind: 'parallel', note: 'Maʻat is truth, justice and cosmic balance, upheld by rulers and weighed at death. It is an order the world depends on, not only a personal virtue.' },
        { lessonId: 'km-malamaina', kind: 'parallel', note: 'Mālama ʻāina treats land as ancestor and teacher. Right relationship here is kinship with place, carried through daily care.' },
        { lessonId: 'mi-kaitiakitanga', kind: 'ancestry', note: 'Kaitiakitanga, guardianship grounded in whakapapa, developed in Aotearoa. Māori and Hawaiian descend from a shared ancestral people, though each concept took its own form.' },
        { lessonId: 'vd-dharma-rta', kind: 'parallel', note: 'Ṛta is the order of the cosmos and dharma the right action that sustains it: another tradition in which ethics and cosmic order are one subject.' },
        { lessonId: 'zh-confucius', kind: 'parallel', note: 'Rén, humaneness, is cultivated through relationships and ritual. Balance here is social and practised, rather than cosmic.' }
      ]
    },
    {
      id: 'thread-sky-way',
      title: 'Reading the sky to find the way',
      question: 'How have people used the stars to cross oceans, keep time and hold knowledge of country?',
      stops: [
        { lessonId: 'km-starcompass', kind: 'anchor', note: 'The star compass divides the horizon into houses where stars rise and set, so a navigator can hold a course without instruments.' },
        { lessonId: 'th-voyaging', kind: 'ancestry', note: 'Voyaging from the Leeward Islands draws on the same inherited navigation. Hawaiian and Tahitian navigators descend from one voyaging people.' },
        { lessonId: 'km-hokuleaa', kind: 'historical', note: 'In 1976 Hōkūleʻa sailed from Hawaiʻi to Tahiti without instruments, a modern voyage that renewed this route.' },
        { lessonId: 'dt-celestial-navigation', kind: 'parallel', note: 'Songlines cross both sky and country: the stars carry routes, seasons and law. Developed independently, with its own protocols about who may hold this knowledge.' },
        { lessonId: 'ke-celestial-nile', kind: 'parallel', note: 'In Kemet the heliacal rising of Sopdet (Sirius) was tied to the Nile flood and the calendar. Here sky knowledge keeps time more than it guides travel.' },
        { lessonId: 'bridge-navigation-astronomy', kind: 'meeting', note: 'Reads navigation and calendar-keeping across traditions side by side.' }
      ]
    }
  ];

  function forLesson(lessonId) {
    return THREADS.filter(function (t) {
      return t.stops.some(function (s) { return s.lessonId === lessonId; });
    });
  }

  window.LKP_THREADS = { RELATIONS: RELATIONS, THREADS: THREADS, forLesson: forLesson };
})();
