/* ═══════════════════════════════════════════════════════════════════════════
   LKP EVIDENCE CLAIMS — structured records for the Historical Evidence Explorer
   File: LKP/js/knowledge/lkp-evidence-claims.js   (load after lkp-sources.js)

   A claim is a historical question, not an answer. Each evidence item records:
     source   → key in LKP_SOURCES
     locator  → chapter / section / page as printed
     type     → LKP_EVIDENCE_TYPES key (nature of the evidence)
     stance   → supports | conflicts | alternative | context
     says     → short faithful paraphrase or brief quotation (in “ ”)
     layer    → 'author' (the knowledge holder's own words) or
                'editor' (translator / annotator / modern scholar)

   Disagreement is data. Claims are never auto-resolved.
═══════════════════════════════════════════════════════════════════════════ */

(function registerEvidenceClaims() {
  'use strict';

  var REVIEW = 'Editorial draft (2026-12-09). Awaiting review by Hawaiian and Tahitian knowledge holders.';

  var C = [
    {
      id: 'ai-kapu-origin',
      question: 'Who instituted the ʻai kapu, the separation of men and women in eating?',
      status: 'unresolved',
      summary: 'Malo says plainly that the author of the eating kapu “has not been stated” and gives two competing traditions, Wākea and Luhau-kapawa. None of the sources read for this release attributes the ʻai kapu to Pāʻao.',
      evidence: [
        { source: 'malo-emerson-1903', locator: 'ch. XI §7–9, pp. 51–52', type: 'historical-testimony', stance: 'context', layer: 'author',
          says: '“It has not been stated who was the author of this tabu… It was no doubt a very ancient practice; possibly it dates from the time of Wakea; but it may be subsequent to that.” Some credit Wākea, others Luhau-kapawa: “It is not certain where the truth lies.”' },
        { source: 'malo-emerson-1903', locator: 'ch. XI §9, p. 52', type: 'oral-tradition', stance: 'supports', layer: 'author',
          says: 'One tradition ties the eating kapu to Wākea’s wish to hide his relations with Hoʻohōkūkalani from Papa. Malo adds: “The truth of the story I cannot vouch for.”' },
        { source: 'malo-emerson-1903', locator: 'ch. LIX §18', type: 'oral-tradition', stance: 'supports', layer: 'author',
          says: 'Tradition credits Wākea with the four monthly kapu periods, the kapu on pork, coconuts, bananas and the kumu fish, and the kapu on men and women eating together in the mua.' },
        { source: 'malo-emerson-1903', locator: 'ch. LIX n. 10', type: 'scholarly-interpretation', stance: 'conflicts', layer: 'editor',
          says: 'Emerson: tracing the kapu system to Wākea “is merely equivalent to saying that the origin of the system is not known.”' },
        { source: 'malo-emerson-1903', locator: 'ch. LIX §17', type: 'oral-tradition', stance: 'alternative', layer: 'author',
          says: 'Another tradition makes Hoʻohōkūkalani the daughter of Komoawa, not of Wākea. Emerson (n. 9) calls this “an after-thought” to save Wākea’s reputation, which is his reading, not Malo’s.' }
      ]
    },
    {
      id: 'paao-arrival-date',
      question: 'When did Pāʻao arrive in Hawaiʻi?',
      status: 'unresolved',
      summary: 'Mitchell reports about 936 CE for Pāʻao. Subtracting 30 intervals of 30 years from 1837 gives 937 CE. Subtracting 29 gives 967 CE, his reported date for Huanuikalalailai. The printed list runs from entries 2 through 30, which yields 28 intervals between those named entries. That sits at or before the earliest archaeological estimates for settling Hawaiʻi, and before the Society Islands settlement range in Wilmshurst et al. Generation-count dates depend heavily on the years-per-generation chosen.',
      evidence: [
        { source: 'mitchell-1988', locator: 'p. 14, Hewahewa genealogy', type: 'scholarly-interpretation', stance: 'supports', layer: 'editor',
          says: '“Thirty generations from Pa’ao to Hewahewa show the year of migration of Pa’ao as circa 936 A.D.” For Huanuikalalailai, 29 generations at 30 years from 1837 gives “circa 967 A.D.”' },
        { source: 'malo-emerson-1903', locator: 'ch. IV §9, p. 25', type: 'historical-testimony', stance: 'context', layer: 'author',
          says: 'Relative dating only: Pāʻao arrived in the reign of Lonokawai, “the sixteenth in that line of kings, succeeding Kapawa.”' },
        { source: 'fornander-1880', locator: 'vol. II pp. 34–35', type: 'scholarly-interpretation', stance: 'alternative', layer: 'editor',
          says: 'Places the Paʻao legend’s arrival in the migratory period “from twenty-one to twenty-seven generations ago”, counted from c. 1880.' },
        { source: 'athens-2014', locator: 'abstract', type: 'archaeological', stance: 'context', layer: 'editor',
          says: 'Model-based colonization estimate for Hawaiʻi: AD 940–1130 (95%), most probably AD 1000–1100.' },
        { source: 'wilmshurst-2011', locator: 'abstract', type: 'archaeological', stance: 'conflicts', layer: 'editor',
          says: 'Society Islands colonized c. AD 1025–1120; remote East Polynesia, including Hawaiʻi, c. AD 1190–1290. On this model a Porapora-born priest could not have reached Hawaiʻi in 936.' }
      ]
    },
    {
      id: 'paao-homeland',
      question: 'Where did Pāʻao come from?',
      status: 'proposed-identification',
      summary: 'The Society Islands reading fits both the place names and a recorded chiefly family. Henry independently records Vavau for Porapora and Uporu for Tahaʻa, as well as a younger son named Paao in the Porapora genealogy. Fornander reads the Hawaiian variants through western Polynesian place names. Mitchell connects Henry’s Paao with the Hawaiian voyager.',
      evidence: [
        { source: 'malo-emerson-1903', locator: 'ch. IV §4–11, pp. 24–26', type: 'historical-testimony', stance: 'context', layer: 'author',
          says: 'Pāʻao and Makua-kaumana voyaged here “observing the stars as a compass”. Malo lists names heard in chant and legend, including Upolu, Wawau and Polapola: “Perhaps these names belong to lands in Tahiti. Where, indeed, are they?”' },
        { source: 'malo-emerson-1903', locator: 'ch. IV n. 5', type: 'scholarly-interpretation', stance: 'alternative', layer: 'editor',
          says: 'Emerson: “Pili is an ancient Samoan name.”' },
        { source: 'fornander-1880', locator: 'vol. II pp. 33–35', type: 'scholarly-interpretation', stance: 'alternative', layer: 'editor',
          says: 'Malo’s legend: Paʻao came from “Wawao” after quarrelling with Lonopele. Kamakau’s: from “Upolo”, with lands at Wawao. Fornander concludes the Samoan group, notably ʻUpolu, largely by comparison with a Māori Turi legend.' },
        { source: 'mitchell-1988', locator: 'p. 14', type: 'proposed-identification', stance: 'supports', layer: 'editor',
          says: 'Paʻao “was born on the island of Porapora (ancient name Vavau)”. Earlier scholars chose Samoa “only because of the similarity in island names such as Savaii, Upolu and Wawao.”' },
        { source: 'henry-1928', locator: 'pp. 95, 98, 102', type: 'recorded-genealogy', stance: 'supports', layer: 'author',
          says: 'Raʻiatea is “ancient Havaiʻi”, Tahaʻa “ancient Uporu”, and Porapora “(Vavau)”.' },
        { source: 'turner-1884', locator: 'chs. XX–XXI', type: 'oral-tradition', stance: 'alternative', layer: 'author',
          says: 'A Samoan tradition names Vavau in an account of Savaiʻi and ʻUpolu. Turner’s Samoan Pili account traces a distinct family and succession tied to the politics of ʻUpolu.' },
        { source: 'tuagalu-2023', locator: 'pp. 77–80', type: 'scholarly-interpretation', stance: 'context', layer: 'editor',
          says: 'The published Pili traditions vary in parentage and itinerary. They trace relationships across Sāmoa and Fiji and explain chiefly offices and regional responsibilities within Sāmoa.' },
        { source: 'henry-1928', locator: 'p. 130', type: 'recorded-genealogy', stance: 'context', layer: 'author',
          says: 'ʻUporu is also a district of Tahiti (Haʻapape). The same name belongs to more than one place.' },
        { source: 'malo-chun-2006', locator: 'ch. 5 §14–16 and notes', type: 'historical-testimony', stance: 'context', layer: 'author',
          says: 'Kahiki also names horizon and sky strata (Kahikimoe, Kahikikū…), so “Kahiki” is not only a single island.' }
      ]
    },
    {
      id: 'pili-piri-raau',
      question: 'Is Pilikaʻaiea the same person as Piri-raʻau of Huahine?',
      status: 'proposed-identification',
      summary: 'Henry records Piri-raʻau of Huahine as brother of Hua-tere and third husband of Rere-ao of Porapora. Mitchell proposes that he is the Hawaiian Pili Kaʻaiea. No independent source read for this release makes that link.',
      evidence: [
        { source: 'henry-1928', locator: 'p. 264, gen. 12 (Rere-ao)', type: 'recorded-genealogy', stance: 'context', layer: 'author',
          says: 'Rere-ao married (1) Tetua-na-hia of Maupiti, (2) Hua-tere of Huahine, (3) “Piri-raʻau (Pinched-in-wood), brother to Hua-tere”. Child of the third marriage: Varivari.' },
        { source: 'mitchell-1988', locator: 'p. 14, “PILI”', type: 'proposed-identification', stance: 'supports', layer: 'editor',
          says: 'Pili’s name changed “from Pili Ra’au to Pili Ka’ai’ea”, glossing kaʻai as sash or girdle (malo) and ʻea as sovereignty, rule: “Pili accepted Pa’ao’s petition to rule in Hawaii.”' },
        { source: 'malo-emerson-1903', locator: 'ch. IV §10–12, pp. 25–26', type: 'historical-testimony', stance: 'context', layer: 'author',
          says: 'Pāʻao sailed to Tahiti “to fetch a king”. “Pili (Kaaiea) was that king.” His canoe was Ka-nalo-a-mu-ia, escorted by schools of ʻōpelu and aku, which were afterwards kapu.' },
        { source: 'malo-chun-2006', locator: 'ch. 4 §10', type: 'historical-testimony', stance: 'context', layer: 'editor',
          says: 'Chun translates the reason as the chiefs having “begun to live wrongly (i hewa ai)”, adding the bracketed editorial gloss “[so to restore the blood lines]”. Compare Emerson: “degraded and corrupted (hewa)”.' }
      ]
    },
    {
      id: 'lonopele',
      question: 'Who was Lonopele, Pāʻao’s brother?',
      status: 'proposed-identification',
      summary: 'Hawaiian tradition names Pāʻao’s quarrelling elder brother Lonopele. Henry records Te-iho-tu-mata-aroaro as Paao’s elder brother. Mitchell proposes that they are the same man, while admitting the name change is unexplained.',
      evidence: [
        { source: 'henry-1928', locator: 'p. 264, gen. 12', type: 'recorded-genealogy', stance: 'context', layer: 'author',
          says: 'Te-iho-tu-mata-nevaneva and Te-puʻe-tua had “1. Te-iho-tu-mata-aroaro (Erect-nose-with-dark-eyes), t.” and “2. Paao (Wasted-away), t.”' },
        { source: 'mitchell-1988', locator: 'p. 14', type: 'proposed-identification', stance: 'supports', layer: 'editor',
          says: 'Te Iho Tu Mata Aroaro “was called Lono Pele in the Hawaiian legendary accounts” (citing Westervelt 1913), but “why this name Lono Pele was given… is not known.”' },
        { source: 'fornander-1880', locator: 'vol. II pp. 33–34', type: 'historical-testimony', stance: 'context', layer: 'editor',
          says: 'Both nineteenth-century versions agree that Paʻao left after quarrelling with his brother Lonopele.' },
        { source: 'kamakau-via-kawaharada', locator: 'Kawaharada 1999, “Family Quarrels”', type: 'oral-tradition', stance: 'context', layer: 'editor',
          says: '“Pa‘ao feuded with his brother Lonopele. After each killed the other’s son, Pa‘ao migrated to Hawai‘i.”' }
      ]
    },
    {
      id: 'huatere-line',
      question: 'Are Huanuikalalailai, Kuheailani and Paumakua the Huahine chiefs Hua-tere, Tere-roa and Te-na-niʻa?',
      status: 'proposed-identification',
      summary: 'Henry records Hua-tere and his sons Tere-roa and Te-na-niʻa. Fornander records the parallel Hawaiian family of Huanuikalalailai, Kuheailani and Maui Paumakua. Mitchell proposes that the two families are the same and crossed with Pāʻao.',
      evidence: [
        { source: 'henry-1928', locator: 'p. 264', type: 'recorded-genealogy', stance: 'context', layer: 'author',
          says: 'Rere-ao and Hua-tere of Huahine had “3. Tere-roa (Long-voyage) t.” and “4. Te-na-niʻa (The-going-above), t.”' },
        { source: 'fornander-1880', locator: 'vol. II, pp. 24–30 and p. 113 n. 1', type: 'recorded-genealogy', stance: 'supports', layer: 'editor',
          says: 'Fornander identifies Maui Paumakua as the son of Huanuikalalailai and the brother of Kuheailani. A separate note places Kuheailani in the same descent line. Fornander distinguishes the Maui chief from the Oʻahu voyager. The matching family structure supports comparing the two genealogies. The voyage with Pāʻao remains Mitchell’s proposal.' },
        { source: 'mitchell-1988', locator: 'p. 14', type: 'proposed-identification', stance: 'supports', layer: 'editor',
          says: '“Huatere’s Hawaiian given name is Huanuikalalailai… Hua’s two sons were Tereroa and Tenania, their Hawaiian given names are Kuheailani and Paumakua.”' },
        { source: 'mitchell-1988', locator: 'p. 14', type: 'unresolved', stance: 'context', layer: 'editor',
          says: 'Internal tension: the text calls Huanuikalalailai “#1 on my genealogy”, but the printed list shows him at #2, with #1 illegible in the scan.' }
      ]
    }
  ];

  window.LKP_EVIDENCE_CLAIMS = (window.LKP_EVIDENCE_CLAIMS || []).concat(C.map(function (c) {
    c.review = c.review || REVIEW;
    c.revisions = c.revisions || [{ date: '2026-12-09', note: 'Created from directly verified passages (see source review status).' }];
    return c;
  }));
})();
