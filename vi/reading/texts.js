/* Graded Vietnamese texts. p: [Vietnamese paragraph, English translation]; q: questions (a = index of the right option). */
window.TEXTS = [
{ id: 'vi-a1-giadinh', lv: 'A1', title: 'Gia đình tôi', en: 'My family', p: [
['Xin chào! Tôi tên là Minh. Năm nay tôi hai mươi hai tuổi. Tôi sống ở Đà Nẵng. Đà Nẵng là một thành phố đẹp, gần biển.', 'Hello! My name is Minh. I’m twenty-two this year. I live in Da Nang. Da Nang is a beautiful city by the sea.'],
['Gia đình tôi có bốn người: bố, mẹ, em gái và tôi. Bố tôi là bác sĩ. Mẹ tôi là giáo viên. Em gái tôi tên là Lan, mười lăm tuổi.', 'There are four people in my family: my father, my mother, my younger sister and me. My father is a doctor. My mother is a teacher. My younger sister is called Lan; she is fifteen.'],
['Nhà tôi có một con mèo. Nó tên là Mướp. Mướp ngủ cả ngày. Chủ nhật, cả nhà tôi thường đi biển.', 'We have a cat. Her name is Mướp. Mướp sleeps all day. On Sundays the whole family usually goes to the beach.']],
q: [ { q: 'Where does Minh live?', o: ['In Hanoi', 'In Da Nang', 'In Huế'], a: 1 },
     { q: 'What does his mother do?', o: ['She is a doctor', 'She is a teacher', 'She is a nurse'], a: 1 },
     { q: 'What does the family do on Sundays?', o: ['They go to the beach', 'They visit friends', 'They go to the cinema'], a: 0 } ] },
{ id: 'vi-a1-quanpho', lv: 'A1', title: 'Ở quán phở', en: 'At the phở shop', p: [
['Sáng nay trời lạnh. Anna và Nam đi ăn phở ở một quán nhỏ gần Hồ Gươm.', 'This morning it’s cold. Anna and Nam go for phở at a small shop near Hoàn Kiếm Lake.'],
['Nam gọi một bát phở bò. Anna không ăn thịt bò, nên chị ấy gọi phở gà. Họ uống hai cốc trà đá.', 'Nam orders a bowl of beef phở. Anna doesn’t eat beef, so she orders chicken phở. They drink two glasses of iced tea.'],
['Phở rất ngon và không đắt: hai bát phở và hai cốc trà đá hết một trăm hai mươi nghìn đồng. Anna nói: “Ngày mai mình lại đến đây nhé!”', 'The phở is very tasty and not expensive: two bowls of phở and two iced teas come to a hundred and twenty thousand dong. Anna says, “Let’s come here again tomorrow!”']],
q: [ { q: 'What does Anna order?', o: ['Beef phở', 'Chicken phở', 'Bánh mì'], a: 1 },
     { q: 'What do they drink?', o: ['Coffee', 'Iced tea', 'Beer'], a: 1 },
     { q: 'How much do they pay?', o: ['120,000 dong', '200,000 dong', '20,000 dong'], a: 0 } ] },
{ id: 'vi-a1-ngay', lv: 'A1', title: 'Một ngày của Lan', en: 'Lan’s day', p: [
['Lan là sinh viên. Mỗi sáng cô ấy dậy lúc sáu giờ. Cô ấy ăn sáng với bánh mì và uống cà phê sữa.', 'Lan is a student. Every morning she gets up at six. She has bread for breakfast and drinks coffee with milk.'],
['Lan đi học bằng xe máy. Trường của cô ấy không xa. Buổi chiều cô ấy làm thêm ở một quán cà phê.', 'Lan goes to class by motorbike. Her university isn’t far. In the afternoon she works part-time in a café.'],
['Buổi tối Lan về nhà, nấu cơm và học bài. Cô ấy thường đi ngủ lúc mười một giờ.', 'In the evening Lan goes home, cooks and studies. She usually goes to bed at eleven.']],
q: [ { q: 'How does Lan get to university?', o: ['By bus', 'By motorbike', 'On foot'], a: 1 },
     { q: 'Where does she work in the afternoon?', o: ['In a shop', 'In a café', 'In a hotel'], a: 1 },
     { q: 'When does she usually go to bed?', o: ['At ten', 'At eleven', 'At midnight'], a: 1 } ] },
{ id: 'vi-a2-hoian', lv: 'A2', title: 'Cuối tuần ở Hội An', en: 'A weekend in Hội An', p: [
['Tuần trước tôi và bạn tôi đã đi Hội An. Chúng tôi đi xe buýt từ Đà Nẵng, mất khoảng một tiếng.', 'Last week my friend and I went to Hội An. We took the bus from Da Nang; it took about an hour.'],
['Phố cổ Hội An rất đẹp, nhất là vào buổi tối, khi người ta thắp đèn lồng. Chúng tôi đi dạo, chụp ảnh và ăn cao lầu, một món đặc biệt của Hội An.', 'The old town of Hội An is very beautiful, especially in the evening, when people light the lanterns. We walked around, took photos and ate cao lầu, a special Hội An dish.'],
['Ngày thứ hai trời mưa, nên chúng tôi đến một tiệm may và may áo dài. Thợ may làm xong chỉ trong một ngày! Tôi rất thích Hội An và muốn quay lại vào năm sau.', 'On the second day it rained, so we went to a tailor’s and had áo dài made. The tailor finished them in just one day! I loved Hội An and want to go back next year.']],
q: [ { q: 'How did they get to Hội An?', o: ['By bus', 'By train', 'By motorbike'], a: 0 },
     { q: 'When is the old town most beautiful?', o: ['In the morning', 'In the evening', 'At lunchtime'], a: 1 },
     { q: 'What did they do on the rainy day?', o: ['They stayed in the hotel', 'They had áo dài made', 'They went to the beach'], a: 1 } ] },
{ id: 'vi-a2-thoitiet', lv: 'A2', title: 'Thời tiết ba miền', en: 'The weather in three regions', p: [
['Việt Nam dài và hẹp, nên thời tiết ở ba miền rất khác nhau.', 'Vietnam is long and narrow, so the weather in the three regions is very different.'],
['Miền Bắc có bốn mùa. Mùa hè nóng và hay mưa, mùa đông lạnh và ẩm. Nhiều người nói mùa thu Hà Nội đẹp nhất.', 'The north has four seasons. Summer is hot and often rainy; winter is cold and damp. Many people say autumn in Hanoi is the most beautiful.'],
['Miền Nam chỉ có hai mùa: mùa mưa và mùa khô. Trời nóng quanh năm. Miền Trung thì hay có bão vào mùa thu, nên du khách nên đến vào mùa xuân hoặc mùa hè.', 'The south has only two seasons: the rainy season and the dry season. It is hot all year round. The centre often has storms in autumn, so visitors should come in spring or summer.']],
q: [ { q: 'How many seasons does the north have?', o: ['Two', 'Three', 'Four'], a: 2 },
     { q: 'What is the south like?', o: ['Hot all year', 'Cold in winter', 'Four seasons'], a: 0 },
     { q: 'When should visitors go to the centre?', o: ['In autumn', 'In spring or summer', 'In winter'], a: 1 } ] },
{ id: 'vi-a2-tet', lv: 'A2', title: 'Tết', en: 'Tết', p: [
['Tết Nguyên Đán là ngày lễ lớn nhất ở Việt Nam. Tết thường vào cuối tháng một hoặc tháng hai.', 'Tết, the Lunar New Year, is the biggest holiday in Vietnam. It usually falls in late January or February.'],
['Trước Tết, mọi người dọn dẹp nhà cửa và mua hoa. Ở miền Bắc người ta mua hoa đào, ở miền Nam thì mua hoa mai. Nhiều gia đình gói bánh chưng.', 'Before Tết, people clean their houses and buy flowers. In the north people buy peach blossom; in the south, yellow apricot blossom. Many families wrap bánh chưng, square rice cakes.'],
['Trong những ngày Tết, người lớn cho trẻ em tiền lì xì trong phong bao đỏ. Mọi người đi thăm họ hàng và chúc nhau năm mới vui vẻ.', 'During Tết, adults give children lucky money in red envelopes. Everyone visits relatives and wishes each other a happy new year.']],
q: [ { q: 'What do people in the south buy for Tết?', o: ['Peach blossom', 'Yellow apricot blossom', 'Roses'], a: 1 },
     { q: 'What do children get?', o: ['Sweets', 'Lucky money', 'New books'], a: 1 },
     { q: 'When is Tết usually?', o: ['In December', 'In late January or February', 'In April'], a: 1 } ] },
{ id: 'vi-b1-xemay', lv: 'B1', title: 'Thành phố xe máy', en: 'The motorbike city', p: [
['Ở Hà Nội và Thành phố Hồ Chí Minh, xe máy có ở khắp mọi nơi. Người ta đi xe máy đi làm, đi chợ, đưa con đi học, thậm chí chở cả tủ lạnh trên xe máy.', 'In Hanoi and Ho Chi Minh City, motorbikes are everywhere. People ride them to work, to the market, to take their children to school, and even carry fridges on them.'],
['Xe máy tiện lợi vì rẻ và đi được vào những con hẻm nhỏ. Tuy nhiên, giao thông rất đông, nhất là vào giờ cao điểm, và ô nhiễm không khí là một vấn đề lớn.', 'Motorbikes are convenient because they’re cheap and can get into small alleys. However, traffic is very heavy, especially at rush hour, and air pollution is a big problem.'],
['Vì vậy, các thành phố đang xây tàu điện ngầm và khuyến khích người dân đi xe buýt. Nhiều người hy vọng rằng trong tương lai đường phố sẽ bớt đông hơn.', 'So the cities are building metro lines and encouraging people to take the bus. Many people hope the streets will be less crowded in future.']],
q: [ { q: 'Why are motorbikes convenient?', o: ['They are fast on motorways', 'They are cheap and fit into small alleys', 'They are quiet'], a: 1 },
     { q: 'What problem does the text mention?', o: ['Air pollution', 'Expensive petrol', 'Too few roads'], a: 0 },
     { q: 'What are the cities doing?', o: ['Banning motorbikes', 'Building metro lines', 'Building motorways'], a: 1 } ] },
{ id: 'vi-b1-capheduong', lv: 'B1', title: 'Văn hóa cà phê', en: 'Coffee culture', p: [
['Việt Nam là nước xuất khẩu cà phê lớn thứ hai thế giới, và người Việt uống cà phê rất nhiều. Món nổi tiếng nhất là cà phê sữa đá: cà phê đậm pha với sữa đặc và đá.', 'Vietnam is the world’s second-largest coffee exporter, and Vietnamese people drink a lot of coffee. The most famous drink is cà phê sữa đá: strong coffee with condensed milk and ice.'],
['Ở Hà Nội còn có cà phê trứng: lòng đỏ trứng đánh với đường, đặt lên trên cà phê. Món này ra đời vào những năm 1940, khi sữa rất hiếm.', 'In Hanoi there is also egg coffee: egg yolk whipped with sugar on top of coffee. It was invented in the 1940s, when milk was scarce.'],
['Đối với nhiều người, quán cà phê không chỉ là nơi uống nước. Đó là nơi gặp bạn bè, làm việc, hoặc chỉ ngồi trên những chiếc ghế nhựa nhỏ bên vỉa hè và ngắm phố phường.', 'For many people a café isn’t just a place to have a drink. It’s where you meet friends, work, or just sit on the little plastic stools on the pavement and watch the street.']],
q: [ { q: 'What is in cà phê sữa đá?', o: ['Coffee, condensed milk and ice', 'Coffee and egg', 'Coffee and coconut'], a: 0 },
     { q: 'Why was egg coffee invented?', o: ['Eggs were cheap', 'Milk was scarce', 'Tourists asked for it'], a: 1 },
     { q: 'What is a café for many people?', o: ['Only a place to drink', 'A place to meet, work and watch the street', 'A place to eat lunch'], a: 1 } ] }
];
