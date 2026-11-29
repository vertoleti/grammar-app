/* Harder tasks for Vietnamese. Format: see shared/challenge.js. Areas get vi- added (loai → vi-loai). */
window.CHALLENGE = {
  id: 'vi-chal',
  topics: {
    mix: 'Several rules in one sentence',
    order: 'Word order',
    rewrite: 'Rewrite: connectors, bị / được, reported questions',
    fix: 'Find the mistake'
  },
  levels: { mix: 'A2', order: 'A2', rewrite: 'B1', fix: 'A2' },
  data: `
= mix | A2 | gaps
> Hôm qua tôi {1} mua hai {2} sách ở hiệu sách gần {3}.
~ Yesterday I bought two books at the bookshop near my house.
1 | đã | thoi:past | hôm qua points to the past: đã. | sẽ = time:future ; đang = time:in progress ; sắp = time:about to
2 | quyển / cuốn | loai:quyển | Books take quyển (or cuốn). | con = classifier:con ; tờ = classifier:tờ ; chiếc = classifier:chiếc
3 | nhà tôi | luong:owner after the noun | The owner follows the noun: nhà tôi. | tôi nhà = order:owner before the noun ; nhà của = form:incomplete ; tôi của nhà = order:owner before the noun

= mix | A2 | gaps
> Em {1} ăn cơm {2}? — Dạ, em ăn {3} ạ.
~ Have you eaten yet? — Yes, I have.
1 | đã | thoi:đã … chưa | “… yet?” is đã … chưa. | sẽ = time:future ; đang = time:in progress ; sắp = time:about to
2 | chưa | hoi:chưa | Asking whether it has happened yet: chưa. | không = neg:không ; à = particle:à ; nhé = particle:nhé
3 | rồi | thoi:rồi | The answer “yes, already” is rồi. | chưa = time:not yet ; nữa = time:any more ; xong = result:xong without rồi

= mix | A2 | gaps
> Cháu chào {1} ạ! {2} có khỏe không ạ?
~ Hello, Grandma! Are you well?
1 | bà | xung:bà | An elderly woman is bà; you call yourself cháu. | chị = address:chị ; em = address:em ; cô = address:cô
2 | Bà | xung:bà | Keep the same word for “you” all through: bà. | Bạn = address:bạn ; Chị = address:chị ; Cháu = address:cháu

= mix | A2 | gaps
> Trong vườn có ba {1} gà và một {2} bàn đá rất {3}.
~ In the garden there are three chickens and a very old stone table.
1 | con | loai:con | Animals take con. | cái = classifier:cái ; quả = classifier:quả ; chiếc = classifier:chiếc
2 | cái | loai:cái | The general classifier for things: cái bàn. | con = classifier:con ; quả = classifier:quả ; tờ = classifier:tờ
3 | cũ | sosanh:adjective after the noun | Adjectives follow the noun and need no là: bàn đá rất cũ. | là cũ = order:là before an adjective ; cũ là = order:là after an adjective ; cũ hơn = compare:hơn without a comparison

= mix | B1 | gaps
> Vì trời mưa to {1} chúng tôi {2} ở nhà, không đi biển {3}.
~ Because it was raining hard, we stayed at home and didn’t go to the beach after all.
1 | nên | noi:nên | After vì, the result starts with nên. | thì = conn:thì ; nhưng = conn:nhưng ; để = conn:để
2 | đã | thoi:past | A finished past event: đã. | sẽ = time:future ; sắp = time:about to ; vẫn = time:still
3 | nữa | thoi:nữa | không … nữa: not after all, not any more. | rồi = time:already ; chưa = time:not yet ; đâu = question:đâu

= mix | B1 | gaps
> Hôm qua anh ấy {1} mất xe máy, may mà {2} cảnh sát tìm {3}.
~ Yesterday he had his motorbike stolen; luckily the police found it.
1 | bị | noi:bị | Something bad happened to him: bị. | được = passive:được ; đã được = passive:được ; sẽ = time:future
2 | được | noi:được | Something good happened: được. | bị = passive:bị ; đang = time:in progress ; phải = modal:phải
3 | thấy | dong:thấy | tìm thấy: found. | xong = result:xong ; hết = result:hết ; ra = dir:ra

= mix | B1 | gaps
> Nếu bạn muốn {1} Sài Gòn bằng tàu {2} bạn nên đặt vé {3}.
~ If you want to go (south) to Saigon by train, you should book the ticket early.
1 | vào | dong:vào (south) | Travelling south is vào. | ra = dir:ra (north) ; lên = dir:lên ; về = dir:về
2 | thì | noi:thì | After nếu, the second half starts with thì. | nên = conn:nên ; nhưng = conn:nhưng ; mà = conn:mà
3 | sớm | sosanh:adverb after the verb | Adverbs like sớm follow the verb phrase. | sớm hơn nhất = compare:hơn and nhất together ; sớm sớm = form:repeated ; rất sớm lắm = degree:rất and lắm together

= mix | A2 | gaps
> Cái áo này đẹp {1} nhưng hơi {2}. Chị có cái nào rẻ {3} không?
~ This shirt is really nice but a bit expensive. Have you got a cheaper one?
1 | quá | sosanh:quá | quá after the adjective: “so (nice)!” | rất = degree:rất after the adjective ; hơi = degree:hơi ; nhất = compare:nhất
2 | đắt | sosanh:adjective | hơi + adjective: a bit expensive. | đắt hơn = compare:hơn ; rẻ = form:opposite meaning ; đắt lắm = degree:hơi and lắm together
3 | hơn | sosanh:hơn | Cheaper (than this one): rẻ hơn. | nhất = compare:nhất ; bằng = compare:bằng ; quá = degree:quá

= order | A2 | gaps
> Tôi vừa mua {1}.
~ I’ve just bought a new motorbike.
1 | một chiếc xe máy mới | luong:number + classifier + noun + adjective | Number, classifier, noun, then the adjective. | một mới chiếc xe máy = order:adjective before the noun ; một xe máy mới chiếc = order:classifier after the noun ; chiếc một xe máy mới = order:classifier before the number

= order | A2 | gaps
> Đây là {1}.
~ This is my younger sister’s room.
1 | phòng của em gái tôi | luong:owner after the thing | The thing comes first, then (của) the owner. | em gái tôi của phòng = order:owner first ; của em gái tôi phòng = order:owner first ; phòng em gái của tôi tôi = form:extra word

= order | A2 | gaps
> {1}?
~ Where do you work?
1 | Bạn làm việc ở đâu | hoi:question word at the end | Question words stay where the answer would be: Tôi làm việc ở Hà Nội → Bạn làm việc ở đâu? | Ở đâu bạn làm việc = order:question word moved to the front ; Đâu bạn làm việc ở = order:question word moved to the front ; Bạn ở đâu làm việc = order:place before the verb

= order | A2 | gaps
> {1}.
~ Tomorrow evening I’ll go to the cinema with my friends.
1 | Tối mai tôi sẽ đi xem phim với bạn bè | thoi:time first, sẽ before the verb | Time words usually come first; sẽ goes straight before the verb. | Tôi đi sẽ xem phim với bạn bè tối mai = order:sẽ after the verb ; Tối mai sẽ tôi đi xem phim với bạn bè = order:sẽ before the subject ; Tối mai tôi đi sẽ xem phim với bạn bè = order:sẽ after the verb

= order | B1 | gaps
> {1}.
~ This is the most famous dish in Vietnam.
1 | Đây là món ăn nổi tiếng nhất Việt Nam | sosanh:nhất after the adjective | nhất follows the adjective: nổi tiếng nhất. | Đây là món ăn nhất nổi tiếng Việt Nam = order:nhất before the adjective ; Đây là nhất món ăn nổi tiếng Việt Nam = order:nhất before the noun ; Đây là món ăn nổi tiếng Việt Nam nhất = order:nhất at the end

= rewrite | B1 | transform | Join the two sentences with vì … nên.
< Trời mưa. Chúng tôi không đi chơi.
> {1} trời mưa {2} chúng tôi không đi chơi.
~ Because it rained, we didn’t go out.
1 | Vì | noi:vì | The reason starts with vì. | Nếu = conn:nếu ; Tuy = conn:tuy ; Để = conn:để
2 | nên | noi:nên | The result starts with nên. | thì = conn:thì ; nhưng = conn:nhưng ; mà = conn:mà

= rewrite | B1 | transform | Join the two sentences with tuy … nhưng.
< Anh ấy mệt. Anh ấy vẫn làm việc.
> {1} mệt {2} anh ấy vẫn làm việc.
~ Although he was tired, he kept working.
1 | Tuy / Mặc dù | noi:tuy | A contrast starts with tuy or mặc dù. | Vì = conn:vì ; Nếu = conn:nếu ; Khi = conn:khi
2 | nhưng | noi:nhưng | The second half takes nhưng. | nên = conn:nên ; thì = conn:thì ; để = conn:để

= rewrite | B1 | transform | Say it with bị or được.
< Cô giáo khen Lan.
> Lan {1} cô giáo {2}.
~ Lan was praised by the teacher.
1 | được | noi:được | Something good happens to Lan: được. | bị = passive:bị ; đã = time:past ; phải = modal:phải
2 | khen | noi:the verb after the doer | được + doer + verb. | khen ngợi bị = form:extra word ; được khen = passive:được twice ; khen được = order:được after the verb

= rewrite | B1 | transform | Say it with bị or được.
< Mẹ mắng cậu bé.
> Cậu bé {1} mẹ mắng.
~ The boy got told off by his mother.
1 | bị | noi:bị | Something unpleasant happens to the boy: bị. | được = passive:được ; đã = time:past ; phải = modal:phải

= rewrite | B1 | transform | Report the question.
< Anh ấy hỏi tôi: “Em có thích phở không?”
> Anh ấy hỏi tôi {1} thích phở {2}.
~ He asked me whether I like phở.
1 | có | hoi:có … không | The question shape có … không stays. | là = form:là ; đã = time:past ; à = particle:à
2 | không | hoi:có … không | có … không: whether. | chưa = neg:chưa ; à = particle:à ; nhé = particle:nhé

= fix | A1 | fix
> Tôi có hai {1} mèo.
~ I have two cats.
1 | con | loai:con | Animals take con. | cái = classifier:cái ; chiếc = classifier:chiếc ; quả = classifier:quả

= fix | A1 | fix
> Tôi {1} thích cà phê.
~ I don’t like coffee.
1 | không | hoi:không | With a verb, “not” is không. | không phải = neg:không phải with a verb ; chưa = neg:chưa ; đừng = neg:đừng

= fix | A2 | fix
> Hôm qua tôi {1} đi Hội An.
~ Yesterday I went to Hội An.
1 | đã | thoi:past | hôm qua: past, đã. | sẽ = time:future ; sắp = time:about to ; đang = time:in progress

= fix | A2 | fix
> Hà Nội lạnh {1} Sài Gòn.
~ Hanoi is colder than Saigon.
1 | hơn | sosanh:hơn | Comparing two things: hơn. | nhất = compare:nhất ; bằng = compare:bằng ; quá = degree:quá

= fix | A2 | fix
> Mẹ ơi, {1} đói quá!
~ Mum, I’m so hungry!
1 | con | xung:con | A child talking to a parent says con. | tôi = address:tôi ; em = address:em ; cháu = address:cháu

= fix | B1 | fix
> Hôm qua tôi {1} ốm nên không đi làm.
~ I was ill yesterday, so I didn’t go to work.
1 | bị | noi:bị | Being ill is something bad: bị. | được = passive:được ; đã được = passive:được ; phải = modal:phải

= fix | B1 | fix
> Từ Huế, chúng tôi đi {1} Hà Nội.
~ From Huế we went (north) to Hanoi.
1 | ra | dong:ra (north) | Going north is ra. | vào = dir:vào (south) ; lên = dir:lên ; xuống = dir:xuống

= fix | B1 | fix
> Tôi không ngủ {1} vì ồn quá.
~ I couldn’t sleep because it was too noisy.
1 | được | dong:được | không + verb + được: couldn’t. | xong = result:xong ; hết = result:hết ; thấy = result:thấy
`
};
