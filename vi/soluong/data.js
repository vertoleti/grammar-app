/* Số lượng & chỉ định · Plural, quantity, this and that. Format: see shared/lines.js. */
buildLine({
  id: 'vi-luong', step1: 'Which word?', step1Short: 'Word', scoreLabel: 'Choices right', autoParallel: true, labels: true,
  kinds: ['cac', 'nhung'],
  topics: {
    pl: 'các or những · Plural',
    each: 'mỗi, mọi, cả, tất cả · Each, every, all',
    dem: 'này, kia, đó, đây · This and that',
    qty: 'vài, nhiều, ít, một chút · A few, a lot, a little'
  },
  levels: { pl: 'A2', each: 'A2', dem: 'A1', qty: 'A1' },
  opts: {
    cac: { name: 'các · all (of a known group)', use: 'every member of a group you both know, and when addressing people: các bạn, các nước Đông Nam Á' },
    nhung: { name: 'những · some, a number of', use: 'some of a kind, not all; also before a description: những người bạn, những món tôi thích' },
    moi: { name: 'mỗi · each', use: 'each one separately: mỗi người một vé, mỗi sáng' },
    moiall: { name: 'mọi · every, all', use: 'every one, all together: mọi người, mọi thứ' },
    ca: { name: 'cả · the whole', use: 'the whole of something: cả ngày, cả gia đình' },
    tatca: { name: 'tất cả · all', use: 'all of them, or everything: tất cả các sinh viên, ăn tất cả' },
    nay: { name: 'này · this', use: 'after the noun, near the speaker: quyển sách này' },
    kia: { name: 'kia · that (over there)', use: 'something you can see, further away: ngôi nhà kia' },
    do: { name: 'đó, ấy · that (known)', use: 'something already mentioned or not here: cái quán đó, lúc đó' },
    day: { name: 'đây · here, this (on its own)', use: 'on its own, not after a noun: Đây là bạn tôi. ở đây' },
    vai: { name: 'vài · a few', use: 'a small number of countable things: vài ngày, vài từ' },
    nhieu: { name: 'nhiều · a lot, many', use: 'many or much: nhiều xe máy, uống nhiều' },
    it: { name: 'ít · few, little', use: 'not many, not much: ít khách, ít tiền' },
    motchut: { name: 'một chút · a little, a moment', use: 'a little of something, a short time: một chút đường, chờ một chút' }
  },
  rules: {
    pl_none: ['Nouns don’t change for plural', 'Vietnamese nouns have no plural ending: sách is “book” or “books”. A plural word before the noun is only added when it matters.', 'Tôi có sách. Tôi có những quyển sách hay.'],
    pl_cac: ['các: all of a known group', 'các means all the members of a group the listener can identify, and is used to address people: các bạn, các em, các anh chị.', 'Các sinh viên năm nhất phải đến lúc tám giờ.'],
    pl_nhung: ['những: some, a number of', 'những means a number of them, not necessarily all, and often comes before a description: những món ăn tôi thích nhất.', 'Tôi có những người bạn ở Đà Lạt.'],
    each_moi: ['mỗi: each', 'mỗi singles out each one separately and is used for “every” with time words: mỗi sáng, mỗi ngày, mỗi người một vé.', 'Tôi uống cà phê mỗi sáng.'],
    each_moiall: ['mọi: every, all', 'mọi takes all of them together, often with đều: Mọi người đều thích anh ấy. mọi thứ = everything.', 'Mọi thứ ở đây đều đắt.'],
    each_ca: ['cả: the whole', 'cả + noun is the whole of it: cả ngày (the whole day), cả gia đình (the whole family), cả lớp.', 'Cả gia đình đi Đà Nẵng.'],
    each_tatca: ['tất cả: all', 'tất cả means all of them; before a noun it is usually followed by các: tất cả các sinh viên. On its own: everything.', 'Tôi đã ăn tất cả rồi.'],
    dem_nay: ['này: this', 'Demonstratives come after the noun: quyển sách này (this book), năm nay (this year).', 'Quyển sách này của ai?'],
    dem_kia: ['kia: that over there', 'kia points at something you can see, further away from both of you.', 'Ngôi nhà kia là nhà tôi.'],
    dem_do: ['đó, ấy: that (already known)', 'đó and ấy refer to something mentioned before or not in sight, and to times: lúc đó (then), hôm đó.', 'Lúc đó tôi còn là sinh viên.'],
    dem_day: ['đây: this, here (on its own)', 'đây stands alone, not after a noun: Đây là … (This is …), ở đây (here). After a noun, use này.', 'Đây là bạn tôi.'],
    qty_vai: ['vài: a few', 'vài (or mấy, một vài) means a small number of countable things.', 'Tôi chỉ biết vài từ tiếng Việt.'],
    qty_nhieu: ['nhiều and ít: a lot and a little', 'nhiều (many, much) and ít (few, little) go before a noun or after a verb: nhiều người, uống ít.', 'Ở Hà Nội có nhiều xe máy.'],
    qty_chut: ['một chút: a little, a moment', 'một chút is a small amount of something you don’t count, or a short time: một chút đường, chờ một chút.', 'Chờ tôi một chút nhé!']
  },
  fnote: q => `Needed: ${q.forms[q.a2]}.`,
  data: `
pl|___ bạn có khỏe không?|How are you all?|you all|cac;nhung|cac|Các;Những||pl_cac|bạn có khỏe|
pl|Tôi có ___ người bạn ở Đà Lạt.|I have some friends in Da Lat.|some|cac;nhung|nhung|các;những||pl_nhung|người bạn|
pl|___ sinh viên năm nhất phải đến lúc tám giờ.|All the first-year students must come at eight.|all (of them)|cac;nhung|cac|Các;Những||pl_cac|năm nhất|
pl|Đây là ___ món ăn tôi thích nhất.|These are the dishes I like most.|the ones (+ description)|cac;nhung|nhung|các;những||pl_nhung|tôi thích nhất|
pl|Mời ___ anh chị ngồi.|Please take a seat, everyone.|all of you|cac;nhung|cac|các;những||pl_cac|anh chị|
pl|Có ___ ngày tôi không muốn làm gì cả.|There are days when I don’t want to do anything.|some|cac;nhung|nhung|các;những||pl_nhung|ngày|
pl|___ nước Đông Nam Á đều có mùa mưa.|All the countries of Southeast Asia have a rainy season.|all (of them)|cac;nhung|cac|Các;Những||pl_cac|đều|đều (all, both) signals the whole group.
pl|Hôm qua có ___ người lạ đến tìm anh.|Yesterday some strangers came looking for you.|some|cac;nhung|nhung|các;những||pl_nhung|người lạ|
pl|Cảm ơn ___ em đã đến.|Thank you all for coming. (to pupils)|you all|cac;nhung|cac|các;những||pl_cac|đã đến|
each|___ người một vé.|One ticket per person.|each|moi;moiall;ca;tatca|moi|Mỗi;Mọi;Cả;Tất cả||each_moi|một vé|
each|___ người đều thích anh ấy.|Everyone likes him.|every|moi;moiall;ca;tatca|moiall|Mỗi;Mọi;Cả;Tất cả||each_moiall|đều|
each|Tôi uống cà phê ___ sáng.|I have coffee every morning.|each|moi;moiall;ca;tatca|moi|mỗi;mọi;cả;tất cả||each_moi|sáng|
each|___ gia đình đi du lịch Đà Nẵng.|The whole family went on a trip to Da Nang.|the whole|moi;moiall;ca;tatca|ca|Mỗi;Mọi;Cả;Tất cả||each_ca|gia đình|
each|Tôi đã mua ___ rồi, không cần mua thêm.|I’ve bought everything; no need to buy more.|everything|moi;moiall;ca;tatca|tatca|mỗi;mọi;cả;tất cả||each_tatca|đã mua|
each|___ thứ ở đây đều đắt.|Everything here is expensive.|every|moi;moiall;ca;tatca|moiall|Mỗi;Mọi;Cả;Tất cả||each_moiall|thứ|
each|Anh ấy làm việc ___ ngày không nghỉ.|He worked the whole day without a break.|the whole|moi;moiall;ca;tatca|ca|mỗi;mọi;cả;tất cả||each_ca|ngày|
each|___ các sinh viên đã nộp bài.|All the students have handed in their work.|all|moi;moiall;ca;tatca|tatca|Mỗi;Mọi;Cả;Tất cả||each_tatca|các sinh viên|
each|___ phòng có một cái giường và một cái bàn.|Each room has a bed and a table.|each|moi;moiall;ca;tatca|moi|Mỗi;Mọi;Cả;Tất cả||each_moi|phòng|
dem|Quyển sách ___ của ai?|Whose is this book?|this|nay;kia;do|nay|này;kia;đó||dem_nay|Quyển sách|
dem|Ngôi nhà ___ ở bên kia sông là nhà tôi.|That house across the river is mine.|that, over there|nay;kia;do|kia|này;kia;đó||dem_kia|bên kia sông|
dem|___ là bạn tôi, anh Minh.|This is my friend, Minh.|this (introducing)|day;kia;do|day|Đây;Kia;Đó||dem_day|là bạn tôi|
dem|Bạn còn nhớ cái quán ___ không? Quán mình đi tuần trước.|Do you remember that café? The one we went to last week.|that (we both know)|do;nay;kia|do|đó;này;kia||dem_do|tuần trước|
dem|Lấy giúp tôi cái cốc ___ với.|Could you pass me that glass over there?|that, over there|kia;nay;day|kia|kia;này;đây||dem_kia|cái cốc|
dem|Năm ___ tôi sẽ đi Nhật.|This year I’ll go to Japan.|this|nay;kia;do|nay|nay;kia;đó||dem_nay|Năm|
dem|Lúc ___ tôi còn là sinh viên.|At that time I was still a student.|that (time)|do;nay;kia|do|đó;này;kia||dem_do|Lúc|
dem|Ở ___ có bán vé không?|Do you sell tickets here?|here|day;kia;do|day|đây;kia;đó||dem_day|Ở|
dem|Món ___ ngon quá! Món gì vậy?|This dish is delicious! What is it?|this|nay;kia;do|nay|này;kia;đó||dem_nay|Món|
qty|Tôi chỉ biết ___ từ tiếng Việt.|I only know a few Vietnamese words.|a few|vai;nhieu;motchut|vai|vài;nhiều;một chút||qty_vai|từ tiếng Việt|
qty|Ở Hà Nội có ___ xe máy.|There are lots of motorbikes in Hanoi.|lots|nhieu;vai;it|nhieu|nhiều;vài;ít||qty_nhieu|xe máy|
qty|Cho tôi ___ đường thôi.|Just a little sugar for me.|a little|motchut;vai;nhieu|motchut|một chút;vài;nhiều||qty_chut|đường thôi|
qty|Tôi ở Huế ___ ngày.|I stayed in Huế for a few days.|a few|vai;nhieu;motchut|vai|vài;nhiều;một chút||qty_vai|ngày|
qty|Hôm nay quán có ___ khách quá.|There are so few customers today.|few|it;nhieu;vai|it|ít;nhiều;vài||qty_nhieu|khách quá|
qty|Chờ tôi ___ nhé!|Wait for me a moment!|a moment|motchut;vai;nhieu|motchut|một chút;vài;nhiều||qty_chut|Chờ tôi|
qty|Anh ấy uống ___ bia quá.|He drinks too much beer.|a lot|nhieu;it;vai|nhieu|nhiều;ít;vài||qty_nhieu|bia quá|
qty|Bạn nên ăn ___ muối thôi.|You should eat less salt. (only a little)|little|it;nhieu;vai|it|ít;nhiều;vài||qty_nhieu|muối thôi|
`
});
