/* ═══════════════════════════════════════════════════════════════════════════
   LKP SOURCE REGISTRY — provenance for the Historical Evidence Explorer
   File: LKP/js/knowledge/lkp-sources.js

   Every source carries an honest `review` status:
     'verified'      — the cited passages were read in this source by the editor
     'record-only'   — the catalogue/abstract record was read, not the full work
     'secondary'     — known only through another verified source's citation
     'not-consulted' — listed for future study; NO claim in the platform rests on it

   Nothing here reproduces copyrighted text beyond short attributed quotation.
   `access` describes availability, not permission to reproduce or tokenize.
═══════════════════════════════════════════════════════════════════════════ */

(function registerLkpSources() {
  'use strict';

  var S = {
    'malo-emerson-1903': {
      author: 'Davida Malo (author); Nathaniel B. Emerson (translator, annotator)',
      title: 'Hawaiian Antiquities (Moolelo Hawaii)',
      date: '1903 (written c. 1830s–1840s)',
      edition: 'Honolulu: Hawaiian Gazette Co. / Bernice P. Bishop Museum Special Publication 2',
      kind: 'historical-testimony',
      language: 'English translation of a Hawaiian-language manuscript',
      urls: [
        { label: 'Internet Archive full text', href: 'https://archive.org/details/hawaiianantiquit00malorich' },
        { label: 'Scan (ʻAhamoku)', href: 'https://www.ahamoku.org/wp-content/uploads/2011/12/Malo-David-Hawaiian_Antiquities-Moolelo-Hawaii-translated-by-N-B-Emerson-Honolulu-Hawaiian-Gazette-Co-Ltd-1903.pdf' }
      ],
      access: 'Public domain.',
      review: 'verified',
      note: 'Emerson’s footnotes are his own interpretation and sometimes dispute Malo (e.g. ch. XXXVII n. 31). The platform marks them separately from Malo’s text.'
    },
    'malo-chun-2006': {
      author: 'Davida Malo (author); Malcolm Nāea Chun (translator, editor)',
      title: 'Ka Moʻolelo Hawaiʻi: Hawaiian Traditions',
      date: '2006',
      kind: 'historical-testimony',
      language: 'English translation with editorial notes',
      urls: [{ label: 'Course excerpt (UH SOEST)', href: 'https://www.soest.hawaii.edu/earthsciences_archive/FACULTY/ROWLAND/GG104/Readings/Malo_Chun_2006.pdf' }],
      access: 'In copyright. Only short quotation is used.',
      review: 'verified',
      note: 'Only a 24-page excerpt (chs. 1–5 and part of 18) was consulted. Chun’s bracketed insertions, such as “[so to restore the blood lines]”, are editorial and are labelled as such here.'
    },
    'malo-langlas-lyon-2020': {
      author: 'Davida Malo; Charles Langlas and Jeffrey Lyon (eds., trans.)',
      title: 'The Moʻolelo Hawaiʻi of Davida Malo, Volume 2: Hawaiian Text and Translation',
      date: '2020',
      edition: 'University of Hawaiʻi Press',
      kind: 'historical-testimony',
      urls: [{ label: 'UH Press', href: 'https://uhpress.hawaii.edu/title/the-mo%CA%BBolelo-hawai%CA%BBi-of-davida-malo-volume-2-hawaiian-text-and-translation/' }],
      access: 'In copyright.',
      review: 'not-consulted',
      note: 'This is the essential Hawaiian-language text for Malo. Comparing the original-language passages against it is the top open research task.'
    },
    'mitchell-1988': {
      author: 'Rudolph Leikaimana Mitchell',
      title: 'Historian Completes Paper on Kahuna Nui Paʻao',
      date: 'January 1988',
      edition: 'Ka Wai Ola O OHA, vol. 5 no. 1, printed page 14 (PDF page 15)',
      kind: 'scholarly-interpretation',
      urls: [{ label: 'Ka Wai Ola, Jan. 1988 (article on PDF p. 15)', href: 'https://kawaiola.news/wp-content/uploads/2017/10/KA_WAI_OLA_198801.pdf#page=15' }],
      access: 'Freely available newspaper archive.',
      review: 'verified',
      note: 'The article is on printed page 14, PDF page 15. It summarizes the 1986–87 research paper. Mitchell numbers the Porapora rulers separately from the Hewahewa line. The prose names the elder brother as ruler #16.'
    },
    'mitchell-from-god-to-god': {
      author: 'Rudolph (Rudy) Leikaimana Mitchell',
      title: 'From God to God: Hawaiʻi’s Seven Centuries of Religions Influence from Paʻao to Hewahewa',
      date: '1978 (per Mitchell 1988); the archival folder is dated 1980',
      edition: 'Photocopy with John Charlot’s comments: John Pierre Charlot Papers, MANUSCRIPT UA00100, Sub-Fonds IV, Series IV.D, Box 36, Folder 13, University of Hawaiʻi at Mānoa Library',
      kind: 'scholarly-interpretation',
      urls: [{ label: 'UH Mānoa ArchivesSpace (Box 36)', href: 'https://archivesspace.library.manoa.hawaii.edu/repositories/4/top_containers/9308?page=1' }],
      access: 'Box marked Restricted / Staff Only in the catalogue.',
      review: 'record-only',
      note: 'Per the catalogue scope note, the manuscript focuses on Hewahewa and argues that Hawaiian religion was lost for political rather than spiritual reasons. Its contents have not been read for this platform.'
    },
    'tuagalu-2023': {
      author: 'I’uogafa Tuagalu',
      title: 'Tāla’iga o le gafa o le vā',
      date: '2023',
      edition: 'Auckland University of Technology doctoral thesis, pp. 77–80',
      kind: 'scholarly-interpretation',
      urls: [{ label: 'Read the Pili gafa discussion', href: 'https://openrepository.aut.ac.nz/server/api/core/bitstreams/cc6d0ba3-5c65-4490-acf4-b8db987a4d29/content#page=81' }],
      review: 'verified',
      note: 'Compares several Samoan Pili traditions and discusses the gafa of Lu and Pili documented by Krämer. Its accounts are used here as a published comparison.'
    },
    'turner-1884': {
      author: 'George Turner',
      title: 'Samoa, A Hundred Years Ago and Long Before',
      date: '1884',
      edition: 'Chapters XX–XXI',
      kind: 'oral-tradition',
      urls: [{ label: 'Project Gutenberg edition', href: 'https://www.gutenberg.org/files/14224/14224-h/14224-h.htm' }],
      access: 'Public domain.',
      review: 'verified',
      note: 'Turner records a Samoan tradition of Pili’s descent from Tangaloa and Sinaleana and his children’s role in the political geography of ʻUpolu.'
    },
    'fornander-1880': {
      author: 'Abraham Fornander',
      title: 'An Account of the Polynesian Race, vol. II',
      date: '1880',
      edition: 'London: Trübner & Co.',
      kind: 'scholarly-interpretation',
      urls: [{ label: 'Internet Archive', href: 'https://archive.org/details/accountofpolynes02fornuoft' }],
      access: 'Public domain.',
      review: 'verified',
      note: 'Pages 24–30 and p. 113 n. 1 record Maui Paumakua and Kuheailani’s genealogy. Pages 33–40 and 62–63 inform the Pāʻao and Pili account.'
    },
    'henry-1928': {
      author: 'Teuira Henry (compiler; from the papers of Rev. J. M. Orsmond and others)',
      title: 'Ancient Tahiti',
      date: '1928',
      edition: 'Bernice P. Bishop Museum Bulletin 48',
      kind: 'recorded-genealogy',
      urls: [{ label: 'Internet Archive', href: 'https://archive.org/details/30081001140304' }],
      access: 'Public domain in the U.S.',
      review: 'verified',
      note: 'The Porapora genealogy (pp. 262–264) is credited to Mrs. Charlotte Platt (n. 21). Pages 95, 98 and 102 document the historical names Havaiʻi, Uporu and Vavau.'
    },
    'beckwith-1951': {
      author: 'Martha Warren Beckwith (editor, translator)',
      short: 'Beckwith 1951',
      title: 'The Kumulipo: A Hawaiian Creation Chant',
      date: '1951',
      edition: 'University of Chicago Press. Consulted through the line-by-line Hawaiian and English interlinear by David Stampe, University of Hawaiʻi Linguistics.',
      kind: 'oral-tradition',
      language: 'Hawaiian text with English translation',
      urls: [
        { label: 'Interlinear text (D. Stampe, UH Linguistics)', href: 'http://www.ling.hawaii.edu/faculty/stampe/Oral-Lit/Hawaiian/Kumulipo/' },
        { label: 'Sacred-texts edition', href: 'https://sacred-texts.com/book/the-kumulipo-a-hawaiian-creation-chant/hawaiian-version-of-the-chant' }
      ],
      access: 'The Hawaiian chant belongs to its people. Beckwith’s translation is quoted only briefly, with attribution.',
      review: 'verified',
      note: 'Lines 1–60, 121–192, 272–296, 377–403, 480, 538, 565, 594–672, 1531, 1544 and 2093–2102 were read in the interlinear text; the 2,102 lines, the sixteen wā and the closing refrain of each wā were confirmed. Spelling follows Beckwith; the ʻokina is printed as in modern usage. Beckwith’s English is hers, and is labelled as hers.'
    },
    'liliuokalani-1897': {
      author: 'Liliʻuokalani (translator)',
      short: 'Liliʻuokalani 1897',
      title: 'An Account of the Creation of the World According to Hawaiian Tradition',
      date: '1897',
      kind: 'historical-testimony',
      language: 'English translation of the Kumulipo',
      urls: [],
      access: 'Public domain.',
      review: 'not-consulted',
      note: 'The Queen’s translation, made in the years after the overthrow. Not yet read here: none of her wording is quoted on this platform until it can be checked against the printed text.'
    },
    'kalakaua-1889': {
      author: 'Kalākaua (publisher of the Hawaiian text)',
      short: 'Kalākaua 1889',
      title: 'Kumulipo (printed Hawaiian text)',
      date: '1889',
      kind: 'oral-tradition',
      urls: [],
      access: 'Public domain.',
      review: 'not-consulted',
      note: 'The first printing of the chant in Hawaiian. Not yet consulted here.'
    },
    'johnson-1981': {
      author: 'Rubellite Kawena Johnson',
      short: 'Johnson 1981',
      title: 'Kumulipo: The Hawaiian Hymn of Creation, Vol. 1',
      date: '1981',
      kind: 'scholarly-interpretation',
      language: 'English, with Hawaiian text',
      urls: [],
      access: 'In print and in libraries.',
      review: 'not-consulted',
      note: 'A study of the chant by a Hawaiian scholar. Not yet read here; nothing is attributed to it until it is.'
    },
    'pukui-elbert-1986': {
      author: 'Mary Kawena Pukui and Samuel H. Elbert',
      short: 'Pukui & Elbert',
      title: 'Hawaiian Dictionary (revised and enlarged edition)',
      date: '1986',
      kind: 'scholarly-interpretation',
      language: 'Hawaiian and English',
      urls: [{ label: 'Wehewehe Wikiwiki (online dictionaries)', href: 'https://wehewehe.org/' }],
      access: 'Searchable online.',
      review: 'not-consulted',
      note: 'The standard dictionary. Not yet consulted for this writing: the word readings on the Kumulipo page come from the chant’s own usage and Beckwith’s translations.'
    },
    'planck-2018': {
      author: 'Planck Collaboration',
      short: 'Planck 2018',
      title: 'Planck 2018 results. VI. Cosmological parameters',
      date: '2020',
      edition: 'Astronomy & Astrophysics 641, A6 (2020). arXiv:1807.06209.',
      kind: 'scientific',
      language: 'English',
      urls: [{ label: 'arXiv:1807.06209', href: 'https://arxiv.org/abs/1807.06209' }],
      access: 'Open access.',
      review: 'not-consulted',
      note: 'The measurement behind the age of about 13.8 billion years. Cited for that figure; the paper has not been read in full here.'
    },
    'kawaharada-1999': {
      author: 'Dennis Kawaharada',
      title: 'The Discovery and Settlement of Polynesia (with 2011 update notes)',
      date: '1999; update 2011',
      edition: 'Polynesian Voyaging Society archive',
      kind: 'scholarly-interpretation',
      urls: [{ label: 'Hōkūleʻa archive', href: 'https://archive.hokulea.com/ike/moolelo/discovery_and_settlement.html' }],
      access: 'Freely available.',
      review: 'verified'
    },
    'kamakau-via-kawaharada': {
      author: 'Samuel M. Kamakau, as cited by Kawaharada (1999)',
      title: 'Kamakau’s account of Paʻao and Lonopele (pp. 3–5, 97–100 in the edition Kawaharada cites)',
      date: '19th-century newspaper serials; modern edition not named on the page',
      kind: 'historical-testimony',
      urls: [{ label: 'Kawaharada 1999', href: 'https://archive.hokulea.com/ike/moolelo/discovery_and_settlement.html' }],
      access: '—',
      review: 'secondary',
      note: 'Kamakau’s text has not been read directly. Fornander (1880, p. 34) independently reports Kamakau’s version, which places Paʻao from ʻUpolu with lands at Wawau.'
    },
    'wilmshurst-2011': {
      author: 'Janet M. Wilmshurst, Terry L. Hunt, Carl P. Lipo, Atholl J. Anderson',
      title: 'High-precision radiocarbon dating shows recent and rapid initial human colonization of East Polynesia',
      date: '2011',
      edition: 'Proceedings of the National Academy of Sciences 108(5)',
      kind: 'archaeological',
      urls: [{ label: 'PubMed Central', href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3033267' }],
      access: 'Open access.',
      review: 'record-only',
      note: 'Abstract consulted: Society Islands c. AD 1025–1120; dispersal to remote East Polynesia, including Hawaiʻi, c. AD 1190–1290. Contested; see Mulrooney et al.'
    },
    'athens-2014': {
      author: 'J. Stephen Athens, Timothy M. Rieth, Thomas S. Dye',
      title: 'A Paleoenvironmental and Archaeological Model-Based Age Estimate for the Colonization of Hawaiʻi',
      date: '2014',
      edition: 'American Antiquity 79(1): 144–155',
      kind: 'archaeological',
      urls: [{ label: 'Cambridge Core', href: 'https://www.cambridge.org/core/product/identifier/S0002731600002109/type/journal_article' }],
      access: 'Subscription.',
      review: 'record-only',
      note: 'Abstract consulted: colonization AD 940–1130 (95% HPD), most probably AD 1000–1100.'
    },
    'unesco-taputapuatea': {
      author: 'UNESCO World Heritage Committee',
      short: 'UNESCO 2017',
      title: 'Taputapuātea (France), inscribed as a cultural landscape',
      date: '2017',
      kind: 'scholarly-interpretation',
      urls: [{ label: 'UNESCO listing 1529', href: 'https://whc.unesco.org/en/list/1529' }],
      access: 'Public.',
      review: 'record-only'
    },

    /* ── Listed for future study. No platform claim rests on these yet. ── */
    'kamakau-ruling-chiefs': { author: 'Samuel M. Kamakau', title: 'Ruling Chiefs of Hawaii', date: '1961 (rev. 1992)', kind: 'historical-testimony', review: 'not-consulted', urls: [] },
    'kamakau-works': { author: 'Samuel M. Kamakau', title: 'The Works of the People of Old: Na Hana a ka Poʻe Kahiko', date: '1976', kind: 'historical-testimony', review: 'not-consulted', urls: [] },
    'ii-fragments': { author: 'John Papa ʻĪʻī', title: 'Fragments of Hawaiian History', date: '1959', kind: 'historical-testimony', review: 'not-consulted', urls: [] },
    'oliver-1974': { author: 'Douglas L. Oliver', title: 'Ancient Tahitian Society', date: '1974', kind: 'scholarly-interpretation', review: 'not-consulted', urls: [] },
    'kameeleihiwa-1992': { author: 'Lilikalā Kameʻeleihiwa', title: 'Native Land and Foreign Desires: Pehea Lā E Pono Ai?', date: '1992', kind: 'scholarly-interpretation', review: 'not-consulted', urls: [] },
    'kirch-2010': { author: 'Patrick Vinton Kirch', title: 'How Chiefs Became Kings: Divine Kingship and the Rise of Archaic States in Ancient Hawaiʻi', date: '2010', kind: 'archaeological', review: 'not-consulted', urls: [] },
    'valeri-1985': { author: 'Valerio Valeri', title: 'Kingship and Sacrifice: Ritual and Society in Ancient Hawaii', date: '1985', kind: 'scholarly-interpretation', review: 'not-consulted', urls: [] },
    'ulukau': { author: 'Ulukau: The Hawaiian Electronic Library', title: 'Hawaiian-language texts and dictionaries', date: 'online', kind: 'repository', review: 'not-consulted', urls: [{ label: 'ulukau.org', href: 'https://ulukau.org/' }] },
    'papakilo': { author: 'Papakilo Database (OHA)', title: 'Hawaiian-language newspapers and historical collections', date: 'online', kind: 'repository', review: 'not-consulted', urls: [{ label: 'papakilodatabase.com', href: 'https://www.papakilodatabase.com/' }] }
  };

  Object.keys(S).forEach(function (id) { S[id].id = id; });

  window.LKP_SOURCES = S;

  /** Evidence-type vocabulary. These describe the NATURE of evidence, never
      the cultural value of a knowledge tradition. */
  window.LKP_EVIDENCE_TYPES = {
    'oral-tradition':           { label: 'Oral tradition',           desc: 'Knowledge carried in chant, moʻolelo and teaching, often recorded later.' },
    'recorded-genealogy':       { label: 'Recorded genealogy',       desc: 'A moʻokūʻauhau / papa tupuna written down from a named keeper.' },
    'historical-testimony':     { label: 'Historical testimony',     desc: 'Writing by a knowledge holder or eyewitness of the period.' },
    'archaeological':           { label: 'Archaeological finding',   desc: 'Excavation, dating or material analysis.' },
    'scholarly-interpretation': { label: 'Scholarly interpretation', desc: 'An argument built by a researcher from other evidence.' },
    'proposed-identification':  { label: 'Proposed identification', desc: 'A researcher’s proposal that two names refer to the same person or place.' },
    'unresolved':               { label: 'Unresolved question',      desc: 'The sources disagree, or the evidence is not yet available.' },
    'repository':               { label: 'Research repository',      desc: 'A collection or database rather than a single work.' }
  };

  window.LKP_REVIEW_STATUS = {
    'verified':      { label: 'Passage verified',   desc: 'The cited passage was read in this source.' },
    'record-only':   { label: 'Record consulted',   desc: 'Only the catalogue record or abstract was read.' },
    'secondary':     { label: 'Secondary citation', desc: 'Known only through another source’s citation.' },
    'not-consulted': { label: 'Not yet consulted',  desc: 'Listed for future study; no claim rests on it.' }
  };
})();
