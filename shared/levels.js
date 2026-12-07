/* CEFR levels with their English, Russian and German names (Russian names follow the ТРКИ test levels, German ones the Goethe-Institut descriptions). */
window.CEFR = [
  { code: 'A1', en: 'Beginner', ru: 'Элементарный', test: 'ТЭУ', de: 'Anfänger', testDe: 'Goethe-Zertifikat A1' },
  { code: 'A2', en: 'Elementary', ru: 'Базовый', test: 'ТБУ', de: 'Grundlegende Kenntnisse', testDe: 'Goethe-Zertifikat A2' },
  { code: 'B1', en: 'Intermediate', ru: 'Первый', test: 'ТРКИ-1', de: 'Fortgeschrittene Sprachverwendung', testDe: 'Goethe-Zertifikat B1' },
  { code: 'B2', en: 'Upper intermediate', ru: 'Второй', test: 'ТРКИ-2', de: 'Selbstständige Sprachverwendung', testDe: 'Goethe-Zertifikat B2' },
  { code: 'C1', en: 'Advanced', ru: 'Третий', test: 'ТРКИ-3', de: 'Fachkundige Sprachkenntnisse', testDe: 'Goethe-Zertifikat C1' },
  { code: 'C2', en: 'Proficient', ru: 'Четвёртый', test: 'ТРКИ-4', de: 'Annähernd muttersprachlich', testDe: 'Goethe-Zertifikat C2' }
];
// On German pages the native-language name fields show the German names.
window.CEFR.forEach((l, i) => { l.tr = ['Başlangıç', 'Temel', 'Orta', 'Orta üstü', 'İleri', 'Üst düzey'][i]; l.testTr = 'TYS ' + l.code; });
if (window.GR_LANG === 'de') window.CEFR.forEach(l => { l.ru = l.de; l.test = l.testDe; });
if (window.GR_LANG === 'tr') window.CEFR.forEach(l => { l.ru = l.tr; l.test = l.testTr; });
// Vietnamese: the six levels of the Vietnamese proficiency framework for foreigners (Bậc 1–6) line up with A1–C2.
window.CEFR.forEach((l, i) => { l.vi = ['Sơ cấp', 'Sơ cấp', 'Trung cấp', 'Trung cấp', 'Cao cấp', 'Cao cấp'][i]; l.testVi = 'Bậc ' + (i + 1); });
if (window.GR_LANG === 'vi') window.CEFR.forEach(l => { l.ru = l.vi; l.test = l.testVi; });
// Italian: the CELI exams of the Università per Stranieri di Perugia (CELI Impatto, 1–5) line up with A1–C2.
window.CEFR.forEach((l, i) => { l.it = ['Contatto', 'Sopravvivenza', 'Soglia', 'Progresso', 'Efficacia', 'Padronanza'][i]; l.testIt = ['CELI Impatto', 'CELI 1', 'CELI 2', 'CELI 3', 'CELI 4', 'CELI 5'][i]; });
if (window.GR_LANG === 'it') window.CEFR.forEach(l => { l.ru = l.it; l.test = l.testIt; });
// French: the DELF (A1–B2) and DALF (C1–C2) diplomas of France Éducation international line up with the CEFR levels.
window.CEFR.forEach((l, i) => { l.fr = ['Découverte', 'Survie', 'Seuil', 'Avancé', 'Autonome', 'Maîtrise'][i]; l.testFr = ['DELF A1', 'DELF A2', 'DELF B1', 'DELF B2', 'DALF C1', 'DALF C2'][i]; });
if (window.GR_LANG === 'fr') window.CEFR.forEach(l => { l.ru = l.fr; l.test = l.testFr; });
// Ukrainian: the CEFR level names in Ukrainian.
window.CEFR.forEach((l, i) => { l.uk = ['Початковий', 'Елементарний', 'Середній', 'Вищий середній', 'Просунутий', 'Вільний'][i]; l.testUk = 'Рівень ' + l.code; });
window.CEFR.forEach((l, i) => { l.fi = ['Alkeistaso', 'Perustaso', 'Keskitaso', 'Ylempi keskitaso', 'Edistynyt', 'Taitava'][i]; l.testFi = 'Taso ' + l.code; });
if (window.GR_LANG === 'fi') window.CEFR.forEach(l => { l.ru = l.fi; l.test = l.testFi; });
window.CEFR.forEach((l, i) => { l.he = ['מתחילים', 'בסיסי', 'בינוני', 'בינוני־גבוה', 'מתקדם', 'מתקדם מאוד'][i]; l.testHe = 'רמה ' + l.code; });
if (window.GR_LANG === 'he') window.CEFR.forEach(l => { l.ru = l.he; l.test = l.testHe; });
window.CEFR.forEach((l, i) => { l.ar = ['مبتدئ', 'أساسي', 'متوسط', 'فوق المتوسط', 'متقدم', 'متقن'][i]; l.testAr = 'المستوى ' + l.code; });
if (window.GR_LANG === 'ar') window.CEFR.forEach(l => { l.ru = l.ar; l.test = l.testAr; });
if (window.GR_LANG === 'uk') window.CEFR.forEach(l => { l.ru = l.uk; l.test = l.testUk; });
// Spanish: the Instituto Cervantes level names; the DELE diplomas line up with A1–C2.
window.CEFR.forEach((l, i) => { l.es = ['Acceso', 'Plataforma', 'Umbral', 'Avanzado', 'Dominio operativo eficaz', 'Maestría'][i]; l.testEs = 'DELE ' + l.code; });
if (window.GR_LANG === 'es') window.CEFR.forEach(l => { l.ru = l.es; l.test = l.testEs; });
