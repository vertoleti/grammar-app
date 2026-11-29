/* Câu hỏi & phủ định · Questions and negation. Format: see shared/lines.js. */
buildLine({
  id: 'vi-hoi', step1: 'Which one?', step1Short: 'Choice', scoreLabel: 'Choices right', autoParallel: true, labels: true,
  kinds: ['khong', 'chua', 'phai'],
  topics: {
    yn: 'có … không, … chưa · Yes/no questions',
    neg: 'không, chưa, không phải · Three kinds of “not”',
    qw: 'gì, ai, đâu, mấy · Question words'
  },
  levels: { yn: 'A1', neg: 'A1', qw: 'A1' },
  opts: {
    khong: { name: 'không · yes/no question, or “not”', use: 'a question about now or in general: (có) … không? As “not”, it goes before a verb or adjective: không biết, không nóng' },
    chua: { name: 'chưa · not yet, or “… yet?”', use: 'something that hasn’t happened so far: Em ăn cơm chưa? Tôi chưa ăn' },
    phai: { name: 'phải không · …, isn’t it?', use: 'checking something you think is true: Anh là người Anh, phải không?' },
    khongphai: { name: 'không phải · is not (with a noun)', use: 'before là or a noun: Đây không phải là cà phê' },
    gi: { name: 'gì · what', use: 'after the verb or noun: Bạn tên là gì? Bạn làm gì?' },
    ai: { name: 'ai · who', use: 'a person: Anh ấy là ai? Ai gọi điện?' },
    dau: { name: 'đâu · where', use: 'a place: ở đâu? đi đâu?' },
    nao: { name: 'nào · which', use: 'after a noun: màu nào? cái nào?' },
    may: { name: 'mấy · how many (a few)', use: 'small numbers: the time, ages of children, mấy người?' },
    baonhieu: { name: 'bao nhiêu · how many, how much', use: 'large or unknown numbers and prices: bao nhiêu tiền?' },
    baogio: { name: 'bao giờ · when', use: 'at the start: in the future (Bao giờ anh đi?); at the end: in the past (Anh đến bao giờ?)' },
    sao: { name: 'sao, tại sao · why', use: 'Sao em không đến? Tại sao?' }
  },
  rules: {
    yn_cokhong: ['có … không: a yes/no question', 'Put có before the verb or adjective and không at the end. The answer is có (yes) or không (no), or repeat the verb: Anh có khỏe không? — Khỏe, cảm ơn.', 'Bạn có thích cà phê không?'],
    yn_chua: ['… chưa: has it happened yet?', 'To ask whether something has happened (yet), end with chưa, often with đã before the verb. The answer is rồi (yes, already) or chưa (not yet).', 'Em ăn cơm chưa? — Rồi.'],
    yn_phai: ['…, phải không: checking a guess', 'Add phải không at the end to check something you believe is true, like “isn’t it?”. The answer is phải or vâng (yes), or không phải (no).', 'Chị là người Hà Nội, phải không?'],
    neg_khong: ['không: not', 'không goes straight before a verb or adjective. It never goes before a noun on its own: for nouns use không phải (là).', 'Tôi không biết. Trời không lạnh.'],
    neg_chua: ['chưa: not yet', 'chưa says that something hasn’t happened so far but may still happen. chưa … bao giờ means “never (so far)”.', 'Tôi chưa ăn sáng. Tôi chưa đến Huế bao giờ.'],
    neg_la: ['không phải (là): not, with a noun', 'To say that something is not something, use không phải before là or before the noun.', 'Đây không phải là trà. Tôi không phải người Mỹ.'],
    qw_gi: ['gì: what', 'Question words stay where the answer would be, usually at the end: Bạn tên là gì? (Tên tôi là Lan.)', 'Bạn đang làm gì?'],
    qw_ai: ['ai: who', 'ai stands where the person would be: as the subject at the start, or after là or a verb.', 'Ai gọi điện? Anh ấy là ai?'],
    qw_dau: ['đâu: where', 'đâu follows ở (be at) or a verb of movement: ở đâu? đi đâu? về đâu?', 'Nhà vệ sinh ở đâu?'],
    qw_nao: ['nào: which', 'nào follows a noun or classifier: màu nào? quyển nào? người nào?', 'Bạn thích màu nào?'],
    qw_may: ['mấy: how many, when you expect a small number', 'mấy is used for small numbers (under about ten), the time and children’s ages. It goes before the noun: mấy giờ? mấy tuổi? mấy người?', 'Bây giờ là mấy giờ?'],
    qw_baonhieu: ['bao nhiêu: how many, how much', 'bao nhiêu is for large or unknown numbers and for prices: bao nhiêu tiền? bao nhiêu sinh viên? It also asks the age of adults: Anh bao nhiêu tuổi?', 'Cái này bao nhiêu tiền?'],
    qw_baogio: ['bao giờ, khi nào: when', 'At the start of the question, bao giờ / khi nào ask about the future; at the end, about the past.', 'Bao giờ anh đi? Anh đến bao giờ?'],
    qw_sao: ['sao, tại sao, vì sao: why', 'sao or tại sao start the question. Answer with vì (because).', 'Sao em không đến? — Vì em bị ốm.']
  },
  fnote: q => `Needed: ${q.forms[q.a2]}.`,
  data: `
yn|Anh có khỏe ___?|Are you well?|?|khong;chua;phai|khong|không;chưa;phải không||yn_cokhong|có khỏe|
yn|Em ăn cơm ___?|Have you eaten yet?|?|khong;chua;phai|chua|không;chưa;phải không||yn_chua|ăn cơm|A common greeting: “Have you eaten yet?”
yn|Chị là người Hà Nội, ___?|You’re from Hanoi, aren’t you?|?|khong;chua;phai|phai|không;chưa;phải không||yn_phai|là người Hà Nội|
yn|Bạn có thích cà phê ___?|Do you like coffee?|?|khong;chua;phai|khong|không;chưa;phải không||yn_cokhong|có thích|
yn|Phim đã bắt đầu ___?|Has the film started yet?|?|khong;chua;phai|chua|không;chưa;phải không||yn_chua|đã bắt đầu|
yn|Anh ấy là bác sĩ, ___?|He’s a doctor, isn’t he?|?|khong;chua;phai|phai|không;chưa;phải không||yn_phai|là bác sĩ|
yn|Hôm nay trời có lạnh ___?|Is it cold today?|?|khong;chua;phai|khong|không;chưa;phải không||yn_cokhong|có lạnh|
yn|Em đã làm bài tập ___?|Have you done your homework yet?|?|khong;chua;phai|chua|không;chưa;phải không||yn_chua|đã làm|
yn|Ông có biết tiếng Anh ___?|Do you speak English, sir?|?|khong;chua;phai|khong|không;chưa;phải không||yn_cokhong|có biết|
yn|Cô ấy lấy chồng ___?|Is she married yet?|?|khong;chua;phai|chua|không;chưa;phải không||yn_chua|lấy chồng|
yn|Đây là nhà của bạn, ___?|This is your house, isn’t it?|?|khong;chua;phai|phai|không;chưa;phải không||yn_phai|là nhà|
yn|Bạn có muốn đi cùng ___?|Do you want to come along?|?|khong;chua;phai|khong|không;chưa;phải không||yn_cokhong|có muốn|
yn|Anh đã đến Đà Lạt ___?|Have you been to Da Lat yet?|?|khong;chua;phai|chua|không;chưa;phải không||yn_chua|đã đến|
neg|Tôi ___ biết.|I don’t know.|not|khong;chua;khongphai|khong|không;chưa;không phải||neg_khong|biết|
neg|Tôi ___ ăn sáng. Lát nữa tôi ăn.|I haven’t had breakfast yet. I’ll eat in a bit.|not (yet)|khong;chua;khongphai|chua|không;chưa;không phải||neg_chua|Lát nữa|
neg|Đây ___ là cà phê, đây là trà.|This isn’t coffee, it’s tea.|not|khong;chua;khongphai|khongphai|không;chưa;không phải||neg_la|là cà phê|
neg|Anh ấy ___ thích bia.|He doesn’t like beer.|not|khong;chua;khongphai|khong|không;chưa;không phải||neg_khong|thích|
neg|Chúng tôi ___ đến Huế bao giờ.|We’ve never been to Huế.|not (so far)|khong;chua;khongphai|chua|không;chưa;không phải||neg_chua|bao giờ|chưa … bao giờ: never so far.
neg|Tôi ___ là người Mỹ, tôi là người Anh.|I’m not American, I’m English.|not|khong;chua;khongphai|khongphai|không;chưa;không phải||neg_la|là người Mỹ|
neg|Hôm nay trời ___ nóng lắm.|It isn’t very hot today.|not|khong;chua;khongphai|khong|không;chưa;không phải||neg_khong|nóng|
neg|Con ___ làm xong bài tập.|I haven’t finished my homework yet.|not (yet)|khong;chua;khongphai|chua|không;chưa;không phải||neg_chua|làm xong|
neg|Đó ___ là lỗi của em.|That’s not your fault.|not|khong;chua;khongphai|khongphai|không;chưa;không phải||neg_la|là lỗi|
neg|Tôi ___ hiểu câu này.|I don’t understand this sentence.|not|khong;chua;khongphai|khong|không;chưa;không phải||neg_khong|hiểu|
neg|Cô ấy ___ đi làm về.|She isn’t back from work yet.|not (yet)|khong;chua;khongphai|chua|không;chưa;không phải||neg_chua|đi làm về|
neg|Hà Nội ___ là thành phố lớn nhất Việt Nam.|Hanoi isn’t the biggest city in Vietnam.|not|khong;chua;khongphai|khongphai|không;chưa;không phải||neg_la|là thành phố|
neg|Tôi ___ uống rượu.|I don’t drink alcohol.|not|khong;chua;khongphai|khong|không;chưa;không phải||neg_khong|uống|
qw|Bạn tên là ___?|What’s your name?|what?|gi;ai;dau;nao|gi|gì;ai;đâu;nào||qw_gi|tên là|
qw|Anh ấy là ___?|Who is he?|who?|gi;ai;dau;nao|ai|gì;ai;đâu;nào||qw_ai|là|
qw|Nhà vệ sinh ở ___?|Where’s the toilet?|where?|gi;ai;dau;nao|dau|gì;ai;đâu;nào||qw_dau|ở|
qw|Bạn thích màu ___?|Which colour do you like?|which?|gi;ai;dau;nao|nao|gì;ai;đâu;nào||qw_nao|màu|
qw|Bạn đang làm ___?|What are you doing?|what?|gi;ai;dau;nao|gi|gì;ai;đâu;nào||qw_gi|đang làm|
qw|Bạn đi ___ đấy?|Where are you going?|where?|gi;ai;dau;nao|dau|gì;ai;đâu;nào||qw_dau|đi|
qw|Cái túi này của ___?|Whose is this bag?|whose?|gi;ai;dau;nao|ai|gì;ai;đâu;nào||qw_ai|của|
qw|Con chị ___ tuổi?|How old is your child?|how many?|may;baonhieu;baogio;sao|may|mấy;bao nhiêu;bao giờ;sao||qw_may|tuổi|
qw|Cái áo này giá ___?|How much is this shirt?|how much?|may;baonhieu;baogio;sao|baonhieu|mấy;bao nhiêu;bao giờ;sao||qw_baonhieu|giá|
qw|___ anh đi Đà Nẵng?|When are you going to Da Nang?|when?|may;baonhieu;baogio;sao|baogio|Mấy;Bao nhiêu;Bao giờ;Sao||qw_baogio|đi Đà Nẵng|
qw|___ em không đến?|Why didn’t you come?|why?|may;baonhieu;baogio;sao|sao|Mấy;Bao nhiêu;Bao giờ;Sao||qw_sao|không đến|
qw|Bây giờ là ___ giờ?|What time is it now?|how many?|may;baonhieu;baogio;sao|may|mấy;bao nhiêu;bao giờ;sao||qw_may|giờ|
qw|Trường này có ___ sinh viên?|How many students does this university have?|how many? (a large number)|may;baonhieu;baogio;sao|baonhieu|mấy;bao nhiêu;bao giờ;sao||qw_baonhieu|sinh viên|
qw|Anh đến Việt Nam ___?|When did you come to Vietnam?|when? (in the past)|may;baonhieu;baogio;sao|baogio|mấy;bao nhiêu;bao giờ;sao||qw_baogio|đến Việt Nam|At the end of the question, bao giờ asks about the past.
qw|Nhà bạn có ___ người?|How many people are in your family?|how many?|may;baonhieu;baogio;sao|may|mấy;bao nhiêu;bao giờ;sao||qw_may|người|
`
});
