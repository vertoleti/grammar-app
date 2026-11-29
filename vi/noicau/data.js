/* Nối câu · Connectors, bị or được, particles. Format: see shared/lines.js. */
buildLine({
  id: 'vi-noi', step1: 'Which word?', step1Short: 'Word', scoreLabel: 'Choices right', autoParallel: true, labels: true,
  kinds: ['vi', 'neu', 'tuy', 'de'],
  topics: {
    conn: 'vì … nên, nếu … thì, tuy … nhưng, để · Connectors',
    bi: 'bị or được · Passive and “get”',
    part: 'nhé, nhỉ, ạ, đi, à, chứ · Sentence-end particles'
  },
  levels: { conn: 'B1', bi: 'B1', part: 'A2' },
  opts: {
    vi: { name: 'vì · because', use: 'the reason; often paired with nên in the second half' },
    neu: { name: 'nếu · if', use: 'a condition; often paired with thì' },
    tuy: { name: 'tuy, mặc dù · although', use: 'a contrast; paired with nhưng (… vẫn)' },
    de: { name: 'để · in order to', use: 'the purpose, before a verb' },
    khi: { name: 'khi · when', use: 'the time of something' },
    nen: { name: 'nên · so', use: 'the result; the second half after vì' },
    thi: { name: 'thì · then', use: 'the second half after nếu or khi' },
    nhung: { name: 'nhưng · but', use: 'the second half after tuy, mặc dù' },
    ma: { name: 'mà · but, yet (surprising)', use: 'an unexpected contrast: giàu mà không hạnh phúc' },
    bi: { name: 'bị · suffer, get (bad)', use: 'something unpleasant happens to the subject' },
    duoc: { name: 'được · get, be (good or neutral)', use: 'something good or neutral happens to the subject' },
    nhe: { name: 'nhé · OK?, friendly', use: 'a friendly suggestion, promise or reminder' },
    nhi: { name: 'nhỉ · isn’t it?', use: 'inviting the listener to agree' },
    apol: { name: 'ạ · polite', use: 'respect, to someone older or of higher status' },
    di: { name: 'đi · go on!', use: 'urging or inviting someone to do something now' },
    aq: { name: 'à · oh, really?', use: 'a surprised question, checking what you just heard' },
    chu: { name: 'chứ · surely, of course', use: 'expecting yes, or “of course”' }
  },
  rules: {
    cn_vi: ['vì … nên: because … so', 'The reason comes with vì (or bởi vì, tại vì), and the result is often introduced by nên (or cho nên). Both halves can be used together, unlike in English.', 'Vì trời mưa nên chúng tôi ở nhà.'],
    cn_neu: ['nếu … thì: if … then', 'nếu introduces the condition; thì often starts the second half.', 'Nếu có thời gian thì tôi sẽ đến.'],
    cn_tuy: ['tuy, mặc dù … nhưng: although … (but)', 'Vietnamese often uses both: tuy (or mặc dù) in the first half and nhưng in the second, often with vẫn (still).', 'Tuy mệt nhưng anh ấy vẫn làm việc.'],
    cn_de: ['để: in order to', 'để before a verb gives the purpose.', 'Tôi học tiếng Việt để nói chuyện với bạn bè.'],
    cn_khi: ['khi: when', 'khi (or lúc) introduces the time of another action.', 'Khi tôi đến, anh ấy đã đi rồi.'],
    cn_pair: ['The second half: nên, thì, nhưng', 'After vì comes nên, after nếu comes thì, after tuy / mặc dù comes nhưng.', 'Vì kẹt xe nên tôi đến muộn.'],
    cn_ma: ['mà: but, yet', 'mà links two things that don’t fit together: Anh ấy giàu mà không hạnh phúc.', 'Đã mười giờ mà anh ấy vẫn ngủ.'],
    bi_bad: ['bị: something bad happens to you', 'bị before a verb or adjective marks something unpleasant that happens to the subject: bị ốm (get ill), bị mất (lose), bị phạt (be fined). The doer can follow: bị mẹ mắng.', 'Hôm qua tôi bị ốm.'],
    bi_good: ['được: something good happens to you', 'được marks something good or neutral: được thưởng (get a bonus), được mời (be invited), được nghỉ (get time off). It is also the neutral passive: được xây năm 1920.', 'Em được cô giáo khen.'],
    pt_nhe: ['nhé: friendly “OK?”', 'nhé at the end makes a suggestion, promise or reminder friendly.', 'Mai gặp lại nhé!'],
    pt_nhi: ['nhỉ: “isn’t it?”', 'nhỉ asks the listener to agree with you.', 'Hôm nay trời đẹp nhỉ?'],
    pt_a: ['ạ: politeness', 'ạ at the end shows respect to someone older or of higher status. Answer with dạ or vâng.', 'Cháu cảm ơn bà ạ.'],
    pt_di: ['đi: go on!', 'đi at the end urges or invites someone to act now.', 'Ăn đi, kẻo nguội!'],
    pt_aq: ['à: surprise', 'à at the end turns a statement into a surprised question: Oh, really?', 'Anh là người Úc à?'],
    pt_chu: ['chứ: surely, of course', 'chứ expects agreement (“… won’t you?”) or answers “of course”.', 'Bạn sẽ đến chứ?']
  },
  fnote: q => `Needed: ${q.forms[q.a2]}.`,
  data: `
conn|___ trời mưa nên chúng tôi ở nhà.|Because it rained, we stayed at home.|because|vi;neu;tuy;de|vi|Vì;Nếu;Tuy;Để||cn_vi|nên|
conn|___ có thời gian thì tôi sẽ đến.|If I have time, I’ll come.|if|vi;neu;tuy;de|neu|Vì;Nếu;Tuy;Để||cn_neu|thì|
conn|___ mệt nhưng anh ấy vẫn làm việc.|Although he was tired, he kept on working.|although|vi;neu;tuy;de|tuy|Vì;Nếu;Tuy;Để||cn_tuy|nhưng|
conn|Tôi học tiếng Việt ___ nói chuyện với bạn bè.|I’m learning Vietnamese to talk with my friends.|in order to|de;vi;neu;tuy|de|để;vì;nếu;tuy||cn_de|nói chuyện|
conn|Vì kẹt xe ___ tôi đến muộn.|Because of the traffic jam, I was late.|so|nen;thi;nhung;de|nen|nên;thì;nhưng;để||cn_pair|Vì kẹt xe|
conn|Nếu bạn mệt ___ nghỉ đi.|If you’re tired, have a rest.|then|thi;nen;nhung;de|thi|thì;nên;nhưng;để||cn_pair|Nếu|
conn|Mặc dù đắt ___ tôi vẫn mua.|Although it was expensive, I still bought it.|but|nhung;nen;thi;de|nhung|nhưng;nên;thì;để||cn_pair|Mặc dù|
conn|___ tôi đến, anh ấy đã đi rồi.|When I arrived, he had already left.|when|khi;vi;neu;de|khi|Khi;Vì;Nếu;Để||cn_khi|đã đi rồi|
conn|Anh ấy giàu ___ không hạnh phúc.|He is rich, yet not happy.|yet|ma;nen;thi;de|ma|mà;nên;thì;để||cn_ma|không hạnh phúc|
conn|Tôi đói ___ đi ăn trước.|I’m hungry, so I’ll go and eat first.|so|nen;thi;nhung;de|nen|nên;thì;nhưng;để||cn_pair|đói|
conn|Nếu mai trời đẹp ___ chúng ta đi biển.|If it’s nice tomorrow, we’ll go to the beach.|then|thi;nen;nhung;de|thi|thì;nên;nhưng;để||cn_pair|Nếu mai|
conn|Tôi dậy sớm ___ kịp chuyến tàu đầu tiên.|I got up early to catch the first train.|in order to|de;vi;neu;tuy|de|để;vì;nếu;tuy||cn_de|kịp|
conn|Tuy nhà xa ___ ngày nào cô ấy cũng đến sớm.|Although she lives far away, she arrives early every day.|but|nhung;nen;thi;de|nhung|nhưng;nên;thì;để||cn_pair|Tuy nhà xa|
conn|Đã mười giờ ___ anh ấy vẫn ngủ.|It’s already ten and he’s still asleep.|yet|ma;nen;thi;de|ma|mà;nên;thì;để||cn_ma|vẫn ngủ|
bi|Hôm qua tôi ___ ốm.|I was ill yesterday.|bad or good?|bi;duoc|bi|bị;được||bi_bad|ốm|
bi|Tôi ___ thưởng vì làm việc tốt.|I got a bonus for good work.|bad or good?|bi;duoc|duoc|bị;được||bi_good|thưởng|
bi|Anh ấy ___ mất xe đạp.|He had his bike stolen.|bad or good?|bi;duoc|bi|bị;được||bi_bad|mất xe đạp|
bi|Em ___ cô giáo khen.|I was praised by the teacher.|bad or good?|bi;duoc|duoc|bị;được||bi_good|khen|
bi|Cậu bé ___ mẹ mắng.|The boy got told off by his mother.|bad or good?|bi;duoc|bi|bị;được||bi_bad|mắng|
bi|Ngôi nhà này ___ xây năm 1920.|This house was built in 1920.|bad or good?|bi;duoc|duoc|bị;được||bi_good|xây|The neutral passive uses được.
bi|Chúng tôi ___ mời đến dự đám cưới.|We were invited to the wedding.|bad or good?|bi;duoc|duoc|bị;được||bi_good|mời|
bi|Cô ấy ___ ngã xe.|She fell off her bike.|bad or good?|bi;duoc|bi|bị;được||bi_bad|ngã xe|
bi|Tôi ___ phạt vì đi quá tốc độ.|I was fined for speeding.|bad or good?|bi;duoc|bi|bị;được||bi_bad|phạt|
bi|Tết này bạn ___ nghỉ mấy ngày?|How many days off do you get for Tết?|bad or good?|bi;duoc|duoc|bị;được||bi_good|nghỉ|
bi|Hôm nay tôi ___ đau đầu.|I’ve got a headache today.|bad or good?|bi;duoc|bi|bị;được||bi_bad|đau đầu|
bi|Bài viết của anh ấy ___ đăng trên báo.|His article was published in the newspaper.|bad or good?|bi;duoc|duoc|bị;được||bi_good|đăng|
part|Mai gặp lại ___!|See you tomorrow!|friendly|nhe;nhi;apol;di|nhe|nhé;nhỉ;ạ;đi||pt_nhe|gặp lại|
part|Hôm nay trời đẹp ___?|Lovely weather today, isn’t it?|agree with me|nhi;nhe;apol;di|nhi|nhỉ;nhé;ạ;đi||pt_nhi|trời đẹp|
part|Cháu cảm ơn bà ___.|Thank you, Grandma.|polite|apol;nhe;nhi;di|apol|ạ;nhé;nhỉ;đi||pt_a|cảm ơn bà|
part|Ăn ___, kẻo nguội!|Eat up before it gets cold!|go on!|di;nhi;apol;aq|di|đi;nhỉ;ạ;à||pt_di|kẻo nguội|
part|Anh là người Úc ___? Tôi tưởng anh là người Anh.|Oh, you’re Australian? I thought you were English.|surprised|aq;nhi;nhe;chu|aq|à;nhỉ;nhé;chứ||pt_aq|Tôi tưởng|
part|Bạn sẽ đến ___? — Tất nhiên rồi!|You’ll come, won’t you? — Of course!|expecting yes|chu;nhi;apol;di|chu|chứ;nhỉ;ạ;đi||pt_chu|Tất nhiên|
part|Con chào cô ___.|Hello, Miss. (a child to a teacher)|polite|apol;nhe;di;aq|apol|ạ;nhé;đi;à||pt_a|Con chào cô|
part|Nhớ gọi cho mẹ ___!|Remember to call Mum, OK?|friendly|nhe;nhi;apol;aq|nhe|nhé;nhỉ;ạ;à||pt_nhe|Nhớ gọi|
part|Cô ấy hát hay ___?|She sings well, doesn’t she?|agree with me|nhi;nhe;apol;di|nhi|nhỉ;nhé;ạ;đi||pt_nhi|hát hay|
part|Nhanh lên ___!|Hurry up!|go on!|di;nhi;apol;aq|di|đi;nhỉ;ạ;à||pt_di|Nhanh lên|
part|Em ăn rồi ___? Chị vừa nấu xong.|Oh, you’ve already eaten? I’ve just finished cooking.|surprised|aq;nhi;nhe;chu|aq|à;nhỉ;nhé;chứ||pt_aq|Chị vừa nấu xong|
part|Mình đi uống cà phê ___!|Let’s go for a coffee!|go on!|di;nhi;apol;aq|di|đi;nhỉ;ạ;à||pt_di|đi uống cà phê|
`
});
