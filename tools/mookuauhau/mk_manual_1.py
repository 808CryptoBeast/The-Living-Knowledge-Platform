# ---- Wā 8–10: the first people, Laʻilaʻi, Kiʻi, Kāne, Kanaloa ----
lailai = fig('p-lailai', 'Laʻilaʻi', [611, 612, 624, 625, 644, 673, 682, 698, 705], 'ancestor', 'f',
             ['La‘ila‘i'], 'Born at line 612 as the first woman; her name means calm.')
kii = fig('p-kii', 'Kiʻi', [613, 649, 661, 674, 695, 696, 698, 705, 710], 'ancestor', 'm', [],
          'Born at line 613 as the first man; the name also means image.')
kane = fig('p-kane', 'Kāne', [614, 661, 662, 674, 682, 689, 697, 699, 702, 1714, 1800, 2040], 'akua', 'm', [],
           'Born a god at line 614.')
kanaloa = fig('p-kanaloa', 'Kanaloa', [615, 1538, 1714, 1764, 1788, 2040], 'akua', 'm', ['Kanaloa-akua'],
              'Born at line 615 as the hot-striking octopus.')
sibs([lailai, kii, kane, kanaloa], [612, 613, 614, 615], 'interpretation',
     'Born one after another in lines 612–615. The chant gives the births in order but names no parents.')

moanaliha = fig('p-moanaliha', 'Moanaliha', [617], 'figure', '', [], 'Ocean-edge.')
kawaomaaukele = fig('p-kawaomaaukele', 'Kawaomaʻaukele', [618, 1973], 'figure', '', [], 'The damp forest.')
kupolo = fig('p-kupolo', 'Kupolo-liʻili-aliʻi-mua-o-loʻi-pō', [619, 1543], 'ancestor', 'm', ['Kupolo'],
             'The first chief of the dim past; his line is said to end at line 1543.')
sibs([moanaliha, kawaomaaukele, kupolo], [617, 618, 619], 'stated',
     'Line 618 calls Kawaomaʻaukele the latter of the two and line 619 calls Kupolo their younger.')

# Laʻilaʻi lives with man (626) and the children are born (627–634)
hahapoele = fig('p-hahapoele', 'Hahapōʻele', [627, 668], 'ancestor', 'f', [], 'Groping-one.')
hapopo = fig('p-hapopo', 'Hapopo', [628, 669], 'ancestor', 'f', [], 'Dim-sighted.')
maila = fig('p-maila', 'Maila', [629, 630], 'ancestor', 'f', ['Lopalapala', 'ʻOlohe'],
            'Beautiful, also called Lopalapala (clothed in leaves) and ʻOlohe (naked).')
olohelohe = fig('p-olohelohe', 'ʻOlohelohe', [633, 634, 670], 'ancestor', '', [], 'Naked-one.')
kids([lailai], [hahapoele, hapopo, maila], [626, 627, 628, 629], 'interpretation',
     'Line 626 has Laʻilaʻi living as a woman of the time when men multiplied, then the births follow. The father is not named.')

# More children with man (635–639)
laiolo = fig('p-laiolo', 'Laʻiʻolo', [636], 'ancestor', '', [], 'Creeping ti plant.')
kapopo = fig('p-kapopo', 'Kapopo', [637], 'ancestor', 'f', [], 'Expected day.')
poelei = fig('p-poele-i', 'Pōʻele-i', [638, 679], 'ancestor', '', [], 'Midnight.')
poelea = fig('p-poele-a', 'Pōʻele-a', [638, 680], 'ancestor', '', [], 'First light.')
wehiloa = fig('p-wehiloa', 'Wehiloa', [639, 681], 'ancestor', '', ['Wehi-wela-wehi-loa'], 'Opening wide.')
kids([lailai], [laiolo, kapopo, poelei, poelea, wehiloa], [635, 636, 637, 638, 639], 'interpretation',
     'Line 635 has her living with man; the children follow, and line 639 calls Wehiloa their youngest.')

# Wā 9: the mysterious woman
woman9 = fig('p-wahine-iliponi', 'The woman of ʻIliponi', [646, 654, 655, 657, 660, 661, 662, 665, 666, 671],
             'figure', 'f', [], 'A woman of mysterious body who lives with Kiʻi and with Kāne and dwells in Nuʻumealani.')
rel('partner', woman9, kii, [661])
rel('partner', woman9, kane, [661, 662])
rel('same', woman9, lailai, [644, 646, 661], 'interpretation',
    'Wā 9 opens with Laʻilaʻi’s name and never names the woman. Reading her as Laʻilaʻi follows the flow of the wā; the chant does not say it.')
rel('parent', kii, 'p-kama-a-kii', [649])
fig('p-kama-a-kii', 'The children of Kiʻi from the brain', [649, 650], 'figure', '', [],
    'Children of Kiʻi who sprang from the brain and flew to the heavens.')
kids([woman9], [hahapoele, hapopo, olohelohe], [667, 668, 669, 670, 671], 'stated',
     'She conceives in Nuʻumealani and the three are born; line 671 calls them part of her posterity.')

# Wā 10
laioloolo = fig('p-laioloolo', 'Laʻiʻoloʻolo', [675], 'ancestor', '', [], 'Lived at Kapapa.')
kamahaina = fig('p-kamahaina', 'Kamahaʻina', [676, 712, 716], 'ancestor', 'm', [], 'The first-born.')
kamamule = fig('p-kamamule', 'Kamamule', [677, 713], 'ancestor', 'm', [])
kamakalua = fig('p-kamakalua', 'Kamakalua', [678, 715], 'ancestor', 'f', ['Kamakulua'],
                'The second child, a girl; Kamakulua at line 715.')
sibs([laioloolo, kamahaina, kamamule, kamakalua], [675, 676, 677, 678], 'interpretation',
     'Born one after another in lines 675–678; the parents are not named in these lines.')
hai = fig('p-hai', 'Haʻi', [683], 'ancestor', 'f', [], 'Another Haʻi is the wife of Ole at line 1968.')
halia = fig('p-halia', 'Haliʻa', [684, 716], 'ancestor', 'f', [])
hakea = fig('p-hakea', 'Hakea', [685], 'ancestor', 'm', [], 'Fair-haired.')
rel('partner', lailai, kane, [682], 'stated', 'Laʻilaʻi returned and lived with Kāne.')
kids([lailai, kane], [hai, halia, hakea], [682, 683, 684, 685])
rel('partner', lailai, kii, [695, 696, 698], 'stated', 'She gave the sacred ʻape to Kiʻi and slept with him.')
fig('p-ewe-muli', 'The younger line', [701, 702, 703, 704, 705], 'figure', '', [],
    'Kāne slept last with her, so his descendants belong to the younger line; the children of the elder are lord (701–705).')
rel('lineage', kane, 'p-ewe-muli', [701, 702, 703], 'stated')
