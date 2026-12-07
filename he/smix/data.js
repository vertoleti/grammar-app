/* מספרים וסמיכות · Numbers and the construct state: שלושה ילדים, שלוש ילדות; עוגת שוקולד, ילדי הכיתה.
   Format: see shared/lines.js. The forms follow the choices in order. */
buildLine({
  id: 'he-smix', step1: 'Which form?', step1Short: 'Form', scoreLabel: 'Forms right', autoParallel: true,
  kinds: ['m', 'f'],
  topics: {
    num: 'מספרים · שלושה ילדים, שלוש ילדות',
    smichut: 'סמיכות · עוגת שוקולד, ילדי הכיתה'
  },
  levels: { num: 'A1', smichut: 'A2' },
  opts: {
    m: { name: 'with a masculine noun', use: 'from three to ten, the number has -ה: שלושה ילדים; two: שני ילדים' },
    f: { name: 'with a feminine noun', use: 'from three to ten, no -ה: שלוש ילדות; two: שתי ילדות' },
    smi: { name: 'סמיכות · construct form', use: 'a noun joined to the next noun (“cake of chocolate”): -ה becomes -ת, -ים becomes -י: עוגת שוקולד, ילדי הכיתה' },
    free: { name: 'צורה רגילה · ordinary form', use: 'the noun stands on its own, or an adjective follows: עוגה גדולה, שלושה ילדים' }
  },
  rules: {
    num: ['Numbers and gender', 'Numbers agree with the noun, back to front: with a masculine noun, three to ten end in -ה (שלושה ילדים, חמישה ימים); with a feminine noun they don’t (שלוש ילדות, חמש שנים). Two is שני before a masculine noun, שתי before a feminine one. Counting on its own uses the feminine set: אחת, שתיים, שלוש. Prices in shekels are masculine: שישה שקלים, but in speech many people say שש שקלים.', 'יש לי שלושה אחים ושתי אחיות.'],
    smichut: ['The construct state (סמיכות)', 'Two nouns can be joined: the first is the main noun, the second says what kind: עוגת שוקולד (chocolate cake), ארוחת בוקר (breakfast). The first noun changes: -ה becomes -ת (עוגה → עוגת), -ים becomes -י (ילדים → ילדי). To make it definite, ה goes on the second noun only: בית הספר (the school), ילדי הכיתה (the children of the class).', 'ארוחת הבוקר מוכנה, וילדי הכיתה יצאו להפסקה.']
  },
  data: `
num|יש לי ___ אחים.|I have three brothers.|3|m;f|m|שלושה;שלוש||num|אחים|אח is masculine: שלושה.
num|קניתי ___ חולצות.|I bought two shirts.|2|m;f|f|שני;שתי||num|חולצות|חולצה is feminine: שתי.
num|הם גרים כאן ___ שנים.|They’ve lived here for five years.|5|m;f|f|חמישה;חמש||num|שנים|שנה is feminine, even in the plural שנים.
num|יש ___ ימים בשבוע.|There are seven days in a week.|7|m;f|m|שבעה;שבע||num|ימים|יום is masculine.
num|בכיתה יש ___ תלמידות.|There are ten (female) pupils in the class.|10|m;f|f|עשרה;עשר||num|תלמידות|
num|חיכיתי ___ דקות.|I waited four minutes.|4|m;f|f|ארבעה;ארבע||num|דקות|דקה is feminine.
num|צריך ___ כרטיסים.|We need two tickets.|2|m;f|m|שני;שתי||num|כרטיסים|
num|זה עולה ___ שקלים.|It costs six shekels.|6|m;f|m|שישה;שש||num|שקלים|שקל is masculine; in everyday speech you’ll also hear שש שקלים.
smichut|אני אוהב ___ שוקולד.|I love chocolate cake.|עוגה|smi;free|smi|עוגת;עוגה||smichut|שוקולד|Cake of chocolate: עוגה → עוגת.
smichut|___ בוקר מוכנה!|Breakfast is ready!|ארוחה|smi;free|smi|ארוחת;ארוחה||smichut|בוקר|
smichut|___ הכיתה יצאו להפסקה.|The children of the class went out for a break.|ילדים|smi;free|smi|ילדי;ילדים||smichut|הכיתה|-ים becomes -י, and ה goes on the second noun.
smichut|קניתי ___ גדולה.|I bought a big cake.|עוגה|smi;free|free|עוגת;עוגה||smichut|גדולה|An adjective follows: the ordinary form.
smichut|יש לי שלושה ___.|I have three children.|ילדים|smi;free|free|ילדי;ילדים||smichut|שלושה|
smichut|___ הצהריים בשתיים.|Lunch is at two.|ארוחה|smi;free|smi|ארוחת;ארוחה||smichut|הצהריים|ארוחת צהריים = lunch; with ה: ארוחת הצהריים.
smichut|___ המשפחה הגיעו.|The family members arrived.|בנים|smi;free|smi|בני;בנים||smichut|המשפחה|בני משפחה = family members.
smichut|יש לנו שני ___.|We have two sons.|בנים|smi;free|free|בני;בנים||smichut|שני|
`
});
