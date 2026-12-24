/* ═══════════════════════════════════════════════════════════════════
   culturalverse-data.js
   ──────────────────────────────────────────────────────────────────
   HOW TO ADD CONTENT:

   ► Add a new culture:
     Copy a full culture object in CULTURES array, change the id,
     name, emoji, theme, and populate its modules array.

   ► Add a module to an existing culture:
     Find the culture by id, add a new object to its modules array.

   ► Add a lesson to an existing module:
     Find the module by id, add a new object to its lessons array.

   ► Content format inside lesson.content:
     Plain string. Supports these HTML-like tags:
       <h4>Heading</h4>
       <p>Paragraph</p>
       <ul><li>Item</li></ul>
       <callout>Highlighted note</callout>
       <callout type="gold">Gold variant</callout>
       <callout type="bridge">Bridge/connection variant</callout>
       <facts>val::key | val::key | val::key</facts>
       <twocol left="Label" right="Label">left content || right content</twocol>
       <quote cite="Source">Quote text</quote>
       <concepts>Word · Word · Word</concepts>
═══════════════════════════════════════════════════════════════════ */

/* LKP Culture — Kanaka Maoli */
(window._LKP_CULTURES = window._LKP_CULTURES || []).push(
    {
      id:      'kanaka',
      name:    'Kānaka Maoli',
      emoji:   '🌺',
      tagline: 'Hawaiian Indigenous Knowledge',
      theme:   'emerald',
      status:  'live',
      intro:   'The Native Hawaiian people developed one of the most sophisticated civilizations in the Pacific over more than 1,500 years. These lessons explore the depth of Hawaiian knowledge — from cosmic creation to ecological engineering — as a living tradition, not a historical artifact.',

      modules: [

        /* ── MODULE 1: COSMOLOGY ── */
        {
          id:    'kanaka-cosmology',
          title: 'Cosmology & Creation',
          emoji: '🌊',
          desc:  'The Hawaiian understanding of the origins of the cosmos, life, and humanity.',
          lessons: [
            {
              id:       'km-kumulipo',
              num:      'KM·01',
              title:    'The Kumulipo — Sacred Chant of Creation',
              readTime: '40 min',
              content: `
<section class="kumu-hero kumu-reveal">
  <p class="kumu-hero__eyebrow">Kānaka Maoli · Moʻokūʻauhau of Creation</p>
  <h2 class="kumu-hero__title">Kumulipo</h2>
  <p class="kumu-hero__subtitle">An ancestral exploration of the nature of existence</p>
  <p class="kumu-hero__lead">The chant opens in Pō, the deep night, while the earth is turning hot and the heavens are turning over. It closes two thousand lines later by naming the chiefs of Hawaiʻi Island. Everything between is born: coral, urchins, seaweed and fern, fish and porpoise, insects and birds, things that crawl, the pig, the rat, the dog, gods, and people.</p>
</section>

<p class="kumu-section__intro">The opening lines come first, in Hawaiian and in Martha Beckwith’s English. The writing after them follows the chant through what it holds together: the beginning of the world, the nature of what is real, the long family of living things, the ties between sea and land, and the way existence keeps becoming something more. Each of the sixteen wā then has its own page.</p>

<!-- KM_KUMULIPO_SOURCE_INSERT -->

<section class="kumu-section kumu-reveal">
  <p class="lead">What fascinates me about the Kumulipo is how much it holds in one breath. Modern learning has divided its questions among departments: cosmology takes the origin of the universe, physics the nature of matter, biology the history of life, ecology the relationships between living things, philosophy the question of what it means for anything to exist at all. The Kumulipo never divided them. It is a single genealogy, sung in order, and it moves from the heat of the earth and the turning of the sky, through the first creature of the reef, through fish and birds and things that crawl, to gods and to people, without ever changing its grammar. Each one is born. That one verb, <em>hānau</em>, carries the chant from cosmos to chiefs.</p>
  <p>So the place to start is the grammar of the opening, because it tells you how the chant thinks before it tells you anything it thinks about. The first five lines all begin the same way: <em>O ke au</em>, at the time. Beckwith’s “time” is right, but <em>au</em> is also the word for a current, a moving stream of water, and late in the chant the current is itself born, <em>“hanau ke au”</em> (<src ref="beckwith-1951" at="line 1531">line 1531</src>). Time in the Kumulipo moves the way the sea moves, and it is already running when the chant begins. There is no first moment here, no blank page. There is a tide in progress.</p>
  <p>Then the verb: <em>kahuli</em>. <em>“O ke au i kahuli wela ka honua,”</em> at the time the earth turned hot; <em>“O ke au i kahuli lole ka lani,”</em> at the time the heavens turned over (<src ref="beckwith-1951" at="lines 1–2">lines 1–2</src>). <em>Kahuli</em> means to overturn, to change from one state into another. The chant begins with transformation, not with a thing. Earth and sky arrive in the same line-shape, already in motion, already becoming something else. The sun darkens, the moon is made to shine, and the moment is pinned to the rising of Makaliʻi, the Pleiades, a cluster any planter or navigator in these islands could point to (<src ref="beckwith-1951" at="lines 3–5">lines 3–5</src>). This is a beginning told by people standing on the ground and looking up.</p>
  <p>At the sixth line the chant turns from the sky to sources. <em>Walewale</em>, the slime, is <em>hoʻokumu honua</em>, the source of the earth. Then <em>kumu</em>, source, foundation, the base of a tree, folds back on itself: <em>“O ke kumu o ka lipo, i lipo ai,”</em> the source of the darkness that made darkness; <em>“O ke kumu o ka Po, i po ai,”</em> the source of the night that made night (<src ref="beckwith-1951" at="lines 6–8">lines 6–8</src>). These two lines try to get underneath their own starting point. They ask what darkness comes from, and the only answer the grammar can give is whatever makes darkness dark. <em>Lipo</em> is the dark of deep water, and the chant doubles and redoubles it, <em>lipolipo, lipolipo</em>, until there is <em>“po wale hoʻi,”</em> nothing but night. The name of the whole chant is sitting in line seven: <em>kumu</em> and <em>lipo</em>, side by side. The Kumulipo is named for the source the chant is reaching toward and cannot quite see.</p>
  <p>And from that depth, with no maker named anywhere, <em>“Hanau ka po,”</em> the night gave birth (<src ref="beckwith-1951" at="line 12">line 12</src>).</p>
</section>

<section class="kumu-section kumu-reveal">
  <p>It is worth sitting with why a genealogy would begin this way. Most genealogies open with a founding ancestor, a first man or woman, a god who stands at the head of the line. The Kumulipo does have a chiefly line to establish; its last lines name ʻI, Ahu-a-ʻI and Lono-i-ka-makahiki. A composer with that purpose could have opened with a great ancestor and worked down. Instead the chant opens before anyone, with conditions: heat, turning, slime, depth, night. If the logic of the chant is that everything is born, then even the beginning has to be a parent, and the oldest parent it can name is Pō. Pō is not the empty stage on which creation happens. Pō is the one who gives birth.</p>
  <p>Pō keeps that role for a long time. Through the first seven wā the parents of each new generation are nights, renamed as the darkness slowly thins, and each wā closes with the same refrain: <em>“Po—no,”</em> still it is night. Only in the eighth wā, when people are born, does the refrain turn: <em>“Ua ao,”</em> it is day (<src ref="beckwith-1951" at="wā 8, after line 643">end of wā 8</src>). <em>“ʻOlohelohe kane hanau i ke ao,”</em> naked was man born in the day (<src ref="beckwith-1951" at="line 633">line 633</src>). The whole chant is shaped by that division between Pō and Ao, and it is a division the chant draws on its own terms. Nature and humanity are not opposed here. The reef, the forest, the fish and the birds are born in the night and are already whole there; day arrives with people, into a world that was complete before them.</p>
  <p>This is the structure the rest of this writing follows. The opening lines lead to questions about the beginning of the universe. Pō giving birth leads to questions about what physics has found at the bottom of things. The births of creatures lead to the history of life. The pairing of sea beings with land beings leads to ecology. And the long movement from Pō to Ao leads to the oldest question of all: whether existence is a thing that was made, or a process that is still becoming.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>A universe that has a history</h4>
  <p>For most of the history of Western science the universe was assumed to have no history at all. It was simply there, eternal and largely unchanging, and the stars were fixed lights. That changed in the twentieth century, and it changed toward something the Kumulipo would recognise: a cosmos that begins in heat and has been transforming ever since.</p>
  <p>The evidence came partly by accident. In 1965 Arno Penzias and Robert Wilson, working with a radio antenna in New Jersey, could not get rid of a faint, even hiss of microwaves arriving from every direction of the sky (<src ref="penzias-wilson-1965">Penzias &amp; Wilson 1965</src>). It turned out to be the oldest light there is. In its earliest period the universe was so hot and dense that matter was a glowing plasma, and light could not travel through it any more than it can travel through the inside of a star. About 380,000 years after the beginning, the universe had expanded and cooled enough for electrons to settle around nuclei and form atoms. Light was suddenly free to move, and it has been moving ever since, stretched by the expansion of space from a white-hot glow into the cold microwaves Penzias and Wilson heard. The Planck satellite has mapped that light across the whole sky in extraordinary detail, and from it cosmologists measure the age of the universe at about 13.8 billion years (<src ref="planck-2018">Planck 2018</src>).</p>
  <p>Read forward from there, the history of the universe is a history of cooling that makes new things possible. In the first few minutes, while it was still as hot as the core of a star, protons and neutrons fused into the nuclei of hydrogen and helium, with a trace of lithium. That was all the matter there was: no carbon, no oxygen, no calcium, nothing a reef or a person could be made of. After the light was released came a long era with no stars at all, which astronomers call the cosmic dark ages. Gravity worked slowly in that darkness. The microwave light shows that the early universe was almost perfectly smooth but not quite: some regions were denser than others by about one part in a hundred thousand. Over tens and hundreds of millions of years gravity drew the denser regions together, and the first stars ignited inside them, enormous and short-lived, followed by the first small galaxies (<src ref="bromm-yoshida-2011">Bromm &amp; Yoshida 2011</src>).</p>
  <p>Those first stars did something no earlier stage of the universe could do. In their cores, and in the explosions that ended them, they fused hydrogen and helium into heavier elements and scattered them into space. In 1957 Margaret and Geoffrey Burbidge, William Fowler and Fred Hoyle worked out how stars build the elements step by step, carbon and oxygen, silicon, calcium and iron (<src ref="burbidge-1957">Burbidge et al. 1957</src>). Each generation of stars seeded the next with richer material; galaxies gathered and merged into larger galaxies; around one ordinary star, four and a half billion years ago, the dust of earlier stars collected into planets. The calcium in a coral skeleton and the carbon in every living cell were made inside stars that died long before the Sun existed.</p>
  <p>Set beside the opening of the Kumulipo, the likeness is not in any single detail. It is in the shape. Both begin in heat. Both describe a beginning that is a transformation rather than an act. Both pass through a long darkness that is not empty but full of what is coming, and both tell existence as a sequence in which each stage makes the next one possible. Cosmologists call this cosmic evolution. The chant calls it birth.</p>
  <p>The differences are just as interesting, and they come from what each tradition is asking. The chant has a sun to darken and a moon to light by its third and fourth lines, where in cosmology the Sun is a latecomer of nine billion years. Its first heat is the heat of <em>honua</em>, the earth, under <em>lani</em>, the sky, as anyone on an island would know them. The Kumulipo is not trying to describe the universe from outside. It is answering where this world, these islands and these people come from, and it answers from the ground, in the language of descent. Modern cosmology is trying to describe the whole universe from no particular place, and it answers in the language of mathematics. They meet at the edge of the same question, and neither has stepped over it. The Big Bang theory describes how a hot, dense universe evolved; it does not describe a first instant, or what, if anything, came before. Physics is still circling <em>ke kumu o ka lipo</em>, the source of the darkness.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>What the night holds</h4>
  <p>The most striking thing about line twelve is not that the night is dark. It is that the night is a parent. <em>“Hanau ka po.”</em> Pō has in it the possibility of everything that will be born, and the first births, Kumulipo and Pōʻele, come out of her as a pair (<src ref="beckwith-1951" at="lines 12–14">lines 12–14</src>). The chant is describing generative conditions: something that is not yet a thing, and out of which things come. That idea turns out to sit very near the deepest findings of twentieth-century physics.</p>
  <p>Quantum mechanics, the physics of the very small, is among the most precisely tested theories ever made, and what it says about the world is strange. A particle such as an electron does not, before it is measured, have one definite position. It is described by a wave of possibilities, a superposition, and the theory predicts only the probability of finding it here or there. When you send electrons one at a time through two narrow slits, each one arrives as a single dot on the screen, like a particle, yet over thousands of arrivals the dots build up an interference pattern, the signature of a wave that went through both slits at once. In 1999 Markus Arndt and his colleagues showed the same thing with molecules of sixty carbon atoms, objects large enough to have a shape (<src ref="arndt-1999">Arndt et al. 1999</src>). What a thing is, at that level, is not settled until it meets something else.</p>
  <p>Underneath the particles are fields. In quantum field theory, the framework on which nearly all of particle physics is built, every kind of particle is a ripple in a field that fills all of space: an electron is a small, definite excitation of the electron field. Even the lowest possible state of these fields, the vacuum, is not nothing. It still fluctuates, and those fluctuations have effects you can measure. Hendrik Casimir predicted in 1948 that two uncharged metal plates placed very close together in a vacuum would be pushed toward each other because of how the vacuum is constrained between them, and Steven Lamoreaux measured the force in 1997 (<src ref="lamoreaux-1997">Lamoreaux 1997</src>). The emptiest condition physics can describe has structure and potential in it.</p>
  <p>Then there is entanglement. When two particles interact, quantum mechanics can describe them afterward only as one shared state; what is found in one is bound up with what is found in the other, however far apart they travel, in a way no account of either particle alone can explain. Einstein disliked this deeply. Experiments have settled it. Alain Aspect’s team demonstrated it in 1982 (<src ref="aspect-1982">Aspect et al. 1982</src>), and in 2015 Bas Hensen and colleagues closed the remaining loopholes with electrons 1.3 kilometres apart (<src ref="hensen-2015">Hensen et al. 2015</src>). Relationship, in this part of physics, is not a description added on top of things. It is part of what they are.</p>
  <p>How, then, does a world of definite things, reefs and stones and people, come out of a substrate of probabilities? Part of the answer is decoherence. When a quantum system interacts with its surroundings, the delicate superposition spreads into the environment, and from the inside the system behaves as if it had one definite state. Wojciech Zurek has described this as the quantum origin of the classical world (<src ref="zurek-2003">Zurek 2003</src>). Decoherence is well established; whether it fully explains why we see one outcome rather than another is still argued, and physicists divide among several interpretations of what quantum mechanics is telling us about reality. Carlo Rovelli’s relational interpretation, for one, proposes that the properties of a system exist only in relation to other systems (<src ref="rovelli-1996">Rovelli 1996</src>). That is philosophy built on physics, not a result, but it is a serious position, and it is very close to the way the Kumulipo thinks.</p>
  <p>The two pictures meet again at the scale of the whole universe. The leading account of the first instant is inflation, proposed by Alan Guth in 1981: a brief burst of enormous expansion before the hot Big Bang (<src ref="guth-1981">Guth 1981</src>). If it happened, then the tiny unevenness seen in the microwave light, the seeds from which every galaxy grew, began as quantum fluctuations stretched to cosmic size. The pattern in the Planck data agrees with this well, though inflation itself has not been directly confirmed. If it is right, the largest structures in existence were born out of the restless potential of a quantum field.</p>
  <p>Beyond that, physics becomes a set of proposals. General relativity, which describes gravity and space and time, and quantum mechanics, which describes everything else, have never been joined into one theory, and the beginning of the universe is exactly where both are needed. James Hartle and Stephen Hawking proposed a quantum description of the universe as a whole in which the question of what came before the beginning may have no meaning, the way nothing lies north of the North Pole (<src ref="hartle-hawking-1983">Hartle &amp; Hawking 1983</src>). String theory proposes that the fundamental things are not points but vibrating strings, and it has produced one of the most surprising ideas in modern physics: Juan Maldacena’s discovery of a mathematical equivalence in which a universe with gravity can be described completely by a quantum theory without gravity on its boundary (<src ref="maldacena-1999">Maldacena 1999</src>). Following that thread, Mark Van Raamsdonk argued that space itself may be stitched together by entanglement, so that if you remove the entanglement between two regions, the space between them comes apart (<src ref="vanraamsdonk-2010">Van Raamsdonk 2010</src>). None of this has experimental support yet. It is where some of the best minds in physics are currently looking, and what they are looking for is a beginning in which space, time and matter emerge from something more fundamental that is not yet any of them.</p>
  <p>Nothing in the Kumulipo is quantum mechanics, and reading the chant as a coded physics text would disrespect both. Pō is not a wavefunction, and <em>hānau</em> is not a measurement. What the two share is a way of approaching the problem. Both refuse the picture of a world assembled from small solid pieces that simply exist on their own. Both describe existence as coming out of a condition rich with possibility, through relationship, into definite form. The chant says that what something is depends on whose child it is and whose parent. Physics, by a completely different road, has arrived at a world in which what something is depends on what it is entangled with and what it meets. The Kumulipo got there by genealogy and long attention to the world; physics got there by mathematics and experiment. Neither needs the other to be true. Held together, each makes the other harder to read naively.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>The long family of the living</h4>
  <p>The first living thing the night gives birth to is the coral polyp. <em>“Hanau ka ʻUku-koʻakoʻa, hanau kana, he ʻAkoʻakoʻa, puka,”</em> born was the coral polyp, born was the coral, came forth (<src ref="beckwith-1951" at="line 15">line 15</src>). The small animal is named first and the reef it builds second, the maker and then what it makes. From there the chant moves outward across the reef, the starfish, the sea cucumber, five kinds of urchin told apart by their spines, limpets and cowries and mussels, each with “his child,” and only then up into the streams and onto the land. Fish fill the second wā. Insects and birds come in the third, “and flew.” In the fourth the sea creeps onto the land and the crawling things are born, turtles and geckos among them. Then the pig, the rat and the dog, each in its own wā, and only in the eighth, people (<src ref="beckwith-1951" at="wā 1–8">wā 1–8</src>).</p>
  <p>It is a long time to wait for humanity, and that wait is one of the most important things the chant says. Human beings arrive as the youngest members of a family that is already enormous. Their ancestry runs back through the dog and the pig, the crawling things, the birds, the fish, the shellfish and the urchins, to the coral at the head of the line.</p>
  <p>The scientific record also places the beginning of life in the sea, and also describes all living things as one family. The oldest widely accepted evidence of life is marine and communal: stromatolites in Western Australia, layered mounds built by mats of microbes about 3.43 billion years ago, which Abigail Allwood and her colleagues described as a reef (<src ref="allwood-2006">Allwood et al. 2006</src>). Older traces have been claimed, including tube-shaped structures from Quebec that may be 3.77 billion years old or more, and those are still argued over (<src ref="dodd-2017">Dodd et al. 2017</src>). How life first arose from chemistry is one of the great open questions of science; there are serious proposals, but no accepted account. What is firmly established is what came after: every living thing that has been studied shares the same genetic code and the same basic machinery of the cell, and descends from a single last universal common ancestor. Madeline Weiss and her colleagues, tracing the genes that all the deepest branches of life still share, reconstructed that ancestor as a single-celled organism that lived without oxygen, in heat, probably around hydrothermal vents on the sea floor (<src ref="weiss-2016">Weiss et al. 2016</src>).</p>
  <p>From that ancestor, life diversified through the process Darwin described: offspring vary, the variations are inherited, and those best suited to their circumstances leave more descendants. Over billions of years this branching produced bacteria and archaea, then cells with nuclei, then many-celled bodies, then animals. The cnidarians, the group that includes corals, are among the earliest branches of the animal tree, although the exact order of the very first branches is still being worked out from whole-genome comparisons (<src ref="dunn-2008">Dunn et al. 2008</src>). Sea stars, urchins and shelled molluscs are known as fossils from more than five hundred million years ago. In broad outline, the chant’s first creatures sit near the root of the animal family.</p>
  <p>Read further, the two orders part, and the places where they part are revealing. In the record, land plants descend from freshwater green algae and spread across the land around 470 million years ago (<src ref="delwiche-cooper-2015">Delwiche &amp; Cooper 2015</src>); the chant gives each plant of the sea a plant of the land as its guardian in the same breath. Insects took to the air around 400 million years ago (<src ref="misof-2014">Misof et al. 2014</src>) and birds more than 250 million years later; the chant sets them together because they share the act of flying. The porpoise is born among the fish, though it is a mammal whose ancestors walked on land before returning to the sea some fifty million years ago (<src ref="thewissen-2007">Thewissen et al. 2007</src>); the chant places it where it lives and moves. Animals first hauled themselves from water to land around 375 million years ago, in fish like <em>Tiktaalik</em> with limb-like fins (<src ref="daeschler-2006">Daeschler et al. 2006</src>), long before turtles appeared (<src ref="schoch-sues-2015">Schoch &amp; Sues 2015</src>); the chant gives the image of the sea creeping onto land at the start of its fourth wā, with the turtle and the gecko among the first born there. And the pig, the rat and the dog, which in evolutionary terms are late mammals with no special place, stand in the chant right beside people, because in these islands they arrived with people, carried in voyaging canoes (<src ref="larson-2007">Larson et al. 2007</src>; <src ref="matisoo-smith-robins-2004">Matisoo-Smith &amp; Robins 2004</src>; <src ref="greig-2018">Greig et al. 2018</src>).</p>
  <p>The differences show what the chant is classifying by. It groups living things by where they live, how they move, what they resemble, what they are used for, and which other beings they belong with. That is a real system of knowledge, built from generations of watching the reef, the streams and the forest, and it answers a different question from the one evolutionary biology asks. The fossil record asks when each lineage branched. The Kumulipo asks who belongs with whom, and how people should stand toward them. It would flatten both to call the chant an early version of Darwin. What it shares with evolutionary biology is deeper than a sequence: the conviction that living things are not separate creations but one family, related through descent, with the simplest creatures of the sea standing near the beginning.</p>
  <p>There is one more difference worth naming. Evolution has no direction; it was not heading toward people, and human beings are one twig among millions. The Kumulipo’s genealogy does have a direction: it runs, on purpose, toward the chiefs whose names close it. But because it runs through everything else to get there, the chiefs inherit the coral and the urchin as elder kin. A chiefly line is given its standing by being the youngest branch of the whole living world, and that standing comes with the whole living world as relatives.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Kai and uka</h4>
  <p>Partway through the first wā the chant begins a pattern that it will repeat again and again.</p>
  <kumu-passage wa="1" lines="34-39" title="Born was the Ekaha moss living in the sea"></kumu-passage>
  <p>A being of the sea is born, and a being of the land is born to guard it, <em>kiaʻi</em>. The <em>ʻekaha</em> moss in the sea is guarded by the <em>ʻekahakaha</em> fern upland; seagrass by landgrass, sea moss by a taro plant, seaweed by sugarcane (<src ref="beckwith-1951" at="lines 34–60">lines 34–60</src>). In the second wā the fish are paired the same way: the octopus, <em>heʻe</em>, with the <em>walaheʻe</em> shrub on land, the <em>ʻoʻopu</em> of the sea with the <em>ʻoʻopu</em> of fresh water (<src ref="beckwith-1951" at="lines 185–192">lines 185–192</src>). Often the names echo each other, so that the kinship can be heard in the words.</p>
  <p>Ecology has a language for what these pairs describe. In a Hawaiian watershed, the upland forest catches rain and holds the soil; streams carry fresh water and nutrients down to the coast; brackish water at the stream mouth feeds the fishponds and the reef flats; the reef breaks the swell and shelters the shore. What happens upland reaches the sea. The native stream gobies, the <em>ʻoʻopu</em>, live that connection in their own bodies: their larvae drift out to sea, and the young return to climb the streams, some species scaling waterfalls with a sucker formed from their fused fins and their mouths (<src ref="cullen-2013">Cullen et al. 2013</src>). Whatever the chant meant by its two <em>ʻoʻopu</em>, the fish itself belongs to both sides. The <em>ahupuaʻa</em>, the land division running from the mountain to the sea, was built on the same understanding (<a href="#km-ahupuaa">Ahupuaʻa</a>).</p>
  <p>The coral at the head of the genealogy is itself a partnership. Reef-building corals live with single-celled algae inside their tissue; the algae photosynthesise and pass food to the coral, the coral shelters them and supplies nutrients. Leonard Muscatine and James Porter argued that this partnership is what allows reefs to flourish in tropical water that is otherwise poor in food (<src ref="muscatine-porter-1977">Muscatine &amp; Porter 1977</src>). The first living thing of the Kumulipo is, under the microscope, already two living things in relationship. Biology has found symbiosis everywhere it has looked, down to the cell itself, whose energy-making parts descend from bacteria that once lived inside it. Systems ecology and complexity science describe living systems as networks in which stability comes from relationships and feedback rather than from any single part. The Kumulipo describes the same kind of world in genealogical terms: nothing in it stands alone, and every being is somebody’s child and somebody’s guardian.</p>
  <p>Then a line that is easy to pass over: <em>“O ke Akua ke komo, ʻaʻoe komo kanaka,”</em> the god enters, man cannot enter (<src ref="beckwith-1951" at="line 39">line 39</src>). There are no people yet. The reef is built, the streams run, the plants are fed by earth and water, and the world is full and already related before humans arrive. When people are born, they will be born into this <em>moʻokūʻauhau</em>, this genealogy, as its youngest members. In Hawaiian thought, relationship carries <em>kuleana</em>, responsibility. To count the reef, the stream and the forest as elder kin is to take on obligations toward them, spoken of as <em>mālama ʻāina</em>, caring for the land, and <em>aloha ʻāina</em>, love for it (<a href="#km-malamaina">Mālama ʻĀina</a>). A resource can be used up. A relative has to be cared for. Māori <a href="#mi-whakapapa">whakapapa</a> and <a href="#mi-kaitiakitanga">kaitiakitanga</a>, and Aboriginal Australian <a href="#dt-care-country">care for Country</a>, rest on the same understanding.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Existence as becoming</h4>
  <p>Step back from the separate births and the Kumulipo has one long movement. It begins in conditions, heat and turning and depth. The conditions give birth to a pair. The pair begins a line, and the line grows more various and more interwoven with every wā: simple creatures of the reef, then fish, then things that fly, then things that crawl out where sea meets land, then the animals that live with people, then people, then gods and chiefs whose stories are full of other people. Each new form is born into relationships that were already there, and becomes part of the structure that the next births come into. The chant marks the whole movement with a single change of light, from Pō to Ao.</p>
  <p>Science has its own name for this kind of movement: emergence. Simple components, interacting, give rise to structures with properties that none of the components have. The physicist Philip Anderson put it in three words, “more is different” (<src ref="anderson-1972">Anderson 1972</src>): chemistry is not just physics written large, and biology is not just chemistry, because each level brings genuinely new behaviour. The cosmos went from a nearly smooth hot gas to stars, galaxies and planets. Chemistry on at least one of those planets went from simple molecules to cells. Cells went from single lives to bodies, reefs, forests and societies.</p>
  <p>That raises a puzzle that physics takes seriously. The second law of thermodynamics says that disorder, entropy, always increases overall. How does a universe running down produce reefs and people? Ilya Prigogine won the Nobel Prize in chemistry for part of the answer. Systems held far from equilibrium, with energy flowing through them, can organise themselves spontaneously into ordered patterns, which he called dissipative structures (<src ref="prigogine-1978">Prigogine 1978</src>). A whirlpool, a convection cell, a living cell and a reef are all structures of this kind: they keep their form by drawing in energy and passing it on, increasing the disorder of their surroundings as they do. The Sun’s light falling on the Earth is that kind of flow, and life is one of the most elaborate patterns it has produced. Researchers who study complex adaptive systems, ecosystems, immune systems and economies, describe them the same way: open, changing, organised by relationships and feedback, never finished.</p>
  <p>The Kumulipo has no thermodynamics, and it does not need any to see the world this way. It treats existence as something that keeps becoming. Even its ending is not an end. Its last lines hand the island of Hawaiʻi to a line of chiefs.</p>
  <kumu-passage wa="16" lines="2098-2102" title="To Lono-i-ka-makahiki"></kumu-passage>
  <p>The chant that began with the night giving birth closes with a living genealogy still running, into the present of the people who chanted it. The chief’s authority and the chief’s kinship with the coral come from the same lines, and reading one without the other loses what the chant is doing. A cosmology is not finished when it reaches people. It goes on as long as people go on, and it asks them to remember what they are related to.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>How the chant reached us, and who else began in the night</h4>
  <p>The Kumulipo lived in memory and voice before it lived on paper. King Kalākaua had the Hawaiian text printed in 1889 (<src ref="kalakaua-1889">Kalākaua 1889</src>). Queen Liliʻuokalani translated it into English in 1897, after she had been deposed (<src ref="liliuokalani-1897">Liliʻuokalani 1897</src>). Martha Warren Beckwith edited it with a new translation and commentary in 1951 (<src ref="beckwith-1951">Beckwith 1951</src>), and every English line in this writing is hers. Each of those is a different act of keeping: a king printing his people’s chant, a queen translating it while her kingdom was taken, a scholar preparing it for readers who might never hear it chanted. The deeper Hawaiian scholarship, above all Rubellite Kawena Johnson’s work on the chant (<src ref="johnson-1981">Johnson 1981</src>), is the place further study begins.</p>
  <p>Beginning in darkness is not unique to Hawaiʻi, but the reasons for the likeness differ. Tahitian and Māori traditions also begin in pō and also tell existence as genealogy, because they are relatives of the Kumulipo, carried across the Pacific by the same voyaging ancestors (<a href="#th-taaroa">Taʻaroa</a>, <a href="#mi-te-po">Te Pō</a>). Kemet’s Nun, the dark primordial waters (<a href="#ke-nun">Nun</a>), and the Vedic hymn that begins with darkness hidden in darkness (<a href="#vd-nasadiya">Nāsadīya Sūkta</a>) reach toward a similar beginning with no known contact with Hawaiʻi; those likenesses say something about what people everywhere have wondered. The wider conversation between these traditions and modern cosmology is followed in <a href="#br-darkness">The Bridge</a>.</p>
  <p>The sixteen wā follow, each with its own page, beginning with <a href="#km-wa-01">Wā ʻAkahi</a>.</p>
</section>

<!-- CV_CREATION_ARC -->

<details class="kumu-research">
  <summary>Research notes for the Kumulipo</summary>
  <div class="kumu-research__body">
    <p><strong>The chant in numbers.</strong> 2,102 lines in sixteen wā, in Beckwith’s numbering. The word <em>hanau</em>, born, appears 306 times in her Hawaiian text. The first seven wā close with <em>“Po—no,”</em> the eighth and ninth with <em>“Ua ao.”</em> The last name in the chant is Lono-i-ka-makahiki.</p>
    <p><strong>The chant text.</strong> Hawaiian and English are from Beckwith’s 1951 edition, read through David Stampe’s line-by-line interlinear. Quotations keep Beckwith’s spelling, without added kahakō. Glosses of single words that are not Beckwith’s own English come from the chant’s own usage. Kalākaua’s 1889 text, Liliʻuokalani’s 1897 translation, Johnson’s 1981 work and the Pukui–Elbert <em>Hawaiian Dictionary</em> (<src ref="pukui-elbert-1986">Pukui &amp; Elbert 1986</src>) have not yet been read for this writing, so none of them is quoted.</p>
    <p><strong>How firm the science is.</strong> Established: the expanding, cooling universe and its age of about 13.8 billion years; the microwave background; the light elements made in the first minutes; the forging of heavier elements in stars; quantum superposition and interference, including with large molecules; the Casimir force; entanglement; decoherence as a physical process; common ancestry of all life; natural selection; the 3.43-billion-year stromatolites; coral symbiosis; the origin of land plants from green algae; the land ancestry of whales; Polynesian introduction of pigs, rats and dogs; self-organisation in systems far from equilibrium. Leading but not directly confirmed: inflation and the quantum origin of cosmic structure. Theoretical: the Hartle–Hawking proposal, string theory and the Maldacena correspondence as a description of our universe, spacetime built from entanglement. Interpretations debated among physicists: whether decoherence solves the measurement problem, and Rovelli’s relational reading. Open: how life first arose from chemistry; claims of life older than about 3.5 billion years; the order of the earliest animal branches; the details of the last universal common ancestor.</p>
    <p><strong>Where the chant and the record part.</strong> Land plants are paired with sea plants in the first wā, but appeared after the first fish. The porpoise is born among the fish, but is a mammal of land ancestry. Insects and birds are born together, more than 250 million years apart. Turtles are born in the fourth wā, long after animals first left the water. The pig, rat and dog stand beside people because of Polynesian history, not evolutionary order.</p>
    <p><strong>What is interpretation.</strong> Every reading here that links the chant to cosmology, physics, evolution or ecology is a modern reading, made in conversation with the chant. The chant names no microbes, no stars before the Sun, and no physics. The likenesses explored here are in shape and in approach, and they are offered as a conversation between two ways of knowing, neither one asked to prove the other.</p>
    <p><strong>How the sources were read.</strong> Each scientific paper was confirmed through its publication record; for most, only the record or abstract was read, and the finding cited is the one the paper states for itself. Each source’s status is shown in the source list.</p>
  </div>
</details>
`
            },
            {
              id:       'km-wakea',
              num:      'KM·02',
              title:    'Wākea & Papahānaumoku — The Sky Father and Earth Mother',
              readTime: '8 min',
              content: `
<p class="lead">Beyond the Kumulipo's cosmic genealogy, the creation narrative of <strong>Wākea</strong> (sky father) and <strong>Papahānaumoku</strong> (earth mother) provides the deepest spiritual framework for the Hawaiian relationship to land, family, and food. This is the story that makes kalo the elder sibling of all human beings.</p>

<facts>Wākea::Sky Father — Wide Expanse|Papahānaumoku::She Who Births Islands|Hāloa::Elder Sibling — Sacred Kalo|Aloha ʻĀina::Love of Land as Genealogical Obligation</facts>

<h4>The Names Themselves</h4>
<p><strong>Wākea</strong> means "wide expanse" — the sky, infinite space, the masculine expansive principle. <strong>Papahānaumoku</strong> means "she who gives birth to islands" — Papa (flat foundation, earth) + hānau (to give birth) + moku (island). The earth mother is literally defined by her generative act: birthing the islands of Hawaiʻi.</p>

<h4>The Birth of Hāloa</h4>
<p>Wākea and Papahānaumoku had a child together — but this child was stillborn, born too early and not fully formed. Rather than discarding this child, they planted the baby in the earth. From that sacred burial, the first <strong>kalo</strong> (taro) plant grew. Its name: <strong>Hāloa-naka</strong> — "the trembling long stalk."</p>
<p>Wākea and Papahānaumoku had a second child — this one fully alive, fully human. This child was named <strong>Hāloa</strong> — named in honor of his elder sibling, the kalo plant that preceded him and nourished him.</p>

<callout>This genealogy is one of the most ethically profound ecological relationships in any culture's tradition. Kalo is not a crop. Kalo is your elder sibling. To pull taro from the ground is not agriculture — it is receiving nourishment from your ancestor. To damage or waste kalo is to disrespect your elder. To tend the loʻi is to fulfill your obligation to your family. The entire Hawaiian relationship to land, food, and agriculture flows from this genealogical truth.</callout>

<h4>The Islands as Family</h4>
<p>The islands themselves are children of Papahānaumoku and Wākea — born in sequence, each with its own name and personality. Hawaiʻi (the Big Island) is the eldest, then Maui, Kahoʻolawe, Lānaʻi, Molokaʻi, Oʻahu, Kauaʻi, Niʻihau. Each island is not a place — it is a being, a family member, an ancestor. <strong>Aloha ʻāina</strong> — love of the land — is not a sentiment. It is the natural expression of knowing that the land is your relative.</p>

<reflect>
How does kalo being your elder sibling change the meaning of food, farming, and wasting food?
What does aloha ʻāina demand in practice when the land is literally your ancestor?
How does the Wākea-Papahānaumoku story reframe the relationship between identity, land, and belonging?
</reflect>
`
            },
          ]
        },

        {
          id:    'kanaka-kumulipo-wa',
          title: 'Kumulipo Wā Deep Study',
          emoji: '🌌',
          desc:  'Dedicated lesson pages for each of the 16 Wā, each with its own focus and modern dialogue.',
          lessons: [
            {
              id:       'km-wa-01',
              num:      'KM·W01',
              title:    'Wā ʻAkahi — Before the World Had Taken Form',
              readTime: '35 min',
              image:    'assets/images/kumulipo/wa-1.png',
              content: `
<section class="kumu-hero kumu-reveal">
  <p class="kumu-hero__eyebrow">Kumulipo · Ka Wā ʻAkahi · Lines 1–122</p>
  <h2 class="kumu-hero__title">Wā ʻAkahi — Before the World Had Taken Form</h2>
  <p class="kumu-hero__subtitle">Pō, transformation, and the emergence of existence</p>
</section>

<section class="kumu-section kumu-reveal">
  <kumu-passage wa="1" lines="1-5" title="O ke au"></kumu-passage>
  <p class="lead">Start with the first two words. <em>O ke au</em>, four times in five lines. Beckwith gives it as “at the time when,” and her English is correct, but it settles the word into a calendar, and I don’t think the chant means it to settle. At the end of this same wā the chant says <em>“O lewa ke au,”</em> the time passes, the time swings loose (line 121). Fourteen hundred lines later the same word names a current in the sea, and the current itself is born: <em>“Hanau ka ʻino, hanau ke au,”</em> born was rough weather, born the current (line 1531). So the word the Kumulipo opens with is a word for time that moves the way water moves. Read with that in the ear, the opening stops sounding like a list of dates and starts sounding like a tide already running when the chant steps into it.</p>
  <p>The first two movements share one verb. The earth becomes hot, <em>kahuli wela ka honua</em>; the heavens turn about, <em>kahuli lole ka lani</em>. English needs two verbs there and Beckwith uses two. Hawaiian needs only <em>kahuli</em>, to overturn, to change from one state into another. Earth and sky enter the chant together and they enter it already changing. Neither one is ever described at rest. Then the light goes strange. The sun is darkened, the moon is made to shine, and the chant marks the moment against something anyone could point to: <em>“O ke au o Makaliʻi ka po,”</em> the time of the rise of the Pleiades. Makaliʻi is a real cluster of stars, watched for planting and for voyaging. That detail matters, because it means this beginning is being described by people who stood somewhere and looked up.</p>
  <p><em>Kahuli</em> is worth staying with, because physics has its own word for what it describes: a phase transition, the change of a substance from one state into another, as water freezes or boils. The early universe passed through a series of them as it cooled, and each one made a new kind of world possible. In its first fraction of a second, the forces of nature that we now experience as separate, electromagnetism and the weak force that drives radioactivity, behaved as one. As the universe cooled, that unity broke, and the field responsible, the Higgs field, settled into the state that gives fundamental particles their mass. The particle that proves the field is there was found at CERN in 2012, almost fifty years after it was predicted (<src ref="atlas-2012">ATLAS 2012</src>). A little later, quarks condensed into protons and neutrons; later still, at about 380,000 years, the glowing plasma turned into a transparent gas of atoms and the universe went dark. The history of the cosmos is a sequence of <em>kahuli</em>: hot becoming cool, one state overturning into another, and every overturning opening room for what comes next. None of that is in the chant. What the chant has is the insight that the place to begin is a change of state, and that is exactly where physics has learned to begin as well.</p>
  <p>Makaliʻi deserves a second look too. The Pleiades are a young cluster. Measuring how much lithium their faintest stars have burned, Steven Dahm put their age at about 112 million years (<src ref="dahm-2015">Dahm 2015</src>), which means they were born while dinosaurs walked the earth and long after the reef-building animals of the first wā had appeared. The stars the chant uses to mark its beginning are themselves recent births, and astronomers watch the same thing happening elsewhere in the sky today, clouds of gas collapsing into new clusters of stars. The universe is still giving birth to stars. When Makaliʻi rises at dusk it opens the Makahiki season, the season of Lono, and the last name in the whole Kumulipo is Lono-i-ka-makahiki. The chant’s first star cluster and its last chief share a season.</p>
</section>

<section class="kumu-section kumu-reveal">
  <kumu-passage wa="1" lines="6-12" title="The source of the darkness"></kumu-passage>
  <p>With the sixth line the chant stops looking at the sky and starts reaching for sources. <em>“O ka walewale hoʻokumu honua ia,”</em> the slime, this was the source of the earth. <em>Walewale</em> is soft, wet, unformed, and the chant makes it the foundation, <em>hoʻokumu</em>, the thing made into a <em>kumu</em>. The earth starts as something material that hasn’t yet decided on a shape.</p>
  <p>The chant names no microbes, but it is hard to read <em>walewale</em> now without thinking about how much of the earth was in fact made by slime. How life began is still unknown. In 1953 Stanley Miller passed electric sparks through a flask of water and simple gases meant to resemble the young earth and found amino acids, the building blocks of proteins, forming on their own (<src ref="miller-1953">Miller 1953</src>). Since then the leading ideas have multiplied: Walter Gilbert named the “RNA world,” in which a single kind of molecule both carried information and did chemical work before cells existed (<src ref="gilbert-1986">Gilbert 1986</src>); others look to the mineral-rich water of hydrothermal vents, where the last common ancestor of all life seems to have lived (<src ref="weiss-2016">Weiss et al. 2016</src>). None of these is settled. What is settled is what life did once it began. For most of earth’s history the living world was microbial mats, thin films of slime spread over the floors of shallow seas, and some of them learned to split water with sunlight. The oxygen they released slowly changed the oceans and the air; about 2.4 billion years ago it began to build up in the atmosphere, and the planet’s chemistry was never the same (<src ref="lyons-2014">Lyons et al. 2014</src>). The air every later creature breathes, and the rust-red iron in ancient rocks, were made by slime. <em>“O ka walewale hoʻokumu honua ia”</em> was not written about cyanobacteria. It is still a remarkably good line about them.</p>
  <p>Then <em>kumu</em> turns back on itself. <em>“O ke kumu o ka lipo, i lipo ai,”</em> the source of the darkness that made darkness. <em>“O ke kumu o ka Po, i po ai,”</em> the source of the night that made night. These two lines ask more of a reader than almost any others in the chant. They don’t describe darkness. They ask where darkness comes from, and the grammar answers by folding over: darkness has a source, and the source is whatever makes darkness dark. The chant is trying to get behind its own first condition. <em>Lipo</em> is the darkness of deep water, and the chant deepens it again, <em>“O ka lipolipo, o ka lipolipo,”</em> spreads it across both lights, the darkness of the sun and the darkness of the night, until there is nothing left to say but <em>“Po wale hoʻi,”</em> nothing but night. And the name of the whole chant has been sitting in the middle of this passage the entire time: <em>kumu</em> and <em>lipo</em>, set side by side in line seven. The Kumulipo is named for the place its own language is reaching toward.</p>
  <p>It’s hard to read these lines without thinking about what cosmology has learned, and the thought deserves room rather than a quick nod. The firmest thing modern physics knows about the beginning is that the universe has a history. It was once far hotter and denser than now, and it has been expanding and cooling ever since. The evidence turned up almost by accident in 1965, when Arno Penzias and Robert Wilson couldn’t get rid of a faint, even hiss of microwaves coming from every direction of the sky (<src ref="penzias-wilson-1965">Penzias &amp; Wilson 1965</src>). It was the oldest light there is, released when the young universe had cooled enough, about 380,000 years in, for atoms to hold together and light to travel. The Planck satellite’s measurements of that light now put the age of the universe at about 13.8 billion years (<src ref="planck-2018">Planck 2018</src>). After it came a long stretch with no stars at all, which astronomers call the cosmic dark ages, before gravity pulled matter together and the first stars lit.</p>
  <p>What I notice, putting the two side by side, is the shape they share. Both begin in heat. Both begin with conditions rather than with an act, each condition preparing the next. Both pass through a darkness that is full of what is coming. The chant and the physics also part ways in ways I find just as telling. The chant already has a sun to darken and a moon to light in its third and fourth lines, where in cosmology the Sun is a latecomer of four and a half billion years. And the chant’s first heat is felt from the ground, <em>honua</em> under <em>lani</em>, the way a person on an island would know heat and turning. It is answering its own question, about where this world and these people come from, and it answers in genealogy.</p>
  <p>And physics hasn’t found its way behind line seven either. The Big Bang theory describes how a hot, dense universe evolved; it says nothing about a first instant or what might have preceded it. Alan Guth’s idea of inflation, a split second of enormous expansion at the very start, explains a great deal of what we observe and is now the leading account, though it hasn’t been directly confirmed (<src ref="guth-1981">Guth 1981</src>). Further back, James Hartle and Stephen Hawking proposed a mathematical picture in which asking what came “before” the beginning might not mean anything at all (<src ref="hartle-hawking-1983">Hartle &amp; Hawking 1983</src>). That remains a proposal. So the most precise instruments we have built are still circling <em>ke kumu o ka lipo</em>, the source of the darkness that made darkness. Two very different ways of knowing, one carried in genealogy and close watching of the world, one in mathematics and telescopes, have both come to stand at the edge of the same question, and neither has stepped over it.</p>
</section>

<section class="kumu-section kumu-reveal">
  <kumu-passage wa="1" lines="12-14" title="Hanau ka po"></kumu-passage>
  <p>And then, with no maker standing outside it, <em>“Hanau ka po,”</em> the night gave birth.</p>
  <p><em>Hānau</em> carries the whole Kumulipo. It appears well over three hundred times in Beckwith’s text, and almost nothing in the chant comes into being any other way. Nothing is built, placed, commanded or spoken into existence. Things are born. And to be born is to have a parent, and to have a parent is to belong to a line, so this one verb quietly turns everything that exists into family. Pō, which so many traditions treat as the blank before creation, is here the first parent. She doesn’t wait to be filled with light. She gives birth. The chant holds onto that for seven wā; when the fish are born in the second wā, their parents are two nights, Pō-uliuli and Pō-wehiwehi (lines 136–138), and the parent nights keep being renamed, wā by wā, as the darkness slowly thins.</p>
  <p>The first ones born are a pair: <em>Kumulipo</em>, a male, and <em>Pōʻele</em>, a female, both <em>i ka pō</em>. One carries the name of source and deep dark; the other carries <em>pō</em> and <em>ʻele</em>, the black of night. They are less like characters than like two complementary principles, and the chant understands complementarity the way it understands everything, as a pairing that makes further birth possible. Sea and land will be paired before this wā is out. Nights will be paired as parents. And the line sung over every creature from line 34 onward, “man for the narrow stream, woman for the broad stream,” is waiting for the eighth wā to become the birth of people.</p>
  <p>There is a strange echo of this in physics, and it is not a metaphor. When enough energy is concentrated in one place, matter appears out of it, and it always appears in pairs. A burst of energy becomes an electron and its opposite, the positron, identical in mass and opposite in charge. Carl Anderson found the positron in 1933 in the tracks of cosmic rays, shortly after Paul Dirac’s equations had predicted it (<src ref="anderson-1933">Anderson 1933</src>), and pair creation has been observed countless times since. In the earliest universe this happened everywhere: matter and antimatter were born together, in pairs, out of heat. Why any matter survived instead of every pair annihilating back into light is still one of the open questions of cosmology; a tiny imbalance in favour of matter left behind everything that now exists. The Kumulipo’s first birth out of Pō is a pair of opposites, male and female, source and black night. Physics’ first births out of heat were pairs of opposites too.</p>
  <p>Niels Bohr had his own word for opposites that belong together. In 1927 he argued that light and matter show two faces, wave and particle, that can never be seen in the same experiment and yet are both needed for a full description; he called this complementarity (<src ref="bohr-1928">Bohr 1928</src>). An electron is not sometimes a wave and sometimes a particle. It is something that needs both pictures to be understood, and that cannot be captured by either one alone. Bohr later took the yin-yang symbol for his coat of arms, which says something about how far beyond physics he thought the idea reached. Kumulipo and Pōʻele are not wave and particle. But the chant understands its first pair the way Bohr understood his: as two that make sense only together, and out of whose pairing everything else follows.</p>
  <p>This is the passage where physics is most interesting to think alongside, because the questions it has been forced to ask sound so much like it. In quantum field theory, the framework underneath almost all of particle physics, the emptiest possible state, the vacuum, turns out to have structure and measurable effects. Hendrik Casimir predicted in 1948 that two uncharged metal plates held very close together in a vacuum would be pushed toward each other, because of how the vacuum is constrained between them; Steven Lamoreaux measured that force in 1997 (<src ref="lamoreaux-1997">Lamoreaux 1997</src>). The “nothing” of physics has potential in it that shapes what can happen. Quantum mechanics also describes entanglement: two particles that have interacted can share one state, so that what is found in one is bound up with what is found in the other in a way no description of either alone can capture. Alain Aspect’s experiments in 1982 showed this clearly (<src ref="aspect-1982">Aspect et al. 1982</src>), and in 2015 Bas Hensen’s team closed the last loopholes using electrons more than a kilometre apart (<src ref="hensen-2015">Hensen et al. 2015</src>). Relationship, in that part of physics, is as real as the things that are related.</p>
  <p>Some physicists push that further, and here I want to mark the line between what has been measured and what is being argued. Carlo Rovelli has proposed that the properties of any physical system exist only in relation to other systems, so that there is no view from nowhere (<src ref="rovelli-1996">Rovelli 1996</src>); that is an interpretation, and physicists debate it. Philip Anderson argued that at every new level of complexity genuinely new properties emerge, properties you couldn’t read off the level beneath, and he put it in three words, “more is different” (<src ref="anderson-1972">Anderson 1972</src>). Pō isn’t a quantum vacuum, and <em>hānau</em> isn’t a measurement. Still, the chant and the physics are worrying at the same knot. How does a definite form arise out of a condition that isn’t yet a form? Is a thing what it is in itself, or what it is in relation? Does the world assemble from parts, or does it emerge from something deeper that already holds its possibilities? Physics answers with equations and experiments, and its answers are still incomplete. The Kumulipo answers with a darkness that gives birth to a pair.</p>
</section>

<section class="kumu-section kumu-reveal">
  <kumu-passage wa="1" lines="15-25" title="Born was the coral polyp"></kumu-passage>
  <p>The first living thing the night gives birth to is the coral polyp, <em>ʻuku-koʻakoʻa</em>, and the line is careful in a way that’s easy to read past. Born was the coral polyp, born was the coral, came forth. The tiny animal and the reef it builds are named separately and in that order, the maker first and then what it makes. Whoever composed this knew that the hard coral of the reef is the work of something small and alive.</p>
  <p>Modern biology adds a turn to that line. Reef-building corals live with single-celled algae inside their own tissue. The algae photosynthesise and pass food to the coral; the coral shelters them and feeds them nutrients. Leonard Muscatine and James Porter argued in 1977 that this partnership is what lets reefs flourish in tropical water that is otherwise poor in food (<src ref="muscatine-porter-1977">Muscatine &amp; Porter 1977</src>). So the first living being of the Kumulipo is, looked at under a microscope, already two beings in relationship. A genealogy that will spend two thousand lines on pairings begins its account of life with a creature that is itself a pairing.</p>
  <p>The line is exact about birth in another way. A coral reef is built by budding: a single polyp settles on rock and divides, and divides again, each new polyp a genetic copy of the first, until thousands of them share one living sheet of tissue over the limestone they lay down together. Born was the coral polyp, born was the coral. The reef is quite literally the polyp’s offspring. Corals also reproduce the other way, by sex, and they do it with startling coordination. On the Great Barrier Reef, Russell Babcock and his colleagues recorded more than a hundred species of coral releasing their eggs and sperm into the water within a few nights of each other, timed to the moon and the season (<src ref="babcock-1986">Babcock et al. 1986</src>). The reef spawns by the night sky. A chant that keeps time by Makaliʻi and keeps its nights as ancestors begins its living genealogy with an animal that reproduces by the moon.</p>
  <p>It also begins where life on Earth seems to have begun. The oldest broadly accepted evidence of life is marine and communal: stromatolites in Western Australia, layered mounds built by microbial mats about 3.43 billion years ago, which Abigail Allwood and her colleagues described as an ancient reef (<src ref="allwood-2006">Allwood et al. 2006</src>). Older traces have been claimed, like tube-shaped structures in Quebec rocks that may be 3.77 billion years old or more, and those claims are still argued over (<src ref="dodd-2017">Dodd et al. 2017</src>). Animals came much later. The cnidarians, the group that includes corals, are among the earliest branches of the animal tree, though the exact order of the very first branches is still being worked out from genome-scale comparisons (<src ref="dunn-2008">Dunn et al. 2008</src>). The sea stars, urchins and sea cucumbers that follow the coral in these lines, and the shelled molluscs after them, are known as fossils from more than five hundred million years ago. The chant’s first creatures sit, in broad outline, near the root of the animal family.</p>
  <p>Then the reef fills, and the formula repeats with a kind of patience. <em>Hānau</em> a creature, <em>kana keiki</em> its child, <em>puka</em> it came forth. The grub that heaps up earth and its child the earthworm. The starfish and the small starfish. The sea cucumber and the small sea cucumber. Then the urchins, five kinds of them, told apart by their spines and their shapes: the short-spiked, the smooth, the long-spiked, the ring-shaped, the thin-spiked (lines 16–23).</p>
  <kumu-passage wa="1" lines="26-33" title="His child came forth"></kumu-passage>
  <p>What the pairs record is a way of knowing the shore. Often the “child” is a smaller version of the parent, the big limpet and the small <em>ʻopihi</em>, the cowry and the small cowry. Sometimes the child is a related but different creature, the mussel and the hermit crab, the naka and the rock oyster. This is the reef sorted by resemblance, size, place and association, the way people who gathered on it for generations came to know it, and the knowledge is kept as kinship. Evolutionary biology also arranges living things into one branching family with a deep history. The two arrangements are drawn on different grounds; one follows descent through time, the other likeness and relation on the reef. They agree that the simplest creatures of the sea stand near the beginning, and that everything after them is related to them. And the list keeps moving. Its last births here are the freshwater shellfish, <em>“Hanau ka Wi, o ke Kiki kana keiki”</em> (line 33). The genealogy has followed the water inland, up out of the sea and into the streams, which is exactly where the next part of the wā begins.</p>
</section>

<section class="kumu-section kumu-reveal">
  <kumu-passage wa="1" lines="34-39" title="Guarded by the fern living on land"></kumu-passage>
  <p>From line 34 the rhythm changes. A being is born <em>noho i kai</em>, living in the sea, and a being <em>noho i uka</em>, living inland, guards it. <em>Kiaʻi</em> is to watch over, to keep. Then come five lines that will return, nearly unchanged, after every pair, and the chant does this thirteen times. Over those seventy-eight lines the shoreline of the islands turns into a line of guardians.</p>
  <p>Listen to the names and the pairing is already audible. The <em>ekaha</em> moss of the sea and the <em>ekahakaha</em> fern of the land. The <em>kele</em> seaweed and the <em>ekele</em> plant. The <em>kala</em> seaweed and the <em>ʻākala</em> vine. The hairy seaweed <em>huluwaena</em> and the hairy <em>huluhulu-ʻieʻie</em> vine (lines 35–108). In some pairs the likeness is in the body as well, the hairy seaweed kept by the hairy vine. In others it lives only in the sound. Either way, the language won’t let sea and land be strangers to each other.</p>
  <p>Read across all thirteen pairs, this is a watershed. The <em>ahupuaʻa</em>, the land division that runs from the uplands to the sea, worked on the same understanding: what happens in the forest reaches the stream, what the stream carries reaches the shore, and the reef and the fishpond depend on everything above them. Ecology today describes the same flows in its own terms, nutrients and sediment and fresh water moving from land to sea and shaping what can live on the coast. The guardian line puts kuleana into that picture. The upland being doesn’t just sit above the shore being; it watches over it. The relationship between <em>uka</em> and <em>kai</em> is something that has to be kept.</p>
  <p>The modern record of what happens when it isn’t kept is a hard one. Where upland forest is cleared, rain carries soil down the streams instead of soaking into the ground, and the sediment settles over the reef, clouding the water and smothering the coral and the algae that feed it. Where too much fertiliser or waste reaches the shore, seaweeds overgrow the reef. Coastal ecologists now speak of “ridge to reef” management, which is the <em>ahupuaʻa</em> described again in the language of conservation planning. Systems scientists have a general name for what the guardian pairs describe: a coupled system, in which two parts are joined by flows and feedback so that neither can be understood, or kept healthy, by looking at it alone. The chant’s way of saying that is shorter. The fern keeps the moss.</p>
  <p>Biology does offer one real line of descent running through these pairs. Land plants come from green algae that once lived in water, and the move onto land was one of the great transitions in the history of life (<src ref="delwiche-cooper-2015">Delwiche &amp; Cooper 2015</src>). Many of the seaweeds the chant names, though, are red and brown algae, only distantly related to anything on land. The chant pairs by name, by place and by care, and its claim, that these belong to each other, stands on that ground rather than on lineage.</p>
  <kumu-passage wa="1" lines="107-111" title="The last of the thirteen"></kumu-passage>
  <p>The refrain itself is three small statements, and each one carries weight. <em>“He po uheʻe i ka wawa,”</em> darkness slips into light, Beckwith says; even in a wā that will close in night, the dark is moving. <em>“He nuku, he wai ka ʻai a ka laʻau,”</em> earth and water are the food of the plant, which is simply true. And <em>“O ke Akua ke komo, ʻaʻoe komo kanaka,”</em> the god enters, man cannot enter, a reminder of where we are in the genealogy. The world is already full and paired and fed, and people haven’t been born into it yet. The food line will keep changing as the chant goes on: in the second wā earth and sea are the food of the fish, in the third, fruit and flesh are the food of the bird. Over four wā that single line becomes a small, exact survey of who is fed by what.</p>
  <p>The plant line holds a small surprise. Earth and water are the food of the plant, and anyone who has grown kalo knows that is true: no water, no growth; poor soil, poor growth. What the last four centuries of science added is that most of a plant’s body comes from somewhere you can’t see. A tree or a taro corm is built mostly of carbon, and that carbon comes out of the air, drawn in through the leaves as carbon dioxide and joined to water using the energy of sunlight. Water from below and the soil’s nutrients are essential; the bulk of the plant is air, made solid by light. The chant puts its food line right next to <em>“He po uheʻe i ka wawa,”</em> darkness slipping into light. Read together, the two lines of the refrain come close to the whole of photosynthesis: water and earth from below, and a light that is beginning to arrive. It is the light that will feed everything born after the plants, and the chant has the plants born first, in the dark, already eating.</p>
</section>

<section class="kumu-section kumu-reveal">
  <kumu-passage wa="1" lines="112-122" title="Still it is night"></kumu-passage>
  <p>After the last pair a figure walks through: <em>“O ke kane huawai, Akua kena,”</em> the man with the water gourd, he is a god. Water from his gourd makes the withered vine flourish and the plant’s top grow freely. Beckwith doesn’t name him in her English, and I’ll leave him unnamed too. What he brings is water, and what water brings is growth.</p>
  <p>Then the chant does something it does nowhere else so densely. <em>“O piha, o pihapiha,”</em> fruitful, very fruitful. <em>“O piha-u, o piha-a, o piha-e, o piha-o,”</em> spreading here, there, this way, that way. <em>Piha</em> is fullness, and the chant spreads it the way abundance spreads, by repeating it and then turning it through vowel after vowel, <em>u, a, e, o</em>, as though the fullness were moving out across the sounds of the language. Then: <em>“O ke koʻo honua paʻa ka lani,”</em> propping up earth, holding up the sky. The earth and sky that were overturning in the first two lines now stand, held and supported.</p>
  <p>Set the end of the wā against its beginning and the arc is clear. It opened with <em>kahuli</em>, everything overturning, heat and turning and darkness without form. It closes with fullness spreading in every direction and with earth and sky propped and steady. In between, nothing was imposed from outside. A darkness gave birth to a pair; the pair began a reef; the reef was joined to the land by guardians; water brought growth; and the growth became <em>piha</em>. This is the movement that complexity science studies under the name of self-organisation: order that is not designed but arises from relationships and flows, the way a reef organises itself out of polyps, algae, currents and light, and keeps itself steady only as long as those flows continue (<src ref="prigogine-1978">Prigogine 1978</src>). The first wā tells that whole movement once, in small. The fifteen that follow tell it again and again, each time with more kinds of beings in the family.</p>
  <p>And after all of that, <em>“O lewa ke au, ia Kumulipo ka po,”</em> the time swings on, this night of Kumulipo. <em>“Po—no.”</em> Still it is night.</p>
  <p>The chant could easily have closed its first wā in light. It has a reef, a shoreline, streams, plants fed by earth and water, a god bringing growth, a sky held up. It says the night goes on. That choice says something about value. A world can be whole, abundant and related while it is still dark, before any person is there to see it, and the worth of the reef and the fern doesn’t wait on an observer. When light comes, it will come into a world that was already complete. The chant holds that note through six more wā, closing each with <em>“Po—no,”</em> until people are born in the eighth and the refrain finally turns, <em>“Ua ao,”</em> it is day.</p>
  <p>The night continues into <a href="#km-wa-02">Wā ʻElua</a>, where a male darkness and a female darkness become the parents of the fish. For the whole chant, return to <a href="#km-kumulipo">the Kumulipo</a>.</p>
</section>

<details class="kumu-research">
  <summary>Research notes for this wā</summary>
  <div class="kumu-research__body">
    <p><strong>The chant text.</strong> Hawaiian and English are from Beckwith’s 1951 edition, read through David Stampe’s line-by-line interlinear. Line references in the writing are to that numbering. Glosses of single words that are not Beckwith’s own English are drawn from the chant’s own usage, not from a dictionary that has been checked for this platform.</p>
    <p><strong>Line 81.</strong> Line 81 is blank in the interlinear. The refrain pattern around it shows that <em>“O ke Akua ke komo, ʻaʻoe komo kanaka”</em> belongs there, and the chant view shows that line faintly, marked as supplied. It has not yet been checked against Beckwith’s printed page or Kalākaua’s 1889 Hawaiian text (<src ref="kalakaua-1889">Kalākaua 1889</src>).</p>
    <p><strong>How firm the science is.</strong> The expanding, cooling universe, the microwave background and its measured age, the cosmic phase transitions including electroweak symmetry breaking and the Higgs boson, the Pleiades’ age of about 112 million years, pair creation and the positron, wave–particle complementarity, the Casimir force, entanglement, the 3.43-billion-year stromatolites, the rise of atmospheric oxygen about 2.4 billion years ago, coral budding, symbiosis and moon-timed mass spawning, the origin of land plants from green algae, the carbon of plants coming from the air, sediment damage to reefs, and self-organisation in systems far from equilibrium are established findings. Inflation is the leading account of the earliest moments but is not directly confirmed. The Hartle–Hawking proposal and Rovelli’s relational interpretation are theoretical and debated. Claims of life older than 3.5 billion years, including the Quebec structures, are contested. How life began is unknown: Miller’s experiment showed that building blocks form readily, and the RNA world and hydrothermal-vent origins are leading hypotheses, not results. Why matter outlasted antimatter is unexplained. The order of the earliest animal branches is still unsettled.</p>
    <p><strong>Makaliʻi and the Makahiki.</strong> That the rising of Makaliʻi at dusk opens the Makahiki season is widely recorded Hawaiian tradition; no source for it has yet been read for this writing.</p>
    <p><strong>How the sources were read.</strong> Every scientific paper cited here was confirmed through its publication record; for most, only the record or abstract was read, and the finding cited is the one the paper states for itself. Each source’s status is shown in the Connections view.</p>
  </div>
</details>

<kumu-connections>{"concepts":[
 {"kind":"hawaiian","name":"Au: time that moves like water","passage":"1-5","note":"Time at the opening, time that swings at line 121, a current born at line 1531.","refs":["beckwith-1951"],"links":["km-wa-11"]},
 {"kind":"hawaiian","name":"Kahuli: transformation","passage":"1-2","refs":["beckwith-1951"]},
 {"kind":"hawaiian","name":"Kumu and lipo: the name of the chant","passage":"6-12","refs":["beckwith-1951"]},
 {"kind":"cosmology","name":"An evolving universe, and what lies behind it","passage":"1-12","refs":["penzias-wilson-1965","planck-2018","guth-1981","hartle-hawking-1983"]},
 {"kind":"physics","name":"Kahuli: the phase transitions of a cooling universe","passage":"1-2","refs":["atlas-2012"]},
 {"kind":"cosmology","name":"Makaliʻi: a young cluster, a season of Lono","passage":"5","refs":["dahm-2015"],"links":["km-wa-16","km-mahina"]},
 {"kind":"biology","name":"Walewale: slime that remade the earth","passage":"6","refs":["miller-1953","gilbert-1986","weiss-2016","lyons-2014"]},
 {"kind":"hawaiian","name":"Hānau and Pō: darkness as parent","passage":"12-14","refs":["beckwith-1951"],"links":["km-wa-02","km-wa-08"]},
 {"kind":"physics","name":"A vacuum with potential; relation as real","passage":"12-14","refs":["lamoreaux-1997","aspect-1982","hensen-2015","rovelli-1996"]},
 {"kind":"physics","name":"Born in pairs: pair creation and complementarity","passage":"12-14","refs":["anderson-1933","bohr-1928"],"links":["zh-yinyang"]},
 {"kind":"philosophy","name":"Emergence: more is different","passage":"12-14","refs":["anderson-1972"]},
 {"kind":"biology","name":"The coral as a partnership, born by budding and by the moon","passage":"15","refs":["muscatine-porter-1977","babcock-1986"]},
 {"kind":"biology","name":"Life began in the sea; early animal branches","passage":"15-33","refs":["allwood-2006","dodd-2017","dunn-2008"]},
 {"kind":"ecology","name":"Kai and uka: a watershed of guardians","passage":"34-111","refs":["beckwith-1951","delwiche-cooper-2015"],"links":["km-malamaina","km-ahupuaa"]},
 {"kind":"ecology","name":"Piha: self-organisation and fullness","passage":"112-122","refs":["prigogine-1978"],"links":["br-cosmology-evolution"]},
 {"kind":"tradition","name":"Beginning in pō elsewhere","note":"Shared ancestry with Tahitian and Māori beginnings in pō; independent parallels in Kemet’s Nun and the Vedic Nāsadīya hymn.","links":["th-taaroa","mi-te-po","ke-nun","vd-nasadiya"]}
]}</kumu-connections>
`
            },
            {
              id:       'km-wa-02',
              num:      'KM·W02',
              title:    'Wā ʻElua — Born of Two Nights',
              readTime: '30 min',
              image:    'assets/images/kumulipo/wa-2.png',
              content: `
<section class="kumu-hero kumu-reveal">
  <p class="kumu-hero__eyebrow">Kumulipo · Ka Wā ʻElua · Lines 123–272</p>
  <h2 class="kumu-hero__title">Wā ʻElua — Born of Two Nights</h2>
  <p class="kumu-hero__subtitle">The fish, the open sea, and the guardians of the shore</p>
</section>

<section class="kumu-section kumu-reveal">
  <kumu-passage wa="2" lines="123-137" title="Pō-uliuli the male, Pō-wehiwehi the female"></kumu-passage>
  <p class="lead">The first wā began in conditions and ended in a fullness that was still night. The second begins with parents. <em>“Hanau kama a ka Powehiwehi,”</em> a child is born to Pō-wehiwehi, cradled in the arms of Pō-uliuli. Then comes a passage so bodily and so strange that Beckwith marks her own English with question marks: a wrestler and a pusher, a sacred scent from a gourd stem, a stench that breaks forth, one who swells and straddles, and then <em>“O na wai ehiku e lana wale,”</em> the seven waters just float (<src ref="beckwith-1951" at="lines 124–131">lines 124–131</src>). Whatever every word meant to its first listeners, the movement is clear. This is a conception and a birth, and what is born swims. <em>“Hanau kama a hilu, a holo,”</em> born is the child of the <em>hilu</em> fish, and it swims, resting with its tail-fin spread.</p>
  <p>Only after the birth does the chant name the parents plainly, and the naming carries the whole wā: <em>“O Pouliuli ke kane, O Powehiwehi ka wahine,”</em> Pō-uliuli the male, Pō-wehiwehi the female. In the first wā Pō was a single source, a darkness that gave birth. Here the darkness has divided into two, and the two are a couple. The chant explains their names itself, at the far end of the wā, where the little ones seek <em>ke au ia uliuli</em>, the dark places, and the ocean is <em>powehiwehi</em>, very dark and obscure (<src ref="beckwith-1951" at="lines 267–268">lines 267–268</src>). The parents of the fish are the deep blue-black of the open sea and its dim, shadowed water. Pō is no longer only the night before the world. Pō is the ocean at depth, and it is a mother and a father.</p>
  <p>That division into two is the first appearance of something the Kumulipo will never let go of. From here on, almost every birth in the chant comes through a pair, and the pairs are male and female. Biology has its own long story about why that might be. Life reproduced for billions of years by simple division, one cell becoming two copies of itself, as the coral polyp of the first wā still does when it buds. Sexual reproduction, two parents each passing on half of what they carry, arose later in the single-celled ancestors of plants, fungi and animals, and why it took hold so widely is still debated, since it is slower and costlier than cloning. The most widely discussed answer is that mixing two lineages creates variety, and variety lets a line of descendants keep pace with a changing world and with its parasites. However it is explained, the move from one parent to two is one of the great turns in the history of life, and the Kumulipo places it exactly here: after the coral, before the fish, darkness becomes male and female.</p>
</section>

<section class="kumu-section kumu-reveal">
  <kumu-passage wa="2" lines="138-145" title="I ke kai la holo"></kumu-passage>
  <p>Then the rhythm changes completely. Each line now carries two births and ends on the same phrase, <em>i ke kai la holo</em>, in the sea there swimming. Twenty-nine lines end that way. Born is the shark, born the goatfish; born the aku, born the ʻahi; born the ʻōpelu, born the akule (<src ref="beckwith-1951" at="lines 138–166">lines 138–166</src>). Read aloud, the passage moves like a school turning together, every line flashing the same way at its end. A chant meant to be carried in memory and voice builds its knowledge this way for good reason. The repetition carries the voice, and the voice carries the list.</p>
  <p>The list is knowledge, not ornament. Some pairs are joined by sound, <em>mau</em> and <em>maumau</em>, <em>nake</em> and <em>make</em>, <em>ehu</em> and <em>nehu</em>. Others record life stages. <em>“Hanau ka ʻAmaʻama, hanau ka ʻAnae,”</em> born is the mullet, born the adult mullet (<src ref="beckwith-1951" at="line 152">line 152</src>): the same fish at two sizes, named apart by people who raised mullet in fishponds and needed to know which was which. A little later the <em>pahaha</em>, the young mullet, gets a guardian of its own (<src ref="beckwith-1951" at="line 173">line 173</src>). Others go together as they are caught together, the aku and the ʻahi, the ʻōpelu and the akule, fish of the open water that come in schools and are taken with the same knowledge of season, current and depth (<src ref="beckwith-1951" at="lines 150–151">lines 150–151</src>). This is a fishing people’s ichthyology, and it is set to rhythm.</p>
  <p>The scientific history of fishes is the longest chapter in the history of animals with backbones, and the chant’s placement of the fish right after the reef animals fits it well. The first fishes, small and jawless, appear more than 480 million years ago. Jaws came later, out of the bony arches that support the gills, and the jawed fishes that followed, among them the ancestors of sharks, spread through the seas of the Silurian and Devonian periods (<src ref="brazeau-friedman-2015">Brazeau &amp; Friedman 2015</src>). Sharks are older than trees. The <em>manō</em> born in line 139 belongs to a lineage that has been swimming for more than four hundred million years, through every mass extinction since. And the fishes are not a side branch on the way to something else. One group of them, the lobe-finned fishes, gave rise to every four-limbed animal that ever lived. The bones of the human arm, one bone, then two, then many small ones, are the bones of a fish’s fin. When the Kumulipo sets the fish before the crawling things and the crawling things before people, it is following, in broad outline, the order in which those bodies were built.</p>
  <p>The very first pair, though, holds a creature that breaks the pattern. <em>“Hanau ka iʻa, hanau ka Naiʻa i ke kai la holo,”</em> born is the fish, born the porpoise, in the sea there swimming (<src ref="beckwith-1951" at="line 138">line 138</src>). Dolphins and porpoises are mammals. They breathe air, nurse their young and carry in their flippers the bones of a hand. Their ancestors walked on land, and the fossil record shows their return to the sea in unusual detail. In 2007 Hans Thewissen and his colleagues described a small, deer-like animal from India, about 48 million years old, whose dense bones show it already spent much of its life wading, and they placed it close to the origin of whales (<src ref="thewissen-2007">Thewissen et al. 2007</src>). By descent, the <em>naiʻa</em> is closer to the pig of the fifth wā than to the shark beside it.</p>
  <p>The chant is not mistaken here. It is answering a different question. It orders living things by where they live and how they move, and in that order the porpoise belongs with the fish, born of the same nights, swimming in the same sea. Evolutionary biology orders them by descent, and in that order the porpoise is a land mammal that went back to the water. Each is a true description built for its own purpose. And there is something quietly precise in the line itself. The porpoise is not simply listed as one more <em>iʻa</em>. <em>Naiʻa</em> stands beside <em>iʻa</em> as its pair, the way every pair in this passage sets two related but different beings side by side, as if the composer knew it was a fish, and also not quite.</p>
  <p>The way the fish move has its own science, too. A school of akule turning as one has no leader. Each fish follows a few simple rules about the fish nearest it: stay close, don’t collide, match their direction. Out of those local rules comes the coordinated shape of the whole school, wheeling and splitting around a predator and closing again. Iain Couzin and his colleagues showed with computer models that small changes in those rules shift a group from a loose swarm to a tight rotating ring to a school moving in one direction (<src ref="couzin-2002">Couzin et al. 2002</src>). The school is a textbook case of emergence: a pattern no single fish intends, arising from relationships among them. The chant’s own lines, two births to a line and every line turning on <em>i ke kai la holo</em>, move the same way.</p>
</section>

<section class="kumu-section kumu-reveal">
  <kumu-passage wa="2" lines="167-172" title="The nenue and the lauhue"></kumu-passage>
  <p>At line 167 the guardians return. A fish is born <em>noho i kai</em>, living in the sea, and a being of the land is born to watch over it, fifteen times over. The echoes are denser than in the first wā: the <em>weke</em> fish and the <em>wauke</em> plant, the <em>ʻaʻawa</em> and the <em>ʻawa</em>, the <em>kauwila</em> eel and the <em>kauila</em> tree, the <em>laumilo</em> eel and the <em>milo</em>, the <em>umaumalei</em> eel and the <em>ʻūlei</em> (<src ref="beckwith-1951" at="lines 197–240">lines 197–240</src>).</p>
  <kumu-passage wa="2" lines="233-240" title="Weke and wauke, ʻaʻawa and ʻawa"></kumu-passage>
  <p>Look at who the guardians are. Wauke, whose bark was beaten into kapa. ʻAwa, the drink of ceremony and welcome. Kukui, the candlenut, for light and oil. Kou and milo, the shade trees of the shore whose wood became bowls. Hau, for cordage and for the booms of canoes. The uhi yam. Most of these were carried to the islands in voyaging canoes, planted and tended. The fish of the sea are joined, name by name, to the plants on which island life depended, so the shoreline this passage describes is not wilderness. It is the inhabited, worked edge between the reef and the garden, the place where the <em>loko iʻa</em>, the fishponds, were built, where fresh water from the streams met the sea and fed the fish that people raised. The guardian pairs read here less like a list of species than like a map of a living coast.</p>
  <p>The refrain has changed as well, by one word that matters. In the first wā it said <em>“he nuku, he wai ka ʻai a ka laʻau,”</em> earth and fresh water are the food of the plant. Here it says <em>“he nuku, he kai ka ʻai a ka iʻa,”</em> earth and sea are the food of the fish (<src ref="beckwith-1951" at="line 170">line 170</src>). <em>Wai</em> becomes <em>kai</em>, <em>laʻau</em> becomes <em>iʻa</em>. Plants are fed by fresh water, fish by the sea. The interlinear text repeats Beckwith’s English from the first wā under this new line, so the passages here show “the food of the plant” beneath a Hawaiian line that no longer says it; the Hawaiian is the line to trust. The frame of the refrain stays still while the one word that has to change, changes. It is the same kind of care that names the mullet at two sizes.</p>
  <p>That small word, <em>kai</em>, is also good ecology. The fish of a Hawaiian reef are fed by the sea in the most literal way. Most reef fish begin life as tiny larvae drifting in open water for weeks, feeding on plankton, before they settle onto a reef that may be far from where they were spawned. Reefs are linked to each other through the sea that carries their young, and the reef’s own food web rests on plankton, on algae, and on nutrients that arrive from the deep and from the land. Earth and sea are the food of the fish.</p>
</section>

<section class="kumu-section kumu-reveal">
  <kumu-passage wa="2" lines="191-192" title="The ʻoʻopu of sea and stream"></kumu-passage>
  <p>One pair is different from all the others. <em>“Hanau ka ʻOʻopukai noho i kai, Kiaʻi ia e ka ʻOʻopuwai noho i uka,”</em> born is the ʻoʻopu living in the sea, guarded by the ʻoʻopu living in fresh water (<src ref="beckwith-1951" at="lines 191–192">lines 191–192</src>). Here the guardian is not a plant but a fish with the same name, told apart only by its water, <em>kai</em> and <em>wai</em>.</p>
  <p>Hawaiʻi’s native stream gobies, the ʻoʻopu, live a double life that biologists call amphidromy. They spawn in the streams; the newly hatched larvae are swept down to the ocean, where they drift and grow for months; and the young fish then gather at the stream mouths and climb back into the mountains, where they spend their adult lives. Some climb waterfalls tens of metres high. One species, the ʻoʻopu nōpili, climbs with its mouth as a sucker, and Joshua Cullen and his colleagues showed that it uses the same mouth movements for feeding on algae and for inching up wet rock, an old ability put to a new use (<src ref="cullen-2013">Cullen et al. 2013</src>). An ʻoʻopu is a creature of both <em>kai</em> and <em>wai</em>, and its life depends on the stream running unbroken from the mountain to the sea.</p>
  <p>Whether the composer had that life cycle in mind can’t be known, and the chant’s sea ʻoʻopu may be one of the marine gobies rather than a stream fish in its ocean stage. But the line names exactly the relationship the fish embodies, and names it as guardianship. Hawaiʻi has had to learn the same thing in hard ways: where streams were diverted for plantations, or blocked, the ʻoʻopu couldn’t complete their lives, and the fight to return water to those streams has been a long one. The pairing of sea-ʻoʻopu and stream-ʻoʻopu reads now like a statement of what has to stay connected, and of whose job it is to keep it so.</p>
</section>

<section class="kumu-section kumu-reveal">
  <kumu-passage wa="2" lines="251-262" title="The train passing by"></kumu-passage>
  <p>After the last guardian pair the chant leaves the shore for the open ocean, and the creature that leads it there is the <em>palaoa</em>. Born is the palaoa living in the sea, guarded by the <em>aoa</em> on land; then <em>“O ke kaʻina a palaoa e kaʻi nei,”</em> the train of palaoa passing by, milling in the depths of the sea; the long lines of ʻōpule fish; <em>“Manoa wale ke kai ia lakou,”</em> the sea is thick with them (<src ref="beckwith-1951" at="lines 251–259">lines 251–259</src>). Beckwith translated <em>palaoa</em> as “walrus” and marked her doubt with a question mark. There are no walruses in Hawaiian waters. <em>Palaoa</em> is the word for whale ivory, the material of the <em>lei palaoa</em>, the hooked pendant worn by aliʻi, and the train of great creatures passing in the depths reads far more naturally as whales, most likely the sperm whale whose teeth gave the ivory. A translation, even a careful one, carries the translator’s world.</p>
  <p>Whales were born in the second wā with the porpoise, and the chant gives them a procession of their own at its close. Modern ocean science has found them to be far more than passers-by. Whales feed in the depths and come up to breathe, and near the surface they release plumes of faeces rich in nitrogen and iron. Joe Roman and James McCarthy estimated that in the Gulf of Maine this “whale pump,” together with seals, carries more nitrogen to the sunlit surface waters than all the rivers flowing into it, feeding the plankton on which the whole food web rests (<src ref="roman-mccarthy-2010">Roman &amp; McCarthy 2010</src>). The great creatures milling in the deep are moving the sea’s nourishment upward. The ʻōpule in long lines, the crabs and hard-shelled things, the sea thick with life: in this passage the open ocean is not empty blue. It is a crowded, connected place, and the largest beings in it are part of what keeps it fed.</p>
</section>

<section class="kumu-section kumu-reveal">
  <kumu-passage wa="2" lines="263-272" title="The land disappears into them"></kumu-passage>
  <p>The wā ends by coming back to coral. The polyp of the first wā has become <em>pulehulehu hakoʻakoʻa</em>, innumerable coral ridges, low, heaped up, jagged. <em>“O holi ka pokiʻi i ke au ia uliuli,”</em> the little ones seek the dark places (<src ref="beckwith-1951" at="line 267">line 267</src>). That line describes, very exactly, the largest movement of animals on Earth. Every day, across all the oceans, countless small creatures, copepods, shrimp-like krill, larval fish, spend the daylight hours down in the dark water where hunters that see can’t find them, and rise toward the surface at night to feed. Graeme Hays reviewed why: hiding from predators in darkness by day is worth the long swim, and the migration in turn carries carbon from the surface into the deep (<src ref="hays-2003">Hays 2003</src>). The little ones do seek the dark places, every day, and the sea breathes with their going down and coming up.</p>
  <p>The ocean is very dark, <em>powehiwehi</em>, carrying the name of the mother night the wā began with. <em>“He kai koʻakoʻa no ka uli o Paliuli,”</em> a sea of coral like the green heights of Paliuli, the hidden land of abundance; <em>“O heʻe wale ka ʻaina ia lakou,”</em> the land disappears into them (<src ref="beckwith-1951" at="lines 269–270">lines 269–270</src>). Life in the sea has grown so full that it swallows the shore. The reef, which began as one polyp, has become a landscape as rich as the uplands, and it is compared to Paliuli, as if the sea’s abundance could only be described by borrowing the image of the land’s. In Hawaiʻi that is literally how land is made, too: the low islands of the northwest chain are coral built on the sunken remains of high volcanoes, land the reef kept making after the mountain had gone under.</p>
  <p>And the wā closes inside the night, <em>“Po—no.”</em> The first movement of the Kumulipo filled the shore. The second has filled the ocean, given the darkness a mother and a father, and joined each fish to a guardian on the land. The third will lift life into the air.</p>
  <p>The fish of two nights lead into <a href="#km-wa-03">Wā ʻEkolu</a>, where crawling parents give birth to children that fly. Before them is <a href="#km-wa-01">Wā ʻAkahi</a>, the night that gives birth, and the whole chant is in <a href="#km-kumulipo">the Kumulipo</a>.</p>
</section>

<details class="kumu-research">
  <summary>Research notes for this wā</summary>
  <div class="kumu-research__body">
    <p><strong>The chant text.</strong> Hawaiian and English are from Beckwith’s 1951 edition, read through David Stampe’s interlinear. Beckwith marks lines 124–125 and others with question marks; the readings of that opening passage here stay with what her English says. The interlinear repeats the first wā’s English, “Earth and water are the food of the plant,” beneath the changed Hawaiian refrain of this wā (line 170 and its repeats), which says <em>kai</em> and <em>iʻa</em>: earth and sea are the food of the fish.</p>
    <p><strong>Palaoa.</strong> Beckwith’s “walrus [?]” is her own uncertainty. Reading <em>palaoa</em> as whale, and as the source of whale ivory, follows its well-known use in <em>lei palaoa</em>; it has not yet been checked here against the Pukui–Elbert dictionary.</p>
    <p><strong>The two ʻoʻopu.</strong> Which fish the chant meant by <em>ʻoʻopukai</em> is uncertain; it may be a marine goby. The amphidromous life of the native stream ʻoʻopu is established biology; linking it to this line is an interpretation.</p>
    <p><strong>How firm the science is.</strong> Established: the age and sequence of early fishes and the origin of jaws; the age of the shark lineage; four-limbed animals descending from lobe-finned fishes; the land ancestry of whales; amphidromy and waterfall climbing in Hawaiian gobies; the drifting larval stage of most reef fish; diel vertical migration; whales recycling nutrients to surface waters (the Gulf of Maine estimate is one study’s figure). Leading but debated: why sexual reproduction became so widespread. Established as a model, still being tested in real animals: how simple local rules produce the shapes of schools.</p>
    <p><strong>How the sources were read.</strong> Each scientific paper was confirmed through its publication record; for most, only the record or abstract was read, and the finding cited is the one the paper states for itself.</p>
  </div>
</details>

<kumu-connections>{"concepts":[
 {"kind":"hawaiian","name":"Pō as a pair: Pō-uliuli and Pō-wehiwehi","passage":"123-137","note":"Darkness becomes male and female; the fish are their children.","refs":["beckwith-1951"],"links":["km-wa-01"]},
 {"kind":"biology","name":"From one parent to two","passage":"123-137","note":"Budding in the first wā, a male and female night in the second.","links":["km-wa-01"]},
 {"kind":"hawaiian","name":"Names for life stages","passage":"138-145","note":"ʻAmaʻama and ʻanae, and the pahaha: the mullet at different sizes.","refs":["beckwith-1951"]},
 {"kind":"biology","name":"The long history of fishes","passage":"138-145","note":"Jawless fishes, the origin of jaws, sharks older than trees, the fin inside the human arm.","refs":["brazeau-friedman-2015"],"links":["km-wa-04"]},
 {"kind":"biology","name":"The porpoise: a fish by habitat, a mammal by descent","passage":"138-145","refs":["thewissen-2007"],"links":["km-wa-05"]},
 {"kind":"philosophy","name":"The school: emergence without a leader","passage":"138-145","refs":["couzin-2002"],"links":["br-cosmology-evolution"]},
 {"kind":"hawaiian","name":"The refrain changes: kai and iʻa","passage":"167-172","note":"Earth and sea are the food of the fish (line 170).","refs":["beckwith-1951"]},
 {"kind":"ecology","name":"Guardians as the cultivated plants of the shore","passage":"233-240","note":"Wauke, ʻawa, kukui, kou, milo, hau, uhi; the coast of the fishponds.","links":["km-malamaina","km-ahupuaa"]},
 {"kind":"ecology","name":"The ʻoʻopu: one life between sea and stream","passage":"191-192","refs":["cullen-2013"],"links":["km-ahupuaa"]},
 {"kind":"history","name":"Palaoa: walrus or whale?","passage":"251-262","note":"Beckwith’s query, and whale ivory in the lei palaoa."},
 {"kind":"ecology","name":"The whale pump","passage":"251-262","refs":["roman-mccarthy-2010"]},
 {"kind":"ecology","name":"The little ones seek the dark places","passage":"263-272","note":"Diel vertical migration, the largest daily movement of animals on Earth.","refs":["hays-2003"]},
 {"kind":"hawaiian","name":"Coral returns as a landscape","passage":"263-272","note":"Innumerable coral ridges; the land disappears into them.","links":["km-wa-01"]}
]}</kumu-connections>
`
            },
            {
              id:       'km-wa-03',
              num:      'KM·W03',
              title:    'Wā ʻEkolu — The Ones That Flew',
              readTime: '30 min',
              image:    'assets/images/kumulipo/wa-3.png',
              content: `
<section class="kumu-hero kumu-reveal">
  <p class="kumu-hero__eyebrow">Kumulipo · Ka Wā ʻEkolu · Lines 273–377</p>
  <h2 class="kumu-hero__title">Wā ʻEkolu — The Ones That Flew</h2>
  <p class="kumu-hero__subtitle">Flight, the birds of forest and shore, and the first breaking of dawn</p>
</section>

<section class="kumu-section kumu-reveal">
  <kumu-passage wa="3" lines="273-281" title="Overshadowed was the sea, overshadowed the land"></kumu-passage>
  <p class="lead">The third wā opens on a pair again, <em>“O kane ia, o ka wahine kela,”</em> a male this, the female that, and gives each of them a time. The male is born <em>i ke auau po-ʻeleʻele</em>, in the time of black darkness; the female <em>i ke auau po-haha</em>, in the time of groping in the darkness. A few lines on they are named outright, Pō-ʻeleʻele and Pōhaha (<src ref="beckwith-1951" at="lines 282–283">lines 282–283</src>). The nights of the second wā were the deep blue-black and the dim of the open ocean. These nights have texture. One is simply black. The other is a darkness in which something is reaching, feeling its way forward with its hands. Pō has begun to move toward something, even if it can’t see what.</p>
  <p>Their shadow falls over everything at once. <em>Hoʻohaha</em>, overshadowed, the sea; overshadowed the land, the streams, the mountains, even <em>ka po-niuauaeʻaeʻa</em>, the dimly brightening night. Then a plant grows in that shadow, the <em>haha</em>, putting out nine dark leaves, and the chant calls them <em>“lau palaialiʻi,”</em> leaves of high chiefs (<src ref="beckwith-1951" at="lines 279–281">lines 279–281</src>). Before a single bird has been born, the language of rank has slipped into the genealogy. The Kumulipo never forgets for long whose chant it is.</p>
</section>

<section class="kumu-section kumu-reveal">
  <kumu-passage wa="3" lines="285-296" title="Puka kana keiki, lele"></kumu-passage>
  <p>Then the formula that gives this wā its name. It is two lines long and it never varies. <em>Hānau</em> a parent, <em>ka makua</em>; <em>puka kana keiki</em>, out came its child, and the child <em>lele</em>, flew. The wood borer’s child is a flying thing. The caterpillar’s child is a moth. The ant’s child is a dragonfly; the grub’s, a grasshopper; the pinworm’s, a fly. Then the parent is <em>hualua</em>, which Beckwith renders, with a question mark, as an egg, and the child is <em>manu</em>, a bird. Every parent belongs to the ground or the wood. Every child belongs to the air. Line after line, the earth gives rise to the sky.</p>
  <p>One of these pairs is exactly what biology would say. A moth does come out of a caterpillar; they are one animal at two stages of a single life. Inside the pupa the caterpillar’s body is largely broken down and rebuilt from small clusters of cells that were waiting, all along, to become wings, legs and eyes. Insects with this kind of complete metamorphosis, the beetles, moths, butterflies, flies, bees and wasps, are the most diverse animals on Earth, and how such a radical change evolved has long been a puzzle. James Truman and Lynn Riddiford proposed that the larva is in effect an earlier stage of development stretched out into a separate way of life, with the adult body held in reserve until a hormonal signal releases it (<src ref="truman-riddiford-1999">Truman &amp; Riddiford 1999</src>). The caterpillar and the moth are not two beings, one the parent of the other. They are one being that becomes something else. The chant’s whole vocabulary of transformation, the <em>kahuli</em> of the first line, has found a body to live in.</p>
  <p>Insects were among the first animals to live on land and the very first to fly. A large genomic study led by Bernhard Misof dated the origin of insects to more than 470 million years ago and the origin of insect flight to around 400 million (<src ref="misof-2014">Misof et al. 2014</src>), more than a hundred and fifty million years before any animal with a backbone took to the air. When the chant puts the insects first among the ones that fly, it has the order right.</p>
  <p>Other pairs are not life stages at all. An ant doesn’t become a dragonfly, and a pinworm doesn’t become a fly. What the chant records is the most visible fact about many winged insects: they begin as something that crawls, burrows or bores, and they end as something that flies. The caterpillar and the moth make the pattern undeniable, and the chant extends it to the others as kinship. That is also, in a way, what biology found when it looked hard at flight. Powered flight evolved independently at least four times, in insects, in the pterosaurs, in birds and in bats, each lineage arriving at wings from a different starting point. Biologists call this convergent evolution: different lines of descent shaped toward the same solution by the same problem, here the problem of moving through air. The Kumulipo groups the fliers together because they share the act of flying. Evolutionary biology groups them apart because their wings have different histories. But it also has a name for exactly what the chant is noticing, that flight is a real thing the living world keeps arriving at.</p>
  <p>The last parent of the insect list is the one Beckwith was least sure of, <em>hualua</em>, the egg, and its child is the bird. Birds do come from eggs, and the egg itself has a deep history. The shelled egg that can be laid on dry ground, with its own water and food sealed inside, is what let the ancestors of reptiles, birds and mammals break free of the water to breed, and it belongs to the move onto land that the fourth wā will describe. Birds are, in the strictest sense biology has, living dinosaurs. They descend from small, feathered, two-legged dinosaurs of the Jurassic, and the long run of fossils from China and elsewhere showing feathers on animals that could not fly has made the connection one of the best documented transitions in the record (<src ref="brusatte-2015">Brusatte et al. 2015</src>). Feathers came before flight, probably for warmth and display. Then some of those feathered animals took to the air. When the chant’s egg hatches a bird, the child that flies has a very long ancestry indeed.</p>
</section>

<section class="kumu-section kumu-reveal">
  <kumu-passage wa="3" lines="297-310" title="The birds"></kumu-passage>
  <p>Once the bird is born, the list belongs to birds, and it moves through the islands habitat by habitat. It starts on the shore with the <em>ʻūlili</em>, the wandering tattler, parent of the <em>kōlea</em>, the Pacific golden plover, and the <em>ʻakekeke</em>, the turnstone. It goes up into the forest: the <em>ʻelepaio</em>, the <em>ʻapapane</em>, the <em>mamo</em>, the <em>ʻōʻō</em>, the <em>ʻakikiki</em>. It goes out to sea with the <em>mōlī</em>, the albatross, the <em>ʻiwa</em>, the frigate bird, the tropic birds <em>koaʻa</em> and <em>kaula</em> (<src ref="beckwith-1951" at="lines 311–320">lines 311–320</src>). It comes back to the shallows with the curlew and the stilt, <em>kioea</em> and <em>kukuluaeʻo</em>, and ends with the heron, <em>aukuʻu</em>. In about two dozen lines the chant names the birds of every place in the islands, shore, forest, open ocean and marsh.</p>
  <p>Several of the forest birds on that list are members of one of the most remarkable families of animals anywhere. The <em>ʻapapane</em>, the <em>mamo</em> and the <em>ʻakikiki</em> are Hawaiian honeycreepers, and every honeycreeper descends from a single kind of finch that reached the islands across thousands of kilometres of ocean. Heather Lerner and her colleagues, comparing their DNA, dated that arrival to between about seven and six million years ago, and traced how its descendants spread across the islands as new ones rose from the sea (<src ref="lerner-2011">Lerner et al. 2011</src>). From that one ancestor came more than fifty species: thick-billed seed crackers, thin-billed insect hunters, birds with long down-curved bills shaped to the curved flowers of native lobelias, each fitted to its own way of living. Biologists call this adaptive radiation, and Hawaiʻi is one of its classic laboratories. The chant names these birds as children of different parents, each pair its own small line. Their DNA says they are all, more deeply, one family. Both say they belong together in a genealogy.</p>
  <p>The shorebirds tell another story. The <em>kōlea</em> breeds in Alaska and Siberia and spends its winters in Hawaiʻi, flying thousands of kilometres of open ocean twice a year with no place to land. David Johnston and a colleague published one of the first studies of how much fat a plover must carry to make that crossing (<src ref="johnston-1967">Johnston 1967</src>). How it finds the islands is still being worked out. Migratory birds use the sun, the stars and the earth’s magnetic field, and how a bird senses that field is one of the most interesting open questions in biology, because the leading explanation is quantum. In the radical-pair hypothesis, light striking a protein called cryptochrome in the bird’s eye creates a pair of electrons whose spins are entangled, and the earth’s weak magnetic field nudges how that pair evolves, which the bird may perceive as a pattern laid over its vision. Peter Hore and Henrik Mouritsen have set out the evidence and the problems with care (<src ref="hore-mouritsen-2016">Hore &amp; Mouritsen 2016</src>). It is a hypothesis, supported by experiments on songbirds and not yet shown in plovers, but if it holds, the entanglement that physics argues about in the laboratory is part of how a bird finds an island in the middle of the Pacific.</p>
  <p>Hawaiian navigators knew these birds as signs. The <em>kōlea</em> arriving in autumn and leaving in spring marked the seasons and pointed to lands beyond the horizon. Seabirds like the <em>noio</em> and the <em>ʻiwa</em>, which fish at sea by day and return to land at night, showed a canoe where land lay when no land could yet be seen (<a href="#km-hokuleaa">Hōkūleʻa</a>, <a href="#km-starcompass">the star compass</a>). The chant places the birds that never leave the islands beside the birds that come and go across the ocean, and so keeps, inside its genealogy, a record of a world connected far beyond its own shores.</p>
  <p>Some of the names on the list now carry a different weight. The <em>mamo</em> of Hawaiʻi Island has not been seen since the end of the nineteenth century, and the last <em>ʻōʻō</em>, on Kauaʻi, was heard in the late 1980s. The <em>ʻakikiki</em> of Kauaʻi has become one of the rarest birds on Earth. Many surviving forest birds now live only high on the mountains, above the reach of the mosquitoes that carry avian malaria, a disease brought to the islands with introduced birds; Charles van Riper and his colleagues documented how that disease shapes where Hawaiian forest birds can still live (<src ref="vanriper-1986">van Riper et al. 1986</src>). A warming climate is pushing the mosquitoes higher. The chant names these birds as relatives born of the same nights as everything else, and some of those relatives are gone. A genealogy that was once a record of abundance has become, in part, a record of loss, and of a kuleana that hasn’t ended.</p>
</section>

<section class="kumu-section kumu-reveal">
  <kumu-passage wa="3" lines="323-334" title="Hanau manu ka ʻaina, hanau manu ke kai"></kumu-passage>
  <p>The flocks come down to the shore in ranks, settle, cover the beach and the land of Kanehunamoku, Kāne’s hidden island, and the chant sums up everything since line 296 in two short lines: <em>“Hanau manu ka ʻaina, hanau manu ke kai,”</em> land birds were born, sea birds were born. Then the guardian pattern of the first two wā comes back, with birds now on both sides. The stingray, <em>lupe</em>, is guarded by the stormy petrel, <em>lupeakeke</em>; the <em>noio</em> by the hawk, <em>ʻio</em>; the <em>hehe</em> by the <em>nēnē</em>; the noio again by the owl, <em>pueo</em> (<src ref="beckwith-1951" at="lines 330–361">lines 330–361</src>). The echoing names carry on, <em>lupe</em> and <em>lupeakeke</em>, <em>noio</em> and <em>ʻio</em>.</p>
  <p>The refrain has changed for the third time. Plants were fed by fresh water, fish by the sea. Now the one who eats is <em>manu</em>, and the food is <em>“he hua, heʻiʻo,”</em> fruit or seed, and flesh (<src ref="beckwith-1951" at="line 333">line 333</src>). As in the second wā, the interlinear repeats Beckwith’s first-wā English beneath the new line, so the passage shows “Earth and water are the food of the plant” under Hawaiian that now speaks of birds. The change is exact again. Birds eat seeds and fruit; birds eat flesh and fish. Over three wā the refrain has become a short ecology of who is fed by what: water and earth feed the plant, the sea feeds the fish, the plant and the fish feed the bird. That is a food chain, kept by changing only the words that had to change.</p>
  <p>The birds hold that chain together in the islands in ways that are easy to miss. Seabirds feed at sea and nest on land, and their droppings carry nitrogen and phosphorus from the ocean onto the shore, feeding the plants of the coast and the reefs beside nesting islands. Fruit-eating forest birds carry seeds from tree to tree. Honeycreepers with curved bills and the lobelia flowers they fed on shaped each other over millions of years, and when the birds vanished, some of the flowers were left without anyone to pollinate them. A bird in the chant is born between the sea and the land, fed by both, guarded by a relative on the other side. Ecology has found it doing exactly that work.</p>
</section>

<section class="kumu-section kumu-reveal">
  <kumu-passage wa="3" lines="365-377" title="A time of dawn indeed for Pohaha"></kumu-passage>
  <p>The closing passage is the first anywhere in the Kumulipo to speak of light. Birds fly in a flock so thick it shuts out the sun. The earth is covered with <em>“na keiki manu a ka pohaha,”</em> the fledglings of the night breaking into dawn. <em>“He au pohaha wale i ka mu-ká,”</em> the time when the dawning light spreads abroad. A tender plant, <em>ʻape</em>, rises with spreading leaves, <em>“ka manamana o ka hanau po,”</em> a branching out of the night-born. And then the two nights part. <em>“O po wale ke au ia Poʻeleʻele,”</em> darkness alone for Pō-ʻeleʻele. <em>“O poni wale ke au ia Pohaha,”</em> a time of dawn indeed for Pōhaha (<src ref="beckwith-1951" at="lines 365–376">lines 365–376</src>).</p>
  <p>There is a quiet logic in giving the dawn to the groping night. Groping is what someone does in the dark when they are beginning to move toward something. The darkness that reaches becomes the darkness that starts to brighten. And the first creatures of the dawn are the young birds, the ones that fly up into it. <em>Manamana</em>, the branching, is the right word for what the wā has shown: life branching out of the night-born, insect to bird, forest to shore to sea, one finch into fifty kinds.</p>
  <p>Yet the wā still ends <em>“Po—no.”</em> Dawn has begun, but it is not day. The Kumulipo refuses to leap from darkness to light. It lets light grow inside the night, wā by wā, and it will not say <em>ao</em> until people are born in the eighth. Between here and there are the crawlers of the fourth wā, the pig of the fifth, the rat of the sixth and the dog of the seventh, and the parent nights will keep changing their names as the darkness slowly leaves.</p>
  <p>The flying ones lead into <a href="#km-wa-04">Wā ʻEhā</a>, where the sea creeps onto the land and the crawlers are born. Before them is <a href="#km-wa-02">Wā ʻElua</a>, the fish born of two nights, and the whole chant is in <a href="#km-kumulipo">the Kumulipo</a>.</p>
</section>

<details class="kumu-research">
  <summary>Research notes for this wā</summary>
  <div class="kumu-research__body">
    <p><strong>The chant text.</strong> Hawaiian and English are from Beckwith’s 1951 edition, read through David Stampe’s interlinear. Beckwith marks <em>hualua</em>, “egg,” with a question mark. The interlinear repeats the first wā’s English, “Earth and water are the food of the plant,” beneath the changed Hawaiian refrain of this wā (line 333 and its repeats), which says <em>hua</em>, <em>ʻiʻo</em> and <em>manu</em>: fruit and flesh are the food of the bird. Bird identifications are Beckwith’s, with modern common names added where the Hawaiian name is well known; several names on the list (<em>ʻeʻea</em>, <em>alaiaha</em>, <em>ukihi</em>, <em>hehe</em>) are not identified here.</p>
    <p><strong>How firm the science is.</strong> Established: complete metamorphosis and its reorganisation of the body; insects as the first fliers and the dates of their origin and flight from genomic study; the independent evolution of flight in four lineages; birds as descendants of feathered dinosaurs; the single colonisation and adaptive radiation of the Hawaiian honeycreepers; the kōlea’s migration; the extinction of the mamo and Kauaʻi ʻōʻō; avian malaria limiting Hawaiian forest birds; seabirds carrying nutrients from sea to land. Leading hypothesis: Truman and Riddiford’s account of how metamorphosis evolved. Leading hypothesis, not yet shown in plovers: the radical-pair, quantum mechanism of magnetic sensing.</p>
    <p><strong>Navigation.</strong> The use of birds such as the noio and kōlea by Polynesian navigators is widely recorded in wayfinding tradition; no source for it has yet been read for this writing.</p>
    <p><strong>How the sources were read.</strong> Each scientific paper was confirmed through its publication record; for most, only the record or abstract was read, and the finding cited is the one the paper states for itself.</p>
  </div>
</details>

<kumu-connections>{"concepts":[
 {"kind":"hawaiian","name":"Pō-ʻeleʻele and Pōhaha: black night and groping night","passage":"273-281","note":"The parent nights gain texture; Pōhaha becomes the night of dawning.","refs":["beckwith-1951"],"links":["km-wa-02"]},
 {"kind":"hawaiian","name":"Rank before birds: leaves of high chiefs","passage":"273-281","refs":["beckwith-1951"]},
 {"kind":"biology","name":"Metamorphosis: one being that becomes another","passage":"285-296","refs":["truman-riddiford-1999"],"links":["km-wa-01"]},
 {"kind":"biology","name":"Insects were the first to fly","passage":"285-296","refs":["misof-2014"]},
 {"kind":"biology","name":"Flight evolved more than once: convergence","passage":"285-296","note":"Insects, pterosaurs, birds and bats each found wings."},
 {"kind":"biology","name":"The egg and the bird: living dinosaurs","passage":"295-296","refs":["brusatte-2015"],"links":["km-wa-04"]},
 {"kind":"biology","name":"The honeycreepers: one finch, fifty kinds","passage":"297-310","refs":["lerner-2011"]},
 {"kind":"physics","name":"The kōlea and a quantum compass","passage":"297-310","note":"The radical-pair hypothesis of magnetic sensing; entanglement in a living eye.","refs":["johnston-1967","hore-mouritsen-2016"],"links":["km-kumulipo"]},
 {"kind":"tradition","name":"Birds as signs for navigators","passage":"297-310","links":["km-hokuleaa","km-starcompass"]},
 {"kind":"ecology","name":"Forest birds lost: mamo, ʻōʻō, ʻakikiki","passage":"297-310","refs":["vanriper-1986"],"links":["km-malamaina"]},
 {"kind":"hawaiian","name":"The refrain changes: hua and ʻiʻo, the food of the bird","passage":"323-334","refs":["beckwith-1951"],"links":["km-wa-01","km-wa-02"]},
 {"kind":"ecology","name":"A food chain in three refrains","passage":"323-334","note":"Water feeds the plant, the sea the fish, plant and fish the bird; seabirds carry the sea onto the land."},
 {"kind":"hawaiian","name":"Dawn inside the night","passage":"365-377","note":"The first light in the chant, and still Po—no.","refs":["beckwith-1951"],"links":["km-wa-08"]}
]}</kumu-connections>
`
            },
            {
              id:       'km-wa-04',
              num:      'KM·W04',
              title:    'Wā ʻEhā — The Sea Creeps Onto the Land',
              readTime: '30 min',
              image:    'assets/images/kumulipo/wa-4.png',
              content: `
<section class="kumu-hero kumu-reveal">
  <p class="kumu-hero__eyebrow">Kumulipo · Ka Wā ʻEhā · Lines 378–480</p>
  <h2 class="kumu-hero__title">Wā ʻEhā — The Sea Creeps Onto the Land</h2>
  <p class="kumu-hero__subtitle">Kolo: the shoreline, the egg-layers, and the family of crawlers</p>
</section>

<section class="kumu-section kumu-reveal">
  <kumu-passage wa="4" lines="378-384" title="The sea creeps up to the land"></kumu-passage>
  <p class="lead">The first three wā filled the reef, the open sea and the air. The fourth goes to the place between them, the shoreline, and it begins with a movement rather than a creature. <em>“O hoʻokaha ke kai i ka ʻaina,”</em> the sea creeps up to the land; <em>“O kolo aku, o kolo mai,”</em> creeps backward, creeps forward. The verb of this whole wā is <em>kolo</em>, to creep or crawl, and the chant gives it first to the water. Anyone who has watched a tide come in over a reef flat knows the motion exactly. Then out of that motion comes <em>“ka ohana o kolo,”</em> the family of crawlers. The movement of the sea and the movement of the creatures born at its edge share one word.</p>
  <p>That is a remarkable way to begin. The chant doesn’t say creatures crawled out of the sea. It says the sea itself crawled, back and forth, and that crawling produced a family. The shoreline here is not a border between two worlds. It is a moving place where one is always becoming the other, and this wā is born in it.</p>
  <p>The creeping of the sea has a cause far above it. Tides are raised by the Moon’s gravity, pulling the ocean into a bulge that the turning earth carries past every coast, with the Sun adding its own smaller pull. The Moon has not always been where it is now. Laser beams fired from observatories at reflectors left on its surface by the Apollo astronauts show that it is drifting away from the earth by about 3.8 centimetres every year (<src ref="dickey-1994">Dickey et al. 1994</src>), as the tides it raises slowly transfer the earth’s spin to the Moon’s orbit. Hundreds of millions of years ago the Moon was closer, the days were shorter, and the tides were stronger. The astrophysicist Steven Balbus has proposed that those large tides helped push life onto land: wide tidal ranges stranded fish in pools that dried or cut off, and animals able to struggle from one pool to the next would have had the better chance (<src ref="balbus-2014">Balbus 2014</src>). That is a hypothesis, not a finding. But it is a striking one to set beside <em>kolo aku, kolo mai</em>, because it puts the creeping tide at the very origin of the creatures that creep.</p>
  <p>The fossil record of that crossing is now well known. Some 375 million years ago, in shallow streams and coastal waters, fish with sturdy fins began to prop their bodies against the bottom and lift their heads out of the water. In 2006 Edward Daeschler, Neil Shubin and Farish Jenkins described one of them, <em>Tiktaalik</em>, a fish with a neck, a flat head, lungs as well as gills, and fins with bones like a wrist, caught halfway between swimming and walking (<src ref="daeschler-2006">Daeschler et al. 2006</src>). From animals like it came the first four-limbed creatures, and from them everything in this wā that crawls on land. The chant’s image and the fossil record meet at the same place, the shallow margin where sea and land overlap, and they both describe the crossing as a movement back and forth rather than a single step.</p>
</section>

<section class="kumu-section kumu-reveal">
  <kumu-passage wa="4" lines="385-395" title="Here they are laid, here they roll about"></kumu-passage>
  <p>Again two nights are the parents, and their names have moved again: Pō-panopano, the male, dark and deep, and Pō-lalo-wehi, the female (<src ref="beckwith-1951" at="lines 388–389">lines 388–389</src>). What they give birth to is named not by its body but by how it reproduces: <em>“Hanau kanaka hoʻoluʻa hua,”</em> those who produce eggs. The next lines watch those eggs closely. <em>“Ia nei la hoʻokuʻukuʻu,”</em> here they are laid; <em>“Ia nei la hoʻokaʻakaʻa,”</em> here they roll about. Then the young: <em>“Kakaʻa kamaliʻi heʻe puʻeone,”</em> the children roll about, play in the sand (<src ref="beckwith-1951" at="lines 390–394">lines 390–394</src>).</p>
  <p>Naming the family by its eggs goes to the heart of the move onto land. The first four-limbed animals, like frogs today, had to go back to the water to breed, because their eggs would dry out on land. What freed their descendants was a new kind of egg, one with membranes and a shell that kept its own water and food sealed inside. With it, the ancestors of reptiles, birds and mammals could lay their eggs on dry ground and live their whole lives away from the sea. The chant doesn’t describe membranes, but its own order is telling: the sea creeps onto the land, and the first family born there is named as layers of eggs.</p>
  <p>It is hard to read the children rolling in the sand without seeing a nesting beach. The <em>honu</em>, the green sea turtle, spends its life in the ocean, and in Hawaiʻi most of them swim hundreds of kilometres to the low sandy islets of Lalo, French Frigate Shoals, to lay their eggs. The hatchlings dig up out of the sand at night and scramble down to the water. How the mothers find their way back across open ocean to the beach where they themselves hatched was a mystery for a long time. Roger Brothers and Kenneth Lohmann found that loggerhead turtles appear to imprint on the magnetic signature of their birth beach and use the earth’s field to return to it decades later; as the field slowly shifted along the coast, the nesting followed it (<src ref="brothers-lohmann-2015">Brothers &amp; Lohmann 2015</src>). The children who roll in the sand carry a map of that sand with them for the rest of their lives.</p>
  <p>The sand does something else, and it brings the chant’s oldest pattern back in an unexpected form. In sea turtles, whether a hatchling becomes male or female is not set by its genes. It is set by the warmth of the sand around the egg: cooler nests produce males, warmer nests females. Michael Jensen and his colleagues, studying one of the largest green turtle populations in the world on the Great Barrier Reef, found that almost all of the young turtles coming from the warmest northern beaches are now female (<src ref="jensen-2018">Jensen et al. 2018</src>). The Kumulipo has paired male and female in every wā, and it sings <em>“kane ia Waiʻololi, o ka wahine ia Waiʻolola”</em> after every guardian pair. For the honu, the sand itself decides which a child will be, and a warming world is tipping the balance. Even the pairing of male and female depends here on the condition of the place where a child is born.</p>
</section>

<section class="kumu-section kumu-reveal">
  <kumu-passage wa="4" lines="396-412" title="Hanau ka po ia…"></kumu-passage>
  <p>Then one of the most rhythmic passages in the whole chant. Line after line begins with the night. <em>Hanau ka po</em>, the night gives birth; <em>kukaʻa ka po</em>, the night is swollen; <em>kulia ka po</em>, the night produces; <em>kulaʻa ka po</em>, the night is pregnant. The verbs change, but the night is always the parent, and its children are described by their bodies and their ways of moving: rough-backed turtles, horn-billed turtles, dark-red turtles; the small lobster; sluggish geckos and sleek-skinned geckos; clinging creatures, rough ones, sharp-nosed ones, great fat ones, mud dwellers, track leavers (<src ref="beckwith-1951" at="lines 396–412">lines 396–412</src>). This is description from life: the rough back of one turtle and the beak of another, the slowness of one gecko and the sheen of another, the creatures known only by the tracks they leave across the mud.</p>
  <p>Hawaiʻi had no native land reptiles. The geckos and skinks of the old Hawaiian world most likely arrived with the voyagers who settled the islands, stowed in canoes among the plants and the goods, and they became part of the islands’ life alongside people. The word <em>moʻo</em> covers them, and it covers far more: the great <em>moʻo</em> of Hawaiian tradition are guardian spirits of ponds and streams. Small lizards on the walls and the powerful guardians of fresh water share a name, which is the Kumulipo’s habit too, letting one word reach from the ordinary to the sacred without a break.</p>
  <p>The <em>pilipili</em>, the clinging creatures of line 405, lead somewhere unexpected. A gecko can run up a smooth wall and hang from a pane of glass by one toe, and for a long time nobody knew how. There is no glue and no suction. Kellar Autumn and his colleagues measured the force of a single hair from a gecko’s foot, one of millions of microscopic branching hairs on each toe, and showed that the grip comes from the faint attraction between molecules that are brought extremely close together (<src ref="autumn-2000">Autumn et al. 2000</src>), which later work identified as van der Waals forces. Those forces are quantum in origin. The cloud of electrons around every atom is never perfectly still; it fluctuates, and the fluctuations in neighbouring atoms fall into step and pull the atoms together. It is the same family of effects as the Casimir force that physicists measure between two plates in a vacuum, described in the first wā. The restless potential of the quantum vacuum, which the opening of the chant invites us to think about beside Pō, is what lets a gecko cling to the ceiling. The night’s children are held up by the night’s own physics.</p>
  <p>The order of this list is the chant’s own, and it is worth setting honestly beside the fossil record. In the chant the birds of the third wā come before the turtles and geckos of this one. In evolutionary history it runs the other way. Turtles are among the oldest living reptile lineages: Rainer Schoch and Hans-Dieter Sues described a stem-turtle about 240 million years old, <em>Pappochelys</em>, with the shell only beginning to form from widened ribs (<src ref="schoch-sues-2015">Schoch &amp; Sues 2015</src>). Birds came later, from dinosaurs, which is to say from reptiles. The chant follows a different logic, from the air of the third wā down to the ground of the fourth, from the open sea onto the shore. It is not a chronology of species. It is a genealogy of places and ways of living, and the shoreline, where turtles nest and crabs leave their tracks, is given a wā of its own.</p>
</section>

<section class="kumu-section kumu-reveal">
  <kumu-passage wa="4" lines="413-418" title="The honu and the kuhonua"></kumu-passage>
  <p>The guardians return for the fourth time, and here every pair echoes. The <em>honu</em>, the turtle, is guarded by the <em>kuhonua</em>, a maile seedling. The <em>wili</em>, a sea-borer, by the <em>wiliwili</em> tree; the <em>aio</em>, a sea worm, by the <em>naio</em>; the <em>okea</em> by the <em>ahakea</em>; the <em>wana</em> by the <em>wanawana</em>; the <em>nene</em> shellfish by the <em>manene</em> grass; the <em>liko</em> by the <em>piko</em>; the <em>opeope</em> jellyfish by the <em>oheohe</em> bamboo; the <em>nananana</em>, a sea spider, by the <em>nonanona</em> (<src ref="beckwith-1951" at="lines 414–463">lines 414–463</src>). Nine pairs, nine echoes. In one of them the echo is also a likeness: the <em>wana</em> is the long-spined sea urchin, and its guardian is the thorny <em>wanawana</em>, spines of the sea matched by thorns of the land. In others the likeness lives in sound alone. Either way, the shoreline is sewn together one name on each side, until it becomes hard to hear the sea without hearing the land.</p>
  <kumu-passage wa="4" lines="438-441" title="The wana and the wanawana"></kumu-passage>
  <p>The refrain has changed for the fourth time. Plants were fed by fresh water, fish by the sea, birds by fruit and flesh. Now the one who eats is <em>kolo</em>, the crawler: <em>“He nuku, he laʻi ka ʻai a kolo”</em> (<src ref="beckwith-1951" at="line 417">line 417</src>). The food has changed too, to <em>laʻi</em>, and the sense of that word here is one to read with Hawaiian scholars and dictionaries before saying more; as in the earlier wā, the interlinear repeats the first wā’s English beneath it. Even without settling that word, the shape is clear. Across four wā the refrain has kept a careful account of who is fed by what, and each time a new family is born, the line changes to name its food.</p>
</section>

<section class="kumu-section kumu-reveal">
  <kumu-passage wa="4" lines="467-480" title="Go in the land of crawlers"></kumu-passage>
  <p>The wā ends with the crawlers in motion, and the chant does not admire them. They go creeping with a dancing motion, tails swinging; sullen, they poke about the dunghill; <em>“O ka lepo hune ka ʻai,”</em> filth is their food, they devour it, eat and rest, eat and belch it up. Then a sharp comparison: <em>“Ka ʻai [a]na a kauwa hewahewa,”</em> eating like common people, in Beckwith’s English (<src ref="beckwith-1951" at="lines 467–473">lines 467–473</src>). <em>Kauwā</em> named the lowest and most despised rank in old Hawaiian society. The leaves of high chiefs in the third wā and the low eating of the fourth show that this genealogy of creatures is being told by people who lived in a ranked world, and saw that world reflected even in the life of the shore.</p>
  <p>Ecology would read the same lines with more respect. The creatures that eat dung, rot and refuse are the decomposers and scavengers, the crabs, worms, beetles and countless smaller things that break down what has died or been discarded and return its nitrogen, phosphorus and carbon to the soil and the water. Without them, every other line of the genealogy would stop: the plants of the first wā would have nothing to grow from, and the reef would be buried in its own waste. In the language of ecosystems, the ones who eat the filth close the circle. The chant despises their eating and still gives them a full place in the family, born of the night like everyone else. That is a fair description of how a ranked society can depend on the people it looks down on, and of how a living world depends on the creatures nobody praises.</p>
  <p>Then the close. They move about and grow heated, stagger as they go, go in the land of crawlers; <em>“Hanau ka ohana o Kolo i ka po,”</em> the family of crawlers born in the night. <em>“Po—no.”</em> Four wā have now ended in night. The reef, the sea, the air and the shore are full. The next wā brings a creature that doesn’t just live on the land but changes it.</p>
  <p>The crawlers lead into <a href="#km-wa-05">Wā ʻElima</a>, the night-digger and the pig. Before them is <a href="#km-wa-03">Wā ʻEkolu</a>, the ones that flew, and the whole chant is in <a href="#km-kumulipo">the Kumulipo</a>.</p>
</section>

<details class="kumu-research">
  <summary>Research notes for this wā</summary>
  <div class="kumu-research__body">
    <p><strong>The chant text.</strong> Hawaiian and English are from Beckwith’s 1951 edition, read through David Stampe’s interlinear. Beckwith marks lines 385 and 387 with question marks. Line 392 is printed “la nei la” in the interlinear, an evident misreading of “Ia nei la,” the form of line 393; it is quoted here as “Ia.” The interlinear repeats the first wā’s English beneath the changed refrain of this wā (line 417 and its repeats), which names <em>kolo</em>, the crawler, and the food <em>laʻi</em>; the sense of <em>laʻi</em> here has not been checked against Pukui–Elbert.</p>
    <p><strong>Lizards and moʻo.</strong> That Hawaiʻi had no native land reptiles, and that geckos and skinks most likely came with Polynesian voyagers, is the common view in Hawaiian natural history; no source for it has yet been read here. Moʻo as water guardians is widely recorded tradition, likewise not yet sourced here.</p>
    <p><strong>How firm the science is.</strong> Established: the Moon raises the tides and is receding about 3.8 cm a year; tides were stronger in the distant past; <em>Tiktaalik</em> and the fish-to-tetrapod transition; the shelled egg as the key to breeding on land; green turtles nesting at Lalo; temperature-dependent sex in sea turtles and the strong female bias at warm beaches; gecko adhesion by van der Waals forces and their quantum origin; decomposers recycling nutrients; turtles older than birds. Supported by strong evidence in loggerheads: magnetic imprinting and natal homing. Hypothesis: Balbus’s proposal that large ancient tides helped drive the move onto land.</p>
    <p><strong>How the sources were read.</strong> Each scientific paper was confirmed through its publication record; for most, only the record or abstract was read, and the finding cited is the one the paper states for itself.</p>
  </div>
</details>

<kumu-connections>{"concepts":[
 {"kind":"hawaiian","name":"Kolo: the tide and the creature share a word","passage":"378-384","refs":["beckwith-1951"]},
 {"kind":"physics","name":"The Moon, the tides, and a receding orbit","passage":"378-384","refs":["dickey-1994","balbus-2014"],"links":["km-mahina"]},
 {"kind":"biology","name":"From water to land: Tiktaalik","passage":"378-384","refs":["daeschler-2006"],"links":["km-wa-02"]},
 {"kind":"hawaiian","name":"Hoʻoluʻa hua: those who produce eggs","passage":"385-395","refs":["beckwith-1951"],"links":["km-wa-03"]},
 {"kind":"biology","name":"The honu’s map: returning to the birth beach","passage":"385-395","refs":["brothers-lohmann-2015"]},
 {"kind":"ecology","name":"Warm sand, female turtles","passage":"385-395","note":"Temperature-dependent sex and a warming world.","refs":["jensen-2018"],"links":["km-malamaina"]},
 {"kind":"physics","name":"Pilipili: the gecko and the quantum vacuum","passage":"396-412","note":"Van der Waals forces, cousins of the Casimir force.","refs":["autumn-2000","lamoreaux-1997"],"links":["km-wa-01"]},
 {"kind":"biology","name":"Turtles older than birds","passage":"396-412","refs":["schoch-sues-2015"],"links":["km-wa-03"]},
 {"kind":"hawaiian","name":"Nine echoing pairs","passage":"413-418","refs":["beckwith-1951"],"links":["km-wa-01","km-wa-02"]},
 {"kind":"hawaiian","name":"The refrain changes: the food of the crawlers","passage":"413-418","refs":["beckwith-1951"]},
 {"kind":"ecology","name":"The ones who eat the filth close the circle","passage":"467-480","note":"Decomposers and scavengers."},
 {"kind":"history","name":"Rank in the language of animals","passage":"467-480","note":"Kauwā hewahewa: eating like the lowest rank.","refs":["beckwith-1951"],"links":["km-wa-05"]}
]}</kumu-connections>
`
            },
            {
              id:       'km-wa-05',
              num:      'KM·W05',
              title:    'Wā ʻElima — The Night-Digger',
              readTime: '25 min',
              image:    'assets/images/kumulipo/wa-5.png',
              content: `
<section class="kumu-hero kumu-reveal">
  <p class="kumu-hero__eyebrow">Kumulipo · Ka Wā ʻElima · Lines 481–538</p>
  <h2 class="kumu-hero__title">Wā ʻElima — The Night-Digger</h2>
  <p class="kumu-hero__subtitle">The pig, the land it heaps up, and the many kinds who follow</p>
</section>

<section class="kumu-section kumu-reveal">
  <kumu-passage wa="5" lines="481-490" title="The pig child is born"></kumu-passage>
  <p class="lead">Every being born so far has lived in the world as it found it. The coral built a reef, but the reef was the coral’s own body. The fifth wā brings a being whose work changes the land itself. The male night is named for what he does: <em>Kapokanokano</em>, the Night-digger. His wife is Pō-lalo-uli, and the new generation is dark-skinned, <em>ʻiliuli</em>, beloved (<src ref="beckwith-1951" at="lines 481–485">lines 481–485</src>). Then the chant describes the digging with the precision of someone who has watched it closely. <em>“O ke kanokano o ka ihu nuku ʻeli honua,”</em> the beaked nose that digs the earth. <em>“Eʻeku i ka moku e kupu a puʻu,”</em> let it dig at the land, increase it, heap it up; walling it up at the back, walling it up in front. Only after the work has been described is the worker named: <em>“O ke kama a puaʻa i hanau,”</em> the pig child is born. The pig enters the Kumulipo as a digger before it enters as an animal.</p>
  <p>Ecologists have a name for a creature like this. Clive Jones, John Lawton and Moshe Shachak called them ecosystem engineers: organisms that change the physical world around them, and by doing so create or destroy the conditions other species live in (<src ref="jones-1994">Jones et al. 1994</src>). Beavers that dam rivers are the classic example; earthworms that turn soil are another; reef-building coral is one too. A pig rooting with its snout is an engineer. It turns soil over, buries seeds and uncovers others, breaks the surface where water can pool, and opens ground for plants that need disturbance. The chant names exactly that: digging, heaping, walling front and back. It sees the pig as a being whose work reshapes the place it lives.</p>
</section>

<section class="kumu-section kumu-reveal">
  <kumu-passage wa="5" lines="491-499" title="The pig of highest rank"></kumu-passage>
  <p>And in the chant the reshaping is cultivation. The pig child lodges inland in the bush and <em>“hoʻomaha i ka loʻiloʻi o Loʻiloa,”</em> cultivates the water taro patches of Loʻiloa. The result is increase: <em>“O ʻumi he au ka moku, O ʻumi he au ka ʻaina,”</em> tenfold the increase of the island, tenfold the increase of the land (<src ref="beckwith-1951" at="lines 492–494">lines 492–494</src>). The rooting that turns soil becomes, in the chant’s language, the work that makes a <em>loʻi</em> and multiplies the land. Whoever composed this was thinking about the moment the land starts to be worked, because the land that is worked feeds people, and people are not far off now.</p>
  <p>The pig also has rank. <em>“O ka maʻawe hulu hiwa o ka puaʻa,”</em> the ancient line of the pig of chief blood; <em>“Hanau ka puaʻa hiwahiwa i ke au,”</em> the pig of highest rank born in the time (<src ref="beckwith-1951" at="lines 497–498">lines 497–498</src>). <em>Hiwa</em>, the pure black, was the colour of the most sacred offerings, and a black pig belonged to the world of the aliʻi and the akua. The pig is the first being in the chant given a <em>maʻawe</em>, a long thread of ancestry, and the first called chiefly. The genealogy of creatures and the genealogy of rank are now running side by side.</p>
  <p>The pig is a relative bound to people in a way no earlier creature has been. Greger Larson and his colleagues, comparing DNA from wild boar and domestic pigs across Europe and Asia, found that pigs were domesticated more than once, in separate places, starting around ten thousand years ago (<src ref="larson-2005">Larson et al. 2005</src>). A pig is a wild animal that came to live with people, and people came to depend on it: it turned their waste into food and their land into fields. Two years later Larson’s team traced the pigs of the Pacific to a distinctive lineage that travelled with people out of Island Southeast Asia and across the ocean (<src ref="larson-2007">Larson et al. 2007</src>). The pig is not native to Hawaiʻi. It came by canoe, with the dog and the chicken and the plants people needed, carried by the ancestors of the people who would compose this chant. When the Kumulipo places the pig directly before the human beings of the eighth wā, it is following a real history: this is one of the companions that came with them.</p>
  <p>The pig of today’s Hawaiian forest is a harder story. Feral pigs, descended from Polynesian pigs and the larger European pigs brought after 1778, are now among the most destructive animals in the native forest. Their rooting tears up the understory, spreads the seeds of invasive plants, and leaves wallows where mosquitoes breed; Sérgio Nogueira-Filho and his colleagues gathered the evidence for these effects across the islands (<src ref="nogueira-filho-2009">Nogueira-Filho et al. 2009</src>). The mosquitoes carry the avian malaria that has driven so many native forest birds, the relatives of the third wā, toward extinction (<src ref="vanriper-1986">van Riper et al. 1986</src>).</p>
  <p>The chant’s pig and the forest’s pig are the same engineer held in two different relationships. In the Kumulipo the digging is held inside cultivation, inside the <em>loʻi</em>, inside a genealogy of rank and obligation, and the result is a land increased tenfold. In the native forest it has no such place, and the same rooting that once heaped up taro land now undoes a forest that grew for millions of years without any digging animal at all. The difference isn’t in the pig. It’s in whether the relationship that held it is still intact. That may be one of the most direct things the Kumulipo has to say to the present: a powerful relative is a blessing inside right relationship, and a danger outside it.</p>
</section>

<section class="kumu-section kumu-reveal">
  <kumu-passage wa="5" lines="500-511" title="Born were the peaked-heads…"></kumu-passage>
  <p>Then the Night-digger sleeps with Pō-lalo-uli, <em>“Hanau ka po,”</em> the night gives birth, and the chant names twenty-eight kinds in a single rush (<src ref="beckwith-1951" at="lines 500–529">lines 500–529</src>). The first are named by their heads, <em>poʻo</em>: the peaked-heads, the flat-heads, the angular-heads, the blunt-heads, the dark-heads. Then by roles and temperaments. Every line has the same shape. A name is born, and then the name is explained by doubling it: <em>he lawalawa kela</em>, they were workers; <em>he hilahila kona</em>, bashful were they; <em>he eweewe kona</em>, they were home lovers. The chant is playing with its own language here, letting each name unfold into its meaning, the way <em>lipo</em> unfolded into <em>lipolipo</em> in the first wā.</p>
  <kumu-passage wa="5" lines="518-529" title="…the messengers, the war leaders, the high chiefs"></kumu-passage>
  <p>Read as a whole, the list is a portrait of a society: labourers and favourites, messengers and war leaders, high chiefs, the timid and the stalwart, the stingy and the generous, home lovers and stragglers, song chanters and big eaters. And it is placed here, before Laʻilaʻi and Kiʻi are born in the eighth wā, before a single human ancestor has a name. The genealogy makes room for every kind of person, every body and temperament and role, before it begins to trace any one line through them. Whatever else that means, it means no one in the society that sang this chant was outside its family. The lazy and the lousy-headed are born of the night as surely as the high chiefs.</p>
  <p>This is also the passage where Beckwith’s English needs the most care, because several of her renderings carry the assumptions of 1951. For <em>Poʻohaole</em> she gives “the fair-haired, they were strangers” (line 505); for <em>Hulu</em>, “the slave class, and wild was their nature” (line 513); for <em>Huelo-maewa</em>, “the mixed breeds, they had no fixed line of descent” (line 525). These are one scholar’s readings of short, doubled Hawaiian names, in a list where she marks her own uncertainty elsewhere. They stay visible in the chant view, because they are what her edition says and a reader deserves to see them. They are not the last word on what these lines mean, and this is one of the places where Queen Liliʻuokalani’s translation (<src ref="liliuokalani-1897">Liliʻuokalani 1897</src>) and Rubellite Kawena Johnson’s study of the chant (<src ref="johnson-1981">Johnson 1981</src>) most need to be read beside Beckwith before anything firm is said.</p>
  <p>Modern genetics has something to say about her phrase “no fixed line of descent,” and it is the opposite of what the phrase assumes. Noah Rosenberg and his colleagues, comparing the genomes of more than a thousand people from fifty-two populations around the world, found that the great majority of human genetic variation, more than nine-tenths of it, lies within populations rather than between them (<src ref="rosenberg-2002">Rosenberg et al. 2002</src>). Two people from the same village can differ more than the averages of two distant peoples. And ancient DNA has shown that nearly every population on earth is a mixture of older ones. Polynesians are no exception. Pontus Skoglund and his colleagues found that the first people to reach Vanuatu and Tonga carried ancestry almost entirely from East Asia, and that ancestry from the people of New Guinea and nearby islands arrived later and mixed in, so that Polynesians today carry both (<src ref="skoglund-2016">Skoglund et al. 2016</src>). Every line of descent is woven from many. In that light the Kumulipo’s list reads truer than Beckwith’s gloss on it: many kinds of people, all born of the same night, all part of one genealogy.</p>
</section>

<section class="kumu-section kumu-reveal">
  <kumu-passage wa="5" lines="530-538" title="With desire to extend the family line"></kumu-passage>
  <p>The wā closes on increase. The children of Loʻiloa multiply; the virgin land springs into bloom; <em>“E kuʻu mai ana i ka ipu makemake,”</em> the gourd of desire is loosened, <em>“O makemake kini peleleu,”</em> with desire to extend the family line, to carry on the fruit of Oma’s descendants, the generations from the Night-digger (<src ref="beckwith-1951" at="lines 531–536">lines 531–536</src>). The language of genealogy has become the language of longing. The digging of the pig, the blooming of the land and the desire for descendants are one movement here: work that makes land fruitful, and people who want children to inherit it. A genealogy is, at bottom, that desire written down.</p>
  <p>And still it is night, <em>“Po—no,”</em> for the fifth time. But the night is no longer what it was. The next two wā give the parent nights new names, the night falling away and the night creeping away, as the darkness begins to leave.</p>
  <p>The Night-digger leads into <a href="#km-wa-06">Wā ʻEono</a>, where the rats take their small tolls from the harvest. Before it is <a href="#km-wa-04">Wā ʻEhā</a>, the sea creeping onto the land, and the whole chant is in <a href="#km-kumulipo">the Kumulipo</a>.</p>
</section>

<details class="kumu-research">
  <summary>Research notes for this wā</summary>
  <div class="kumu-research__body">
    <p><strong>The chant text.</strong> Hawaiian and English are from Beckwith’s 1951 edition, read through David Stampe’s interlinear. Beckwith marks line 515 with a question mark. Her renderings of lines 505, 513 and 525 are quoted as hers and discussed as readings of their time; Liliʻuokalani’s 1897 translation and Johnson’s 1981 study have not yet been read for this writing, so no alternative translation is offered here.</p>
    <p><strong>Hiwa and the black pig.</strong> That pure black, <em>hiwa</em>, marked the most sacred offerings is widely recorded; no source for it has yet been read here.</p>
    <p><strong>How firm the science is.</strong> Established: the ecosystem-engineer concept and pigs as engineers; multiple centres of pig domestication; the Island Southeast Asian lineage of Pacific pigs; feral pig damage and its link to avian malaria in Hawaiʻi; most human genetic variation lying within populations; the mixed East Asian and Papuan-related ancestry of Polynesians.</p>
    <p><strong>How the sources were read.</strong> Each scientific paper was confirmed through its publication record; for most, only the record or abstract was read, and the finding cited is the one the paper states for itself.</p>
  </div>
</details>

<kumu-connections>{"concepts":[
 {"kind":"hawaiian","name":"Kapokanokano, the Night-digger","passage":"481-490","note":"The pig named for its work before its body.","refs":["beckwith-1951"]},
 {"kind":"ecology","name":"The pig as an ecosystem engineer","passage":"481-490","refs":["jones-1994"],"links":["km-wa-01"]},
 {"kind":"hawaiian","name":"Tenfold the land: digging as cultivation","passage":"491-499","note":"The loʻi of Loʻiloa; the pig of chief blood.","refs":["beckwith-1951"],"links":["km-loikalo","km-malamaina"]},
 {"kind":"history","name":"The pig as domesticate and voyager","passage":"491-499","refs":["larson-2005","larson-2007"],"links":["km-wa-06","km-wa-07"]},
 {"kind":"ecology","name":"The feral pig and the native forest","passage":"491-499","refs":["nogueira-filho-2009","vanriper-1986"],"links":["km-wa-03"]},
 {"kind":"hawaiian","name":"Twenty-eight kinds of people","passage":"500-529","refs":["beckwith-1951"],"links":["km-wa-08"]},
 {"kind":"history","name":"Reading a 1951 translation","passage":"500-529","note":"Beckwith’s renderings of lines 505, 513 and 525, and the readings still needed.","refs":["liliuokalani-1897","johnson-1981"]},
 {"kind":"biology","name":"Every line of descent is woven from many","passage":"500-529","refs":["rosenberg-2002","skoglund-2016"],"links":["th-havaii-hawaii"]},
 {"kind":"hawaiian","name":"The gourd of desire","passage":"530-538","note":"Genealogy as the desire for descendants.","refs":["beckwith-1951"]}
]}</kumu-connections>
`
            },
            {
              id:       'km-wa-06',
              num:      'KM·W06',
              title:    'Wā ʻEono — Little Tolls from the Land',
              readTime: '20 min',
              image:    'assets/images/kumulipo/wa-6.png',
              content: `
<section class="kumu-hero kumu-reveal">
  <p class="kumu-hero__eyebrow">Kumulipo · Ka Wā ʻEono · Lines 539–565</p>
  <h2 class="kumu-hero__title">Wā ʻEono — Little Tolls from the Land</h2>
  <p class="kumu-hero__subtitle">Cultivation, its keepers, and the small ones who take their share</p>
</section>

<section class="kumu-section kumu-reveal">
  <kumu-passage wa="6" lines="539-545" title="Cultivation arises, full of taboos"></kumu-passage>
  <p class="lead">The fifth wā ended with the land in bloom and the desire to extend the family line. The sixth opens inside a cultivated world. <em>“O kupukupu kahili o Kua-ka-mano,”</em> many new lines of chiefs spring up; <em>“O kuku ka mahimahi, o ka pihapiha kapu,”</em> cultivation arises, full of kapu (<src ref="beckwith-1951" at="lines 539–540">lines 539–540</src>). The two lines belong together. In the world this chant comes from, growing food was bound up with the order of chiefs and gods, with seasons of restriction and release, and with what was owed upward and downward. The pig of the last wā dug the land; in this one, the land is organised.</p>
  <p>Beckwith brackets the next two lines and marks them with a question: “They go about scratching at the wet lands / It sprouts, the first blades appear, the food is ready.” Her uncertainty is worth keeping in view. She isn’t sure who is doing the scratching, or how the lines divide. What is clear is the movement that follows. <em>“Ka ʻai ana ka piʻipiʻi wai,”</em> food grown by the water courses; <em>“Ka ʻai ana ka piʻipiʻi kai,”</em> food grown by the sea; <em>“Ka henehene a lualua,”</em> plentiful and heaped up (<src ref="beckwith-1951" at="lines 543–545">lines 543–545</src>). Fresh water and sea, upland and shore, the two halves of the <em>ahupuaʻa</em> again, now both feeding people.</p>
</section>

<section class="kumu-section kumu-reveal">
  <kumu-passage wa="6" lines="546-555" title="Little tolls from the land"></kumu-passage>
  <p>Into that abundance come the rats, and the chant watches them as closely as it watched the eggs of the fourth wā. The parent rats dwell in holes, <em>noho poʻopoʻo</em>; the little rats huddle together, <em>noho pupiʻi</em>. They leave traces of their nibbling. Their whiskers stand up. They hide here and there. <em>“He ʻiole ko uka, he ʻiole ko kai,”</em> a rat in the upland, a rat by the sea, and a rat running beside the wave (<src ref="beckwith-1951" at="lines 546–555">lines 546–555</src>). Anyone who has lived beside a field knows every one of these details.</p>
  <p>Two lines give them a place in the order of things. <em>“O ka hulu ai malama,”</em> Beckwith’s “those who mark the seasons,” and <em>“ʻUku liʻi o ka ʻaina, ʻuku liʻi o ka wai,”</em> little tolls from the land, little tolls from the water courses. <em>ʻUku</em> carries the sense of a payment, a due. The rats take a share of the harvest, and the chant names that share as a toll, as if they were small collectors owed something by the cultivated land. A pest is described in the language of obligation. And <em>malama</em>, the month or the moon, places them in the turning of the seasons: they come with the harvest, they multiply when food is heaped up, they belong to the calendar of the fields.</p>
  <p>Biology has a word for the rat’s place that comes surprisingly close to <em>ʻuku liʻi</em>. A species that lives off people without being kept by them is called commensal, from the Latin for sharing a table. The Pacific rat, <em>Rattus exulans</em>, is a commensal through and through. It lives in houses and fields, eats what people grow and store, and follows people wherever they go. Its whole way of life is the collection of small tolls from a human household, and the chant names that relationship more precisely than many naturalists would.</p>
</section>

<section class="kumu-section kumu-reveal">
  <p>Like the pig of the fifth wā, the rat did not reach Hawaiʻi on its own. It travelled in voyaging canoes, carried as food or simply stowed away in the cargo, and because it cannot cross open ocean without people, its family tree is also a map of human voyages. Elizabeth Matisoo-Smith and Judith Robins traced the lineages of Pacific rats from island to island and used them to follow the routes by which people moved through the Pacific (<src ref="matisoo-smith-robins-2004">Matisoo-Smith &amp; Robins 2004</src>). The rat is also a clock. Rats arrive with the first canoes and multiply quickly, and they leave behind gnawed seeds and small bones that can be radiocarbon dated. Janet Wilmshurst and her colleagues dated rat-gnawed seeds and rat bones in Aotearoa and found that rats, and therefore people, arrived around the late thirteenth century, much later than some earlier dates had suggested (<src ref="wilmshurst-2008">Wilmshurst et al. 2008</src>); their later work refined the timing of settlement across East Polynesia (<src ref="wilmshurst-2011">Wilmshurst et al. 2011</src>). The little one who takes tolls from the land is a witness to the voyages that brought the people who would chant about it, and it keeps the date.</p>
  <p>The tolls were not always little. Hawaiʻi had no land mammal but a bat before people came, and its plants and ground-nesting birds had evolved for millions of years with nothing that ate seeds and eggs on the forest floor. Archaeological and pollen work on Oʻahu by Stephen Athens and his colleagues found the lowland forest, much of it native palms, and many of its birds declining early in the human period, and argued that the Pacific rat played a large part alongside clearing and fire (<src ref="athens-2002">Athens et al. 2002</src>). On Rapa Nui, Terry Hunt has argued that rats eating the nuts of the island’s great palms did much of the work long attributed to people alone (<src ref="hunt-2007">Hunt 2007</src>); that reading is debated, but rat-gnawed palm nuts there are not. A small share, taken by an animal that multiplies fast, from an island that has never paid it before, becomes a large one.</p>
  <p>The chant holds both truths without choosing between them. It is plain that the rats eat from the land and the water, and it doesn’t pretend they are harmless. But it gives them a genealogy, parents and a time of birth, and it calls what they take by a word for what is owed. Even the creature that diminishes the harvest belongs to the family of the world. What a modern reader might add, standing in a forest the rats helped empty, is that a toll is a relationship, and relationships can be kept in balance or let go.</p>
</section>

<section class="kumu-section kumu-reveal">
  <kumu-passage wa="6" lines="556-565" title="Child of the Night-falling-away"></kumu-passage>
  <p>The parents of this wā are named at the end, not the beginning: <em>Pōhiolo</em>, the Night-falling-away, and <em>Pōneʻeaku</em>, the Night-creeping-away (<src ref="beckwith-1951" at="lines 556–557">lines 556–557</src>). Since the first wā the parent nights have carried names of depth and darkness, deep blue, black, groping, dark. Now, for the first time, their names describe the night leaving. The rat child is <em>“He pepe kama a ka po, hiolo i hanau,”</em> a tiny child born as the darkness falls away; <em>“He lele kama a laua o ka po neʻe aku,”</em> a springing child born as the darkness creeps away. It creeps as it moves, it moves with a spring, it pilfers at the rind of the ʻōhiʻa fruit.</p>
  <p>It is a striking choice, and a true one. Rats are creatures of the dark and the half-light; they are most active at night and at its edges, and anyone who has watched a field at dawn has seen them slip away as the light comes. The smallest, most ordinary creature of the household and the field is the one born at the moment the night begins to go. The great dawn of the Kumulipo doesn’t arrive with a thunderclap. It is first noticed by something small moving quickly at the edge of the cultivated land, in the grey before light.</p>
  <p>And still, at the close, <em>“Po—no,”</em> it is night. The leaving has begun. It has not ended.</p>
  <p>The night creeping away leads into <a href="#km-wa-07">Wā ʻEhiku</a>, the last of the nights of Pō, where fear falls on the mountain top and the dog child is born. Before it is <a href="#km-wa-05">Wā ʻElima</a>, the Night-digger, and the whole chant is in <a href="#km-kumulipo">the Kumulipo</a>.</p>
</section>

<details class="kumu-research">
  <summary>Research notes for this wā</summary>
  <div class="kumu-research__body">
    <p><strong>The chant text.</strong> Hawaiian and English are from Beckwith’s 1951 edition, read through David Stampe’s interlinear. Beckwith brackets lines 541–542 and marks them with a question mark. Reading <em>malama</em> in line 548 as month or moon, and <em>ʻuku</em> as a payment or due, follows ordinary Hawaiian usage; neither has yet been checked against Pukui–Elbert for this writing.</p>
    <p><strong>How firm the science is.</strong> Established: the Pacific rat as a commensal carried by voyagers; rat lineages tracing human routes; rat-based radiocarbon dating of settlement in Aotearoa; Hawaiʻi’s lack of native land mammals besides a bat; early lowland forest and bird decline on Oʻahu; rats’ mainly nocturnal habits. Argued but debated: how large a part rats, as opposed to people, played in the deforestation of Rapa Nui.</p>
    <p><strong>How the sources were read.</strong> Each scientific paper was confirmed through its publication record; for most, only the record or abstract was read, and the finding cited is the one the paper states for itself.</p>
  </div>
</details>

<kumu-connections>{"concepts":[
 {"kind":"hawaiian","name":"Cultivation full of kapu","passage":"539-545","note":"Lines of chiefs and the growing of food belong together; food of stream and sea.","refs":["beckwith-1951"],"links":["km-wa-05","km-ahupuaa"]},
 {"kind":"hawaiian","name":"ʻUku liʻi: the little tolls","passage":"546-555","note":"The rats’ share named in the language of what is owed.","refs":["beckwith-1951"]},
 {"kind":"biology","name":"Commensal: sharing the table","passage":"546-555","note":"The Pacific rat lives off people without being kept by them."},
 {"kind":"history","name":"The rat as map and clock of voyaging","passage":"546-555","refs":["matisoo-smith-robins-2004","wilmshurst-2008","wilmshurst-2011"],"links":["mi-whakapapa","th-voyaging"]},
 {"kind":"ecology","name":"When small tolls become large","passage":"546-555","note":"Lowland forest on Oʻahu; the palms of Rapa Nui.","refs":["athens-2002","hunt-2007"],"links":["km-wa-03","km-malamaina"]},
 {"kind":"cosmology","name":"Pōhiolo and Pōneʻeaku: the night begins to leave","passage":"556-565","refs":["beckwith-1951"],"links":["km-wa-07","km-wa-08"]}
]}</kumu-connections>
`
            },
            {
              id:       'km-wa-07',
              num:      'KM·W07',
              title:    'Wā ʻEhiku — Fear Falls on the Mountain Top',
              readTime: '20 min',
              image:    'assets/images/kumulipo/wa-7.png',
              content: `
<section class="kumu-hero kumu-reveal">
  <p class="kumu-hero__eyebrow">Kumulipo · Ka Wā ʻEhiku · Lines 566–594</p>
  <h2 class="kumu-hero__title">Wā ʻEhiku — Fear Falls on the Mountain Top</h2>
  <p class="kumu-hero__subtitle">The last night of Pō, the dog child, and the ones who came from afar</p>
</section>

<section class="kumu-section kumu-reveal">
  <kumu-passage wa="7" lines="566-574" title="Fear falls upon me on the mountain top"></kumu-passage>
  <p class="lead">This is the last wā of the night, and the voice that opens it is close. <em>“O kau ke anoano, iaʻu kualono,”</em> fear falls upon me on the mountain top. Through six wā the chant has spoken mostly as a genealogist, naming who was born and to whom; only once, in the fourth, did a <em>kuʻu</em>, a “my,” slip in. Here someone stands high on a ridge, <em>kualono</em>, the upper slopes where the cultivated land meets the realm above it, and feels something. The night is leaving, and the first thing the chant records about its leaving is a person’s fear.</p>
  <p>What follows is a list of fears, built with the same doubling that has carried the whole chant. <em>He ano no ka po haneʻe aku</em>, fear of the passing night; <em>he ano no ka po haneʻe mai</em>, fear of the night approaching; <em>he ano no ka po pihapiha</em>, fear of the pregnant night; <em>he ano no ka haʻihaʻi</em>, fear of the breach of the law. Then the word changes to dread, <em>weliweli</em>: dread of the place of offering and the narrow trail, dread of the food and what remains of it, dread of the receding night. And then it changes again, to awe, <em>ʻiliʻilihia</em>, the awe of the night approaching (<src ref="beckwith-1951" at="lines 566–574">lines 566–574</src>).</p>
  <p>These are not the fears of a child in the dark. They are the fears of someone who lives inside an order of kapu: the danger of breaking a law, the dread that surrounds a place of offering, the care owed to sacred food and its remainders. The night is leaving, and what the speaker feels at its leaving is the weight of everything that has to be done rightly. In much of the world, the move from darkness into light is told as relief. Here it begins in reverent fear, and the chant doesn’t hurry past it.</p>
  <p>The order of the words is worth noticing: <em>ano</em>, then <em>weliweli</em>, then <em>ʻiliʻilihia</em>. Fear, dread, awe. Psychologists who study emotion have come to treat awe as something of its own, not simply a stronger fear. Dacher Keltner and Jonathan Haidt described it as the response to something vast, something that exceeds what a person already understands and forces their sense of the world to rearrange itself to take it in; it can shade toward fear when the vastness is threatening, and toward wonder when it is not (<src ref="keltner-haidt-2003">Keltner &amp; Haidt 2003</src>). Later research has found that awe tends to make people feel smaller and more connected to others, more inclined to act for something beyond themselves. The chant reaches awe exactly at the threshold of the greatest change it describes: the end of Pō, the coming of Ao, the birth of people. It is the right emotion for that moment, and the chant arrives at it by passing through fear rather than around it.</p>
</section>

<section class="kumu-section kumu-reveal">
  <kumu-passage wa="7" lines="575-588" title="A dog child of the Night-creeping-away"></kumu-passage>
  <p>From that awe the dog is born. <em>“He ʻilio kama a ka po heʻe mai,”</em> a dog child of the night creeping hither. The chant names its kinds by colour and coat, <em>ʻiʻi</em> and <em>ʻaʻa</em>, dark red and brindled in Beckwith’s English, and the hairless dog, <em>ʻilio ʻolohe</em>. And it names its purpose plainly: <em>“He ʻilio alana na ka ʻaʻalua,”</em> a dog as an offering for the oven; <em>“He manu ke haʻi o Pulepule,”</em> palatable is the sacrifice for supplication (<src ref="beckwith-1951" at="lines 575–580">lines 575–580</src>). The dog of this wā is a food animal and an offering, and the chant moves from it straight into the language of prayer.</p>
  <p>Then the voice softens. <em>“O mihi i ke anuanu, huluhulu ʻole,”</em> pitiful in the cold without covering; <em>“O mihi i ka welawela i ke ʻaʻahu ʻole,”</em> pitiful in the heat without a garment. The hairless dog goes naked on the way to Mālama, where the night ends for the children of night. Its companion is the driving Hula wind, and it is the younger brother of the naked ones, the ʻOlohe (<src ref="beckwith-1951" at="lines 581–588">lines 581–588</src>). Beckwith marks lines 585 and 586 with a question; their meaning isn’t settled.</p>
  <p>There is tenderness here, in a passage about an animal raised to be offered. The chant doesn’t see a contradiction. The dog is a relative, pitied in the cold, given a road and a companion wind, and it is also what is given to the gods. To offer something was not to treat it as worthless. It was to give what mattered.</p>
  <p>Of all the animals in the Kumulipo, the dog is the one that has been bound to people longest. Dogs were domesticated from wolves at least fifteen thousand years ago, before anyone anywhere had planted a crop; Laurent Frantz and his colleagues, combining ancient genomes with the archaeological record, argued that it may even have happened twice, at opposite ends of Eurasia (<src ref="frantz-2016">Frantz et al. 2016</src>). For most of human history, the dog was the only animal that lived with people as a companion rather than as prey. It is fitting that the chant places it last among the animals, closest to the birth of people. In the genealogy of the Kumulipo, the oldest companion stands at the threshold.</p>
</section>

<section class="kumu-section kumu-reveal">
  <p>The dog completes a set. The pig of the fifth wā, the rat of the sixth and the dog of the seventh were the animals Polynesian voyagers carried with them, with the chicken, and none could have reached Hawaiʻi without people. Karen Greig and her colleagues, reading ancient dog genomes from across the Pacific, found that dogs entered the region in more than one movement (<src ref="greig-2018">Greig et al. 2018</src>), and the old Pacific dogs, the <em>ʻīlio</em> of this chant among them, have largely vanished as a distinct lineage since dogs from Europe arrived. Like the rat, the dog is a living trace of the voyage, and here a trace that has almost faded.</p>
  <p>And notice where the chant places these three: in the last wā of night, after the reef, the sea, the forest and the crawlers, immediately before people are born. The animals that came with people arrive just before people do. Whether or not the composers meant it as history, the order matches how these beings entered the islands: the land and its life first, then the animals of the canoe, then the people who carried them.</p>
</section>

<section class="kumu-section kumu-reveal">
  <kumu-passage wa="7" lines="589-594" title="Born in the time when men came from afar"></kumu-passage>
  <p>The wā ends with four lines built on one word, <em>peʻapeʻa</em>. Beckwith reads them as growth: out from the slime come rootlets, young growth, branching leaves, outgrowth (<src ref="beckwith-1951" at="lines 589–592">lines 589–592</src>). It is one reading. In ordinary Hawaiian the bat is <em>ʻōpeʻapeʻa</em>, and a reader may wonder whether these lines carry that sense too: <em>lohelohe</em> and <em>huluhulu</em>, naked and hairy, <em>lau manamana</em>, branching like a wing’s fingers. If they do, the placement is remarkable. The Hawaiian hoary bat is the one mammal that reached the islands on its own; Amy Russell and her colleagues found that bats flew in from North America at least twice (<src ref="russell-2015">Russell et al. 2015</src>). A creature that came without a canoe would stand here beside the three that came with one. The other translations of this passage haven’t been read for this writing, so the question stays open.</p>
  <p>Then the last line before the close: <em>“A ka po heʻenalu mai i hanau,”</em> which Beckwith renders “Born in the time when men came from afar.” The Hawaiian word is <em>heʻenalu</em>, surf riding; literally, the night that came riding in on the waves. The waves that reach Hawaiʻi often come from very far away. In the 1960s Frank Snodgrass, Walter Munk and their colleagues followed swells born in storms near Antarctica and New Zealand all the way across the Pacific to Alaska, losing little of their energy over more than ten thousand kilometres (<src ref="snodgrass-1966">Snodgrass et al. 1966</src>). Navigators read those long swells to hold a course across open ocean, and the people who settled Hawaiʻi arrived riding them. Archaeology places the settlement of the most remote islands of East Polynesia, Hawaiʻi among them, in a rapid burst of voyaging around the end of the first millennium AD (<src ref="wilmshurst-2011">Wilmshurst et al. 2011</src>). A night that came riding in on the waves sits exactly where the voyagers’ animals have been born and the people are about to be.</p>
  <p>And then, for the seventh and last time, <em>“Po—no.”</em> Still it is night. It is the final night. The next wā closes not with Pō but with Ao.</p>
  <p>The last night opens into <a href="#km-wa-08">Wā ʻEwalu</a>, the coming of light and the birth of Laʻilaʻi, Kiʻi and Kāne. Before it is <a href="#km-wa-06">Wā ʻEono</a>, the night falling away, and the whole chant is in <a href="#km-kumulipo">the Kumulipo</a>.</p>
</section>

<details class="kumu-research">
  <summary>Research notes for this wā</summary>
  <div class="kumu-research__body">
    <p><strong>The chant text.</strong> Hawaiian and English are from Beckwith’s 1951 edition, read through David Stampe’s interlinear. Beckwith marks lines 585–586 with question marks. Reading <em>peʻapeʻa</em> as possibly carrying the sense of <em>ʻōpeʻapeʻa</em>, the bat, is offered as a question, not a translation; Liliʻuokalani’s and Johnson’s readings have not yet been consulted.</p>
    <p><strong>How firm the science is.</strong> Established: dog domestication before agriculture; pig, rat and dog as Polynesian introductions; more than one movement of dogs into the Pacific; the Hawaiian hoary bat’s independent arrivals; ocean swell crossing the Pacific; rapid East Polynesian settlement. Debated: whether dogs were domesticated once or twice. Well supported but still developing: awe as a distinct emotion and its social effects. The decline of the old Pacific dog lineage is drawn from the Greig study’s findings as summarised in its record.</p>
    <p><strong>How the sources were read.</strong> Each scientific paper was confirmed through its publication record; for most, only the record or abstract was read, and the finding cited is the one the paper states for itself.</p>
  </div>
</details>

<kumu-connections>{"concepts":[
 {"kind":"philosophy","name":"Fear, dread, awe at the leaving of night","passage":"566-574","refs":["beckwith-1951","keltner-haidt-2003"]},
 {"kind":"hawaiian","name":"The dog child and the offering","passage":"575-588","note":"An animal both pitied and offered.","refs":["beckwith-1951"]},
 {"kind":"biology","name":"The oldest companion","passage":"575-588","refs":["frantz-2016"]},
 {"kind":"history","name":"The animals of the canoe","passage":"575-588","refs":["greig-2018","matisoo-smith-robins-2004","larson-2007"],"links":["km-wa-05","km-wa-06"]},
 {"kind":"hawaiian","name":"Peʻapeʻa: growth, or the bat?","passage":"589-592","refs":["beckwith-1951","russell-2015"]},
 {"kind":"ecology","name":"Heʻenalu: swells from the far side of the ocean","passage":"593-594","refs":["snodgrass-1966","wilmshurst-2011"],"links":["km-hokuleaa","km-starcompass","km-wa-08"]}
]}</kumu-connections>
`
            },
            {
              id:       'km-mookuauhau',
              num:      'KM·AO',
              title:    'Ao — Ka Moʻokūʻauhau',
              readTime: '10 min',
              image:    'assets/images/kumulipo/wa-8.png',
              content: `
<section class="kumu-hero kumu-reveal">
  <p class="kumu-hero__eyebrow">Kumulipo · Wā 8–16 · Lines 595–2102</p>
  <h2 class="kumu-hero__title">Ao — Ka Moʻokūʻauhau</h2>
  <p class="kumu-hero__subtitle">The living genealogy, from the first day to Lono-i-ka-makahiki</p>
</section>

<section class="kumu-section kumu-reveal">
  <p>Seven times the chant closes with <em>“Po—no,”</em> still it is night. Then Wā ʻEwalu closes with <em>“Ua a—o—,”</em> it is day, and the Kumulipo changes how it speaks. It stops counting the births of the night and starts naming people.</p>
  <p>Laʻilaʻi is born a woman, Kiʻi a man, Kāne a god, and Kanaloa the hot-striking octopus, one line after another (612–615). From there it is family: the children of Laʻilaʻi’s line, the long lists of husbands and wives that run for hundreds of lines through Wā ʻUmikūmākahi, Wākea living with Haumea, with Papa, with Hoʻohōkūkalani, and the birth of Hāloa (1734). Haumea comes back generation after generation. Māui is born and goes around the islands. And the chiefs of Maui and Hawaiʻi come down to the very last line, <em>“Ia Lono-i-ka-makahiki hoʻi”</em> (2102).</p>
  <p>Nine wā, 1,508 lines, and one family the whole way through. That’s why they sit together here. Each wā still opens on its own, with its writing, its chant and its connections, so you can step from one into the next without losing the thread that runs through all of them.</p>
  <p>The chant gives a relationship in different ways, and I try to keep them apart. Sometimes it says it plainly, <em>“Hanau…”</em>, born was. Sometimes two names simply stand on one line as husband and wife. And in the long lists one couple follows another without saying which partner is the child of the couple before. Where I’m reading the lines, or bringing in what is known from tradition, I say so.</p>
</section>

<section class="kumu-section kumu-reveal mk-navigator" aria-labelledby="mkNavTitle">
  <h3 class="mk-navigator__title" id="mkNavTitle">The family tree of Ao</h3>
  <p class="mk-navigator__hint">It starts with the first people of Wā ʻEwalu and comes down branch by branch, one wā at a time, to Lono-i-ka-makahiki. Open a branch to see its family. Tap a name to light it up everywhere it appears, tap the lines to go straight to them in the chant, or read the whole wā.</p>
  <div data-mookuauhau-nav></div>
</section>

<details class="kumu-research">
  <summary>About this page and its sources</summary>
  <div class="kumu-research__body">
    <p>The Hawaiian text and English are Martha Warren Beckwith’s (1951), read through David Stampe’s line-by-line interlinear, as everywhere else in this Kumulipo.</p>
    <p>Wā 8–16 were nine separate writings. They keep their own addresses (km-wa-08 to km-wa-16), so older links and bookmarks open this page with the right wā.</p>
    <p>The genealogy behind this page is read from the chant line by line: 1,102 couple lines across Wā 8–16, plus the narrative lines where the chant tells who was born to whom. Every relationship carries the lines it comes from, and is marked as stated in the chant, given by the form of the lists, a reading, or tradition not yet sourced.</p>
  </div>
</details>
`
            },
            {
              id:       'km-wa-08',
              partOf:   'km-mookuauhau',
              num:      'KM·W08',
              title:    'Wā ʻEwalu — It Is Day',
              readTime: '25 min',
              image:    'assets/images/kumulipo/wa-8.png',
              content: `
<section class="kumu-hero kumu-reveal">
  <p class="kumu-hero__eyebrow">Kumulipo · Ka Wā ʻEwalu · Lines 595–643</p>
  <h2 class="kumu-hero__title">Wā ʻEwalu — It Is Day</h2>
  <p class="kumu-hero__subtitle">People, gods and the first light, born in the same breath</p>
</section>

<section class="kumu-section kumu-reveal">
  <p class="lead">Seven times the chant has closed on the same word: <em>Pō</em>, still it is night. The eighth wā closes differently. Before it gets there, people are born: by the hundreds, wave after wave, man for the narrow stream and woman for the broad stream. Then four names in four lines, Laʻilaʻi a woman, Kiʻi a man, Kāne a god, Kanaloa the octopus, and with the fourth a cry goes up, <em>A—o</em>, light. Humans and gods enter the world together, as siblings, at the same moment as the day.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Wave after wave</h4>
  <kumu-passage wa="8" lines="595-610" title="Born were men by the hundreds"></kumu-passage>
  <p>The wā opens on a child, <em>“O kama auliʻi, auliʻi anei,”</em> well-formed is the child, well-formed now, and on two names for the time: <em>ka pō kinikini</em>, the time when people multiplied, and <em>ka pō heʻenalu mamao</em>, the time of the far wave-riding, which Beckwith renders <em>“when men came from afar.”</em> The seventh wā ended on that phrase. The eighth picks it up and repeats it, as if to say that the people who now appear are the ones who arrived over the sea.</p>
  <p>They come in numbers. <em>“Hanau kanaka o mehelau,”</em> born were people by the hundreds; <em>“Ahinahina wale kanaka e kakaʻi nei,”</em> wave after wave of people moving in company. The first humans of the Kumulipo are not a single pair in a garden. They are a multitude, moving together, already plural before any individual is named. And the chant marks a difference between them and the gods: <em>“Haʻulaʻula wale ka lae o ke akua, haʻeleʻele ko ke kanaka,”</em> ruddy the forehead of the god, dark that of the person. Then calm settles over the time, <em>hoʻomalino</em>, <em>hoʻolaʻilaʻi</em>, and from that calm comes the first name.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Laʻilaʻi, Kiʻi, Kāne, Kanaloa</h4>
  <kumu-passage wa="8" lines="611-615" title="Born was Laʻilaʻi a woman"></kumu-passage>
  <p><em>“I kapaia Laʻilaʻi ilaila,”</em> it was called Laʻilaʻi then, Calmness. The calm that settled over the time becomes the name of a woman, and she is born first. <em>Hanau Laʻilaʻi he wahine</em>, a woman; <em>hanau Kiʻi he kane</em>, a man; <em>hanau Kane he akua</em>, a god; <em>hanau o Kanaloa, o ka heʻe-haunawela ia</em>, Kanaloa, the hot-striking octopus. And in the same line as Kanaloa, the cry: <em>A—o</em>.</p>
  <p>The order matters. The chant does not create people and then have the gods make them, nor does it set the gods above and before. A woman, a man and two of the great akua are born in four consecutive lines, from the same night, at the same turning of time. In the genealogy of the Kumulipo, Kāne and Kanaloa are the siblings of Laʻilaʻi and Kiʻi. The relationship between people and gods is not that of maker and made. It is the relationship of an older and younger generation of one family, and before long Laʻilaʻi herself will live with Kāne (line 682), joining the two lines again.</p>
  <p>The cry <em>A—o</em> is placed with Kanaloa, the octopus. The <em>heʻe</em> was born long before, in the second wā, <em>“Hanau ka Heʻe noho i kai,”</em> living in the sea and guarded on land by the walaheʻe shrub (line 185, in <a href="#km-wa-02">Wā ʻElua</a>). And through all the nights the refrain has carried the same sound: <em>“He po uheʻe i ka wawa,”</em> darkness slips into light. At the moment the light finally comes, the chant names Kanaloa as <em>ka heʻe-haunawela</em>, and the one who slips is born as a god. Whether or not the sound was meant as a link, the chant lets the reader hear it.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Where the first people came from</h4>
  <p>The chant’s people arrive in waves and multiply. Genetic research on the peopling of the Pacific has its own version of that story. Ancient DNA from some of the earliest people in Vanuatu and Tonga, associated with the Lapita culture of around three thousand years ago, showed that those first voyagers carried ancestry largely from East Asia, and that the ancestry of Papuan populations reached the region later (<src ref="skoglund-2016">Skoglund et al. 2016</src>). A study of modern Polynesian genomes led by Alexander Ioannidis in 2021 went further and reconstructed the sequence in which the islands of Polynesia were settled, from west to east, with the most remote islands reached last, in a series of voyages each founded by relatively small groups (<src ref="ioannidis-2021">Ioannidis et al. 2021</src>).</p>
  <p>The two accounts are not the same kind of knowledge, and neither should be bent to fit the other. The Kumulipo is a genealogy, a statement of who is related to whom and through which line a chief’s descent reaches back to the beginning. Population genetics is a statistical reconstruction of ancestry. But they share a striking shape: people who appear not as a single created pair but as many, arriving in waves, moving together across water, multiplying from small beginnings into a multitude. <em>Kinikini</em>, the time when people multiplied, and <em>heʻenalu mamao</em>, the far wave-riding, would serve as names for either story.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>From groping to first light</h4>
  <kumu-passage wa="8" lines="621-643" title="Man spread abroad, man was here now"></kumu-passage>
  <p>After a chanted passage of hollowing, <em>kupo, kupa, kupakupa</em>, the chant returns to Laʻilaʻi, who lives as a woman of the time when people multiplied, and names her descendants. Beckwith glosses the names, and read in her English they trace a slow waking. <em>Hahapoʻele</em>, Groping-one; <em>Hapopo</em>, Dim-sighted; <em>Maila</em>, called <em>Lopalapala</em>, Clothed-in-leaves, also called <em>ʻOlohe</em>, Naked. Then <em>Laʻiʻolo</em>; <em>Kapopo</em>, Expected-day; <em>Poʻele-i</em>, Midnight, and <em>Poʻele-a</em>, First-light; and the youngest, <em>Wehiloa</em>, Opening-wide.</p>
  <p>If the glosses are right, the first human generations are named for the movement from darkness into seeing: groping, dim sight, waiting for day, midnight, first light, opening wide. The genealogy of people repeats in small the movement of the whole chant from Pō to Ao. And then the wā closes: <em>“O kanaka lele wale, o kanaka nei la,”</em> people spread abroad, people were here now. <em>Ua a—o—</em>. It is day.</p>
  <p>The first light leads into <a href="#km-wa-09">Wā ʻEiwa</a>, where Laʻilaʻi ascends between earth and heaven. Before it is <a href="#km-wa-07">Wā ʻEhiku</a>, the last of the nights.</p>
</section>

<kumu-connections>{"concepts":[
 {"kind":"hawaiian","name":"Kinikini and heʻenalu mamao","passage":"595-610","note":"The time when people multiplied; the far wave-riding.","refs":["beckwith-1951"],"links":["km-wa-07"]},
 {"kind":"tradition","name":"People and gods as siblings","passage":"611-615","note":"Laʻilaʻi, Kiʻi, Kāne and Kanaloa born in four lines.","refs":["beckwith-1951"],"links":["km-wa-09","km-wa-02"]},
 {"kind":"cosmology","name":"The first Ao","passage":"615","note":"The cry A—o with Kanaloa, and the close Ua a—o—.","refs":["beckwith-1951"]},
 {"kind":"history","name":"The peopling of the Pacific","note":"Lapita ancestry and the settlement sequence of Polynesia.","refs":["skoglund-2016","ioannidis-2021","wilmshurst-2011"]},
 {"kind":"hawaiian","name":"Names of waking","passage":"627-643","note":"Groping-one to Opening-wide: the first generations named for the dawn.","refs":["beckwith-1951"]}
]}</kumu-connections>
`
            },
            {
              id:       'km-wa-09',
              partOf:   'km-mookuauhau',
              num:      'KM·W09',
              title:    'Wā ʻEiwa — The Woman of Mysterious Body',
              readTime: '25 min',
              image:    'assets/images/kumulipo/wa-9.png',
              content: `
<section class="kumu-hero kumu-reveal">
  <p class="kumu-hero__eyebrow">Kumulipo · Ka Wā ʻEiwa · Lines 644–672</p>
  <h2 class="kumu-hero__title">Wā ʻEiwa — The Woman of Mysterious Body</h2>
  <p class="kumu-hero__subtitle">Laʻilaʻi between earth and heaven, and the fire that makes people</p>
</section>

<section class="kumu-section kumu-reveal">
  <p class="lead">The eighth wā brought people into the daylight. The ninth turns back to the woman who was born first among them and looks at her again, more closely and more strangely. The earth trembles, the heavens split, and Laʻilaʻi climbs from one to the other. She is called a woman of mysterious body. She lives with Kiʻi, and with Kāne. She returns upward to a land where the gods dwell, and there the earth breaks open and she gives birth. The same children named in the eighth wā are born again here, from another angle. The genealogy is being told twice, once from the side of people and once from the side of the heavens.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Earth trembling, heaven split</h4>
  <kumu-passage wa="9" lines="644-653" title="This woman ascends to heaven"></kumu-passage>
  <p>The wā opens with an earthquake. <em>“O Laʻilaʻi, o Olaʻi-ku-honua,”</em> Beckwith’s <em>“Still, trembling stands earth”</em>; the name of the woman and the word for an earth tremor, <em>ōlaʻi</em>, sit side by side. <em>“O Wela, o Owe, o owa ka lani,”</em> hot, rumbling, split is the heaven. Into that opening Laʻilaʻi rises: <em>“Oia wahine piʻilani a piʻilani no,”</em> this woman ascends to heaven, ascends right up to heaven. She reaches toward the forest, tries to touch the earth, and the earth splits.</p>
  <p>The Laʻilaʻi of the eighth wā was Calmness, born from a tranquil time. Here the same name moves with tremor and split. The chant does not resolve the two. She is calm and she is upheaval; she belongs to the earth and she climbs to the heavens. The first woman of the Kumulipo is not a simple figure.</p>
  <p>Her descendants show a sign. The children of Kiʻi spring from the brain, come out, fly up to the heavens; they show <em>“ke aka ʻula haʻihaʻilona,”</em> the ruddy tint by which they were known, reddish hair at the forehead, a reddish beard. In the eighth wā the chant set the ruddy forehead of the gods against the dark forehead of people. Now the descendants of Kiʻi carry the ruddy sign. The line of people is beginning to show the marks of the gods.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>The fire that makes people</h4>
  <kumu-passage wa="9" lines="654-660" title="From the female firestick comes the fire that makes men"></kumu-passage>
  <p>Her line is <em>“ka hanauna a ia wahine hoʻopahaʻohaʻo,”</em> the offspring of that mysterious woman; she is the woman of ʻIliponi, of within ʻIʻipakalani. And then a line that Beckwith puts in quotation marks, as if it were a saying: <em>“No ka ʻaunaki kuku wela ahi kanaka,”</em> from the female firestick comes the fire that makes people. In the Hawaiian way of making fire, a hard stick is rubbed along a groove in a softer piece of wood until the dust smoulders. The chant names the lower piece, the one that receives, as female, and makes it the source of the fire from which people come.</p>
  <p>Fire stands near the beginning of the human story in more than one tradition. Archaeologists have long argued over when people first controlled fire, and a review by John Gowlett in 2016 described that history as long and convoluted, a gradual process of learning to use, keep and finally make fire over a very long span of time (<src ref="gowlett-2016">Gowlett 2016</src>). The Kumulipo does not tell that history. It makes a different claim: that the fire of making, the friction of two pieces of wood, is itself an image of how people come to be. Generation, in this line, is something rubbed into being between a female and a male, and the warmth that results is human life.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Kino pahaʻohaʻo</h4>
  <kumu-passage wa="9" lines="657-664" title="A woman of mysterious body was this"></kumu-passage>
  <p>She dwells in Nuʻumealani, <em>“ʻaina a ka aoa i noho ai,”</em> a land where the gods dwelt. She strips the dark leaves of the koa. <em>“He wahine kino pahaʻohaʻo wale keia,”</em> a woman of mysterious body was this. She lives with Kiʻi, she lives with Kāne. And the time of her multitude is forgotten.</p>
  <p>The phrase <em>kino pahaʻohaʻo</em>, mysterious body, will return. Far later in the chant, in the genealogy that comes down through Wākea, a woman is named in almost the same words: <em>“O Haumea kino pahaʻohaʻo, o Haumea kino papawalu,”</em> Haumea of mysterious forms, Haumea of eightfold forms (line 1772, in <a href="#km-wa-13">Wā ʻUmikūmākolu</a>). The chant then says of Haumea that she was born again and again, recognised in one generation after another, <em>“o Haumea no ia,”</em> this was Haumea. The Kumulipo does not say in so many words that the Laʻilaʻi of the ninth wā is Haumea. But it describes them with the same words, it places both with the land of the gods, and it gives both a body that cannot be held to one form. The connection is the chant’s own to make, and it is left here as the chant leaves it, for the reader to hear.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>The earth broke open</h4>
  <kumu-passage wa="9" lines="665-672" title="Was pregnant there, the earth broke open"></kumu-passage>
  <p><em>“Oia no ke hoʻi iluna,”</em> she returned again upward; she dwelt in the sacred forest of the gods in Nuʻumealani. <em>“Hoʻokauhua ilaila, hoʻowa i ka honua,”</em> she was pregnant there, and the earth broke open. And then the births: Hahapoʻele, Groping-one; Hapopo, Dim-sighted; ʻOlohelohe, the Naked-one, last born. These are the same names that the eighth wā gave as the children of Laʻilaʻi (lines 627 to 630). The ninth wā has not moved forward in time. It has gone back and told the same births again, this time as an event in the land of the gods, where the earth splits to let them through.</p>
  <p>That doubling is one of the most important things to notice about the Kumulipo as it moves into the age of people. A genealogy is not only a list. It can be told from more than one side, and each telling adds a relationship. Told from below, Laʻilaʻi is a woman of the time when people multiplied, and her children are the first generations waking toward light. Told from above, she is a woman of mysterious body in the forest of the gods, and the same children are born out of a breaking of the earth. Both are true in the chant. The people of the Kumulipo belong to both worlds from their first generation.</p>
  <p><em>“Ua—ao—.”</em> It is day, for the second time. From here the chant becomes a genealogy of named chiefs, and the long lists begin.</p>
  <p>The day continues into <a href="#km-wa-10">Wā ʻUmi</a>, where Laʻilaʻi returns to live with Kāne and the lines of chiefs begin. Before it is <a href="#km-wa-08">Wā ʻEwalu</a>, the first day.</p>
</section>

<kumu-connections>{"concepts":[
 {"kind":"hawaiian","name":"Laʻilaʻi and ōlaʻi: calm and tremor","passage":"644-653","refs":["beckwith-1951"],"links":["km-wa-08"]},
 {"kind":"tradition","name":"The female firestick","passage":"656","note":"Fire-making by friction as an image of generation.","refs":["beckwith-1951"]},
 {"kind":"history","name":"The human history of fire","note":"A long, gradual process of using, keeping and making fire.","refs":["gowlett-2016"]},
 {"kind":"hawaiian","name":"Kino pahaʻohaʻo: Laʻilaʻi and Haumea","passage":"657-664","note":"The same epithet at lines 660 and 1772.","refs":["beckwith-1951"],"links":["km-wa-13","km-wa-15"]},
 {"kind":"tradition","name":"One genealogy told from two sides","passage":"665-672","note":"Lines 668-670 repeat the births of lines 627-630.","refs":["beckwith-1951"],"links":["km-wa-08","km-wa-10"]}
]}</kumu-connections>
`
            },
            {
              id:       'km-wa-10',
              partOf:   'km-mookuauhau',
              num:      'KM·W10',
              title:    'Wā ʻUmi — The Elder and the Younger Line',
              readTime: '20 min',
              image:    'assets/images/kumulipo/wa-10.png',
              content: `
<section class="kumu-hero kumu-reveal">
  <p class="kumu-hero__eyebrow">Kumulipo · Ka Wā ʻUmi · Lines 673–707</p>
  <h2 class="kumu-hero__title">Wā ʻUmi — The Elder and the Younger Line</h2>
  <p class="kumu-hero__subtitle">Laʻilaʻi, Kiʻi and Kāne, and the quarrel that decided rank</p>
</section>

<section class="kumu-section kumu-reveal">
  <p class="lead">With the tenth wā the Kumulipo becomes the genealogy of a chiefly house, and the first thing it records is a dispute. Laʻilaʻi has children with Kiʻi and with Kāne. There is whispering and sulking. Kāne falls silent, then grows jealous, suspects a secret union, and is driven off with stones. And out of the quarrel comes a ruling that would matter for every generation after: the children of the elder line will be lords, and the line runs first through Laʻilaʻi and first through Kiʻi. A human ancestor, not a god, stands at the head of the senior line.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>The wall and the post</h4>
  <kumu-passage wa="10" lines="673-681" title="Come hither, Laʻilaʻi"></kumu-passage>
  <p>The wā opens on an image Beckwith marks as uncertain: <em>“O mai la, o Laʻilaʻi ka paia,”</em> come hither, Laʻilaʻi, the wall; <em>“O Kane a Kapokinikini ka pou, o Kiʻi ka mahu,”</em> Kāne of Kapokinikini the post, Kiʻi the quiet one. Whatever the lines mean exactly, they place three figures in the frame of a house: a wall, a post, and one who is still. Then the children: Laʻiʻoloʻolo, Kamahaʻina the first-born, Kamamule, Kamakalua the second child, a girl; and then, again, <em>Poʻele-i</em>, Midnight, <em>Poʻele-a</em>, First-light, and <em>Wehi-wela-wehi-loa</em>, opening to the heat, opening wide. The names of waking from the eighth wā return, now as the children of a household.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Whispering, sulking, silence</h4>
  <kumu-passage wa="10" lines="682-696" title="Kāne kept silence, refused to speak"></kumu-passage>
  <p><em>“Hoʻi hou Laʻilaʻi noho ia Kane,”</em> Laʻilaʻi returned and lived with Kāne, and three children are born: Haʻi, Haliʻa, and Hakea, Fair-haired. Then the chant does something it has not done before. It records a mood, and it does it in sound. <em>“Hanau ka muki, muka, mukekeke,”</em> there was whispering, lip-smacking and clucking; <em>mulea, kukuku, kunenewa</em>, smacking, tut-tutting, head-shaking; <em>moku, monu, mumule ana</em>, sulking, sullenness, silence. The words click and murmur like the gossip they describe.</p>
  <p><em>“Mumule wale ana Kane i ka mule,”</em> Kāne kept silence, refused to speak. He is sullen, angry, resentful. Lines 692 and 693 are obscure, and Beckwith marks them with a question; they seem to speak of a hidden father. What is clear is the choice that follows: <em>“Hoʻole ka lani iaia muli wale,”</em> the chiefess refused him the youngest, and gave the sacred <em>ʻape</em> to Kiʻi; and she slept with Kiʻi.</p>
  <p>This is the first time the Kumulipo tells a story with feeling in it, rather than a sequence of births. It is worth noticing what that story is about. Not the creation of the world, not a battle between gods, but jealousy in a household over who fathered which child, and therefore over who comes first. In a genealogy whose purpose was to establish the rank of a chief, this is the question that matters most.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>The children of the elder would be lord</h4>
  <kumu-passage wa="10" lines="697-707" title="First through Laʻilaʻi, first through Kiʻi"></kumu-passage>
  <p>Kāne suspects the first-born, suspects Kiʻi and Laʻilaʻi of a secret union. They pelt him with stones. A spear is hurled; he shouts aloud: <em>“O kaʻu hoʻailona ia, ka ka muli,”</em> this is fallen to my lot, for the younger line. And the ruling follows: <em>“O ka ewe o kana muli i muli ai,”</em> his descendants would belong to the younger line; <em>“Haku ai kama hanau mua,”</em> the children of the elder would be lord; <em>“Imua ia Laʻilaʻi, imua ia Kiʻi,”</em> first through Laʻilaʻi, first through Kiʻi.</p>
  <p>Hawaiian has distinct words for this relationship: the <em>kaikuaʻana</em>, the elder sibling or the senior line, and the <em>kaikaina</em>, the younger. Rank, inheritance and the right to lead followed seniority of descent, and a chief’s genealogy was the proof of where they stood. The tenth wā gives that order its origin. Kāne, a god, is placed in the younger line. Kiʻi and Laʻilaʻi, the human ancestors, are placed first. The chiefs who trace descent from them stand in the senior line, ahead even of the descendants of a god.</p>
  <p>Polynesian societies across the Pacific shared this concern with seniority, and scholars who reconstruct ancestral Polynesian social life from shared vocabulary and archaeology, such as Patrick Kirch and Roger Green, treat it as part of an inheritance older than any single island (<src ref="kirch-green-2001">Kirch &amp; Green 2001</src>). The Kumulipo’s version is its own. It does not simply assert that the elder line rules. It tells how the order was decided, through jealousy and stones and a shouted claim, and so it admits that rank has a history, and that the history was contested.</p>
  <p><em>“Ka laua kama hanau lani la,”</em> the child of the two, born in the heavens. <em>“Puka—,”</em> came forth. The wā closes not on night or day but on emergence, and from here the names begin to pour out.</p>
  <p>The senior line leads into <a href="#km-wa-11">Wā ʻUmikūmākahi</a>, the longest wā, hundreds of names in descent. Before it is <a href="#km-wa-09">Wā ʻEiwa</a>, Laʻilaʻi between earth and heaven.</p>
</section>

<kumu-connections>{"concepts":[
 {"kind":"hawaiian","name":"Sound as mood: muki, muka, mukekeke","passage":"686-691","refs":["beckwith-1951"]},
 {"kind":"tradition","name":"Kaikuaʻana and kaikaina: the elder and younger line","passage":"697-707","note":"Kāne placed in the younger line; first through Laʻilaʻi and Kiʻi.","refs":["beckwith-1951","kirch-green-2001"],"links":["km-wa-11","km-wa-12"]},
 {"kind":"history","name":"Rank that has a history","note":"The chant tells how the order of seniority was contested and decided.","refs":["beckwith-1951"],"links":["km-wa-08","km-wa-09"]}
]}</kumu-connections>
`
            },
            {
              id:       'km-wa-11',
              partOf:   'km-mookuauhau',
              num:      'KM·W11',
              title:    'Wā ʻUmikūmākahi — Eight Hundred Pairs',
              readTime: '20 min',
              image:    'assets/images/kumulipo/wa-11.png',
              content: `
<section class="kumu-hero kumu-reveal">
  <p class="kumu-hero__eyebrow">Kumulipo · Ka Wā ʻUmikūmākahi · Lines 708–1545</p>
  <h2 class="kumu-hero__title">Wā ʻUmikūmākahi — Eight Hundred Pairs</h2>
  <p class="kumu-hero__subtitle">The longest wā: a genealogy held in memory, and the flood that ends it</p>
</section>

<section class="kumu-section kumu-reveal">
  <p class="lead">The eleventh wā is longer than the first ten together. After a short opening about Laʻilaʻi and her children, it becomes a single list: some eight hundred lines, each holding a husband’s name and a wife’s, generation after generation. Beckwith gives almost no English for them. Then, at the very end, the sea rises, the earth shakes, Wākea is named for the first time, and the whole multitude is lost in the passing night. This writing does not walk through every pair. The full list is in the chant view. What follows looks at how such a list is built, why it was kept, and what happens when it ends.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>She came bending down over Kiʻi</h4>
  <kumu-passage wa="11" lines="708-718" title="The earth swarmed with her offspring"></kumu-passage>
  <p>The wā begins with Laʻilaʻi once more, as a woman living among chiefs, <em>“a piʻo lani no,”</em> which Beckwith renders as married to her brother. <em>Piʻo</em> is the arch, the bending of a rainbow back to the ground it rose from, and in Hawaiian it named the highest rank of chiefly marriage, a union within the same senior line. <em>“Noho no iluna a iho piʻo ia Kiʻi,”</em> she lived above and came bending down over Kiʻi; <em>“Weli ai ka honua i na keiki,”</em> the earth swarmed with her offspring.</p>
  <p>Kamahaʻina the first-born, Kamamule the younger, Kamamainau the middle, Kamakulua the little one; Kamahaʻina lives as husband to Haliʻa; and then <em>“Hanau o Loaʻa ke kane,”</em> born was Loaʻa, the husband. From line 718 the form changes and does not change back for eight hundred lines: <em>Loaʻa ke kane — Nakelea ka wahine</em>, Loaʻa the man, Nakelea the woman. After that, only the names remain, joined by a dash.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>How a list of names is built</h4>
  <p>A list of eight hundred pairs sounds like something no one could hold in mind. Read closely, it turns out not to be a flat list at all. The names come in families, and the families have patterns that a chanter could follow.</p>
  <kumu-passage wa="11" lines="741-750" title="Pulu, Puluka, Pulukene…"></kumu-passage>
  <p>Some runs are built on a shared stem. Here the husbands are <em>Pulu, Puluka, Pulukene, Pulumakau, Pulukea</em>, and the wives <em>Lepea, Lelepe, Lelekau, Lelemau</em>: one root, varied line by line, so that each name leads to the next.</p>
  <kumu-passage wa="11" lines="1089-1112" title="Akahi, palua, puʻukolu…"></kumu-passage>
  <p>Other runs count. In lines 1089 to 1093 the husbands are <em>Akahi</em>-, <em>Palua</em>-, <em>Puʻukolu</em>-, <em>Puʻuhā</em>-, <em>Puʻulima</em>-, one, two, three, four, five, each followed by the same ending. Lines 1094 to 1098 count again, <em>Akahi, Palua, Paukolu, Puʻuhā, Pulima</em>; lines 1104 to 1108 count a third time, <em>Panakahi-, Panalua-, Panakolu-, Panahā-, Lewelima-</em>. And in each of the longer series, the sixth to ninth places are filled by the same four elements, <em>-akae-, -mauli-, -koʻiele-, -kuaiwa-</em>, in the same order. Whether these four were themselves counting words is not something this platform has confirmed; what is plain is that they work as a fixed sequence the chanter could rely on.</p>
  <p>Psychologists who study long oral traditions, such as ballads, epics and counting-out rhymes, have described how rhythm, sound, repetition and fixed structure work together to make very long texts memorable, each cue narrowing what can come next (<src ref="rubin-1995">Rubin 1995</src>). The eleventh wā shows those tools at work in Hawaiian form: names paired by gender, built on shared stems, counted in series, ending in shared suffixes. It is a genealogy, and it is also an instrument for remembering one.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Why keep eight hundred names</h4>
  <p>The Kumulipo was composed for a chief, and its genealogy is the proof of that chief’s place. A line that reached back through hundreds of generations to Laʻilaʻi and Kiʻi, and through them to the first night, was a line no rival could easily match. The eleventh wā is where that depth is built. Its length is not padding. It is the measure of how far back the line could be followed, and the chanter who could recite it without faltering was demonstrating, aloud and in public, that the line was unbroken.</p>
  <p>That gives the list a different kind of meaning from the earlier wā. The first wā asked to be read slowly, line by line. The eleventh asks to be heard as a whole, the way one hears the length of a voyage in the number of days it took. Each pair is a generation; each generation is a marriage; the unbroken run of marriages is the claim. Most of the names may never have belonged to remembered individuals with their own stories. Their work is to fill the distance between the age of the first people and the age of chiefs.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>The sea rises</h4>
  <kumu-passage wa="11" lines="1529-1545" title="The sea rages, rises over the beach"></kumu-passage>
  <p>The last pair, Loʻipo and Kilika, gives birth, and the list breaks open. <em>“Hanau ka ʻino, hanau ke au,”</em> born was rough weather, born the current; the booming of the sea, the breaking of foam; the roaring, advancing and receding of waves, the rumbling sound, <em>ka honua naueue</em>, the earthquake. <em>“Hoʻiloli ke kai, piʻi ka mauna,”</em> the sea rages and, in the Hawaiian, rises to the mountain; Beckwith softens it to <em>“rises over the beach.”</em> It rises silently to the inhabited places, rises gradually up over the land. Beckwith gives no English for lines 1537 and 1538 and prints only dots.</p>
  <p>A great wave that follows an earthquake and climbs toward the mountain is something the islands know. The Hawaiian Ridge has repeatedly shed enormous parts of its volcanoes into the sea; in 1989 James Moore, David Clague and Robin Holcomb mapped giant submarine landslides on its flanks, some among the largest on Earth (<src ref="moore-1989">Moore et al. 1989</src>). Such collapses, like large earthquakes, can drive waves far up a coast. The Kumulipo does not describe a particular event, and it would be wrong to make it into a geological record. But the chant’s sequence, earthquake, booming sea, a wave that rises silently toward the houses and the mountain, is the sequence of a tsunami, told by people who lived on islands that knew them.</p>
  <p>In the middle of the flood the chant names a new figure: <em>“Hanau o Poelua i ke alo o Wakea,”</em> born is Second-night on the lineage of Wākea. It is the first time Wākea appears in the Kumulipo. The stormy night is born, the night of plenty, the cock on the back of Wākea. Then the ending: the line of Kupolo-liʻili-aliʻi-mua-o-loʻipo, the first chief of the dim past, is ended. He was named long before, in the eighth wā, as the younger child at the first dawn (line 619); now his line closes; dead is the current sweeping in from the navel of the earth, a warrior wave. <em>“Hua na lau la nalo, nalo i ka po liolio,”</em> many who came vanished, lost in the passing night.</p>
  <p>Eight hundred generations end in a flood, and out of it the chant brings Wākea, whose line leads to Hāloa and to people as Hawaiians know them. The flood is a boundary between one age of the genealogy and the next.</p>
  <p>The flood leads into <a href="#km-wa-12">Wā ʻUmikūmālua</a>, Wākea, Papa and the birth of Hāloa. Before it is <a href="#km-wa-10">Wā ʻUmi</a>, the elder and the younger line.</p>
</section>

<kumu-connections>{"concepts":[
 {"kind":"hawaiian","name":"Piʻo: the arch of the highest marriage","passage":"708-718","refs":["beckwith-1951"],"links":["km-wa-10"]},
 {"kind":"philosophy","name":"An instrument for remembering","passage":"1089-1112","note":"Shared stems, counted series and fixed endings as aids to memory.","refs":["rubin-1995"]},
 {"kind":"tradition","name":"Depth of descent as proof of rank","refs":["beckwith-1951"],"links":["km-wa-10","km-wa-12"]},
 {"kind":"ecology","name":"Earthquake, wave, and the Hawaiian Ridge","passage":"1530-1538","note":"Giant submarine landslides; the sequence of a tsunami.","refs":["moore-1989"]},
 {"kind":"tradition","name":"Wākea first named","passage":"1539-1545","refs":["beckwith-1951"],"links":["km-wa-12","km-wa-13"]}
]}</kumu-connections>
`
            },
            {
              id:       'km-wa-12',
              partOf:   'km-mookuauhau',
              num:      'KM·W12',
              title:    'Wā ʻUmikūmālua — Toward Wākea and Papa',
              readTime: '20 min',
              image:    'assets/images/kumulipo/wa-12.png',
              content: `
<section class="kumu-hero kumu-reveal">
  <p class="kumu-hero__eyebrow">Kumulipo · Ka Wā ʻUmikūmālua · Lines 1546–1734</p>
  <h2 class="kumu-hero__title">Wā ʻUmikūmālua — Toward Wākea and Papa</h2>
  <p class="kumu-hero__subtitle">Mountain and ocean, upland and sea, and the birth of Hāloa</p>
</section>

<section class="kumu-section kumu-reveal">
  <p class="lead">After the flood, the genealogy begins again. The twelfth wā is another long run of paired names, close to two hundred, and like the eleventh it gives almost no English. But its names are different. They are full of landscape: buds and hillocks, mountains, cliffs, uplands and seas. Husbands and wives are paired as opposites that complete each other. Near the end, Kāne and Kanaloa appear as twins, the counting returns with the names of Wākea and Papa hidden inside it, and the wā closes on one line that carries the whole weight of the genealogy: Wākea lived with Haumea, with Papa, with Haohokakalani, and Hāloa was born.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>From hillock to mountain</h4>
  <kumu-passage wa="12" lines="1546-1562" title="Opuʻupuʻu the man, Laʻaniha the woman"></kumu-passage>
  <p>The first husband is <em>Opuʻupuʻu</em>, and the eleven that follow share his stem: <em>Opuʻupe, Opuʻumauna, Opuʻuhaha</em>, through to <em>Opuʻukalalele</em>. An <em>opuʻu</em> is a bud, and the swelling of a hill. Then the stem changes to <em>Mauna</em>: <em>Maunanui</em>, great mountain; <em>Maunaneʻe</em>; <em>Maunapapapa</em>; <em>Maunahaʻahaʻa</em>, low mountain; <em>Maunahiolo</em>, the mountain falling away. And then <em>Puʻukahonua</em>, hill of the earth. The genealogy that the flood had ended begins again as a landscape rising out of the water: bud, swelling, mountain.</p>
  <p>It would be easy to make too much of this; these are names of people in a genealogy, not a description of geology. But the order is suggestive. The eleventh wā ended with the sea rising to the mountain. The twelfth begins by naming mountains, as if the land were being called back up.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Mountain and ocean</h4>
  <kumu-passage wa="12" lines="1574-1586" title="Kalolomauna and Kaloloamoana"></kumu-passage>
  <p>In the middle of the wā a husband is named <em>Hawaiʻi</em> (line 1574), and around him the pairs begin to mirror each other. <em>Kalolomauna — Kaloloamoana</em>, of the mountain and of the ocean. <em>Punalauka — Punalakai</em>, the spring of the upland and the spring of the sea. <em>Piheʻeluna — Piheʻelalo</em>, above and below. <em>Palipali — Palimoe</em>, the steep cliff and the cliff lying down.</p>
  <p>These are not random names. They are the great complementary pairs of Hawaiian thought, <em>uka</em> and <em>kai</em>, upland and sea; <em>luna</em> and <em>lalo</em>, above and below; <em>mauna</em> and <em>moana</em>, mountain and ocean. The same pairing ran through the first wā, where every creature of the sea was guarded by a plant of the land. Here it becomes marriage. Each couple is a whole made of two halves, and each generation is a joining of the two sides of the world.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>One name seeds the next</h4>
  <kumu-passage wa="12" lines="1690-1696" title="Pahiolo, Lanipahiolo…"></kumu-passage>
  <p>Late in the wā the list does something else that helps it hold together. In line 1690 the wife is <em>Pahiolo</em>; in line 1691 the husband is <em>Lanipahiolo</em>. His wife is <em>Mukumulani</em>; the next husband is <em>Hoʻomukulani</em>. His wife is <em>Newaʻa</em>; the next husband is <em>Hoʻonewa</em>. Then <em>Kuaʻaʻala</em> and <em>Lanukuʻaʻaʻala</em>; then <em>Pilimeha-e</em> and <em>Hoʻopilimeha-e</em>. Each mother’s name is carried into the name of the next generation’s father, and the chanter moving down the list hears the next name already sounding in the last one. It is a genealogy in which the generations are linked in sound as well as in descent.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Twins, and a count toward Wākea</h4>
  <kumu-passage wa="12" lines="1710-1734" title="O Kāne he mau māhoe, o Kanaloa he mau māhoe"></kumu-passage>
  <p>Near the end the pattern breaks. <em>“Hanau Paliku,”</em> Paliku is born, alone. Then <em>Ololo</em>, <em>Ololohonua</em>, and <em>Kumuhonua</em>, a name that means the foundation or source of the earth. And then a line unlike any other in the list: <em>“O Kane he mau mahoe, o Kanaloa he mau mahoe,”</em> Kāne a twin, Kanaloa a twin. The two akua who were born as siblings of the first people in the eighth wā appear again, deep in the genealogy, as twins.</p>
  <p>Then the counting comes back, and this time it is shared between husband and wife. <em>Kahi</em>anahinakiʻiakea and <em>Lua</em>anahinakiʻipapa, one and two; <em>Kolu</em>- and <em>Haʻa</em>-, three and four; <em>Lima</em>- and <em>Ono</em>-, five and six; <em>Hiku</em>- and <em>Walu</em>-, seven and eight; <em>Iwa</em>- and <em>Lohanahana</em>-, nine and a closing name. The husbands’ names all end in <em>-kiʻiakea</em> and the wives’ in <em>-kiʻipapa</em>. Inside those endings are <em>akea</em>, the wide expanse, which echoes the name Wākea, and <em>papa</em>, the foundation, which is the name Papa. The genealogy is counting down toward them, couple by couple, before it names them.</p>
  <p>And then it does: <em>“Wakea i noho ia Haumea, ia Papa, ia Haohokakalani, hanau o Haloa,”</em> Wākea lived with Haumea, with Papa, with Haohokakalani, and Hāloa was born. Beckwith gives no English for the line (<src ref="beckwith-1951">Beckwith 1951</src>), and the chant gives no more. One woman under three names, or three women; the line does not say. In the thirteenth wā Haumea will be recognised again and again under different names, which suggests that, for this chant, a single woman can be known by many. <em>“O Haloa—no,”</em> it is Hāloa.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Hāloa</h4>
  <p>Here the Kumulipo only names Hāloa. It will return to him at the end of the next wā, in two lines that tell his story in the briefest form: <em>“Kanu ia Haloa ulu hahaloa,”</em> Hāloa was buried, and a long taro stalk grew (line 1811, in <a href="#km-wa-13">Wā ʻUmikūmākolu</a>). Other moʻolelo tell it more fully: a first child of Wākea’s line born without life and buried, from whose body grew the kalo, and a second child, also named Hāloa, from whom Hawaiian people descend. In that telling the kalo is the elder sibling and people the younger, and the elder feeds the younger while the younger cares for the elder. Those fuller moʻolelo have not yet been read for this platform from a named source, so they are given here only in outline.</p>
  <p>What the Kumulipo itself does is set Hāloa at the end of a wā in which every couple joined upland and sea, mountain and ocean. After more than seventeen hundred lines, the genealogy arrives at a name that, for many Hawaiians, means the relationship between people and the land that feeds them. The tenth wā settled who is elder and who is younger. Here, at the close of the twelfth, the chant reaches the ancestor through whom that question becomes a question about land and food.</p>
  <p>Hāloa leads into <a href="#km-wa-13">Wā ʻUmikūmākolu</a>, where Haumea is born again and again. Before it is <a href="#km-wa-11">Wā ʻUmikūmākahi</a>, the eight hundred pairs and the flood.</p>
</section>

<kumu-connections>{"concepts":[
 {"kind":"hawaiian","name":"Opuʻu to Mauna: names that rise","passage":"1546-1562","refs":["beckwith-1951"],"links":["km-wa-11"]},
 {"kind":"philosophy","name":"Uka and kai, luna and lalo: marriage as a whole of two halves","passage":"1574-1586","refs":["beckwith-1951"],"links":["km-wa-01"]},
 {"kind":"philosophy","name":"Names linked in sound across generations","passage":"1690-1696","refs":["rubin-1995"],"links":["km-wa-11"]},
 {"kind":"tradition","name":"Kāne and Kanaloa as twins","passage":"1714","refs":["beckwith-1951"],"links":["km-wa-08"]},
 {"kind":"hawaiian","name":"Counting toward Ākea and Papa","passage":"1727-1731","refs":["beckwith-1951"]},
 {"kind":"tradition","name":"Wākea, Haumea, Papa and Hāloa","passage":"1734","note":"The line that closes the wā; Hāloa and the kalo return at line 1811.","refs":["beckwith-1951"],"links":["km-wa-13","km-wa-15"]}
]}</kumu-connections>
`
            },
            {
              id:       'km-wa-13',
              partOf:   'km-mookuauhau',
              num:      'KM·W13',
              title:    'Wā ʻUmikūmākolu — Haumea of Many Forms',
              readTime: '20 min',
              image:    'assets/images/kumulipo/wa-13.png',
              content: `
<section class="kumu-hero kumu-reveal">
  <p class="kumu-hero__eyebrow">Kumulipo · Ka Wā ʻUmikūmākolu · Lines 1735–1813</p>
  <h2 class="kumu-hero__title">Wā ʻUmikūmākolu — Haumea of Many Forms</h2>
  <p class="kumu-hero__subtitle">Papa who gives birth to islands, the first kapu, and the taro that grew from Hāloa</p>
</section>

<section class="kumu-section kumu-reveal">
  <p class="lead">The thirteenth wā is short, and it is one of the densest in the chant. It begins with another run of paired names, many of them built on <em>papa</em>, the foundation. Then the pairs give way to a story. Haumea is born, and then born again under other names, and recognised each time: Haumea of mysterious forms, of eightfold forms, of thousands upon thousands of forms. Her children come from the brain. Papa appears as the one who gives birth to islands, lives with Wākea, and is deceived. Out of that deception come the kapu, the rules of the house and the food. And the wā ends where the last one began: Hāloa is buried, and a long taro stalk grows.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Layers of Papa</h4>
  <kumu-passage wa="13" lines="1735-1754" title="Kapapaluna and Kapapailalo"></kumu-passage>
  <p>The pairs at the opening are built on one word. <em>Kapapanuinuiauakea</em>; <em>Kapapaku — Kapapamoe</em>, the standing layer and the lying layer; <em>Kapapaluna — Kapapailalo</em>, the upper layer and the lower; <em>Kapapauli — Kapapapoha</em>. A <em>papa</em> is a flat stratum, a foundation, a layer of rock or reef. The list stacks one on another, upper and lower, standing and lying, the way the earth is laid down. And among them the far wave-riding of the seventh and eighth wā returns as a name, <em>Ka-pō-heʻenalu</em>, and then <em>Papaheʻenalu</em>. The genealogy is gathering the layers on which the next figures will stand.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Haumea was recognised, this was Haumea</h4>
  <kumu-passage wa="13" lines="1760-1778" title="Haumea of mysterious forms"></kumu-passage>
  <p>Four daughters are born, each living with a husband: Laumiha with Kū-the-lord-of-heaven, Kahaʻula with Kū-overturning-earth, Kahakauakoko with Kū-the-brown-haired-chief, and <em>“Hanau o Haumea he wahine, i noho ia Kanaloa-akua,”</em> Haumea, who lived with the god Kanaloa. Then more women are born, Hina-of-abundant-food-plants, Huhune, Haunuʻu, Haulani, and at the last of them the chant stops: <em>“Hanau o Hikapuanaiea he wahine, ike [i]a Haumea, o Haumea no ia,”</em> born was Hikapuanaiea, a woman; Haumea was recognised, this was Haumea.</p>
  <p>The woman born under a new name turns out to be Haumea again. And the chant breaks into praise: <em>“O Haumea kino pahaʻohaʻo, o Haumea kino papawalu,”</em> Haumea of mysterious forms, Haumea of eightfold forms; of four-hundred-thousand-fold forms, of four-thousand-fold forms; <em>“I manomano i ka lehulehu o na kino,”</em> with thousands upon thousands of forms. <em>“Laha Haumea i na moʻopuna,”</em> Haumea spread through her grandchildren.</p>
  <p>This is a different idea of a person from the one the genealogy has used so far. In the long lists each name was one generation. Haumea is not held by a single place in the line. She is born, and born again among her own descendants, recognised in a woman of a later generation, so that the genealogy loops back through her. The words used for her, <em>kino pahaʻohaʻo</em>, are the words the ninth wā used for Laʻilaʻi, the first woman (line 660). The chant does not say they are one. It describes them in the same terms, and it leaves the reader to notice.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Born from the brain</h4>
  <kumu-passage wa="13" lines="1779-1791" title="Her children came out from the brain"></kumu-passage>
  <p>Haumea’s children are not born in the ordinary way. <em>“Oia wahine hanau manawa i na keiki,”</em> this woman bore children through the <em>manawa</em>, the soft place on a newborn’s head; <em>“Hanau keiki puka ma ka lolo,”</em> her children came out from the brain. Laumiha, Kahaʻula, Kahakauakoko, the daughters named at the start of the story, are named again, each <em>hanau ma ka lolo</em>, born from the brain. The ninth wā already said this of the children of Kiʻi (line 649). It marks the descendants of these women as born of the head, the most sacred part of the body, and so as different in kind from the lines around them.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Papa who gives birth to islands</h4>
  <kumu-passage wa="13" lines="1792-1801" title="Great-Papa-giving-birth-to-islands"></kumu-passage>
  <p>Then three names in three lines: <em>Papa-huli-honua</em>, Papa who turns to the earth; <em>Papa-huli-lani</em>, Papa who turns to the heavens; <em>Papa-nui-hanau-moku</em>, great Papa who gives birth to islands. <em>“O Papa i noho ia Wakea,”</em> Papa lived with Wākea. The foundation layers that opened the wā have become a woman, and the woman gives birth to land.</p>
  <p>Islands that are born one after another are what the Hawaiian chain is. The islands are the summits of volcanoes formed as the Pacific plate moves over a source of heat deep in the mantle; each island is carried away from the source as a new one forms behind it, so that the chain runs from old, worn islands in the northwest to young, active ones in the southeast. The line of islands and seamounts continues far beyond Hawaiʻi into the Emperor Seamounts, and the sharp bend between the two chains was dated by Warren Sharp and David Clague in 2006 to about fifty million years ago, recording a change in the plate’s motion (<src ref="sharp-clague-2006">Sharp &amp; Clague 2006</src>). The chant knows none of this, and it should not be read as if it did. But <em>hānau moku</em>, giving birth to islands, is an apt name for a process in which one source brings forth island after island, each a child of the same mother.</p>
  <p>The story turns at once. <em>“Hanau inaina ke keʻu,”</em> born was jealousy, anger; <em>“Hoʻopunini ia Papa e Wakea,”</em> Papa was deceived by Wākea. Wākea orders the sun and the moon; he assigns the night to Kāne for the younger, and the night to Hilo for the first-born. The genealogy of the gods becomes the ordering of time.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Kapu, and the taro that grew</h4>
  <kumu-passage wa="13" lines="1802-1813" title="Hāloa was buried, a long taro stalk grew"></kumu-passage>
  <p>Out of the deception come the kapu. <em>“Kapu kipaepae ka hanuʻu,”</em> kapu the house platform, the place of sitting; kapu the house where Wākea lived; and then, in Beckwith’s English, a run of kapu on plants: the acrid <em>ʻape</em>, the bitter <em>ʻākia</em>, the narcotic <em>ʻauhuhu</em>, the <em>ʻuhaloa</em> for long life, the bitter part of the taro leaf, and <em>“ka haloa ku ma ka peʻa,”</em> the taro stalk that stood by the woman’s kapu house. The Kumulipo places the origin of these kapu here, in the house of Wākea and Papa, at the moment of a broken trust. The rules that ordered daily life begin, in the chant, as a response to a wrong.</p>
  <p>And then: <em>“Kanu ia Haloa ulu hahaloa,”</em> Hāloa was buried, a long taro stalk grew; <em>“O ka lau o Haloa i ke ao la,”</em> the offspring of Hāloa into the day. The name that closed the twelfth wā is planted in the thirteenth. In two lines the chant tells what other moʻolelo tell at length: the kalo grows from the buried Hāloa, and the descendants of Hāloa come into the light. The elder sibling is the plant; the younger are the people. <em>“Pu—ka—,”</em> came forth.</p>
  <p>The descendants of Hāloa lead into <a href="#km-wa-14">Wā ʻUmikūmāhā</a>. Before it is <a href="#km-wa-12">Wā ʻUmikūmālua</a>, the count toward Wākea and Papa.</p>
</section>

<kumu-connections>{"concepts":[
 {"kind":"hawaiian","name":"Papa: layer, foundation, woman","passage":"1735-1754","refs":["beckwith-1951"],"links":["km-wa-12"]},
 {"kind":"tradition","name":"Haumea recognised again and again","passage":"1760-1778","note":"Kino pahaʻohaʻo at lines 660 and 1772.","refs":["beckwith-1951"],"links":["km-wa-09","km-wa-15"]},
 {"kind":"hawaiian","name":"Born from the brain","passage":"1779-1791","refs":["beckwith-1951"],"links":["km-wa-09"]},
 {"kind":"ecology","name":"Hānau moku: islands born from one source","passage":"1792-1795","note":"The Hawaiian-Emperor chain and its bend.","refs":["sharp-clague-2006"]},
 {"kind":"tradition","name":"The origin of kapu in the house of Wākea","passage":"1796-1810","refs":["beckwith-1951"]},
 {"kind":"tradition","name":"Hāloa and the kalo","passage":"1810-1813","note":"The elder sibling as plant, the younger as people.","refs":["beckwith-1951"],"links":["km-wa-12"]}
]}</kumu-connections>
`
            },
            {
              id:       'km-wa-14',
              partOf:   'km-mookuauhau',
              num:      'KM·W14',
              title:    'Wā ʻUmikūmāhā — The Swinging Stars',
              readTime: '20 min',
              image:    'assets/images/kumulipo/wa-14.png',
              content: `
<section class="kumu-hero kumu-reveal">
  <p class="kumu-hero__eyebrow">Kumulipo · Ka Wā ʻUmikūmāhā · Lines 1814–1929</p>
  <h2 class="kumu-hero__title">Wā ʻUmikūmāhā — The Swinging Stars</h2>
  <p class="kumu-hero__subtitle">Fixed stars, Hina who floated in the sea, and the cock on the ridgepole</p>
</section>

<section class="kumu-section kumu-reveal">
  <p class="lead">The fourteenth wā begins as another list of couples and then lifts its eyes. Wākea is named again, a man of great bundles is born, and everything is gathered and set fast with Makaliʻi, the Pleiades. Then, for some fifty lines, the chant names the stars: <em>lewa</em>, it swings, this one; <em>lewa</em>, that one. After the stars comes Hina, found floating in the sea as a bailing gourd, from whose body come corals, eels, sea urchins and stone. The wā ends with a cock scratching Wākea’s back, flying to the ridgepole, and becoming lord, while heaven and earth shake.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Fixed fast with Makaliʻi</h4>
  <kumu-passage wa="14" lines="1841-1850" title="Fixed are the stars suspended in the sky"></kumu-passage>
  <p>After some twenty-seven pairs of names, the list opens into sentences again. Kupulanakehau lives with Kahiko-luamea, and a child is born: <em>“O Wakea no ia,”</em> this was Wākea. The ancestor whose name the twelfth wā counted toward and whose house the thirteenth filled with kapu is given his own parents here, as the genealogy circles back to place him. His youngest sibling is <em>“kanaka ʻopeʻope nui,”</em> a man of great bundles. And then: <em>“Huihui a kau io Makaliʻi, pa—ʻa,”</em> collected and placed with Makaliʻi, fixed fast; <em>“Paʻa na hoku kau i ka lewa,”</em> fixed are the stars suspended in the sky.</p>
  <p>Makaliʻi is the Pleiades, and in the Hawaiian year its rising in the evening sky marked the season of Makahiki. The first line of the Kumulipo already named it: <em>“O ke au o Makaliʻi ka po,”</em> the time of the rise of the Pleiades (line 5). Near the end of the chant the same cluster returns, now as the fastening point of all the stars. The cosmos that began in the time of Makaliʻi is, in the fourteenth wā, held in place by it.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Lewa: a sky that moves</h4>
  <kumu-passage wa="14" lines="1851-1888" title="There swings Kaʻawela…"></kumu-passage>
  <p>Then the stars, two to a line, each with the same verb: <em>“Lewa Kaʻawela, lewa Kupoilaniua,”</em> Kaʻawela swings, Kupoilaniua swings. <em>Lewa</em> is to float, to hang, to swing. The stars are fixed, <em>paʻa</em>, and they swing. Both are true of the night sky: the stars keep their places relative to one another, and the whole sky turns, each star rising in the east, swinging overhead and setting in the west. A list that says <em>paʻa</em> and then <em>lewa</em> fifty times is describing the sky as a navigator sees it.</p>
  <p>Some of the names are given places: Wainaku, Beckwith notes, was the patron star of Hilo; Wailea of Maui; Poloʻula of Oʻahu; Kalalani of Lānaʻi; Kaʻalolo of Niʻihau. Others she ties to stars in European astronomy, and here her notes need care. She identifies <em>ʻAʻa</em> as Sirius (line 1873), <em>Hikikauelia</em> as the Sirius of navigators (line 1883), and <em>Hikikaulonomeha</em> as the Sirius of astrologers (line 1884): three Hawaiian names for one star. That may reflect different traditions of naming, or it may show how uncertain the identifications are. Star names were held by specialists and differed between islands and schools, and many of Beckwith’s brackets should be read as suggestions, not settled facts.</p>
  <p>Knowing the stars, where each rises and sets, was the knowledge on which voyaging across the Pacific depended. In the 1970s the anthropologist Ben Finney and others argued, against those who believed the islands had been settled by drift, that Polynesian voyaging canoes could be sailed and navigated deliberately over long distances, and the voyages of the canoe Hōkūleʻa were undertaken partly to test it (<src ref="finney-1977">Finney 1977</src>). The swinging stars of the fourteenth wā are a catalogue of the sky that such voyaging needed, set inside a genealogy of chiefs.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>The Seven, counted</h4>
  <kumu-passage wa="14" lines="1895-1902" title="Swing the Seven, na Hiku"></kumu-passage>
  <p>One cluster is counted star by star: <em>“Lewa na Hiku, lewa Hiku-kahi,”</em> the Seven swing, the first of the Seven swings; <em>Hiku-alua, Hiku-kolu, Hiku-ahā, Hiku-lima, Hiku-ono, Hiku-pau</em>, the second to the sixth, and the last. Beckwith takes <em>na Hiku</em> as the Big Dipper. The same counting that held the long genealogies together in the eleventh and twelfth wā is used here to hold a constellation. Then the stars become seed: <em>“Lu ka ʻanoʻano Makaliʻi, ʻanoʻano ka lani,”</em> sown was the seed of Makaliʻi, seed of the heavens; <em>“Lu ka ʻanoʻano akua, he akua ka la,”</em> sown was the seed of the gods, the sun is a god.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Hina who floated in the sea</h4>
  <kumu-passage wa="14" lines="1903-1913" title="Hina-ia-ka-malama floated as a bailing gourd"></kumu-passage>
  <p>Among the seeds is <em>“ka ʻanoʻano a Hina,”</em> the seed of Hina, and the chant turns to her story. Hina-ia-ka-malama, Hina-in-the-moon, is found by Wākea in the deep sea, in a sea of coral, a turbulent sea. She floats as a bailing gourd, <em>he ka</em>, and is hung up in the canoes, and so is called Hina-the-bailer. Taken ashore and set by the fire, she gives birth: <em>“Hanau koʻakoʻa, hanau ka puhi,”</em> born were corals, born the eels; the small and large sea urchins; <em>“Hanau ka ʻeleku, hanau ke ʻa,”</em> the black stone, the volcanic stone. And so she is called <em>Hina-halakoʻa</em>, the woman from whose womb come various forms.</p>
  <p>The chant began, in the first wā, with the birth of the coral polyp out of the slime of the night. Here, near its end, coral is born again, this time from a woman found floating in the sea, a moon goddess who becomes a bailer in a voyaging canoe. The reef, the eel and the urchin of the first wā are given a second mother within the genealogy of chiefs. Like Haumea in the thirteenth wā, Hina is a woman of many forms, and through her the oldest creatures of the chant are drawn into the family of Wākea.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>The cock on the ridgepole</h4>
  <kumu-passage wa="14" lines="1914-1929" title="The cock was lord"></kumu-passage>
  <p>Hina craves food, and Wākea goes to fetch it. He sets up images, <em>kiʻi</em>, on a platform, in a neat row; and, <em>“Kiʻi Wakea moe ia Hina-kaweoʻa,”</em> Wākea as an image sleeps with Hina-kaweʻoa. Born is the cock, and it perches on Wākea’s back. It scratches his back. Wākea is jealous, vexed, annoyed; he thrusts it away and it flies to the ridgepole. <em>“O ka moa i kaupaku, o ka moa i ka haku,”</em> the cock was on the ridgepole, the cock was lord. The eleventh wā had already named <em>“ka moa i ke kua o Wakea,”</em> the cock on the back of Wākea (line 1542). Now the chant tells what happened to it.</p>
  <p>What the episode means is not settled here. What can be seen is its shape. A child born of Wākea’s disguise sits on his back, scratches him, is pushed away, and rises above him to the highest point of the house. The one who was thrust off becomes lord. The tenth wā turned on the same reversal, a god placed in the younger line and the human children made first. The chant keeps returning to the idea that rank is not simply given. It is contested, displaced, and claimed.</p>
  <p><em>“O ka ʻanoʻano ia a Kaʻeoʻeo, e halakau nei i ka lewa,”</em> this was the seed of the high one, begotten in the heavens. <em>“Ua lewa ka lani, ua lewa ka honua,”</em> the heavens shook, the earth shook; the same word that made the stars swing now moves heaven and earth. <em>“I ka Nuʻu no,”</em> even to the sacred places.</p>
  <p>The shaking of heaven and earth leads into <a href="#km-wa-15">Wā ʻUmikūmālima</a>, Haumea of Nuʻumea and the time of Māui. Before it is <a href="#km-wa-13">Wā ʻUmikūmākolu</a>, Haumea of many forms.</p>
</section>

<kumu-connections>{"concepts":[
 {"kind":"cosmology","name":"Makaliʻi at the beginning and near the end","passage":"1849-1850","note":"Line 5 and line 1849.","refs":["beckwith-1951"],"links":["km-wa-01"]},
 {"kind":"cosmology","name":"Paʻa and lewa: a sky fixed and turning","passage":"1851-1888","refs":["beckwith-1951"]},
 {"kind":"history","name":"Reading Beckwith’s star identifications","passage":"1873-1884","note":"Three names identified as Sirius.","refs":["beckwith-1951"]},
 {"kind":"history","name":"Stars and voyaging","refs":["finney-1977"],"links":["km-wa-07","km-wa-08"]},
 {"kind":"tradition","name":"Hina-halakoʻa: the coral born again","passage":"1903-1913","refs":["beckwith-1951"],"links":["km-wa-01","km-wa-13"]},
 {"kind":"tradition","name":"The cock that became lord","passage":"1914-1929","refs":["beckwith-1951"],"links":["km-wa-10","km-wa-11"]}
]}</kumu-connections>
`
            },
            {
              id:       'km-wa-15',
              partOf:   'km-mookuauhau',
              num:      'KM·W15',
              title:    'Wā ʻUmikūmālima — Haumea of Nuʻumea, and Māui',
              readTime: '20 min',
              image:    'assets/images/kumulipo/wa-15.png',
              content: `
<section class="kumu-hero kumu-reveal">
  <p class="kumu-hero__eyebrow">Kumulipo · Ka Wā ʻUmikūmālima · Lines 1930–2048</p>
  <h2 class="kumu-hero__title">Wā ʻUmikūmālima — Haumea of Nuʻumea, and Māui</h2>
  <p class="kumu-hero__subtitle">A woman of many bodies grows old; a trickster hooks the islands and snares the sun</p>
</section>

<section class="kumu-section kumu-reveal">
  <p class="lead">The fifteenth wā tells two stories that bracket a short run of names. The first is Haumea’s, the woman of many forms from the thirteenth wā. She leaves her land in jealousy, crosses to Kalihi, enters a breadfruit tree and becomes it, lives with her children and grandchildren generation after generation, and at last is seen for what time has made her: wrinkled, shrivelled, cast off. The second is Māui’s. Born of Hina-of-the-fire, he fights his nine strifes, fishes with the hook Manaiakalani to draw the islands together, snares the sun, and dies on the windward coast of Oʻahu. Between them the line of chiefs passes through ʻUlu and Nanaʻulu.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Haumea becomes a breadfruit tree</h4>
  <kumu-passage wa="15" lines="1930-1945" title="She became a breadfruit tree"></kumu-passage>
  <p><em>“O Haumea wahine o Nuʻumea i Kukuihaʻa,”</em> Haumea, woman of Nuʻumea. She comes from Paliuli and Kuaihealani, lands of the far and the sacred, and at the parting of earth and heaven she leaves, <em>“jealous of her husband’s second mate.”</em> She comes to the land of Lua, becomes the wife of Makea, and then <em>“O Haumea wahine o Kalihi o Koʻolau,”</em> a woman of Kalihi in Koʻolau, on the edge of the cliff. There she enters a growing tree: <em>“Komo i ka ʻulu, he ʻulu ia,”</em> she entered a breadfruit and became breadfruit; <em>“O kino ʻulu, o pahu ʻulu, o lau ʻulu ia nei,”</em> a breadfruit body, trunk and leaves. <em>“He lau kino o ia wahine o Haumea,”</em> many forms had this woman.</p>
  <p>The breadfruit, like the pig, the rat and the dog, came to Hawaiʻi in voyaging canoes. It is grown from cuttings and root shoots, and many of its varieties in the eastern Pacific produce few or no seeds, so it could only spread where people carried it. A genetic study by Nyree Zerega, Diane Ragone and Timothy Motley in 2004 traced the complex origins of breadfruit from New Guinea and the islands to its east, and used its spread as evidence for the movements of people across Oceania (<src ref="zerega-2004">Zerega et al. 2004</src>). In the Kumulipo, the ancestor of many forms takes one of her bodies as the tree that came with the voyagers and fed them.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Mysterious in the way she lived</h4>
  <kumu-passage wa="15" lines="1946-1966" title="Haumea was seen to be shrivelled"></kumu-passage>
  <p><em>“O Haumea nui aiwaiwa,”</em> great Haumea was mysterious, and mysterious in the way she lived: <em>“Nonoho i na moʻopuna, i ka moemoe i na keiki,”</em> she lived with her grandchildren, she slept with her children. The chant names them one by one, Kauakahi, Kauahulihonua, Hāloa, Waia, Hinanalo, Nanakahili, Wailoa, most with a wife whose name is one of the women born in the thirteenth wā. Beckwith marks the relationship in each line with a question. It is the same pattern the thirteenth wā described as rebirth, Haumea recognised again in a woman of a later generation, now told from the other side: the ancestor returning as the partner of her own descendants.</p>
  <p>Then the recognition becomes harsh. <em>“Hanau o Kiʻo, ike [i]a Haumea,”</em> Kiʻo was born, Haumea was recognised; <em>“Ike [i]a o Haumea he piʻaluʻalu,”</em> Haumea was seen to be shrivelled. Cold, sour, wrinkled behind and before, a woman generations old. The chant that praised her thousands of forms now describes her age without softening it. A being who renews herself through her descendants is, at last, seen; and once seen, she is let go. <em>“Ia Kiʻo laha na liʻi,”</em> with Kiʻo came forth the chiefs.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>ʻUlu and Nanaʻulu</h4>
  <kumu-passage wa="15" lines="1967-1984" title="Born was ʻUlu, born Nanaʻulu"></kumu-passage>
  <p>A short line of couples follows Kiʻo, and in it a pair of brothers: <em>“Hanau o ʻUlu, hanau o Nanaʻulu.”</em> Later Hawaiian genealogies often treat ʻUlu and Nanaʻulu as the heads of two great chiefly lines; the Kumulipo follows ʻUlu’s line, couple by couple, down to Akalana and Hina-a-ke-ahi, Hina-of-the-fire. Their sons are the Māui: Māui the first, Māui the middle, Māui-kiʻikiʻi, and Māui-a-ka-malo, Māui-of-the-loincloth.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>The strifes of Māui</h4>
  <kumu-passage wa="15" lines="1985-2009" title="That was Māui’s first strife"></kumu-passage>
  <p>Māui’s birth is strange. Hina-of-the-fire conceives, and <em>“He huamoa ke keiki a Hina,”</em> the child of Hina was delivered in the shape of an egg; she had not slept with a fowl, yet a fowl was born; the child chirped, and Hina was puzzled. The same line about Hina’s egg appeared, without explanation, in the middle of the star list of the fourteenth wā (line 1889). Here it finds its story.</p>
  <p>Then Māui’s life is told as a series of <em>ua</em>, which Beckwith renders as strifes, and they are counted: <em>“O ka ua mua ia a Maui,”</em> that was Māui’s first strife, against the two guards of the cave, Hina’s brothers; the second, fetching the black ʻawa of Kāne and Kanaloa; the third, the quarrel over the ʻawa strainer; the fourth, the bamboo of Kāne and Kanaloa; the fifth and sixth at the enclosure and tower of the heiau. The counting that held the genealogies together now holds together a hero’s deeds. And between them Māui asks who his father is, and Hina answers that the loincloth of Kalana is his father.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Drawing the lands of old ocean together</h4>
  <kumu-passage wa="15" lines="2010-2034" title="Manaiakalani, that is the hook"></kumu-passage>
  <p>Hina longs for fish, and sends Māui to his father for the line and hook: <em>“O Manai-a-ka-lani o ka makau ia, o ka lou [a]na o na moku e hui ka moana kahiko,”</em> Manaiakalani, that is the hook, for drawing together the lands of old ocean. Māui seizes Hina’s great mudhen, the sister bird, for bait, and hooks Pimoe, the lordly fish that shouts over the ocean; Kāne and Kanaloa are shaken from their foundation. Pimoe lives only through the tailfin. Then Hina-the-bailer is carried off by Peʻapeʻa, the eight-eyed, and Māui’s last strife is to rescue her.</p>
  <p>In the thirteenth wā Papa gave birth to islands. Here Māui pulls them up and draws them together. The chant holds both: islands born from a mother, and islands hauled from the sea by a hero with a hook. Neither replaces the other. They are two relationships to the same land, one of descent and one of deed.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Summer became Māui’s</h4>
  <kumu-passage wa="15" lines="2035-2048" title="The battle of Māui with the sun"></kumu-passage>
  <p><em>“Kilika ke kaua a Maui i ka La,”</em> Beckwith’s <em>“everyone knows about the battle of Maui with the sun.”</em> The chant does not retell it; it assumes the listener knows. With the loop of his snaring rope, <em>“Lilo makaliʻi i ka La, lilo ke kau ia Maui,”</em> makaliʻi became the sun’s, <em>kau</em> became Māui’s. Beckwith reads these as winter and summer and marks the first with a question. The two Hawaiian seasons, <em>hoʻoilo</em> and <em>kau</em>, are divided here between the sun and Māui: the long days of the warm season are what Māui won. The name Makaliʻi, which opened the chant and fastened the stars in the fourteenth wā, returns as the name of the season the sun kept.</p>
  <p>Then Māui goes around Hawaiʻi, around Maui, around Kauaʻi, around Oʻahu, and the chant ends his life in a precise place: his afterbirth at Kahuluʻu, his navel cord at Waikāne, and his death at Hakipuʻu in Kualoa, places on the windward coast of Oʻahu. A shape-shifter who belonged to every island is given a birthplace and a grave. <em>“He moku—no,”</em> a chief indeed.</p>
  <p>Māui leads into <a href="#km-wa-16">Wā ʻUmikūmāono</a>, the last wā, down to Lono-i-ka-makahiki. Before it is <a href="#km-wa-14">Wā ʻUmikūmāhā</a>, the swinging stars.</p>
</section>

<kumu-connections>{"concepts":[
 {"kind":"tradition","name":"Haumea’s breadfruit body","passage":"1930-1945","refs":["beckwith-1951"],"links":["km-wa-13"]},
 {"kind":"ecology","name":"Breadfruit as a voyager","note":"Origins of breadfruit and human migration in Oceania.","refs":["zerega-2004"],"links":["km-wa-05","km-wa-06","km-wa-07"]},
 {"kind":"tradition","name":"Haumea seen at last","passage":"1946-1966","refs":["beckwith-1951"],"links":["km-wa-09","km-wa-13"]},
 {"kind":"tradition","name":"The counted strifes of Māui","passage":"1985-2034","refs":["beckwith-1951"],"links":["km-wa-11"]},
 {"kind":"cosmology","name":"Islands born and islands drawn up","passage":"2010-2034","refs":["beckwith-1951"],"links":["km-wa-13"]},
 {"kind":"cosmology","name":"Makaliʻi and kau: the seasons divided","passage":"2035-2038","refs":["beckwith-1951"],"links":["km-wa-01","km-wa-14"]},
 {"kind":"hawaiian","name":"Kahuluʻu, Waikāne, Kualoa","passage":"2044-2048","refs":["beckwith-1951"]}
]}</kumu-connections>
`
            },
            {
              id:       'km-wa-16',
              partOf:   'km-mookuauhau',
              num:      'KM·W16',
              title:    'Wā ʻUmikūmāono — To Lono-i-ka-makahiki',
              readTime: '20 min',
              image:    'assets/images/kumulipo/wa-16.png',
              content: `
<section class="kumu-hero kumu-reveal">
  <p class="kumu-hero__eyebrow">Kumulipo · Ka Wā ʻUmikūmāono · Lines 2049–2102</p>
  <h2 class="kumu-hero__title">Wā ʻUmikūmāono — To Lono-i-ka-makahiki</h2>
  <p class="kumu-hero__subtitle">From Māui to the ruling chiefs of Hawaiʻi Island, and the name the whole chant was made to reach</p>
</section>

<section class="kumu-section kumu-reveal">
  <p class="lead">The last wā is short, and it moves fast. It begins with Māui and his wife Hina-kealohaila, passes through voyagers known from other moʻolelo, Hema, Kahaʻi, Wahieloa, Laka, and then, after a run of couples, arrives at names that belong to remembered history: Kelea, Piʻilani, ʻUmi, ʻI of Hilo. Its final line names Lono-i-ka-makahiki. Every wā before this one, from the first slime of the night through the coral, the birds, the pig, the first people, the stars and Māui, has been leading here. The Kumulipo is a genealogy, and a genealogy ends with the one whose descent it proves.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Voyagers in the line</h4>
  <kumu-passage wa="16" lines="2049-2061" title="Born was Kahaʻi the great to Hema"></kumu-passage>
  <p><em>“Maui ke kane — Hinakealohaila ka wahine,”</em> Māui the man, Hina-kealohaila the wife. Within a few generations the line reaches <em>Punaimua</em>, <em>Hema</em> and <em>Puna i muli</em>, and then <em>Kahaʻi-nui-a-Hema</em>, Kahaʻi the great, son of Hema; then <em>Wahieloa</em>, and then <em>Laka</em>. In other moʻolelo these are voyagers: Hema who sailed to Kahiki, Kahaʻi who went in search of him, Laka whose canoe was raised by the forest people overnight. The Kumulipo tells none of those stories. It gives the names in their order and trusts the listener to know them.</p>
  <p>One small thing in the edition deserves notice. In Beckwith’s text the English for lines 2058 and 2059 appears to be exchanged: the line that names Kahaʻi carries the English about Hema’s errand, and the line about Hema’s errand carries the English that names Kahaʻi. It is a slip in the printed edition, not in the chant, and the chant view keeps the edition as it is (<src ref="beckwith-1951">Beckwith 1951</src>).</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Into remembered history</h4>
  <kumu-passage wa="16" lines="2089-2095" title="Piʻikea lived with ʻUmi"></kumu-passage>
  <p>After some thirty couples the chant reaches people whose lives are told in many other sources. Kahekili and Hauanuihoniʻala have a son and a daughter, <em>Kelea-nui-noho-ana-ʻapiʻapi</em>, Kelea who swam like a fish. Kelea lives with Kalamakua; their daughter Laʻielohelohe lives with Piʻilani, the ruling chief of Maui; their daughter Piʻikea lives with ʻUmi, the ruling chief of Hawaiʻi Island; and their son is Kumalae-nui-a-ʻUmi. In three lines the genealogy joins the ruling lines of Maui and Hawaiʻi Island.</p>
  <p>These are the generations that archaeology can begin to meet. On Maui, Patrick Kirch and Warren Sharp dated coral offerings built into temple platforms in one district and found that the temples were raised within a short span of a few decades around the end of the sixteenth and beginning of the seventeenth century, which they read as the rapid imposition of a ritual hierarchy over the land (<src ref="kirch-sharp-2005">Kirch &amp; Sharp 2005</src>). The Kumulipo’s last wā, with its chiefs of the right to cut ʻōhiʻa for images and the right to offer sacrifice, belongs to that same world of chiefs who governed through the gods.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>To ʻI is the chiefship</h4>
  <kumu-passage wa="16" lines="2096-2102" title="To Lono-i-ka-makahiki"></kumu-passage>
  <p>The last lines leave the pairs behind and speak in titles. <em>Makua</em>, standing first of <em>wohi</em> rank on the island; <em>Kapohelemai</em>, a kapu wohi chiefess, the sacred one. And then <em>“O ʻI, ia ʻI ka moku,”</em> ʻI, to ʻI is the island, the chiefship; in Beckwith’s English, with the right to offer human sacrifice, the ruler over Pakini, with the right to cut down ʻōhiʻa wood for images, the protector of the island of Hawaiʻi. Then: <em>“Ia Ahu, ia Ahu-a-ʻI, ia Lono,”</em> to Ahu, Ahu son of ʻI, to Lono. <em>“Ia Lono-i-ka-makahiki hoʻi,”</em> to Lono-i-ka-makahiki.</p>
  <p>The accounts printed with the chant, in the Hawaiian edition of 1889, in Queen Liliʻuokalani’s translation of 1897 and in Beckwith’s introduction, discuss the chief for whom the Kumulipo was composed and how this final name should be understood (<src ref="kalakaua-1889">Kalākaua 1889</src>; <src ref="liliuokalani-1897">Liliʻuokalani 1897</src>). Those accounts have not yet been read for this platform, and so this writing does not say more about the chief than the chant itself says: that the whole genealogy, sixteen wā and more than two thousand lines, comes to rest in his name.</p>
</section>

<section class="kumu-section kumu-reveal">
  <h4>Looking back from the last line</h4>
  <p>Read from its end, the Kumulipo shows its shape. It began in a night with no names, <em>“O ke au i kahuli wela ka honua,”</em> at the time when the earth became hot, and it ends with a single named person. Between them it has passed through every kind of being, in an order that moved from the smallest and oldest toward the human: the coral polyp and the reef, the fish of the deep, the birds, the crawlers of the shore, the pig, the rat, the dog, the first people born as siblings of the gods, the long generations, the flood, Wākea and Papa, Hāloa and the kalo, the stars, Haumea, Māui. Each of them is a relative. And the chief at the end is related to all of them.</p>
  <p>That is the claim the chant makes. Not only that a chief descends from gods, though it says that, but that a chief descends from the coral and the octopus, the bird and the pig, the night and the day, and is responsible within that whole family. A genealogy that begins in the slime of the ocean floor does not let the one at its end forget where life came from. The first wā said it in its own refrain: <em>“He po uheʻe i ka wawa,”</em> darkness slips into light. The whole chant is that slipping, from Pō to Ao, from the unnamed to the named, and it does not end the relationship when it ends the list.</p>
  <p>Before this last wā is <a href="#km-wa-15">Wā ʻUmikūmālima</a>, Haumea and Māui. The whole chant begins again at <a href="#km-wa-01">Wā ʻAkahi</a>, and the overview of all sixteen wā is in <a href="#km-kumulipo">the Kumulipo</a>.</p>
</section>

<kumu-connections>{"concepts":[
 {"kind":"tradition","name":"Hema, Kahaʻi, Wahieloa, Laka: voyagers in the line","passage":"2057-2061","refs":["beckwith-1951"],"links":["km-wa-15"]},
 {"kind":"history","name":"An exchanged translation at lines 2058-2059","passage":"2058-2059","refs":["beckwith-1951"]},
 {"kind":"history","name":"Kelea, Piʻilani, ʻUmi: the joining of Maui and Hawaiʻi Island lines","passage":"2089-2095","refs":["beckwith-1951"]},
 {"kind":"history","name":"Temples, coral dates and chiefly power","note":"Heiau on Maui built within a few decades around 1600.","refs":["kirch-sharp-2005"]},
 {"kind":"tradition","name":"The name the chant was made to reach","passage":"2096-2102","note":"Accounts of the chief in the 1889 and 1897 editions are not yet read.","refs":["kalakaua-1889","liliuokalani-1897"],"links":["km-kumulipo"]},
 {"kind":"philosophy","name":"A chief related to everything","refs":["beckwith-1951"],"links":["km-wa-01","km-wa-08","km-wa-13"]}
]}</kumu-connections>
`
            }
          ]
        },

        /* ── MODULE 2: NAVIGATION ── */
        {
          id:    'kanaka-navigation',
          title: 'Wayfinding & Navigation',
          emoji: '⭐',
          desc:  'The science and art of navigating the Pacific by stars, swells, birds, and sky.',
          lessons: [
            {
              id:       'km-starcompass',
              num:      'KM·03',
              title:    'The Star Compass — Navigating by Hōkūleʻa and 150 Stars',
              readTime: '10 min',
              content: `
<p class="lead">For over a thousand years before European contact, Polynesian navigators sailed vast stretches of open ocean across the largest ocean on Earth — without compasses, maps, or instruments. They used the stars, ocean swells, wind, cloud formations, bird behavior, and the color and temperature of the water itself. This is not primitive navigation. It is one of humanity's greatest scientific and intellectual achievements.</p>

<facts>Hokūleʻa::Zenith Star of Hawaiʻi (Arcturus)|32::Star Houses on the Horizon Compass|~150–200::Stars Memorized by Master Navigators|2,500 mi::Hawaiʻi to Tahiti (open ocean)</facts>

<h4>The Star Compass</h4>
<p>Hawaiian navigators built a mental star compass by dividing the horizon into <strong>32 houses</strong> — directions defined by where specific stars rise and set on the horizon. Every star rises in the east and sets in the west at a consistent bearing, varying only with the observer's latitude. A navigator memorized each star's rising and setting points and used them to know direction at any hour of the night.</p>
<p>The zenith star of Hawaiʻi — the star that passes directly overhead — is <strong>Hōkūleʻa (Arcturus)</strong>. When Hōkūleʻa sits directly overhead, you are at the latitude of Hawaiʻi (~21°N). Navigators used the zenith star as a latitude fix: when it's overhead, you're home.</p>

<h4>Reading the Ocean Swells</h4>
<p>Stars only work on clear nights. The deeper art involved reading the ocean itself. The Pacific has <strong>deep ocean swells</strong> — long, regular waves generated by distant weather systems — that travel in consistent directions regardless of local wind. A skilled navigator could feel these swells through the hull of the canoe and through their own body lying on the deck with eyes closed.</p>

<h4>Other Signs of Land and Direction</h4>
<ul>
<li><strong>Birds:</strong> The kōlea (golden plover) migrates between Hawaiʻi and Alaska on a known path. Specific seabirds are only found within certain distances of land — their presence signals an island before it is visible on the horizon.</li>
<li><strong>Cloud formations:</strong> Islands create distinctive stationary cloud formations 20–30 miles away. Cumulus clouds tend to form and remain over land due to heat differentials. A cloud that doesn't move on a clear day often means land beneath it.</li>
<li><strong>Ocean color and smell:</strong> Near islands the water changes color from reef sediment and freshwater runoff. Vegetation can be smelled 20 miles offshore on the right wind.</li>
<li><strong>Phosphorescence:</strong> Underwater phosphorescence patterns change near islands. Current directions shift around landmasses in predictable ways.</li>
</ul>

<callout>Kilokilo Hōkū — "star gazing" — was a sacred science. The navigator held not just technical knowledge but spiritual responsibility: every life on the canoe depended on their clarity of mind and their relationship with the stars, wind, and ocean. Navigation was a practice of alignment — with the natural world and with oneself.</callout>

<reflect>
What does it mean to navigate by relationship with the natural world rather than by instrument?
How does memorizing 150 stars as reliable friends change the navigator's understanding of the night sky?
Where in your own life could sustained observation of natural patterns serve as orientation?
</reflect>
`
            },
            {
              id:       'km-hokuleaa',
              num:      'KM·04',
              title:    'Hōkūleʻa — The Voyaging Canoe & the Revival of Wayfinding',
              readTime: '8 min',
              content: `
<p class="lead">By the mid-20th century, traditional wayfinding had been nearly completely lost. In 1973, the Polynesian Voyaging Society was founded with a mission: prove that ancient Polynesians could have intentionally sailed and settled the Pacific — and revive the knowledge that nearly died. The result was one of the most important cultural achievements of the 20th century.</p>

<facts>1973::Polynesian Voyaging Society Founded|1976::First Voyage Hawaiʻi to Tahiti|62 ft::Length of Hōkūleʻa|2014–2017::Worldwide Voyage (Mālama Honua)</facts>

<h4>Building Hōkūleʻa</h4>
<p><strong>Hōkūleʻa</strong> — named for Arcturus, the zenith star of Hawaiʻi — is a 62-foot double-hulled voyaging canoe modeled on traditional designs from petroglyphs, oral tradition, and the accounts of early European observers. She was built by hand and launched in 1975. In <strong>1976</strong>, navigator <strong>Mau Piailug</strong> of Satawal, Micronesia — one of the last living traditional navigators in the Pacific — guided Hōkūleʻa from Hawaiʻi to Tahiti using only traditional navigation. No instruments. No compass. No maps. 2,500 miles of open ocean in 30 days.</p>

<h4>Nainoa Thompson and the Hawaiian Revival</h4>
<p><strong>Nainoa Thompson</strong> (born 1953, Oʻahu) became the apprentice of Mau Piailug and dedicated years to rebuilding the star compass from first principles — studying astronomy, memorizing star paths, learning to feel the swells. In 1980, he became the first Hawaiian in approximately 600 years to navigate by the stars alone. He has since guided Hōkūleʻa and sister canoes on voyages throughout the Pacific, to Japan, and on the Mālama Honua (2014–2017) worldwide voyage — 47,000 miles across 27 countries.</p>

<callout type="gold">The revival of wayfinding was not only a technical achievement. It was a cultural and spiritual restoration. When Hawaiian youth learned that their ancestors had navigated half the globe by the stars, the shame that colonialism had planted — the idea that Hawaiian knowledge was primitive — began to dissolve. The canoe became a vehicle not just of navigation but of healing.</callout>

<h4>What Hōkūleʻa Proved</h4>
<p>Hōkūleʻa's voyages answered definitively: Did Polynesian people intentionally navigate and settle the Pacific, or did they drift there by accident? They navigated. Every island in Polynesia — from Aotearoa to Rapa Nui to Hawaiʻi — was found, settled, and connected by intentional, skilled, deeply scientific ocean navigation. It was not luck. It was genius.</p>

<reflect>
How does proving intentional Pacific navigation change the historical narrative about Polynesian peoples?
What does the Hōkūleʻa revival suggest about what else might be reclaimed when a culture reconnects with suppressed knowledge?
What forms of knowledge in your own community might need a similar act of revival?
</reflect>
`
            }
          ]
        },

        /* ── MODULE 3: LAND & ECOLOGY ── */
        {
          id:    'kanaka-land',
          title: 'Land, Ecology & Governance',
          emoji: '🌿',
          desc:  'The ahupuaʻa system, loʻi kalo, and loko iʻa — Hawaiian ecological intelligence.',
          lessons: [
            {
              id:       'km-ahupuaa',
              num:      'KM·05',
              title:    'The Ahupuaʻa — A Complete World in One Land Division',
              readTime: '10 min',
              content: `
<p class="lead">The ahupuaʻa is one of the most sophisticated land and resource management systems ever developed by any civilization on Earth. It was not just a political boundary — it was a complete ecological unit, a living system designed to sustain human communities in perfect relationship with their environment, from the highest mountain peak to the deepest ocean.</p>

<h4>What the Word Means</h4>
<p><strong>Ahu</strong> (altar/mound) + <strong>Puaʻa</strong> (pig) = a stone altar topped with the carved image of a pig's head, placed at territorial boundaries. When traveling along a ridge or coastal road and encountering an ahu puaʻa, you knew you were crossing from one community's land into another. These physical markers expressed a sophisticated system of resource sovereignty.</p>

<h4>The Shape: Mountain to Sea</h4>
<p>Each ahupuaʻa ran in a wedge shape from the mountain ridgeline (<em>mauka</em>) to the sea (<em>makai</em>), following a watershed. This design meant every ahupuaʻa had access to every ecological zone needed for complete human survival:</p>

<ul>
<li><strong>Wao Akua</strong> (Realm of the Gods) — High mountain forest, cloud cover, the source of all fresh water. Sacred, protected.</li>
<li><strong>Wao Koa</strong> (Realm of Warriors) — Upland forest. Timber for canoes, medicine plants, bird feathers for aliʻi regalia.</li>
<li><strong>Wao Kanaka</strong> (Realm of People) — Agricultural lands. Loʻi kalo (taro paddies), gardens, sweet potato fields.</li>
<li><strong>Kahakai</strong> (Coastline) — Loko iʻa (fishponds), salt production, shoreline fishing.</li>
<li><strong>Kai</strong> (The Sea) — The ahupuaʻa extended into the ocean: offshore fishing zones, seaweed harvesting, canoe navigation routes.</li>
</ul>

<callout>The ahupuaʻa sustained a Hawaiian population estimated at 300,000 to 1,000,000 people — entirely from island resources, without external trade — for over 1,000 years. No landfill. No watershed pollution. Complete circularity of nutrients from mountain to sea and back. Modern ecological sustainability science is still catching up to what Hawaiian communities understood a millennium ago.</callout>

<reflect>
How does the mountain-to-sea design of the ahupuaʻa reflect an understanding of ecology that modern land management often lacks?
What does resource sovereignty look like when each community has built-in access to every ecological zone it needs?
If you were designing a sustainable community land system today, what elements of the ahupuaʻa would you want to preserve?
</reflect>
`
            },
            {
              id:       'km-loikalo',
              num:      'KM·06',
              title:    'Loʻi Kalo & Loko Iʻa — Sacred Agriculture and Aquaculture',
              readTime: '10 min',
              content: `
<p class="lead">Two systems defined Hawaiian food sovereignty at a level unmatched in the pre-contact Pacific: the <strong>loʻi kalo</strong> (wetland taro paddies) and the <strong>loko iʻa</strong> (fishponds). Together they formed the nutritional foundation of Hawaiian civilization — one rooted in the land, one in the sea, both expressing the understanding that food production is a spiritual act.</p>

<h4>Loʻi Kalo — The Sacred Taro Paddy</h4>
<p>Kalo (taro) is the elder sibling of humanity in Hawaiian tradition (see KM·02). To cultivate kalo is to tend your ancestor. Loʻi kalo are sophisticated hydraulic systems fed by <strong>ʻauwai</strong> — irrigation channels redirecting mountain stream water through the paddies in continuous flow. This flow oxygenates the water, regulates temperature, delivers nutrients from the mountains, and carries waste downstream.</p>

<facts>300+::Named Varieties of Kalo|~1000 yrs::Continuous Wetland Agriculture|400+::Fishponds at European Contact|Mākāhā::The Self-Regulating Sluice Gate</facts>

<twocol left="ʻAuwai — The Water System" right="Biodiversity of Kalo">Hawaiian farmers built sophisticated ʻauwai networks that could irrigate dozens of loʻi from a single mountain stream. The channels were engineered for gravity flow, minimal evaporation, and nutrient transport. They required constant maintenance — cleaning, repair, flow management — and this maintenance was a community obligation, not an individual one. The water belonged to everyone.||Hawaiian farmers cultivated over 300 named varieties of kalo, each with distinct flavors, textures, colors, and preferred growing conditions. Some varieties grew in wet loʻi; others in dry fields (kula). Some were prized for eating; others for making poi; others for their medicinal properties. This biodiversity was itself a form of resilience — no single disease or drought could destroy the entire food supply.</twocol>

<h4>The Genius of the Mākāhā</h4>
<p>The loko kuapā (walled coastal fishpond) uses a mākāhā — a sluice gate built into the stone wall, sized so that juvenile fish can swim through the openings into the pond, feeding on the abundant algae inside. As the fish grow, they become too large to pass back through the gate. They are effectively self-harvesting. The fishpond ecosystem is self-sustaining.</p>

<callout>The loʻi kalo and loko iʻa together embodied the principle of mālama ʻāina — caring for the land. Not as a philosophical abstraction, but as daily practice: you maintain the ʻauwai channels, you observe the mākāhā, you harvest sustainably, you return nutrients to the system. The land and sea care for you only as long as you care for them.</callout>

<reflect>
How does tending the loʻi kalo as an act of caring for your elder sibling change the meaning of agricultural labor?
What does the mākāhā's self-regulating design teach about the difference between extraction and managed reciprocity?
Where in contemporary life do you see systems that operate on continuous flow and return rather than take-and-discard?
</reflect>
`
            }
          ]
        },

        /* ── MODULE 4: LANGUAGE & ARTS ── */
        {
          id:    'kanaka-language',
          title: 'Language, Hula & Sacred Arts',
          emoji: '🗣️',
          desc:  'ʻŌlelo Hawaiʻi, hula as living text, and the arts as knowledge systems.',
          lessons: [
            {
              id:       'km-olelo',
              num:      'KM·07',
              title:    'ʻŌlelo Hawaiʻi — The Breath, the Page and the Law',
              readTime: '15 min',
              content: `
<p class="lead">The Kumulipo opens with a sound before it opens with an idea: <em>O ke au i kahuli wela ka honua.</em> Beckwith puts it into English as “At the time when the earth became hot.” Those words were carried in the voice for generations before anyone wrote them down. ʻŌlelo Hawaiʻi was a spoken language holding genealogy, law, navigation and prayer for centuries, and the written page came late. This writing is about the language itself: how it is built, how it got onto paper, what one law did to it, and how it came back.</p>

<h4>Twelve letters and a catch in the breath</h4>

<p>The oldest grammars we can read were written by outsiders who were trying hard to hear it. William DeWitt Alexander’s <em>Short Synopsis of Hawaiian Grammar</em>, first published in 1864, starts with the sounds:</p>

<scripture title="Alexander, A Short Synopsis of Hawaiian Grammar, § 1–4" cite="W. D. Alexander, first published 1864; quoted from the 1920 printing">
All purely Hawaiian sounds can be represented by twelve letters,
of which five are vowels and seven consonants …
Every word and syllable must end in a vowel,
and no two consonants are ever heard without a vowel sound between them.
To this rule there is no exception.
Besides the sounds mentioned above, there is in many words
a guttural break or catching of the breath …
This guttural is properly a consonant,
and forms an essential part of the words in which it is found.
</scripture>

<p>That catch in the breath is the ʻokina, and Alexander already counts it as a real consonant in 1864, even though printers of his time marked it with an apostrophe in only <em>“a few common words,”</em> like <em>koʻu</em> (my) and <em>kou</em> (your). He also says where it came from: it <em>“almost invariably takes the place of the Polynesian k. Thus the Polynesian ika, fish, becomes iʻa in Hawaiian.”</em> Emerson, in his notes to David Malo, says the same thing more beautifully: the lost k’s <em>“grave is still marked, however, in the Hawaiian by a peculiar break.”</em> He adds that Māori still says <em>ika</em> and Malay says <em>ikan</em>. So one small mark in a Hawaiian word points back across the whole ocean.</p>

<p>Alexander also notes that <em>“no distinction was formerly made between the sounds of k and t or between those of l and r. The sound of t prevailed on Kauai, that of k on Hawaii.”</em> The letters that went into print were a choice made at a particular time, and Alexander himself thought it was <em>“on some accounts unfortunate that k was chosen.”</em> Kauaʻi’s t is still heard in old chant and in Niʻihau speech today. That last part is tradition, not yet sourced on this platform.</p>

<h4>Not one long word, but words in their place</h4>

<p>You will sometimes read that Hawaiian is “polysynthetic,” meaning that one word packs a whole sentence of meaning by piling pieces onto it, the way some languages of the Americas and the Arctic do. That isn’t how Hawaiian works, and the old grammars said so plainly. Alexander:</p>

<scripture title="Alexander, A Short Synopsis of Hawaiian Grammar, § 10–11" cite="W. D. Alexander, first published 1864; quoted from the 1920 printing">
The Hawaiian language has no inflections whatever.
All grammatical relations such as number, case, tense, &amp;c,
are expressed by separate particles.
Most words in this language can be used
either as nouns, adjectives, verbs or adverbs,
their meaning being indicated by their position in the sentence,
and by the accompanying particles.
</scripture>

<p>Alexander goes too far with “no inflections whatever.” Hawaiian does build words with pieces like <em>hoʻo-</em> (to cause or make) and <em>-na</em> (turning an action into a thing), and Lorrin Andrews, writing ten years earlier, gives a list of words like <em>ninau-ia</em>, “the thing asked for,” from <em>nīnau</em>, to ask. But the basic picture holds. Hawaiian is built from short words and small particles, and meaning lives in where a word sits and what sits beside it. Andrews uses <em>aloha</em> to show it. He gives it first as a verb, <em>“ke aloha aku nei au i kuu hoalauna, I love my friend,”</em> and then shows the same word, unchanged, as a noun, an adjective and an adverb, <em>“not so much by altering their forms as by changing their place in the sentence.”</em></p>

<p>That matters for how aloha gets explained. You will often hear that aloha is made of <em>alo</em> (presence, face) and <em>hā</em> (breath), the face-to-face sharing of breath. That is a teaching, and people carry it with care, but it isn’t found in either grammar or in Malo, and the word has close relatives across Polynesia, like Māori <em>aroha</em>, that point to one older root. Here it is marked as a teaching, not yet sourced on this platform, beside what the grammars show.</p>

<p>Alexander gives another example that shows the order of words doing the work. These four sentences all mean “I give this to you”:</p>

<scripture title="Alexander, A Short Synopsis of Hawaiian Grammar, Part II § 4" cite="W. D. Alexander, first published 1864; quoted from the 1920 printing">
Ke haawi aku nei au i keia ia oe.
Owau ke haawi aku nei i keia ia oe.
O keia kaʻu e haawi aku nei ia oe.
O oe ka mea aʻu e haawi aku nei i keia.
</scripture>

<p>His rule: <em>“the emphatic word is to be placed at or near the beginning of the sentence.”</em> In the first sentence the giving comes first. In the second it is <em>I</em> who gives. In the third it is <em>this</em> that is given, and in the fourth it is <em>you</em> who receive it. English uses tone of voice for this. Hawaiian uses where the word stands. Alexander calls it <em>“remarkable flexibility.”</em></p>

<h4>Words that know where you are standing</h4>

<p>Malo shows the same thing in how directions were named. He writes that the points of the sky came from the sun, <em>hikina</em> where it rises and <em>komohana</em> where it sets. Facing the sunset, a man’s left hand points to <em>hema</em>, south, and his right to <em>ʻākau</em>, north. But on the land it changes:</p>

<scripture title="David Malo, Moolelo Hawaii, chapter V, § 3 and § 7" cite="translated by Nathaniel B. Emerson as Hawaiian Antiquities (1903), pp. 28–29">
If a man lived on the western side of an island
the direction of sun-rising was termed uka,
and the direction of sun-setting kai,
so termed because he had to ascend a height in going inland, uka,
and descend to a lower level in going to the sea, kai …
If he lived on the eastern side of the island
he spoke of the west as uka, the east as kai …
For the same reason he would term South akau,
because his right hand pointed in that direction.
</scripture>

<p>So <em>uka</em> and <em>kai</em> are not fixed points on a map. They are “toward the mountain” and “toward the sea” from wherever you stand, and the same word can mean east on one shore and west on the other. Emerson thought it fit the islands exactly: nowhere more than in the Pacific <em>“could the distinction between terra firma and the continent of waters that surrounded it be of greater importance … The makers of the Hawaiian tongue and speech well understood their own needs.”</em> The everyday words <em>mauka</em> and <em>makai</em> are built from these, and they are still how people give directions in Hawaiʻi today.</p>

<p>Place names work this way too. Most of them describe something: a feature of the land, an event, a person, a wind or a rain. Getting the meaning of any one name right takes a real source, because many names have more than one telling. That is why this writing doesn’t give a list of quick translations. Pukui, Elbert and Mookini’s <em>Place Names of Hawaii</em> is the place to start, and it hasn’t been consulted for this platform yet.</p>

<h4>Onto the page</h4>

<p>Writing in Hawaiian began quickly once it began. Andrews records it in the introduction to his 1854 grammar:</p>

<scripture title="Lorrin Andrews, A Grammar of the Hawaiian Language, Introduction § 12–14" cite="Honolulu: Mission Press, 1854">
The Hawaiian Dialect was reduced to writing
by the Missionaries of the A. B. C. F. M.,
and the first book was printed in January, 1822 …
The materials for the following grammar
have been taken almost entirely from native manuscripts
or from documents printed from native manuscripts.
That is, every example cited to illustrate any principle
has been copied from a manuscript written by a native
or from a printed page originally written by a native.
</scripture>

<p>Thirty-two years after the first printed page, the grammar of the language was being drawn from what Hawaiians themselves were writing. David Malo was one of those writers. Emerson says Malo tried to learn English <em>“but met with no great success,”</em> and instead read <em>“every printed thing that was struck off at the newly established mission press,”</em> building a library <em>“said to have included all the books published in his own language.”</em> He wrote <em>Moolelo Hawaii</em>, the book quoted all through this platform, in Hawaiian. In the following decades Hawaiians filled their own newspapers with genealogies, chants, news and argument. Those pages survive, and many can be searched through the <src ref="papakilo">Papakilo Database</src>.</p>

<p>The same grammar has a sentence that needs to be read out loud and answered. Andrews writes that Hawaiian has <em>“a great want of generic terms,”</em> and goes on: <em>“the language shows that the Hawaiians have never been a reasoning people. They have been better warriors and poets, than philosophers and statesmen.”</em> That was a missionary’s judgment from 1854, and his own book argues against it. He built his whole grammar on Hawaiian writers, and just before it he admits there are tones and accents in the language that are <em>“exceedingly difficult for an adult foreigner ever to obtain.”</em> Malo’s chapter on directions above is a careful system of relative and fixed reference. The Kumulipo is a two-thousand-line genealogy that orders all of life from the coral polyp up. What Andrews took for a missing kind of thinking looks more like his own trouble hearing a different one.</p>

<h4>One sentence of law</h4>

<p>In January 1893 the Hawaiian Kingdom was overthrown. In 1896 the government that took its place, the Republic of Hawaii, passed Act 57, which set up a Department of Public Instruction. Section 30 is one sentence long:</p>

<scripture title="Act 57, Section 30, Laws of the Republic of Hawaii (1896)" cite="Laws of the Republic of Hawaii passed by the Legislature at its Session 1896, English printing">
The English language shall be the medium and basis of instruction
in all public and private schools,
provided that where it is desired that another language shall be taught
in addition to the English language,
such instruction may be authorized by the Department …
Any schools that shall not conform to the provisions of this Section
shall not be recognized by the Department.
</scripture>

<p>The word “banned” isn’t in it. It didn’t need to be. Hawaiian could still be taught as a subject if the Department allowed it, but no school could teach <em>in</em> Hawaiian and still be recognized, and the law made school attendance compulsory for children from six to fifteen in the same Act. The Hawaiian-medium schools didn’t survive it. Stories of children punished for speaking Hawaiian at school are widely told in families and in later histories; they are not yet sourced on this platform.</p>

<p>There is something else in that year’s book of laws. The Republic printed its laws in two languages, and the same section appears in Hawaiian:</p>

<scripture title="Pauku 30, Kanawai 57 (1896), Hawaiian printing" cite="Na Kanawai o ka Repubalika o Hawaii, 1896 (spelling as printed; scanning errors corrected)">
O ka Olelo Beretania no ka mea e aʻo ia ai
iloko o na kula Aupuni a me na kula kuokoa apau …
O kekahi mau kula i hooko ole e like me na mea i hoakakaia ma keia Pauku
aole no lakou e ikeia a hoomaopopoia paha e ka Oihana.
</scripture>

<p>The law that took Hawaiian out of the classroom had to be published in Hawaiian, because in 1896 Hawaiian was still the language much of the country read.</p>

<p>A century later, in 1993, the United States Congress passed a joint resolution on the hundredth anniversary of the overthrow. It is Public Law 103-150, and it uses the word that the earlier version of this writing used without a source: it <em>“acknowledges the historical significance of this event which resulted in the suppression of the inherent sovereignty of the Native Hawaiian people”</em> and calls it <em>“the illegal overthrow of the Kingdom of Hawaii.”</em> Among its findings, it says the Native Hawaiian people are <em>“determined to preserve, develop and transmit to future generations their ancestral territory, and their cultural identity in accordance with their own spiritual and traditional beliefs, customs, practices, language, and social institutions.”</em></p>

<h4>Coming back</h4>

<p>By the late twentieth century very few children were growing up speaking Hawaiian. In 1983 families and teachers started the first Pūnana Leo, “language nest,” preschools, where little children spend the day in Hawaiian with fluent elders and teachers. It grew into Hawaiian-medium schooling from preschool through university. Those dates and the numbers usually quoted with them are widely reported but are not yet sourced on this platform, so they are left without figures here.</p>

<p>The linguist Michael Krauss gave a warning in 1992 that explains why the nests started with the youngest. Counting languages with only a few speakers left, he asked: <em>“What difference does it make if the youngest speaker is 90 or in fact 9?”</em> The age of the youngest speaker tells you how long a language has. A language lives if children are learning it, and the Pūnana Leo went straight to that point.</p>

<p>Research has also asked what a language does for the people who carry it. Hallett, Chandler and Lalonde (2007) studied First Nations communities in British Columbia and reported that youth suicide rates were much lower in communities where more of the people had a conversational knowledge of their own language. It is a correlation, from communities far from Hawaiʻi, and the authors treat language as one sign of a community holding its own future, not as the only cause. It sits here beside the Hawaiian story, not as proof of it.</p>

<p>Kemet had its own teaching about the power of written and spoken words, and its own worry about what writing does to memory. That is in <a href="#ke-medunetjer">Medu Netjer — The God’s Words, the Scribe and the Memory</a>. The two traditions came to writing very differently: Egypt invented its own script and kept it for three thousand years, while Hawaiʻi kept its knowledge in the voice and took up the alphabet in a single generation. Both treated the right words, said rightly, as something that acts in the world.</p>

<p>The first line of the Kumulipo was spoken for generations before 1822, printed by Kalākaua in 1889, translated by Liliʻuokalani in 1897, and is still chanted today. <em>O ke au i kahuli wela ka honua.</em> The sounds are still the ones Alexander tried to write down: five vowels, open syllables, and the catch in the breath where an old k used to be.</p>

<details class="kumu-research">
  <summary>Research notes, sources and corrections</summary>
  <div class="kumu-research__body">
    <p><strong>The texts quoted.</strong> The sounds, the ʻokina, k/t and l/r, “no inflections whatever” and the four ways of saying “I give this to you” are from <src ref="alexander-1864-grammar">Alexander, A Short Synopsis of Hawaiian Grammar</src> (first published 1864; read in the 1920 printing), Part I §§ 1–4, 10–11 and Part II § 4. The first printing in 1822, the grammar drawn from Hawaiian manuscripts, <em>ninau-ia</em>, the uses of aloha, the tones and the “reasoning people” remark are from <src ref="andrews-1854-grammar">Andrews, A Grammar of the Hawaiian Language (1854)</src>, Introduction §§ 12–14 and the chapter on words §§ 35–40. Malo’s chapter V on directions, Emerson’s notes on <em>uka</em> and on <em>iʻa</em>, and Emerson’s account of Malo’s reading are from <src ref="malo-emerson-1903">Malo, trans. Emerson (1903)</src>. Act 57 § 30, in both its English and Hawaiian printings, is from <src ref="laws-rh-1896">the Laws of the Republic of Hawaii, 1896</src>; the Hawaiian quotation keeps the spelling of the printing and corrects only obvious scanning errors. The 1993 resolution is quoted from <src ref="pl-103-150">Public Law 103-150</src>. The Kumulipo line is from <src ref="beckwith-1951">Beckwith (1951)</src>; the 1889 and 1897 printings are <src ref="kalakaua-1889">Kalākaua (1889)</src> and <src ref="liliuokalani-1897">Liliʻuokalani (1897)</src>.</p>
    <p><strong>Where the old grammars fall short.</strong> Alexander’s “no inflections whatever” overstates the case: Hawaiian has productive word-building (<em>hoʻo-</em>, <em>-na</em>, reduplication). Modern grammars such as Elbert and Pukui’s <em>Hawaiian Grammar</em> (1979) describe this fully but have not been consulted for this platform. Andrews’ judgment that Hawaiians were “never a reasoning people” is quoted so it can be answered, not because it is accepted.</p>
    <p><strong>Not yet sourced here.</strong> The 1983 founding of the Pūnana Leo and the figures for speakers and schools; how many people spoke Hawaiian in 1778 or how few children spoke it in the 1980s; stories of punishment for speaking Hawaiian in school; the <em>alo</em> + <em>hā</em> teaching of aloha; the meanings of particular place names (the place to check is Pukui, Elbert and Mookini, <em>Place Names of Hawaii</em>); Kauaʻi and Niʻihau keeping the t sound.</p>
    <p><strong>Corrections.</strong> The earlier version of this writing called Hawaiian “polysynthetic,” which the grammars contradict; it is an analytic language that builds meaning from particles and word order. It said Hawaiian was “banned from schools in 1896”; the law made English the only recognized medium of instruction, which closed Hawaiian-medium schools without using the word “ban.” It gave place-name translations, speaker numbers and school counts without sources, and presented <em>alo</em> + <em>hā</em> as the origin of aloha. These have been removed or marked.</p>
    <p><strong>The science, by how settled it is.</strong> Established: language survival depends on children learning the language (<src ref="krauss-1992">Krauss 1992</src>). Leading but correlational: language knowledge and lower youth suicide rates in British Columbia First Nations communities (<src ref="hallett-2007">Hallett, Chandler &amp; Lalonde 2007</src>). Both are cited from their published records; Krauss is quoted from the published abstract, and neither full text has been read for this platform.</p>
    <p><strong>How the comparisons are meant.</strong> Nothing here says Hawaiian and Egyptian writing are related. The Kemet link is about how two peoples thought about words, not about where their languages came from.</p>
  </div>
</details>
`
            },
            {
              id:       'km-hula',
              num:      'KM·08',
              title:    'Hula — The Body as Sacred Text',
              readTime: '8 min',
              content: `
<p class="lead">Hula is not a performance. It is a technology for the preservation and transmission of knowledge. Every movement — every gesture of the hand, every step of the foot, every expression of the face — encodes specific meaning: genealogy, geography, natural phenomenon, spiritual practice, historical event. The dancer's body is a living library.</p>

<h4>Two Forms of Hula</h4>
<p><strong>Hula kahiko</strong> (ancient hula) — performed with chant (oli or mele) and traditional percussion instruments (pahu drum, ipu gourd). This is ceremonial hula, rooted in the heiau tradition. It was performed for the gods, for the aliʻi, and for specific ritual occasions. The knowledge contained in hula kahiko was considered sacred and was transmitted only through formal apprenticeship with a kumu hula (hula teacher/master).</p>
<p><strong>Hula ʻauana</strong> (modern hula) — developed in the 19th century with Western musical influence, using guitar and ukulele. More accessible and celebratory, but still grounded in the same movement vocabulary and narrative tradition.</p>

<h4>The Hālau Hula</h4>
<p>The hālau hula (hula school) is a sacred institution. The relationship between <strong>kumu hula</strong> (teacher, literally "source of hula") and <strong>haumāna</strong> (student) is not merely educational — it is genealogical and spiritual. The kumu transmits not just technique but the akua (spiritual essence) of the tradition.</p>

<callout>When missionaries banned hula in the 1820s, calling it "licentious and heathen," they understood something important about it — they just understood it wrong. Hula was dangerous to colonialism precisely because it was the primary vehicle for transmitting Hawaiian identity, history, and values. The fact that hula survived, was revived in the Hawaiian Renaissance of the 1970s, and now thrives worldwide is one of the most powerful acts of cultural preservation in human history.</callout>

<reflect>
If hula is a technology for knowledge transmission, what does that imply about the body as a medium of cultural memory?
Why would colonizers target hula specifically — what does its suppression reveal about the relationship between artistic practice and power?
How does understanding art as a knowledge system change the way you value or practice any creative form in your own life?
</reflect>
`
            }
          ]
        },

        /* ── MODULE 5: HEALING & PLANT MEDICINE ── */
        {
          id:    'kanaka-healing',
          title: 'Healing & Plant Medicine',
          emoji: '🌿',
          desc:  'Laʻau lapaʻau — the sacred art of Hawaiian plant medicine and the kahuna healers.',
          lessons: [
            {
              id:       'km-laau',
              num:      'KM·09',
              title:    'Laʻau Lapaʻau — The Sacred Art of Hawaiian Plant Medicine',
              readTime: '16 min',
              content: `
<p class="lead"><em>Laʻau lapaʻau</em> — Hawaiian plant medicine — is one of the most sophisticated healing systems developed in the Pacific. For over a thousand years before Western contact, Kānaka Maoli healers called <strong>kahuna lapaʻau</strong> maintained deep botanical knowledge of hundreds of native and Polynesian-introduced plants, combining physical remedies with spiritual practice, prayer, and an understanding that healing is never separate from the relationship between person, family, land, and cosmos. This is not folk medicine. It is a complete medical science.</p>

<facts>300+::Medicinal plants used|~1,000 yrs::Of recorded practice|Kahuna::Trained specialists|Living::Tradition today</facts>

<h4>The Kahuna Lapaʻau — Healers of the Highest Order</h4>
<p>A <strong>kahuna lapaʻau</strong> (healing kahuna) was not simply an herbalist. The word <em>kahuna</em> means "keeper of the secret" or "master of a craft" — and the craft of healing required years, sometimes decades, of apprenticeship under an established healer. Training was oral, rigorous, and sacred. A kahuna lapaʻau learned:</p>
<ul>
<li>The identity, preparation, and proper harvesting of medicinal plants</li>
<li>The prayers (<em>pule</em>) associated with each plant and condition</li>
<li>Diagnosis through observation, questioning, and spiritual discernment</li>
<li>The timing of treatments according to lunar cycles and seasons</li>
<li>The kapu (sacred protocols) governing medicine — when to harvest, how to approach plants with respect, how to prepare and administer remedies</li>
<li>The relationship between emotional and spiritual states and physical illness</li>
</ul>
<p>There were many types of kahuna healers, each with specific specializations: the <strong>kahuna hāhā</strong> diagnosed illness through physical examination and touch; the <strong>kahuna pule</strong> healed through prayer and spiritual intervention; the kahuna lapaʻau worked specifically with plant-based medicines. These roles sometimes overlapped in a single healer, and often collaborated.</p>

<h4>Key Medicinal Plants of Hawaiʻi</h4>
<p>Of the hundreds of plants in the Hawaiian pharmacopoeia, the following were among the most foundational — carried across the Pacific in the voyaging canoes, cultivated in the ahupuaʻa system, and integrated into daily life as both food and medicine.</p>

<div class="cv-plant-grid">
  <div class="cv-plant-card">
    <div class="cv-plant-name">Noni <span class="cv-plant-latin">Morinda citrifolia</span></div>
    <div class="cv-plant-body"><p>Called the "pain killer tree" in Polynesia, noni was one of the most versatile medicines in the Hawaiian tradition. The fruit, leaves, bark, and roots all had documented uses. Fruit juice was used for high blood pressure, diabetes-related conditions, digestive complaints, and general immune support. Leaves were heated and applied as poultices for joint pain and skin conditions. Modern research has confirmed many of noni's bioactive compounds including damnacanthal, scopoletin, and proxeronine.</p></div>
  </div>
  <div class="cv-plant-card">
    <div class="cv-plant-name">ʻŌlena <span class="cv-plant-latin">Curcuma longa — Turmeric</span></div>
    <div class="cv-plant-body"><p>ʻŌlena (turmeric) was brought to Hawaiʻi by the first Polynesian voyagers and held deep medicinal and ceremonial significance. It was used to treat respiratory infections — the juice squeezed into the nostrils for sinus conditions. Also used for ear infections, skin inflammations, and as a purifying agent in ceremony. The active compound curcumin is now one of the most studied anti-inflammatory substances in modern pharmacology — confirming what Kānaka Maoli healers knew for over a thousand years.</p></div>
  </div>
  <div class="cv-plant-card">
    <div class="cv-plant-name">Kalo <span class="cv-plant-latin">Colocasia esculenta — Taro</span></div>
    <div class="cv-plant-body"><p>Kalo is the sacred elder sibling of the Kānaka Maoli people. As medicine, kalo leaves were used in poultices for skin irritations and minor wounds. The corm was cooked into preparations for digestive disorders. The starchy gel from cooked kalo soothed inflammation internally and externally. Beyond its medicinal properties, kalo represents the deep inseparability of food and medicine in Hawaiian tradition — properly cultivated and consumed food is itself preventive medicine.</p></div>
  </div>
  <div class="cv-plant-card">
    <div class="cv-plant-name">Kukui <span class="cv-plant-latin">Aleurites moluccana — Candlenut</span></div>
    <div class="cv-plant-body"><p>The kukui tree — now the official state tree of Hawaiʻi — was a complete pharmacy in itself. Nut oil was used for burns, chapped skin, and sunburn. Roasted kernels were used as a laxative. The sap from the bark treated mouth sores and thrush. Ash of burned kukui nuts mixed with salt was applied to gum infections and toothaches. Kukui (light) also represented knowledge and enlightenment — leis made from kukui nuts were worn by aliʻi and hula dancers.</p></div>
  </div>
  <div class="cv-plant-card">
    <div class="cv-plant-name">Kī <span class="cv-plant-latin">Cordyline fruticosa — Ti Plant</span></div>
    <div class="cv-plant-body"><p>Kī (ti plant) held immense spiritual and medicinal power. The leaves were used to wrap hot stones in steam treatments — the original Hawaiian steam therapy. Kī was used in purification rituals, planted around homes for protection, and carried by healers during ceremonies. The spiritual and medicinal properties of kī were considered inseparable — plants used in healing were understood to carry mana, and that mana was activated through proper prayer and protocol.</p></div>
  </div>
  <div class="cv-plant-card">
    <div class="cv-plant-name">Māmaki <span class="cv-plant-latin">Pipturus albidus</span></div>
    <div class="cv-plant-body"><p>Māmaki is one of Hawaiʻi's most beloved native plants and one of the few endemic plants widely used medicinally. As a tea, māmaki leaves were consumed to support overall health, strengthen the immune system, and aid recovery from illness. It was used for high blood pressure, liver conditions, and as a general tonic. Modern research has identified polyphenols, chlorogenic acid, and rutin in māmaki — compounds associated with antioxidant, anti-inflammatory, and cardioprotective effects.</p></div>
  </div>
  <div class="cv-plant-card">
    <div class="cv-plant-name">ʻAwa <span class="cv-plant-latin">Piper methysticum — Kava</span></div>
    <div class="cv-plant-body"><p>ʻAwa (kava) was one of the most significant ceremonially and medicinally important plants brought by Polynesian voyagers. Used across the Pacific for thousands of years, ʻawa was consumed in ritual ceremonies to open communication with ancestral spirits. Medicinally, it functioned as a powerful anxiolytic and muscle relaxant — used to ease pain, calm anxiety, and treat insomnia. The kavalactones in kava are now confirmed by modern science to have sedative, anxiolytic, and analgesic properties.</p></div>
  </div>
  <div class="cv-plant-card">
    <div class="cv-plant-name">ʻUhaloa <span class="cv-plant-latin">Waltheria indica</span></div>
    <div class="cv-plant-body"><p>ʻUhaloa was one of the primary respiratory plants in the Hawaiian pharmacopoeia. The root and bark were chewed or brewed into preparations for sore throats, coughs, and respiratory infections. It was considered one of the most reliable treatments for throat conditions. The plant demonstrates the remarkable specificity of Hawaiian botanical knowledge — healers understood that different preparations of ʻuhaloa worked differently depending on whether the condition was in the upper or lower respiratory tract.</p></div>
  </div>
</div>

<h4>Kapu and the Ethics of Healing</h4>
<p>The kapu system — often misrepresented as merely a set of restrictions — was in reality a sophisticated framework for maintaining balance (<em>pono</em>) between human activity and the natural and spiritual worlds. In the context of laʻau lapaʻau, kapu governed:</p>
<ul>
<li><strong>Harvesting protocols:</strong> Plants were gathered at specific times, in specific ways, with prayers offered before and after. Taking more than needed was forbidden. The first of a harvest was often returned as an offering.</li>
<li><strong>Gender protocols:</strong> Some plants and preparations were specific to women's medicine, others to men's.</li>
<li><strong>Preparation environments:</strong> The space where medicine was prepared was considered sacred. Certain activities and presences were restricted during preparation.</li>
<li><strong>The healer's conduct:</strong> The kahuna lapaʻau maintained personal purity — physical, emotional, spiritual — as a prerequisite for effective healing. A healer in conflict or imbalance could not effectively channel the healing mana of plants.</li>
</ul>

<h4>Pule — Prayer as Medicine</h4>
<p>No preparation of laʻau lapaʻau was complete without <strong>pule</strong> (prayer). The pule was not decoration on top of the medicine — it was understood to be integral to activating the plant's healing properties. Plants held <em>mana</em> — spiritual power — and that mana was accessed and directed through the proper prayers, spoken by a qualified kahuna who had earned the right to call upon those forces.</p>
<p>Specific pule existed for specific plants and conditions. The healer also prayed with and for the patient, addressing not just the physical symptoms but the spiritual and relational conditions that might have opened the person to illness. Hawaiian healing understood that illness was often a symptom of a disrupted relationship — with family, with land, with the divine — and that lasting healing required addressing all levels simultaneously.</p>

<h4>The Modern Revival</h4>
<p>The Hawaiian cultural renaissance of the 1970s brought renewed attention to laʻau lapaʻau. Efforts to document, preserve, and revive traditional healing knowledge have been led by organizations including <strong>Papa Ola Lōkahi</strong> (the Native Hawaiian Health Care consortium), the University of Hawaiʻi's ethnobotany and Hawaiian Studies programs, and individual kahuna who maintained the tradition through generations of suppression.</p>

<callout>Laʻau lapaʻau reveals a principle at the heart of Kānaka Maoli knowledge: that the land — the <em>ʻāina</em> — provides everything needed for human health and flourishing. The plants are not resources to be extracted but relatives to be respected. The healer is not separate from the land but its student and steward. This is not a metaphor. It is the operating system of an entire civilization.</callout>

<reflect>
How does the integration of pule, protocol, and botanical knowledge in laʻau lapaʻau challenge modern distinctions between medicine and spirituality?
What is the significance of a healing tradition that requires the healer to maintain personal purity and balance as a prerequisite for effective treatment?
How might healthcare change if it operated from the premise that illness is often a symptom of disrupted relationship — with family, land, or the divine?
</reflect>
`
            }
          ]
        }

      ] // end kanaka modules
    }
);