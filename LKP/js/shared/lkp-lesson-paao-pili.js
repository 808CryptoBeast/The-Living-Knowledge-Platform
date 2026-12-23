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

<h3>Where did Pāʻao and Pilikaʻaiea originate?</h3>
<p>The most comprehensive explanation in the records examined places Pāʻao in Porapora (Bora Bora) and Pilikaʻaiea in the chiefly network of Huahine. Rudolph Leikaimana Mitchell’s case begins with Hawaiian accounts of a priest and a chief from Kahiki. It gains specificity from the genealogy of a recorded Porapora household whose marriages connect both islands. That combination gives the Society Islands interpretation greater explanatory reach than the Samoan reading of the place names.</p>
<h3>Rudolph Leikaimana Mitchell’s research</h3>
<p>Mitchell described eleven years of work in <em>Ka Wai Ola O OHA</em> (<src ref="mitchell-1988" at="printed p. 14">January 1988, printed p. 14</src>). His 1978 Hewahewa manuscript, <em>From God to God</em>, grew out of archival and genealogical research. He set aside discoveries about Pāʻao for a separate project begun in 1986 and completed in July 1987. The published article traces chiefly marriages, compares name traditions across islands, and tests the resulting reconstruction against regalia and temple-foundation customs. The archival record identifies the earlier manuscript, and the newspaper summarizes the later study. The full manuscripts remain outside the evidence examined here.</p>
<div data-lkp-widget="paao-explorer"></div>
<p>Follow the Platt genealogy in <src ref="henry-1928" at="pp. 262–264">Henry, pp. 262–264</src>, from Te-fatu and Te-ʻura through the Porapora chiefly house. Te-roro-ai-na of Raʻiātea joins that line in the household of Teriʻi-taumi-hau. Their children include Pāʻao’s proposed father and Rereao. Henry records the household relationships. Mitchell reads the succession separately, with Rereao taking power after her brother and subsequently giving way to her nephew, Pāʻao’s elder brother. Mitchell places the departure during her rule. The succession gives that proposal a political setting, while the records examined leave the motive unresolved.</p>
<h3>Hawaiʻi Before Pāʻao</h3>
<p>Hawaiian genealogy reaches back through <strong>Wākea</strong> and <strong>Papa</strong>, their daughter <strong>Hoʻohōkūkalani</strong>, and the lines that follow. Malo is cautious about this deep past. He notes that the genealogies do not say who first came to Hawaiʻi, or when, or in what canoes (<src ref="malo-emerson-1903" at="ch. IV §3">ch. IV §3</src>).</p>
<p>Several institutions are traced by Malo to the Wākea era, not to Pāʻao. Tradition credits Wākea with the four monthly kapu periods and with kapu on certain foods for women (<src ref="malo-emerson-1903" at="ch. LIX §18">ch. LIX §18</src>). Malo also says plainly that the author of the eating kapu “has not been stated”, that it was “no doubt a very ancient practice”, and that it may have come after Wākea (<src ref="malo-emerson-1903" at="ch. XI §7">ch. XI §7</src>). So the sources read here do not support a picture of an egalitarian, kapu-free Hawaiʻi that Pāʻao overturned. They also do not support treating every later institution as ancient and unchanged.</p>
<p>There is also the question of what people honored before Pāʻao. My own reading is that our ancestors held to one source before his time, and that figures like Kāne and Kanaloa may first have been people of great knowledge whom later generations raised up as gods, the way people so often do with those who know more than everyone around them. I hold that as a reading, not a settled fact. But the chant gives it more room than people usually allow. In <a href="#km-wa-08">Wā ʻEwalu</a> four lines run together: <em>“Hanau Laʻilaʻi he wahine, Hanau Kiʻi he kane, Hanau Kane he akua, Hanau o Kanaloa,”</em> a woman, a man, Kāne, Kanaloa, born from the same night (<src ref="beckwith-1951" at="lines 612–615">Beckwith, lines 612–615</src>). “A god” is Beckwith’s English for <em>akua</em>. And the Kāne who follows does very human things. He lives with Laʻilaʻi, grows jealous of the first-born, sulks and keeps silent, and is pelted with stones (<src ref="beckwith-1951" at="lines 661–699">lines 661–699</src>). Whatever <em>akua</em> meant, the chant keeps Kāne inside the family with the first people, not above it.</p>
<p>Other readings sit beside that one. Many Kānaka, then and now, hold Kāne, Kū, Lono and Kanaloa as akua in the full sense. The accounts of a single creator, Kāne, come mainly from Kepelino and from the Kumuhonua traditions Fornander recorded, which some scholars, Beckwith among them, think were shaped by missionary teaching, since they were written down after Christianity arrived. Those accounts have not yet been read for this platform. Egypt has a clear case of the movement my reading describes: Imhotep, a real architect and minister, was remembered for two thousand years as a wise man and was later worshipped as a god (see <a href="#ke-ptah">Ptah, Thoth &amp; the Memphite Theology</a>).</p>
<p>Archaeology gives the frame. Model-based estimates for the first settlement of Hawaiʻi range from about AD 940–1130 (Athens et al. 2014) to about AD 1190–1290 (Wilmshurst et al. 2011). The centuries after settlement saw population growth and new political forms. Kirch’s work on that period has not yet been consulted for this release.</p>

<div data-lkp-widget="timeline"></div>

<h3>Reexamining the Samoan-Origin Theory</h3>
<p>Read the Hawaiian testimony separately from the geographical identifications printed around it. In chapter IV, Malo recounts a voyage from Kahiki and the recruitment of Pili. Emerson supplies the English translation and editorial notes. Fornander’s volume II, pp. 33–35, reports variants attributed to Malo and Kamakau and interprets the names through a western Polynesian geography. A reported name in a moʻolelo and an editor’s decision about its modern location carry different kinds of evidence.</p>
<table><thead><tr><th>Historical name</th><th>Society Islands reading</th><th>What it establishes</th></tr></thead><tbody>
<tr><td>Wawau / Vavau</td><td>Porapora (Bora Bora)</td><td><src ref="henry-1928" at="p. 102">Henry, p. 102</src>, records Vavau as Porapora’s old name. Similar forms occur elsewhere in Polynesia.</td></tr>
<tr><td>ʻUpolu / ʻUporu</td><td>Tahaʻa</td><td><src ref="henry-1928" at="p. 98">Henry, p. 98</src>, records Uporu. This is a viable eastern reading alongside ʻUpolu in Sāmoa.</td></tr>
<tr><td>Havaiʻi</td><td>Raʻiātea</td><td><src ref="henry-1928" at="p. 95">Henry, p. 95</src>, records the old name. Its resemblance to Savaiʻi has limited value for identifying a person’s homeland.</td></tr>
<tr><td>Kahiki</td><td>Tahiti or a wider ancestral region, depending on context</td><td>The Hawaiian term needs the surrounding voyage account to narrow its meaning.</td></tr>
<tr><td>Porapora / Polapola</td><td>Bora Bora</td><td>These forms lead to the island where the Platt genealogy places Paao’s family.</td></tr>
</tbody></table>
<p>George Turner records an ʻUpolu tradition of Pili whose travels and descendants explain Samoan political geography. Samoan accounts of Pili and his heirs merit comparison in their own right. The examples examined here supply a namesake and an important chiefly tradition. They supply no equivalent of the Porapora household with Paao, his elder brother, Rereao, her Huahine husbands and their children. A systematic comparison with additional Samoan gafa, including Krämer’s pedigrees and living family traditions, remains open.</p>
<p>In Turner’s chapter XXI, the Samoan Pili is the child of Tangaloa and Sinaleana. He travels through Manuʻa, Tutuila and Savaiʻi, marries the daughter of a chief of Aʻana and assigns land and responsibilities to Tua, Ana, Tuamasanga and Tolufale. This is a coherent family and migration account with its own geography. Its recorded parents, marriage and children differ from both Henry’s Piri-raʻau household and the Hawaiian voyage account. Chapter XX also preserves a Samoan tradition about a woman named Vavau. That detail illustrates how widely related names could circulate.</p>
<p>I’uogafa Tuagalu’s study of Samoan gafa (2023, pp. 77–80) gives the western comparison more depth. In one account, Pili accompanies his sister toward Fiji and is rescued by his own brothers. In another he holds titles in Manuʻa and Tutuila and marries into the Tui Aʻana family. Tuagalu also notes that the Lu and Pili pedigree cited from Krämer treats Piliaʻau as Pilipaʻū’s son, while a narrative gives those names to the same traveller. These sources supply siblings, marriages, voyaging and titles to compare. The particular combination of relatives and voyage roles in Mitchell’s reconstruction does not appear in the passages examined. The result favors the Society Islands case within this comparison and leaves other Samoan gafa open for study.</p>
<p>Malo’s account (<src ref="malo-emerson-1903" at="ch. IV §8–12">ch. IV §8–12</src>) is brief. Pāʻao and <strong>Makua-kaumana</strong> voyaged “observing the stars as a compass”. Pāʻao stayed in Kohala and Makua-kaumana returned. When “the kings of Hawaii became degraded and corrupted (hewa)”, Pāʻao sailed to Tahiti “to fetch a king”. Chun’s translation of the same sentence reads “begun to live wrongly (i hewa ai)” and adds an editorial bracket: “[so to restore the blood lines]”.</p>
<p>Fornander (1880, vol. II pp. 33–35) reports two versions. In Malo’s, Pāʻao came from <em>Wawau</em> after quarrelling with his brother <strong>Lonopele</strong>. In Kamakau’s, he came from <em>ʻUpolu</em>, held lands at Wawau, and sailed with Pili, Pili’s wife Hinaauaku, his sister Nāmauʻuo-malaia and thirty-five others. Kawaharada, citing Kamakau, adds that the brothers each killed the other’s son. Fornander credits Pāʻao with first building <strong>Wahaʻula</strong> in Puna and then <strong>Moʻokini</strong> in Kohala.</p>

<div data-lkp-widget="evidence" data-claim="paao-homeland"></div>
<div data-lkp-widget="map" data-focus="porapora"></div>

<p><strong>Mitchell’s proposal.</strong> Rudolph Leikaimana Mitchell (Ka Wai Ola, January 1988) argued that Pāʻao was born on Porapora, whose ancient name was Vavau. He identified Pāʻao with the <em>Paao</em> of Henry’s Porapora genealogy, and Lonopele with Paao’s elder brother Te-iho-tu-mata-aroaro. Henry’s genealogy does contain that Paao and that brother. Henry does not link either of them to Hawaiʻi, and Mitchell admits that “why this name Lono Pele was given… is not known.” Mitchell’s spelling “Faʻao” does not appear in Henry.</p>

<div data-lkp-widget="genealogy" data-focus="th-paao" data-layers="henry-1928,mitchell-1988,malo-emerson-1903,fornander-1880"></div>

<h3>Two Islands, One Interconnected Genealogical History</h3>
<p>The Porapora record places Paao and Te-iho-tu-mata-aroaro in one sibling pair, and Piri-raʻau and Hua-tere in another. Rereao connects them through her birth family and her marriages. Mitchell proposes that the Hawaiian voyage preserves members of this same network. The strongest part of the argument is that the proposed priest, ruling chief and travelling relatives already belong to a single connected family before any Hawaiian identifications are applied. Each proposed identity still needs its own test.</p>
<table><thead><tr><th>Society Islands record</th><th>Mitchell’s Hawaiian correspondence</th><th>What to compare</th></tr></thead><tbody>
<tr><td>Paao, younger son of Te-iho-tu-mata-nevaneva and Te-puʻe-tua</td><td>Pāʻao, voyager and kahuna</td><td>Henry’s genealogy and Vavau geography fit the Wawau strand reported by Fornander. Mitchell’s Faʻao spelling needs independent attestation.</td></tr>
<tr><td>Te-iho-tu-mata-aroaro, Paao’s elder brother</td><td>Lonopele, Pāʻao’s brother</td><td>The sibling relationship fits. The different names and the traditional quarrel remain unexplained by Henry.</td></tr>
<tr><td>Piri-raʻau, brother of Hua-tere and Rereao’s third husband</td><td>Pilikaʻaiea, recruited from Kahiki</td><td>Piri/Pili and the Huahine alliance are suggestive. Mitchell’s reading of Kaʻaiea as girdle and sovereignty is his interpretation.</td></tr>
<tr><td>Hua-tere, Rereao’s second husband</td><td>Huanuikalalailai</td><td>Mitchell links the father in Henry to the first named person in his printed Hewahewa line.</td></tr>
<tr><td>Tere-roa, child of Hua-tere and Rereao</td><td>Kuheailani</td><td>Fornander names Kuheailani as the brother of Maui Paumakua and the father of Hakalanileo. The sibling relationship has a parallel in Henry’s record.</td></tr>
<tr><td>Te-na-niʻa, child of Hua-tere and Rereao</td><td>Paumakua of Maui</td><td>Fornander names Huanuikalalailai as his father and distinguishes him from the Oʻahu Paumakua. The Oʻahu voyager’s traditions cannot establish the Maui chief’s route.</td></tr>
</tbody></table>
<p>Fornander’s 1880 account predates Mitchell and records the same father-and-two-sons pattern on the Hawaiian side. This makes the family comparison stronger. The published records still leave open whether the names on the two sides refer to the same people and whether the three travelled with Pāʻao.</p>
<h3>Pilikaʻaiea and Chiefly Authority</h3>
<p>Malo says Pili “became one in Hawaii’s line of kings”. His canoe, <em>Ka-nalo-a-mu-ia</em>, was escorted by schools of ʻōpelu and aku, which were therefore kapu (<src ref="malo-emerson-1903" at="ch. IV §11–12">ch. IV §11–12</src>). The traditions disagree about who Pili replaced. Emerson’s note and Fornander make him the successor of the deposed <strong>Kapawa</strong>. Malo’s own text places Pāʻao’s arrival under <strong>Lonokawai</strong>, “the sixteenth in that line… succeeding Kapawa”.</p>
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
<tr><td>Luakini and human sacrifice</td><td>Malo describes the luakini rite in detail without crediting it to Pāʻao (<src ref="malo-emerson-1903" at="ch. XXXVII">ch. XXXVII</src>). Fornander links a quadrangular heiau form to “the religious regime introduced by Paao”.</td><td>Unresolved</td></tr>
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
<p>Malo’s chapter “Eating Under the Kapu System” (<src ref="malo-emerson-1903" at="ch. XI">ch. XI</src>) describes daily life under the kapu. A husband prepared two ovens, one for himself and one for his wife. Men ate in the <em>mua</em>, which women could not enter, and women in the <em>hale ʻaina</em>. Pork, bananas, coconuts and certain fish, including the red kumu used in sacrifice, were forbidden to women. Discovered violations were punished by death (§11–13). Malo also notes that the burden “bore equally on men and women”, and that the shared sleeping house, <em>hale noa</em>, was where families lived together (§10, §14–15).</p>
<div data-lkp-widget="evidence" data-claim="ai-kapu-origin"></div>
<p><strong>Authority of aliʻi wahine.</strong> Kapu did not make high-ranking women powerless. Rank came through genealogy, so the restrictions of the eating kapu operated alongside women’s inherited rank. Malo records attendants called <em>ʻai noa</em>, who were permitted to eat with female chiefs (<src ref="malo-emerson-1903" at="ch. XI §18">ch. XI §18</src>), and deities worshipped by female chiefs (<src ref="malo-emerson-1903" at="ch. XXIII §17">ch. XXIII §17</src>). In 1819 the aliʻi wahine <strong>Kaʻahumanu</strong> joined Liholiho and Hewahewa in ending the kapu (<src ref="fornander-1880" at="vol. II p. 38">Fornander vol. II p. 38</src>). The role of <strong>Keōpūolani</strong>, Liholiho’s mother, is widely recounted but not yet verified in a source read for this release. Kameʻeleihiwa’s analysis of gender, rank and the ʻAi Noa (1992) is listed for future study.</p>

<h3>Part VI — Hawaiʻi and the Society Islands Compared</h3>
<p>Mitchell compares the red feather maro ʻura of Raʻiātea and the yellow maro tea of Porapora with Hawaiian chiefly feather regalia. In his reconstruction, the Society Islands garments marked investiture and carried associations with descent, islands, ceremonial grounds and ancestral gods. Hawaiian use of red and yellow makes the comparison worth pursuing. To test a specific transfer, compare who could confer and wear the regalia, which genealogies legitimized it, and what objects or rites accompanied installation.</p>
<p>Turner’s Samoan account associates authority with its own material signs, including an orator’s staff and fly whisk, and elsewhere a fine mat linked to the Lavasii title. These parallels place regalia, kinship and politics in a wider Polynesian setting. Mitchell’s more specific comparison concerns the particular pairing of feather insignia and temple-foundation traditions. The available comparison leaves the breadth of Samoan precedents open.</p>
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
<p>The installation of a chief from Kahiki and the priest’s later role in restoring Kalapana illustrate two ways religious authority could shape rule. A ruler’s genealogy supplied sacred rank, while ritual gave public force to that rank. In practice, constructing and maintaining heiau required labor and resources. Warfare and succession disputes increased the stakes of deciding who could call on those obligations. The surviving episodes support a long process of political consolidation. They leave the timing of individual changes in labor, warfare and ritual practice open.</p>
<div data-lkp-widget="evidence" data-claim="paao-one-or-many"></div>

<h3>Part VIII — Hewahewa and the ʻAi Noa of 1819</h3>
<p><strong>Hewahewa</strong> was the last kahuna nui. Fornander relates continuity of priestly office through Pāʻao’s family and records Hewahewa’s role alongside Liholiho and Kaʻahumanu in ending the kapu. Mitchell’s <em>Ko Umi O Kalani Puka Ana</em> traces genealogical descent through chiefly families, including Līloa, ʻUmi-a-Līloa and Keawenui-a-ʻUmi. A genealogy traces kinship. A succession history tracks who held office. The explorer identifies those relationships separately.</p>
<p>The newspaper prints 29 named entries, numbered 2–30. Its prose calls Huanuikalalailai number 1, while the table begins with him at number 2. Mitchell reports that entries 23–29 overlap with the Maui <em>Ko Piimauilani Puka Ana</em> branch, linking family lines of Kohala and Maui. The article leaves out the Maui sequence, spouses and collateral children. The manuscript would allow that overlap to be tested entry by entry.</p>
<p>Mitchell counts backward from Hewahewa’s death in 1837. At 30 years per interval, 29 intervals yield 967 and 30 intervals yield 937. His article gives about 936 for Pāʻao. Counting between the printed entries 2 and 30 gives 28 intervals and yields 997. For 30 intervals, assumptions of 25 and 20 years give 1087 and 1237 respectively. These are arithmetic scenarios anchored to a death date. Archaeological settlement ranges date a different event and help test whether a proposed migration date is plausible.</p>
<div data-lkp-widget="evidence" data-claim="ai-noa-date"></div>
<p>The ʻAi Noa ended the state kapu system and its luakini. It did not end Hawaiian spirituality, genealogy, chant, hula, healing or ancestral relationship with land and ocean. Those continued in families and were openly revitalized in later generations. Malo, Kamakau, ʻĪʻī and the many writers in the Hawaiian-language newspapers set down what they knew <em>after</em> 1819, and that knowledge is why this lesson can exist.</p>

<h3>Historical conclusion</h3>
<table><caption>Comparative evidence assessment</caption><thead><tr><th>Evidence</th><th>Society Islands</th><th>Sāmoa</th></tr></thead><tbody>
<tr><td>Documented place names</td><td>Henry records Vavau, Uporu and Havaiʻi within the Society Islands.</td><td>ʻUpolu and Savaiʻi are real western referents. Name recurrence leaves the voyage place open.</td></tr>
<tr><td>Recorded genealogy</td><td>Platt’s Porapora line and Mitchell’s published Kohala sequence can be examined directly.</td><td>Turner records Pili traditions. Tuagalu compares additional versions and discusses the Lu and Pili pedigree recorded by Krämer.</td></tr>
<tr><td>Family relationships</td><td>Henry records sibling pairs, Rereao’s marriages and the children linking Porapora to Huahine.</td><td>The accounts examined associate Pili with Samoan political descent. The same network of people has yet to be located there.</td></tr>
<tr><td>Historical testimony</td><td>Malo’s Kahiki account and Fornander’s reported Wawau variant are compatible with an eastern reading.</td><td>Fornander’s ʻUpolu identification depends on his reading of the names preserved in Hawaiian accounts.</td></tr>
<tr><td>Proposed identities</td><td>Mitchell offers six linked correspondences. The Hawaiian forms and relationships require individual corroboration.</td><td>The Samoan records have a namesake, brothers, chiefly marriages and voyages. The passages examined do not connect that network to Pāʻao or to Pili’s installation in Hawaiʻi.</td></tr>
<tr><td>Comparative institutions</td><td>Investiture, feather regalia and marae foundation traditions offer specific points of comparison.</td><td>Chiefly rank and ritual authority also structure Samoan traditions. A like-for-like study of investiture and temple traditions remains open.</td></tr>
<tr><td>Material and archaeological evidence</td><td>Moʻokini stones are reported. Their origin and ritual use remain unresolved.</td><td>No securely provenanced object tying either voyager to Sāmoa was identified in the material examined.</td></tr>
<tr><td>Chronology</td><td>Mitchell’s date depends on how genealogical entries and intervals are counted. Settlement estimates constrain a date.</td><td>The sources examined supply no independently dated Samoan departure for either voyager.</td></tr>
</tbody></table>
<p>The Society Islands interpretation explains more of the surviving record examined here. Porapora and Tahaʻa account for names that previously pointed historians west. Porapora and Huahine also supply a documented family network, giving Mitchell a way to explain why a priest, an invited chief and their associates might have travelled together. The Raʻiātea connections, chiefly investiture and marae traditions add political and religious context. The Hawaiian accounts preserve the voyage and installation of Pili, while the precise links between individual names remain Mitchell’s reconstruction. The next decisive evidence would be an independently transmitted account that identifies the same family relationships on both sides of the voyage.</p>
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
      title: 'Pāʻao and Pilikaʻaiea — From the Royal Houses of the Society Islands to the Transformation of Hawaiʻi',
      readTime: '45 min',
      mana: 30,
      evidenceClaims: ['ai-kapu-origin', 'paao-arrival-date', 'paao-homeland', 'pili-piri-raau', 'lonopele', 'huatere-line', 'luakini-sacrifice', 'puloulou', 'paao-one-or-many', 'paao-to-hewahewa', 'pili-descent', 'ai-noa-date'],
      get content() { return PARTS.join('\n'); },
      sources: [
        { ref: 'tuagalu-2023', label: 'I’uogafa Tuagalu, Tāla’iga o le gafa o le vā (2023), pp. 77–80', url: 'https://openrepository.aut.ac.nz/server/api/core/bitstreams/cc6d0ba3-5c65-4490-acf4-b8db987a4d29/content#page=81', sourceType: 'research', sourceConfidence: 'passage consulted' },
        { ref: 'turner-1884', label: 'George Turner, Samoa, A Hundred Years Ago and Long Before (1884), “Pili” tradition', url: 'https://www.gutenberg.org/ebooks/14224', sourceType: 'recorded tradition', sourceConfidence: 'passage consulted' },
        { ref: 'malo-emerson-1903', label: 'Davida Malo, Hawaiian Antiquities, trans. N. B. Emerson (1903), chs. IV, XI, XXXVII, LIX, LXII–LXV', url: 'https://archive.org/details/hawaiianantiquit00malorich', sourceType: 'primary text', sourceConfidence: 'passage verified' },
        { ref: 'malo-chun-2006', label: 'Davida Malo, Ka Moʻolelo Hawaiʻi, trans. M. N. Chun (2006), excerpt chs. 1–5', url: 'https://www.soest.hawaii.edu/earthsciences_archive/FACULTY/ROWLAND/GG104/Readings/Malo_Chun_2006.pdf', sourceType: 'primary text', sourceConfidence: 'passage verified' },
        { ref: 'mitchell-1988', label: 'R. L. Mitchell, “Historian Completes Paper on Kahuna Nui Paʻao,” Ka Wai Ola O OHA 5(1), Jan. 1988, p. 14', url: 'https://kawaiola.news/wp-content/uploads/2017/10/KA_WAI_OLA_198801.pdf#page=15', sourceType: 'research', sourceConfidence: 'passage verified' },
        { ref: 'mitchell-from-god-to-god', label: 'R. L. Mitchell, From God to God (manuscript, 1978): Charlot Papers, UH Mānoa, Box 36 Folder 13 (restricted)', url: 'https://archivesspace.library.manoa.hawaii.edu/repositories/4/top_containers/9308?page=1', sourceType: 'archive', sourceConfidence: 'record consulted' },
        { ref: 'fornander-1880', label: 'Abraham Fornander, An Account of the Polynesian Race, vol. II (1880), pp. 33–40, 62–63', url: 'https://archive.org/details/accountofpolynes02fornuoft', sourceType: 'research', sourceConfidence: 'passage verified' },
        { ref: 'henry-1928', label: 'Teuira Henry, Ancient Tahiti (1928), pp. 95, 98, 102 and 262–264', url: 'https://archive.org/details/30081001140304', sourceType: 'recorded genealogy', sourceConfidence: 'passage verified' },
        { ref: 'wilmshurst-2011', label: 'Wilmshurst et al., PNAS 108(5) (2011); Athens, Rieth & Dye, American Antiquity 79(1) (2014)', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3033267', sourceType: 'archaeological', sourceConfidence: 'abstract consulted' }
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
