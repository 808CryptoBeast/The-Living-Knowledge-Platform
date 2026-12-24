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
      urls: [{ label: 'doi:10.1051/0004-6361/201833910', href: 'https://doi.org/10.1051/0004-6361/201833910' }, { label: 'arXiv:1807.06209', href: 'https://arxiv.org/abs/1807.06209' }],
      access: 'Open access.',
      review: 'record-only',
      note: 'The measurement behind the age of about 13.8 billion years. Publication details confirmed through the Crossref record (Dec 2026); the full text has not been read for this platform.'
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
    'penzias-wilson-1965': { author: 'Arno A. Penzias and Robert W. Wilson', short: 'Penzias & Wilson 1965', title: 'A Measurement of Excess Antenna Temperature at 4080 Mc/s', date: '1965', edition: 'The Astrophysical Journal 142, 419', kind: 'scientific', language: 'English', urls: [{ label: 'doi:10.1086/148307', href: 'https://doi.org/10.1086/148307' }], review: 'record-only', note: 'Publication details confirmed through the Crossref record (Dec 2026). The finding cited here is the paper’s own stated result; the full text has not been read for this platform.' },
    'guth-1981': { author: 'Alan H. Guth', short: 'Guth 1981', title: 'Inflationary universe: A possible solution to the horizon and flatness problems', date: '1981', edition: 'Physical Review D 23, 347-356', kind: 'scientific', language: 'English', urls: [{ label: 'doi:10.1103/PhysRevD.23.347', href: 'https://doi.org/10.1103/PhysRevD.23.347' }], review: 'record-only', note: 'Publication details confirmed through the Crossref record (Dec 2026). The finding cited here is the paper’s own stated result; the full text has not been read for this platform.' },
    'hartle-hawking-1983': { author: 'James B. Hartle and Stephen W. Hawking', short: 'Hartle & Hawking 1983', title: 'Wave function of the Universe', date: '1983', edition: 'Physical Review D 28, 2960-2975', kind: 'scientific', language: 'English', urls: [{ label: 'doi:10.1103/PhysRevD.28.2960', href: 'https://doi.org/10.1103/PhysRevD.28.2960' }], review: 'record-only', note: 'Publication details confirmed through the Crossref record (Dec 2026). The finding cited here is the paper’s own stated result; the full text has not been read for this platform.' },
    'aspect-1982': { author: 'Alain Aspect, Jean Dalibard and Gérard Roger', short: 'Aspect et al. 1982', title: 'Experimental Test of Bell\'s Inequalities Using Time-Varying Analyzers', date: '1982', edition: 'Physical Review Letters 49, 1804-1807', kind: 'scientific', language: 'English', urls: [{ label: 'doi:10.1103/PhysRevLett.49.1804', href: 'https://doi.org/10.1103/PhysRevLett.49.1804' }], review: 'record-only', note: 'Publication details confirmed through the Crossref record (Dec 2026). The finding cited here is the paper’s own stated result; the full text has not been read for this platform.' },
    'hensen-2015': { author: 'B. Hensen and colleagues', short: 'Hensen et al. 2015', title: 'Loophole-free Bell inequality violation using electron spins separated by 1.3 kilometres', date: '2015', edition: 'Nature 526, 682-686', kind: 'scientific', language: 'English', urls: [{ label: 'doi:10.1038/nature15759', href: 'https://doi.org/10.1038/nature15759' }], review: 'record-only', note: 'Publication details confirmed through the Crossref record (Dec 2026). The finding cited here is the paper’s own stated result; the full text has not been read for this platform.' },
    'lamoreaux-1997': { author: 'S. K. Lamoreaux', short: 'Lamoreaux 1997', title: 'Demonstration of the Casimir Force in the 0.6 to 6 micrometre Range', date: '1997', edition: 'Physical Review Letters 78, 5-8', kind: 'scientific', language: 'English', urls: [{ label: 'doi:10.1103/PhysRevLett.78.5', href: 'https://doi.org/10.1103/PhysRevLett.78.5' }], review: 'record-only', note: 'Publication details confirmed through the Crossref record (Dec 2026). The finding cited here is the paper’s own stated result; the full text has not been read for this platform.' },
    'anderson-1972': { author: 'P. W. Anderson', short: 'Anderson 1972', title: 'More Is Different', date: '1972', edition: 'Science 177, 393-396', kind: 'scientific', language: 'English', urls: [{ label: 'doi:10.1126/science.177.4047.393', href: 'https://doi.org/10.1126/science.177.4047.393' }], review: 'record-only', note: 'Publication details confirmed through the Crossref record (Dec 2026). The finding cited here is the paper’s own stated result; the full text has not been read for this platform.' },
    'rovelli-1996': { author: 'Carlo Rovelli', short: 'Rovelli 1996', title: 'Relational quantum mechanics', date: '1996', edition: 'International Journal of Theoretical Physics 35, 1637-1678', kind: 'scientific', language: 'English', urls: [{ label: 'doi:10.1007/BF02302261', href: 'https://doi.org/10.1007/BF02302261' }], review: 'record-only', note: 'Publication details confirmed through the Crossref record (Dec 2026). The finding cited here is the paper’s own stated result; the full text has not been read for this platform.' },
    'allwood-2006': { author: 'Abigail C. Allwood and colleagues', short: 'Allwood et al. 2006', title: 'Stromatolite reef from the Early Archaean era of Australia', date: '2006', edition: 'Nature 441, 714-718', kind: 'scientific', language: 'English', urls: [{ label: 'doi:10.1038/nature04764', href: 'https://doi.org/10.1038/nature04764' }], review: 'record-only', note: 'Publication details confirmed through the Crossref record (Dec 2026). The finding cited here is the paper’s own stated result; the full text has not been read for this platform.' },
    'dodd-2017': { author: 'Matthew S. Dodd and colleagues', short: 'Dodd et al. 2017', title: 'Evidence for early life in Earth\'s oldest hydrothermal vent precipitates', date: '2017', edition: 'Nature 543, 60-64', kind: 'scientific', language: 'English', urls: [{ label: 'doi:10.1038/nature21377', href: 'https://doi.org/10.1038/nature21377' }], review: 'record-only', note: 'Publication details confirmed through the Crossref record (Dec 2026). The finding cited here is the paper’s own stated result; the full text has not been read for this platform.' },
    'muscatine-porter-1977': { author: 'Leonard Muscatine and James W. Porter', short: 'Muscatine & Porter 1977', title: 'Reef Corals: Mutualistic Symbioses Adapted to Nutrient-Poor Environments', date: '1977', edition: 'BioScience 27, 454-460', kind: 'scientific', language: 'English', urls: [{ label: 'doi:10.2307/1297526', href: 'https://doi.org/10.2307/1297526' }], review: 'record-only', note: 'Publication details confirmed through the Crossref record (Dec 2026). The finding cited here is the paper’s own stated result; the full text has not been read for this platform.' },
    'dunn-2008': { author: 'Casey W. Dunn and colleagues', short: 'Dunn et al. 2008', title: 'Broad phylogenomic sampling improves resolution of the animal tree of life', date: '2008', edition: 'Nature 452, 745-749', kind: 'scientific', language: 'English', urls: [{ label: 'doi:10.1038/nature06614', href: 'https://doi.org/10.1038/nature06614' }], review: 'record-only', note: 'Publication details confirmed through the Crossref record (Dec 2026). The finding cited here is the paper’s own stated result; the full text has not been read for this platform.' },
    'delwiche-cooper-2015': { author: 'Charles F. Delwiche and Endymion D. Cooper', short: 'Delwiche & Cooper 2015', title: 'The Evolutionary Origin of a Terrestrial Flora', date: '2015', edition: 'Current Biology 25, R899-R910', kind: 'scientific', language: 'English', urls: [{ label: 'doi:10.1016/j.cub.2015.08.029', href: 'https://doi.org/10.1016/j.cub.2015.08.029' }], review: 'record-only', note: 'Publication details confirmed through the Crossref record (Dec 2026). The finding cited here is the paper’s own stated result; the full text has not been read for this platform.' },
    'thewissen-2007': { author: 'J. G. M. Thewissen and colleagues', short: 'Thewissen et al. 2007', title: 'Whales originated from aquatic artiodactyls in the Eocene epoch of India', date: '2007', edition: 'Nature 450, 1190-1194', kind: 'scientific', language: 'English', urls: [{ label: 'doi:10.1038/nature06343', href: 'https://doi.org/10.1038/nature06343' }], review: 'record-only', note: 'Publication details confirmed through the Crossref record (Dec 2026). The finding cited here is the paper’s own stated result; the full text has not been read for this platform.' },
    'cullen-2013': { author: 'Joshua A. Cullen and colleagues', short: 'Cullen et al. 2013', title: 'Evolutionary Novelty versus Exaptation: Oral Kinematics in Feeding versus Climbing in the Waterfall-Climbing Hawaiian Goby Sicyopterus stimpsoni', date: '2013', edition: 'PLoS ONE 8, e53274', kind: 'scientific', language: 'English', urls: [{ label: 'doi:10.1371/journal.pone.0053274', href: 'https://doi.org/10.1371/journal.pone.0053274' }], review: 'record-only', note: 'Publication details confirmed through the Crossref record (Dec 2026). The finding cited here is the paper’s own stated result; the full text has not been read for this platform.' },
    'misof-2014': { author: 'Bernhard Misof and colleagues', short: 'Misof et al. 2014', title: 'Phylogenomics resolves the timing and pattern of insect evolution', date: '2014', edition: 'Science 346, 763-767', kind: 'scientific', language: 'English', urls: [{ label: 'doi:10.1126/science.1257570', href: 'https://doi.org/10.1126/science.1257570' }], review: 'record-only', note: 'Publication details confirmed through the Crossref record (Dec 2026). The finding cited here is the paper’s own stated result; the full text has not been read for this platform.' },
    'truman-riddiford-1999': { author: 'James W. Truman and Lynn M. Riddiford', short: 'Truman & Riddiford 1999', title: 'The origins of insect metamorphosis', date: '1999', edition: 'Nature 401, 447-452', kind: 'scientific', language: 'English', urls: [{ label: 'doi:10.1038/46737', href: 'https://doi.org/10.1038/46737' }], review: 'record-only', note: 'Publication details confirmed through the Crossref record (Dec 2026). The finding cited here is the paper’s own stated result; the full text has not been read for this platform.' },
    'johnston-1967': { author: 'David W. Johnston and colleague', short: 'Johnston 1967', title: 'Migration and Bioenergetics of Flight in the Pacific Golden Plover', date: '1967', edition: 'The Condor 69, 156-168', kind: 'scientific', language: 'English', urls: [{ label: 'doi:10.2307/1366605', href: 'https://doi.org/10.2307/1366605' }], review: 'record-only', note: 'Publication details confirmed through the Crossref record (Dec 2026). The finding cited here is the paper’s own stated result; the full text has not been read for this platform.' },
    'vanriper-1986': { author: 'Charles van Riper III and colleagues', short: 'van Riper et al. 1986', title: 'The Epizootiology and Ecological Significance of Malaria in Hawaiian Land Birds', date: '1986', edition: 'Ecological Monographs 56, 327-344', kind: 'scientific', language: 'English', urls: [{ label: 'doi:10.2307/1942550', href: 'https://doi.org/10.2307/1942550' }], review: 'record-only', note: 'Publication details confirmed through the Crossref record (Dec 2026). The finding cited here is the paper’s own stated result; the full text has not been read for this platform.' },
    'daeschler-2006': { author: 'Edward B. Daeschler, Neil H. Shubin and Farish A. Jenkins', short: 'Daeschler et al. 2006', title: 'A Devonian tetrapod-like fish and the evolution of the tetrapod body plan', date: '2006', edition: 'Nature 440, 757-763', kind: 'scientific', language: 'English', urls: [{ label: 'doi:10.1038/nature04639', href: 'https://doi.org/10.1038/nature04639' }], review: 'record-only', note: 'Publication details confirmed through the Crossref record (Dec 2026). The finding cited here is the paper’s own stated result; the full text has not been read for this platform.' },
    'schoch-sues-2015': { author: 'Rainer R. Schoch and Hans-Dieter Sues', short: 'Schoch & Sues 2015', title: 'A Middle Triassic stem-turtle and the evolution of the turtle body plan', date: '2015', edition: 'Nature 523, 584-587', kind: 'scientific', language: 'English', urls: [{ label: 'doi:10.1038/nature14472', href: 'https://doi.org/10.1038/nature14472' }], review: 'record-only', note: 'Publication details confirmed through the Crossref record (Dec 2026). The finding cited here is the paper’s own stated result; the full text has not been read for this platform.' },
    'larson-2007': { author: 'Greger Larson and colleagues', short: 'Larson et al. 2007', title: 'Phylogeny and ancient DNA of Sus provides insights into neolithic expansion in Island Southeast Asia and Oceania', date: '2007', edition: 'Proceedings of the National Academy of Sciences 104, 4834-4839', kind: 'scientific', language: 'English', urls: [{ label: 'doi:10.1073/pnas.0607753104', href: 'https://doi.org/10.1073/pnas.0607753104' }], review: 'record-only', note: 'Publication details confirmed through the Crossref record (Dec 2026). The finding cited here is the paper’s own stated result; the full text has not been read for this platform.' },
    'nogueira-filho-2009': { author: 'Sérgio L. G. Nogueira-Filho and colleagues', short: 'Nogueira-Filho et al. 2009', title: 'Ecological impacts of feral pigs in the Hawaiian Islands', date: '2009', edition: 'Biodiversity and Conservation 18, 3677', kind: 'scientific', language: 'English', urls: [{ label: 'doi:10.1007/s10531-009-9680-9', href: 'https://doi.org/10.1007/s10531-009-9680-9' }], review: 'record-only', note: 'Publication details confirmed through the Crossref record (Dec 2026). The finding cited here is the paper’s own stated result; the full text has not been read for this platform.' },
    'matisoo-smith-robins-2004': { author: 'Elizabeth Matisoo-Smith and Judith H. Robins', short: 'Matisoo-Smith & Robins 2004', title: 'Origins and dispersals of Pacific peoples: Evidence from mtDNA phylogenies of the Pacific rat', date: '2004', edition: 'Proceedings of the National Academy of Sciences 101, 9167-9172', kind: 'scientific', language: 'English', urls: [{ label: 'doi:10.1073/pnas.0403120101', href: 'https://doi.org/10.1073/pnas.0403120101' }], review: 'record-only', note: 'Publication details confirmed through the Crossref record (Dec 2026). The finding cited here is the paper’s own stated result; the full text has not been read for this platform.' },
    'athens-2002': { author: 'J. Stephen Athens and colleagues', short: 'Athens et al. 2002', title: 'Avifaunal extinctions, vegetation change, and Polynesian impacts in prehistoric Hawai’i', date: '2002', edition: 'Archaeology in Oceania 37, 57-78', kind: 'scientific', language: 'English', urls: [{ label: 'doi:10.1002/j.1834-4453.2002.tb00507.x', href: 'https://doi.org/10.1002/j.1834-4453.2002.tb00507.x' }], review: 'record-only', note: 'Publication details confirmed through the Crossref record (Dec 2026). The finding cited here is the paper’s own stated result; the full text has not been read for this platform.' },
    'greig-2018': { author: 'Karen Greig and colleagues', short: 'Greig et al. 2018', title: 'Complex history of dog (Canis familiaris) origins and translocations in the Pacific revealed by ancient mitogenomes', date: '2018', edition: 'Scientific Reports 8, 9130', kind: 'scientific', language: 'English', urls: [{ label: 'doi:10.1038/s41598-018-27363-8', href: 'https://doi.org/10.1038/s41598-018-27363-8' }], review: 'record-only', note: 'Publication details confirmed through the Crossref record (Dec 2026). The finding cited here is the paper’s own stated result; the full text has not been read for this platform.' },
    'wilmshurst-2011': { author: 'Janet M. Wilmshurst and colleagues', short: 'Wilmshurst et al. 2011', title: 'High-precision radiocarbon dating shows recent and rapid initial human colonization of East Polynesia', date: '2011', edition: 'Proceedings of the National Academy of Sciences 108, 1815-1820', kind: 'scientific', language: 'English', urls: [{ label: 'doi:10.1073/pnas.1015876108', href: 'https://doi.org/10.1073/pnas.1015876108' }], review: 'record-only', note: 'Publication details confirmed through the Crossref record (Dec 2026). The finding cited here is the paper’s own stated result; the full text has not been read for this platform.' },
    'ioannidis-2021': { author: 'Alexander G. Ioannidis and colleagues', short: 'Ioannidis et al. 2021', title: 'Paths and timings of the peopling of Polynesia inferred from genomic networks', date: '2021', edition: 'Nature 597, 522-526', kind: 'scientific', language: 'English', urls: [{ label: 'doi:10.1038/s41586-021-03902-8', href: 'https://doi.org/10.1038/s41586-021-03902-8' }], review: 'record-only', note: 'Publication details confirmed through the Crossref record (Dec 2026). The finding cited here is the paper’s own stated result; the full text has not been read for this platform.' },
    'skoglund-2016': { author: 'Pontus Skoglund and colleagues', short: 'Skoglund et al. 2016', title: 'Genomic insights into the peopling of the Southwest Pacific', date: '2016', edition: 'Nature 538, 510-513', kind: 'scientific', language: 'English', urls: [{ label: 'doi:10.1038/nature19844', href: 'https://doi.org/10.1038/nature19844' }], review: 'record-only', note: 'Publication details confirmed through the Crossref record (Dec 2026). The finding cited here is the paper’s own stated result; the full text has not been read for this platform.' },
    'gowlett-2016': { author: 'J. A. J. Gowlett', short: 'Gowlett 2016', title: 'The discovery of fire by humans: a long and convoluted process', date: '2016', edition: 'Philosophical Transactions of the Royal Society B 371, 20150164', kind: 'scientific', language: 'English', urls: [{ label: 'doi:10.1098/rstb.2015.0164', href: 'https://doi.org/10.1098/rstb.2015.0164' }], review: 'record-only', note: 'Publication details confirmed through the Crossref record (Dec 2026). The finding cited here is the paper’s own stated result; the full text has not been read for this platform.' },
    'kirch-green-2001': { author: 'Patrick Vinton Kirch and Roger C. Green', short: 'Kirch & Green 2001', title: 'Hawaiki, Ancestral Polynesia: An Essay in Historical Anthropology', date: '2001', edition: 'Cambridge University Press', kind: 'scholarly-interpretation', language: 'English', urls: [{ label: 'doi:10.1017/CBO9780511613678', href: 'https://doi.org/10.1017/CBO9780511613678' }], review: 'record-only', note: 'Publication details confirmed through the Crossref record (Dec 2026). Cited for its general approach (reconstructing ancestral Polynesian social life from shared vocabulary and archaeology); the book has not been read for this platform, and no specific finding is attributed to it.' },
    'moore-1989': { author: 'James G. Moore, David A. Clague and Robin T. Holcomb', short: 'Moore et al. 1989', title: 'Prodigious submarine landslides on the Hawaiian Ridge', date: '1989', edition: 'Journal of Geophysical Research: Solid Earth 94, 17465-17484', kind: 'scientific', language: 'English', urls: [{ label: 'doi:10.1029/JB094iB12p17465', href: 'https://doi.org/10.1029/JB094iB12p17465' }], review: 'record-only', note: 'Publication details confirmed through the Crossref record (Dec 2026). The finding cited here is the work’s own stated result; the full text has not been read for this platform.' },
    'rubin-1995': { author: 'David C. Rubin', short: 'Rubin 1995', title: 'Memory in Oral Traditions: The Cognitive Psychology of Epic, Ballads, and Counting-out Rhymes', date: '1995', edition: 'Oxford University Press', kind: 'scientific', language: 'English', urls: [{ label: 'doi:10.1093/oso/9780195082111.001.0001', href: 'https://doi.org/10.1093/oso/9780195082111.001.0001' }], review: 'record-only', note: 'Publication details confirmed through the Crossref record (Dec 2026). Cited for its general subject, the way rhythm, sound and structure support memory in oral traditions; the book has not been read for this platform.' },
    'sharp-clague-2006': { author: 'Warren D. Sharp and David A. Clague', short: 'Sharp & Clague 2006', title: '50-Ma initiation of Hawaiian-Emperor bend records major change in Pacific plate motion', date: '2006', edition: 'Science 313, 1281-1284', kind: 'scientific', language: 'English', urls: [{ label: 'doi:10.1126/science.1128489', href: 'https://doi.org/10.1126/science.1128489' }], review: 'record-only', note: 'Publication details confirmed through the Crossref record (Dec 2026). The finding cited here is the paper’s own stated result; the full text has not been read for this platform.' },
    'finney-1977': { author: 'Ben R. Finney', short: 'Finney 1977', title: 'Voyaging canoes and the settlement of Polynesia', date: '1977', edition: 'Science 196, 1277-1285', kind: 'scientific', language: 'English', urls: [{ label: 'doi:10.1126/science.196.4296.1277', href: 'https://doi.org/10.1126/science.196.4296.1277' }], review: 'record-only', note: 'Publication details confirmed through the Crossref record (Dec 2026). The finding cited here is the paper’s own stated result; the full text has not been read for this platform.' },
    'zerega-2004': { author: 'Nyree J. C. Zerega, Diane Ragone and Timothy J. Motley', short: 'Zerega et al. 2004', title: 'Complex origins of breadfruit (Artocarpus altilis, Moraceae): implications for human migrations in Oceania', date: '2004', edition: 'American Journal of Botany 91, 760-766', kind: 'scientific', language: 'English', urls: [{ label: 'doi:10.3732/ajb.91.5.760', href: 'https://doi.org/10.3732/ajb.91.5.760' }], review: 'record-only', note: 'Publication details confirmed through the Crossref record (Dec 2026). The finding cited here is the paper’s own stated result; the full text has not been read for this platform.' },
    'kirch-sharp-2005': { author: 'Patrick V. Kirch and Warren D. Sharp', short: 'Kirch & Sharp 2005', title: 'Coral 230Th dating of the imposition of a ritual control hierarchy in precontact Hawaii', date: '2005', edition: 'Science 307, 102-104', kind: 'scientific', language: 'English', urls: [{ label: 'doi:10.1126/science.1105432', href: 'https://doi.org/10.1126/science.1105432' }], review: 'record-only', note: 'Publication details confirmed through the Crossref record (Dec 2026). The finding cited here is the paper’s own stated result; the full text has not been read for this platform.' },
    'weiss-2016': { author: 'Madeline C. Weiss and colleagues', short: 'Weiss et al. 2016', title: 'The physiology and habitat of the last universal common ancestor', date: '2016', edition: 'Nature Microbiology 1, 16116', kind: 'scientific', language: 'English', urls: [{ label: 'doi:10.1038/nmicrobiol.2016.116', href: 'https://doi.org/10.1038/nmicrobiol.2016.116' }], review: 'record-only', note: 'Publication details confirmed through the Crossref record (Dec 2026). The finding cited here is the paper’s own stated result; the full text has not been read for this platform.' },
    'prigogine-1978': { author: 'Ilya Prigogine', short: 'Prigogine 1978', title: 'Time, Structure, and Fluctuations', date: '1978', edition: 'Science 201, 777-785', kind: 'scientific', language: 'English', urls: [{ label: 'doi:10.1126/science.201.4358.777', href: 'https://doi.org/10.1126/science.201.4358.777' }], review: 'record-only', note: 'Publication details confirmed through the Crossref record (Dec 2026). The finding cited here is the paper’s own stated result; the full text has not been read for this platform.' },
    'arndt-1999': { author: 'Markus Arndt and colleagues', short: 'Arndt et al. 1999', title: 'Wave-particle duality of C60 molecules', date: '1999', edition: 'Nature 401, 680-682', kind: 'scientific', language: 'English', urls: [{ label: 'doi:10.1038/44348', href: 'https://doi.org/10.1038/44348' }], review: 'record-only', note: 'Publication details confirmed through the Crossref record (Dec 2026). The finding cited here is the paper’s own stated result; the full text has not been read for this platform.' },
    'bromm-yoshida-2011': { author: 'Volker Bromm and Naoki Yoshida', short: 'Bromm & Yoshida 2011', title: 'The First Galaxies', date: '2011', edition: 'Annual Review of Astronomy and Astrophysics 49, 373-407', kind: 'scientific', language: 'English', urls: [{ label: 'doi:10.1146/annurev-astro-081710-102608', href: 'https://doi.org/10.1146/annurev-astro-081710-102608' }], review: 'record-only', note: 'Publication details confirmed through the Crossref record (Dec 2026). The finding cited here is the paper’s own stated result; the full text has not been read for this platform.' },
    'burbidge-1957': { author: 'E. Margaret Burbidge, G. R. Burbidge, William A. Fowler and Fred Hoyle', short: 'Burbidge et al. 1957', title: 'Synthesis of the Elements in Stars', date: '1957', edition: 'Reviews of Modern Physics 29, 547-650', kind: 'scientific', language: 'English', urls: [{ label: 'doi:10.1103/RevModPhys.29.547', href: 'https://doi.org/10.1103/RevModPhys.29.547' }], review: 'record-only', note: 'Publication details confirmed through the Crossref record (Dec 2026). The finding cited here is the paper’s own stated result; the full text has not been read for this platform.' },
    'maldacena-1999': { author: 'Juan Maldacena', short: 'Maldacena 1999', title: 'The Large-N Limit of Superconformal Field Theories and Supergravity', date: '1999', edition: 'International Journal of Theoretical Physics 38, 1113-1133', kind: 'scientific', language: 'English', urls: [{ label: 'doi:10.1023/A:1026654312961', href: 'https://doi.org/10.1023/A:1026654312961' }], review: 'record-only', note: 'Publication details confirmed through the Crossref record (Dec 2026). The finding cited here is the paper’s own stated result; the full text has not been read for this platform.' },
    'vanraamsdonk-2010': { author: 'Mark Van Raamsdonk', short: 'Van Raamsdonk 2010', title: 'Building up spacetime with quantum entanglement', date: '2010', edition: 'General Relativity and Gravitation 42, 2323-2329', kind: 'scientific', language: 'English', urls: [{ label: 'doi:10.1007/s10714-010-1034-0', href: 'https://doi.org/10.1007/s10714-010-1034-0' }], review: 'record-only', note: 'Publication details confirmed through the Crossref record (Dec 2026). The finding cited here is the paper’s own stated result; the full text has not been read for this platform.' },
    'zurek-2003': { author: 'Wojciech H. Zurek', short: 'Zurek 2003', title: 'Decoherence, einselection, and the quantum origins of the classical', date: '2003', edition: 'Reviews of Modern Physics 75, 715-775', kind: 'scientific', language: 'English', urls: [{ label: 'doi:10.1103/RevModPhys.75.715', href: 'https://doi.org/10.1103/RevModPhys.75.715' }], review: 'record-only', note: 'Publication details confirmed through the Crossref record (Dec 2026). The finding cited here is the paper’s own stated result; the full text has not been read for this platform.' },
    'atlas-2012': { author: 'The ATLAS Collaboration', short: 'ATLAS 2012', title: 'Observation of a new particle in the search for the Standard Model Higgs boson with the ATLAS detector at the LHC', date: '2012', edition: 'Physics Letters B 716, 1-29', kind: 'scientific', language: 'English', urls: [{ label: 'doi:10.1016/j.physletb.2012.08.020', href: 'https://doi.org/10.1016/j.physletb.2012.08.020' }], review: 'record-only', note: 'Publication details confirmed through the Crossref record (Dec 2026). The finding cited here is the paper’s own stated result; the full text has not been read for this platform.' },
    'dahm-2015': { author: 'S. E. Dahm', short: 'Dahm 2015', title: 'Reexamining the Lithium Depletion Boundary in the Pleiades and the Inferred Age of the Cluster', date: '2015', edition: 'The Astrophysical Journal 813, 108', kind: 'scientific', language: 'English', urls: [{ label: 'doi:10.1088/0004-637X/813/2/108', href: 'https://doi.org/10.1088/0004-637X/813/2/108' }], review: 'record-only', note: 'Publication details confirmed through the Crossref record (Dec 2026). The finding cited here is the paper’s own stated result; the full text has not been read for this platform.' },
    'miller-1953': { author: 'Stanley L. Miller', short: 'Miller 1953', title: 'A Production of Amino Acids Under Possible Primitive Earth Conditions', date: '1953', edition: 'Science 117, 528-529', kind: 'scientific', language: 'English', urls: [{ label: 'doi:10.1126/science.117.3046.528', href: 'https://doi.org/10.1126/science.117.3046.528' }], review: 'record-only', note: 'Publication details confirmed through the Crossref record (Dec 2026). The finding cited here is the paper’s own stated result; the full text has not been read for this platform.' },
    'gilbert-1986': { author: 'Walter Gilbert', short: 'Gilbert 1986', title: 'Origin of life: The RNA world', date: '1986', edition: 'Nature 319, 618', kind: 'scientific', language: 'English', urls: [{ label: 'doi:10.1038/319618a0', href: 'https://doi.org/10.1038/319618a0' }], review: 'record-only', note: 'Publication details confirmed through the Crossref record (Dec 2026). The finding cited here is the paper’s own stated result; the full text has not been read for this platform.' },
    'lyons-2014': { author: 'Timothy W. Lyons, Christopher T. Reinhard and Noah J. Planavsky', short: 'Lyons et al. 2014', title: 'The rise of oxygen in Earth’s early ocean and atmosphere', date: '2014', edition: 'Nature 506, 307-315', kind: 'scientific', language: 'English', urls: [{ label: 'doi:10.1038/nature13068', href: 'https://doi.org/10.1038/nature13068' }], review: 'record-only', note: 'Publication details confirmed through the Crossref record (Dec 2026). The finding cited here is the paper’s own stated result; the full text has not been read for this platform.' },
    'bohr-1928': { author: 'Niels Bohr', short: 'Bohr 1928', title: 'The Quantum Postulate and the Recent Development of Atomic Theory', date: '1928', edition: 'Nature 121, 580-590', kind: 'scientific', language: 'English', urls: [{ label: 'doi:10.1038/121580a0', href: 'https://doi.org/10.1038/121580a0' }], review: 'record-only', note: 'Publication details confirmed through the Crossref record (Dec 2026). The finding cited here is the paper’s own stated result; the full text has not been read for this platform.' },
    'anderson-1933': { author: 'Carl D. Anderson', short: 'Anderson 1933', title: 'The Positive Electron', date: '1933', edition: 'Physical Review 43, 491-494', kind: 'scientific', language: 'English', urls: [{ label: 'doi:10.1103/PhysRev.43.491', href: 'https://doi.org/10.1103/PhysRev.43.491' }], review: 'record-only', note: 'Publication details confirmed through the Crossref record (Dec 2026). The finding cited here is the paper’s own stated result; the full text has not been read for this platform.' },
    'babcock-1986': { author: 'R. C. Babcock and colleagues', short: 'Babcock et al. 1986', title: 'Synchronous spawnings of 105 scleractinian coral species on the Great Barrier Reef', date: '1986', edition: 'Marine Biology 90, 379-394', kind: 'scientific', language: 'English', urls: [{ label: 'doi:10.1007/BF00428562', href: 'https://doi.org/10.1007/BF00428562' }], review: 'record-only', note: 'Publication details confirmed through the Crossref record (Dec 2026). The finding cited here is the paper’s own stated result; the full text has not been read for this platform.' },
    'brazeau-friedman-2015': { author: 'Martin D. Brazeau and Matt Friedman', short: 'Brazeau & Friedman 2015', title: 'The origin and early phylogenetic history of jawed vertebrates', date: '2015', edition: 'Nature 520, 490-497', kind: 'scientific', language: 'English', urls: [{ label: 'doi:10.1038/nature14438', href: 'https://doi.org/10.1038/nature14438' }], review: 'record-only', note: 'Publication details confirmed through the Crossref record (Dec 2026). The finding cited here is the paper’s own stated result; the full text has not been read for this platform.' },
    'couzin-2002': { author: 'Iain D. Couzin and colleagues', short: 'Couzin et al. 2002', title: 'Collective Memory and Spatial Sorting in Animal Groups', date: '2002', edition: 'Journal of Theoretical Biology 218, 1-11', kind: 'scientific', language: 'English', urls: [{ label: 'doi:10.1006/jtbi.2002.3065', href: 'https://doi.org/10.1006/jtbi.2002.3065' }], review: 'record-only', note: 'Publication details confirmed through the Crossref record (Dec 2026). The finding cited here is the paper’s own stated result; the full text has not been read for this platform.' },
    'hays-2003': { author: 'Graeme C. Hays', short: 'Hays 2003', title: 'A review of the adaptive significance and ecosystem consequences of zooplankton diel vertical migrations', date: '2003', edition: 'Hydrobiologia 503, 163-170', kind: 'scientific', language: 'English', urls: [{ label: 'doi:10.1023/B:HYDR.0000008476.23617.b0', href: 'https://doi.org/10.1023/B:HYDR.0000008476.23617.b0' }], review: 'record-only', note: 'Publication details confirmed through the Crossref record (Dec 2026). The finding cited here is the paper’s own stated result; the full text has not been read for this platform.' },
    'roman-mccarthy-2010': { author: 'Joe Roman and James J. McCarthy', short: 'Roman & McCarthy 2010', title: 'The Whale Pump: Marine Mammals Enhance Primary Productivity in a Coastal Basin', date: '2010', edition: 'PLoS ONE 5, e13255', kind: 'scientific', language: 'English', urls: [{ label: 'doi:10.1371/journal.pone.0013255', href: 'https://doi.org/10.1371/journal.pone.0013255' }], review: 'record-only', note: 'Publication details confirmed through the Crossref record (Dec 2026). The finding cited here is the paper’s own stated result; the full text has not been read for this platform.' },
    'lerner-2011': { author: 'Heather R. L. Lerner and colleagues', short: 'Lerner et al. 2011', title: 'Multilocus Resolution of Phylogeny and Timescale in the Extant Adaptive Radiation of Hawaiian Honeycreepers', date: '2011', edition: 'Current Biology 21, 1838-1844', kind: 'scientific', language: 'English', urls: [{ label: 'doi:10.1016/j.cub.2011.09.039', href: 'https://doi.org/10.1016/j.cub.2011.09.039' }], review: 'record-only', note: 'Publication details confirmed through the Crossref record (Dec 2026). The finding cited here is the paper’s own stated result; the full text has not been read for this platform.' },
    'brusatte-2015': { author: 'Stephen L. Brusatte, Jingmai K. O’Connor and Erich D. Jarvis', short: 'Brusatte et al. 2015', title: 'The Origin and Diversification of Birds', date: '2015', edition: 'Current Biology 25, R888-R898', kind: 'scientific', language: 'English', urls: [{ label: 'doi:10.1016/j.cub.2015.08.003', href: 'https://doi.org/10.1016/j.cub.2015.08.003' }], review: 'record-only', note: 'Publication details confirmed through the Crossref record (Dec 2026). The finding cited here is the paper’s own stated result; the full text has not been read for this platform.' },
    'hore-mouritsen-2016': { author: 'P. J. Hore and Henrik Mouritsen', short: 'Hore & Mouritsen 2016', title: 'The Radical-Pair Mechanism of Magnetoreception', date: '2016', edition: 'Annual Review of Biophysics 45, 299-344', kind: 'scientific', language: 'English', urls: [{ label: 'doi:10.1146/annurev-biophys-032116-094545', href: 'https://doi.org/10.1146/annurev-biophys-032116-094545' }], review: 'record-only', note: 'Publication details confirmed through the Crossref record (Dec 2026). The finding cited here is the paper’s own stated result; the full text has not been read for this platform.' },
    'balbus-2014': { author: 'Steven A. Balbus', short: 'Balbus 2014', title: 'Dynamical, biological and anthropic consequences of equal lunar and solar angular radii', date: '2014', edition: 'Proceedings of the Royal Society A 470, 20140263', kind: 'scientific', language: 'English', urls: [{ label: 'doi:10.1098/rspa.2014.0263', href: 'https://doi.org/10.1098/rspa.2014.0263' }], review: 'record-only', note: 'Publication details confirmed through the Crossref record (Dec 2026). The finding cited here is the paper’s own stated result; the full text has not been read for this platform.' },
    'dickey-1994': { author: 'J. O. Dickey and colleagues', short: 'Dickey et al. 1994', title: 'Lunar Laser Ranging: A Continuing Legacy of the Apollo Program', date: '1994', edition: 'Science 265, 482-490', kind: 'scientific', language: 'English', urls: [{ label: 'doi:10.1126/science.265.5171.482', href: 'https://doi.org/10.1126/science.265.5171.482' }], review: 'record-only', note: 'Publication details confirmed through the Crossref record (Dec 2026). The finding cited here is the paper’s own stated result; the full text has not been read for this platform.' },
    'brothers-lohmann-2015': { author: 'J. Roger Brothers and Kenneth J. Lohmann', short: 'Brothers & Lohmann 2015', title: 'Evidence for Geomagnetic Imprinting and Magnetic Navigation in the Natal Homing of Sea Turtles', date: '2015', edition: 'Current Biology 25, 392-396', kind: 'scientific', language: 'English', urls: [{ label: 'doi:10.1016/j.cub.2014.12.035', href: 'https://doi.org/10.1016/j.cub.2014.12.035' }], review: 'record-only', note: 'Publication details confirmed through the Crossref record (Dec 2026). The finding cited here is the paper’s own stated result; the full text has not been read for this platform.' },
    'jensen-2018': { author: 'Michael P. Jensen and colleagues', short: 'Jensen et al. 2018', title: 'Environmental Warming and Feminization of One of the Largest Sea Turtle Populations in the World', date: '2018', edition: 'Current Biology 28, 154-159', kind: 'scientific', language: 'English', urls: [{ label: 'doi:10.1016/j.cub.2017.11.057', href: 'https://doi.org/10.1016/j.cub.2017.11.057' }], review: 'record-only', note: 'Publication details confirmed through the Crossref record (Dec 2026). The finding cited here is the paper’s own stated result; the full text has not been read for this platform.' },
    'autumn-2000': { author: 'Kellar Autumn and colleagues', short: 'Autumn et al. 2000', title: 'Adhesive force of a single gecko foot-hair', date: '2000', edition: 'Nature 405, 681-685', kind: 'scientific', language: 'English', urls: [{ label: 'doi:10.1038/35015073', href: 'https://doi.org/10.1038/35015073' }], review: 'record-only', note: 'Publication details confirmed through the Crossref record (Dec 2026). The finding cited here is the paper’s own stated result; the full text has not been read for this platform.' },
    'jones-1994': { author: 'Clive G. Jones, John H. Lawton and Moshe Shachak', short: 'Jones et al. 1994', title: 'Organisms as Ecosystem Engineers', date: '1994', edition: 'Oikos 69, 373-386', kind: 'scientific', language: 'English', urls: [{ label: 'doi:10.2307/3545850', href: 'https://doi.org/10.2307/3545850' }], review: 'record-only', note: 'Publication details confirmed through the Crossref record (Dec 2026). The finding cited here is the paper’s own stated result; the full text has not been read for this platform.' },
    'larson-2005': { author: 'Greger Larson and colleagues', short: 'Larson et al. 2005', title: 'Worldwide Phylogeography of Wild Boar Reveals Multiple Centers of Pig Domestication', date: '2005', edition: 'Science 307, 1618-1621', kind: 'scientific', language: 'English', urls: [{ label: 'doi:10.1126/science.1106927', href: 'https://doi.org/10.1126/science.1106927' }], review: 'record-only', note: 'Publication details confirmed through the Crossref record (Dec 2026). The finding cited here is the paper’s own stated result; the full text has not been read for this platform.' },
    'rosenberg-2002': { author: 'Noah A. Rosenberg and colleagues', short: 'Rosenberg et al. 2002', title: 'Genetic Structure of Human Populations', date: '2002', edition: 'Science 298, 2381-2385', kind: 'scientific', language: 'English', urls: [{ label: 'doi:10.1126/science.1078311', href: 'https://doi.org/10.1126/science.1078311' }], review: 'record-only', note: 'Publication details confirmed through the Crossref record (Dec 2026). The finding cited here is the paper’s own stated result; the full text has not been read for this platform.' },
    'wilmshurst-2008': { author: 'Janet M. Wilmshurst and colleagues', short: 'Wilmshurst et al. 2008', title: 'Dating the late prehistoric dispersal of Polynesians to New Zealand using the commensal Pacific rat', date: '2008', edition: 'Proceedings of the National Academy of Sciences 105, 7676-7680', kind: 'scientific', language: 'English', urls: [{ label: 'doi:10.1073/pnas.0801507105', href: 'https://doi.org/10.1073/pnas.0801507105' }], review: 'record-only', note: 'Publication details confirmed through the Crossref record (Dec 2026). The finding cited here is the paper’s own stated result; the full text has not been read for this platform.' },
    'hunt-2007': { author: 'Terry L. Hunt', short: 'Hunt 2007', title: 'Rethinking Easter Island’s ecological catastrophe', date: '2007', edition: 'Journal of Archaeological Science 34, 485-502', kind: 'scientific', language: 'English', urls: [{ label: 'doi:10.1016/j.jas.2006.10.003', href: 'https://doi.org/10.1016/j.jas.2006.10.003' }], review: 'record-only', note: 'Publication details confirmed through the Crossref record (Dec 2026). The finding cited here is the paper’s own stated result; the full text has not been read for this platform.' },
    'frantz-2016': { author: 'Laurent A. F. Frantz and colleagues', short: 'Frantz et al. 2016', title: 'Genomic and archaeological evidence suggest a dual origin of domestic dogs', date: '2016', edition: 'Science 352, 1228-1231', kind: 'scientific', language: 'English', urls: [{ label: 'doi:10.1126/science.aaf3161', href: 'https://doi.org/10.1126/science.aaf3161' }], review: 'record-only', note: 'Publication details confirmed through the Crossref record (Dec 2026). The finding cited here is the paper’s own stated result; the full text has not been read for this platform.' },
    'keltner-haidt-2003': { author: 'Dacher Keltner and Jonathan Haidt', short: 'Keltner & Haidt 2003', title: 'Approaching awe, a moral, spiritual, and aesthetic emotion', date: '2003', edition: 'Cognition and Emotion 17, 297-314', kind: 'scientific', language: 'English', urls: [{ label: 'doi:10.1080/02699930302297', href: 'https://doi.org/10.1080/02699930302297' }], review: 'record-only', note: 'Publication details confirmed through the Crossref record (Dec 2026). The finding cited here is the paper’s own stated result; the full text has not been read for this platform.' },
    'russell-2015': { author: 'Amy L. Russell and colleagues', short: 'Russell et al. 2015', title: 'Two Tickets to Paradise: Multiple Dispersal Events in the Founding of Hoary Bat Populations in Hawai’i', date: '2015', edition: 'PLOS ONE 10, e0127912', kind: 'scientific', language: 'English', urls: [{ label: 'doi:10.1371/journal.pone.0127912', href: 'https://doi.org/10.1371/journal.pone.0127912' }], review: 'record-only', note: 'Publication details confirmed through the Crossref record (Dec 2026). The finding cited here is the paper’s own stated result; the full text has not been read for this platform.' },
    'snodgrass-1966': { author: 'F. E. Snodgrass, Walter Munk and colleagues', short: 'Snodgrass et al. 1966', title: 'Propagation of ocean swell across the Pacific', date: '1966', edition: 'Philosophical Transactions of the Royal Society A 259, 431-497', kind: 'scientific', language: 'English', urls: [{ label: 'doi:10.1098/rsta.1966.0022', href: 'https://doi.org/10.1098/rsta.1966.0022' }], review: 'record-only', note: 'Publication details confirmed through the Crossref record (Dec 2026). The finding cited here is the paper’s own stated result; the full text has not been read for this platform.' },
    'budge-1912-legends': { author: 'E. A. Wallis Budge (translator)', short: 'Budge 1912', title: 'Legends of the Gods: The Egyptian Texts, Edited with Translations', date: '1912', edition: 'Kegan Paul, Trench, Trübner, London. Read in the Project Gutenberg text (eBook #9411).', kind: 'ancient-text', language: 'English translation of Egyptian texts', urls: [{ label: 'Project Gutenberg #9411', href: 'https://www.gutenberg.org/ebooks/9411' }], access: 'Public domain.', review: 'verified', note: 'The two versions of “The Book of knowing the evolutions of Ra” (the Bremner-Rhind papyrus, BM 10188, Budge’s “Papyrus of Nesi-Amsu”) were read in full. The Gutenberg text has scanning slips (“my month” for “my mouth”); quotations here correct them. Budge’s readings are over a century old; Faulkner (1938) and Allen (1988) give later translations, not yet read for this platform.' },
    'budge-1920-bod': { author: 'E. A. Wallis Budge', short: 'Budge 1920', title: 'The Book of the Dead (British Museum guide)', date: '1920', edition: 'Trustees of the British Museum. Read in the Project Gutenberg text (eBook #7145).', kind: 'ancient-text', language: 'English', urls: [{ label: 'Project Gutenberg #7145', href: 'https://www.gutenberg.org/ebooks/7145' }], access: 'Public domain.', review: 'verified', note: 'Budge’s summary and opening lines of Chapter XVII (“I am Tem in rising…”) were read. The full chapter in a modern translation has not yet been read for this platform.' },
    'faulkner-1969-pt': { author: 'R. O. Faulkner (translator)', short: 'Faulkner 1969', title: 'The Ancient Egyptian Pyramid Texts', date: '1969', edition: 'Clarendon Press, Oxford.', kind: 'ancient-text', language: 'English translation', urls: [], review: 'not-consulted', note: 'Cited for where the Pyramid Texts speak of the time before sky and earth (Utterance 571) and of Atum as the benben on the first mound (Utterance 600). Not yet read for this platform; nothing here quotes it.' },
    'allen-1988': { author: 'James P. Allen', short: 'Allen 1988', title: 'Genesis in Egypt: The Philosophy of Ancient Egyptian Creation Accounts', date: '1988', edition: 'Yale Egyptological Studies 2, Yale University.', kind: 'scholarly-interpretation', language: 'English', urls: [], review: 'not-consulted', note: 'The standard study of Egyptian creation texts, including the Coffin Texts on Nun and inertness. Not yet read for this platform.' },
    'stanley-warne-1993': { author: 'Daniel Jean Stanley and Andrew G. Warne', short: 'Stanley & Warne 1993', title: 'Nile Delta: Recent Geological Evolution and Human Impact', date: '1993', edition: 'Science 260 (5108): 628–634.', kind: 'scientific', language: 'English', urls: [{ label: 'doi:10.1126/science.260.5108.628', href: 'https://doi.org/10.1126/science.260.5108.628' }], review: 'record-only', note: 'Publication details confirmed through the Crossref record (Dec 2026). The finding cited here is the paper’s own stated result; the full text has not been read for this platform.' },
    'macklin-lewin-2015': { author: 'Mark G. Macklin and John Lewin', short: 'Macklin & Lewin 2015', title: 'The rivers of civilization', date: '2015', edition: 'Quaternary Science Reviews 114: 228–244.', kind: 'scientific', language: 'English', urls: [{ label: 'doi:10.1016/j.quascirev.2015.02.004', href: 'https://doi.org/10.1016/j.quascirev.2015.02.004' }], review: 'record-only', note: 'Publication details confirmed through the Crossref record (Dec 2026). The finding cited here is the paper’s own stated result; the full text has not been read for this platform.' },
    'rayleigh-1871': { author: 'Lord Rayleigh (John William Strutt)', short: 'Rayleigh 1871', title: 'On the light from the sky, its polarization and colour', date: '1871', edition: 'Philosophical Magazine 41, 107-120', kind: 'scientific', language: 'English', urls: [{ label: 'doi:10.1080/14786447108640452', href: 'https://doi.org/10.1080/14786447108640452' }], review: 'record-only', note: 'Publication details confirmed through the Crossref record (Dec 2026). The finding cited here is the paper’s own stated result; the full text has not been read for this platform.' },
    'matthews-2008': { author: 'Grant Matthews', short: 'Matthews 2008', title: 'Celestial body irradiance determination from an underfilled satellite radiometer: application to albedo and thermal emission measurements of the Moon using CERES', date: '2008', edition: 'Applied Optics 47, 4981', kind: 'scientific', language: 'English', urls: [{ label: 'doi:10.1364/AO.47.004981', href: 'https://doi.org/10.1364/AO.47.004981' }], review: 'record-only', note: 'Publication details confirmed through the Crossref record (Dec 2026). The finding cited here is the paper’s own stated result; the full text has not been read for this platform.' },
    'breasted-1912': { author: 'James Henry Breasted', short: 'Breasted 1912', title: 'Development of Religion and Thought in Ancient Egypt', date: '1912', edition: 'Charles Scribner’s Sons, New York (Morse Lectures). Read in the Internet Archive text.', kind: 'ancient-text', language: 'English, with translations from Egyptian', urls: [{ label: 'Internet Archive', href: 'https://archive.org/details/developmentofrel00brea' }], access: 'Public domain.', review: 'verified', note: 'Pages 43–48 and 182–183 (the harper’s song naming Imhotep) were read in full. Pages 43–48 give Breasted’s translation of the Memphite Theology on the Shabaka Stone (his British Museum Stela No. 797, now EA 498, lines 48–61), with his notes on the stone’s history and dating. His and Erman’s Pyramid Age date is now generally doubted; see Junge 1973.' },
    'erman-1911': { author: 'Adolf Erman', short: 'Erman 1911', title: 'Ein Denkmal memphitischer Theologie', date: '1911', edition: 'Sitzungsberichte der Königlich Preussischen Akademie der Wissenschaften 43, 916–950', kind: 'scholarly-interpretation', language: 'German', urls: [], review: 'not-consulted', note: 'Cited through Breasted 1912, who follows Erman’s reconstruction. Not yet read for this platform.' },
    'junge-1973': { author: 'Friedrich Junge', short: 'Junge 1973', title: 'Zur Fehldatierung des sog. Denkmals memphitischer Theologie, oder Der Beitrag der ägyptischen Theologie zur Geistesgeschichte der Spätzeit', date: '1973', edition: 'Mitteilungen des Deutschen Archäologischen Instituts, Abteilung Kairo 29, 195–204', kind: 'scholarly-interpretation', language: 'German', urls: [], review: 'not-consulted', note: 'Cited for the later dating of the Memphite Theology’s composition, now widely followed. Not yet read for this platform.' },
    'critchley-harrison-2013': { author: 'Hugo D. Critchley and Neil A. Harrison', short: 'Critchley & Harrison 2013', title: 'Visceral Influences on Brain and Behavior', date: '2013', edition: 'Neuron 77, 624-638', kind: 'scientific', language: 'English', urls: [{ label: 'doi:10.1016/j.neuron.2013.02.008', href: 'https://doi.org/10.1016/j.neuron.2013.02.008' }], review: 'record-only', note: 'Publication details confirmed through the Crossref record (Dec 2026). The finding cited here is the paper’s own stated result; the full text has not been read for this platform.' },
    'stout-chaminade-2012': { author: 'Dietrich Stout and Thierry Chaminade', short: 'Stout & Chaminade 2012', title: 'Stone tools, language and the brain in human evolution', date: '2012', edition: 'Philosophical Transactions of the Royal Society B 367, 75-87', kind: 'scientific', language: 'English', urls: [{ label: 'doi:10.1098/rstb.2011.0099', href: 'https://doi.org/10.1098/rstb.2011.0099' }], review: 'record-only', note: 'Publication details confirmed through the Crossref record (Dec 2026). The finding cited here is the paper’s own stated result; the full text has not been read for this platform.' },
    'budge-1905-amtuat': { author: 'E. A. Wallis Budge (translator)', short: 'Budge 1905', title: 'The Egyptian Heaven and Hell, vol. I: The Book Am-Tuat', date: '1905', edition: 'Kegan Paul, Trench, Trübner, London. Read in the Internet Archive text.', kind: 'ancient-text', language: 'English translation of Egyptian texts', urls: [{ label: 'Internet Archive', href: 'https://archive.org/details/theegyptianheave01budgiala' }], access: 'Public domain.', review: 'verified', note: 'The title of the work and the Third, Seventh, Eleventh and Twelfth Divisions (hours) were read for this platform. Budge’s text of the Amduat (the “Book of what is in the Duat”) follows the royal tomb copies, chiefly that of Seti I. The scanned text is OCR with garbled hieroglyphic passages; quotations were checked against the readable English. Hornung’s modern editions have not yet been read.' },
    'diekelmann-born-2010': { author: 'Susanne Diekelmann and Jan Born', short: 'Diekelmann & Born 2010', title: 'The memory function of sleep', date: '2010', edition: 'Nature Reviews Neuroscience 11, 114-126', kind: 'scientific', language: 'English', urls: [{ label: 'doi:10.1038/nrn2762', href: 'https://doi.org/10.1038/nrn2762' }], review: 'record-only', note: 'Publication details confirmed through the Crossref record (Dec 2026). The finding cited here is the paper’s own stated result; the full text has not been read for this platform.' },
    'ostrom-2009': { author: 'Elinor Ostrom', short: 'Ostrom 2009', title: 'A General Framework for Analyzing Sustainability of Social-Ecological Systems', date: '2009', edition: 'Science 325 (5939), 419-422', kind: 'scientific', language: 'English', urls: [{ label: 'doi:10.1126/science.1172133', href: 'https://doi.org/10.1126/science.1172133' }], review: 'record-only', note: 'Publication details confirmed through the Crossref record (Dec 2026). Cited for the framework of conditions under which users govern shared resources; the full text has not been read for this platform.' },
    'nowak-sigmund-2005': { author: 'Martin A. Nowak and Karl Sigmund', short: 'Nowak & Sigmund 2005', title: 'Evolution of indirect reciprocity', date: '2005', edition: 'Nature 437, 1291-1298', kind: 'scientific', language: 'English', urls: [{ label: 'doi:10.1038/nature04131', href: 'https://doi.org/10.1038/nature04131' }], review: 'record-only', note: 'Publication details confirmed through the Crossref record (Dec 2026). Cited for cooperation sustained by reputation; the full text has not been read for this platform.' },
    'tyler-2006': { author: 'Tom R. Tyler', short: 'Tyler 2006', title: 'Psychological Perspectives on Legitimacy and Legitimation', date: '2006', edition: 'Annual Review of Psychology 57, 375-400', kind: 'scientific', language: 'English', urls: [{ label: 'doi:10.1146/annurev.psych.57.102904.190038', href: 'https://doi.org/10.1146/annurev.psych.57.102904.190038' }], review: 'record-only', note: 'Publication details confirmed through the Crossref record (Dec 2026). Cited for the role of fair procedure in legitimacy; the full text has not been read for this platform.' },
    'boehm-1993': { author: 'Christopher Boehm', short: 'Boehm 1993', title: 'Egalitarian Behavior and Reverse Dominance Hierarchy', date: '1993', edition: 'Current Anthropology 34 (3), 227-254, with comments and reply', kind: 'scientific', language: 'English', urls: [{ label: 'doi:10.1086/204166', href: 'https://doi.org/10.1086/204166' }], review: 'record-only', note: 'Publication details confirmed through the Crossref record (Dec 2026). Cited for the argument that egalitarian groups actively restrain would-be leaders; the full text has not been read for this platform.' },
    'budge-egyptian-language': { author: 'E. A. Wallis Budge', short: 'Budge, Egyptian Language', title: 'Egyptian Language: Easy Lessons in Egyptian Hieroglyphics', date: '1922 printing', edition: 'Kegan Paul, Trench, Trübner (Books on Egypt and Chaldaea). Read in the Internet Archive text of the 1922 printing; the first-edition date has not been checked.', kind: 'scholarly-interpretation', language: 'English', urls: [{ label: 'Internet Archive', href: 'https://archive.org/details/easylessonsinegy00budg' }], access: 'Public domain.', review: 'verified', note: 'Chapters on hieroglyphic writing, the decipherment, and ideographs, phonetics and determinatives were read. Budge’s dating of the origin of writing and his theory of invaders from Asia are out of date.' },
    'plato-phaedrus-jowett': { author: 'Plato; Benjamin Jowett (translator)', short: 'Plato, Phaedrus', title: 'Phaedrus', date: 'c. 370 BCE; translation 1871', edition: 'Project Gutenberg eBook #1636.', kind: 'ancient-text', language: 'English translation of Greek', urls: [{ label: 'Project Gutenberg #1636', href: 'https://www.gutenberg.org/ebooks/1636' }], access: 'Public domain.', review: 'verified', note: 'The story of Theuth and Thamus (274c–275b) was read. It is a Greek story about Egypt, not an Egyptian text.' },
    'dehaene-cohen-2011': { author: 'Stanislas Dehaene and Laurent Cohen', short: 'Dehaene & Cohen 2011', title: 'The unique role of the visual word form area in reading', date: '2011', edition: 'Trends in Cognitive Sciences 15 (6), 254-262', kind: 'scientific', language: 'English', urls: [{ label: 'doi:10.1016/j.tics.2011.04.003', href: 'https://doi.org/10.1016/j.tics.2011.04.003' }], review: 'record-only', note: 'Publication details confirmed through the Crossref record (Dec 2026). Cited for reading recruiting a region of the visual system; the full text has not been read for this platform.' },
    'risko-gilbert-2016': { author: 'Evan F. Risko and Sam J. Gilbert', short: 'Risko & Gilbert 2016', title: 'Cognitive Offloading', date: '2016', edition: 'Trends in Cognitive Sciences 20 (9), 676-688', kind: 'scientific', language: 'English', urls: [{ label: 'doi:10.1016/j.tics.2016.07.002', href: 'https://doi.org/10.1016/j.tics.2016.07.002' }], review: 'record-only', note: 'Publication details confirmed through the Crossref record (Dec 2026). Cited for offloading memory onto the world and its trade-offs; the full text has not been read for this platform.' },
    'papakilo': { author: 'Papakilo Database (OHA)', title: 'Hawaiian-language newspapers and historical collections', date: 'online', kind: 'repository', review: 'not-consulted', urls: [{ label: 'papakilodatabase.com', href: 'https://www.papakilodatabase.com/' }] }
  };

  Object.keys(S).forEach(function (id) { S[id].id = id; });

  window.LKP_SOURCES = S;

  /** Evidence-type vocabulary. These describe the NATURE of evidence, never
      the cultural value of a knowledge tradition. */
  window.LKP_EVIDENCE_TYPES = {
    'ancient-text':             { label: 'Ancient text',             desc: 'A text written in its own time, read through a named translation.' },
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
