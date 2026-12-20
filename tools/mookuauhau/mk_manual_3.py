# ---- Wā 14–15: Wākea’s birth, Hina, Haumea’s return, Kiʻo, Māui ----
kids(['p-1840-lukahakona', 'p-1840-niaulani'], [kupu, 'p-kulaniehu', 'p-koiaakalani'], [1840, 1841, 1842, 1843],
     'interpretation', 'Born in the lines straight after this couple. The English for 1841–1845 is missing in the interlinear text.')
fig('p-koiaakalani', 'Koiʻaakalani', [1843], 'ancestor')
sibs([kupu, 'p-kulaniehu', 'p-koiaakalani'], [1841, 1842, 1843], 'stated')
rel('partner', kupu, kahiko, [1844, 1845], 'stated', 'Kupulanakehau lived with Kahiko-luamea.')
for c, nm in (('p-lehuula', 'Lehuʻula'), ('p-makulukulukalani', 'Makulukulukalani'), ('p-kanaka-opeope', 'Kanaka ʻopeʻope nui')):
    fig(c, nm, [1847] if c != 'p-kanaka-opeope' else [1848], 'ancestor')
kids([kupu, kahiko], [wakea, 'p-lehuula', 'p-makulukulukalani', 'p-kanaka-opeope'], [1845, 1846, 1847, 1848], 'stated',
     'Paupaniakea is born, “o Wakea no ia”, this was Wākea; then Lehuʻula, Makulukulukalani, and the youngest, a man of great bundles.')

fig('p-lonomuku', 'Lonomuku', [1903], 'figure', '', [], 'The seed of Hina is an afterbirth of Lonomuku.')
hina14 = fig('p-hina-ia-ka-malama', 'Hina-ia-ka-malama', [1903, 1904, 1905, 1907, 1908, 1913, 1914], 'akua', 'f',
             ['Hina-ke-ka', 'Hina-halakoʻa'], 'Found by Wākea in the deep sea; floats as a bailing gourd; corals, eels and urchins are born of her.')
rel('partner', wakea, hina14, [1905, 1914], 'interpretation', 'Wākea finds her (1905) and fetches food when she craves it (1914); the chant does not name them husband and wife.')
hkw = fig('p-hina-kaweoa', 'Hina-kaweʻoa', [1917], 'ancestor', 'f')
rel('partner', wakea, hkw, [1917], 'stated', 'Wākea, as an image, slept with Hina-kaweʻoa.')
kids([wakea, hkw], ['p-moa'], [1917, 1918], 'interpretation', 'The cock is born on the line after, perched on Wākea’s back.')

# Haumea returns (1930–1968)
fig('p-makea', 'Makea', [1938], 'ancestor', 'm')
rel('partner', haumea, 'p-makea', [1938], 'stated', 'The goddess became the wife of Makea.')
fig('p-kamehaikaua', 'Kamehaʻikaua', [1933, 1934], 'akua', '', [], 'God of Kauakahi.')
rel('lineage', 'p-kamehaikaua', kauakahi, [1934], 'stated', 'Named as the god of Kauakahi.')
rel('parent', haumea, kauakahi, [1948], 'stated', '“Moe keiki”: she slept with her child Kauakahi.')
gk = [('p-kauahulihonua', 'p-hulihonua', 'Hulihonua', [1949, 1950]), (haloa, 'p-hinamanoulua', None, [1951, 1952]),
      ('p-waia', 'p-huhune', None, [1953]), ('p-hinanalo', 'p-haunuu', None, [1954]),
      ('p-nanakahili', 'p-haulani', None, [1955]), ('p-wailoa', 'p-hikapuanaiea', None, [1956])]
for m, w, wname, ln in gk:
    if wname:
        fig(w, wname, ln[-1:], 'ancestor', 'f')
    if m not in people:
        fig(m, {'p-waia': 'Waia', 'p-hinanalo': 'Hinanalo', 'p-nanakahili': 'Nanakahili', 'p-wailoa': 'Wailoa'}[m], ln, 'ancestor', 'm')
    else:
        fig(m, '', ln)
    fig(w, '', ln)
    rel('grandparent', haumea, m, ln, 'stated', '“Moe moʻopuna”: she slept with her grandchild.')
    rel('partner', m, w, ln, 'stated', 'Beckwith marks “as his wife” with a query: the line names the wife beside Haumea’s union.')
    rel('partner', haumea, m, ln, 'stated', 'Haumea sleeps with her grandchild, taking the place of his wife (Beckwith reads it with a query).')
rel('partner', haumea, kauakahi, [1948], 'stated', 'Haumea sleeps with her child, taking the place of Kuaimehani (Beckwith reads it with a query).')
fig(kio, '', [1957])
rel('parent', haumea, kio, [1957], 'interpretation', 'Kiʻo is born and Haumea recognised; the line does not say Haumea bore him.')
fig('p-kamole', 'Kamole', [1967], 'ancestor', 'f', [], 'The woman of the woodland.')
rel('partner', kio, 'p-kamole', [1966, 1967], 'interpretation', 'With Kiʻo came forth the chiefs; he slept with Kamole.')
fig('p-ole', 'Ole', [1968], 'ancestor', 'm')
fig('p-hai-ole', 'Haʻi', [1968], 'ancestor', 'f', [], 'Wife of Ole.')
kids([kio, 'p-kamole'], ['p-ole'], [1967, 1968], 'interpretation', 'Born on the line after their union.')
rel('partner', 'p-ole', 'p-hai-ole', [1968], 'stated')

# ʻUlu and Nanaʻulu, then Māui
fig('p-ulu-alii', 'ʻUlu', [1975, 1976], 'chief', 'm')
fig('p-nanaulu', 'Nanaʻulu', [1975], 'chief', 'm')
rel('same', 'p-ulu-alii', 'p-1976-ulu', [1975, 1976], 'interpretation', 'Born at 1975 and named as husband at 1976.')
sibs(['p-ulu-alii', 'p-nanaulu'], [1975])
kids(['p-1974-kii', 'p-1974-hinakoula'], ['p-ulu-alii', 'p-nanaulu'], [1974, 1975], 'interpretation', 'Born on the line after this couple.')
trad('lineage', 'p-ulu-alii', 'p-nanaulu', 'In well-known tradition the lines of ʻUlu and Nanaʻulu are the two great branches of Hawaiian chiefly descent; the Kumulipo follows ʻUlu.')
akalana, hina_ahi = 'p-1984-akalana', 'p-1984-hina-a-ke-ahi'
mauis = [('p-maui-mua', 'Māui-mua', [1985]), ('p-maui-waena', 'Māui-waena', [1985]),
         ('p-maui-kiikii', 'Māui-kiʻikiʻi', [1986]), ('p-maui-a-ka-malo', 'Māui-a-ka-malo', [1986, 1987, 2036, 2038, 2045, 2046])]
for pid, nm, ln in mauis:
    fig(pid, nm, ln, 'ancestor', 'm')
sibs([m[0] for m in mauis], [1985, 1986])
kids([akalana, hina_ahi], [m[0] for m in mauis], [1984, 1985, 1986, 1987], 'interpretation',
     'The four Māui are born straight after Akalana and Hina-a-ke-ahi; line 1987 names Akalana’s loincloth.')
trad('parent', 'p-1984-hina-a-ke-ahi', 'p-maui-a-ka-malo', 'In well-known tradition Hina is the mother and Akalana the father of Māui.')
fig('p-keiki-huamoa', 'Hina’s egg-child', [1988, 1989, 1990, 1991, 1992, 1993, 1994], 'figure', '', [],
    'Hina-a-ke-ahi conceives and a fowl is born in the shape of an egg, not from sleeping with a man.')
rel('parent', hina_ahi, 'p-keiki-huamoa', [1988, 1994], 'stated')
for pid, nm in (('p-kiai-loa', 'Kiaʻi-loa'), ('p-kiai-a-ka-poko', 'Kiaʻi-a-ka-poko')):
    fig(pid, nm, [1995, 1996], 'ancestor', 'm')
    rel('sibling', pid, hina_ahi, [1995, 1996], 'stated', 'The brothers of Hina.')
rel('same', 'p-maui-a-ka-malo', 'p-2049-maui', [2046, 2049], 'interpretation', 'Māui opens the list of Wā 16 as husband of Hinakealohaila.')
