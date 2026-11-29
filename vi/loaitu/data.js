/* Loại từ · Classifiers. Format: see shared/lines.js. Many objects take cái or chiếc; distractors avoid the ones that would also be right. */
buildLine({
  id: 'vi-loai', step1: 'Which classifier?', step1Short: 'Classifier', scoreLabel: 'Classifiers right', autoParallel: true, labels: true,
  kinds: ['cai', 'con', 'chiec', 'quyen'],
  topics: {
    obj: 'cái, chiếc, quyển, tờ · Things',
    living: 'con, người, quả, cây · Animals, people, fruit',
    more: 'bức, căn, đôi, bài, bộ · More classifiers'
  },
  levels: { obj: 'A1', living: 'A1', more: 'A2' },
  opts: {
    cai: { name: 'cái · most things', use: 'the general classifier for objects: cái bàn, cái cốc, cái ô' },
    chiec: { name: 'chiếc · single items, vehicles', use: 'vehicles and one of a pair or set: chiếc xe máy, chiếc ô tô, chiếc điện thoại' },
    quyen: { name: 'quyển (cuốn) · books', use: 'books, notebooks, dictionaries: quyển sách, quyển vở. cuốn is the same, common in the south' },
    to: { name: 'tờ · sheets', use: 'flat sheets of paper: tờ giấy, tờ báo, tờ đơn' },
    con: { name: 'con · animals, and rivers, roads, knives', use: 'living animals: con mèo, con chó; also con sông, con đường, con dao' },
    nguoi: { name: 'người · people', use: 'counting people: ba người khách, một người bạn' },
    qua: { name: 'quả (trái) · fruit, round things', use: 'fruit and balls: quả cam, quả chuối, quả bóng. trái in the south' },
    cay: { name: 'cây · long thin things', use: 'pens, umbrellas, candles: cây bút, cây nến' },
    buc: { name: 'bức · pictures, letters, walls', use: 'bức tranh, bức thư, bức ảnh, bức tường' },
    can: { name: 'căn · houses, flats, rooms', use: 'căn nhà, căn hộ, căn phòng' },
    ngoi: { name: 'ngôi · houses, temples, stars', use: 'ngôi nhà, ngôi chùa, ngôi sao, ngôi trường' },
    doi: { name: 'đôi · a pair', use: 'things that come in twos: đôi giày, đôi đũa, đôi mắt' },
    bai: { name: 'bài · songs, lessons, texts', use: 'bài hát, bài học, bài báo, bài tập' },
    bo: { name: 'bộ · sets, films, outfits', use: 'bộ phim, bộ quần áo, bộ bàn ghế' },
    tam: { name: 'tấm · flat pieces', use: 'tấm ảnh, tấm vé, tấm thiệp, tấm gương' }
  },
  rules: {
    cl_count: ['Number + classifier + noun', 'To count a noun, put a classifier between the number and the noun: một cái bàn, hai con mèo, ba quyển sách. The classifier shows what kind of thing it is.', 'Tôi có hai con mèo.'],
    cl_cai: ['cái: the general classifier for things', 'cái goes with most inanimate objects: cái bàn, cái ghế, cái cốc, cái ô. In speech it is also used before này / kia to point at a thing: cái này.', 'Tôi mua một cái bàn mới.'],
    cl_chiec: ['chiếc: vehicles and single items', 'chiếc is used for vehicles (xe đạp, xe máy, ô tô, máy bay) and for one item of a pair or set (chiếc giày, chiếc đũa). For many objects cái and chiếc are both possible.', 'Anh ấy có hai chiếc xe máy.'],
    cl_quyen: ['quyển, cuốn: books', 'quyển (northern) and cuốn (southern) are the classifiers for books and anything bound: quyển sách, quyển vở, quyển từ điển.', 'Cho tôi mượn quyển sách này.'],
    cl_to: ['tờ: sheets of paper', 'tờ is for flat sheets: tờ giấy, tờ báo, tờ đơn, tờ lịch.', 'Bố đọc một tờ báo.'],
    cl_con: ['con: animals (and a few things that move)', 'con is the classifier for animals: con mèo, con chó, con chim, con cá. It is also used for rivers, roads and knives: con sông, con đường, con dao.', 'Nhà tôi có một con mèo.'],
    cl_nguoi: ['người: people', 'People are counted with người: bốn người, ba người khách, một người bạn.', 'Gia đình tôi có bốn người.'],
    cl_qua: ['quả, trái: fruit and round things', 'quả (northern) and trái (southern) go with fruit and round objects: quả cam, quả chuối, quả bóng, quả trứng.', 'Tôi ăn hai quả chuối.'],
    cl_cay: ['cây: long thin things', 'cây is the classifier for long, thin things: cây bút, cây nến, cây đàn. (cây is also the word for tree.)', 'Cho tôi mượn một cây bút.'],
    cl_buc: ['bức: pictures, letters, walls', 'bức goes with flat things you look at or read: bức tranh, bức thư, bức ảnh, bức tường.', 'Tôi vừa nhận được một bức thư.'],
    cl_house: ['căn, ngôi: buildings', 'căn is used for houses, flats and rooms you live in (căn nhà, căn hộ, căn phòng); ngôi for houses, temples, schools and stars (ngôi nhà, ngôi chùa, ngôi sao).', 'Chúng tôi thuê một căn hộ.'],
    cl_doi: ['đôi: a pair', 'đôi counts things that come in pairs: đôi giày, đôi đũa, đôi tất, đôi mắt.', 'Em mua một đôi giày mới.'],
    cl_bai: ['bài: songs, lessons, texts', 'bài goes with things you sing, learn or read: bài hát, bài học, bài báo, bài tập.', 'Cô ấy hát một bài rất hay.'],
    cl_bo: ['bộ: sets, films, outfits', 'bộ is for sets of things that belong together: bộ quần áo, bộ bàn ghế, bộ phim (a film), bộ sách.', 'Hôm qua tôi xem một bộ phim hay.'],
    cl_tam: ['tấm: flat pieces', 'tấm is used for flat, thin pieces: tấm ảnh, tấm vé, tấm thiệp, tấm gương.', 'Tôi chụp một tấm ảnh.']
  },
  fnote: q => `${q.hint}: ${q.forms[q.a2]}.`,
  data: `
obj|Tôi mua một ___ bàn mới.|I bought a new table.|table|cai;con;quyen;to|cai|cái;con;quyển;tờ||cl_cai|bàn|
obj|Anh ấy có hai ___ xe máy.|He has two motorbikes.|motorbike|chiec;con;quyen;to|chiec|chiếc;con;quyển;tờ||cl_chiec|xe máy|
obj|Cho tôi mượn ___ sách này.|Lend me this book.|book|quyen;cai;to;con|quyen|quyển;cái;tờ;con||cl_quyen|sách|cuốn sách is also right.
obj|Mỗi sáng bố đọc một ___ báo.|Every morning Dad reads a newspaper.|newspaper|to;quyen;cai;con|to|tờ;quyển;cái;con||cl_to|báo|
obj|Trên bàn có ba ___ cốc.|There are three glasses on the table.|glass|cai;con;to;quyen|cai|cái;con;tờ;quyển||cl_cai|cốc|
obj|Tôi cần một ___ giấy.|I need a sheet of paper.|paper|to;quyen;con;chiec|to|tờ;quyển;con;chiếc||cl_to|giấy|
obj|Em muốn mua một ___ điện thoại mới.|I want to buy a new phone.|phone|chiec;con;to;quyen|chiec|chiếc;con;tờ;quyển||cl_chiec|điện thoại|cái điện thoại is also used in speech.
obj|Tôi có hai ___ từ điển.|I have two dictionaries.|dictionary|quyen;to;con;chiec|quyen|quyển;tờ;con;chiếc||cl_quyen|từ điển|
obj|Bạn có ___ ô không?|Have you got an umbrella?|umbrella|cai;con;to;quyen|cai|cái;con;tờ;quyển||cl_cai|ô|
obj|Anh ấy vừa mua một ___ ô tô.|He has just bought a car.|car|chiec;con;to;quyen|chiec|chiếc;con;tờ;quyển||cl_chiec|ô tô|
obj|Anh điền vào ___ đơn này nhé.|Please fill in this form.|form|to;quyen;con;chiec|to|tờ;quyển;con;chiếc||cl_to|đơn|
obj|Có một ___ máy bay trên trời.|There’s a plane in the sky.|plane|chiec;con;to;quyen|chiec|chiếc;con;tờ;quyển||cl_chiec|máy bay|
obj|Tôi để quên ___ ví ở nhà.|I left my wallet at home.|wallet|cai;con;to;quyen|cai|cái;con;tờ;quyển||cl_cai|ví|
living|Nhà tôi có một ___ mèo.|We have a cat at home.|cat|con;cai;chiec;nguoi|con|con;cái;chiếc;người||cl_con|mèo|
living|Gia đình tôi có bốn ___.|There are four people in my family.|people|nguoi;con;cai;chiec|nguoi|người;con;cái;chiếc||cl_nguoi|Gia đình|
living|Trong vườn có ba ___ chó.|There are three dogs in the garden.|dog|con;cai;chiec;qua|con|con;cái;chiếc;quả||cl_con|chó|
living|Tôi ăn hai ___ chuối.|I ate two bananas.|banana|qua;con;cai;cay|qua|quả;con;cái;cây||cl_qua|chuối|trái chuối in the south.
living|Cho tôi mượn một ___ bút.|Lend me a pen.|pen|cay;con;qua;to|cay|cây;con;quả;tờ||cl_cay|bút|cái bút is also common in the north.
living|Hôm qua tôi gặp một ___ bạn cũ.|Yesterday I met an old friend.|friend|nguoi;con;cai;chiec|nguoi|người;con;cái;chiếc||cl_nguoi|bạn cũ|
living|Đây là một ___ sông rất dài.|This is a very long river.|river|con;cai;chiec;qua|con|con;cái;chiếc;quả||cl_con|sông|Rivers and roads take con.
living|Mẹ mua năm ___ cam.|Mum bought five oranges.|orange|qua;con;cai;to|qua|quả;con;cái;tờ||cl_qua|cam|
living|Có một ___ chim trên cây.|There’s a bird in the tree.|bird|con;cai;qua;chiec|con|con;cái;quả;chiếc||cl_con|chim|
living|Ở đây có ba ___ khách đang chờ.|There are three customers waiting here.|customer|nguoi;con;cai;chiec|nguoi|người;con;cái;chiếc||cl_nguoi|khách|
living|Anh cứ đi theo ___ đường này.|Just follow this road.|road|con;cai;chiec;qua|con|con;cái;chiếc;quả||cl_con|đường|
living|Tôi muốn mua một ___ dưa hấu.|I’d like to buy a watermelon.|watermelon|qua;con;cay;to|qua|quả;con;cây;tờ||cl_qua|dưa hấu|
living|Ông nuôi mười ___ gà.|Grandad keeps ten chickens.|chicken|con;cai;qua;nguoi|con|con;cái;quả;người||cl_con|gà|
more|Tôi vừa nhận được một ___ thư.|I’ve just got a letter.|letter|buc;bai;doi;bo|buc|bức;bài;đôi;bộ||cl_buc|thư|
more|Chúng tôi thuê một ___ hộ ở Sài Gòn.|We rent a flat in Saigon.|flat|can;doi;bai;buc|can|căn;đôi;bài;bức||cl_house|hộ|
more|Em mua một ___ giày mới.|I bought a new pair of shoes.|pair of shoes|doi;bo;bai;buc|doi|đôi;bộ;bài;bức||cl_doi|giày|
more|Cô ấy hát một ___ hát rất hay.|She sang a lovely song.|song|bai;bo;buc;doi|bai|bài;bộ;bức;đôi||cl_bai|hát|
more|Anh ấy mặc một ___ com-lê rất đẹp.|He’s wearing a very nice suit.|suit|bo;doi;bai;buc|bo|bộ;đôi;bài;bức||cl_bo|com-lê|
more|Treo ___ tranh này lên tường đi.|Hang this painting on the wall.|painting|buc;bai;doi;bo|buc|bức;bài;đôi;bộ||cl_buc|tranh|
more|Tôi muốn chụp một ___ ảnh ở đây.|I want to take a photo here.|photo|tam;bai;doi;bo|tam|tấm;bài;đôi;bộ||cl_tam|ảnh|bức ảnh is also right.
more|Hôm nay chúng ta học ___ ba.|Today we’re studying lesson three.|lesson|bai;bo;buc;doi|bai|bài;bộ;bức;đôi||cl_bai|ba|
more|Mỗi người cần một ___ đũa.|Everyone needs a pair of chopsticks.|chopsticks|doi;bo;bai;buc|doi|đôi;bộ;bài;bức||cl_doi|đũa|
more|Đó là một ___ chùa cổ.|That’s an old pagoda.|pagoda|ngoi;doi;bai;tam|ngoi|ngôi;đôi;bài;tấm||cl_house|chùa|
more|Hôm qua tôi xem một ___ phim hay.|Yesterday I watched a good film.|film|bo;bai;doi;buc|bo|bộ;bài;đôi;bức||cl_bo|phim|
more|Anh có hai ___ vé xem hòa nhạc không?|Have you got two concert tickets?|ticket|tam;doi;bai;bo|tam|tấm;đôi;bài;bộ||cl_tam|vé|
more|Nhà tôi có một ___ bàn ghế mới.|We have a new table-and-chairs set.|set|bo;doi;bai;buc|bo|bộ;đôi;bài;bức||cl_bo|bàn ghế|
`
});
