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
welche|___ Studenten haben die Prüfung nicht bestanden.|Some students didn’t pass the exam.|Studenten|einig;welch;einer|einig|Einige;Welche;Eine;Einiges|Einige|w_einige|Studenten|Before a noun: einige. Welche Studenten …? would be the question “which students?”.
welche|Ich habe ___ Fragen zu dem Vertrag.|I have a few questions about the contract.|Fragen|einig;welch;einer|einig|einige;welche;eine;einiges|einige|w_einige|Fragen|
welche|___ von uns kommen später.|Some of us are coming later.|von uns|einig;welch;einer|einig|Einige;Welche;Einiges;Eins|Einige|w_einige|von uns|
welche|Nach ___ Zeit kam er zurück.|After some time he came back.|Zeit|einig;welch;einer|einig|einiger;welcher;einigen;welche|einiger|w_einige|Nach|With an uncountable noun einige means “some, quite a bit”: nach einiger Zeit (dative).|B2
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
irgend|___ Mann hat für dich angerufen.|Some man or other called for you.|some … or other|irgend;welch;einer|irgend|Irgendein;Irgendeiner;Welcher;Irgendeinen|Irgendein|i_irgend|Mann|
irgend|Gib mir einfach ___ Buch, egal welches.|Just give me any book, it doesn’t matter which.|any at all|irgend;welch;einer|irgend|irgendein;irgendeins;irgendeinen;irgendwelche|irgendein|i_irgend|Buch|
irgend|Er findet immer ___ Ausrede.|He always finds some excuse or other.|some … or other|irgend;welch;einer|irgend|irgendeine;irgendein;irgendeinen;irgendwelche|irgendeine|i_irgend|Ausrede|
irgend|Hast du ___ Ahnung, wo er ist?|Have you got any idea where he is?|any at all|irgend;welch;einer|irgend|irgendeine;irgendwelche;welche;irgendein|irgendeine|i_irgend|Ahnung|
irgend|Ich habe ___ gehört.|I heard something.|something|etwas;jemand;welch|etwas|etwas;jemand;welches;irgendein|etwas|i_etwas|gehört||A2
irgend|Möchtest du ___ trinken?|Would you like something to drink?|something|etwas;welch;jemand|etwas|etwas;welches;jemand;irgendein|etwas|i_etwas|trinken||A1
irgend|Gibt es ___ Neues?|Is there any news? (anything new)|something|etwas;welch;einig|etwas|etwas;welches;einiges;eins|etwas|i_etwas|Neues|
irgend|Ich nehme ___ Zucker in den Tee.|I take a little sugar in my tea.|a little|etwas;welch;einer|etwas|etwas;welchen;einen;einigen|etwas|i_etwas|Zucker|
irgend|Hat ___ meinen Schlüssel gesehen?|Has anybody seen my key?|somebody|jemand;etwas;welch|jemand|jemand;etwas;welcher;jemanden|jemand|i_jemand|meinen Schlüssel||A2
irgend|Ich habe es ___ erzählt.|I didn’t tell anyone.|nobody|jemand;etwas;keiner|jemand|niemandem;niemanden;nichts;keins|niemandem|i_jemand|erzählt|erzählen + dative: niemandem.
`
});
