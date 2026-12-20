# ---- Places ----
P = [
 ('pl-lua', 'Lua', 'cosmological', [631, 632, 1937], 'The land of Lua, the pit, where Maila lived; Haumea comes to the land of Lua.'),
 ('pl-nuumealani', 'Nuʻumealani', 'cosmological', [657, 666], 'Where the woman of Wā 9 dwelt, in the sacred forest of the gods.'),
 ('pl-iliponi', 'ʻIliponi', 'cosmological', [655], 'The woman of Wā 9 is “of ʻIliponi”.'),
 ('pl-iipakalani', 'ʻIʻipakalani', 'cosmological', [655], 'The woman of Wā 9 is “of within ʻIʻipakalani”.'),
 ('pl-kapapa', 'Kapapa', 'cosmological', [675], 'Where Laʻiʻoloʻolo lived.'),
 ('pl-puukahonualani', 'Puʻukahonualani', 'cosmological', [1754], 'Liʻaikuhonua was born within it.'),
 ('pl-nuumea', 'Nuʻumea', 'cosmological', [1776, 1777, 1782, 1930, 1964], 'Haumea’s land; Nuʻupapakini is named as its division.'),
 ('pl-iilipo', 'ʻIʻilipo', 'cosmological', [1782], 'Haumea is a woman of ʻIʻilipo in Nuʻumea.'),
 ('pl-kaiuli', 'Kaiuli', 'sea', [1905], 'The deep sea where Wākea found Hina-ia-ka-malama.'),
 ('pl-kukuihaa', 'Kukuihaʻa', 'land', [1930], 'Haumea, woman of Nuʻumea in Kukuihaʻa. Physical location not established here.'),
 ('pl-kuaihealani', 'Kuaihealani', 'cosmological', [1931], 'The impenetrable land of Kuaihealani in Paliuli.'),
 ('pl-paliuli', 'Paliuli', 'cosmological', [1931], 'A sacred, hidden land in tradition; tradition also places a Paliuli in upland Puna, Hawaiʻi.'),
 ('pl-haiuli', 'Haiuli', 'cosmological', [1935], 'At the parting of earth and high heaven.'),
 ('pl-ahu-a-lua', 'ʻAhu-a-Lua', 'cosmological', [1937], 'ʻAhu of Lua.'),
 ('pl-wawau', 'Wawau', 'disputed', [1937], 'Where Haumea lived. Hawaiian tradition uses Wawau as an old name for a southern homeland: read as Vavaʻu in Tonga or as Porapora (Bora Bora) in the Society Islands. Readings differ.'),
 ('pl-kalihi', 'Kalihi', 'land', [1939, 1940], 'Haumea becomes a woman of Kalihi in Koʻolau; an ahupuaʻa name on Oʻahu.'),
 ('pl-koolau', 'Koʻolau', 'land', [1939], 'The windward district.'),
 ('pl-hawaii', 'Hawaiʻi', 'island', [2042, 2100], 'Around Hawaiʻi went Māui; the protector of the land of Hawaiʻi at 2100.'),
 ('pl-maui', 'Maui', 'island', [2042], 'Around Maui.'),
 ('pl-kauai', 'Kauaʻi', 'island', [2043], 'Around Kauaʻi.'),
 ('pl-oahu', 'Oʻahu', 'island', [2043], 'Around Oʻahu.'),
 ('pl-kahuluu', 'Kahaluʻu', 'land', [2044], 'Spelled Kahuluʻu in the text; where Māui’s afterbirth was deposited. On windward Oʻahu.'),
 ('pl-waikane', 'Waikāne', 'land', [2044], 'Where Māui’s navel cord was placed. On windward Oʻahu.'),
 ('pl-hakipuu', 'Hakipuʻu', 'land', [2045], 'Where Māui died. On windward Oʻahu.'),
 ('pl-kualoa', 'Kualoa', 'land', [2045], 'Hakipuʻu in Kualoa. On windward Oʻahu.'),
 ('pl-pakini', 'Pakini', 'land', [2099], 'ʻĪ was ruler over the land section of Pakini. In Kaʻū, Hawaiʻi island.'),
]
for pid, nm, k, ln, note in P:
    place(pid, nm, k, ln, note)

AT = [('p-maila', 'pl-lua', [631]), ('p-wahine-iliponi', 'pl-nuumealani', [657, 666]), ('p-wahine-iliponi', 'pl-iliponi', [655]),
      ('p-wahine-iliponi', 'pl-iipakalani', [655]), ('p-laioloolo', 'pl-kapapa', [675]), ('p-liaikuhonua', 'pl-puukahonualani', [1754]),
      ('p-haumea', 'pl-nuumea', [1776, 1777, 1782, 1930]), ('p-haumea', 'pl-iilipo', [1782]), ('p-hina-ia-ka-malama', 'pl-kaiuli', [1905]),
      ('p-haumea', 'pl-kukuihaa', [1930]), ('p-haumea', 'pl-paliuli', [1931]), ('p-haumea', 'pl-lua', [1937]),
      ('p-haumea', 'pl-ahu-a-lua', [1937]), ('p-haumea', 'pl-wawau', [1937]), ('p-haumea', 'pl-kalihi', [1939, 1940]),
      ('p-haumea', 'pl-koolau', [1939]), ('p-i', 'pl-pakini', [2099]), ('p-i', 'pl-hawaii', [2100])]
for a, b, ln in AT:
    rel('at', a, b, ln, 'stated')
for pl in ('pl-hawaii', 'pl-maui', 'pl-kauai', 'pl-oahu'):
    rel('at', 'p-maui-a-ka-malo', pl, places[pl]['lines'][:1], 'stated', 'Māui went around the islands.')
rel('at', 'p-maui-a-ka-malo', 'pl-kahuluu', [2044], 'stated', 'His afterbirth was deposited here.')
rel('at', 'p-maui-a-ka-malo', 'pl-waikane', [2044], 'stated', 'His navel cord was placed here.')
rel('at', 'p-maui-a-ka-malo', 'pl-hakipuu', [2045], 'stated', 'He died here.')
rel('at', 'p-maui-a-ka-malo', 'pl-kualoa', [2045], 'stated')
places['pl-wawau']['alternatives'] = [
    {'reading': 'Vavaʻu, Tonga', 'status': 'disputed'},
    {'reading': 'Porapora (Bora Bora), Society Islands', 'status': 'disputed', 'link': 'th'}]

# ---- Stars (1849–1900) ----
IDENT = {'Ka‘awela': 'Mercury', 'Kaha‘iha‘i': 'in the Milky Way', 'Wainaku': 'patron star of Hilo',
         'Mananalo': 'Jupiter or Venus', 'Wailea': 'patron star of Maui', 'Polo‘ula': 'star of Oʻahu',
         'Kalalani': 'of Lānaʻi', 'Kekepue': 'the astrologers’ star', 'Ka‘alolo': 'of Niʻihau',
         '‘Au‘a': 'Betelgeuse', '‘A‘a': 'Sirius', 'Puanakau': 'Rigel', 'Hikikauelia': 'Sirius of navigators',
         'Hikikaulonomeha': 'Sirius of astrologers', 'Makali‘i': 'the Pleiades', 'Hiku': 'the Big Dipper',
         'Kao': 'the darts of Orion', 'Uliuli': 'one of two lands of old', 'Melemele': 'one of two lands of old'}
MONTHS = {'Ikiiki', 'Ka‘aona', 'Welo', 'Hinaia‘ele‘ele', 'Ka‘elo', 'Kaulua', 'Makali‘i'}

def star(nm, n):
    nm = re.sub(r'\[(\w)\]', r'\1', nm).strip()
    if not nm:
        return
    sid = 's-' + slug(nm)
    if sid in stars:
        stars[sid]['lines'] = sorted(set(stars[sid]['lines']) | {n})
        return
    s = {'id': sid, 'name': okina(nm), 'wa': [14], 'lines': [n], 'note': ''}
    if nm in IDENT:
        s['identification'] = IDENT[nm]
        s['identificationStatus'] = 'interpretation'
    if nm in MONTHS:
        s['note'] = 'Tradition: also the name of a month in Hawaiian calendars.'
    stars[sid] = s

for n in range(1851, 1901):
    if n == 1889:
        continue  # the egg line, out of place in the star list
    h = LINES[n][0]
    for m in re.finditer(r'[Ll]ewa\s+(?:o\s+|ke\s+|ka\s+|[Nn]a\s+)?([^,]+)', h):
        nm = m.group(1).strip()
        if nm.startswith('pua o ka lani'):
            continue
        star(nm, n)
star('Wahilaninui', 1854)
star('Kaulua-i-ha‘imohai', 1855)
star('Makali‘i', 1849)
stars['s-wahilaninui']['note'] = 'Named as a star cluster (puʻuhōkū).'
stars['s-huihui']['identification'] = 'the Cluster'
