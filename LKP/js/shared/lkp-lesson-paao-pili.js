/* ═══════════════════════════════════════════════════════════════════════════
   SHARED CANONICAL LESSON — Pāʻao and Pilikaʻaiea
   File: LKP/js/shared/lkp-lesson-paao-pili.js

   Defined ONCE. lkp-data.js places the canonical record in Kānaka Maoli and
   portal records (same id) in Tahiti and The Bridge, so completion, Mana,
   reflections and badges are earned once only.
   Body text is assembled from PARTS so each part stays editable on its own.
═══════════════════════════════════════════════════════════════════════════ */
(function registerPaaoPiliLesson() {
  'use strict';

  var PARTS = [];

  PARTS.push(`
<p class="lead">Hawaiian tradition remembers a priest, <strong>Pāʻao</strong>, who came from Kahiki, judged the ruling chiefs of Hawaiʻi Island to have gone astray (<em>hewa</em>), and returned to bring a new chief, <strong>Pili Kaʻaiea</strong>. This lesson examines what the sources actually say about the two men and the changes linked to them, and where those sources disagree.</p>

<callout type="gold">How to read this lesson: every major claim is tied to an evidence card. <strong>Author</strong> layers are the words of knowledge holders such as Malo. <strong>Editor</strong> layers are translators, annotators and modern researchers. Sources marked “not yet consulted” support nothing here. Disagreements are left visible on purpose.</callout>

<h3>Part I — Hawaiʻi Before Pāʻao</h3>
<p>Hawaiian genealogy reaches back through <strong>Wākea</strong> and <strong>Papa</strong>, their daughter <strong>Hoʻohōkūkalani</strong>, and the lines that follow. Malo is cautious about this deep past. He notes that the genealogies do not say who first came to Hawaiʻi, or when, or in what canoes (ch. IV §3).</p>
<p>Several institutions are traced by Malo to the Wākea era, not to Pāʻao. Tradition credits Wākea with the four monthly kapu periods and with kapu on certain foods for women (ch. LIX §18). Malo also says plainly that the author of the eating kapu “has not been stated”, that it was “no doubt a very ancient practice”, and that it may have come after Wākea (ch. XI §7). So the sources read here do not support a picture of an egalitarian, kapu-free Hawaiʻi that Pāʻao overturned. They also do not support treating every later institution as ancient and unchanged.</p>
<p>Archaeology gives the frame. Model-based estimates for the first settlement of Hawaiʻi range from about AD 940–1130 (Athens et al. 2014) to about AD 1190–1290 (Wilmshurst et al. 2011). The centuries after settlement saw population growth and new political forms. Kirch’s work on that period has not yet been consulted for this release.</p>

<div data-lkp-widget="timeline"></div>

<h3>Part II — Pāʻao, His Origins and the Voyages From Kahiki</h3>
<p>Malo’s account (ch. IV §8–12) is brief. Pāʻao and <strong>Makua-kaumana</strong> voyaged “observing the stars as a compass”. Pāʻao stayed in Kohala and Makua-kaumana returned. When “the kings of Hawaii became degraded and corrupted (hewa)”, Pāʻao sailed to Tahiti “to fetch a king”. Chun’s translation of the same sentence reads “begun to live wrongly (i hewa ai)” and adds an editorial bracket: “[so to restore the blood lines]”.</p>
<p>Fornander (1880, vol. II pp. 33–35) reports two versions. In Malo’s, Pāʻao came from <em>Wawau</em> after quarrelling with his brother <strong>Lonopele</strong>. In Kamakau’s, he came from <em>ʻUpolu</em>, held lands at Wawau, and sailed with Pili, Pili’s wife Hinaauaku, his sister Nāmauʻuo-malaia and thirty-five others. Kawaharada, citing Kamakau, adds that the brothers each killed the other’s son. Fornander credits Pāʻao with first building <strong>Wahaʻula</strong> in Puna and then <strong>Moʻokini</strong> in Kohala.</p>

<div data-lkp-widget="evidence" data-claim="paao-homeland"></div>

<p><strong>Mitchell’s proposal.</strong> Rudolph Leikaimana Mitchell (Ka Wai Ola, January 1988) argued that Pāʻao was born on Porapora, whose ancient name was Vavau. He identified Pāʻao with the <em>Paao</em> of Henry’s Porapora genealogy, and Lonopele with Paao’s elder brother Te-iho-tu-mata-aroaro. Henry’s genealogy does contain that Paao and that brother. Henry does not link either of them to Hawaiʻi, and Mitchell admits that “why this name Lono Pele was given… is not known.” Mitchell’s spelling “Faʻao” does not appear in Henry.</p>

<div data-lkp-widget="genealogy" data-focus="th-paao" data-layers="henry-1928,mitchell-1988,malo-emerson-1903,fornander-1880"></div>

<h3>Part III — Pilikaʻaiea and Chiefly Authority</h3>
<p>Malo says Pili “became one in Hawaii’s line of kings”. His canoe, <em>Ka-nalo-a-mu-ia</em>, was escorted by schools of ʻōpelu and aku, which were therefore kapu (ch. IV §11–12). The traditions disagree about who Pili replaced. Emerson’s note and Fornander make him the successor of the deposed <strong>Kapawa</strong>. Malo’s own text places Pāʻao’s arrival under <strong>Lonokawai</strong>, “the sixteenth in that line… succeeding Kapawa”.</p>
<p>Mitchell proposes that Pili is <strong>Piri-raʻau</strong> of Huahine, the third husband of Rere-ao of Porapora in Henry’s genealogy. He reads the change to “Pili Kaʻaiea” as kaʻai (sash, girdle) + ʻea (sovereignty). He also proposes that Piri-raʻau’s brother Hua-tere and Hua-tere’s sons Tere-roa and Te-na-niʻa came too, and are remembered in Hawaiʻi as Huanuikalalailai, Kuheailani and Paumakua. All of these identifications are Mitchell’s research conclusions. No independent source read for this release confirms them.</p>

<div data-lkp-widget="evidence" data-claim="pili-piri-raau"></div>

<p><strong>Descent from Pili.</strong> Ruling families of Hawaiʻi Island traced descent from Pili, which made genealogy both political legitimacy and sacred rank. The exact chain is disputed. Fornander calls the court genealogy that Malo quoted (Pili → Koa → Ole → Kukohou) “historically impossible” and argues that generations are missing. The descent of Kamehameha I from the Pili line is widely taught, but this release has not yet verified the chain in Kamakau’s <em>Ruling Chiefs</em>, so the graph marks it as a gap.</p>
`);

  PARTS.push(`
<h3>Part IV — Transformations: New, Intensified, or Reorganized?</h3>
<p>Many later changes are linked to Pāʻao’s era. For each one, the useful question is whether the evidence shows a <em>new</em> practice, the <em>intensification</em> of an existing one, or the <em>reorganization</em> of an established tradition.</p>
<table>
<thead><tr><th>Institution</th><th>What the verified sources say</th><th>Reading</th></tr></thead>
<tbody>
<tr><td>Luakini and human sacrifice</td><td>Malo describes the luakini rite in detail without crediting it to Pāʻao (ch. XXXVII). Fornander links a quadrangular heiau form to “the religious regime introduced by Paao”.</td><td>Unresolved</td></tr>
<tr><td>Kū priesthood</td><td>Malo: Kū priests were “of the order of Kanalu… their first priestly ancestor”.</td><td>Alternative to a Pāʻao origin</td></tr>
<tr><td>Pūloʻuloʻu kapu markers</td><td>Fornander: “said to have been introduced by Paao”.</td><td>Single source</td></tr>
<tr><td>ʻAi kapu</td><td>Malo: author “not stated”, “very ancient”. Traditions credit Wākea or Luhau-kapawa.</td><td>Not attributed to Pāʻao</td></tr>
<tr><td>Chiefly girdles and colours</td><td>Mitchell compares Porapora’s yellow and Raʻiatea’s red girdles with Hawaiian featherwork.</td><td>Interpretation</td></tr>
<tr><td>Founding stones</td><td>Fornander found two large white stones at Moʻokini, “a riddle”. Mitchell reads them as consecrated founding stones.</td><td>Interpretation</td></tr>
</tbody>
</table>
<div data-lkp-widget="evidence" data-claim="luakini-sacrifice"></div>
<p>Valeri’s <em>Kingship and Sacrifice</em> (1985) and Kirch’s <em>How Chiefs Became Kings</em> (2010) are the standard modern studies of sacrifice, kapu and political consolidation. They are listed as <strong>not yet consulted</strong>. Until they are read, this lesson does not decide between new, intensified and reorganized.</p>

<h3>Part V — The ʻAi Kapu and the Separation of Men and Women</h3>
<p>Malo’s chapter “Eating Under the Kapu System” (ch. XI) describes daily life under the kapu. A husband prepared two ovens, one for himself and one for his wife. Men ate in the <em>mua</em>, which women could not enter, and women in the <em>hale ʻaina</em>. Pork, bananas, coconuts and certain fish, including the red kumu used in sacrifice, were forbidden to women. Discovered violations were punished by death (§11–13). Malo also notes that the burden “bore equally on men and women”, and that the shared sleeping house, <em>hale noa</em>, was where families lived together (§10, §14–15).</p>
<div data-lkp-widget="evidence" data-claim="ai-kapu-origin"></div>
<p><strong>Authority of aliʻi wahine.</strong> Kapu did not make high-ranking women powerless. Rank came through genealogy, so the restrictions of the eating kapu operated alongside women’s inherited rank. Malo records attendants called <em>ʻai noa</em>, who were permitted to eat with female chiefs (ch. XI §18), and deities worshipped by female chiefs (ch. XXIII §17). In 1819 the aliʻi wahine <strong>Kaʻahumanu</strong> joined Liholiho and Hewahewa in ending the kapu (Fornander vol. II p. 38). The role of <strong>Keōpūolani</strong>, Liholiho’s mother, is widely recounted but not yet verified in a source read for this release. Kameʻeleihiwa’s analysis of gender, rank and the ʻAi Noa (1992) is listed for future study.</p>

<h3>Part VI — Hawaiʻi and the Society Islands Compared</h3>
<table>
<thead><tr><th>Hawaiʻi</th><th>Society Islands</th><th>What the comparison can and cannot show</th></tr></thead>
<tbody>
<tr><td>heiau / luakini</td><td>marae</td><td>Different words. Both stone ceremonial complexes tied to chiefly rule.</td></tr>
<tr><td>kahuna</td><td>tahuʻa</td><td>Cognates: an inherited word, not proof of later transmission.</td></tr>
<tr><td>aliʻi</td><td>ariʻi</td><td>Cognates. Rank systems developed separately.</td></tr>
<tr><td>kapu</td><td>tapu</td><td>Cognates, shared Polynesian inheritance.</td></tr>
<tr><td>feather girdles (malo)</td><td>maro ʻura / maro tea</td><td>Similar sacred insignia. Mitchell argues for transmission; this is unproven.</td></tr>
<tr><td>Kanaloa</td><td>Taʻaroa</td><td>Cognate names with different roles.</td></tr>
</tbody>
</table>
<p>A related word or a similar practice can come from shared ancestry, later contact, or independent development. Only dated, sourced evidence of contact can show transmission. That evidence is exactly what the Pāʻao traditions appear to describe, and exactly what archaeology still needs to test.</p>

<h3>Part VII — Generations of Transformation</h3>
<p>The traditions do not describe one sudden change. Malo shows a priest called Paao still active as kings rise and fall: advising against the usurper Kamaiole, installing Kalapana, and counselling Laʻakapu (chs. LXII–LXV). Fornander speaks of “the head of the Paao family”. Later chiefs, Līloa and ʻUmi among them, built larger polities, and the process ended in Kamehameha I’s unification. Priests and rulers remained bound together throughout: the priest consecrated, the chief built and provided.</p>
<div data-lkp-widget="evidence" data-claim="paao-one-or-many"></div>

<h3>Part VIII — Hewahewa and the ʻAi Noa of 1819</h3>
<p><strong>Hewahewa</strong> was the last kahuna nui. Fornander writes that the priesthood “in the family of Paao” continued until Hewahewa “joined Liholiho… and Kaahumanu in abrogating the tabus”. Mitchell traced Hewahewa’s genealogy over 30 generations, but through chiefly names rather than a line of priests. His manuscript <em>From God to God</em> is reported in the archival catalogue to argue that the old religion fell for political, not spiritual, reasons.</p>
<div data-lkp-widget="evidence" data-claim="ai-noa-date"></div>
<p>The ʻAi Noa ended the state kapu system and its luakini. It did not end Hawaiian spirituality, genealogy, chant, hula, healing or ancestral relationship with land and ocean. Those continued in families and were openly revitalized in later generations. Malo, Kamakau, ʻĪʻī and the many writers in the Hawaiian-language newspapers set down what they knew <em>after</em> 1819, and that knowledge is why this lesson can exist.</p>

<reflect>
How did genealogy, religion and governance reinforce each other in the traditions of Pāʻao and Pili?
Which change attributed to Pāʻao has the strongest evidence, and which the weakest? Why?
Why might Malo, Fornander and Mitchell each tell this history differently?
What does it mean that two aliʻi wahine helped end the ʻai kapu?
</reflect>
`);

  window._LKP_PAAO_PARTS = PARTS;

  (window._LKP_SHARED_LESSONS = window._LKP_SHARED_LESSONS || []).push({
    home:    { cultureId: 'kanaka', moduleId: 'kanaka-moolelo', moduleTitle: 'Moʻolelo & Transformation', moduleEmoji: '📜',
               moduleDesc: 'Long-form, source-grounded study of Hawaiian historical transformation.' },
    portals: [
      { cultureId: 'tahiti', moduleId: 'tahiti-hawaii', position: 1, note: 'Shared with the Kānaka Maoli journey' },
      { cultureId: 'bridge', moduleId: 'bridge-polynesia', moduleTitle: 'Polynesian Relationships', moduleEmoji: '🌊',
        moduleDesc: 'Hawaiʻi, Tahiti and Aotearoa: shared inheritance, distinct histories.', note: 'Shared with the Kānaka Maoli journey' }
    ],
    lesson: {
      id: 'pol-paao-pili',
      num: 'PL·01',
      title: 'Pāʻao and Pilikaʻaiea — Genealogy, Religious Authority, and the Transformation of Hawaiʻi',
      readTime: '45 min',
      mana: 30,
      evidenceClaims: ['ai-kapu-origin', 'paao-arrival-date', 'paao-homeland', 'pili-piri-raau', 'lonopele', 'huatere-line', 'luakini-sacrifice', 'puloulou', 'paao-one-or-many', 'paao-to-hewahewa', 'pili-descent', 'ai-noa-date'],
      get content() { return PARTS.join('\n'); },
      sources: [
        { label: 'Davida Malo, Hawaiian Antiquities, trans. N. B. Emerson (1903), chs. IV, XI, XXXVII, LIX, LXII–LXV', url: 'https://archive.org/details/hawaiianantiquit00malorich', sourceType: 'primary text', sourceConfidence: 'passage verified' },
        { label: 'Davida Malo, Ka Moʻolelo Hawaiʻi, trans. M. N. Chun (2006), excerpt chs. 1–5', url: 'https://www.soest.hawaii.edu/earthsciences_archive/FACULTY/ROWLAND/GG104/Readings/Malo_Chun_2006.pdf', sourceType: 'primary text', sourceConfidence: 'passage verified' },
        { label: 'R. L. Mitchell, “Historian Completes Paper on Kahuna Nui Paʻao,” Ka Wai Ola O OHA 5(1), Jan. 1988, p. 14', url: 'https://kawaiola.news/wp-content/uploads/2017/10/KA_WAI_OLA_198801.pdf#page=15', sourceType: 'research', sourceConfidence: 'passage verified' },
        { label: 'R. L. Mitchell, From God to God (manuscript, 1978): Charlot Papers, UH Mānoa, Box 36 Folder 13 (restricted)', url: 'https://archivesspace.library.manoa.hawaii.edu/repositories/4/top_containers/9308?page=1', sourceType: 'archive', sourceConfidence: 'record consulted' },
        { label: 'Abraham Fornander, An Account of the Polynesian Race, vol. II (1880), pp. 33–40, 62–63', url: 'https://archive.org/details/accountofpolynes02fornuoft', sourceType: 'research', sourceConfidence: 'passage verified' },
        { label: 'Teuira Henry, Ancient Tahiti (1928), pp. 95–122, 263–264', url: 'https://archive.org/details/30081001140304', sourceType: 'recorded genealogy', sourceConfidence: 'passage verified' },
        { label: 'Wilmshurst et al., PNAS 108(5) (2011); Athens, Rieth & Dye, American Antiquity 79(1) (2014)', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3033267', sourceType: 'archaeological', sourceConfidence: 'abstract consulted' }
      ],
      connections: [
        { cultureId: 'tahiti', lessonId: 'th-papa-tupuna', axis: 'Genealogy', label: 'House of Marô-te-tini' },
        { cultureId: 'tahiti', lessonId: 'th-taputapuatea', axis: 'Architecture', label: 'Marae and heiau' },
        { cultureId: 'tahiti', lessonId: 'th-havaii-hawaii', axis: 'Bridge', label: 'Havaiʻi and Hawaiʻi' },
        { cultureId: 'kanaka', lessonId: 'km-wakea', axis: 'Genealogy', label: 'Wākea & Papa' },
        { cultureId: 'maori', lessonId: 'mi-whakapapa', axis: 'Genealogy', label: 'Whakapapa' }
      ],
      kidVersion: {
        summary: 'Hawaiian stories tell of a priest named Pāʻao who sailed from a faraway land called Kahiki. He brought a new chief, Pili, to lead Hawaiʻi Island. Historians still study where they came from and what changed after they arrived, and they don’t all agree. That’s part of the learning.',
        bigIdeas: ['Pāʻao and Pili are remembered as voyagers from Kahiki.', 'Some rules and temples changed over time in Hawaiʻi.', 'Historians compare many sources, and sometimes they disagree.', 'In 1819 the old eating rules ended, but Hawaiian culture continued.'],
        vocabulary: [{ term: 'Kahuna', meaning: 'Expert or priest.' }, { term: 'Aliʻi', meaning: 'Chief.' }, { term: 'Kapu', meaning: 'Sacred rule or restriction.' }, { term: 'Heiau', meaning: 'Temple.' }],
        activity: 'Pick one question about Pāʻao (where he came from, or when) and write down two different answers historians give.',
        reflection: ['Why might two historians tell the same story differently?', 'What stays the same in a culture even when rules change?']
      }
    }
  });
})();
