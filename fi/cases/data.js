/* Sijamuodot: genitive, partitive, essive and translative, and personal pronouns in their cases.
   (The place cases have their own line.) Format: see shared/lines.js. The right form is listed first. */
buildLine({
  id: 'fi-cases', step1: 'Which case?', step1Short: 'Case', scoreLabel: 'Cases right',
  kinds: [],
  topics: {
    gen: 'Genetiivi · veljen auto, pöydän päällä',
    part: 'Partitiivi · kahvia, vettä, kaksi miestä',
    esstr: 'Essiivi ja translatiivi · opettajana, suomeksi',
    pron: 'Persoonapronominit · minua, minut, minun'
  },
  levels: { gen: 'A1', part: 'A1', esstr: 'A2', pron: 'A2' },
  subs: {
    esstr: [['ess', 'Essiivi -na: as, when, on Monday', 'ess'], ['trans', 'Translatiivi -ksi: becoming, in a language', 'trans']]
  },
  opts: {
    N: { name: 'Nominatiivi · talo', use: 'the subject, the basic form' },
    G: { name: 'Genetiivi · talon', use: 'whose (veljen auto), before postpositions (pöydän päällä, aseman edessä), the subject of täytyy (minun täytyy)' },
    P: { name: 'Partitiivi · taloa', use: 'some of something (kahvia), after numbers 2+ (kaksi miestä), in negatives (ei ole autoa), with verbs like rakastaa, odottaa, auttaa' },
    E: { name: 'Essiivi · talona', use: 'as, in the role of (opettajana); a state (sairaana, lapsena); days and holidays (maanantaina, jouluna)' },
    T: { name: 'Translatiivi · taloksi', use: 'becoming, change (lääkäriksi, kylmäksi); in a language (suomeksi); for a time (jouluksi)' },
    A: { name: 'Akkusatiivi · minut', use: 'only personal pronouns and kuka: the whole object: minut, sinut, hänet, meidät, teidät, heidät, kenet' }
  },
  rules: {
    gen: ['The genitive: -n', 'Add -n to the stem, which often has the weak grade: veli → veljen, pöytä → pöydän, katu → kadun, huone → huoneen, mies → miehen, meri → meren. Used for possession and before postpositions (päällä, edessä, lähellä, kanssa).', 'Kirja on pöydän päällä.'],
    part: ['The partitive: -a, -ta, -tta', '-a / -ä after a short vowel (kahvia, maitoa); -ta / -tä after a long vowel or a consonant (teetä, maata, olutta, miestä); -tta / -ttä for words in -e (huonetta). Watch: vesi → vettä, kieli → kieltä, nainen → naista. Used for “some”, after numbers from 2, after a negative, and with some verbs.', 'Haluatko vettä?'],
    ess: ['The essive: -na / -nä', 'as, in the role of, in a state, and for days and festivals: opettajana, lapsena, sairaana, maanantaina, jouluna.', 'Työskentelen opettajana.'],
    trans: ['The translative: -ksi', 'becoming or changing into (lääkäriksi, kylmäksi), in a language (suomeksi), and for a time or occasion (jouluksi).', 'Mitä tämä on suomeksi?'],
    pron: ['Personal pronouns in the cases', 'minä: minun, minua, minut; sinä: sinun, sinua, sinut; hän: hänen, häntä, hänet; me: meidän, meitä, meidät; te: teidän, teitä, teidät; he: heidän, heitä, heidät. The -t accusative is used for a whole object (Näin hänet); the partitive with verbs like rakastaa, odottaa, auttaa, muistaa.', 'Rakastan sinua.']
  },
  data: `
gen|Tämä on ___ auto.|This is my brother’s car.|veli|N;G;P;E|G|veljen;veli;veljeä;veljenä||gen|auto|
gen|___ nimi on Matti.|The man’s name is Matti.|mies|N;G;P;E|G|Miehen;Mies;Miestä;Miehenä||gen|nimi|
gen|Asun ___ lähellä.|I live near the sea.|meri|N;G;P;E|G|meren;meri;merta;merenä||gen|lähellä|
gen|Puhuin ___ kanssa.|I talked with the teacher.|opettaja|N;G;P;E|G|opettajan;opettaja;opettajaa;opettajana||gen|kanssa|
gen|Kirja on ___ päällä.|The book is on the table.|pöytä|N;G;P;E|G|pöydän;pöytä;pöytää;pöydänä||gen|päällä|t → d in the weak grade: pöydän.
gen|Mikä tämän ___ nimi on?|What’s the name of this street?|katu|N;G;P;E|G|kadun;katu;katua;katuna||gen|nimi on|
gen|Odotan sinua ___ edessä.|I’ll wait for you in front of the station.|asema|N;G;P;E|G|aseman;asema;asemaa;asemana||gen|edessä|
gen|Tässä on ___ avain.|Here’s the key to the room.|huone|N;G;P;E|G|huoneen;huone;huonetta;huoneena||gen|avain|
gen|___ pääkaupunki on Helsinki.|The capital of Finland is Helsinki.|Suomi|N;G;P;E|G|Suomen;Suomi;Suomea;Suomena||gen|pääkaupunki|
gen|Tämä on ___ huone.|This is the child’s room.|lapsi|N;G;P;E|G|lapsen;lapsi;lasta;lapsena||gen|huone|
part|Juon ___.|I drink coffee.|kahvi|N;G;P;T|P|kahvia;kahvi;kahvin;kahvita||part|Juon|
part|Haluatko ___?|Would you like some water?|vesi|N;G;P;T|P|vettä;vesi;veden;vesiä||part|Haluatko|vesi → vettä.
part|Onko teillä ___?|Do you have any milk?|maito|N;G;P;T|P|maitoa;maito;maidon;maitta||part|Onko teillä|
part|Minulla ei ole ___.|I don’t have a car.|auto|N;G;P;T|P|autoa;auto;auton;autota||part|ei ole|
part|Täällä ei ole ___.|There’s no room here.|tila|N;G;P;T|P|tilaa;tila;tilan;tilata||part|ei ole|
part|Kaksi ___, kiitos.|Two beers, please.|olut|N;G;P;T|P|olutta;oluta;oluen;olut||part|Kaksi|After a consonant: -ta.
part|Näen kolme ___.|I can see three men.|mies|N;G;P;T|P|miestä;miehtä;miehen;mies||part|kolme|
part|Hän puhuu kahta ___.|She speaks two languages.|kieli|N;G;P;T|P|kieltä;kieliä;kielen;kieltää||part|kahta|
part|Juon aamulla ___.|I drink tea in the morning.|tee|N;G;P;T|P|teetä;teeta;teen;tee||part|aamulla|After a long vowel: -tä, and ä because of the front vowel e.
part|Saanko vähän ___?|May I have a little sugar?|sokeri|N;G;P;T|P|sokeria;sokeri;sokerin;sokerita||part|vähän|
part|Minulla on kaksi ___.|I have two sisters.|sisko|N;G;P;T|P|siskoa;sisko;siskon;siskoja||part|kaksi|
part|Tässä talossa on kymmenen ___.|There are ten rooms in this house.|huone|N;G;P;T|P|huonetta;huonea;huoneen;huoneita||part|kymmenen|Words in -e take -tta: huonetta.
part|Tunnen monta ___.|I know many women.|nainen|N;G;P;T|P|naista;naisenta;naisen;naisia||part|monta|-nen → -sta: nainen → naista.
gen|Mikä on ___ puhelinnumero?|What’s the hotel’s phone number?|hotelli|N;G;P;E|G|hotellin;hotelli;hotellia;hotellina||gen|puhelinnumero|
esstr|Työskentelen ___.|I work as a teacher.|opettaja|E;T;N;G|E|opettajana;opettajaksi;opettaja;opettajan||ess|Työskentelen|
esstr|___ asuin maalla.|As a child I lived in the countryside.|lapsi|E;T;N;G|E|Lapsena;Lapseksi;Lapsi;Lapsen||ess|asuin maalla|
esstr|Tapaamme ___.|We’ll meet on Monday.|maanantai|E;T;N;G|E|maanantaina;maanantaiksi;maanantai;maanantain||ess|Tapaamme|
esstr|Olin ___ hyvin ujo.|I was very shy when I was young.|nuori|E;T;N;G|E|nuorena;nuoreksi;nuori;nuoren||ess|Olin|
esstr|Hän on ollut ___ koko viikon.|He’s been ill all week.|sairas|E;T;N;G|E|sairaana;sairaaksi;sairas;sairaan||ess|on ollut|
esstr|Mitä teette ___?|What are you doing at Christmas?|joulu|E;T;N;G|E|jouluna;jouluksi;joulu;joulun||ess|Mitä teette|
esstr|Hän opiskelee ___.|She’s studying to become a doctor.|lääkäri|E;T;N;G|T|lääkäriksi;lääkärinä;lääkäri;lääkärin||trans|opiskelee|
esstr|Mitä tämä on ___?|What is this in Finnish?|suomi|E;T;N;G|T|suomeksi;suomena;suomi;suomen||trans|Mitä tämä on|
esstr|Sää muuttui ___.|The weather turned cold.|kylmä|E;T;N;G|T|kylmäksi;kylmänä;kylmä;kylmän||trans|muuttui|
esstr|Mitä toivot ___?|What would you like for Christmas?|joulu|E;T;N;G|T|jouluksi;jouluna;joulu;joulun||trans|toivot|
esstr|Hänet valittiin ___.|He was elected chairman.|puheenjohtaja|E;T;N;G|T|puheenjohtajaksi;puheenjohtajana;puheenjohtaja;puheenjohtajan||trans|valittiin|
pron|Rakastan ___.|I love you.|sinä|N;G;P;A|P|sinua;sinut;sinun;sinä||pron|Rakastan|rakastaa always takes the partitive.
pron|Kuka vie ___ asemalle?|Who will take me to the station?|minä|N;G;P;A|A|minut;minua;minun;minä||pron|vie|
pron|Tämä on ___ kirja.|This is his book.|hän|N;G;P;A|G|hänen;hänet;häntä;hän||pron|kirja|
pron|Odotan ___.|I’m waiting for you.|te|N;G;P;A|P|teitä;teidät;teidän;te||pron|Odotan|odottaa takes the partitive.
pron|Näin ___ eilen kaupungilla.|I saw them in town yesterday.|he|N;G;P;A|A|heidät;heitä;heidän;he||pron|Näin|
pron|Kutsuin ___ juhliin.|I invited her to the party.|hän|N;G;P;A|A|hänet;häntä;hänen;hän||pron|Kutsuin|
pron|Muistatko ___?|Do you remember us?|me|N;G;P;A|P|meitä;meidät;meidän;me||pron|Muistatko|
pron|___ täytyy lähteä.|We have to leave.|me|N;G;P;A|G|Meidän;Meitä;Meidät;Me||pron|täytyy|täytyy takes a genitive subject.
pron|Autan ___ mielelläni.|I’ll gladly help you.|sinä|N;G;P;A|P|sinua;sinut;sinun;sinä||pron|Autan|
`
});
