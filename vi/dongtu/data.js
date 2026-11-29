/* Động từ · Can, must, direction, result. Format: see shared/lines.js. */
buildLine({
  id: 'vi-dong', step1: 'Which word?', step1Short: 'Word', scoreLabel: 'Choices right', autoParallel: true, labels: true,
  kinds: ['phai', 'nen', 'muon'],
  topics: {
    modal: 'phải, nên, cần, có thể, được · Must, should, can',
    dir: 'ra, vào, lên, xuống, về, sang, lại · Direction',
    res: 'xong, thấy, hết, được, ra · Result'
  },
  levels: { modal: 'A2', dir: 'B1', res: 'B1' },
  opts: {
    phai: { name: 'phải · must, have to', use: 'an obligation: Tôi phải đi làm' },
    nen: { name: 'nên · should', use: 'advice: Bạn nên nghỉ ngơi' },
    muon: { name: 'muốn · want', use: 'a wish: Tôi muốn đi Sa Pa' },
    can: { name: 'cần · need', use: 'a need: Tôi cần thêm thời gian' },
    cothe: { name: 'có thể · can, may, possibly', use: 'possible or able: Anh có thể giúp tôi không? Chiều nay có thể mưa' },
    duoc: { name: 'được · allowed, able', use: 'before a verb: allowed (không được hút thuốc); after a verb: able to (nói được, không ngủ được)' },
    vao: { name: 'vào · in, into (and south)', use: 'into a place; also travelling south: vào Sài Gòn' },
    ra: { name: 'ra · out (and north)', use: 'out of a place; also travelling north: ra Hà Nội; and figuring out: hiểu ra' },
    len: { name: 'lên · up', use: 'upwards: đi lên tầng năm, đứng lên' },
    xuong: { name: 'xuống · down', use: 'downwards: đi xuống, ngồi xuống' },
    ve: { name: 'về · back, home', use: 'back to where you belong: về nhà, về quê, về nước' },
    sang: { name: 'sang · across, over (abroad)', use: 'across or to another country: sang Mỹ, sang nhà hàng xóm' },
    lai: { name: 'lại · back, again', use: 'returning or again: quay lại, làm lại' },
    xong: { name: 'xong · finished', use: 'after the verb: the action is finished: làm xong, ăn xong' },
    thay: { name: 'thấy · perceive, find', use: 'after see, hear, find verbs: nhìn thấy, nghe thấy, tìm thấy' },
    het: { name: 'hết · all used up', use: 'after the verb: none left: ăn hết, tiêu hết' },
    mat: { name: 'mất · lost, gone', use: 'after a verb: lost or gone: đánh mất, quên mất' }
  },
  rules: {
    md_phai: ['phải: must', 'phải before the verb: an obligation. không phải + verb: don’t have to.', 'Mai tôi phải dậy sớm.'],
    md_nen: ['nên: should', 'nên before the verb gives advice. không nên: shouldn’t.', 'Bạn nên uống nhiều nước.'],
    md_muon: ['muốn: want', 'muốn before a verb or noun: want (to).', 'Tôi muốn đi Sa Pa.'],
    md_can: ['cần: need', 'cần before a verb or noun: need (to).', 'Tôi cần thêm thời gian.'],
    md_cothe: ['có thể: can, may, possibly', 'có thể before the verb: able to, allowed to, or possibly. Polite requests: Anh có thể … được không?', 'Chiều nay có thể mưa.'],
    md_duoc: ['được: allowed, or able', 'Before a verb, được means allowed (không được: not allowed). After a verb it means able to: Tôi nói được tiếng Việt. Tôi không ngủ được.', 'Ở đây không được hút thuốc.'],
    dir_word: ['Direction words after a verb', 'Vietnamese adds a direction after verbs of movement: đi vào (go in), chạy ra (run out), đi lên (go up), ngồi xuống (sit down), đi về (go back), quay lại (come back).', 'Mời anh vào nhà.'],
    dir_ns: ['ra Bắc, vào Nam: north and south', 'Travelling north (towards Hanoi) is ra; travelling south (towards Saigon) is vào. Going back home is về; going abroad is sang.', 'Từ Huế chúng tôi đi vào Sài Gòn.'],
    res_xong: ['xong: finished', 'xong after a verb says the action is finished. With chưa: Em làm xong chưa?', 'Tôi làm xong bài tập rồi.'],
    res_thay: ['thấy: perceived, found', 'After nhìn (look), nghe (listen), tìm (look for), thấy says you actually saw, heard or found it.', 'Tôi tìm thấy chìa khóa rồi.'],
    res_het: ['hết: all gone', 'hết after the verb: all of it, nothing left: ăn hết, tiêu hết tiền.', 'Tiền tiêu hết rồi.'],
    res_duoc: ['được, không … được: managed, couldn’t', 'được after a verb says you were able to do it; không + verb + được: couldn’t.', 'Tôi không ngủ được vì ồn quá.'],
    res_mat: ['mất: lost, gone', 'mất after a verb says something is lost or gone: đánh mất (lose), quên mất (forget completely).', 'Tôi đánh mất ví rồi.'],
    res_ra: ['ra: figured out, realised', 'ra after verbs of thinking: hiểu ra (finally understand), nhận ra (recognise), nghĩ ra (think of).', 'À, mình hiểu ra rồi!']
  },
  fnote: q => `Needed: ${q.forms[q.a2]}.`,
  data: `
modal|Mai tôi ___ dậy sớm vì có họp.|I have to get up early tomorrow because there’s a meeting.|must|phai;nen;muon|phai|phải;nên;muốn||md_phai|vì có họp|
modal|Bạn ___ uống nhiều nước hơn.|You should drink more water.|should|phai;nen;muon|nen|phải;nên;muốn||md_nen|uống nhiều nước|
modal|Tôi ___ đi Sa Pa vào mùa thu.|I want to go to Sa Pa in autumn.|want|phai;nen;muon|muon|phải;nên;muốn||md_muon|đi Sa Pa|
modal|Ở đây không ___ hút thuốc.|Smoking isn’t allowed here.|allowed|duoc;phai;nen|duoc|được;phải;nên||md_duoc|hút thuốc|
modal|Anh ___ nói chậm hơn được không?|Could you speak more slowly?|can|cothe;phai;nen|cothe|có thể;phải;nên||md_cothe|được không|
modal|Bạn ___ đi khám bác sĩ đi.|You should go and see a doctor.|should|nen;phai;muon|nen|nên;phải;muốn||md_nen|đi khám|
modal|Tôi ___ thêm thời gian để suy nghĩ.|I need more time to think.|need|can;phai;muon|can|cần;phải;muốn||md_can|thêm thời gian|
modal|Theo luật, trẻ em ___ đội mũ bảo hiểm.|By law, children must wear a helmet.|must|phai;nen;muon|phai|phải;nên;muốn||md_phai|Theo luật|
modal|Chiều nay ___ mưa, mang ô đi.|It may rain this afternoon; take an umbrella.|may|cothe;phai;nen|cothe|có thể;phải;nên||md_cothe|Chiều nay|
modal|Em ___ ăn thêm không?|Do you want some more?|want|muon;phai;nen|muon|muốn;phải;nên||md_muon|ăn thêm|
modal|Tôi nói ___ một chút tiếng Việt.|I can speak a little Vietnamese.|able to|duoc;phai;nen|duoc|được;phải;nên||md_duoc|một chút|
modal|Bạn không ___ trả tiền, tôi mời.|You don’t have to pay; it’s my treat.|have to|phai;nen;muon|phai|phải;nên;muốn||md_phai|tôi mời|
dir|Mời anh ___ nhà.|Please come in.|in|vao;ra;len;xuong|vao|vào;ra;lên;xuống||dir_word|Mời anh|
dir|Anh ấy đi ___ ngoài mua đồ.|He went out to buy things.|out|ra;vao;len;xuong|ra|ra;vào;lên;xuống||dir_word|ngoài|
dir|Thang máy hỏng, chúng ta phải đi bộ ___ tầng năm.|The lift is broken; we’ll have to walk up to the fifth floor.|up|len;xuong;ra;vao|len|lên;xuống;ra;vào||dir_word|tầng năm|
dir|Cẩn thận khi đi ___ cầu thang.|Be careful going down the stairs.|down|xuong;len;ra;vao|xuong|xuống;lên;ra;vào||dir_word|cầu thang|
dir|Tết này tôi ___ quê.|This Tết I’m going back to my home town.|back home|ve;ra;vao;len|ve|về;ra;vào;lên||dir_ns|quê|
dir|Năm ngoái anh ấy ___ Mỹ học.|Last year he went over to America to study.|over (abroad)|sang;ve;ra;len|sang|sang;về;ra;lên||dir_ns|Mỹ|
dir|Mọi người đứng ___!|Everyone stand up!|up|len;xuong;ra;vao|len|lên;xuống;ra;vào||dir_word|đứng|
dir|Mời bác ngồi ___.|Please sit down.|down|xuong;len;ra;vao|xuong|xuống;lên;ra;vào||dir_word|ngồi|
dir|Lấy sách ___ khỏi cặp đi.|Take your book out of your bag.|out|ra;vao;len;xuong|ra|ra;vào;lên;xuống||dir_word|khỏi cặp|
dir|Ngày mai anh nhớ quay ___ nhé.|Remember to come back tomorrow.|back|lai;ra;len;vao|lai|lại;ra;lên;vào||dir_word|quay|
dir|Từ Huế, chúng tôi đi ___ Sài Gòn.|From Huế we went (south) to Saigon.|south|vao;ra;len;sang|vao|vào;ra;lên;sang||dir_ns|Sài Gòn|Going south is vào.
dir|Năm sau tôi sẽ chuyển từ Sài Gòn ___ Hà Nội.|Next year I’ll move from Saigon (north) to Hanoi.|north|ra;vao;len;sang|ra|ra;vào;lên;sang||dir_ns|Hà Nội|Going north is ra.
res|Tôi làm ___ bài tập rồi.|I’ve finished the homework.|finished|xong;thay;het;mat|xong|xong;thấy;hết;mất||res_xong|bài tập|
res|Anh có nghe ___ tiếng gì không?|Did you hear a noise?|heard|thay;xong;het;mat|thay|thấy;xong;hết;mất||res_thay|tiếng gì|
res|Ăn ___ cơm rồi, nấu thêm đi.|The rice is all gone; cook some more.|all gone|het;xong;thay;mat|het|hết;xong;thấy;mất||res_het|cơm rồi|
res|Cuối cùng tôi cũng tìm ___ chìa khóa.|I finally found the key.|found|thay;xong;het;mat|thay|thấy;xong;hết;mất||res_thay|chìa khóa|
res|Tôi đánh ___ ví rồi.|I’ve lost my wallet.|lost|mat;het;xong;thay|mat|mất;hết;xong;thấy||res_mat|ví|
res|Tôi không ngủ ___ vì ồn quá.|I couldn’t sleep because it was so noisy.|able to|duoc;xong;het;thay|duoc|được;xong;hết;thấy||res_duoc|vì ồn quá|
res|Em viết ___ bài luận chưa?|Have you finished writing the essay?|finished|xong;thay;mat|xong|xong;thấy;mất||res_xong|bài luận|
res|Bạn đã nhìn ___ biển chưa?|Have you seen the sea yet?|seen|thay;xong;mat|thay|thấy;xong;mất||res_thay|biển|
res|Tiền tiêu ___ rồi.|The money is all spent.|all gone|het;xong;thay|het|hết;xong;thấy||res_het|Tiền tiêu|
res|À, mình hiểu ___ rồi!|Oh, now I get it!|figured out|ra;het;thay|ra|ra;hết;thấy||res_ra|hiểu|
res|Xin lỗi, tôi quên ___ tên anh.|Sorry, I’ve completely forgotten your name.|forgotten|mat;het;xong|mat|mất;hết;xong||res_mat|quên|
res|Anh ấy nói nhỏ quá, tôi không nghe ___.|He speaks too quietly; I can’t hear him.|able to|duoc;xong;het|duoc|được;xong;hết||res_duoc|không nghe|
`
});
