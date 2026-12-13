/* Tahiti — Module 3: Ocean, Language & Land */
(function () {
  var T = window._LKP_TAHITI; if (!T) return;
  T.mod('tahiti-ocean').lessons.push(
    {
      id: 'th-voyaging', num: 'TH·06', readTime: '14 min',
      title: 'Vaʻa and the Star Path — Navigation from the Leeward Islands',
      sources: [T.HENRY, { ref: 'kawaharada-1999', label: 'D. Kawaharada, The Discovery and Settlement of Polynesia (1999; 2011 update)', url: 'https://archive.hokulea.com/ike/moolelo/discovery_and_settlement.html', sourceType: 'research', sourceConfidence: 'passage verified' }],
      connections: [
        { cultureId: 'kanaka', lessonId: 'km-starcompass', axis: 'Navigation', label: 'Hawaiian star compass' },
        { cultureId: 'kanaka', lessonId: 'km-hokuleaa', axis: 'Navigation', label: 'Hōkūleʻa' }
      ],
      kidVersion: {
        summary: 'Voyagers from the Society Islands sailed huge double canoes across the ocean. They read the stars, the waves, the wind and the birds to find islands far away.',
        bigIdeas: ['The ocean connected islands rather than separating them.', 'Navigators remembered star paths and swell patterns.', 'Hawaiian stories remember voyages to and from Kahiki.'],
        vocabulary: [{ term: 'Vaʻa', meaning: 'Canoe (Hawaiian waʻa, Māori waka).' }, { term: 'Kahiki', meaning: 'Hawaiian name for distant lands to the south, including Tahiti.' }],
        activity: 'Go outside at night with an adult and find one bright star. Watch where it rises over a week.',
        reflection: ['What would you need to remember to sail without a map?']
      },
      content: `
<p class="lead">Hawaiian traditions recorded in the nineteenth century remember a period of two-way voyaging with <strong>Kahiki</strong>. Pāʻao and Makua-kaumana sailed “observing the stars as a compass” (Malo). Kila departed from Kahoʻolawe’s western point, <em>Ke-ala-i-kahiki</em>, “the route to Tahiti”. Kawaharada (1999) notes that by European contact, voyaging to Hawaiʻi “had ceased for more than 400 years.”</p>

<div data-lkp-widget="map"></div>

<h4>Kinds of Evidence for a Voyage</h4>
<p>The map separates four kinds of route. <strong>Documented</strong> routes have participants’ written records. <strong>Oral tradition</strong> routes are remembered in moʻolelo, without a fixed course. <strong>Proposed</strong> routes are a researcher’s reconstruction of where a tradition went. <strong>Modern</strong> routes are experimental voyages such as Hōkūleʻa’s. Drawing a tradition as a confident line on a map can claim more than the tradition itself says.</p>

<callout type="bridge">Tahitian <em>vaʻa</em>, Hawaiian <em>waʻa</em>, Māori <em>waka</em>: one ancestral word carried by many canoes.</callout>

<reflect>
Why does it matter whether a route is documented, remembered, or reconstructed?
What does it mean to see the ocean as a road rather than a barrier?
</reflect>`
    },
    {
      id: 'th-reo', num: 'TH·07', readTime: '13 min',
      title: 'Te Reo Tahiti — Language Kinship Across Polynesia',
      sources: [T.HENRY],
      connections: [{ cultureId: 'kanaka', lessonId: 'km-olelo', axis: 'Language', label: 'ʻŌlelo Hawaiʻi' }],
      kidVersion: {
        summary: 'Tahitian, Hawaiian and Māori are related languages, like cousins. Many words sound alike because they grew from the same old language: tapu, kapu and tapu all mean sacred.',
        bigIdeas: ['Related languages change in regular ways.', 'Hawaiian often has k where Tahitian has t.', 'Similar words do not always mean exactly the same thing.'],
        vocabulary: [{ term: 'Reo', meaning: 'Language, voice.' }, { term: 'Ariʻi / Aliʻi / Ariki', meaning: 'Chief, in Tahitian, Hawaiian and Māori.' }],
        activity: 'Make a three-column chart with Hawaiian, Tahitian and Māori words for chief, sacred and canoe.',
        reflection: ['Why might cousins’ languages drift apart over time?']
      },
      content: `
<p class="lead">Tahitian, Hawaiian and Māori are close relatives within the Eastern Polynesian languages. Their kinship shows in <strong>regular sound correspondences</strong>, not in chance resemblance.</p>

<table>
<thead><tr><th>Hawaiian</th><th>Tahitian</th><th>Māori</th><th>Meaning field</th></tr></thead>
<tbody>
<tr><td>kapu</td><td>tapu</td><td>tapu</td><td>sacred restriction</td></tr>
<tr><td>aliʻi</td><td>ariʻi</td><td>ariki</td><td>chief</td></tr>
<tr><td>kahuna</td><td>tahuʻa</td><td>tohunga</td><td>expert, priest</td></tr>
<tr><td>waʻa</td><td>vaʻa</td><td>waka</td><td>canoe</td></tr>
<tr><td>Kanaloa</td><td>Taʻaroa</td><td>Tangaroa</td><td>a major atua</td></tr>
<tr><td>heiau</td><td>marae</td><td>marae</td><td>sacred place (different words)</td></tr>
</tbody>
</table>

<h4>Reading the Pattern</h4>
<p>Where Tahitian and Māori have <strong>t</strong>, Hawaiian usually has <strong>k</strong> (tapu → kapu). Where Māori keeps <strong>k</strong>, Tahitian and Hawaiian have a glottal stop (ariki → ariʻi / aliʻi). Where Tahitian has <strong>r</strong>, Hawaiian has <strong>l</strong>. These regular shifts are how linguists show that the words share an ancestor rather than having been borrowed.</p>

<h4>A Caution About Meaning</h4>
<p>Shared words can carry different meanings. Marae in Aotearoa is often a communal meeting ground. In the Society Islands it was a stone ceremonial complex. Hawaiʻi uses a different word, heiau, for its temples. Language kinship opens the comparison. It does not end it.</p>

<p>Today Tahitian is promoted by the Académie tahitienne (Fare Vānaʻa), founded in 1972, alongside schools, media and families working to keep it in daily use.</p>

<reflect>
How can a regular sound shift prove that words are related?
Why should we compare meanings carefully, even when the words look the same?
</reflect>`
    },
    {
      id: 'th-fenua', num: 'TH·08', readTime: '12 min',
      title: 'Fenua — Land, Lagoon and Ecological Knowledge',
      sources: [T.HENRY],
      connections: [{ cultureId: 'kanaka', lessonId: 'km-ahupuaa', axis: 'Ecology', label: 'Ahupuaʻa' }, { cultureId: 'maori', lessonId: 'mi-kaitiakitanga', axis: 'Ecology', label: 'Kaitiakitanga' }],
      kidVersion: {
        summary: 'People in the Society Islands lived from mountain to reef: breadfruit and taro on land, fish in the lagoon. They used rules called rāhui to let fish and plants recover.',
        bigIdeas: ['Land and sea were cared for together.', 'Resting a place helps life come back.', 'Each island has its own knowledge.'],
        vocabulary: [{ term: 'Fenua', meaning: 'Land; also placenta, as Hawaiian ʻāina and Māori whenua relate land to birth.' }, { term: 'Rāhui', meaning: 'A restriction that rests a place so it can recover.' }],
        activity: 'Choose a place near you and suggest one rule that would help it recover.',
        reflection: ['Why might resting a place be a form of respect?']
      },
      content: `
<p class="lead">High islands and lagoons shaped Society Islands life from summit to reef. Breadfruit (<em>ʻuru</em>), taro, coconut and banana were grown inland, and fish were taken in the lagoon and beyond the reef. Each district had its named mountains, rivers, assembly grounds and marae. Henry records many of these district by district.</p>

<h4>Rāhui</h4>
<p>A <strong>rāhui</strong> rested a resource or place under a restriction, often declared with chiefly or religious authority. Communities in French Polynesia have revived rāhui in recent decades as a form of marine stewardship grounded in ancestral practice. A detailed source record for modern rāhui is still to be added to the evidence registry.</p>

<callout type="bridge">Compare: the Hawaiian kapu on ʻōpelu and aku that Malo ties to Pili’s voyage (ch. IV §12), and Māori rāhui. Related tools for keeping relationship with living resources.</callout>

<reflect>
How does stewardship change when people and fish share genealogy?
</reflect>`
    }
  );
})();
