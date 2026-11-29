/* Thời & thể · Time markers. Vietnamese verbs never change; small words before or after them say when. Format: see shared/lines.js. */
buildLine({
  id: 'vi-thoi', step1: 'Which marker?', step1Short: 'Marker', scoreLabel: 'Markers right', autoParallel: true, labels: true,
  kinds: ['da', 'dang', 'se'],
  topics: {
    basic: 'đã, đang, sẽ · Past, now, future',
    near: 'vừa, sắp, rồi, chưa · Just, about to, already, not yet',
    still: 'từng, vẫn, còn, nữa · Ever, still, any more'
  },
  levels: { basic: 'A1', near: 'A2', still: 'B1' },
  opts: {
    da: { name: 'đã · past, done', use: 'before the verb: the action happened or is done (often left out when the time is clear)' },
    dang: { name: 'đang · in progress', use: 'before the verb: happening right now, or at the moment you mention' },
    se: { name: 'sẽ · future', use: 'before the verb: will happen' },
    vua: { name: 'vừa, mới · just', use: 'before the verb: happened a moment ago' },
    sap: { name: 'sắp · about to', use: 'before the verb: will happen very soon, often with rồi at the end' },
    roi: { name: 'rồi · already', use: 'at the end: it has happened, it’s done' },
    chua: { name: 'chưa · not yet', use: 'before the verb, or at the end of a question: not so far' },
    tung: { name: 'từng · ever, once', use: 'before the verb: has had that experience: đã từng, chưa từng' },
    van: { name: 'vẫn · still', use: 'before the verb: still going on, often unexpectedly' },
    con: { name: 'còn · still (remaining)', use: 'before the verb: still there, still the case' },
    nua: { name: 'nữa · more, any more', use: 'at the end: one more (thêm … nữa), or not any more (không … nữa)' }
  },
  rules: {
    tm_none: ['Verbs never change', 'A Vietnamese verb has one form: ăn is eat, ate, eating, will eat. Time words (hôm qua, bây giờ, ngày mai) or markers before the verb (đã, đang, sẽ) give the time.', 'Hôm qua tôi ăn phở. Ngày mai tôi sẽ ăn phở.'],
    tm_da: ['đã: past', 'đã before the verb says that the action is in the past or completed. With a past time word it can be left out.', 'Hôm qua tôi đã đi Hội An.'],
    tm_dang: ['đang: happening now', 'đang before the verb says that the action is in progress. It also works for a moment in the past: Lúc anh gọi, tôi đang tắm.', 'Bây giờ mẹ đang nấu cơm.'],
    tm_se: ['sẽ: future', 'sẽ before the verb puts it in the future. With a future time word it is often still used, especially in writing.', 'Năm sau chúng tôi sẽ chuyển nhà.'],
    tm_vua: ['vừa, mới, vừa mới: just', 'vừa (or mới, vừa mới) before the verb: it happened a moment ago.', 'Tôi vừa ăn xong.'],
    tm_sap: ['sắp: about to', 'sắp before the verb: very soon. It often ends with rồi: Phim sắp bắt đầu rồi.', 'Tàu sắp đến ga.'],
    tm_roi: ['rồi: already', 'rồi at the end says that something has already happened. It is also the answer “yes” to a chưa-question.', 'Tôi ăn rồi.'],
    tm_chua: ['chưa: not yet', 'chưa before the verb: it hasn’t happened so far. At the end of a question: “… yet?”', 'Bạn ăn tối chưa? — Chưa.'],
    tm_tung: ['từng: ever, once', 'đã từng (have once, have ever) and chưa từng (never) are about experience.', 'Bạn đã từng đến Việt Nam chưa?'],
    tm_van: ['vẫn: still', 'vẫn before the verb: still continuing, often “still, even so”.', 'Trời vẫn mưa.'],
    tm_con: ['còn: still (remaining)', 'còn before a verb or adjective: still, still there, still the case.', 'Anh còn yêu em không?'],
    tm_nua: ['nữa: more, any more', 'nữa at the end: thêm … nữa (one more), không … nữa (not any more).', 'Tôi không hút thuốc nữa.']
  },
  fnote: q => `Needed: ${q.forms[q.a2]}.`,
  data: `
basic|Hôm qua tôi ___ đi Hội An.|Yesterday I went to Hội An.|past|da;dang;se|da|đã;đang;sẽ||tm_da|Hôm qua|
basic|Bây giờ mẹ ___ nấu cơm.|Mum is cooking now.|now|da;dang;se|dang|đã;đang;sẽ||tm_dang|Bây giờ|
basic|Năm sau chúng tôi ___ chuyển nhà.|Next year we’ll move house.|future|da;dang;se|se|đã;đang;sẽ||tm_se|Năm sau|
basic|Lúc anh gọi, tôi ___ tắm.|When you called, I was having a shower.|in progress|da;dang;se|dang|đã;đang;sẽ||tm_dang|Lúc anh gọi|
basic|Ngày mai trời ___ mưa.|It will rain tomorrow.|future|da;dang;se|se|đã;đang;sẽ||tm_se|Ngày mai|
basic|Năm 2010 tôi ___ sống ở Sài Gòn.|In 2010 I lived in Saigon.|past|da;dang;se|da|đã;đang;sẽ||tm_da|Năm 2010|
basic|Đừng làm ồn, em bé ___ ngủ.|Don’t make a noise, the baby is sleeping.|now|da;dang;se|dang|đã;đang;sẽ||tm_dang|Đừng làm ồn|
basic|Tối nay tôi ___ gọi cho bạn.|I’ll call you tonight.|future|da;dang;se|se|đã;đang;sẽ||tm_se|Tối nay|
basic|Anh ấy ___ học tiếng Việt được hai năm.|He has been learning Vietnamese for two years.|past|da;dang;se|da|đã;đang;sẽ||tm_da|được hai năm|
basic|Các em ___ làm gì đấy?|What are you doing, kids?|now|da;dang;se|dang|đã;đang;sẽ||tm_dang|làm gì|
basic|Tuần trước chúng tôi ___ gặp nhau ở Huế.|Last week we met in Huế.|past|da;dang;se|da|đã;đang;sẽ||tm_da|Tuần trước|
basic|Tháng sau em ___ thi đại học.|Next month I’ll take the university entrance exam.|future|da;dang;se|se|đã;đang;sẽ||tm_se|Tháng sau|
near|Tôi ___ ăn xong.|I’ve just finished eating.|just|vua;sap;roi;chua|vua|vừa;sắp;rồi;chưa||tm_vua|ăn xong|
near|Nhanh lên, phim ___ bắt đầu rồi!|Hurry up, the film is about to start!|about to|vua;sap;roi;chua|sap|vừa;sắp;rồi;chưa||tm_sap|Nhanh lên|
near|Tôi ăn ___.|I’ve already eaten.|already|vua;sap;roi;chua|roi|vừa;sắp;rồi;chưa||tm_roi|ăn|
near|Bạn ăn tối ___?|Have you had dinner yet?|yet?|vua;sap;roi;chua|chua|vừa;sắp;rồi;chưa||tm_chua|ăn tối|
near|Tàu ___ đến ga, các bạn chuẩn bị xuống nhé.|The train is about to arrive; get ready to get off.|about to|vua;sap;roi;chua|sap|vừa;sắp;rồi;chưa||tm_sap|chuẩn bị|
near|Chị ấy ___ về đến nhà.|She has just got home.|just|vua;sap;roi;chua|vua|vừa;sắp;rồi;chưa||tm_vua|về đến nhà|
near|Xong ___! Mình đi thôi.|Done! Let’s go.|already|vua;sap;roi;chua|roi|vừa;sắp;rồi;chưa||tm_roi|Xong|
near|Trời ___ tối, về nhà thôi.|It’s getting dark; let’s go home.|about to|vua;sap;roi;chua|sap|vừa;sắp;rồi;chưa||tm_sap|tối|
near|Tôi ___ đọc cuốn này nên không biết nó hay không.|I haven’t read this one yet, so I don’t know if it’s good.|not yet|vua;sap;roi;chua|chua|vừa;sắp;rồi;chưa||tm_chua|đọc cuốn này|
near|Anh ấy ___ tìm được việc mới.|He has just found a new job.|just|vua;sap;roi;chua|vua|vừa;sắp;rồi;chưa||tm_vua|tìm được|
near|Em đến Việt Nam lâu ___.|I came to Vietnam a long time ago.|already|vua;sap;roi;chua|roi|vừa;sắp;rồi;chưa||tm_roi|lâu|lâu rồi: a long time already.
near|Sắp đến Tết ___.|Tết is coming soon.|already|vua;sap;roi;chua|roi|vừa;sắp;rồi;chưa||tm_sap|Sắp đến Tết|sắp … rồi: soon now.
still|Bạn đã ___ đến Việt Nam chưa?|Have you ever been to Vietnam?|ever|tung;van;nua|tung|từng;vẫn;nữa||tm_tung|chưa|
still|Mười giờ rồi mà anh ấy ___ ngủ.|It’s ten o’clock and he’s still asleep.|still|tung;van;nua|van|từng;vẫn;nữa||tm_van|mà|
still|Tôi không hút thuốc ___.|I don’t smoke any more.|any more|tung;van;nua|nua|từng;vẫn;nữa||tm_nua|không hút thuốc|
still|Cho tôi thêm một bát ___.|One more bowl, please.|more|tung;van;nua|nua|từng;vẫn;nữa||tm_nua|thêm một bát|
still|Tôi chưa ___ ăn sầu riêng.|I’ve never eaten durian.|ever|tung;van;nua|tung|từng;vẫn;nữa||tm_tung|chưa|
still|Trời ___ mưa, chúng ta đợi một chút.|It’s still raining; let’s wait a bit.|still|tung;van;nua|van|từng;vẫn;nữa||tm_van|mưa|
still|Anh ___ yêu em không?|Do you still love me?|still|tung;con;nua|con|từng;còn;nữa||tm_con|yêu em|
still|Bố tôi đã ___ là bộ đội.|My father was once a soldier.|once|tung;van;nua|tung|từng;vẫn;nữa||tm_tung|đã|
still|Hết tiền rồi, không mua được ___.|The money’s gone; we can’t buy any more.|any more|tung;van;nua|nua|từng;vẫn;nữa||tm_nua|không mua được|
still|Tôi ___ nhớ ngày đầu tiên đến Hà Nội.|I still remember my first day in Hanoi.|still|tung;van;nua|van|từng;vẫn;nữa||tm_van|nhớ|
still|Cửa hàng ___ mở không anh?|Is the shop still open?|still|tung;con;nua|con|từng;còn;nữa||tm_con|mở|
`
});
