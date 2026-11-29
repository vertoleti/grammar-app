/* Xưng hô · Pronouns and address. Format: see shared/lines.js. The hint says who is speaking to whom. */
buildLine({
  id: 'vi-xung', step1: 'Which word?', step1Short: 'Word', scoreLabel: 'Choices right', autoParallel: true, labels: true,
  kinds: ['anh', 'chi', 'em', 'ong'],
  topics: {
    you: 'anh, chị, em, cô, chú, bác, ông, bà · Saying “you”',
    self: 'tôi, em, con, cháu, mình · Saying “I”',
    we: 'chúng ta, chúng tôi, các bạn, họ · We, you all, they',
    he: 'anh ấy, cô ấy, nó, họ · He, she, it'
  },
  levels: { you: 'A1', self: 'A2', we: 'A2', he: 'A1' },
  opts: {
    anh: { name: 'anh · older brother', use: 'a man a little older than you, or about your age' },
    chi: { name: 'chị · older sister', use: 'a woman a little older than you, or about your age' },
    em: { name: 'em · younger sibling', use: 'someone younger than you (and what you call yourself to anh, chị, a teacher)' },
    ong: { name: 'ông · grandfather', use: 'an elderly man, or a man in a formal setting' },
    ba: { name: 'bà · grandmother', use: 'an elderly woman, or a woman in a formal setting' },
    co: { name: 'cô · aunt, (female) teacher', use: 'a woman about your parents’ age or younger, and female teachers' },
    chu: { name: 'chú · uncle (younger than your father)', use: 'a man about your father’s age or a bit younger' },
    bac: { name: 'bác · uncle, aunt (older than your parents)', use: 'a man or woman older than your parents' },
    bo: { name: 'bố · Dad', use: 'your father (ba in the south)' },
    me: { name: 'mẹ · Mum', use: 'your mother (má in the south)' },
    toi: { name: 'tôi · I (neutral)', use: 'neutral and polite, with strangers and at work' },
    con: { name: 'con · I (as a child)', use: 'to your parents, and to people your parents’ age in some families' },
    chau: { name: 'cháu · I (as a grandchild)', use: 'to people your grandparents’ age, or older than your parents' },
    minh: { name: 'mình · I (friendly)', use: 'between friends of the same age (also tớ)' },
    chungta: { name: 'chúng ta · we (with you)', use: 'we, including the person you’re talking to' },
    chungtoi: { name: 'chúng tôi · we (not you)', use: 'we, not including the listener' },
    chungem: { name: 'chúng em · we (younger ones)', use: 'we, when talking to someone older or a teacher' },
    cacban: { name: 'các bạn · you all', use: 'a group of friends or people your age' },
    cacem: { name: 'các em · you all (younger)', use: 'a group of younger people or pupils' },
    ho: { name: 'họ · they', use: 'they (people); neutral' },
    anhay: { name: 'anh ấy · he', use: 'a man about your age' },
    chiay: { name: 'chị ấy · she', use: 'a woman about your age' },
    coay: { name: 'cô ấy · she', use: 'a young woman, or a female teacher' },
    baay: { name: 'bà ấy · she', use: 'an elderly woman' },
    chuay: { name: 'chú ấy · he', use: 'a man about your father’s age' },
    no: { name: 'nó · it, he, she', use: 'animals, things, small children; rude for adults' }
  },
  rules: {
    you_kin: ['“You” is a family word', 'Vietnamese has no neutral “you”. You call people by the family word that fits their age and sex compared with you: anh, chị (a bit older), em (younger), cô, chú, bác (your parents’ generation), ông, bà (your grandparents’). The same word is also used for “he/she” with ấy.', 'Chào anh! Cháu chào ông ạ.'],
    you_pair: ['Words come in pairs', 'What you call the other person decides what you call yourself: anh – em, chị – em, cô – cháu (or em for a teacher), ông – cháu, bố – con. If the speaker says “anh”, he is the older one and the listener is em.', 'Em ơi, cho anh cốc nước.'],
    self_toi: ['tôi: the neutral “I”', 'tôi is polite and neutral: with strangers, at work, in writing. Between family and friends it can sound distant.', 'Tôi là giám đốc công ty này.'],
    self_kin: ['“I” is a family word too', 'To someone older you call yourself em (a bit older, teachers), con (your parents) or cháu (grandparents’ age); older people call themselves anh, chị, cô, chú, bác, ông, bà.', 'Dạ, cháu là sinh viên ạ.'],
    self_minh: ['mình: friendly “I”', 'Between friends of the same age, mình (or tớ) is the friendly “I”; the friend is bạn (or cậu).', 'Mình đợi bạn ở cổng nhé.'],
    we_ta: ['chúng ta: we, including you', 'chúng ta includes the listener (“you and I”); chúng tôi leaves the listener out. chúng em is “we” said to someone older.', 'Chúng ta đi xem phim đi!'],
    we_toi: ['chúng tôi: we, not you', 'chúng tôi means “we” without the listener, for example when introducing your group.', 'Chúng tôi là sinh viên Pháp.'],
    we_cac: ['các: you all', 'Put các before a family word or bạn to address a group: các bạn, các em, các anh chị.', 'Chào các bạn!'],
    we_ho: ['họ: they', 'họ is the neutral “they” for people. For older relatives, Vietnamese often repeats the family word instead.', 'Họ là bạn của tôi.'],
    he_ay: ['“He, she”: family word + ấy', 'For he or she, add ấy to the family word: anh ấy, chị ấy, cô ấy, chú ấy, bà ấy. Pick the word you would use to address that person.', 'Anh ấy làm ở Hà Nội.'],
    he_no: ['nó: it, or a small child', 'nó is for animals, things and small children. Used for an adult, it sounds rude or very familiar.', 'Con mèo đang ngủ. Nó rất lười.']
  },
  fnote: q => `${q.hint}: ${q.forms[q.a2]}.`,
  data: `
you|Cháu chào ___ ạ!|Hello! (to an elderly man)|an elderly man|ong;ba;anh;chu|ong|ông;bà;anh;chú||you_kin|Cháu chào|You call yourself cháu, as to a grandfather.
you|___ ơi, cho anh xin cốc nước.|Excuse me, a glass of water for me, please.|a waiter younger than you (you’re a man)|em;anh;chi;co|em|Em;Anh;Chị;Cô||you_pair|cho anh|The speaker calls himself anh, so the listener is em.
you|Chào ___! Chị đi đâu đấy?|Hi! Where are you off to?|a woman a few years older than you|chi;em;ba;co|chi|chị;em;bà;cô||you_kin|Chị đi đâu|
you|Thưa ___, em có một câu hỏi ạ.|Excuse me (Miss), I have a question.|your female teacher|co;chu;ba;chi|co|cô;chú;bà;chị||you_kin|em có|Female teachers are cô, male teachers thầy.
you|___ ơi, cho cháu hỏi đường với.|Excuse me, could you tell me the way?|a man older than your parents|bac;chu;anh;ong|bac|Bác;Chú;Anh;Ông||you_kin|cho cháu|
you|Dạ, cháu cảm ơn ___ ạ.|Thank you very much.|a man about your father’s age|chu;bac;anh;ong|chu|chú;bác;anh;ông||you_kin|cháu cảm ơn|
you|Cảm ơn ___ nhiều nhé!|Thanks a lot!|a female friend a bit younger than you|em;chi;co;ba|em|em;chị;cô;bà||you_kin|Cảm ơn|
you|Dạ, mời ___ vào nhà ạ.|Please come in.|an elderly woman|ba;ong;co;chi|ba|bà;ông;cô;chị||you_kin|mời|
you|Xin lỗi ___, đây có phải đường Lê Lợi không?|Excuse me, is this Lê Lợi Street?|a stranger, a man your age or a bit older|anh;em;ong;bac|anh|anh;em;ông;bác||you_kin|Xin lỗi|
you|___ ơi, cái này bao nhiêu tiền?|Excuse me, how much is this?|a market seller, a woman a bit younger than your mother|co;chi;em;ba|co|Cô;Chị;Em;Bà||you_kin|cái này|
you|Chúc ___ ngủ ngon!|Good night!|your little brother|em;anh;chi;ong|em|em;anh;chị;ông||you_kin|ngủ ngon|
you|Con chào ___ ạ!|Hi, Dad!|your father|bo;me;ong;anh|bo|bố;mẹ;ông;anh||you_pair|Con chào|ba in the south.
you|___ ơi, con đói quá!|Mum, I’m so hungry!|your mother|me;bo;ba;chi|me|Mẹ;Bố;Bà;Chị||you_pair|con đói|
self|Dạ, ___ là sinh viên ạ.|I’m a student. (to an elderly man)|you, talking to an old man|chau;em;con;toi|chau|cháu;em;con;tôi||self_kin|là sinh viên|
self|Anh ơi, ___ muốn hỏi một chút.|Excuse me, I’d like to ask something.|you, younger than him|em;anh;chau;toi|em|em;anh;cháu;tôi||self_kin|Anh ơi|
self|Mẹ ơi, ___ đói quá!|Mum, I’m so hungry!|you, talking to your mother|con;em;chau;toi|con|con;em;cháu;tôi||self_kin|Mẹ ơi|
self|___ là giám đốc công ty này.|I am the director of this company.|you, at a formal meeting|toi;em;con;chau|toi|Tôi;Em;Con;Cháu||self_toi|giám đốc|
self|Em ơi, ___ cảm ơn em nhé.|Thank you (to someone younger).|you, a woman older than the listener|chi;em;con;chau|chi|chị;em;con;cháu||you_pair|Em ơi|
self|Cháu ơi, ___ cho cháu cái kẹo này.|Here, little one, have this sweet.|you, an elderly woman, to a child|ba;chi;em;con|ba|bà;chị;em;con||self_kin|cho cháu|
self|Bạn ơi, ___ đợi bạn ở cổng nhé.|Hey, I’ll wait for you at the gate.|you, to a friend your age|minh;em;con;chau|minh|mình;em;con;cháu||self_minh|Bạn ơi|
self|Thưa thầy, ___ chưa hiểu bài ạ.|Sir, I don’t understand the lesson yet.|you, a student, to your teacher|em;con;toi;chau|em|em;con;tôi;cháu||self_kin|Thưa thầy|
self|Bố ơi, ___ đi học đây!|Dad, I’m off to school!|you, a child, to your father|con;em;chau;minh|con|con;em;cháu;mình||self_kin|Bố ơi|
self|Chị ơi, ___ giúp chị nhé?|Can I help you?|you, a shop assistant younger than her|em;anh;con;chau|em|em;anh;con;cháu||self_kin|Chị ơi|
we|Mai ___ đi xem phim đi!|Let’s go to the cinema tomorrow!|we (you and I)|chungta;chungtoi;ho;cacban|chungta|chúng ta;chúng tôi;họ;các bạn||we_ta|đi xem phim|
we|___ là sinh viên Pháp. Còn các bạn?|We are French students. And you?|we (not you)|chungtoi;chungta;ho;cacban|chungtoi|Chúng tôi;Chúng ta;Họ;Các bạn||we_toi|Còn các bạn|
we|___ ơi, trật tự nào!|Children, quiet please!|you all (pupils)|cacem;chungem;ho;chungta|cacem|Các em;Chúng em;Họ;Chúng ta||we_cac|trật tự|
we|Hai người kia là ai? — ___ là bạn của tôi.|Who are those two? — They’re my friends.|they|ho;chungta;chungtoi;cacban|ho|Họ;Chúng ta;Chúng tôi;Các bạn||we_ho|bạn của tôi|
we|Thưa cô, ___ đã làm xong bài rồi ạ.|Miss, we’ve finished the exercise.|we (pupils, to the teacher)|chungem;chungta;ho;cacem|chungem|chúng em;chúng ta;họ;các em||we_ta|Thưa cô|
we|Chào ___! Hôm nay chúng ta học bài mới.|Hello, everyone! Today we’re starting a new lesson.|you all (people your age)|cacban;chungtoi;ho;chungem|cacban|các bạn;chúng tôi;họ;chúng em||we_cac|Hôm nay|
we|___ cùng nhau cố gắng nhé!|Let’s all do our best together!|we all, including you|chungta;chungtoi;ho;cacban|chungta|Chúng ta;Chúng tôi;Họ;Các bạn||we_ta|cùng nhau|
we|Các anh chị có muốn đi cùng ___ không?|Would you like to come with us?|us (not you)|chungtoi;chungta;ho;cacban|chungtoi|chúng tôi;chúng ta;họ;các bạn||we_toi|đi cùng|
we|Hàng xóm mới rất thân thiện. ___ đến từ Huế.|The new neighbours are very friendly. They come from Huế.|they|ho;chungta;chungtoi;cacban|ho|Họ;Chúng ta;Chúng tôi;Các bạn||we_ho|đến từ Huế|
he|Anh trai tôi là kỹ sư. ___ làm ở Hà Nội.|My brother is an engineer. He works in Hanoi.|he|anhay;chiay;no;ho|anhay|Anh ấy;Chị ấy;Nó;Họ||he_ay|làm ở Hà Nội|
he|Con mèo đâu rồi? — ___ đang ngủ.|Where’s the cat? — It’s asleep.|it (the cat)|no;anhay;ho;chiay|no|Nó;Anh ấy;Họ;Chị ấy||he_no|đang ngủ|
he|Cô giáo mới rất hay. ___ dạy tiếng Anh.|The new teacher is great. She teaches English.|she (the teacher)|coay;chiay;no;ho|coay|Cô ấy;Chị ấy;Nó;Họ||he_ay|dạy tiếng Anh|
he|Bà hàng xóm rất tốt. ___ hay cho chúng tôi rau.|The old lady next door is very kind. She often gives us vegetables.|she (an elderly neighbour)|baay;coay;no;chiay|baay|Bà ấy;Cô ấy;Nó;Chị ấy||he_ay|hay cho|
he|Em trai tôi mới năm tuổi. ___ rất nghịch.|My little brother is only five. He’s very naughty.|he (a small child)|no;anhay;chuay;ho|no|Nó;Anh ấy;Chú ấy;Họ||he_no|rất nghịch|
he|Chị Lan là đồng nghiệp của tôi. ___ rất chăm chỉ.|Lan is my colleague. She’s very hard-working.|she (a colleague your age)|chiay;anhay;no;baay|chiay|Chị ấy;Anh ấy;Nó;Bà ấy||he_ay|chăm chỉ|
he|Chú Nam là hàng xóm của tôi. ___ là cảnh sát.|Mr Nam is my neighbour. He’s a policeman.|he (a man your father’s age)|chuay;anhay;no;baay|chuay|Chú ấy;Anh ấy;Nó;Bà ấy||he_ay|là cảnh sát|
he|Cái điện thoại này cũ rồi, ___ hay bị hỏng.|This phone is old; it often breaks down.|it (the phone)|no;anhay;ho;coay|no|nó;anh ấy;họ;cô ấy||he_no|hay bị hỏng|
`
});
