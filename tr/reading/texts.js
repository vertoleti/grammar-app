/* Graded Turkish texts. p: [Turkish paragraph, English translation]; q: questions (a = index of the right option). */
window.TEXTS = [
{ id: 'tr-a1-aile', lv: 'A1', title: 'Benim ailem', en: 'My family', p: [
['Merhaba! Benim adım Deniz. Yirmi iki yaşındayım ve Bursa’da yaşıyorum. Bursa güzel ve yeşil bir şehir.', 'Hello! My name is Deniz. I’m twenty-two and I live in Bursa. Bursa is a beautiful, green city.'],
['Annem hemşire, babam bir bankada çalışıyor. Bir kız kardeşim var. Adı Elif. Elif on beş yaşında ve lisede okuyor.', 'My mother is a nurse; my father works at a bank. I have a sister. Her name is Elif. Elif is fifteen and goes to secondary school.'],
['Bir de kedimiz var. Adı Pamuk. Pamuk bütün gün uyuyor. Pazar günleri hep birlikte kahvaltı yapıyoruz.', 'We also have a cat. Her name is Pamuk. Pamuk sleeps all day. On Sundays we always have breakfast together.']],
q: [ { q: 'Where does Deniz live?', o: ['In Istanbul', 'In Bursa', 'In Izmir'], a: 1 },
     { q: 'What does his father do?', o: ['He is a nurse', 'He works at a bank', 'He is a teacher'], a: 1 },
     { q: 'What do they do on Sundays?', o: ['They have breakfast together', 'They visit friends', 'They go to the cinema'], a: 0 } ] },
{ id: 'tr-a1-kafe', lv: 'A1', title: 'Kafede', en: 'At the café', p: [
['Bugün cumartesi. Ayşe ve Can, sahilde küçük bir kafede oturuyorlar. Hava güneşli ve sıcak.', 'Today is Saturday. Ayşe and Can are sitting in a small café by the sea. The weather is sunny and warm.'],
['Garson geliyor. “Ne alırsınız?” diye soruyor. Ayşe “Bir çay ve bir dilim kek, lütfen” diyor. Can “Ben bir Türk kahvesi istiyorum” diyor.', 'The waiter comes. “What would you like?” he asks. Ayşe says, “A tea and a slice of cake, please.” Can says, “I’d like a Turkish coffee.”'],
['Kahve çok güzel ama kek biraz kuru. Sonra hesabı istiyorlar. Hesap yüz elli lira. Can ödüyor.', 'The coffee is very good, but the cake is a bit dry. Then they ask for the bill. The bill is a hundred and fifty lira. Can pays.']],
q: [ { q: 'Where is the café?', o: ['In the city centre', 'By the sea', 'At the station'], a: 1 },
     { q: 'What does Can drink?', o: ['Tea', 'Turkish coffee', 'Water'], a: 1 },
     { q: 'Who pays?', o: ['Ayşe', 'The waiter', 'Can'], a: 2 } ] },
{ id: 'tr-a1-gun', lv: 'A1', title: 'Bir günüm', en: 'My day', p: [
['Her sabah saat yedide kalkarım. Önce duş alırım, sonra kahvaltı yaparım. Kahvaltıda peynir, zeytin, domates ve ekmek yerim.', 'Every morning I get up at seven. First I have a shower, then I have breakfast. For breakfast I eat cheese, olives, tomatoes and bread.'],
['Saat sekizde evden çıkarım. İşe otobüsle giderim. İşim saat dokuzda başlar ve beşte biter.', 'At eight I leave the house. I go to work by bus. My work starts at nine and ends at five.'],
['Akşamları yemek yaparım ve biraz televizyon izlerim. Saat on birde yatarım.', 'In the evenings I cook and watch a bit of television. At eleven I go to bed.']],
q: [ { q: 'What time does the writer get up?', o: ['At six', 'At seven', 'At eight'], a: 1 },
     { q: 'How does the writer go to work?', o: ['By bus', 'On foot', 'By car'], a: 0 },
     { q: 'When does work end?', o: ['At four', 'At five', 'At six'], a: 1 } ] },
{ id: 'tr-a2-pazar', lv: 'A2', title: 'Pazar alışverişi', en: 'Shopping at the market', p: [
['Her salı mahallemizde büyük bir pazar kuruluyor. Annemle birlikte sabah erkenden pazara gittik, çünkü öğleden sonra çok kalabalık oluyor.', 'Every Tuesday a big market is set up in our neighbourhood. My mum and I went to the market early in the morning, because in the afternoon it gets very crowded.'],
['Önce meyvelere baktık. Çilekler çok güzeldi ama biraz pahalıydı. Bir kilo domates, iki kilo patates ve bir demet maydanoz aldık. Satıcı bize bir de limon hediye etti.', 'First we looked at the fruit. The strawberries were lovely but a bit expensive. We bought a kilo of tomatoes, two kilos of potatoes and a bunch of parsley. The stallholder also gave us a lemon as a present.'],
['Eve dönünce annem domateslerle güzel bir salata yaptı. Öğle yemeğinde salatayı ve taze ekmeği yedik.', 'When we got home my mum made a nice salad with the tomatoes. At lunch we ate the salad and fresh bread.']],
q: [ { q: 'Why did they go to the market early?', o: ['It closes at noon', 'It gets crowded later', 'The prices go up'], a: 1 },
     { q: 'What did they get for free?', o: ['A lemon', 'Strawberries', 'Parsley'], a: 0 },
     { q: 'What did the mother make?', o: ['Soup', 'A salad', 'A cake'], a: 1 } ] },
{ id: 'tr-a2-tatil', lv: 'A2', title: 'Kaş’ta tatil', en: 'A holiday in Kaş', p: [
['Geçen yaz arkadaşlarımla Kaş’a gittik. Kaş, Antalya’nın küçük ve sakin bir ilçesi. Deniz masmavi ve çok temiz.', 'Last summer I went to Kaş with my friends. Kaş is a small, quiet town in Antalya province. The sea is bright blue and very clean.'],
['Küçük bir pansiyonda kaldık. Her sabah pansiyonun bahçesinde kahvaltı yaptık. Öğleden sonra denize girdik, akşamları da limanda balık yedik.', 'We stayed in a small guesthouse. Every morning we had breakfast in the guesthouse garden. In the afternoons we went swimming, and in the evenings we ate fish at the harbour.'],
['Bir gün tekneyle Kekova’ya gittik. Orada denizin altında eski bir şehir var. Çok etkilendim. Gelecek yıl yine gitmek istiyorum.', 'One day we went to Kekova by boat. There’s an ancient city under the sea there. I was very impressed. I want to go again next year.']],
q: [ { q: 'Where did they stay?', o: ['In a big hotel', 'In a small guesthouse', 'With friends'], a: 1 },
     { q: 'Where did they eat in the evenings?', o: ['At the harbour', 'In the garden', 'At home'], a: 0 },
     { q: 'What is special about Kekova?', o: ['It has a big market', 'There’s an old city under the sea', 'It’s on a mountain'], a: 1 } ] },
{ id: 'tr-a2-doktor', lv: 'A2', title: 'Doktorda', en: 'At the doctor’s', p: [
['Dün sabah kalktığımda başım çok ağrıyordu ve ateşim vardı. İşe gidemedim. Patronumu aradım ve hasta olduğumu söyledim.', 'Yesterday morning when I got up I had a bad headache and a temperature. I couldn’t go to work. I called my boss and told him I was ill.'],
['Öğleden sonra doktora gittim. Doktor beni muayene etti ve “Grip olmuşsunuz” dedi. Bana bir ilaç yazdı. İlacı günde üç kez, yemekten sonra almam gerekiyor.', 'In the afternoon I went to the doctor. The doctor examined me and said, “You’ve got flu.” She prescribed me a medicine. I have to take it three times a day, after meals.'],
['Doktor ayrıca bol su içmemi ve evde dinlenmemi söyledi. Bugün biraz daha iyiyim. Herhalde birkaç gün sonra işe dönebilirim.', 'The doctor also told me to drink plenty of water and rest at home. Today I’m a little better. I can probably go back to work in a few days.']],
q: [ { q: 'What was wrong with the writer?', o: ['A stomach ache', 'Flu', 'A broken arm'], a: 1 },
     { q: 'When should the medicine be taken?', o: ['Before meals', 'After meals', 'Only at night'], a: 1 },
     { q: 'What else did the doctor say?', o: ['Go back to work', 'Drink a lot of water and rest', 'Do some sport'], a: 1 } ] },
{ id: 'tr-b1-cay', lv: 'B1', title: 'Türk çayı', en: 'Turkish tea', p: [
['Türkiye’de çay, günün her saatinde içilir. Sabah kahvaltıda, iş yerinde, misafirlikte ve hatta akşam yemeğinden sonra bile çay içmek çok yaygındır. Türkiye, kişi başına en çok çay içilen ülkelerden biridir.', 'In Turkey tea is drunk at every hour of the day. At breakfast, at work, when visiting people and even after dinner, drinking tea is very common. Turkey is one of the countries that drink the most tea per person.'],
['Çay genellikle ince belli cam bardaklarda servis edilir. Bu bardaklar sayesinde çayın rengi görülür; bazıları “tavşan kanı” gibi koyu bir renk sever, bazıları ise açık çay ister.', 'Tea is usually served in small tulip-shaped glasses. Thanks to these glasses you can see the colour of the tea; some people like a dark colour “like rabbit’s blood”, others prefer weak tea.'],
['Çayın büyük bir kısmı Karadeniz bölgesinde, özellikle Rize’de yetiştirilir. Bu bölgede yağmur çok yağdığı için çay bitkisi burada çok iyi büyür.', 'Most of the tea is grown in the Black Sea region, especially in Rize. Because it rains a lot in this region, the tea plant grows very well here.']],
q: [ { q: 'How is tea usually served?', o: ['In big mugs', 'In small glasses', 'In paper cups'], a: 1 },
     { q: 'What does “tavşan kanı” describe?', o: ['A dark colour of tea', 'A type of glass', 'A sweet'], a: 0 },
     { q: 'Why does tea grow well in Rize?', o: ['It is very sunny', 'It rains a lot', 'The soil is sandy'], a: 1 } ] },
{ id: 'tr-b1-is', lv: 'B1', title: 'Yeni iş', en: 'A new job', p: [
['Üç ay önce yeni bir işe başladım. Daha önce küçük bir şirkette muhasebeci olarak çalışıyordum ama maaşım düşüktü ve gelişme fırsatım yoktu.', 'Three months ago I started a new job. Before that I worked as an accountant in a small company, but my salary was low and I had no chance to develop.'],
['Yeni işimi bir arkadaşım sayesinde buldum. İlanı görünce hemen başvurdum. İki mülakattan sonra beni aradılar ve işi aldığımı söylediler. Çok sevindim.', 'I found my new job thanks to a friend. As soon as I saw the advert I applied. After two interviews they called me and said I’d got the job. I was delighted.'],
['Şimdi büyük bir firmada çalışıyorum. İş yoğun ama iş arkadaşlarım çok yardımsever. En güzel tarafı, haftada iki gün evden çalışabilmem.', 'Now I work at a big firm. The work is busy, but my colleagues are very helpful. The best part is that I can work from home two days a week.']],
q: [ { q: 'Why did the writer leave the old job?', o: ['The office was far away', 'Low pay and no chance to develop', 'Problems with colleagues'], a: 1 },
     { q: 'How did the writer find the new job?', o: ['Through a friend', 'On the radio', 'At a job fair'], a: 0 },
     { q: 'What does the writer like most?', o: ['The high salary', 'Working from home two days a week', 'The long holidays'], a: 1 } ] },
{ id: 'tr-b2-sehir', lv: 'B2', title: 'Büyükşehirde yaşamak', en: 'Living in a big city', p: [
['İstanbul gibi büyük bir şehirde yaşamanın hem avantajları hem de dezavantajları vardır. Bir yandan iş imkânları, kültürel etkinlikler ve sosyal hayat oldukça zengindir; öte yandan trafik, gürültü ve yüksek kiralar insanı yorabilir.', 'Living in a big city like Istanbul has both advantages and disadvantages. On the one hand, job opportunities, cultural events and social life are rich; on the other, traffic, noise and high rents can wear people down.'],
['Son yıllarda pek çok kişinin, özellikle uzaktan çalışma imkânı bulanların, daha küçük şehirlere ya da sahil kasabalarına taşındığı görülüyor. Bu kişiler daha sakin bir hayat sürdüklerini ve daha az para harcadıklarını söylüyor.', 'In recent years many people, especially those who are able to work remotely, have been moving to smaller cities or seaside towns. They say they lead a calmer life and spend less money.'],
['Ancak bu değişim herkes için mümkün değil. Birçok meslek hâlâ fiziksel olarak iş yerinde bulunmayı gerektiriyor. Ayrıca küçük yerlerde sağlık ve eğitim hizmetlerinin yetersiz olabileceği de unutulmamalı.', 'However, this change isn’t possible for everyone. Many jobs still require people to be physically present at work. It also shouldn’t be forgotten that health and education services may be inadequate in small places.']],
q: [ { q: 'Who is moving to smaller places, according to the text?', o: ['Retired people only', 'Especially people who can work remotely', 'Students'], a: 1 },
     { q: 'What do these people say?', o: ['They earn more', 'They live more calmly and spend less', 'They miss the city'], a: 1 },
     { q: 'What problem of small places does the text mention?', o: ['Too much traffic', 'Health and education services may be inadequate', 'Very high rents'], a: 1 } ] },
{ id: 'tr-b2-dil', lv: 'B2', title: 'Yabancı dil öğrenmek', en: 'Learning a foreign language', p: [
['Yetişkin yaşta yeni bir dil öğrenmenin zor olduğu sıkça söylenir. Oysa araştırmalar, düzenli çalışan yetişkinlerin de oldukça iyi sonuçlar alabildiğini gösteriyor. Önemli olan, her gün az da olsa dille temas kurmak.', 'It’s often said that learning a new language as an adult is hard. Yet research shows that adults who study regularly can also get very good results. What matters is to be in contact with the language every day, even if only a little.'],
['Uzmanlara göre kelimeleri tek tek ezberlemek yerine onları cümle içinde öğrenmek çok daha etkili. Ayrıca okuduğunuz ve dinlediğiniz metinlerin seviyenize uygun olması, motivasyonunuzu korumanıza yardımcı olur.', 'According to experts, learning words in sentences is much more effective than memorising them one by one. It also helps you stay motivated if the texts you read and listen to suit your level.'],
['Türkçe öğrenenler için ünlü uyumu başta zor görünebilir. Fakat ekler bir kez oturduktan sonra dilin ne kadar düzenli olduğunu fark edersiniz: istisnası az, mantığı sağlam bir sistem.', 'For learners of Turkish, vowel harmony can look hard at first. But once the endings sink in, you notice how regular the language is: a system with few exceptions and solid logic.']],
q: [ { q: 'What matters most, according to the text?', o: ['Starting young', 'Daily contact with the language', 'Living abroad'], a: 1 },
     { q: 'How should you learn words?', o: ['One by one from lists', 'In sentences', 'Only by listening'], a: 1 },
     { q: 'What does the writer say about Turkish?', o: ['It has many exceptions', 'It is very regular', 'It cannot be learnt as an adult'], a: 1 } ] }
];
