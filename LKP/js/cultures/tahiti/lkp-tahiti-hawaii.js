/* Tahiti — Module 4: Hawaiʻi & the Society Islands
   The long-form canonical lesson 'pol-paao-pili' is added to this module as a
   portal by lkp-data.js (defined once in LKP/js/shared/lkp-lesson-paao-pili.js). */
(function () {
  var T = window._LKP_TAHITI; if (!T) return;
  T.mod('tahiti-hawaii').lessons.push(
    {
      id: 'th-havaii-hawaii', num: 'TH·09', readTime: '15 min',
      title: 'Havaiʻi and Hawaiʻi — Names, Kahiki and Ancestral Connection',
      sources: [T.HENRY, { ref: 'malo-emerson-1903', at: 'ch. IV', label: 'Davida Malo, Hawaiian Antiquities, trans. N. B. Emerson (1903), ch. IV', url: 'https://archive.org/details/hawaiianantiquit00malorich', sourceType: 'primary text', sourceConfidence: 'passage verified' }],
      connections: [{ cultureId: 'kanaka', lessonId: 'pol-paao-pili', axis: 'Genealogy', label: 'Pāʻao & Pilikaʻaiea' }, { cultureId: 'maori', lessonId: 'mi-whakapapa', axis: 'Genealogy', label: 'Whakapapa' }],
      kidVersion: {
        summary: 'The island of Raʻiatea was once called Havaiʻi, a name very close to Hawaiʻi. Old Hawaiian chants talk about a faraway homeland called Kahiki. Families on both sides remember voyages between them.',
        bigIdeas: ['Island names travelled with voyagers.', 'Kahiki can mean Tahiti, distant lands, or even the horizon.', 'Historians compare stories carefully before deciding.'],
        vocabulary: [{ term: 'Havaiʻi', meaning: 'Old name of Raʻiatea.' }, { term: 'Kahiki', meaning: 'Distant lands to the south; also the horizon.' }],
        activity: 'Find Raʻiatea and Hawaiʻi on a map and measure the distance between them.',
        reflection: ['Why might people name a new home after an old one?']
      },
      content: `
<p class="lead">Henry records that Raʻiatea was anciently <strong>Havaiʻi</strong>, Tahaʻa was <strong>ʻUporu</strong>, and Porapora was <strong>Vavau</strong>. Hawaiian chant and legend, as Malo lists them, also remember <em>Upolu</em>, <em>Wawau</em> and <em>Polapola</em> among the names of distant lands. Malo himself asks: “Perhaps these names belong to lands in Tahiti. Where, indeed, are they?”</p>

<h4>Kahiki Is More Than One Place</h4>
<p>In Malo’s Hawaiian, <strong>Kahiki</strong> means Tahiti and lands near it. Through the sky-names <em>Kahikimoe</em> and <em>Kahikikū</em> it also means the horizon and the vaults of heaven (Chun’s translation). Names such as ʻUporu were also reused: Henry gives ʻUporu both as Tahaʻa and as a district of Tahiti. So a name in a chant cannot be pinned to one modern map point without further evidence.</p>

<div data-lkp-widget="evidence" data-claim="paao-homeland"></div>

<h4>Two Readings of the Same Names</h4>
<p>Fornander (1880) read <em>Upolu</em> and <em>Wawau</em> as Sāmoa and Tonga. Mitchell (1988) argued that they are the ancient Society Islands names Henry records. Both readings are shown here side by side. The lesson on Pāʻao and Pilikaʻaiea follows where each reading leads.</p>

<reflect>
What evidence would you need to match a chant’s place name to a real island?
Why might Hawaiians keep the names of homelands they no longer visited?
</reflect>`
    },
    {
      id: 'th-ao-api', num: 'TH·10', readTime: '12 min',
      title: 'Te Ao Āpī — Continuity, Colonization and Living Tahitian Culture',
      sources: [T.HENRY],
      connections: [{ cultureId: 'kanaka', lessonId: 'km-olelo', axis: 'Language', label: 'Language revitalization' }],
      kidVersion: {
        summary: 'Tahiti went through hard changes when foreign powers arrived. Today Tahitian people keep their language, dance, voyaging and marae alive, and teach them to new generations.',
        bigIdeas: ['Culture can survive hard times.', 'Language, dance and voyaging keep knowledge alive.', 'Young people are part of keeping culture strong.'],
        vocabulary: [{ term: 'Māʻohi', meaning: 'Indigenous people of French Polynesia.' }, { term: 'Heiva', meaning: 'A season of festivals, dance and competition.' }],
        activity: 'Learn one Tahitian greeting: ʻIa ora na (hello).',
        reflection: ['What helps a culture continue when outsiders try to change it?']
      },
      content: `
<p class="lead">Society Islands history after European contact includes missionary conversion from the 1790s, the Pōmare kingdom, French annexation, and decades of French nuclear testing in the Tuamotu (1966–1996). Through all of it, <strong>Māʻohi</strong> people carried language, genealogy, dance, voyaging and marae forward.</p>

<h4>Knowledge Did Not End With Change</h4>
<p>The recording of the creation chant in 1822, by Porapora counsellors and priests after conversion, shows how knowledge was held and passed on even as institutions changed. The same pattern appears in Hawaiʻi after the ʻAi Noa of 1819. The end of a state religion is not the end of ancestral knowledge.</p>

<h4>Living Practice</h4>
<p>Today the reo is taught and promoted, the annual Heiva celebrates dance and song, voyaging canoes again cross between Tahiti and Hawaiʻi, and Taputapuātea is cared for as a World Heritage cultural landscape. This lesson is a starting point. Contemporary Tahitian voices should lead its future expansion.</p>

<callout type="gold">Editorial note: this lesson needs contemporary Māʻohi authors and community review before it is extended. Gaps are marked here rather than filled with outside summaries.</callout>

<reflect>
How do language, dance and voyaging work as archives?
Who should decide how a living culture is represented on a learning platform?
</reflect>`
    }
  );
})();
