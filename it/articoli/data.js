/* Articoli e nomi: definite and indefinite articles, plural articles, and the gender of tricky nouns.
   Format: see shared/lines.js. When the forms follow the choices one by one, leave “form answer” empty. */
buildLine({
  id: 'it-art', step1: 'Which article?', step1Short: 'Article', scoreLabel: 'Articles right', autoParallel: true, labels: true,
  kinds: ['il', 'lo', 'l', 'la'],
  topics: {
    def: 'Articolo determinativo · il, lo, l’, la',
    plur: 'Articolo plurale · i, gli, le',
    indef: 'Articolo indeterminativo · un, uno, una, un’',
    gen: 'Genere e plurale · Tricky genders and plurals'
  },
  levels: { def: 'A1', plur: 'A1', indef: 'A1', gen: 'A2' },
  opts: {
    il: { name: 'il · il', use: 'masculine singular before most consonants: il libro, il treno' },
    lo: { name: 'lo · lo', use: 'masculine singular before s + consonant, z, gn, ps, y and x: lo studente, lo zaino, lo psicologo' },
    l: { name: 'l’ · l’', use: 'singular before a vowel, masculine or feminine: l’amico, l’acqua' },
    la: { name: 'la · la', use: 'feminine singular before a consonant: la casa, la chiave' },
    i: { name: 'i · i', use: 'masculine plural of il: il libro → i libri' },
    gli: { name: 'gli · gli', use: 'masculine plural of lo and l’: gli studenti, gli amici, gli zii' },
    le: { name: 'le · le', use: 'every feminine plural: le case, le amiche' },
    un: { name: 'un · un', use: 'masculine before a consonant or a vowel (no apostrophe): un libro, un amico' },
    uno: { name: 'uno · uno', use: 'masculine before s + consonant, z, gn, ps, y: uno studente, uno zaino' },
    una: { name: 'una · una', use: 'feminine before a consonant: una casa' },
    un2: { name: 'un’ · un’', use: 'feminine before a vowel: un’amica, un’idea' }
  },
  rules: {
    art_il: ['il: masculine, most consonants', 'Masculine singular nouns starting with an ordinary consonant take il: il libro, il giornale, il negozio.', 'Il negozio è aperto.'],
    art_lo: ['lo: s + consonant, z, gn, ps, y', 'Masculine nouns starting with s + another consonant, z, gn, ps, x or y take lo (and uno, gli): lo studente, lo zaino, lo psicologo, lo yogurt.', 'Lo zaino è pesante.'],
    art_l: ['l’ before a vowel', 'Before a vowel, lo and la both become l’: l’amico, l’orologio, l’acqua, l’amica. In the plural they come back: gli amici, le amiche.', 'L’acqua è fredda.'],
    art_la: ['la: feminine', 'Feminine singular nouns starting with a consonant take la: la casa, la finestra, la lezione.', 'Chiudi la finestra.'],
    art_i: ['i: plural of il', 'The plural of il is i: il libro → i libri, il bicchiere → i bicchieri.', 'I libri sono sul tavolo.'],
    art_gli: ['gli: plural of lo and l’', 'The plural of lo and of masculine l’ is gli: gli studenti, gli zii, gli amici, gli uomini, gli spaghetti.', 'Gli amici sono in giardino.'],
    art_le: ['le: every feminine plural', 'Feminine plurals always take le, whatever the first letter: le case, le amiche, le chiavi.', 'Le banche sono chiuse.'],
    art_un: ['un: masculine, even before a vowel', 'Masculine nouns take un, also before a vowel, and never an apostrophe: un libro, un amico, un appartamento.', 'Ho un amico a Milano.'],
    art_uno: ['uno: like lo', 'uno goes where lo goes: before s + consonant, z, gn, ps, y: uno studente, uno zaino, uno psicologo.', 'C’è uno studente nuovo.'],
    art_una: ['una: feminine before a consonant', 'Feminine nouns starting with a consonant take una: una birra, una pizza.', 'Vorrei una birra.'],
    art_un2: ['un’: feminine before a vowel', 'Before a vowel, una becomes un’ with an apostrophe: un’amica, un’idea. The apostrophe shows it is feminine.', 'Ho un’idea.'],
    gen_ma: ['Nouns in -ma are often masculine', 'Many nouns from Greek in -ma are masculine: il problema, il programma, il tema, il sistema, il clima. Their plural is in -i: i problemi.', 'Il problema è difficile.'],
    gen_o_f: ['Feminine nouns in -o', 'A few feminine nouns end in -o: la mano (le mani), la radio, la foto, la moto, l’auto (the last four are short forms and don’t change in the plural).', 'Ascolto la radio.'],
    gen_e: ['Nouns in -e can be either gender', 'Nouns in -e are masculine or feminine; learn each with its article: il latte, il pane, il fiore; la notte, la chiave, la lezione. All make their plural in -i.', 'Il latte è caldo. La notte è lunga.'],
    gen_irr: ['Irregular plurals: -a in the plural', 'Some masculine nouns become feminine in the plural, ending in -a: l’uovo → le uova, il braccio → le braccia, il dito → le dita, il paio → le paia.', 'Ho comprato le uova.'],
    gen_acc: ['Nouns that don’t change', 'Nouns ending in an accented vowel, a consonant or short forms stay the same in the plural; only the article changes: la città → le città, il caffè → i caffè, il bar → i bar, la foto → le foto.', 'Le città italiane sono belle.']
  },
  data: `
def|Dov’è ___ di Marco?|Where is Marco’s backpack?|zaino|il;lo;l;la|lo|il zaino;lo zaino;l’zaino;la zaino||art_lo|Dov’è|
def|___ è aperto fino alle otto.|The shop is open until eight.|negozio|il;lo;l;la|il|Il negozio;Lo negozio;L’negozio;La negozio||art_il|aperto|
def|Ho dimenticato ___ a casa.|I left the umbrella at home.|ombrello|il;lo;l;la|l|il ombrello;lo ombrello;l’ombrello;la ombrello||art_l|dimenticato|
def|___ è molto simpatico.|The student is very nice.|studente|il;lo;l;la|lo|Il studente;Lo studente;L’studente;La studente||art_lo|simpatico|
def|___ è fredda.|The water is cold.|acqua|il;lo;l;la|l|Il acqua;Lo acqua;L’acqua;La acqua||art_l|fredda|Feminine, but before a vowel la becomes l’.
def|Mi passi ___, per favore?|Could you pass me the sugar?|zucchero|il;lo;l;la|lo|il zucchero;lo zucchero;l’zucchero;la zucchero||art_lo|passi|
def|___ è piena di gente.|The square is full of people.|piazza|il;lo;l;la|la|Il piazza;Lo piazza;L’piazza;La piazza||art_la|piena|
def|___ comincia alle nove.|The lesson starts at nine.|lezione|il;lo;l;la|la|Il lezione;Lo lezione;L’lezione;La lezione||art_la|comincia|Nouns in -ione are feminine.
def|Chiudi ___, per favore.|Close the window, please.|finestra|il;lo;l;la|la|il finestra;lo finestra;l’finestra;la finestra||art_la|Chiudi|
def|___ di mio fratello è medico.|My brother’s friend is a doctor.|amico|il;lo;l;la|l|Il amico;Lo amico;L’amico;La amico||art_l|di mio fratello|
def|___ costa troppo.|The psychologist costs too much.|psicologo|il;lo;l;la|lo|Il psicologo;Lo psicologo;L’psicologo;La psicologo||art_lo|costa|ps- takes lo.|A2
def|Leggo ___ ogni mattina.|I read the newspaper every morning.|giornale|il;lo;l;la|il|il giornale;lo giornale;l’giornale;la giornale||art_il|Leggo|
def|___ è sul tavolo.|The yogurt is on the table.|yogurt|il;lo;l;la|lo|Il yogurt;Lo yogurt;L’yogurt;La yogurt||art_lo|sul tavolo||B1
def|Ho perso ___.|I’ve lost my watch (the watch).|orologio|il;lo;l;la|l|il orologio;lo orologio;l’orologio;la orologio||art_l|perso|
plur|___ sono sul tavolo.|The books are on the table.|libri|i;gli;le|i|I libri;Gli libri;Le libri||art_i|sono|
plur|___ arrivano domani.|My aunt and uncle arrive tomorrow (the uncles).|zii|i;gli;le|gli|I zii;Gli zii;Le zii||art_gli|arrivano|z- takes lo, so the plural is gli.
plur|___ sono in giardino.|The friends are in the garden.|amici|i;gli;le|gli|I amici;Gli amici;Le amici||art_gli|in giardino|
plur|___ sono chiuse la domenica.|The banks are closed on Sundays.|banche|i;gli;le|le|I banche;Gli banche;Le banche||art_le|chiuse|
plur|Dove sono ___?|Where are the keys?|chiavi|i;gli;le|le|i chiavi;gli chiavi;le chiavi||art_le|Dove sono|chiave is feminine: la chiave, le chiavi.
plur|___ sono pronti.|The spaghetti are ready.|spaghetti|i;gli;le|gli|I spaghetti;Gli spaghetti;Le spaghetti||art_gli|pronti|
plur|___ di questa scuola sono bravissimi.|The students at this school are excellent.|studenti|i;gli;le|gli|I studenti;Gli studenti;Le studenti||art_gli|di questa scuola|
plur|Ho comprato ___ per la festa.|I bought the glasses for the party.|bicchieri|i;gli;le|i|i bicchieri;gli bicchieri;le bicchieri||art_i|comprato|
plur|___ sono stanchi.|The men are tired.|uomini|i;gli;le|gli|I uomini;Gli uomini;Le uomini||art_gli|stanchi|l’uomo → gli uomini (an irregular plural).|A2
plur|___ sono pronti.|The documents are ready.|documenti|i;gli;le|i|I documenti;Gli documenti;Le documenti||art_i|pronti|
plur|___ sono chiusi il sabato.|The offices are closed on Saturdays.|uffici|i;gli;le|gli|I uffici;Gli uffici;Le uffici||art_gli|chiusi|
plur|___ sono molto care.|The houses are very expensive.|case|i;gli;le|le|I case;Gli case;Le case||art_le|care|
indef|Vorrei ___.|I’d like a coffee.|caffè|un;uno;una;un2|un|un caffè;uno caffè;una caffè;un’caffè||art_un|Vorrei|
indef|C’è ___ nuovo in classe.|There’s a new student in the class.|studente|un;uno;una;un2|uno|un studente;uno studente;una studente;un’studente||art_uno|C’è|
indef|Ho ___ a Milano.|I have a (female) friend in Milan.|amica|un;uno;una;un2|un2|un amica;uno amica;una amica;un’amica||art_un2|Ho|
indef|Marco ha ___ in Francia.|Marco has a (male) friend in France.|amico|un;uno;una;un2|un|un amico;uno amico;una amico;un’amico||art_un|Marco ha|Masculine: un, never un’.
indef|Vorrei ___ media.|I’d like a medium beer.|birra|un;uno;una;un2|una|un birra;uno birra;una birra;un’birra||art_una|Vorrei|
indef|Abbiamo comprato ___ nuovo.|We bought a new backpack.|zaino|un;uno;una;un2|uno|un zaino;uno zaino;una zaino;un’zaino||art_uno|comprato|
indef|Cerco ___ in centro.|I’m looking for a flat in the centre.|appartamento|un;uno;una;un2|un|un appartamento;uno appartamento;una appartamento;un’appartamento||art_un|Cerco|
indef|Ho ___!|I’ve got an idea!|idea|un;uno;una;un2|un2|un idea;uno idea;una idea;un’idea||art_un2|Ho|
indef|Prendo ___ margherita.|I’ll have a margherita pizza.|pizza|un;uno;una;un2|una|un pizza;uno pizza;una pizza;un’pizza||art_una|Prendo|
indef|È ___ molto bravo.|He’s a very good psychologist.|psicologo|un;uno;una;un2|uno|un psicologo;uno psicologo;una psicologo;un’psicologo||art_uno|molto bravo||A2
indef|Ho visto ___ strano in giardino.|I saw a strange bird in the garden.|uccello|un;uno;una;un2|un|un uccello;uno uccello;una uccello;un’uccello||art_un|visto|
indef|Mi serve ___.|I need an umbrella.|ombrello|un;uno;una;un2|un|un ombrello;uno ombrello;una ombrello;un’ombrello||art_un|Mi serve|
gen|___ è difficile.|The problem is difficult.|problema|il;la|il|Il problema;La problema||gen_ma|difficile|
gen|Dammi ___.|Give me your hand.|mano|il;la|la|il mano;la mano||gen_o_f|Dammi|
gen|___ di questo film è bellissimo.|The theme of this film is beautiful.|tema|il;la|il|Il tema;La tema||gen_ma|bellissimo|
gen|Ascolto ___ ogni mattina.|I listen to the radio every morning.|radio|il;la|la|il radio;la radio||gen_o_f|Ascolto|
gen|___ è caldo.|The milk is hot.|latte|il;la|il|Il latte;La latte||gen_e|caldo|
gen|___ è stata lunga.|The night was long.|notte|il;la|la|Il notte;La notte||gen_e|lunga|
gen|Ho perso ___ di casa.|I’ve lost the house key.|chiave|il;la|la|il chiave;la chiave||gen_e|perso|
gen|___ di stasera è interessante.|Tonight’s programme is interesting.|programma|il;la|il|Il programma;La programma||gen_ma|interessante|
gen|Ho comprato ___ al mercato.|I bought the eggs at the market.|uovo, plural|i;gli;le|le|i uovi;gli uovi;le uova||gen_irr|comprato|l’uovo → le uova: feminine in the plural.|B1
gen|Mi fanno male ___.|My arms hurt.|braccio, plural|i;gli;le|le|i bracci;gli bracci;le braccia||gen_irr|fanno male||B1
gen|___ italiane sono bellissime.|Italian cities are beautiful.|città, plural|i;gli;le|le|I città;Gli città;Le città||gen_acc|italiane|An accented final vowel: the noun doesn’t change.
gen|In questa via ci sono tre ___.|There are three cafés in this street.|bar, plural|i;gli;le|i|bar;bari;bars|bar|gen_acc|tre|bar ends in a consonant: i bar.|A2
`
});
