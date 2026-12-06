/* Einige, welche, einer: words for “some”, “any”, “one” and “a few”.
   Format: see shared/lines.js. Each item lists its own choices and four forms; “form answer” names the right one. */
buildLine({
  id: 'de-indef', step1: 'Which word?', step1Short: 'Word', scoreLabel: 'Words right',
  kinds: ['welch', 'einig', 'einer'],
  topics: {
    welche: 'welche oder einige · Ja, ich habe welche',
    einer: 'einer, eins, keiner · Hast du einen?',
    menge: 'ein paar, mehrere, manche, einige',
    irgend: 'irgendein, irgendwelche, etwas, jemand'
  },
  levels: { welche: 'B1', einer: 'A2', menge: 'B1', irgend: 'B1' },
  subs: {
    welche: [['welche', 'Ja, ich habe welche', 'w_welche w_pron'], ['einige', 'Einige Studenten …', 'w_einige']]
  },
  opts: {
    welch: { name: 'welche, welches, welchen · some, any (on its own)', use: 'stands for a noun that would have no article: a plural (Äpfel, Fragen) or something uncountable (Geld, Milch, Kaffee). Ending like der/die/das: welche (plural, feminine), welches (neuter), welchen (masculine accusative)' },
    pron: { name: 'sie, ihn, es · them, it', use: 'stands for a particular noun, one with der, die, das, mein …: Wo sind die Briefmarken? Hast du sie?' },
    einig: { name: 'einige · some, a few (a limited number)', use: 'with a plural noun or on its own: a certain number, not many, not all. Einige Gäste sind schon da. With an uncountable noun: quite a bit (einige Zeit, einiges an Erfahrung)' },
    einer: { name: 'einer, eine, eins · one', use: 'stands for a noun that would have ein / eine: einer (m), eine (f), eins (n), einen (m acc), einem (dat). Hast du einen Stift? – Ja, ich habe einen' },
    keiner: { name: 'keiner, keine, keins · none, not one', use: 'the negative of einer and welche: keinen (m acc), keine (f, plural), keins (n). Nein, ich habe keinen' },
    paar: { name: 'ein paar · a few, a couple of', use: 'everyday “a few”: small p, never any ending, ein paar Tage, mit ein paar Freunden' },
    paarN: { name: 'ein Paar · a pair', use: 'capital P, a noun: ein Paar Schuhe, zwei Paar Socken' },
    mehrer: { name: 'mehrere · several', use: 'more than two, often more than expected: mehrere Male, mit mehreren Kollegen' },
    manch: { name: 'manche · some (and not others)', use: 'part of a group, in contrast to the rest; often in general statements: Manche Leute mögen keinen Käse' },
    irgend: { name: 'irgendein, irgendwelche · any (at all), some … or other', use: 'it doesn’t matter which, or I don’t know which: irgendein Buch, irgendeinen Grund, irgendwelche Fragen' },
    etwas: { name: 'etwas, nichts · something, nothing', use: 'etwas = something; with an uncountable noun, a little (etwas Zucker); etwas Neues = something new. Negative: nichts' },
    jemand: { name: 'jemand, niemand · somebody, nobody', use: 'people: jemand, niemand; accusative jemanden, niemanden; dative jemandem, niemandem' }
  },
  rules: {
    w_welche: ['welche: “some, any” standing on its own', 'When the noun would have no article (a plural like Äpfel or something uncountable like Geld, Milch, Kaffee), the word that replaces it is welch- with the ending of der/die/das: welche (plural and feminine: Milch), welches (neuter: Geld), welcher / welchen (masculine: Kaffee). It is English “some” or “any” used without a noun.', 'Hast du Äpfel? – Ja, ich habe welche. Brauchst du Geld? – Ich habe noch welches.'],
    w_pron: ['A particular noun: sie, ihn, es', 'If the noun has der, die, das, mein, dein …, it is a particular thing, and you replace it with a personal pronoun: Wo sind die Briefmarken? – Ich habe sie. Without an article it is “some”: Hast du Briefmarken? – Ja, ich habe welche.', 'Wo ist der Kaffee? – Ich habe ihn.'],
    w_einige: ['einige: “some, a few” with a noun', 'einige says “a certain number, not many and not all”. It goes before a plural noun (einige Studenten, nach einigen Minuten) or stands for one (einige von uns). welche can’t go before a noun in this sense: welche Studenten means “which students”. With an uncountable noun, einige / einiges means “quite a bit”: nach einiger Zeit, Das hat einiges gekostet.', 'Einige Gäste sind schon gegangen.'],
    e_einer: ['einer, eine, eins: “one” on its own', 'When the noun would have ein / eine (one countable thing), the pronoun is einer (m), eine (f), eins (n), with the endings of der/die/das: einen (m accusative), einem (dative). Ich brauche einen Stift. Hast du einen? Ein Taxi? Da kommt eins.', 'Hast du einen Stift? – Ja, ich habe einen.'],
    e_keiner: ['keiner, keine, keins: “none, not one”', 'The negative works the same: keiner (m), keine (f and plural), keins (n), keinen (m accusative). It is the negative of both einer and welche: Hast du einen Stift? – Nein, ich habe keinen. Hast du Kinder? – Nein, ich habe keine.', 'Nein, ich habe keinen.'],
    m_paar: ['ein paar and ein Paar', 'ein paar (small p) means “a few, a couple of”, is fixed and never takes an ending: ein paar Tage, mit ein paar Freunden. ein Paar (capital P) is a noun, “a pair”: ein Paar Schuhe.', 'Ich bleibe ein paar Tage.'],
    m_mehrere: ['mehrere: “several”', 'mehrere stresses that it is more than one or two, often more than you’d expect. It takes the endings of a plural adjective with no article: mehrere Leute, mit mehreren Leuten.', 'Ich habe es mehrere Male versucht.'],
    m_manche: ['manche: “some, but not others”', 'manche picks out part of a group in contrast to the rest, often in general statements: Manche Leute mögen keinen Knoblauch. einige just counts a few: Einige Leute sind schon da.', 'In manchen Fällen geht es nicht.'],
    i_irgend: ['irgendein, irgendwelche: “any at all, some … or other”', 'irgend- says it doesn’t matter which, or you don’t know which: Hast du irgendwelche Fragen? Irgendein Mann hat angerufen. irgendein takes the endings of ein (irgendeinen, irgendeinem); the plural is irgendwelche. Standing alone: irgendeiner, irgendwas, irgendwer.', 'Gib mir irgendein Buch, egal welches.'],
    i_etwas: ['etwas and nichts', 'etwas = something (in speech often was), nichts = nothing. With an uncountable noun, etwas means “a little”: etwas Zucker. With an adjective, the adjective becomes a noun with -es: etwas Neues, nichts Besonderes.', 'Ich habe etwas gehört. Gibt es etwas Neues?'],
    i_jemand: ['jemand and niemand', 'jemand = somebody, anybody; niemand = nobody. In careful German they take endings: jemanden, niemanden (accusative), jemandem, niemandem (dative). In speech the endings are often dropped.', 'Ist jemand da? Ich habe niemanden gesehen.']
  },
  fnote: q => `${q.hint ? q.hint + ' → ' : ''}${q.forms[q.a2]}.`,
  data: `
welche|Hast du noch Äpfel? – Ja, ich habe noch ___.|Have you got any apples left? – Yes, I’ve still got some.|Äpfel (no article)|welch;pron;einer|welch|welche;sie;eine;welches|welche|w_welche|Äpfel|A plural with no article: welche.
welche|Ich brauche Briefmarken. Hast du ___?|I need stamps. Have you got any?|Briefmarken (no article)|welch;pron;einer|welch|welche;sie;eine;welches|welche|w_welche|Briefmarken|
welche|Wo sind die Briefmarken? Hast du ___?|Where are the stamps? Have you got them?|die Briefmarken|welch;pron;einer|pron|sie;welche;eine;es|sie|w_pron|die Briefmarken|die Briefmarken are particular stamps: sie.
welche|Brauchst du Geld? – Nein danke, ich habe noch ___.|Do you need money? – No thanks, I’ve still got some.|Geld (das, no article)|welch;pron;einer|welch|welches;es;eins;welche|welches|w_welche|Geld|Geld is neuter and uncountable: welches.
welche|Ist noch Kaffee da? – Ja, ich habe gerade ___ gekocht.|Is there any coffee left? – Yes, I’ve just made some.|Kaffee (der, no article)|welch;pron;einer|welch|welchen;ihn;welches;welche|welchen|w_welche|Kaffee|Kaffee is masculine and kochen needs the accusative: welchen.
welche|Wo ist mein Kaffee? – Ich glaube, dein Bruder hat ___ getrunken.|Where’s my coffee? – I think your brother drank it.|mein Kaffee|welch;pron;einer|pron|ihn;welchen;einen;es|ihn|w_pron|mein Kaffee|mein Kaffee is a particular coffee: ihn.
welche|Wir haben keine Milch mehr. – Doch, im Kühlschrank ist noch ___.|We’re out of milk. – No, there’s still some in the fridge.|Milch (die, no article)|welch;pron;einer|welch|welche;sie;eine;welches|welche|w_welche|Milch|Milch is feminine: welche.
welche|Ich habe Kuchen gebacken. Möchtest du ___?|I’ve baked some cake. Would you like some?|Kuchen (der, no article)|welch;pron;einer|welch|welchen;ihn;welches;welche|welchen|w_welche|Kuchen|
welche|Gibt es hier in der Nähe Restaurants? – Ja, in der Altstadt gibt es ___.|Are there any restaurants near here? – Yes, there are some in the old town.|Restaurants (no article)|welch;pron;einer|welch|welche;sie;eins;welches|welche|w_welche|Restaurants|
welche|Hast du Kinder? – Nein, ich habe ___.|Have you got children? – No, I haven’t got any.|Kinder (no article)|keiner;welch;pron|keiner|keine;welche;sie;keins|keine|e_keiner|Kinder|The negative of welche is keine.|A2
welche|___ Studenten haben die Prüfung nicht bestanden.|Some students didn’t pass the exam.|some|einig;welch;einer|einig|Einige;Welche;Eine;Einiges|Einige|w_einige|Studenten|Before a noun: einige. Welche Studenten …? would be the question “which students?”.
welche|Ich habe ___ Fragen zu dem Vertrag.|I have a few questions about the contract.|a few|einig;welch;einer|einig|einige;welche;eine;einiges|einige|w_einige|Fragen|
welche|___ von uns kommen später.|Some of us are coming later.|von uns|einig;welch;einer|einig|Einige;Welche;Einiges;Eins|Einige|w_einige|von uns|
welche|Nach ___ Zeit kam er zurück.|After some time he came back.|some|einig;welch;einer|einig|einiger;welcher;einigen;welche|einiger|w_einige|Nach|With an uncountable noun einige means “some, quite a bit”: nach einiger Zeit (dative).|B2
welche|Das hat ___ gekostet!|That cost quite a bit!|(a lot of money)|einig;welch;einer|einig|einiges;welches;eins;einige|einiges|w_einige|gekostet|einiges on its own = quite a lot.|B2
einer|Ich brauche einen Stift. Hast du ___?|I need a pen. Have you got one?|ein Stift (der)|einer;welch;pron|einer|einen;welchen;ihn;einer|einen|e_einer|einen Stift|Masculine accusative: einen.
einer|Ein Taxi? Da vorne steht ___.|A taxi? There’s one over there.|ein Taxi (das)|einer;welch;pron|einer|eins;einer;es;welches|eins|e_einer|Ein Taxi|Neuter: eins (or eines).
einer|Ich suche eine Apotheke. Gibt es hier ___?|I’m looking for a chemist’s. Is there one here?|eine Apotheke (die)|einer;welch;pron|einer|eine;einer;sie;eins|eine|e_einer|eine Apotheke|
einer|Wir haben neue Stühle bekommen, aber ___ ist kaputt.|We got new chairs, but one is broken.|ein Stuhl (der)|einer;welch;pron|einer|einer;eins;eine;einen|einer|e_einer|Stühle|Masculine nominative: einer.
einer|Hier sind drei Bücher. ___ davon kannst du behalten.|Here are three books. You can keep one of them.|ein Buch (das)|einer;welch;pron|einer|Eins;Einer;Eine;Welches|Eins|e_einer|Bücher|
einer|Ich habe mit ___ der Lehrer gesprochen.|I spoke to one of the teachers.|einer der Lehrer|einer;welch;pron|einer|einem;einen;einer;eins|einem|e_einer|mit|mit + dative, masculine: einem.|B1
einer|Kennst du einen guten Zahnarzt? – Ja, ich kenne ___.|Do you know a good dentist? – Yes, I know one.|ein Zahnarzt (der)|einer;welch;pron|einer|einen;einer;ihn;welchen|einen|e_einer|einen guten Zahnarzt|
einer|Das Kleid ist schön. So ___ möchte ich auch.|That dress is lovely. I’d like one like that too.|ein Kleid (das)|einer;welch;pron|einer|eins;einen;eine;es|eins|e_einer|Das Kleid|so eins = one like that.|B1
einer|Hast du ein Handy? – Nein, ich habe ___.|Have you got a mobile? – No, I haven’t.|ein Handy (das)|keiner;einer;welch|keiner|keins;keine;keinen;keiner|keins|e_keiner|ein Handy|Neuter: keins.
einer|Hast du einen Regenschirm dabei? – Nein, ich habe ___ dabei.|Have you got an umbrella with you? – No, I haven’t.|ein Regenschirm (der)|keiner;einer;welch|keiner|keinen;keiner;keins;welchen|keinen|e_keiner|einen Regenschirm|Masculine accusative: keinen.
einer|Ich wollte Milch kaufen, aber es gab ___ mehr.|I wanted to buy milk, but there wasn’t any left.|Milch (die)|keiner;welch;einer|keiner|keine;keins;welche;keinen|keine|e_keiner|Milch|
einer|Hat ___ von euch ein Ladekabel?|Has one of you got a charger?|einer von euch|einer;welch;pron|einer|einer;eins;einen;welcher|einer|e_einer|von euch|
menge|Ich bleibe nur ___ Tage in Berlin.|I’m only staying in Berlin for a couple of days.|a few|paar;paarN;einer|paar|ein paar;ein Paar;ein paare;eine paar|ein paar|m_paar|Tage||A2
menge|Ich habe mir ___ neue Schuhe gekauft.|I bought myself a pair of new shoes.|a pair|paarN;paar;einer|paarN|ein Paar;ein paar;einen Paar;eine Paar|ein Paar|m_paar|Schuhe|
menge|Wir waren mit ___ Freunden im Kino.|We went to the cinema with a few friends.|a few|paar;einig;einer|paar|ein paar;ein paaren;ein Paar;einem paar|ein paar|m_paar|Freunden|ein paar never takes an ending, even after mit.
menge|Ich muss noch ___ Sachen erledigen.|I still have a couple of things to do.|a few|paar;paarN;einer|paar|ein paar;ein Paar;ein paaren;eine paar|ein paar|m_paar|Sachen||A2
menge|Er hat es ___ Male versucht.|He tried it several times.|several|mehrer;manch;welch|mehrer|mehrere;mehreren;mehreres;welche|mehrere|m_mehrere|Male|
menge|Sie hat mit ___ Kollegen darüber gesprochen.|She talked about it with several colleagues.|several|mehrer;manch;welch|mehrer|mehreren;mehrere;mehrer;mehreres|mehreren|m_mehrere|mit|mit + dative plural: mehreren.
menge|___ Leute mögen keinen Knoblauch.|Some people don’t like garlic.|some (but not others)|manch;welch;einer|manch|Manche;Welche;Mancher;Manchen|Manche|m_manche|Leute|
menge|In ___ Fällen ist eine Ausnahme möglich.|In some cases an exception is possible.|some (but not others)|manch;welch;einer|manch|manchen;manche;mancher;welchen|manchen|m_manche|Fällen|in + dative plural: manchen. In einigen Fällen is also fine.
menge|Nach ___ Minuten kam endlich der Bus.|After a few minutes the bus finally came.|a few|einig;welch;einer|einig|einigen;einige;einiger;welchen|einigen|w_einige|Minuten|nach + dative plural: einigen.
menge|Ich habe schon ___ Erfahrung mit Kindern.|I already have quite a bit of experience with children.|quite a bit|einig;welch;etwas|einig|einige;einiges;einigen;welche|einige|w_einige|Erfahrung|Erfahrung is feminine and uncountable here: einige Erfahrung = a fair amount of experience.|B2
menge|Das Hotel ist schön, hat aber ___ Nachteile.|The hotel is nice but has a few drawbacks.|a few|einig;welch;einer|einig|einige;welche;einiges;eins|einige|w_einige|Nachteile|
irgend|Hast du noch ___ Fragen?|Have you got any questions at all?|any at all|irgend;welch;etwas|irgend|irgendwelche;welche;irgendeine;irgendwas|irgendwelche|i_irgend|Fragen|Before a noun, welche means “which”: welche Fragen? = which questions?
irgend|___ Mann hat für dich angerufen.|Some man or other called for you.|some … or other|irgend;welch;etwas|irgend|Irgendein;Irgendeiner;Welcher;Irgendeinen|Irgendein|i_irgend|Mann|
irgend|Gib mir einfach ___ Buch, egal welches.|Just give me any book, it doesn’t matter which.|any at all|irgend;welch;etwas|irgend|irgendein;irgendeins;irgendeinen;irgendwelche|irgendein|i_irgend|Buch|
irgend|Er findet immer ___ Ausrede.|He always finds some excuse or other.|some … or other|irgend;welch;etwas|irgend|irgendeine;irgendein;irgendeinen;irgendwelche|irgendeine|i_irgend|Ausrede|
irgend|Hast du ___ Ahnung, wo er ist?|Have you got any idea where he is?|any at all|irgend;welch;etwas|irgend|irgendeine;irgendwelche;welche;irgendein|irgendeine|i_irgend|Ahnung|
irgend|Ich habe ___ gehört.|I heard something.|something|etwas;jemand;welch|etwas|etwas;jemand;welches;irgendein|etwas|i_etwas|gehört||A2
irgend|Möchtest du ___ trinken?|Would you like something to drink?|something|etwas;welch;jemand|etwas|etwas;welches;jemand;irgendein|etwas|i_etwas|trinken||A1
irgend|Gibt es ___ Neues?|Is there any news? (anything new)|something|etwas;welch;einig|etwas|etwas;welches;einiges;eins|etwas|i_etwas|Neues|
irgend|Ich nehme ___ Zucker in den Tee.|I take a little sugar in my tea.|a little|etwas;welch;einer|etwas|etwas;welchen;einen;einigen|etwas|i_etwas|Zucker|
irgend|Hat ___ meinen Schlüssel gesehen?|Has anybody seen my key?|somebody|jemand;etwas;welch|jemand|jemand;etwas;welcher;jemanden|jemand|i_jemand|meinen Schlüssel||A2
irgend|Ich habe es ___ erzählt.|I didn’t tell anyone.|nobody|jemand;etwas;keiner|jemand|niemandem;niemanden;nichts;keins|niemandem|i_jemand|erzählt|erzählen + dative: niemandem.
welche|Ich habe keine Eier mehr. Hast du ___?|I’ve run out of eggs. Have you got any?|Eier (no article)|welch;pron;einer|welch|welche;sie;eins;welches|welche|w_welche|Eier|
welche|Wo sind meine Schlüssel? Hast du ___ gesehen?|Where are my keys? Have you seen them?|meine Schlüssel|welch;pron;einer|pron|sie;welche;einen;es|sie|w_pron|meine Schlüssel|meine Schlüssel are particular keys: sie.
welche|Möchtest du Tee? – Nein danke, ich habe schon ___.|Would you like some tea? – No thanks, I’ve already got some.|Tee (der, no article)|welch;pron;einer|welch|welchen;ihn;welches;welche|welchen|w_welche|Tee|Tee is masculine and haben needs the accusative: welchen.
welche|Brauchst du Butter? – Nein, wir haben noch ___.|Do you need butter? – No, we’ve still got some.|Butter (die, no article)|welch;pron;einer|welch|welche;sie;eine;welches|welche|w_welche|Butter|
welche|Wo ist das Brot? – Ich habe ___ in den Schrank gelegt.|Where’s the bread? – I put it in the cupboard.|das Brot|welch;pron;einer|pron|es;welches;eins;ihn|es|w_pron|das Brot|
welche|Hast du heute Zeit? – Nein, leider habe ich ___.|Have you got time today? – No, unfortunately I haven’t.|Zeit (die, no article)|keiner;welch;pron|keiner|keine;keins;welche;sie|keine|e_keiner|Zeit|
welche|___ Kollegen arbeiten auch am Wochenende.|Some colleagues work at the weekend too.|some|einig;welch;einer|einig|Einige;Welche;Eine;Einiges|Einige|w_einige|Kollegen|
welche|Ich habe schon ___ Bücher von ihm gelesen.|I’ve already read a few of his books.|a few|einig;welch;einer|einig|einige;welche;eins;einiges|einige|w_einige|Bücher|
welche|Sind noch Brötchen da? – Ja, in der Tüte sind noch ___.|Are there any rolls left? – Yes, there are still some in the bag.|Brötchen (no article)|welch;pron;einer|welch|welche;sie;eins;welches|welche|w_welche|Brötchen|
einer|Ich brauche ein Messer. Hast du ___?|I need a knife. Have you got one?|ein Messer (das)|einer;welch;pron|einer|eins;einen;es;welches|eins|e_einer|ein Messer|Neuter: eins (or eines).
einer|Ich suche einen Parkplatz, aber ich finde ___.|I’m looking for a parking space, but I can’t find one.|ein Parkplatz (der)|keiner;einer;welch|keiner|keinen;keiner;keins;welchen|keinen|e_keiner|einen Parkplatz|Masculine accusative: keinen.
einer|Eine Tasse Kaffee? Ja, ich nehme gern ___.|A cup of coffee? Yes, I’d love one.|eine Tasse (die)|einer;welch;pron|einer|eine;einen;sie;welche|eine|e_einer|Eine Tasse|
einer|___ von meinen Freunden wohnt in Wien.|One of my friends lives in Vienna.|einer von meinen Freunden|einer;welch;pron|einer|Einer;Eins;Einen;Welcher|Einer|e_einer|von meinen Freunden|
einer|Hast du einen Bleistift? – Nein, leider habe ich ___.|Have you got a pencil? – No, unfortunately I haven’t.|ein Bleistift (der)|keiner;einer;welch|keiner|keinen;keiner;keins;welchen|keinen|e_keiner|einen Bleistift|
einer|Ist hier ein Geldautomat? – Ja, da drüben ist ___.|Is there a cash machine here? – Yes, there’s one over there.|ein Geldautomat (der)|einer;welch;pron|einer|einer;einen;eins;ihn|einer|e_einer|ein Geldautomat|Masculine nominative: einer.
einer|Ich habe drei Katzen. ___ davon ist schwarz.|I have three cats. One of them is black.|eine Katze (die)|einer;welch;pron|einer|Eine;Einer;Eins;Welche|Eine|e_einer|Katzen|
einer|Das ist ein tolles Auto! So ___ hätte ich auch gern.|That’s a great car! I’d like one like that too.|ein Auto (das)|einer;welch;pron|einer|eins;einen;eine;es|eins|e_einer|Auto|
einer|Er wohnt in ___ der schönsten Städte Europas.|He lives in one of the most beautiful cities in Europe.|eine der Städte|einer;welch;pron|einer|einer;eine;einem;eins|einer|e_einer|in|in + dative, feminine: einer.
einer|Gibt es hier eine Bank? – Nein, hier gibt es ___.|Is there a bank here? – No, there isn’t one.|eine Bank (die)|keiner;einer;welch|keiner|keine;keinen;keins;welche|keine|e_keiner|eine Bank|
einer|Ich habe zwei Brüder. ___ davon wohnt in Köln.|I have two brothers. One of them lives in Cologne.|ein Bruder (der)|einer;welch;pron|einer|Einer;Eine;Eins;Einen|Einer|e_einer|Brüder|
einer|Kauf dir doch ein Fahrrad! – Ich habe doch schon ___.|Why not buy a bike? – But I’ve already got one.|ein Fahrrad (das)|einer;welch;pron|einer|eins;einen;es;welches|eins|e_einer|ein Fahrrad|
menge|Kannst du mir ___ Euro leihen?|Can you lend me a few euros?|a few|paar;paarN;einer|paar|ein paar;ein Paar;eine paar;ein paaren|ein paar|m_paar|Euro|
menge|Ich brauche ___ Handschuhe für den Winter.|I need a pair of gloves for the winter.|a pair|paarN;paar;einer|paarN|ein Paar;ein paar;einen Paar;eine Paar|ein Paar|m_paar|Handschuhe|
menge|Wir haben ___ Stunden gewartet.|We waited for several hours.|several|mehrer;welch;einer|mehrer|mehrere;mehreren;mehreres;welche|mehrere|m_mehrere|Stunden|
menge|In ___ Städten gibt es kostenlose Busse.|In several cities the buses are free.|several|mehrer;welch;einer|mehrer|mehreren;mehrere;welchen;einer|mehreren|m_mehrere|Städten|in + dative plural: mehreren.
menge|___ Kinder essen kein Gemüse.|Some children don’t eat vegetables.|some (but not others)|manch;welch;einer|manch|Manche;Welche;Mancher;Manchen|Manche|m_manche|Kinder|
menge|Ich habe ___ Kollegen gefragt, aber niemand wusste es.|I asked several colleagues, but nobody knew.|several|mehrer;welch;einer|mehrer|mehrere;mehreren;welche;einen|mehrere|m_mehrere|Kollegen|
menge|Mit ___ Leuten kann man einfach nicht diskutieren.|With some people you just can’t have a discussion.|some (but not others)|manch;welch;einer|manch|manchen;manche;mancher;welchen|manchen|m_manche|Leuten|mit + dative plural: manchen.
menge|Ich lese jeden Abend ___ Seiten.|I read a few pages every evening.|a few|paar;paarN;einer|paar|ein paar;ein Paar;eine paar;ein paare|ein paar|m_paar|Seiten|
menge|Er hat sich ___ Socken gekauft.|He bought himself a pair of socks.|a pair|paarN;paar;einer|paarN|ein Paar;ein paar;einen Paar;eine Paar|ein Paar|m_paar|Socken|
menge|Nach ___ Versuchen hat es endlich geklappt.|After several attempts it finally worked.|several|mehrer;welch;einer|mehrer|mehreren;mehrere;welchen;einem|mehreren|m_mehrere|Versuchen|nach + dative plural: mehreren.
menge|Ich habe ___ Zeit gebraucht, um mich einzugewöhnen.|It took me quite some time to settle in.|quite a bit|einig;welch;einer|einig|einige;einiges;eine;welche|einige|w_einige|Zeit|With an uncountable noun einige means “quite a bit”.
menge|___ Freunde von mir wohnen im Ausland.|Some friends of mine live abroad.|some|einig;welch;einer|einig|Einige;Welche;Eine;Einiges|Einige|w_einige|Freunde|
menge|___ Gäste sind schon früh gegangen.|Several guests left early.|several|mehrer;welch;einer|mehrer|Mehrere;Mehreren;Welche;Einer|Mehrere|m_mehrere|Gäste|
irgend|Ich habe ___ Problem mit meinem Computer.|I’ve got some problem or other with my computer.|some … or other|irgend;welch;etwas|irgend|irgendein;irgendeins;irgendeinen;irgendwelche|irgendein|i_irgend|Problem|
irgend|Kennst du ___ in Berlin?|Do you know anybody in Berlin?|somebody|jemand;etwas;welch|jemand|jemanden;jemandem;etwas;welchen|jemanden|i_jemand|Kennst du|kennen + accusative: jemanden (jemand without an ending is also heard).
irgend|Ich habe heute noch ___ gegessen.|I haven’t eaten anything yet today.|nothing|etwas;jemand;keiner|etwas|nichts;niemand;etwas;keins|nichts|i_etwas|gegessen|
irgend|Hat ___ angerufen?|Did anybody call?|somebody|jemand;etwas;welch|jemand|jemand;jemanden;etwas;welcher|jemand|i_jemand|angerufen|
irgend|Sie wohnt ___ in Bayern.|She lives somewhere in Bavaria.|somewhere|irgend;welch;etwas|irgend|irgendwo;irgendwie;irgendwann;irgendwas|irgendwo|i_irgend|in Bayern|
irgend|Wir sehen uns bestimmt ___ wieder.|I’m sure we’ll see each other again some time.|some time|irgend;welch;etwas|irgend|irgendwann;irgendwo;irgendwie;irgendwer|irgendwann|i_irgend|wieder|
irgend|___ schaffen wir das schon.|We’ll manage it somehow.|somehow|irgend;welch;etwas|irgend|Irgendwie;Irgendwo;Irgendwann;Irgendwas|Irgendwie|i_irgend|schaffen|
irgend|Ich habe heute ___ Lust auf Kino.|I don’t feel at all like the cinema today.|none|keiner;etwas;irgend|keiner|keine;nichts;irgendeine;kein|keine|e_keiner|Lust|
irgend|Das hat ___ mit dir zu tun.|That has nothing to do with you.|nothing|etwas;jemand;keiner|etwas|nichts;niemand;etwas;keins|nichts|i_etwas|zu tun|
irgend|Ich möchte ___ Süßes.|I’d like something sweet.|something|etwas;welch;einig|etwas|etwas;welches;einiges;eins|etwas|i_etwas|Süßes|
irgend|Ich habe ___ gesehen.|I didn’t see anybody.|nobody|jemand;etwas;keiner|jemand|niemanden;niemandem;nichts;keinen|niemanden|i_jemand|gesehen|sehen + accusative: niemanden (niemand without an ending is also heard).
irgend|Hast du ___ Idee, was wir ihr schenken können?|Have you got any idea at all what we could give her?|any at all|irgend;welch;etwas|irgend|irgendeine;irgendwelche;welche;irgendein|irgendeine|i_irgend|Idee|
irgend|___ hat meine Tasse benutzt.|Somebody has used my cup.|somebody|jemand;etwas;welch|jemand|Jemand;Jemanden;Etwas;Welcher|Jemand|i_jemand|benutzt|
`
});
