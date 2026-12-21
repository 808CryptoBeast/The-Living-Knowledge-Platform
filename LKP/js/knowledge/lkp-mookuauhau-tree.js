/*
 * The family tree of Wā 8–16, read top to bottom like any family tree.
 * Each wā is a branch; each branch is a column of generations (rows).
 *
 * People are written "id|name|g": id from lkp-mookuauhau-data.js (or '' for
 * unnamed), g = f / m / a (akua) / '' (not given).
 * Row kinds:
 *   sibs   born together, one line after another
 *   couple two people living together; a, b
 *   kids   children born to the row above
 *   list   a run of the chant's husband-and-wife lines, folded
 *   note   a short line of what happens
 * s (status): s stated · f form · q sequence · i reading · t tradition
 * Every row carries the chant lines it comes from (tradition rows carry none).
 */
(function () {
  'use strict';

  window.LKP_MK_TREE = [
    { wa: 8, rows: [
      { k: 'sibs', s: 's', l: '612–615', note: 'Born one after another: a woman, a man, a god, and the hot-striking octopus.',
        p: ['p-lailai|Laʻilaʻi|f', 'p-kii|Kiʻi|m', 'p-kane|Kāne|a', 'p-kanaloa|Kanaloa|a'] },
      { k: 'sibs', s: 's', l: '617–619', note: 'Then Moanaliha, Kawaomaʻaukele the latter, and Kupolo the younger, first chief of the dim past.',
        p: ['p-moanaliha|Moanaliha|', 'p-kawaomaaukele|Kawaomaʻaukele|', 'p-kupolo|Kupolo|m'] },
      { k: 'couple', s: 'i', l: '624–626', a: 'p-lailai|Laʻilaʻi|f', b: '|a man of the time when men multiplied|m',
        note: 'She lives as a woman of the time when men multiplied. The father is not named.' },
      { k: 'kids', s: 'i', l: '627–634', p: ['p-hahapoele|Hahapōʻele|f', 'p-hapopo|Hapopo|f', 'p-maila|Maila|f', 'p-olohelohe|ʻOlohelohe|'] },
      { k: 'kids', s: 'i', l: '635–639', note: 'She lives with man again, and more are born; Wehiloa is their youngest.',
        p: ['p-laiolo|Laʻiʻolo|', 'p-kapopo|Kapopo|f', 'p-poele-i|Pōʻele-i|', 'p-poele-a|Pōʻele-a|', 'p-wehiloa|Wehiloa|'] }
    ] },
    { wa: 9, rows: [
      { k: 'note', l: '644–660', text: 'Laʻilaʻi, earth trembling. A woman of mysterious body climbs toward heaven and dwells in Nuʻumealani.' },
      { k: 'couple', s: 's', l: '661–662', a: 'p-wahine-iliponi|The woman of ʻIliponi|f', b: 'p-kii|Kiʻi|m', c: 'p-kane|Kāne|a',
        note: 'She lives with Kiʻi, she lives with Kāne. Reading her as Laʻilaʻi follows the wā; the chant doesn’t name her.' },
      { k: 'kids', s: 's', l: '667–671', note: 'Pregnant in Nuʻumealani, the earth breaks open.',
        p: ['p-hahapoele|Hahapōʻele|f', 'p-hapopo|Hapopo|f', 'p-olohelohe|ʻOlohelohe|'] }
    ] },
    { wa: 10, rows: [
      { k: 'kids', s: 'i', l: '675–678', note: 'Born, with no parents named in these lines.',
        p: ['p-laioloolo|Laʻiʻoloʻolo|', 'p-kamahaina|Kamahaʻina|m', 'p-kamamule|Kamamule|m', 'p-kamakalua|Kamakalua|f'] },
      { k: 'couple', s: 's', l: '682', a: 'p-lailai|Laʻilaʻi|f', b: 'p-kane|Kāne|a', note: 'Laʻilaʻi returns and lives with Kāne.' },
      { k: 'kids', s: 's', l: '683–685', p: ['p-hai|Haʻi|f', 'p-halia|Haliʻa|f', 'p-hakea|Hakea|m'] },
      { k: 'couple', s: 's', l: '695–698', a: 'p-lailai|Laʻilaʻi|f', b: 'p-kii|Kiʻi|m', note: 'She gives the sacred ʻape to Kiʻi and sleeps with him.' },
      { k: 'note', l: '701–705', text: 'Kāne slept last with her, so his line becomes the younger. The children of the elder are lord: first through Laʻilaʻi, first through Kiʻi.' }
    ] },
    { wa: 11, rows: [
      { k: 'couple', s: 's', l: '708–710', a: 'p-wahine-noho-lani|The woman living among chiefs|f', b: 'p-kii|Kiʻi|m',
        note: 'She comes bending down over Kiʻi. Reading her as Laʻilaʻi follows the thread from Wā 10.' },
      { k: 'kids', s: 'i', l: '712–715', p: ['p-kamahaina|Kamahaʻina|m', 'p-kamamule|Kamamule|m', 'p-kamamainau|Kamamainau|', 'p-kamakalua|Kamakulua|f'] },
      { k: 'couple', s: 's', l: '716', a: 'p-kamahaina|Kamahaʻina|m', b: 'p-halia|Haliʻa|f' },
      { k: 'kids', s: 'i', l: '717', p: ['p-loaa|Loaʻa|m'] },
      { k: 'list', s: 'q', from: 718, to: 1529, n: 812, first: 'Loaʻa — Nakelea', last: 'Loʻipo — Kilika',
        note: 'The longest run of the chant: husband and wife, line after line.' },
      { k: 'kids', s: 's', l: '1529–1530', p: ['p-polaa|Polaʻa|'] },
      { k: 'note', l: '1531–1545', text: 'The sea rises. Pō-elua is born on the lineage of Wākea, and the cock on his back. Kupolo’s line ends, lost in the passing night.' }
    ] },
    { wa: 12, rows: [
      { k: 'list', s: 'q', from: 1546, to: 1733, n: 186, first: 'Opuʻupuʻu — Laʻaniha', last: 'Kahikoluamea — Kupulanakehau',
        note: 'Along the way the wauke and the breadfruit are born (1586), Palikū (1710), and Kāne and Kanaloa as twins, with Ahukai the youngest (1714–1715).' },
      { k: 'couple', s: 's', l: '1734', a: 'p-wakea|Wākea|m', b: 'p-haumea|Haumea|f', c: 'p-papa|Papa|f', d: 'p-hoohokukalani|Hoʻohōkūkalani|f',
        note: 'Wākea lives with Haumea, with Papa, with Haohokakalani.' },
      { k: 'kids', s: 's', l: '1734', p: ['p-haloa|Hāloa|m'], note: 'Hāloa is born. In tradition his mother is Hoʻohōkūkalani, the daughter of Wākea and Papa, and an elder Hāloa, stillborn, became the kalo.' }
    ] },
    { wa: 13, rows: [
      { k: 'list', s: 'q', from: 1735, to: 1760, n: 24, first: 'Palikū — Palihaʻi', last: 'Mulinaha — ʻIpoʻi' },
      { k: 'couple', s: 's', l: '1783', a: 'p-haumea|Haumea|f', b: 'p-1760-mulinaha|Mulinaha|m', note: 'Haumea lives with Mulinaha. Her children come from the brain.' },
      { k: 'kids', s: 's', l: '1784–1786', p: ['p-laumiha|Laumiha|f', 'p-kahaula|Kahaʻula|f', 'p-kahakauakoko|Kahakauakoko|f'] },
      { k: 'couple', s: 's', l: '1788', a: 'p-haumea|Haumea|f', b: 'p-kanaloa|Kanaloa-akua|a' },
      { k: 'kids', s: 's', l: '1789', p: ['p-kauakahi|Kauakahi|m'] },
      { k: 'couple', s: 's', l: '1795', a: 'p-papa|Papa|f', b: 'p-wakea|Wākea|m', note: 'Papa of the three names lives with Wākea; he deceives her, and the kapu are set.' },
      { k: 'kids', s: 'i', l: '1796', p: ['p-haalolo|Haʻalolo|f'] },
      { k: 'note', l: '1811–1812', text: 'Hāloa is buried and a long taro stalk grows. The offspring of Hāloa come forth into the day.' }
    ] },
    { wa: 14, rows: [
      { k: 'list', s: 'q', from: 1814, to: 1840, n: 27, first: 'Liʻaikuhonua — Keʻakahulihonua', last: 'Lukahakona — Niaulani' },
      { k: 'sibs', s: 's', l: '1841–1843', p: ['p-kupulanakehau|Kupulanakehau|f', 'p-kulaniehu|Kulaniʻehu|m', 'p-koiaakalani|Koiʻaakalani|'] },
      { k: 'couple', s: 's', l: '1844–1845', a: 'p-kupulanakehau|Kupulanakehau|f', b: 'p-kahiko|Kahiko-luamea|m' },
      { k: 'kids', s: 's', l: '1846–1848', note: 'Paupaniakea is born, “o Wakea no ia,” this was Wākea.',
        p: ['p-wakea|Wākea|m', 'p-lehuula|Lehuʻula|', 'p-makulukulukalani|Makulukulukalani|', 'p-kanaka-opeope|a man of great bundles|m'] },
      { k: 'note', l: '1849–1900', text: 'The stars are fixed in the sky and swing: Makaliʻi, the Seven, the Darts of Orion, and many more.' },
      { k: 'couple', s: 'i', l: '1905–1914', a: 'p-wakea|Wākea|m', b: 'p-hina-ia-ka-malama|Hina-ia-ka-malama|a', note: 'Wākea finds her in the deep sea; corals, eels and urchins are born of her.' },
      { k: 'couple', s: 's', l: '1917', a: 'p-wakea|Wākea|m', b: 'p-hina-kaweoa|Hina-kaweʻoa|f' },
      { k: 'note', l: '1918–1924', text: 'The cock is born on Wākea’s back, is thrust away to the ridgepole, and becomes lord.' }
    ] },
    { wa: 15, rows: [
      { k: 'note', l: '1930–1945', text: 'Haumea of Nuʻumea leaves for Lua and Wawau, becomes the wife of Makea, lives in Kalihi in Koʻolau, and enters a breadfruit tree.' },
      { k: 'kids', s: 's', l: '1946–1956', note: 'She lives with her children and grandchildren, each time in the place of his wife.',
        p: ['p-kauakahi|Kauakahi|m', 'p-kauahulihonua|Kauahulihonua|m', 'p-haloa|Hāloa|m', 'p-waia|Waia|m', 'p-hinanalo|Hinanalo|m', 'p-nanakahili|Nanakahili|m', 'p-wailoa|Wailoa|m'] },
      { k: 'couple', s: 'i', l: '1957–1967', a: 'p-kio|Kiʻo|m', b: 'p-kamole|Kamole|f', note: 'Kiʻo is born and Haumea is recognised, old now. With Kiʻo the chiefs come forth.' },
      { k: 'couple', s: 's', l: '1968', a: 'p-ole|Ole|m', b: 'p-hai-ole|Haʻi|f' },
      { k: 'list', s: 'q', from: 1969, to: 1984, n: 15, first: 'Pupue — Kamahele', last: 'Akalana — Hina-a-ke-ahi',
        note: 'ʻUlu and Nanaʻulu are born along the way (1975), the two great branches of chiefly descent in tradition.' },
      { k: 'couple', s: 'f', l: '1984', a: 'p-1984-akalana|Akalana|m', b: 'p-1984-hina-a-ke-ahi|Hina-a-ke-ahi|f' },
      { k: 'kids', s: 'i', l: '1985–1987', p: ['p-maui-mua|Māui-mua|m', 'p-maui-waena|Māui-waena|m', 'p-maui-kiikii|Māui-kiʻikiʻi|m', 'p-maui-a-ka-malo|Māui-a-ka-malo|m'] },
      { k: 'note', l: '1988–2048', text: 'Hina bears an egg-child. Māui’s strifes, the sun snared, around Hawaiʻi, Maui, Kauaʻi and Oʻahu, and his death at Hakipuʻu in Kualoa.' }
    ] },
    { wa: 16, rows: [
      { k: 'list', s: 'q', from: 2049, to: 2089, n: 38, first: 'Māui — Hinakealohaila', last: 'Kahekili — Hauanuihoniʻala',
        note: 'Along the way: Puna, Hema and Puna born together (2057), Kahaʻi-nui-a-Hema (2059), and Hanalaʻanui and Hanalaʻaiki (2071).' },
      { k: 'kids', s: 's', l: '2090', p: ['p-kawaukaohele|Kawaukaʻohele|m', 'p-kelea|Kelea|f'] },
      { k: 'couple', s: 's', l: '2091', a: 'p-kelea|Kelea|f', b: 'p-kalamakua|Kalamakua|m' },
      { k: 'kids', s: 'i', l: '2092', p: ['p-laielohelohe|Laʻielohelohe|f'] },
      { k: 'couple', s: 's', l: '2092', a: 'p-laielohelohe|Laʻielohelohe|f', b: 'p-piilani|Piʻilani|m' },
      { k: 'kids', s: 'i', l: '2092', p: ['p-piikea|Piʻikea|f'] },
      { k: 'couple', s: 's', l: '2093', a: 'p-piikea|Piʻikea|f', b: 'p-umi|ʻUmi|m', note: 'In tradition ʻUmi is the son of Līloa.' },
      { k: 'kids', s: 's', l: '2093', p: ['p-kumalae|Kumalae-nui-a-ʻUmi|m'] },
      { k: 'couple', s: 's', l: '2095', a: 'p-kumalae|Kumalae-nui-a-ʻUmi|m', b: 'p-kumunuipuawale|Kumunuipuawale|f' },
      { k: 'couple', s: 'q', l: '2096–2097', a: 'p-makua|Makua|m', b: 'p-kapohelemai|Kapohelemai|f' },
      { k: 'kids', s: 'i', l: '2098–2100', p: ['p-i|ʻĪ|m'], note: 'To ʻĪ the chiefship, ruler over Pakini.' },
      { k: 'kids', s: 's', l: '2101', p: ['p-ahu-a-i|Ahu-a-ʻĪ|m'] },
      { k: 'kids', s: 'i', l: '2101–2102', p: ['p-lono-i-ka-makahiki|Lono-i-ka-makahiki|m'], note: '“Ia Lono-i-ka-makahiki hoʻi.” The last line of the chant.' }
    ] }
  ];
})();
