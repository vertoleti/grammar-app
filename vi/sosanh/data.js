/* So sánh & mức độ · Comparison and degree. Format: see shared/lines.js. */
buildLine({
  id: 'vi-sosanh', step1: 'Which word?', step1Short: 'Word', scoreLabel: 'Choices right', autoParallel: true, labels: true,
  kinds: ['hon', 'bang', 'nhat'],
  topics: {
    comp: 'hơn, bằng, nhất, như, kém · Comparing',
    deg: 'rất, lắm, quá, hơi, khá · Very, too, a bit'
  },
  levels: { comp: 'A2', deg: 'A1' },
  opts: {
    hon: { name: 'hơn · more … than', use: 'after the adjective: cao hơn tôi, đắt hơn' },
    bang: { name: 'bằng · as … as (equal)', use: 'after the adjective: cao bằng tôi' },
    nhat: { name: 'nhất · the most', use: 'after the adjective: ngon nhất, cao nhất lớp' },
    nhu: { name: 'như · like, as … as', use: 'after the adjective: đẹp như tranh, ngon như ở Hà Nội' },
    kem: { name: 'kém · less … than, worse than', use: 'after a verb or adjective: nấu ăn kém mẹ' },
    rat: { name: 'rất · very (before)', use: 'before the adjective: rất ngon' },
    lam: { name: 'lắm · very (after)', use: 'after the adjective, spoken: ngon lắm; không … lắm = not very' },
    qua: { name: 'quá · so, too', use: 'after (exclamation: ngon quá!) or before (too: quá đắt)' },
    hoi: { name: 'hơi · a bit', use: 'before the adjective: hơi mệt, hơi chật' },
    kha: { name: 'khá · quite, fairly', use: 'before the adjective: khá hay, khá xa' }
  },
  rules: {
    cmp_hon: ['hơn: more … than', 'Adjective + hơn + what you compare with. There is no separate “more”: đắt hơn (more expensive). nhiều after it means “much”: rẻ hơn nhiều.', 'Hà Nội lạnh hơn Sài Gòn.'],
    cmp_bang: ['bằng, như: as … as', 'Adjective + bằng (equal in measure) or như (alike) + what you compare with.', 'Anh ấy cao bằng tôi.'],
    cmp_nhat: ['nhất: the most', 'Adjective + nhất: the most. Add the group after it: ngon nhất ở đây, cao nhất lớp.', 'Đây là món ngon nhất ở quán này.'],
    cmp_kem: ['kém: less, worse than', 'kém means less good than, or lower than: Tôi nấu ăn kém mẹ tôi.', 'Lương của tôi kém anh ấy.'],
    deg_rat: ['rất: very, before the adjective', 'rất goes before an adjective or a verb of feeling: rất ngon, rất thích.', 'Món này rất ngon.'],
    deg_lam: ['lắm: very, after the adjective', 'lắm goes after the adjective and is common in speech: ngon lắm. In a negative it means “not very”: không đắt lắm.', 'Món này ngon lắm.'],
    deg_qua: ['quá: so! too', 'After the adjective, quá is an exclamation: Nóng quá! (It’s so hot!). Before it, quá means too: quá đắt (too expensive).', 'Đắt quá!'],
    deg_hoi: ['hơi: a bit', 'hơi goes before an adjective, often something negative: hơi mệt, hơi chật, hơi xa.', 'Cái áo này hơi chật.'],
    deg_kha: ['khá: quite', 'khá goes before an adjective: quite, fairly: khá hay, khá xa.', 'Phim này khá hay.']
  },
  fnote: q => `Needed: ${q.forms[q.a2]}.`,
  data: `
comp|Hà Nội lạnh ___ Sài Gòn.|Hanoi is colder than Saigon.|more … than|hon;bang;nhat|hon|hơn;bằng;nhất||cmp_hon|Sài Gòn|
comp|Anh ấy cao ___ tôi: chúng tôi đều cao một mét bảy mươi.|He is as tall as me: we’re both 1.70 m.|as … as|hon;bang;nhat|bang|hơn;bằng;nhất||cmp_bang|đều|
comp|Đây là món ngon ___ ở quán này.|This is the best dish in this restaurant.|the most|hon;bang;nhat|nhat|hơn;bằng;nhất||cmp_nhat|ở quán này|
comp|Em trai tôi chạy nhanh ___ tôi.|My little brother runs faster than me.|more … than|hon;bang;nhat|hon|hơn;bằng;nhất||cmp_hon|chạy nhanh|
comp|Phở ở đây ngon ___ phở Hà Nội.|The phở here is as good as in Hanoi.|as … as|nhu;nhat;kem|nhu|như;nhất;kém||cmp_bang|phở Hà Nội|
comp|Mùa hè là mùa nóng ___ trong năm.|Summer is the hottest season of the year.|the most|hon;bang;nhat|nhat|hơn;bằng;nhất||cmp_nhat|trong năm|
comp|Tiếng Việt có khó ___ tiếng Anh không?|Is Vietnamese harder than English?|more … than|hon;bang;nhat|hon|hơn;bằng;nhất||cmp_hon|tiếng Anh|
comp|Lương của tôi ___ lương của anh ấy.|My salary is the same as his.|equal|bang;hon;nhat|bang|bằng;hơn;nhất||cmp_bang|lương của anh ấy|
comp|Tôi nấu ăn ___ mẹ tôi nhiều.|I cook much worse than my mother.|worse than|kem;hon;nhat|kem|kém;hơn;nhất||cmp_kem|nấu ăn|
comp|Ai cao ___ lớp?|Who is the tallest in the class?|the most|hon;bang;nhat|nhat|hơn;bằng;nhất||cmp_nhat|lớp|
comp|Cái này rẻ ___ cái kia nhiều.|This one is much cheaper than that one.|more … than|hon;bang;nhat|hon|hơn;bằng;nhất||cmp_hon|cái kia|
comp|Cô ấy đẹp ___ hoa hậu.|She is as beautiful as a beauty queen.|like|nhu;nhat;kem|nhu|như;nhất;kém||cmp_bang|hoa hậu|
deg|Món này ___ ngon.|This dish is very tasty.|very (before)|rat;lam;hoi|rat|rất;lắm;hơi||deg_rat|ngon|
deg|Món này ngon ___.|This dish is really tasty.|very (after)|lam;rat;hoi|lam|lắm;rất;hơi||deg_lam|ngon|
deg|Nóng ___! Bật điều hòa đi.|It’s so hot! Turn on the air conditioning.|so!|qua;rat;hoi|qua|quá;rất;hơi||deg_qua|Bật điều hòa|
deg|Cái áo này ___ chật, anh có cỡ lớn hơn không?|This shirt is a bit tight; do you have a bigger size?|a bit|hoi;rat;lam|hoi|hơi;rất;lắm||deg_hoi|chật|
deg|Phim này ___ hay, bạn nên xem.|This film is quite good; you should see it.|quite|kha;qua;hoi|kha|khá;quá;hơi||deg_kha|hay|
deg|Đắt ___, tôi không mua đâu.|Too expensive, I’m not buying it.|too!|qua;rat;kha|qua|quá;rất;khá||deg_qua|không mua|
deg|Tôi ___ mệt, muốn nghỉ một chút.|I’m a bit tired; I want to rest for a moment.|a bit|hoi;qua;rat|hoi|hơi;quá;rất||deg_hoi|mệt|
deg|Cô ấy hát hay ___!|She sings so well!|so!|qua;rat;hoi|qua|quá;rất;hơi||deg_qua|hát hay|
deg|Ở đây không đông ___.|It isn’t very crowded here.|very (in a negative)|lam;rat;qua|lam|lắm;rất;quá||deg_lam|không đông|
deg|Tôi ___ thích bóng đá.|I really like football.|very|rat;lam;hoi|rat|rất;lắm;hơi||deg_rat|thích|
deg|Nhà bạn ___ xa trường, đi xe buýt mất bốn mươi phút.|Your house is quite far from the school: forty minutes by bus.|quite|kha;qua;lam|kha|khá;quá;lắm||deg_kha|xa trường|
`
});
