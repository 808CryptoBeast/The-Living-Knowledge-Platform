# PL·01 implementation report

PL·01 now opens with the homeland question and follows Rudolph Leikaimana Mitchell’s argument from place names to family relationships, chiefly succession, and institutions. The lesson favors Porapora for Pāʻao and Huahine for Pilikaʻaiea within the sources examined. Fornander’s interpretation of the Hawaiian place names and Turner’s record of Samoan Pili traditions give the comparison a documented western Polynesian basis.

## Sources examined

- Mitchell’s January 1988 article, printed page 14, supplies the Porapora ruler list, six proposed Hawaiian correspondences, Hewahewa genealogy, and the research history. The article reports eleven years of work, the 1978 Hewahewa manuscript, and the separate Pāʻao project completed in July 1987. [Ka Wai Ola O OHA, January 1988](https://kawaiola.news/wp-content/uploads/2017/10/KA_WAI_OLA_198801.pdf#page=15)
- Henry’s 1928 edition identifies Havaiʻi, Uporu, and Vavau on pp. 95, 98, and 102. The Platt genealogy on pp. 262–264 records the Porapora households independently of Mitchell’s Hawaiian identifications. [Ancient Tahiti](https://archive.org/details/30081001140304)
- Malo’s account of Kahiki and Pili was checked in the Emerson edition. The revised lesson distinguishes Hawaiian testimony from an editor’s identification of modern geography. The lesson continues to use Fornander’s reported versions, chiefly histories, and the Moʻokini stone account through the existing source records and Mitchell’s quotation. [Malo, Hawaiian Antiquities, chapter IV](https://www.ahamoku.org/wp-content/uploads/2011/12/Malo-David-Hawaiian_Antiquities-Moolelo-Hawaii-translated-by-N-B-Emerson-Honolulu-Hawaiian-Gazette-Co-Ltd-1903.pdf#page=34) [Fornander, vol. II](https://archive.org/details/accountofpolynes02fornuoft)
- Turner’s chapters XX and XXI record a Vavau name tradition and a Samoan Pili descended from Tangaloa and Sinaleana. The account traces Pili’s marriage and the division of authority among his four children. It supplies an independent family narrative with different relationships from Mitchell’s reconstruction. [Samoa, A Hundred Years Ago and Long Before](https://www.gutenberg.org/files/14224/14224-h/14224-h.htm)
- I’uogafa Tuagalu compares additional Samoan Pili traditions and discusses Krämer’s Lu and Pili pedigree. Pages 77–80 bring siblings, chiefly marriages, titles and travel within Sāmoa and to Fiji into the comparison. The passages examined do not identify Mitchell’s cluster of relatives or connect it to the Hawaiian installation account. The lesson cites Krämer’s pedigree through Tuagalu. [Tāla’iga o le gafa o le vā](https://openrepository.aut.ac.nz/server/api/core/bitstreams/cc6d0ba3-5c65-4490-acf4-b8db987a4d29/content#page=81)
- UH Mānoa’s Charlot Papers catalogue identifies a photocopy of Mitchell’s earlier manuscript. The catalogue record establishes the manuscript’s location. [Charlot Papers catalogue](https://archivesspace.library.manoa.hawaii.edu/repositories/4/top_containers/9308?page=1)

## Genealogy and chronology

Fornander’s volume II, pp. 24–30 and p. 113 n. 1, supplies Hawaiian family relationships published before Mitchell. He identifies Maui Paumakua as Huanuikalalailai’s son and Kuheailani’s brother, and names Hakalanileo as Kuheailani’s son. The explorer distinguishes this record from the proposed Huahine identifications and from the voyage traditions of the Oʻahu Paumakua. [Fornander, vol. II](https://archive.org/stream/accountofpolynes02fornuoft/accountofpolynes02fornuoft_djvu.txt)

The explorer provides four views for the Porapora households, six cross-ocean correspondences, Hawaiian chiefly lineages, and Hewahewa’s ancestry. It adds collateral relatives, grandparents, and spouses from Raʻiātea, Tahaʻa, Maupiti, Huahine, and Moʻorea. Each relationship links back to its source and page. Users can search, select connected profiles, filter by source, change text size, enter fullscreen where supported, and open the source document.

The Hewahewa view includes all 29 named entries printed under *Ko Umi O Kalani Puka Ana*, numbered 2–30. The article calls Huanuikalalailai number 1 in its prose. The table starts him at number 2. The consecutive entries represent 28 intervals between the named endpoints. Using Mitchell’s 1837 anchor and 30 years per interval, 29 intervals give 967, and 30 give 937. Mitchell printed approximately 936 for Pāʻao. The lesson preserves his estimate and lets learners compare it with the arithmetic and published archaeological settlement ranges.

## Open historical questions

- The full 1986–87 Pāʻao paper and the complete *From God to God* genealogies were unavailable for direct examination. The newspaper omits the Maui *Ko Piimauilani Puka Ana* list and reports an overlap at entries 23–29. Verification of the overlap requires the manuscript.
- The six personal identifications require independent corroboration. The Hawaiʻi Island line from Pili through the generations leading to Kamehameha I also requires a fully verified sequence. The explorer only shows the links for which the current source data supplies a citation.
- Further Samoan comparison requires a fuller review of published pedigrees, Samoan-language records, living genealogies where access and protocol allow, and additional accounts of chiefly investiture and ritual institutions.
- The provenance and present location of the Moʻokini stones remain unresolved. Similarities in feather regalia and sacred foundation practices support comparison, while the records examined leave open which practices travelled with specific people.

## Platform integration

The canonical lesson remains `pol-paao-pili`. The two journey portals use that same ID. The revision retains the original reflection order, Mana, and existing connections to the Knowledge Galaxy. The source viewer loads the Mitchell PDF on request and offers a direct link for browsers that cannot display the embedded copy.

Local Edge tests opened the canonical lesson at desktop and phone widths, exercised the view switcher, search, source filtering, profile navigation, and source viewer controls, and checked for horizontal overflow in the explorer. The embedded PDF’s remote response and live account sync were outside those local tests.

The four-step guide follows the Porapora brothers, Rereao’s marriages, the Huahine branch and the Hawaiian voyage. Each step opens its associated profile. All six proposed identities have a linked three-column comparison, which stacks on narrow screens. Local Edge tests verified guide navigation, profile focus, source links and explorer width at 1,280 and 390 pixels.
