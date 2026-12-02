/* Astevaihtelu: consonant gradation in nouns and verbs, including inverse gradation.
   Format: see shared/lines.js. The right form is listed first. */
buildLine({
  id: 'fi-grad', step1: 'Which gradation?', step1Short: 'Gradation', scoreLabel: 'Gradation right',
  kinds: ['qual', 'k0', 'assim', 'inv', 'none'],
  topics: {
    nouns: 'Substantiivit · kauppa → kaupassa, katu → kadulla',
    verbs: 'Verbit · ottaa → otan, lukea → luen',
    inv: 'Käänteinen astevaihtelu · tavata → tapaan, rengas → renkaan'
  },
  levels: { nouns: 'A2', verbs: 'A2', inv: 'B1' },
  subs: {
    nouns: [['weak', 'Weak grade: kaupassa, kadulla, sängyssä', 'g_qual g_k0 g_assim'], ['strong', 'Strong grade or none: lippu, laukkuun, metsässä', 'g_strong g_none']]
  },
  opts: {
    qual: { name: 'kk, pp, tt → k, p, t', use: 'a double consonant becomes single in the weak grade: kauppa → kaupassa, pankki → pankissa, ottaa → otan' },
    k0: { name: 'k → Ø, p → v, t → d', use: 'a single k disappears, p becomes v, t becomes d: joki → joessa, katu → kadulla, lukea → luen, lähteä → lähden' },
    assim: { name: 'nk, mp, lt, nt, rt → ng, mm, ll, nn, rr', use: 'the consonant after n, m, l, r assimilates: sänky → sängyssä, ilta → illalla, asunto → asunnossa, ymmärtää → ymmärrän' },
    inv: { name: 'Käänteinen · weak → strong', use: 'the basic form is weak and the inflected form strong: tavata → tapaan, rengas → renkaan, ajatella → ajattelen, hammas → hampaat' },
    none: { name: 'Ei vaihtelua · no change', use: 'st, sk, ts and k, p, t after s or another stop do not change; and the strong grade stays where the syllable is open: ostan, lasken, metsässä' }
  },
  rules: {
    g_when: ['When does the weak grade appear?', 'k, p, t at the start of the last syllable weaken when that syllable becomes closed (ends in a consonant): kauppa → kaupan, kaupassa, kaupat; ottaa → otan. The strong grade stays in the basic form, the partitive and the illative (kauppaa, kauppaan), and in the hän and he forms of type 1 verbs (ottaa, ottavat).', 'Olen kaupassa, menen kauppaan.'],
    g_qual: ['kk, pp, tt → k, p, t', 'A double stop becomes single: kauppa → kaupassa, pankki → pankissa, kirkko → kirkon, ottaa → otan, nukkua → nukun.', 'Olen kaupassa.'],
    g_k0: ['k → Ø, p → v, t → d', 'A single k disappears (joki → joessa, lukea → luen, Turku → Turussa), p becomes v (tupa → tuvassa), t becomes d (katu → kadulla, pöytä → pöydän, lähteä → lähden, Lahti → Lahdessa).', 'Hän seisoo kadulla.'],
    g_assim: ['nk, mp, lt, nt, rt', 'After a nasal or liquid the stop takes its sound: nk → ng (sänky → sängyssä), mp → mm (kampa → kammassa), lt → ll (ilta → illalla), nt → nn (ranta → rannalla, asunto → asunnossa), rt → rr (ymmärtää → ymmärrän).', 'Tulen kotiin illalla.'],
    g_strong: ['Where the strong grade stays', 'The basic form, the partitive and the illative keep the strong grade: lippu, laukkuun, kauppaan; so do the hän and he forms of type 1 verbs: nukkuu, ottavat.', 'Laitoin kirjan laukkuun.'],
    g_none: ['No gradation', 'st, sk, ts and stops after s, h or t do not alternate: ostaa → ostan, laskea → lasken, metsä → metsässä, ikkuna → ikkunan.', 'Lapset leikkivät metsässä.'],
    g_inv: ['Inverse gradation', 'In words whose basic form is already weak (verb types 3, 4 and 6, and nouns in -as, -es, -is, -in), the inflected forms take the strong grade: tavata → tapaan, luvata → lupaan, ajatella → ajattelen, rengas → renkaan, hammas → hampaat.', 'Tapaan sinut huomenna.']
  },
  data: `
nouns|Olen ___.|I’m in the shop.|kauppa||qual|kaupassa;kauppassa;kaupasa;kauppasa||g_qual|Olen|
nouns|Käyn ___ huomenna.|I’ll go to the bank tomorrow.|pankki||qual|pankissa;pankkissa;pangissa;panissa||g_qual|Käyn|
nouns|Odotan ___ edessä.|I’ll wait in front of the church.|kirkko||qual|kirkon;kirkkon;kirgon;kirkoon||g_qual|edessä|
nouns|Tulin juuri ___.|I’ve just come from the bank.|pankki||qual|pankista;pankkista;pangista;pankissa||g_qual|Tulin juuri|
nouns|Hän seisoo ___.|She’s standing in the street.|katu||k0|kadulla;katulla;kaulla;katuulla||g_k0|seisoo|
nouns|Uimme ___.|We swam in the river.|joki||k0|joessa;jokessa;joenssa;jokiessa||g_k0|Uimme|
nouns|Kissa on ___ alla.|The cat is under the table.|pöytä||k0|pöydän;pöytän;pöyän;pöydään||g_k0|alla|
nouns|Asun ___.|I live in Turku.|Turku||k0|Turussa;Turkussa;Turgussa;Turuussa||g_k0|Asun|
nouns|Hän asuu ___.|She lives in Lahti.|Lahti||k0|Lahdessa;Lahtessa;Lahdissa;Lahtissa||g_k0|asuu|
nouns|Lapsi on jo ___.|The child is already in bed.|sänky||assim|sängyssä;sänkyssä;sängissä;sänyssä||g_assim|jo|
nouns|Tulen kotiin ___.|I’ll come home in the evening.|ilta||assim|illalla;iltalla;ilalla;iltaalla||g_assim|Tulen kotiin|
nouns|Asumme uudessa ___.|We live in a new flat.|asunto||assim|asunnossa;asuntossa;asunossa;asuntoossa||g_assim|uudessa|
nouns|Istumme ___.|We’re sitting on the beach.|ranta||assim|rannalla;rantalla;ranalla;rantaalla||g_assim|Istumme|
nouns|Paljonko ___ maksaa?|How much does the ticket cost?|lippu||qual|lippu;lipu;lippua;lipun||g_strong|maksaa|The basic form keeps the strong grade.
nouns|Laitoin kirjan ___.|I put the book in the bag.|laukku||qual|laukkuun;laukuun;laukussa;laukkuu||g_strong|Laitoin kirjan|The illative keeps the strong grade.
nouns|Haluan ostaa uuden ___.|I want to buy a new bed.|sänky||assim|sängyn;sänkyn;sängyyn;sänky||g_assim|uuden|
nouns|Lapset leikkivät ___.|The children are playing in the forest.|metsä||none|metsässä;mesässä;metssä;metsasä||g_none|leikkivät|ts does not change.
nouns|Avasin ___.|I opened the window.|ikkuna||none|ikkunan;ikunan;ikkunnan;ikkunaa||g_none|Avasin|
verbs|Minä ___ tämän.|I’ll take this one.|ottaa||qual|otan;ottan;odan;ottaan||g_qual|tämän|
verbs|Hän ___ hyvin.|He sleeps well.|nukkua||qual|nukkuu;nukuu;nukku;nukkua||g_strong|hyvin|hän keeps the strong grade: nukkuu.
verbs|Minä ___ joka ilta.|I read every evening.|lukea||k0|luen;luken;lugen;luuen||g_k0|joka ilta|
verbs|Me ___ huomenna.|We’ll leave tomorrow.|lähteä||k0|lähdemme;lähtemme;lähemme;lähdämme||g_k0|huomenna|
verbs|Minä ___ kotiin kuudelta.|I go home at six.|lähteä||k0|lähden;lähten;lähen;lähdän||g_k0|kuudelta|
verbs|Me ___ suomea.|We understand Finnish.|ymmärtää||assim|ymmärrämme;ymmärtämme;ymmärämme;ymmärräämme||g_assim|suomea|
verbs|En ___ sinua.|I don’t understand you.|ymmärtää||assim|ymmärrä;ymmärtä;ymmärrän;ymmärtää||g_assim|En|
verbs|Minä ___ uuden takin.|I’ll buy a new coat.|ostaa||none|ostan;osan;ostaan;ossan||g_none|uuden takin|st does not change.
verbs|Minä ___ rahat.|I’ll count the money.|laskea||none|lasken;lassen;laksen;laskeen||g_none|rahat|
verbs|Sinä ___ liian paljon.|You worry too much.|murehtia||k0|murehdit;murehtit;mureit;murehdat||g_k0|liian paljon|
inv|Minä ___ sinut huomenna.|I’ll meet you tomorrow.|tavata||inv|tapaan;tavaan;tapan;tavataan||g_inv|huomenna|
inv|Me ___ auttaa.|We promise to help.|luvata||inv|lupaamme;luvaamme;lupamme;luvatamme||g_inv|auttaa|
inv|Hän ___ paljon.|She thinks a lot.|ajatella||inv|ajattelee;ajatelee;ajattele;ajatteleen||g_inv|paljon|
inv|Vaihdoin ___.|I changed the tyre.|rengas||inv|renkaan;rengaan;renkasen;rengas||g_inv|Vaihdoin|
inv|Pesen ___ aamulla ja illalla.|I brush my teeth in the morning and the evening.|hammas||inv|hampaat;hammaat;hampaata;hammasat||g_inv|aamulla ja illalla|
inv|Minä ___ veteen.|I’ll jump into the water.|hypätä||inv|hyppään;hypään;hyppätään;hypätän||g_inv|veteen|
`
});
