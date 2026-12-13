/* Tahiti — Module 2: Ariʻi, Marae, Tapu & Mana */
(function () {
  var T = window._LKP_TAHITI; if (!T) return;
  var UNESCO = { ref: 'unesco-taputapuatea', label: 'UNESCO World Heritage: Taputapuātea (2017)', url: 'https://whc.unesco.org/en/list/1529', sourceType: 'reference', sourceConfidence: 'record consulted' };
  T.mod('tahiti-authority').lessons.push(
    {
      id: 'th-arii', num: 'TH·03', readTime: '15 min',
      title: 'Ariʻi — Rank, Girdles of Feathers and the Authority to Rule',
      sources: [T.HENRY],
      connections: [{ cultureId: 'kanaka', lessonId: 'pol-paao-pili', axis: 'Governance', label: 'Aliʻi, kahuna and Pili' }],
      kidVersion: {
        summary: 'Ariʻi were high chiefs. When a new ariʻi was made ruler, they were wrapped in a sacred girdle of red or yellow feathers at a marae. Everyone could see that this person now carried the family’s responsibility.',
        bigIdeas: ['Ariʻi rank came from ancestors.', 'Feather girdles were signs of sacred authority.', 'Leaders were expected to care for land and people.'],
        vocabulary: [{ term: 'Ariʻi', meaning: 'High chief.' }, { term: 'Maro ʻura', meaning: 'Red feather girdle of the highest chiefs.' }],
        activity: 'Design a symbol that shows a leader’s duty to others, not just their power.',
        reflection: ['Should leaders be chosen by family, by people, or by both?']
      },
      content: `
<p class="lead">Society Islands authority was genealogical. Rank was inherited, displayed and made sacred at the marae. The strongest visible sign of that authority was a feather girdle. Henry describes the <strong>maro ʻura</strong>, the red-feather girdle of the kings of ʻŌpoa on Raʻiatea, and an investiture in which the chief was raised onto the stone pillar <em>Te-papa-tea-ia-ruʻea</em> at Taputapuātea.</p>

<h4>Red and Yellow</h4>
<p>Henry’s genealogies include titles such as <em>Te-ariʻi-maro-tea</em>, the “yellow-girdled sovereign”. Rudolph Mitchell argued in 1988 that Porapora invested its rulers with a yellow girdle (<em>maro tea</em>) and Raʻiatea with red (<em>maro ʻura</em>). He linked these colours to the red and yellow feather work of Hawaiian aliʻi. That comparison is his interpretation and should be weighed against fuller studies of Hawaiian featherwork.</p>

<h4>A Layered Society</h4>
<p>Studies of the Society Islands commonly describe a hierarchy of <strong>ariʻi</strong> (chiefly families), <strong>raʻatira</strong> (landholding gentry) and <strong>manahune</strong> (commoners), with ranks varying from island to island. Douglas Oliver’s <em>Ancient Tahitian Society</em> (1974) is the standard detailed study. It has not yet been consulted for this release, so this summary stays deliberately general.</p>

<callout type="bridge">Compare with care: Tahitian <strong>ariʻi</strong>, Hawaiian <strong>aliʻi</strong> and Māori <strong>ariki</strong> descend from one ancestral word. Shared vocabulary shows shared inheritance. Each society then developed its own forms of rank and rule.</callout>

<reflect>
Why might authority need to be made visible through sacred objects?
What does it mean if leadership is inherited but must still be ritually confirmed?
</reflect>`
    },
    {
      id: 'th-taputapuatea', num: 'TH·04', readTime: '17 min',
      title: 'Taputapuātea — The Marae at ʻŌpoa and Sacred Architecture',
      sources: [T.HENRY, UNESCO],
      connections: [{ cultureId: 'kanaka', lessonId: 'pol-paao-pili', axis: 'Architecture', label: 'Heiau and marae compared' }],
      kidVersion: {
        summary: 'Taputapuātea on the island of Raʻiatea is one of the most famous sacred places in Polynesia. Voyagers came from many islands. Today it is a World Heritage site that people protect.',
        bigIdeas: ['A marae is a sacred stone place for ceremony and community.', 'Many marae were connected to older marae.', 'Sacred places deserve respect when we visit or study them.'],
        vocabulary: [{ term: 'Marae', meaning: 'Sacred stone place.' }, { term: 'Raʻiatea', meaning: 'An island once called Havaiʻi.' }],
        activity: 'Write three rules for how a visitor should behave at a sacred place.',
        reflection: ['Why might people travel far to visit one sacred place?']
      },
      content: `
<p class="lead">Henry calls Taputapuātea at ʻŌpoa, on the south-east of Raʻiatea (anciently <em>Havaiʻi</em>), “the most ancient of all royal marae in the Society group… resorted to by many people of eastern Polynesia as the seat of knowledge and religion.” UNESCO inscribed Taputapuātea as a cultural landscape in 2017.</p>

<div data-lkp-widget="map" data-focus="taputapuatea"></div>

<h4>What the Sources Describe</h4>
<p>Henry describes Taputapuātea as consecrated to the god ʻOro, with a coral-slab landing marae, <em>Tauraʻa-a-tapu</em>, where offerings from abroad were received. Voyaging canoes entered through the sacred reef passage <em>Te-ava-moa</em>. His account draws on information given in 1833 and on Mrs. John Platt of Uturoa.</p>

<h4>Marae From Marae</h4>
<p>Mitchell (1988) summarises a widely reported practice: new marae were founded with a consecrated stone taken from an older one, so that a family’s sacred line continued in a new place. He goes on to suggest that Pāʻao and Pili brought such stones to Hawaiʻi. That suggestion is his. It rests on Fornander’s account of two large white stones found at Moʻokini, which Fornander himself could only call “a riddle”.</p>

<callout type="gold">Sacred-site protocol: this platform does not render 3D interiors or ritual layouts of Taputapuātea, Moʻokini or other active sacred sites. Reconstructions need consent from the communities who care for these places. Henry’s word “Moloch worship” reflects missionary-era judgement, not a neutral description.</callout>

<reflect>
What responsibilities come with describing a sacred place to strangers?
How do “daughter” marae carry relationship across ocean distance?
</reflect>`
    },
    {
      id: 'th-tapu-mana', num: 'TH·05', readTime: '15 min',
      title: 'Tapu, Mana and the Tahuʻa — Religious Authority',
      sources: [T.HENRY],
      connections: [{ cultureId: 'kanaka', lessonId: 'pol-paao-pili', axis: 'Religion', label: 'Kapu, kahuna and the luakini' }],
      kidVersion: {
        summary: 'Tapu means something is sacred or set apart and must be treated with care. Mana is spiritual power and authority. Tahuʻa were experts and priests who knew the right ways to act.',
        bigIdeas: ['Tapu protected sacred people, places and times.', 'Mana could grow or be lost through how people acted.', 'Experts called tahuʻa held special knowledge.'],
        vocabulary: [{ term: 'Tapu', meaning: 'Sacred, set apart.' }, { term: 'Mana', meaning: 'Spiritual power, authority.' }, { term: 'Tahuʻa', meaning: 'Expert or priest.' }],
        activity: 'List something in your life that is “set apart” and treated with special care.',
        reflection: ['How is respect different from fear?']
      },
      content: `
<p class="lead">In the Society Islands, as in Hawaiʻi and Aotearoa, <strong>tapu</strong> marked people, places, times and things as sacred and restricted. <strong>Mana</strong> named effective, often inherited, power and authority. <strong>Tahuʻa</strong> were specialists, from canoe builders to high priests. Henry lists many priestly offices, including the <em>tahuʻa-pure</em> (prayer priests) and the binders of sacred sennit.</p>

<h4>Religion and Rule</h4>
<p>Chiefly rule and marae ritual were bound together. Investiture, war, and offerings including human sacrifice took place at marae. The sacrifices are documented by Henry and by eyewitness accounts from Cook’s voyages. Henry also records a tradition that a living man was placed beneath each corner of the investiture pillar at Taputapuātea. This lesson presents these practices as part of the historical record. It does not use them to sensationalise or condemn a whole civilisation.</p>

<h4>Comparing Tahuʻa and Kahuna</h4>
<p>Tahitian <em>tahuʻa</em>, Hawaiian <em>kahuna</em> and Māori <em>tohunga</em> are related words. In Hawaiʻi, Davida Malo describes two priestly orders: Kū, whose priests traced descent to <strong>Kanalu</strong>, and Lono. Whether the Hawaiian high priesthood took its later form through contact with the Society Islands, as the Pāʻao traditions suggest, is examined in the Pāʻao lesson with all of the sources set side by side.</p>

<div data-lkp-widget="evidence" data-claim="luakini-sacrifice"></div>

<reflect>
How can a sacred restriction both protect and control?
What makes the difference between authority people honour and authority people fear?
</reflect>`
    }
  );
})();
