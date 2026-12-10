/* LKP EVIDENCE CLAIMS, part 2: institutions, priestly line, ʻAi Noa.
   Same schema as lkp-evidence-claims.js. */
(function registerEvidenceClaimsPart2() {
  'use strict';
  var REVIEW = 'Editorial draft (2026-12-09). Awaiting review by Hawaiian and Tahitian knowledge holders.';
  var C = [
    { id: 'luakini-sacrifice', status: 'unresolved',
      question: 'Did Pāʻao introduce the luakini and human sacrifice, intensify them, or reorganize existing practice?',
      summary: 'Malo describes the luakini and its required human sacrifice without crediting them to Pāʻao, and names Kanalu as the first ancestor of the Kū priests. Fornander credits Pāʻao’s “regime” with innovations, including a heiau form. Mitchell says Pāʻao “revitalized” a religion he found “in shambles”. The sources read so far cannot settle new versus intensified versus reorganized.',
      evidence: [
        { source: 'malo-emerson-1903', locator: 'ch. XXXVII §2', type: 'historical-testimony', stance: 'alternative', layer: 'author',
          says: 'Priests of the Kū ritual were “of the order of Kanalu, because that was the name of their first priestly ancestor.”' },
        { source: 'malo-emerson-1903', locator: 'ch. XXXVII §7, p. 211ff', type: 'historical-testimony', stance: 'context', layer: 'author',
          says: 'Building a luakini was a king’s great undertaking: “a human sacrifice was necessary”. Malo says the victim was an adult law-breaker.' },
        { source: 'malo-emerson-1903', locator: 'ch. XXXVII n. 31', type: 'scholarly-interpretation', stance: 'conflicts', layer: 'editor',
          says: 'Emerson rejects Malo here: “That a criminal was chosen for this sacrifice is not to be credited.”' },
        { source: 'fornander-1880', locator: 'vol. II pp. 35–36, 62–63', type: 'scholarly-interpretation', stance: 'supports', layer: 'editor',
          says: 'Wahaʻula was quadrangular in form, “which characterised all the Heiaus built under and after the religious regime introduced by Paao”. Fornander calls the period one of “disturbance and innovation on the old creed”.' },
        { source: 'mitchell-1988', locator: 'p. 14', type: 'scholarly-interpretation', stance: 'alternative', layer: 'editor',
          says: 'Pāʻao found “the Hawaiian rule hewa and the religion in shambles” and “set out to revitalize the traditional religion to Hawaii’s ruling class”.' }
      ] },
    { id: 'puloulou', status: 'single-source',
      question: 'Did Pāʻao introduce the pūloʻuloʻu kapu markers?',
      summary: 'One verified source attributes them to Pāʻao, and only as hearsay (“are said to”).',
      evidence: [
        { source: 'fornander-1880', locator: 'vol. II pp. 62–63', type: 'scholarly-interpretation', stance: 'supports', layer: 'editor',
          says: 'Pūloʻuloʻu, kapa-covered balls on staffs before the houses of high chiefs, priests and heiau as signs of kapu, “are said to have been introduced by Paao”.' }
      ] },
    { id: 'paao-one-or-many', status: 'unresolved',
      question: 'Was “Pāʻao” one man or a priestly line?',
      summary: 'Malo shows a priest called Paao acting across several reigns. Fornander, telling the same story, says “the head of the Paao family”. This platform treats Paʻao as possibly a lineage title and flags the question as open.',
      evidence: [
        { source: 'malo-emerson-1903', locator: 'ch. IV §9; ch. LXII §22–23; ch. LXV §2–9', type: 'historical-testimony', stance: 'context', layer: 'author',
          says: 'Paao arrives under Lonokawai, advises the people against Kamaiole (Kanipahu’s era), and later counsels Laʻakapu, wife of Kahoukapu.' },
        { source: 'fornander-1880', locator: 'vol. II p. 40', type: 'scholarly-interpretation', stance: 'supports', layer: 'editor',
          says: 'The people “went to the head of the Paao family, the high priest of Hawaii, for advice and aid.”' }
      ] },
    { id: 'paao-to-hewahewa', status: 'contested',
      question: 'Does the high-priestly line run unbroken from Pāʻao to Hewahewa?',
      summary: 'Fornander says the Paʻao priesthood continued to Hewahewa. Mitchell gives a 30-generation genealogy, but it runs through the chiefly names Līloa, ʻUmi and Keawenui-a-ʻUmi, not a priest-to-priest succession. Malo names a different first ancestor (Kanalu) for the Kū priests.',
      evidence: [
        { source: 'fornander-1880', locator: 'vol. II p. 38', type: 'scholarly-interpretation', stance: 'supports', layer: 'editor',
          says: '“The priesthood in the family of Paao continued until the last high priest on Hawaii, Hewahewanui, joined Liholiho… and Kaahumanu in abrogating the tabus.”' },
        { source: 'mitchell-1988', locator: 'p. 14, “Ko Umi o Kalani Puka Ana”', type: 'recorded-genealogy', stance: 'context', layer: 'editor',
          says: 'Hewahewa is #30. The list includes 18 Liloa, 19 Umi a Liloa, 20 Keawenui a Umi. Mitchell omitted wives and children “to save space”.' },
        { source: 'malo-emerson-1903', locator: 'ch. XXXVII §2', type: 'historical-testimony', stance: 'alternative', layer: 'author',
          says: 'The Kū-order priests trace to Kanalu as their first priestly ancestor.' }
      ] },
    { id: 'pili-descent', status: 'contested',
      question: 'How does Pili connect to later Hawaiʻi Island chiefs?',
      summary: 'Fornander says Malo’s Pili → Koa → Ole → Kukohou sequence is “historically impossible” and argues for missing generations. The tradition that Kamehameha I descends from the Pili line is widely taught, but the exact chain is NOT verified in a source read for this release.',
      evidence: [
        { source: 'fornander-1880', locator: 'vol. II pp. 39–40', type: 'scholarly-interpretation', stance: 'conflicts', layer: 'editor',
          says: 'That Koa, Ole and Kukohou “were son, grandson, and great-grandson of Pili, as the Hawaiian genealogy current at the court of Kamehameha, and quoted by David Malo, has it, I think historically impossible.”' },
        { source: 'mitchell-1988', locator: 'p. 14', type: 'scholarly-interpretation', stance: 'context', layer: 'editor',
          says: '“The secular rule from Pili to Liliuokalani, 926 years.”' },
        { source: 'kamakau-ruling-chiefs', locator: '—', type: 'unresolved', stance: 'context', layer: 'editor',
          says: 'Not yet consulted. Needed to trace the Pili → Kamehameha I chain properly.' }
      ] },
    { id: 'ai-noa-date', status: 'unresolved',
      question: 'When was the ʻai kapu ended (the ʻAi Noa)?',
      summary: 'Malo gives 3 or 4 October 1819 at Kailua. Fornander says the tabus were abrogated in 1820, in the context of Wahaʻula’s destruction. Other histories give November 1819, which was not verified this release. Ending the state kapu did not end Hawaiian spirituality or ancestral knowledge.',
      evidence: [
        { source: 'malo-emerson-1903', locator: 'ch. XI §10, p. 52', type: 'historical-testimony', stance: 'supports', layer: 'author',
          says: 'Abolished “by Kamehameha II, known as Liholiho, at Kailua, Hawaii, on the third or fourth day of October, 1819.”' },
        { source: 'fornander-1880', locator: 'vol. II p. 35', type: 'scholarly-interpretation', stance: 'alternative', layer: 'editor',
          says: 'Wahaʻula “was the very last Heiau that was destroyed after the tabus were abrogated by Kamehameha II. in 1820.”' }
      ] },
    { id: 'settlement-chronology', status: 'contested',
      question: 'When were the Society Islands and Hawaiʻi first settled?',
      summary: 'Two recent models differ. They are shown side by side, not averaged.',
      evidence: [
        { source: 'wilmshurst-2011', locator: 'abstract', type: 'archaeological', stance: 'alternative', layer: 'editor', says: 'Society Islands c. AD 1025–1120; Hawaiʻi and the rest of remote East Polynesia c. AD 1190–1290.' },
        { source: 'athens-2014', locator: 'abstract', type: 'archaeological', stance: 'alternative', layer: 'editor', says: 'Hawaiʻi c. AD 940–1130 (95%); most probably AD 1000–1100.' },
        { source: 'kawaharada-1999', locator: '“The End of Voyaging to Hawai‘i”', type: 'scholarly-interpretation', stance: 'context', layer: 'editor', says: 'Voyaging to Hawaiʻi had ceased for over 400 years by contact, “perhaps the last voyager being Pa‘ao or Mo‘ikeha in the 14th century.”' }
      ] }
  ];
  window.LKP_EVIDENCE_CLAIMS = (window.LKP_EVIDENCE_CLAIMS || []).concat(C.map(function (c) {
    c.review = REVIEW;
    c.revisions = [{ date: '2026-12-09', note: 'Created from directly verified passages.' }];
    return c;
  }));
})();
