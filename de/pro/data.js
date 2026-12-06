/* Feinheiten (B2–C2): the niche and difficult corners of German grammar.
   Format: see shared/lines.js. Each item lists its own choices; the right form is listed first. */
buildLine({
  id: 'de-pro', step1: 'Which rule?', step1Short: 'Rule', scoreLabel: 'Fine points right',
  kinds: [],
  topics: {
    fvg: 'Funktionsverbgefüge · zur Verfügung stellen',
    ersatz: 'Ersatzinfinitiv · hat kommen können',
    fut2: 'Futur II und Vermutung · wird … gewesen sein',
    passers: 'Passiversatz · ist zu tun, lässt sich tun, -bar',
    mp: 'Modalpartikeln · doch, ja, mal, eben, wohl',
    korr: 'Korrelate · darauf, dass …; es ist wichtig, dass …',
    konn: 'Seltene Konnektoren · je … desto, als ob, ohne dass, zumal',
    nom: 'Nominalstil · nach der Ankunft des Zuges',
    adjrek: 'Adjektive mit Kasus · sich einer Sache bewusst',
    mf: 'Mittelfeld · gibt es ihm, zeigt ihm die Wohnung'
  },
  levels: { fvg: 'C1', ersatz: 'C1', fut2: 'B2', passers: 'C1', mp: 'B2', korr: 'C1', konn: 'C1', nom: 'C2', adjrek: 'C1', mf: 'B2' },
  subs: {
    ersatz: [['inf', 'hat kommen können or hat gekonnt', 'ersatz part'], ['order', 'dass er hat kommen können', 'ersatz_order']],
    passers: [['zu', 'ist zu tun, bekommt … zugestellt', 'p_zu p_bek'], ['lassen', 'lässt sich tun, -bar', 'p_lassen p_bar']],
    mp: [['ask', 'Requests and questions: mal, denn, etwa', 'mp_mal mp_denn mp_etwa'], ['state', 'Statements: ja, doch, eben, wohl, schon', 'mp_ja mp_doch mp_eben mp_wohl mp_schon mp_eig']],
    konn: [['comp', 'je … desto, als ob, so … dass', 'k_je k_alsob k_sodass'], ['ohne', 'ohne / statt (dass, zu)', 'k_ohne k_statt'], ['cond', 'es sei denn, sofern, zumal', 'k_cond k_zumal']],
    mf: [['obj', 'es dir, meiner Schwester ein Buch', 'mf_pron mf_noun mf_mix'], ['adv', 'TeKaMoLo and nicht', 'mf_tkml mf_nicht']]
  },
  opts: {
    stellen: { name: 'stellen', use: 'zur Verfügung stellen, in Frage stellen, eine Frage stellen, einen Antrag stellen' },
    bringen: { name: 'bringen', use: 'zum Ausdruck bringen, in Ordnung bringen, zur Sprache bringen, in Erfahrung bringen' },
    treten: { name: 'treten', use: 'in Kraft treten, in Kontakt treten, in Erscheinung treten' },
    treffen: { name: 'treffen', use: 'eine Entscheidung treffen, Maßnahmen treffen, eine Vereinbarung treffen' },
    nehmen: { name: 'nehmen', use: 'Rücksicht nehmen auf, Stellung nehmen zu, Einfluss nehmen auf, in Anspruch nehmen' },
    kommen: { name: 'kommen', use: 'in Frage kommen, zum Ausdruck kommen, zur Sprache kommen, zu einem Ergebnis kommen' },
    finden: { name: 'finden', use: 'Zustimmung finden, Anwendung finden, Beachtung finden' },
    setzen: { name: 'setzen', use: 'in Kenntnis setzen, in Gang setzen, unter Druck setzen' },
    stehen: { name: 'stehen', use: 'zur Verfügung stehen, kurz vor dem Abschluss stehen, unter Druck stehen' },
    ziehen: { name: 'ziehen', use: 'in Betracht ziehen, zur Verantwortung ziehen, Bilanz ziehen' },
    machen: { name: 'machen', use: 'einen Fehler machen, eine Pause machen; not with Entscheidung' },
    geben: { name: 'geben', use: 'Auskunft geben, eine Antwort geben, in Auftrag geben' },
    gehen: { name: 'gehen', use: 'in Erfüllung gehen, zu Ende gehen' },
    halten: { name: 'halten', use: 'eine Rede halten, Wort halten' },
    liegen: { name: 'liegen', use: 'im Trend liegen; not with Abschluss' },
    inf: { name: 'Ersatzinfinitiv · double infinitive', use: 'a modal verb (or lassen, brauchen) with another infinitive: in the Perfekt it stays an infinitive: hat kommen können' },
    part: { name: 'Partizip · normal participle', use: 'the modal verb or lassen used on its own, as the main verb: hat es nicht gekonnt, hat den Schlüssel liegen gelassen → hat ihn zu Hause gelassen' },
    order: { name: 'Nebensatz · hat before the infinitives', use: 'in a subordinate clause with a double infinitive, the finite verb comes before both infinitives: dass er hat kommen können' },
    fut1: { name: 'Futur I · guess about now', use: 'werden + infinitive (often with wohl): Er wird wohl im Stau stehen = he’s probably stuck in traffic' },
    fut2: { name: 'Futur II · done by then, or a guess about the past', use: 'werden + participle + haben / sein: Bis morgen werde ich es geschrieben haben; Er wird es vergessen haben' },
    seinzu: { name: 'sein + zu + Infinitiv · must / can be done', use: 'Der Antrag ist bis Freitag einzureichen = must be submitted' },
    lassen: { name: 'sich lassen · can be done', use: 'Das Problem lässt sich lösen = can be solved' },
    bar: { name: '-bar · able to be done', use: 'lösbar, trinkbar, machbar = can be solved, drunk, done' },
    bekommen: { name: 'bekommen-Passiv · receives something done', use: 'the person who gets something: Ich bekomme das Paket zugestellt' },
    soften: { name: 'mal · softens a request', use: 'Kannst du mal kurz kommen? Schau mal!' },
    surprise: { name: 'denn · interest in a question', use: 'Wo warst du denn? Was ist denn los?' },
    etwa: { name: 'etwa · worried or surprised yes/no question', use: 'Hast du etwa keinen Hunger? (I hope that’s not true)' },
    known: { name: 'ja · shared knowledge, astonishment', use: 'Das weißt du ja. Das ist ja toll!' },
    insist: { name: 'doch · urging, reminding', use: 'Komm doch rein! Ruf mich doch an!' },
    resign: { name: 'eben / halt · that’s how it is', use: 'Das ist eben so. Dann musst du halt warten.' },
    guess: { name: 'wohl · probably', use: 'Er ist wohl krank.' },
    calm: { name: 'schon · it’ll be all right', use: 'Das wird schon klappen.' },
    actually: { name: 'eigentlich · by the way, actually', use: 'Was machst du eigentlich hier?' },
    dar: { name: 'da(r)- + Präposition · prepares a clause', use: 'the verb’s preposition, as da(r)-, points forward to a dass-clause or an infinitive: sich freuen darauf, dass …' },
    es: { name: 'es · placeholder', use: 'es stands in for a following clause: Es ist wichtig, dass …; Er hat es abgelehnt, zu …' },
    jedesto: { name: 'je … desto / umso', use: 'the more … the more: Je mehr ich übe, desto besser spreche ich.' },
    alsob: { name: 'als ob + Konjunktiv II', use: 'as if: Er tut so, als ob er nichts wüsste.' },
    ohne: { name: 'ohne zu / ohne dass', use: 'without: ohne zu + infinitive (same subject), ohne dass (different subject)' },
    statt: { name: '(an)statt zu / statt dass', use: 'instead of: Statt zu arbeiten, spielt er.' },
    cond: { name: 'es sei denn, sofern', use: 'es sei denn = unless; sofern = provided that' },
    zumal: { name: 'zumal · especially since', use: 'adds a further, decisive reason: …, zumal ich ohnehin erkältet bin' },
    sodass: { name: 'so … dass', use: 'so (adjective) …, dass = so … that' },
    bis: { name: 'bis zu · until', use: 'bis der Zug ankam → bis zur Ankunft des Zuges' },
    vor: { name: 'vor · before', use: 'bevor sie unterschrieb → vor der Unterzeichnung' },
    nach: { name: 'nach · after', use: 'nachdem er zurückgekehrt war → nach seiner Rückkehr' },
    bei: { name: 'bei · when, if', use: 'als er die Prüfung schrieb → bei der Prüfung; falls Sie etwas brauchen → bei Bedarf' },
    trotz: { name: 'trotz + Genitiv · although', use: 'obwohl es stark regnete → trotz des starken Regens' },
    wegen: { name: 'wegen + Genitiv · because', use: 'weil die Kosten stiegen → wegen des Anstiegs der Kosten' },
    zur: { name: 'zu + Nomen · in order to', use: 'um die Daten auszuwerten → zur Auswertung der Daten' },
    durch: { name: 'durch + Akkusativ · by doing', use: 'indem er regelmäßig trainierte → durch regelmäßiges Training' },
    ohnep: { name: 'ohne + Akkusativ · without', use: 'wenn man den Ausweis nicht vorlegt → ohne Vorlage des Ausweises' },
    dat: { name: 'Dativ', use: 'dankbar, behilflich, ähnlich, treu, bekannt, fremd + Dativ' },
    gen: { name: 'Genitiv', use: 'sich bewusst, überdrüssig, würdig, schuldig, sicher, mächtig + Genitiv' },
    prep_akk: { name: 'Präposition + Akkusativ', use: 'stolz auf, gespannt auf, gewöhnt an, neidisch auf, verantwortlich für' },
    prep_dat: { name: 'Präposition + Dativ', use: 'abhängig von, zufrieden mit, interessiert an, begeistert von' },
    pron: { name: 'Two pronouns · Akk before Dat', use: 'two pronouns: accusative first: Ich gebe es dir.' },
    noun: { name: 'Two nouns · Dat before Akk', use: 'two nouns: dative first: Ich schenke meiner Schwester ein Buch.' },
    mix: { name: 'Pronoun before noun', use: 'a pronoun comes before any noun, whatever its case: Ich zeige ihm die Wohnung; Ich zeige sie meinem Bruder.' },
    tkml: { name: 'TeKaMoLo', use: 'adverbials in the neutral order: temporal, kausal, modal, lokal' },
    nicht: { name: 'nicht near the end', use: 'nicht negating the whole sentence comes after objects and time, before the verb at the end and before place and manner' }
  },
  rules: {
    fvg: ['Funktionsverbgefüge', 'In formal German a noun carries the meaning and a general verb (stellen, bringen, kommen, nehmen, treffen, ziehen, setzen, treten) does the grammar: zur Verfügung stellen (provide), in Kraft treten (come into force), eine Entscheidung treffen (decide). The verb is fixed and has to be learned with the noun.', 'Das neue Gesetz tritt im Januar in Kraft.'],
    ersatz: ['The Ersatzinfinitiv', 'When a modal verb (or lassen, brauchen, often sehen and hören) has another infinitive with it, the Perfekt uses the infinitive instead of the participle: Ich habe nicht kommen können (not *gekonnt). Used alone, the modal has a normal participle: Das habe ich nicht gekonnt.', 'Ich habe gestern nicht kommen können.'],
    part: ['The modal as the main verb', 'If the modal verb or lassen is the only verb (no second infinitive), the normal participle is used: Das haben wir nicht gewollt. Ich habe die Schlüssel zu Hause gelassen.', 'Das habe ich einfach nicht gekonnt.'],
    ersatz_order: ['Double infinitive in a subordinate clause', 'In a subordinate clause the finite verb does not go to the very end but in front of the two infinitives: …, dass er hat arbeiten müssen; …, obwohl sie hätte gehen dürfen.', 'Er sagt, dass er gestern länger hat arbeiten müssen.'],
    fut1: ['Futur I as a guess', 'werden + infinitive, usually with wohl, schon or sicher, expresses a guess about now: Er wird wohl im Stau stehen.', 'Der Chef wird wohl krank sein.'],
    fut2: ['Futur II', 'werden + participle + haben / sein: something completed by a point in the future (Bis morgen werde ich den Bericht geschrieben haben), or a guess about the past (Er wird den Schlüssel vergessen haben).', 'In zehn Jahren wird man das Problem gelöst haben.'],
    p_zu: ['sein + zu + infinitive', 'A passive with a sense of must or can, common in official texts: Der Antrag ist bis Freitag einzureichen (= muss eingereicht werden). Separable verbs put zu in the middle: einzureichen, einzuhalten.', 'Die Rechnung ist innerhalb von 14 Tagen zu bezahlen.'],
    p_lassen: ['sich lassen + infinitive', 'sich lassen + infinitive = can be done: Das Problem lässt sich leicht lösen. Das Fenster lässt sich nicht öffnen.', 'Diese Behauptung lässt sich nicht beweisen.'],
    p_bar: ['-bar', 'Many verbs make an adjective in -bar meaning “can be …”: lösbar, trinkbar, machbar, lesbar, essbar.', 'Das Wasser ist nicht trinkbar.'],
    p_bek: ['The bekommen passive', 'bekommen (or colloquially kriegen) + participle puts the person who receives something in the subject: Ich bekomme das Paket zugestellt. Er bekam den Führerschein entzogen.', 'Er bekam den Führerschein entzogen.'],
    mp_mal: ['mal: softening', 'mal makes a request or suggestion casual and friendly: Kannst du mir mal helfen? Schau mal!', 'Kannst du mir mal helfen?'],
    mp_denn: ['denn: interest in a question', 'denn in a question shows real interest or mild surprise: Wo warst du denn?', 'Wo bist du denn gewesen?'],
    mp_etwa: ['etwa: surprised yes/no question', 'etwa in a yes/no question means the speaker hopes or expects the answer is no: Hast du etwa keinen Hunger?', 'Hast du etwa keinen Hunger?'],
    mp_ja: ['ja: shared knowledge or astonishment', 'ja in a statement marks something both know, or astonishment: Das weißt du ja. Das ist ja toll!', 'Das ist ja toll!'],
    mp_doch: ['doch: urging, reminding', 'doch in an imperative urges or invites: Komm doch rein! In a statement it reminds of something known, often with a reproach: Das habe ich dir doch gesagt.', 'Komm doch rein!'],
    mp_eben: ['eben, halt: that’s how it is', 'eben and halt present something as unchangeable: Das ist eben so.', 'Das ist eben so, da kann man nichts machen.'],
    mp_wohl: ['wohl: probably', 'wohl turns a statement into an assumption: Er ist wohl krank.', 'Er ist wohl krank, sonst wäre er gekommen.'],
    mp_schon: ['schon: reassurance', 'schon reassures: Das wird schon klappen.', 'Das wird schon klappen, keine Sorge.'],
    mp_eig: ['eigentlich: by the way', 'eigentlich in a question introduces a new topic or a basic question: Was machst du eigentlich hier?', 'Was machst du hier eigentlich?'],
    korr_dar: ['da(r)- + preposition before a clause', 'When a verb or adjective with a preposition (sich freuen auf, sich einigen auf, sich beschweren über, zweifeln an, ankommen auf, gehen um) is followed by a dass-clause or an infinitive, the preposition appears as da(r)- + preposition in the main clause: Wir haben uns darauf geeinigt, …', 'Es kommt darauf an, wie man es sagt.'],
    korr_es: ['es as a placeholder', 'es stands in for a clause that follows: Es ist wichtig, dass …; Er hat es abgelehnt, mit uns zu sprechen. In the first position (Vorfeld) es is needed; later in the sentence it is often optional.', 'Es ist wichtig, dass alle pünktlich sind.'],
    k_je: ['je … desto / umso', 'je + comparative + verb at the end, then desto / umso + comparative + verb second: Je mehr ich übe, desto besser spreche ich. Short form: Je mehr, desto besser.', 'Je mehr Leute kommen, desto besser.'],
    k_alsob: ['als ob + Konjunktiv II', 'als ob (als wenn) + Konjunktiv II with the verb at the end; als alone + verb second: Er tut so, als ob er nichts wüsste = als wüsste er nichts.', 'Er tut so, als ob er nichts wüsste.'],
    k_sodass: ['so … dass, sodass', 'so + adjective in the main clause, then dass: Er war so müde, dass er sofort einschlief. Without so in the main clause: sodass.', 'Er war so müde, dass er sofort einschlief.'],
    k_ohne: ['ohne zu, ohne dass', 'ohne … zu + infinitive when the subject is the same; ohne dass + a full clause when it is different: Er ging, ohne sich zu verabschieden. Er ging, ohne dass ihn jemand bemerkte.', 'Er ging, ohne sich zu verabschieden.'],
    k_statt: ['(an)statt zu, statt dass', 'instead of: (an)statt … zu with the same subject, statt dass with a different subject.', 'Statt zu arbeiten, spielt er den ganzen Tag.'],
    k_cond: ['es sei denn, sofern', 'es sei denn = unless (a full main clause follows after a comma): Wir fahren los, es sei denn, es regnet. sofern = provided that (verb at the end).', 'Ich helfe dir gern, sofern ich Zeit habe.'],
    k_zumal: ['zumal', 'zumal = especially since: it adds a further reason, verb at the end.', 'Ich bleibe zu Hause, zumal ich ohnehin erkältet bin.'],
    nom: ['Nominalstil', 'Formal and academic German turns subordinate clauses into noun phrases with a preposition: nachdem er zurückgekehrt war → nach seiner Rückkehr; obwohl es regnete → trotz des Regens; um die Daten auszuwerten → zur Auswertung der Daten; indem er trainierte → durch Training. The verb’s subject or object becomes a genitive.', 'Nach seiner Rückkehr fand er eine neue Stelle.'],
    adj_case: ['Adjectives with a case', 'Some adjectives take an object in the dative (dankbar, behilflich, ähnlich, treu) or, in formal German, the genitive (sich bewusst, überdrüssig, würdig, schuldig).', 'Er ist sich des Risikos bewusst.'],
    adj_prep: ['Adjectives with a preposition', 'Many adjectives have a fixed preposition: stolz auf, gespannt auf, gewöhnt an (+ Akk); abhängig von, zufrieden mit (+ Dat).', 'Sie ist sehr stolz auf ihren Sohn.'],
    mf_pron: ['Two pronouns: accusative first', 'Two personal pronouns in the Mittelfeld: accusative before dative: Ich gebe es dir. Ich kann es mir nicht erklären.', 'Ja, ich gebe es dir morgen.'],
    mf_noun: ['Two nouns: dative first', 'Two nouns: dative before accusative in the neutral order: Ich habe meiner Schwester ein Buch geschenkt.', 'Wir haben dem Chef unseren Plan vorgestellt.'],
    mf_mix: ['Pronouns before nouns', 'A pronoun comes before nouns in the Mittelfeld, whatever their case, and usually even before a noun subject: Ich zeige ihm die Wohnung. Gestern hat mir der Nachbar geholfen.', 'Ich habe ihm die Wohnung gezeigt.'],
    mf_tkml: ['TeKaMoLo', 'Adverbials follow the neutral order temporal – kausal – modal – lokal: Er fährt morgen wegen der Konferenz mit dem Zug nach Berlin.', 'Er fährt morgen wegen der Konferenz mit dem Zug nach Berlin.'],
    mf_nicht: ['Where nicht goes', 'nicht that negates the whole sentence comes after pronouns, objects and time expressions, just before the verb at the end: Ich habe ihn gestern nicht gesehen.', 'Ich habe ihn gestern nicht gesehen.']
  },
  data: `
fvg|Die Firma ___ uns einen Dienstwagen zur Verfügung.|The company provides us with a company car.|provide|stellen;bringen;setzen;geben|stellen|stellt;bringt;setzt;gibt||fvg|zur Verfügung|
fvg|Das neue Gesetz ___ im Januar in Kraft.|The new law comes into force in January.|come into force|treten;kommen;gehen;stellen|treten|tritt;kommt;geht;stellt||fvg|in Kraft|
fvg|Er hat seine Wut deutlich zum Ausdruck ___.|He clearly expressed his anger.|express|bringen;stellen;nehmen;kommen|bringen|gebracht;gestellt;genommen;gekommen||fvg|zum Ausdruck|
fvg|Wir müssen bald eine Entscheidung ___.|We have to make a decision soon.|decide|treffen;machen;nehmen;stellen|treffen|treffen;machen;nehmen;stellen||fvg|eine Entscheidung|eine Entscheidung machen is an anglicism: eine Entscheidung treffen.
fvg|Bitte ___ Sie Rücksicht auf die Nachbarn.|Please be considerate of the neighbours.|be considerate|nehmen;geben;halten;machen|nehmen|nehmen;geben;halten;machen||fvg|Rücksicht|
fvg|Diese Lösung ___ für uns nicht in Frage.|This solution is out of the question for us.|be possible|kommen;stehen;stellen;gehen|kommen|kommt;steht;stellt;geht||fvg|in Frage|in Frage kommen = be an option; in Frage stellen = to question.
fvg|Der Vorschlag ___ allgemeine Zustimmung.|The proposal met with general approval.|be approved|finden;treffen;nehmen;geben|finden|fand;traf;nahm;gab||fvg|Zustimmung|
fvg|Man hat die Polizei sofort in Kenntnis ___.|The police were informed immediately.|inform|setzen;stellen;bringen;geben|setzen|gesetzt;gestellt;gebracht;gegeben||fvg|in Kenntnis|
fvg|Die Verhandlungen ___ kurz vor dem Abschluss.|The negotiations are close to being concluded.|be close to|stehen;liegen;kommen;gehen|stehen|stehen;liegen;kommen;gehen||fvg|kurz vor dem Abschluss|
fvg|Wir sollten auch diese Möglichkeit in Betracht ___.|We should consider this option too.|consider|ziehen;nehmen;stellen;bringen|ziehen|ziehen;nehmen;stellen;bringen||fvg|in Betracht|
ersatz|Ich habe gestern leider nicht kommen ___.|Unfortunately I couldn’t come yesterday.|können|inf;part|inf|können;gekonnt;konnte;kann||ersatz|kommen|
ersatz|Das habe ich einfach nicht ___.|I just couldn’t do it.|können|inf;part|part|gekonnt;können;konnte;gekannt||part|einfach nicht|No second infinitive: the normal participle.
ersatz|Wir haben die Kinder draußen spielen ___.|We let the children play outside.|lassen|inf;part|inf|lassen;gelassen;ließen;lässt||ersatz|spielen|
ersatz|Ich habe meine Schlüssel zu Hause ___.|I left my keys at home.|lassen|inf;part|part|gelassen;lassen;ließ;gelasst||part|zu Hause|
ersatz|Hättest du mir das nicht früher sagen ___?|Couldn’t you have told me earlier?|können|inf;part|inf|können;gekonnt;konntest;kannst||ersatz|sagen|
ersatz|Das haben wir so nicht ___.|We didn’t want it like that.|wollen|inf;part|part|gewollt;wollen;wollten;gewillt||part|so nicht|
ersatz|Er hat sich die Haare schneiden ___.|He had his hair cut.|lassen|inf;part|inf|lassen;gelassen;ließ;lässt||ersatz|schneiden|
ersatz|Er sagt, dass er gestern länger ___.|He says he had to work longer yesterday.|arbeiten, müssen|inf;order|order|hat arbeiten müssen;arbeiten müssen hat;arbeiten gemusst hat;hat arbeiten gemusst||ersatz_order|dass er|
ersatz|Ich weiß, dass du das nicht ___.|I know you shouldn’t have done that.|tun, sollen|inf;order|order|hättest tun sollen;tun sollen hättest;tun gesollt hättest;hättest getan sollen||ersatz_order|dass du|
ersatz|Obwohl sie früher ___, blieb sie bis zum Schluss.|Although she could have left earlier, she stayed to the end.|gehen, dürfen|inf;order|order|hätte gehen dürfen;gehen dürfen hätte;hätte gehen gedurft;gehen gedurft hätte||ersatz_order|Obwohl sie|
ersatz|Ich glaube nicht, dass man den Unfall ___.|I don’t think the accident could have been avoided.|vermeiden, können|inf;order|order|hätte vermeiden können;vermeiden können hätte;hätte vermeiden gekonnt;vermieden hätte können||ersatz_order|dass man|
fut2|Er ist noch nicht da. Er ___ wohl im Stau stehen.|He isn’t here yet. He’s probably stuck in traffic.|werden|fut1;fut2|fut1|wird;würde;hat;ist||fut1|wohl im Stau stehen|
fut2|Der Chef ist nicht im Büro. Er ___ wohl krank sein.|The boss isn’t in the office. He’s probably ill.|werden|fut1;fut2|fut1|wird;würde;hat;ist||fut1|krank sein|
fut2|Bis morgen Abend werde ich den Bericht ___.|By tomorrow evening I’ll have written the report.|schreiben|fut1;fut2|fut2|geschrieben haben;schreiben;geschrieben sein;geschrieben werden||fut2|Bis morgen Abend|
fut2|Gestern hat sie nicht abgenommen. Sie wird wohl schon ___.|She didn’t answer yesterday. She’ll have been asleep already.|schlafen|fut1;fut2|fut2|geschlafen haben;schlafen;geschlafen sein;geschlafen werden||fut2|Gestern|
fut2|Wo ist mein Schlüssel? Ich ___ ihn wohl im Büro vergessen haben.|Where’s my key? I must have left it at the office.|werden|fut1;fut2|fut2|werde;würde;habe;bin||fut2|vergessen haben|
fut2|In zehn Jahren ___ man das Problem gelöst haben.|In ten years the problem will have been solved.|werden|fut1;fut2|fut2|wird;würde;hat;ist||fut2|gelöst haben|
fut2|Die Prüfung war schwer, aber du ___ sie schon bestanden haben.|The exam was hard, but you’ll have passed it, I’m sure.|werden|fut1;fut2|fut2|wirst;würdest;hast;bist||fut2|bestanden haben|
fut2|Bis du zurückkommst, ___ ich alles aufgeräumt haben.|By the time you get back I’ll have tidied everything up.|werden|fut1;fut2|fut2|werde;würde;habe;hätte||fut2|aufgeräumt haben|
fut2|Bis wir ankommen, ___ der Film schon angefangen haben.|By the time we arrive, the film will already have started.|werden|fut1;fut2|fut2|wird;würde;hat;ist||fut2|angefangen haben|
passers|Der Antrag ___ bis Freitag einzureichen.|The application must be submitted by Friday.|einreichen|seinzu;lassen;bar;bekommen|seinzu|ist;lässt sich;wird;hat||p_zu|einzureichen|
passers|Die Rechnung ___ innerhalb von 14 Tagen zu bezahlen.|The invoice must be paid within 14 days.|bezahlen|seinzu;lassen;bar;bekommen|seinzu|ist;lässt sich;wird;hat||p_zu|zu bezahlen|
passers|Die Bedingungen ___ unbedingt einzuhalten.|The conditions must be met without fail.|einhalten|seinzu;lassen;bar;bekommen|seinzu|sind;lassen sich;werden;haben||p_zu|einzuhalten|
passers|Das Problem ___ leicht lösen.|The problem can easily be solved.|lösen|seinzu;lassen;bar;bekommen|lassen|lässt sich;ist;wird;hat sich||p_lassen|leicht lösen|
passers|Die Fenster ___ nicht öffnen.|The windows can’t be opened.|öffnen|seinzu;lassen;bar;bekommen|lassen|lassen sich;sind;werden;lässt sich||p_lassen|nicht öffnen|
passers|Diese Behauptung ___ nicht beweisen.|This claim can’t be proven.|beweisen|seinzu;lassen;bar;bekommen|lassen|lässt sich;ist;wird;hat sich||p_lassen|nicht beweisen|
passers|Diese Aufgabe ist leider nicht ___.|Unfortunately this task can’t be solved.|lösen|seinzu;lassen;bar;bekommen|bar|lösbar;lösend;löslich;gelöst||p_bar|ist leider nicht|löslich means soluble (in water).
passers|Das Wasser aus diesem Brunnen ist nicht ___.|The water from this well isn’t drinkable.|trinken|seinzu;lassen;bar;bekommen|bar|trinkbar;trinkend;getrunken;trinklich||p_bar|ist nicht|
passers|Ich ___ das Paket morgen zugestellt.|The parcel will be delivered to me tomorrow.|zustellen|seinzu;lassen;bar;bekommen|bekommen|bekomme;werde;lasse;bin||p_bek|zugestellt|
passers|Er ___ wegen zu schnellen Fahrens den Führerschein entzogen.|He had his driving licence taken away for speeding.|entziehen|seinzu;lassen;bar;bekommen|bekommen|bekam;wurde;ließ;war||p_bek|entzogen|
mp|Kannst du mir ___ kurz helfen?|Could you give me a hand for a moment?||soften;known;resign;guess|soften|mal;ja;eben;wohl||mp_mal|kurz helfen|
mp|Schau ___, da drüben ist Anna!|Look, Anna’s over there!||soften;known;resign;guess|soften|mal;ja;eben;wohl||mp_mal|da drüben|
mp|Wo bist du ___ so lange gewesen?|So where have you been all this time?||surprise;insist;soften;known|surprise|denn;doch;mal;ja||mp_denn|Wo bist du|
mp|Hast du ___ keinen Hunger? Du hast ja gar nichts gegessen.|Aren’t you hungry? You haven’t eaten a thing.||etwa;soften;known;resign|etwa|etwa;mal;ja;eben||mp_etwa|keinen Hunger|
mp|Du hast im Lotto gewonnen? Das ist ___ toll!|You won the lottery? That’s fantastic!||known;surprise;soften;etwa|known|ja;denn;mal;etwa||mp_ja|toll|
mp|Komm ___ rein, es ist kalt draußen!|Come on in, it’s cold outside!||insist;known;surprise;guess|insist|doch;ja;denn;wohl||mp_doch|rein|
mp|Das ist ___ so, da kann man nichts machen.|That’s just the way it is, nothing you can do.||resign;surprise;soften;etwa|resign|eben;denn;mal;etwa||mp_eben|da kann man nichts machen|
mp|Er ist ___ krank, sonst wäre er gekommen.|He must be ill, otherwise he’d have come.||guess;surprise;soften;etwa|guess|wohl;denn;mal;etwa||mp_wohl|sonst wäre er gekommen|
mp|Keine Sorge, das wird ___ klappen.|Don’t worry, it’ll work out.||calm;surprise;etwa;soften|calm|schon;denn;etwa;mal||mp_schon|Keine Sorge|
mp|Was machst du hier ___? Ich dachte, du bist in Berlin.|What are you actually doing here? I thought you were in Berlin.||actually;soften;known;resign|actually|eigentlich;mal;ja;eben||mp_eig|Ich dachte|
mp|Du kennst ihn ___ — er kommt immer zu spät.|You know what he’s like — he’s always late.||known;surprise;soften;etwa|known|ja;denn;mal;etwa||mp_ja|Du kennst ihn|
korr|Ich freue mich schon ___, dich bald wiederzusehen.|I’m looking forward to seeing you again soon.||dar;es|dar|darauf;darüber;daran;es||korr_dar|freue mich|sich freuen auf (future) → darauf; sich freuen über (now) → darüber.
korr|Wir haben uns ___ geeinigt, das Projekt zu verschieben.|We agreed to postpone the project.||dar;es|dar|darauf;daran;dafür;es||korr_dar|geeinigt|
korr|Sie beschwert sich ___, dass ihr niemand hilft.|She complains that no one helps her.||dar;es|dar|darüber;darauf;daran;es||korr_dar|beschwert sich|
korr|Ich zweifle nicht ___, dass er recht hat.|I don’t doubt that he’s right.||dar;es|dar|daran;darüber;dafür;es||korr_dar|zweifle nicht|
korr|Es kommt ___ an, wie man es sagt.|It depends on how you say it.||dar;es|dar|darauf;daran;dafür;darum||korr_dar|kommt|
korr|In dem Gespräch geht es ___, eine Lösung zu finden.|The conversation is about finding a solution.||dar;es|dar|darum;darauf;dafür;daran||korr_dar|geht es|
korr|Er bestand ___, selbst zu fahren.|He insisted on driving himself.||dar;es|dar|darauf;daran;dafür;es||korr_dar|bestand|
korr|___ ist wichtig, dass alle pünktlich sind.|It’s important that everyone is on time.||dar;es|es|Es;Das;Darauf;Dies||korr_es|ist wichtig|The neutral correlate is es; “Das ist wichtig, dass …” is just as common in speech.||Das
korr|Er hat ___ abgelehnt, mit uns zu sprechen.|He refused to talk to us.||dar;es|es|es;darauf;dafür;dies||korr_es|abgelehnt|
korr|___ ärgert mich, dass er gelogen hat.|It annoys me that he lied.||dar;es|es|Es;Darüber;Daran;Dies||korr_es|ärgert mich|
konn|Je mehr ich übe, ___ besser spreche ich.|The more I practise, the better I speak.||jedesto;sodass;alsob|jedesto|desto;als;so;wie||k_je|Je mehr|umso is also right: je mehr …, umso besser.
konn|___ mehr Leute kommen, desto besser.|The more people come, the better.||jedesto;sodass;alsob|jedesto|Je;Umso;Desto;Als||k_je|desto besser|
konn|Er tut so, ___ er nichts wüsste.|He acts as if he knew nothing.||alsob;jedesto;sodass|alsob|als ob;ob;wie;dass||k_alsob|wüsste|
konn|Sie redet, als ___ sie die Chefin.|She talks as if she were the boss.||alsob;jedesto;sodass|alsob|wäre;ist;sei;würde||k_alsob|als|als without ob: the verb comes straight after it. Konjunktiv II (wäre) is usual; Konjunktiv I (sei) is also correct.||sei
konn|Er war so müde, ___ er sofort einschlief.|He was so tired that he fell asleep at once.||sodass;alsob;jedesto|sodass|dass;sodass;als;damit||k_sodass|so müde|so is already in the main clause: just dass.
konn|Er ging, ohne sich ___ verabschieden.|He left without saying goodbye.||ohne;statt;sodass|ohne|zu;dass;um;so||k_ohne|ohne sich|
konn|Er verließ den Raum, ___ ihn jemand bemerkte.|He left the room without anyone noticing him.||ohne;statt;sodass|ohne|ohne dass;ohne;damit;sodass||k_ohne|bemerkte|A different subject (jemand): ohne dass + clause.
konn|Er hat die Prüfung bestanden, ___ viel gelernt zu haben.|He passed the exam without having studied much.||ohne;statt;sodass|ohne|ohne;statt;um;damit||k_ohne|gelernt zu haben|
konn|___ zu arbeiten, spielt er den ganzen Tag Videospiele.|Instead of working, he plays video games all day.||statt;ohne;sodass|statt|Statt;Ohne;Um;Damit||k_statt|den ganzen Tag|
konn|Wir fahren morgen los, ___, es regnet stark.|We’ll set off tomorrow, unless it rains heavily.||cond;zumal;ohne|cond|es sei denn;falls;sofern;obwohl||k_cond|es regnet stark|
konn|Ich helfe dir gern, ___ ich Zeit habe.|I’ll gladly help you, provided I have time.||cond;zumal;ohne|cond|sofern;es sei denn;obwohl;zumal||k_cond|ich Zeit habe|
konn|Das Projekt startet im März, ___ die Finanzierung bis dahin steht.|The project starts in March, provided the funding is in place by then.||cond;zumal;ohne|cond|sofern;es sei denn;zumal;obwohl||k_cond|die Finanzierung|
konn|Ich bleibe heute zu Hause, ___ ich ohnehin erkältet bin.|I’m staying at home today, especially as I have a cold anyway.||zumal;cond;ohne|zumal|zumal;sofern;obwohl;ohne dass||k_zumal|ohnehin|
nom|___ des Zuges warteten wir im Café.|We waited in the café until the train arrived.|bis der Zug ankam|bis;bei;nach;wegen|bis|Bis zur Ankunft;Bei der Ankunft;Nach der Ankunft;Wegen der Ankunft||nom|warteten wir|
nom|___ des Vertrags hat sie lange gezögert.|She hesitated for a long time before signing the contract.|bevor sie den Vertrag unterschrieb|vor;nach;bei;trotz|vor|Vor der Unterzeichnung;Nach der Unterzeichnung;Bei der Unterzeichnung;Trotz der Unterzeichnung||nom|lange gezögert|
nom|___ seiner Rückkehr fand er eine neue Stelle.|After he got back, he found a new job.|nachdem er zurückgekehrt war|nach;vor;bei;trotz|nach|Nach;Vor;Bei;Trotz||nom|fand er|
nom|___ war er sehr nervös.|He was very nervous while he was taking the exam.|als er die Prüfung schrieb|bei;nach;vor;wegen|bei|Bei der Prüfung;Nach der Prüfung;Vor der Prüfung;Wegen der Prüfung||nom|sehr nervös|
nom|___ des starken Regens fand das Konzert statt.|The concert took place despite the heavy rain.|obwohl es stark regnete|trotz;wegen;bei;nach|trotz|Trotz;Wegen;Bei;Nach||nom|fand das Konzert statt|
nom|___ der Kosten wurde das Projekt gestoppt.|The project was stopped because costs rose sharply.|weil die Kosten stark gestiegen waren|wegen;trotz;nach;bei|wegen|Wegen des starken Anstiegs;Trotz des starken Anstiegs;Nach dem starken Anstieg;Bei dem starken Anstieg||nom|wurde das Projekt gestoppt|
nom|___ der Daten brauchen wir mehr Zeit.|We need more time to analyse the data.|um die Daten auszuwerten|zur;bei;nach;wegen|zur|Zur Auswertung;Bei der Auswertung;Nach der Auswertung;Wegen der Auswertung||nom|brauchen wir mehr Zeit|
nom|___ hat er sich stark verbessert.|By training regularly, he has improved a lot.|indem er regelmäßig trainierte|durch;bei;trotz;wegen|durch|Durch regelmäßiges Training;Bei regelmäßigem Training;Trotz regelmäßigen Trainings;Wegen regelmäßigem Training||nom|verbessert|
nom|___ eines gültigen Ausweises ist der Eintritt nicht möglich.|Entry isn’t possible without showing a valid ID.|wenn man keinen gültigen Ausweis vorlegt|ohnep;bei;nach;trotz|ohnep|Ohne Vorlage;Bei Vorlage;Nach Vorlage;Trotz Vorlage||nom|nicht möglich|
nom|___ rufen Sie uns bitte an.|Please call us if you need anything.|falls Sie etwas brauchen|bei;nach;wegen;trotz|bei|Bei Bedarf;Nach Bedarf;Wegen Bedarfs;Trotz Bedarfs||nom|rufen Sie uns|
adjrek|Ich bin ___ sehr dankbar.|I’m very grateful to you.|du|dat;gen;prep_akk;prep_dat|dat|dir;dich;deiner;für dich||adj_case|dankbar|
adjrek|Er ist ___ beim Einsteigen behilflich.|He helps the old lady get on.|die alte Dame|dat;gen;prep_akk;prep_dat|dat|der alten Dame;die alte Dame;für die alte Dame;der alte Dame||adj_case|behilflich|
adjrek|Das Kind ist ___ sehr ähnlich.|The child looks very like his father.|sein Vater|dat;gen;prep_akk;prep_dat|dat|seinem Vater;seinen Vater;seines Vaters;an seinen Vater||adj_case|ähnlich|
adjrek|Er ist sich ___ durchaus bewusst.|He’s fully aware of the risk.|das Risiko|dat;gen;prep_akk;prep_dat|gen|des Risikos;das Risiko;dem Risiko;über das Risiko||adj_case|bewusst|
adjrek|Ich bin ___ überdrüssig.|I’m tired of the endless arguing.|der ewige Streit|dat;gen;prep_akk;prep_dat|gen|des ewigen Streits;den ewigen Streit;dem ewigen Streit;vom ewigen Streit||adj_case|überdrüssig|
adjrek|Der Angeklagte ist ___ schuldig.|The defendant is guilty of murder.|der Mord|dat;gen;prep_akk;prep_dat|gen|des Mordes;den Mord;dem Mord;am Mord||adj_case|schuldig|
adjrek|So ein Verhalten ist ___ nicht würdig.|Behaviour like that isn’t worthy of a professor.|ein Professor|dat;gen;prep_akk;prep_dat|gen|eines Professors;einen Professor;einem Professor;für einen Professor||adj_case|würdig|
adjrek|Sie ist sehr stolz ___.|She’s very proud of her son.|ihr Sohn|dat;gen;prep_akk;prep_dat|prep_akk|auf ihren Sohn;auf ihrem Sohn;über ihren Sohn;ihrem Sohn||adj_prep|stolz|
adjrek|Ich bin schon sehr gespannt ___.|I’m really curious about your answer.|deine Antwort|dat;gen;prep_akk;prep_dat|prep_akk|auf deine Antwort;auf deiner Antwort;über deine Antwort;deiner Antwort||adj_prep|gespannt|
adjrek|Nach drei Jahren ist sie ___ gewöhnt.|After three years she’s used to the climate.|das Klima|dat;gen;prep_akk;prep_dat|prep_akk|an das Klima;an dem Klima;auf das Klima;dem Klima||adj_prep|gewöhnt|
adjrek|Die Ernte ist stark ___ abhängig.|The harvest depends heavily on the weather.|das Wetter|dat;gen;prep_akk;prep_dat|prep_dat|vom Wetter;von das Wetter;auf das Wetter;dem Wetter||adj_prep|abhängig|
adjrek|Bist du ___ zufrieden?|Are you happy with the result?|das Ergebnis|dat;gen;prep_akk;prep_dat|prep_dat|mit dem Ergebnis;mit das Ergebnis;über das Ergebnis;dem Ergebnis||adj_prep|zufrieden|
mf|Kannst du mir das Buch leihen? — Ja, ich gebe ___ morgen.|Can you lend me the book? — Yes, I’ll give it to you tomorrow.|es, dir|pron;noun;mix|pron|es dir;dir es;es zu dir;dir das||mf_pron|ich gebe|
mf|Ich erkläre ___ später.|I’ll explain it to you later.|es, euch|pron;noun;mix|pron|es euch;euch es;es zu euch;euch das||mf_pron|Ich erkläre|
mf|Ich kann ___ einfach nicht erklären.|I just can’t explain it to myself.|es, mir|pron;noun;mix|pron|es mir;mir es;es mich;mich es||mf_pron|Ich kann|
mf|Ich habe ___ geschenkt.|I gave my sister a book.|meine Schwester, ein Buch|pron;noun;mix|noun|meiner Schwester ein Buch;ein Buch meiner Schwester;meine Schwester ein Buch;ein Buch zu meiner Schwester||mf_noun|geschenkt|
mf|Wir haben ___ vorgestellt.|We presented our plan to the boss.|der Chef, unser Plan|pron;noun;mix|noun|dem Chef unseren Plan;unseren Plan dem Chef;den Chef unseren Plan;unseren Plan zum Chef||mf_noun|vorgestellt|Dative first is the neutral order; with two definite nouns the accusative may also come first.||unseren Plan dem Chef
mf|Ich habe ___ gezeigt.|I showed him the flat.|er, die Wohnung|pron;noun;mix|mix|ihm die Wohnung;die Wohnung ihm;ihn die Wohnung;die Wohnung zu ihm||mf_mix|gezeigt|
mf|Die Wohnung? Ich habe ___ gezeigt.|The flat? I showed it to my brother.|sie, mein Bruder|pron;noun;mix|mix|sie meinem Bruder;meinem Bruder sie;ihr meinem Bruder;sie zu meinem Bruder||mf_mix|Die Wohnung|
mf|Gestern hat ___ beim Umzug geholfen.|Yesterday the neighbour helped me move.|ich, der Nachbar|pron;noun;mix|mix|mir der Nachbar;der Nachbar mir;mich der Nachbar;der Nachbar mich||mf_mix|Gestern hat|A short pronoun usually comes before a noun subject (mir der Nachbar), but der Nachbar mir is correct too. helfen takes the dative: mir, not mich.||der Nachbar mir
mf|Er fährt ___ nach Berlin.|He’s going to Berlin by train tomorrow for the conference.|morgen, wegen der Konferenz, mit dem Zug|tkml;nicht;pron|tkml|morgen wegen der Konferenz mit dem Zug;mit dem Zug morgen wegen der Konferenz;wegen der Konferenz mit dem Zug morgen;mit dem Zug wegen der Konferenz morgen||mf_tkml|nach Berlin|
mf|Sie fährt ___ in die Stadt.|She’s cycling into town today because of the appointment.|heute, wegen des Termins, mit dem Rad|tkml;nicht;pron|tkml|heute wegen des Termins mit dem Rad;mit dem Rad heute wegen des Termins;wegen des Termins mit dem Rad heute;mit dem Rad wegen des Termins heute||mf_tkml|in die Stadt|
mf|Ich habe ___ gesehen.|I didn’t see him yesterday.|ihn, gestern, nicht|tkml;nicht;pron|nicht|ihn gestern nicht;gestern ihn nicht;nicht ihn gestern;gestern nicht ihn||mf_nicht|Ich habe|
mf|Sie hat ___ zurückgegeben.|She didn’t give the book back to him.|ihm, das Buch, nicht|tkml;nicht;pron|nicht|ihm das Buch nicht;nicht ihm das Buch;das Buch nicht ihm;nicht das Buch ihm||mf_nicht|zurückgegeben|
fvg|Der Lehrer ___ den Schülern viele Fragen.|The teacher asks the pupils a lot of questions.|ask|stellen;machen;geben;setzen|stellen|stellt;macht;gibt;setzt||fvg|Fragen|eine Frage stellen = ask a question.
fvg|Kannst du mir einen Rat ___?|Can you give me some advice?|advise|geben;machen;stellen;nehmen|geben|geben;machen;stellen;nehmen||fvg|Rat|
fvg|Er hat Abschied von seiner Familie ___.|He said goodbye to his family.|say goodbye|nehmen;machen;geben;treffen|nehmen|genommen;gemacht;gegeben;getroffen||fvg|Abschied|Abschied nehmen = say goodbye (formal).
fvg|Die Sache ___ jetzt zur Diskussion.|The matter is now up for discussion.|be under discussion|stehen;stellen;liegen;bringen|stehen|steht;stellt;liegt;bringt||fvg|zur Diskussion|zur Diskussion stehen = be under discussion; etwas zur Diskussion stellen = put it up for discussion.
fvg|Am Ende ___ wir zu einer Einigung.|In the end we reached an agreement.|reach agreement|kommen;bringen;setzen;geben|kommen|kamen;brachten;setzten;gaben||fvg|zu einer Einigung|
fvg|Ich ___ dir mein Wort.|I give you my word.|promise|geben;machen;halten;stellen|geben|gebe;mache;halte;stelle||fvg|mein Wort|sein Wort geben = promise; sein Wort halten = keep your word.
ersatz|Wir haben gestern nicht ins Kino gehen ___.|We weren’t allowed to go to the cinema yesterday.|dürfen|inf;part|inf|dürfen;gedurft;durften;darf||ersatz|gehen|
ersatz|Das hat er nicht ___.|He wasn’t allowed to.|dürfen|inf;part|part|gedurft;dürfen;durfte;gedürft||part|nicht|No second infinitive: the normal participle.
ersatz|Ich habe den Arzt kommen ___.|I sent for the doctor.|lassen|inf;part|inf|lassen;gelassen;ließ;lässt||ersatz|kommen|
ersatz|Die Kinder haben unbedingt ans Meer ___.|The children really wanted to go to the seaside.|wollen|inf;part|part|gewollt;wollen;wollten;gewillt||part|ans Meer|No infinitive in the sentence: the normal participle.
ersatz|Sie erzählt, dass sie die ganze Nacht nicht ___.|She says she couldn’t sleep all night.|schlafen, können|inf;order|order|hat schlafen können;schlafen können hat;schlafen gekonnt hat;hat schlafen gekonnt||ersatz_order|dass sie|
ersatz|Ich glaube, dass wir früher ___.|I think we should have set off earlier.|losfahren, sollen|inf;order|order|hätten losfahren sollen;losfahren sollen hätten;hätten losfahren gesollt;losgefahren hätten sollen||ersatz_order|dass wir|
fut2|Sie geht nicht ans Telefon. Sie ___ wohl schon schlafen.|She isn’t answering the phone. She’s probably asleep already.|werden|fut1;fut2|fut1|wird;würde;hat;ist||fut1|schlafen|A guess about now: werden + infinitive.
fut2|Das Paket ist noch nicht da. Die Post ___ es wohl verloren haben.|The parcel isn’t here yet. The post office must have lost it.|werden|fut1;fut2|fut2|wird;würde;hat;ist||fut2|verloren haben|
fut2|Bis Ende des Jahres werden wir das Haus ___.|By the end of the year we’ll have sold the house.|verkaufen|fut1;fut2|fut2|verkauft haben;verkaufen;verkauft sein;verkauft werden||fut2|Bis Ende des Jahres|
fut2|Er sieht müde aus. Er ___ wohl zu lange gearbeitet haben.|He looks tired. He must have worked too long.|werden|fut1;fut2|fut2|wird;würde;hat;ist||fut2|gearbeitet haben|
fut2|Wo ist Lisa? – Sie wird wohl noch im Büro ___.|Where’s Lisa? – She’ll still be at the office.|sein|fut1;fut2|fut1|sein;gewesen sein;gewesen haben;ist||fut1|noch im Büro|A guess about now: werden + infinitive.
fut2|Bis du kommst, ___ wir schon gegessen haben.|By the time you arrive we’ll have eaten.|werden|fut1;fut2|fut2|werden;würden;haben;sind||fut2|gegessen haben|
fut2|Morgen um diese Zeit werde ich schon in Rom ___.|This time tomorrow I’ll already have arrived in Rome.|ankommen|fut1;fut2|fut2|angekommen sein;ankommen;angekommen haben;angekommen werden||fut2|Morgen um diese Zeit|ankommen takes sein, so Futur II ends in angekommen sein.
passers|Die Medikamente ___ kühl zu lagern.|The medicines must be stored in a cool place.|lagern|seinzu;lassen;bar;bekommen|seinzu|sind;lassen sich;werden;haben||p_zu|zu lagern|
passers|Dieser Fleck ___ leider nicht entfernen.|Unfortunately this stain can’t be removed.|entfernen|seinzu;lassen;bar;bekommen|lassen|lässt sich;ist;wird;hat sich||p_lassen|nicht entfernen|
passers|Seine Schrift ist kaum ___.|His handwriting is barely legible.|lesen|seinzu;lassen;bar;bekommen|bar|lesbar;lesend;gelesen;leslich||p_bar|kaum|
passers|Sie ___ für ihre Arbeit einen Preis verliehen.|She was awarded a prize for her work.|verleihen|seinzu;lassen;bar;bekommen|bekommen|bekam;wurde;ließ;war||p_bek|verliehen|With wurde the receiver would have to be dative: Ihr wurde ein Preis verliehen.
passers|Das Formular ___ bis Montag auszufüllen.|The form must be filled in by Monday.|ausfüllen|seinzu;lassen;bar;bekommen|seinzu|ist;lässt sich;wird;hat||p_zu|auszufüllen|
passers|Der Text ___ gut übersetzen.|The text can be translated easily.|übersetzen|seinzu;lassen;bar;bekommen|lassen|lässt sich;ist;wird;hat sich||p_lassen|gut übersetzen|
passers|Der Fehler war leicht ___.|The mistake was easily avoidable.|vermeiden|seinzu;lassen;bar;bekommen|bar|vermeidbar;vermeidend;vermieden;vermeidlich||p_bar|leicht|
mp|Gib mir ___ das Salz!|Pass me the salt, would you!||soften;known;surprise;guess|soften|mal;ja;denn;wohl||mp_mal|das Salz|
mp|Was ist ___ hier passiert?|What on earth happened here?||surprise;insist;soften;known|surprise|denn;doch;mal;ja||mp_denn|Was ist|
mp|Das habe ich dir ___ gesagt!|I told you so!||known;surprise;soften;etwa|known|ja;denn;mal;etwa||mp_ja|gesagt|Das habe ich dir doch gesagt! is just as common.
mp|Hast du ___ das ganze Eis gegessen?|You haven’t eaten all the ice cream, have you?||etwa;soften;known;resign|etwa|etwa;mal;ja;eben||mp_etwa|das ganze Eis|
mp|Mach dir keine Sorgen, du findest ___ eine Wohnung.|Don’t worry, you’ll find a flat.||calm;surprise;etwa;soften|calm|schon;denn;etwa;mal||mp_schon|keine Sorgen|
mp|Der Bus kommt nicht? Dann gehen wir ___ zu Fuß.|The bus isn’t coming? Then we’ll just have to walk.||resign;surprise;known;etwa|resign|eben;denn;ja;etwa||mp_eben|zu Fuß|halt means the same in the south.
korr|Ich habe gar nicht ___ gedacht, dir zu schreiben.|It didn’t occur to me to write to you.||dar;es|dar|daran;darauf;darüber;es||korr_dar|gedacht|denken an → daran.
korr|Er hat sich ___ gewöhnt, früh aufzustehen.|He has got used to getting up early.||dar;es|dar|daran;darauf;darüber;es||korr_dar|gewöhnt|
korr|Wir freuen uns ___, dass ihr gekommen seid.|We’re glad that you came.||dar;es|dar|darüber;darauf;daran;es||korr_dar|freuen uns|It has already happened: sich freuen über → darüber.
korr|___ freut mich, dass es dir besser geht.|I’m glad you’re feeling better.||dar;es|es|Es;Darüber;Daran;Das||korr_es|freut mich|“Das freut mich, dass …” is also common in speech.||Das
korr|Ich finde ___ schade, dass du nicht kommst.|I think it’s a pity that you’re not coming.||dar;es|es|es;das;darauf;daran||korr_es|schade|“das” is also common in speech.||das
korr|Es hängt ___ ab, ob wir genug Geld haben.|It depends on whether we have enough money.||dar;es|dar|davon;darauf;daran;es||korr_dar|hängt|
korr|Ich bitte Sie ___, leise zu sein.|I ask you to be quiet.||dar;es|dar|darum;dafür;darauf;es||korr_dar|bitte Sie|bitten um → darum.
konn|Je früher wir losfahren, ___ weniger Verkehr gibt es.|The earlier we set off, the less traffic there is.||jedesto;sodass;alsob|jedesto|desto;als;so;wie||k_je|Je früher|umso is also right: umso weniger.
konn|Er sah aus, ___ er nicht geschlafen hätte.|He looked as if he hadn’t slept.||alsob;jedesto;sodass|alsob|als ob;ob;wie;dass||k_alsob|hätte|als wenn is also right.
konn|Sie hat mir geholfen, ___ ich darum bitten musste.|She helped me without my having to ask.||ohne;statt;sodass|ohne|ohne dass;ohne;damit;sodass||k_ohne|bitten musste|A different subject (ich): ohne dass + clause.
konn|___ selbst zu kochen, bestellen wir heute Pizza.|Instead of cooking ourselves, we’re ordering pizza today.||statt;ohne;sodass|statt|Statt;Ohne;Um;Damit||k_statt|selbst zu kochen|Anstatt is also right.
nom|___ der Prüfung habe ich kaum geschlafen.|I hardly slept before the exam.|bevor ich die Prüfung schrieb|vor;nach;bei;trotz|vor|Vor;Nach;Bei;Trotz||nom|kaum geschlafen|
nom|___ des Umzugs mussten wir viel renovieren.|After we moved, we had to do a lot of renovating.|nachdem wir umgezogen waren|nach;vor;bei;wegen|nach|Nach;Vor;Bei;Wegen||nom|renovieren|
nom|___ der Verspätung des Zuges kamen wir zu spät.|We were late because the train was delayed.|weil der Zug Verspätung hatte|wegen;trotz;nach;bei|wegen|Wegen;Trotz;Nach;Bei||nom|kamen wir zu spät|
nom|___ des Vertrags sollte man ihn genau lesen.|Before signing the contract you should read it carefully.|bevor man den Vertrag unterschreibt|vor;nach;bei;wegen|vor|Vor der Unterzeichnung;Nach der Unterzeichnung;Bei der Unterzeichnung;Wegen der Unterzeichnung||nom|genau lesen|
nom|___ war ich überraschend ruhig.|I was surprisingly calm while I was having the interview.|als ich das Vorstellungsgespräch hatte|bei;nach;vor;wegen|bei|Beim Vorstellungsgespräch;Nach dem Vorstellungsgespräch;Vor dem Vorstellungsgespräch;Wegen des Vorstellungsgesprächs||nom|ruhig|
nom|___ hat sie viel Geld gespart.|She saved a lot of money by cooking at home.|indem sie zu Hause kochte|durch;bei;trotz;wegen|durch|Durch das Kochen zu Hause;Beim Kochen zu Hause;Trotz des Kochens zu Hause;Wegen des Kochens zu Hause||nom|gespart|
nom|___ Anmeldung ist die Teilnahme nicht möglich.|You can’t take part without registering.|wenn man sich nicht anmeldet|ohnep;bei;nach;trotz|ohnep|Ohne;Bei;Nach;Trotz||nom|nicht möglich|
adjrek|Der Hund ist ___ sehr treu.|The dog is very loyal to its owner.|sein Besitzer|dat;gen;prep_akk;prep_dat|dat|seinem Besitzer;seinen Besitzer;seines Besitzers;für seinen Besitzer||adj_case|treu|
adjrek|Er ist sich ___ ganz sicher.|He’s quite sure of his success.|sein Erfolg|dat;gen;prep_akk;prep_dat|gen|seines Erfolgs;seinen Erfolg;seinem Erfolg;über seinen Erfolg||adj_case|sicher|sich einer Sache sicher sein takes the genitive.
adjrek|Er ist ___ verheiratet.|He’s married to a German woman.|eine Deutsche|dat;gen;prep_akk;prep_dat|prep_dat|mit einer Deutschen;mit eine Deutsche;an eine Deutsche;einer Deutschen||adj_prep|verheiratet|
adjrek|Sie ist ___ verliebt.|She’s in love with her colleague.|ihr Kollege|dat;gen;prep_akk;prep_dat|prep_akk|in ihren Kollegen;in ihrem Kollegen;an ihren Kollegen;ihrem Kollegen||adj_prep|verliebt|
adjrek|Ich bin ___ allergisch.|I’m allergic to nuts.|Nüsse|dat;gen;prep_akk;prep_dat|prep_akk|gegen Nüsse;gegen Nüssen;für Nüsse;Nüssen||adj_prep|allergisch|In the south you’ll also hear allergisch auf.
mf|Kannst du mir den Schlüssel geben? — Ja, ich gebe ___ gleich.|Can you give me the key? — Yes, I’ll give it to you right away.|ihn, dir|pron;noun;mix|pron|ihn dir;dir ihn;ihn zu dir;dir den||mf_pron|ich gebe|Two pronouns: accusative first.
mf|Ich schicke ___ heute Abend.|I’ll send it to her this evening.|es, ihr|pron;noun;mix|pron|es ihr;ihr es;es zu ihr;ihr das||mf_pron|Ich schicke|
mf|Wir haben ___ gekauft.|We bought our son a bike.|unser Sohn, ein Fahrrad|pron;noun;mix|noun|unserem Sohn ein Fahrrad;ein Fahrrad unserem Sohn;unseren Sohn ein Fahrrad;ein Fahrrad zu unserem Sohn||mf_noun|gekauft|Two nouns: dative before accusative, especially when the accusative has ein.
mf|Ich habe ___ erzählt.|I told them the story.|sie (they), die Geschichte|pron;noun;mix|mix|ihnen die Geschichte;die Geschichte ihnen;sie die Geschichte;die Geschichte zu ihnen||mf_mix|erzählt|A pronoun comes before a noun.
mf|Ich habe ___ angerufen.|I didn’t call her today.|sie, heute, nicht|tkml;nicht;pron|nicht|sie heute nicht;heute sie nicht;nicht sie heute;heute nicht sie||mf_nicht|angerufen|
`
});
