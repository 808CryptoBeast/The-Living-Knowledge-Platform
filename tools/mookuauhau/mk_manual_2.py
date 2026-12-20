# ---- Wā 11–13: the long lists, Wākea and Papa, Haumea, Hāloa ----
woman11 = fig('p-wahine-noho-lani', 'The woman living among chiefs', [708, 709, 710, 711], 'figure', 'f', [],
              'A restless woman living among chiefs, married to her brother, who came bending down over Kiʻi.')
rel('partner', woman11, kii, [708, 710], 'stated')
rel('same', woman11, lailai, [705, 708, 710], 'interpretation',
    'Wā 11 picks up straight from Laʻilaʻi and Kiʻi at the end of Wā 10. Reading this woman as Laʻilaʻi follows that thread; the chant does not name her.')
kamamainau = fig('p-kamamainau', 'Kamamainau', [714], 'ancestor', '', [], 'The middle child.')
kids([woman11, kii], [kamahaina, kamamule, kamamainau, kamakalua], [710, 712, 713, 714, 715], 'interpretation',
     'The births follow straight after she comes down over Kiʻi; line 713 calls Kamamule her younger and line 715 Kamakulua her little one.')
rel('partner', kamahaina, halia, [716], 'stated', 'Kamahaʻina lived as husband to Haliʻa.')
loaa = fig('p-loaa', 'Loaʻa', [717], 'ancestor', 'm', [], 'The first name of the long genealogy that follows.')
kids([kamahaina, halia], [loaa], [716, 717], 'interpretation',
     'Born in the line straight after their union; the chant does not say whose child he is.')

polaa = fig('p-polaa', 'Polaʻa', [1529, 1530], 'ancestor', '', [], 'Born at the very end of the long list of Wā 11.')
kids(['p-1529-loipo', 'p-1529-kilika'], [polaa], [1529, 1530], 'stated', 'Line 1529 ends “hanau o” and 1530 gives Polaʻa.')
wakea = fig('p-wakea', 'Wākea', [1539, 1542, 1734, 1795, 1798, 1803, 1847, 1905, 1914, 1917, 1918, 1919, 1920, 1921],
            'ancestor', 'm', ['Paupaniakea', 'Pau-pani-a[wa]kea'], 'Sky father of the genealogies.')
fig('p-poelua', 'Pō-elua', [1539], 'figure', '', [], 'Second night, born on the lineage of Wākea.')
rel('lineage', 'p-poelua', wakea, [1539], 'stated', 'Born on the lineage (alo) of Wākea.')
fig('p-moa', 'The cock', [1542, 1918, 1919, 1922, 1923, 1924], 'figure', '', ['ka moa'],
    'Born on the back of Wākea (1542, 1918). It flies to the ridgepole and becomes lord (1922–1924).')
rel('lineage', 'p-moa', wakea, [1542, 1918], 'stated', 'Born on, and perched on, Wākea’s back.')

# Wā 12
fig('p-kihalaaupoe', 'Kihalaʻaupoe', [1586], 'figure', '', [], 'Born as the wauke, the paper mulberry for kapa.')
fig('p-ulu', 'ʻUlu (breadfruit)', [1586], 'figure', '', [], 'Born as the breadfruit at 1586. A chief named ʻUlu appears at 1975.')
kids(['p-1586-malanaopiha-e', 'p-1586-pihaehae'], ['p-kihalaaupoe', 'p-ulu'], [1586], 'stated',
     'Line 1586 gives the couple, then the births of the wauke and the breadfruit.')
paliku = fig('p-paliku', 'Palikū', [1710, 1735], 'ancestor', 'm', [], 'Born at 1710; heads the list of Wā 13 at 1735.')
rel('same', paliku, 'p-1735-paliku', [1710, 1735], 'interpretation', 'The same name is born at 1710 and opens the list of Wā 13.')
rel('parent', 'p-1709-palipalihia', paliku, [1709, 1710], 'interpretation', 'Born in the line straight after this couple.')
rel('twin', kane, kanaloa, [1714], 'stated',
    'Line 1714 names Kāne and Kanaloa as twins. These may be namesakes in the genealogy rather than the akua of line 614.')
rel('sibling', kanaloa, 'p-1715-ahukai', [1714, 1715], 'stated', 'Ahukai is named as the youngest (ka muli loa) after the twins.')
haumea = fig('p-haumea', 'Haumea', [1734, 1764, 1771, 1772, 1773, 1776, 1778, 1783, 1787, 1788, 1930, 1939, 1943,
             1944, 1945, 1946, 1957, 1958], 'akua', 'f', ['Hikapuanaiea', 'Hikapuaneiea'],
             'A woman of many forms who returns generation after generation.')
papa = fig('p-papa', 'Papa', [1734, 1792, 1793, 1794, 1795, 1798], 'ancestor', 'f',
           ['Papa-huli-honua', 'Papa-huli-lani', 'Papa-nui-hanau-moku'], 'Earth mother; her three names are given at 1792–1794.')
hoohoku = fig('p-hoohokukalani', 'Hoʻohōkūkalani', [1734], 'ancestor', 'f', ['Haohokakalani'],
              'Spelled Haohokakalani in Beckwith’s text at 1734.')
haloa = fig('p-haloa', 'Hāloa', [1734, 1810, 1811, 1812, 1951], 'ancestor', 'm', [],
            'Born at 1734; buried at 1811, and a long taro stalk grew.')
for w in (haumea, papa, hoohoku):
    rel('partner', wakea, w, [1734], 'stated', 'Wākea lived with Haumea, with Papa, with Haohokakalani (1734).')
rel('parent', wakea, haloa, [1734], 'stated')
trad('parent', hoohoku, haloa, 'In well-known tradition Hāloa is the child of Wākea and Hoʻohōkūkalani. Line 1734 names three partners and does not say which is the mother.')
trad('parent', wakea, hoohoku, 'In well-known tradition Hoʻohōkūkalani is the daughter of Wākea and Papa.')
trad('parent', papa, hoohoku, 'In well-known tradition Hoʻohōkūkalani is the daughter of Wākea and Papa.')
fig('p-haloa-naka', 'Hāloa-naka', [], 'ancestor', 'm', [],
    'Tradition: the first, stillborn child, buried, from whom the kalo grew; the younger Hāloa was named for him.')
trad('sibling', 'p-haloa-naka', haloa, 'In well-known tradition the elder Hāloa was stillborn and became the taro; the younger Hāloa is the first chief. Lines 1810–1812 tell of a Hāloa buried and the taro growing.')
kupu = fig('p-kupulanakehau', 'Kupulanakehau', [1733, 1841, 1844], 'ancestor', 'f', [])
kahiko = fig('p-kahiko', 'Kahiko-luamea', [1733, 1845], 'ancestor', 'm', ['Kahikoluamea', 'Kahiko'])
rel('same', kupu, 'p-1733-kupulanakehau', [1733], 'interpretation', 'The same couple ends the list of Wā 12.')
rel('same', kahiko, 'p-1733-kahikoluamea', [1733], 'interpretation', 'The same couple ends the list of Wā 12.')

# Wā 13
fig('p-kapapa-pahu', 'Kapapa-pahu', [1749], 'ancestor', '', [], 'The first-born of line 1749.')
kids(['p-1748-kapapauli', 'p-1748-kapapapoha'], ['p-kapapa-pahu', 'p-1750-ka-po-heenalu'], [1748, 1749], 'interpretation',
     'Born in the line after this couple; Ka-po-heʻenalu is named next and becomes the husband of line 1750.')
rel('sibling', 'p-kapapa-pahu', 'p-1750-ka-po-heenalu', [1749], 'stated', 'Kapapa-pahu the first, Ka-po-heʻenalu after him.')
liai = fig('p-liaikuhonua', 'Liʻaikuhonua', [1754, 1814], 'ancestor', 'm', [], 'Born within Puʻukahonualani; heads the list of Wā 14.')
rel('same', liai, 'p-1814-liaikuhonua', [1754, 1814], 'interpretation', 'The same name opens the list of Wā 14.')
rel('sibling', liai, 'p-1755-ohomaili', [1754], 'stated', 'Ohomaila is named his younger.')
kids(['p-1753-papaheenalu', 'p-1753-hanauna'], [liai, 'p-1755-ohomaili'], [1753, 1754], 'interpretation',
     'Born in the line after this couple.')
pairs13 = [('p-laumiha', 'Laumiha', 'f', 'p-kekahakualani', 'Kekahakualani', 1761),
           ('p-kahaula', 'Kahaʻula', 'f', 'p-kuhulionua', 'Kuhulionua', 1762),
           ('p-kahakauakoko', 'Kahakauakoko', 'f', 'p-kulaniehu', 'Kulaniʻehu', 1763)]
for wid, wn, g, hid, hn, n in pairs13:
    fig(wid, wn, [n], 'ancestor', g)
    fig(hid, hn, [n], 'ancestor', 'm')
    rel('partner', wid, hid, [n])
fig('p-laumiha', 'Laumiha', [1784, 1940], 'ancestor', 'f', [], 'Intense silence; born from the brain.')
fig('p-kahaula', 'Kahaʻula', [1785], 'ancestor', 'f', [], 'Erotic dreams; born from the brain.')
fig('p-kahakauakoko', 'Kahakauakoko', [1786], 'ancestor', 'f', [], 'The perch of the low-lying rainbow; born from the brain.')
fig('p-kulaniehu', 'Kulaniʻehu', [1842], 'ancestor', 'm')
rel('partner', haumea, kanaloa, [1764, 1788], 'stated', 'Haumea lived with Kanaloa-akua.')
kauakahi = fig('p-kauakahi', 'Kauakahi', [1765, 1789, 1934, 1948], 'ancestor', 'm', ['Kuleauakahi', 'Kauakahi-akua'],
               'First strife; born from the brain.')
kuaimehani = fig('p-kuaimehani', 'Kuaimehani', [1765, 1948], 'ancestor', 'f')
rel('partner', kauakahi, kuaimehani, [1765, 1948])
rel('parent', haumea, kauakahi, [1788, 1789], 'stated', 'Haumea with Kanaloa; Kauakahi-akua born from the brain.')
rel('parent', kanaloa, kauakahi, [1788, 1789], 'stated')
for n, (pid, nm) in zip(range(1766, 1771), [('p-kauahulihonua', 'Kauahulihonua'), ('p-hinamanoulua', 'Hinamanoʻuluaʻe'),
                                             ('p-huhune', 'Huhune'), ('p-haunuu', 'Haunuʻu'), ('p-haulani', 'Haulani')]):
    fig(pid, nm, [n], 'ancestor', 'm' if n == 1766 else 'f')
fig('p-hikapuanaiea', 'Hikapuanaiea', [1771, 1775, 1956], 'figure', 'f', ['Hikopuaneiea'], 'Sickly; recognised as Haumea.')
rel('same', 'p-hikapuanaiea', haumea, [1771], 'stated','Hikapuanaiea is born and recognised: “o Haumea no ia”, this was Haumea.')
mulinaha = 'p-1760-mulinaha'
rel('partner', haumea, mulinaha, [1760, 1783], 'stated', 'She lived with Mulinaha, the husband named at the end of the list at 1760.')
kids([haumea, mulinaha], ['p-laumiha', 'p-kahaula', 'p-kahakauakoko'], [1783, 1784, 1785, 1786], 'stated',
     'Born from the brain after she lived with Mulinaha.')
kio = fig('p-kio', 'Kiʻo', [1779, 1957, 1966], 'ancestor', 'm', [], 'With Kiʻo came forth the chiefs (1966).')
rel('partner', haumea, kio, [1779], 'interpretation', 'Line 1779: with Kiʻo she ceased bearing children.')
rel('partner', papa, wakea, [1795], 'stated', 'Papa lived with Wākea.')
fig('p-haalolo', 'Haʻalolo', [1796], 'ancestor', 'f')
kids([papa, wakea], ['p-haalolo'], [1795, 1796], 'interpretation', 'Born in the line straight after Papa lives with Wākea.')
