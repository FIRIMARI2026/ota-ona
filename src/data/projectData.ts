export type VisualKey =
  | 'cover'
  | 'passport'
  | 'relevance'
  | 'goals'
  | 'mechanism'
  | 'kpi'
  | 'risks'
  | 'roadmap';

export interface ProjectMeta {
  title: string;
  subtitle: string;
  organization: string;
  author: string;
  academicYear: string;
  duration: string;
  targetAudience: string;
  projectType: string;
}

export interface PassportField {
  label: string;
  value: string;
}

export interface RelevancePoint {
  code: string;
  title: string;
  description: string;
  metric: string;
}

export interface GoalTask {
  number: string;
  title: string;
  detail: string;
  deliverable: string;
}

export interface MechanismStage {
  stageNumber: string;
  title: string;
  subtitle: string;
  summary: string;
  actions: string[];
  tools: string;
  frequency: string;
}

export interface KpiRow {
  indicator: string;
  baseline: string;
  target: string;
  unit: string;
  frequency: string;
  owner: string;
  formula: string;
}

export interface RiskItem {
  risk: string;
  level: 'Yuqori' | 'O‘rta' | 'Past';
  impact: string;
  mitigation: string;
  owner: string;
}

export interface ExpectedOutcome {
  label: string;
  value: string;
  description: string;
}

export interface RoadmapPhase {
  month: string;
  title: string;
  focus: string;
  milestones: string[];
  deliverable: string;
  checkpoint: string;
}

export interface SlideDefinition {
  id: number;
  code: string;
  title: string;
  kicker: string;
  visualKey: VisualKey;
  figureCaption: string;
  speakerNotes: string;
}

export const GENERATED_IMAGES: Partial<Record<VisualKey, string>> = {
  cover: '/src/assets/images/cover_school_partnership_1798047042956.jpg',
  relevance: '/src/assets/images/relevance_communication_bridge_1798047043498.jpg',
  goals: '/src/assets/images/goals_target_pathway_1798047044146.jpg',
  mechanism: '/src/assets/images/mechanism_three_stages_1798047044251.jpg',
  kpi: '/src/assets/images/kpi_digital_dashboard_1798047045200.jpg',
  roadmap: '/src/assets/images/roadmap_outcomes_timeline_1798047046131.jpg',
};

export const FIGURE_META: Record<VisualKey, { num: string; caption: string; alt: string }> = {
  cover: {
    num: '1-rasm',
    caption: 'Zamonaviy maktab, o‘qituvchi, o‘quvchi va ota-onalar hamkorligi modeli.',
    alt: 'Maktab hovlisida ota-onalar, o‘qituvchilar va o‘quvchilar hamkorligi tasvirlangan ko‘k rangli illyustratsiya',
  },
  passport: {
    num: '2-rasm',
    caption: 'Loyiha pasporti tuzilmasi va asosiy boshqaruv elementlari sxemasi.',
    alt: 'Loyiha pasportining tuzilmaviy elementlari aks etgan moviy sxema',
  },
  relevance: {
    num: '3-rasm',
    caption: 'Oila va maktab o‘rtasidagi uzluksiz raqamli axborot ko‘prigi.',
    alt: 'Oila uyi va maktab binosini bog‘lovchi raqamli aloqa ko‘prigi illyustratsiyasi',
  },
  goals: {
    num: '4-rasm',
    caption: 'Bosqichma-bosqich hamkorlik orqali yagona ta’lim maqsadiga erishish yo‘li.',
    alt: 'Ota-ona, o‘qituvchi va o‘quvchi birgalikda maqsad sari ko‘tarilayotgan illyustratsiya',
  },
  mechanism: {
    num: '5-rasm',
    caption: 'Tezkor axborot, segmentlangan jalb etish va raqamli monitoring zanjiri.',
    alt: 'Uch bosqichli amaliy mexanizm sxemasi: smartfon, guruh uchrashuvi va raqamli dashboard',
  },
  kpi: {
    num: '6-rasm',
    caption: 'Natijadorlik ko‘rsatkichlarini kuzatish uchun raqamli tahliliy dashboard.',
    alt: 'O‘suvchi grafiklar va ko‘rsatkichlardan iborat ko‘k rangli raqamli dashboard illyustratsiyasi',
  },
  risks: {
    num: '7-rasm',
    caption: 'Kutilayotgan natijalar va xavflarni muvozanatli boshqarish matritsasi.',
    alt: 'Kutilayotgan natijalar va xavflarni boshqarish himoya sxemasi',
  },
  roadmap: {
    num: '8-rasm',
    caption: '1–3 oylik bosqichma-bosqich joriy etish yo‘l xaritasi.',
    alt: 'Uch oylik rivojlanish bosqichlarini ko‘rsatuvchi moviy yo‘l xaritasi illyustratsiyasi',
  },
};

export const DEFAULT_PROJECT_META: ProjectMeta = {
  title: 'Ota-onalar bilan ishlash samaradorligi',
  subtitle:
    'Umumta’lim maktablarida oila–maktab hamkorligini tizimlashtirish, segmentlangan jalb etish va raqamli monitoring orqali ta’lim sifatini oshirish loyihasi',
  organization: 'Umumiy o‘rta ta’lim maktabi (namunaviy loyiha)',
  author: 'Loyiha guruhi / Sinf rahbari',
  academicYear: '2025–2026 o‘quv yili',
  duration: '3 oy (12 hafta)',
  targetAudience: '5–9-sinf o‘quvchilari, ota-onalar va sinf rahbarlari',
  projectType: 'Amaliy-metodik boshqaruv loyihasi',
};

export function buildPassportFields(meta: ProjectMeta): PassportField[] {
  return [
    { label: 'Loyiha nomi', value: meta.title },
    { label: 'Turi va yo‘nalishi', value: meta.projectType },
    { label: 'Muassasa', value: meta.organization },
    { label: 'Mas’ul ijrochi', value: meta.author },
    { label: 'Amalga oshirish muddati', value: meta.duration },
    { label: 'O‘quv yili', value: meta.academicYear },
    { label: 'Maqsadli auditoriya', value: meta.targetAudience },
    {
      label: 'Asosiy mexanizm',
      value: 'Tezkor axborot · Segmentlangan jalb etish · Raqamli monitoring',
    },
    {
      label: 'Kutilayotgan bosh natija',
      value: 'Ota-onalar faol ishtirokini 42% dan 80% gacha oshirish va davomatni 96%+ darajada barqarorlashtirish',
    },
    {
      label: 'Zarur resurslar',
      value: 'Elektron kundalik / Telegram-kanal, oylik so‘rovnoma shakli, sinf rahbarlari yo‘riqnomasi, tahliliy jadval (dashboard)',
    },
  ];
}

export const RELEVANCE_INTRO =
  'Bugungi kunda ta’lim sifati faqat dars jarayoni bilan cheklanmaydi. Ota-ona, o‘qituvchi va o‘quvchi o‘rtasidagi muntazam, shaffof va o‘zaro ishonchga asoslangan hamkorlik farzandning akademik o‘zlashtirishi, darsga qatnashuvi hamda psixologik barqarorligining hal qiluvchi omilidir. Biroq amaliyotda aloqa ko‘pincha muammo yuzaga kelgandagina boshlanadi va bir tomonlama e’lonlar bilan cheklanadi.';

export const RELEVANCE_POINTS: RelevancePoint[] = [
  {
    code: '01',
    title: 'Axborot uzilishi va kechikish',
    description:
      'Ota-onalar ko‘pincha baholar pasayishi yoki davomat buzilishidan chorak yakunidagina xabar topadi. Kechiktirilgan axborot profilaktik yordam imkoniyatini kamaytiradi.',
    metric: 'Muammoni kech aniqlash',
  },
  {
    code: '02',
    title: 'Bir xil yondashuvning past samarasi',
    description:
      'Barcha oilalarning vaqt imkoniyati, raqamli savodxonligi va ehtiyoji bir xil emas. Standart umumiy majlislarga barcha ota-onalar qatnasha olmaydi.',
    metric: '42% o‘rtacha qatnashuv',
  },
  {
    code: '03',
    title: 'O‘qituvchining ortiqcha yuklamasi',
    description:
      'Tarqoq chatlar va qo‘lda yuritiladigan hisobotlar sinf rahbaridan ko‘p vaqt oladi, tizimli tahlil o‘rniga takroriy javob yozishga sarflanadi.',
    metric: 'Haftasiga 5+ soat sarf',
  },
  {
    code: '04',
    title: 'Raqamli monitoringning yo‘qligi',
    description:
      'Uchrashuvlar soni, murojaatlarning hal etilish tezligi va qoniqish darajasi yagona raqamli dashboardda o‘lchanmagani sababli boshqaruv qarorlari taxminiy bo‘ladi.',
    metric: 'KPI o‘lchovi mavjud emas',
  },
];

export const MAIN_GOAL =
  '3 oy ichida oila va maktab o‘rtasida tezkor, segmentlangan va raqamli o‘lchanadigan hamkorlik tizimini joriy etib, ota-onalar ishtirokini 80% ga yetkazish hamda o‘quvchilarning davomati va o‘zlashtirish dinamikasini barqaror yaxshilash.';

export const GOAL_TASKS: GoalTask[] = [
  {
    number: '01',
    title: 'Tezkor axborot kanalini standartlashtirish',
    detail:
      'Davomat, uy vazifalari va ijobiy yutuqlar bo‘yicha yagona haftalik xabar shablonini joriy etish hamda javob berish reglamentini (24 soatgacha) belgilash.',
    deliverable: 'Yagona kommunikatsiya reglamenti',
  },
  {
    number: '02',
    title: 'Ota-onalar auditoriyasini segmentlash',
    detail:
      'Ehtiyoj va bandlik darajasiga ko‘ra 4 ta segmentga ajratib, har bir guruh uchun mos muloqot formatini (onlayn brifing, individual uchrashuv, mahorat darsi) yaratish.',
    deliverable: 'Segmentatsiya xaritasi (4 guruh)',
  },
  {
    number: '03',
    title: 'Qisqa va foydali uchrashuv madaniyatini yo‘lga qo‘yish',
    detail:
      'Uzoq va tanqidiy majlislar o‘rniga 30–40 daqiqalik maqsadli, yechimga yo‘naltirilgan va ijobiy qayta aloqa beruvchi uchrashuv ssenariylarini ishlab chiqish.',
    deliverable: 'Interaktiv majlis ssenariylari',
  },
  {
    number: '04',
    title: 'Raqamli KPI monitoring tizimini ishga tushirish',
    detail:
      'Ishtirok, javob tezligi, davomat, murojaatlar yopilishi va qoniqish indeksini bitta dashboardda haftalik hamda oylik kesimda kuzatib borish.',
    deliverable: 'Avtomatlashgan KPI dashboard',
  },
  {
    number: '05',
    title: 'O‘qituvchi va ota-ona salohiyatini rivojlantirish',
    detail:
      'Sinf rahbarlari uchun konstruktiv muloqot bo‘yicha qisqa seminar, ota-onalar uchun esa uy ta’limini qo‘llab-quvvatlash bo‘yicha ixcham eslatmalar tayyorlash.',
    deliverable: 'Amaliy qo‘llanma va eslatmalar',
  },
];

export const MECHANISM_INTRO =
  'Loyihaning amaliy yadrosi uchta o‘zaro bog‘langan bosqichdan iborat. Birinchi bosqich ishonch va tezkor xabardorlikni yaratadi, ikkinchisi har bir oilaning imkoniyatiga mos jalb etishni ta’minlaydi, uchinchisi esa barcha jarayonlarni fakt va raqamlar asosida boshqarishga imkon beradi.';

export const MECHANISM_STAGES: MechanismStage[] = [
  {
    stageNumber: '1-bosqich',
    title: 'Tezkor axborot',
    subtitle: 'Yagona kanal va aniq reglament',
    summary:
      'Ota-onalarga muhim o‘quv va tarbiyaviy yangiliklar kechiktirmasdan, qisqa va tushunarli shaklda yetkaziladi. Ma’lumotlar «muammo + yechim» va «ijobiy yutuq» muvozanatida beriladi.',
    actions: [
      'Haftalik «5 daqiqalik sinf dayjesti»: kelgusi hafta mavzulari, muhim sanalar va yutuqlar.',
      'Davomat yoki topshiriq bajarilmasligi holatida 2 soat ichida muloyim va faktga asoslangan xabarnoma.',
      'Murojaatlarga yagona «24 soatlik javob standarti» va ish vaqti chegaralarini belgilash.',
      'Har bir chorakda kamida 1 marta har bir o‘quvchi haqida shaxsiy ijobiy xabar yuborish.',
    ],
    tools: 'Telegram-kanal / bot, Elektron kundalik, standart xabar shablonlari',
    frequency: 'Kunlik (tezkor) · Haftalik (dayjest)',
  },
  {
    stageNumber: '2-bosqich',
    title: 'Segmentlangan jalb etish',
    subtitle: '4 guruh bo‘yicha manzilli hamkorlik',
    summary:
      'Har bir oilaga bir xil talab qo‘yish o‘rniga, ota-onalar bandligi, qiziqishi va o‘quvchi ehtiyojiga qarab mos ishtirok shakllari taklif etiladi.',
    actions: [
      '«Faol tashabbuskorlar» guruhi: sinf tadbirlari, ochiq darslar va kasbga yo‘naltirish uchrashuvlarini hammualliflikda tashkil etish.',
      '«Band ota-onalar» guruhi: 15 daqiqalik kechki onlayn uchrashuvlar, audio-xulosa va qulay jadval bo‘yicha mini-brifinglar.',
      '«Qo‘llab-quvvatlashga muhtoj oilalar» guruhi: psixolog va sinf rahbari ishtirokida individual rivojlanish rejasi (1:1).',
      '«Raqamli resurs cheklangan oilalar» guruhi: telefon qo‘ng‘irog‘i, bosma qisqa eslatma va shaxsiy qabul soatlari.',
    ],
    tools: 'Qisqa kirish so‘rovnomasi, 1:1 reja kartochkasi, gibrid (onlayn/oflayn) format',
    frequency: 'Oyiga 1–2 marta segment bo‘yicha',
  },
  {
    stageNumber: '3-bosqich',
    title: 'Raqamli monitoring',
    subtitle: 'Dashboard asosida tahlil va qaror qabul qilish',
    summary:
      'Barcha muloqot nuqtalari, qatnashuv, murojaatlarning yopilish tezligi va qoniqish darajasi yagona raqamli jadvalda jamlanib, zaif nuqtalar o‘z vaqtida tuzatiladi.',
    actions: [
      'Haftalik kuzatuv: xabarlarning o‘qilish darajasi, sababsiz dars qoldirishlar va kechiktirilgan murojaatlar.',
      'Oylik qisqa anonim so‘rovnoma (3 ta savol): axborot sifati, hurmat muhiti va amaliy foydalilik indeksi.',
      'Xavf guruhidagi o‘quvchilar uchun «ertagi ogohlantirish» belgilari (ketma-ket 3 kun davomat pasayishi yoki 2 ta topshiriq bajarilmasligi).',
      'Rahbariyat va sinf rahbarlari uchun qisqa oylik dashboard sharhi va keyingi oyga tuzatish choralari.',
    ],
    tools: 'Google Sheets / Looker dashboard, QR so‘rovnoma shakli, haftalik nazorat varaqasi',
    frequency: 'Haftalik nazorat · Oylik tahlil',
  },
];

export const KPI_ROWS: KpiRow[] = [
  {
    indicator: 'Ota-onalar faol ishtiroki (majlis va onlayn formatlarda)',
    baseline: '42%',
    target: '80%',
    unit: '%',
    frequency: 'Oylik',
    owner: 'Sinf rahbari',
    formula: '(Qatnashgan oilalar ÷ Jami oilalar) × 100',
  },
  {
    indicator: 'Xabarlarga o‘rtacha javob berish vaqti (ish kunida)',
    baseline: '48 soat',
    target: '≤ 12 soat',
    unit: 'soat',
    frequency: 'Haftalik',
    owner: 'Sinf rahbari / Koordinator',
    formula: 'Jami javob vaqti ÷ Kelib tushgan murojaatlar soni',
  },
  {
    indicator: 'Haftalik dayjestni o‘qib chiqish darajasi',
    baseline: '35%',
    target: '85%',
    unit: '%',
    frequency: 'Haftalik',
    owner: 'Axborot mas’uli',
    formula: '(Tasdiqlagan/ko‘rgan ota-onalar ÷ Jami oilalar) × 100',
  },
  {
    indicator: 'O‘quvchilarning umumiy davomat ko‘rsatkichi',
    baseline: '91%',
    target: '≥ 96%',
    unit: '%',
    frequency: 'Haftalik',
    owner: 'Sinf rahbari / Ma’naviy ishlar',
    formula: '(Qatnashgan o‘quvchi-kunlar ÷ Reja kunlari) × 100',
  },
  {
    indicator: 'Murojaatlarning belgilangan muddatda hal etilishi',
    baseline: '58%',
    target: '92%',
    unit: '%',
    frequency: 'Oylik',
    owner: 'Maktab ma’muriyati',
    formula: '(Muddatida yopilgan murojaatlar ÷ Jami murojaatlar) × 100',
  },
  {
    indicator: 'Ota-onalar qoniqish indeksi (5 ballik tizimda)',
    baseline: '3.4',
    target: '≥ 4.4',
    unit: 'ball',
    frequency: 'Oylik',
    owner: 'Psixolog / Loyiha rahbari',
    formula: 'Anonim so‘rovnomadagi o‘rtacha arifmetik baho',
  },
  {
    indicator: 'O‘qishda orqada qolish xavfi bor o‘quvchilar bilan 1:1 reja qamrovi',
    baseline: '30%',
    target: '100%',
    unit: '%',
    frequency: 'Oylik',
    owner: 'Sinf rahbari / Psixolog',
    formula: '(Individual rejaga ega o‘quvchilar ÷ Xavf guruhi) × 100',
  },
];

export const EXPECTED_OUTCOMES: ExpectedOutcome[] = [
  {
    label: 'Hamkorlik qamrovi',
    value: '+38 f.b.',
    description: 'Ota-onalarning faol ishtiroki 42% dan 80% gacha o‘sishi.',
  },
  {
    label: 'Davomat barqarorligi',
    value: '96%+',
    description: 'Sababsiz dars qoldirishlarning keskin kamayishi.',
  },
  {
    label: 'Muloqot tezligi',
    value: '4× tezroq',
    description: 'Murojaatlarga javob muddati 48 soatdan 12 soatgacha qisqarishi.',
  },
  {
    label: 'Vaqt tejalishi',
    value: '3+ soat',
    description: 'Shablon va dashboard hisobiga o‘qituvchi yuklamasining haftasiga 3 soatdan ortiq yengillashishi.',
  },
];

export const RISK_ITEMS: RiskItem[] = [
  {
    risk: 'Raqamli charchoq va xabarlarning ko‘pligidan befarqlik',
    level: 'Yuqori',
    impact: 'Ota-onalar guruh xabarlarini o‘qimay qo‘yishi va muhim e’lonlar o‘tkazib yuborilishi.',
    mitigation: 'Haftada 1 ta jamlangan dayjest, qisqa matn (maks. 5 band) va tungi soatlarda xabar yubormaslik reglamenti.',
    owner: 'Sinf rahbari',
  },
  {
    risk: 'O‘qituvchilarning qo‘shimcha hisobotga qarshiligi',
    level: 'Yuqori',
    impact: 'Monitoring jadvali o‘z vaqtida to‘ldirilmasligi va ma’lumotlarning eskirishi.',
    mitigation: 'Barcha shakllarni 5 daqiqada to‘ldiriladigan qilib soddalashtirish va tayyor xabar shablonlari bilan ta’minlash.',
    owner: 'Loyiha rahbari',
  },
  {
    risk: 'Ayrim oilalarda internet yoki smartfon imkoniyatining pastligi',
    level: 'O‘rta',
    impact: 'Raqamli segmentdan ayrim ota-onalarning tushib qolishi va tengsizlik yuzaga kelishi.',
    mitigation: 'Muqobil oflayn kanal (qisqa telefon qo‘ng‘irog‘i, bosma haftalik eslatma va shaxsiy qabul soati).',
    owner: 'Sinf rahbari / Ma’naviy ishlar',
  },
  {
    risk: 'Shaxsiy ma’lumotlar maxfiyligining buzilishi',
    level: 'O‘rta',
    impact: 'Ota-onalarning maktabga bo‘lgan ishonchi pasayishi va nizolar kelib chiqishi.',
    mitigation: 'Baholar va intizomiy masalalarni umumiy guruhda muhokama qilmaslik — faqat shaxsiy kanalda yuborish.',
    owner: 'Maktab ma’muriyati',
  },
  {
    risk: 'Loyiha natijalarining 3 oydan keyin so‘nib qolishi',
    level: 'Past',
    impact: 'Muloqot yana eski tartibsiz va kechikuvchi holatga qaytishi.',
    mitigation: 'Muvaffaqiyatli amaliyotlarni maktabning yillik ish rejasi va sinf rahbarlari reglamentiga rasman kiritish.',
    owner: 'Direktor o‘rinbosari',
  },
];

export const ROADMAP_PHASES: RoadmapPhase[] = [
  {
    month: '1-oy',
    title: 'Tayyorgarlik va diagnostika',
    focus: 'Hozirgi holatni o‘lchash, reglament yaratish va sinov kanallarini ishga tushirish.',
    milestones: [
      '1-hafta: Ota-onalar va o‘qituvchilardan boshlang‘ich qisqa so‘rovnoma olish (baseline aniqlash).',
      '2-hafta: Ota-onalarni 4 ta segmentga ajratish va aloqa ma’lumotlarini yangilash.',
      '3-hafta: Yagona kommunikatsiya reglamenti, xabar shablonlari va KPI jadvalini tasdiqlash.',
      '4-hafta: Sinf rahbarlari uchun 1 soatlik amaliy seminar va Telegram/elektron kanalni ishga tushirish.',
    ],
    deliverable: 'Tasdiqlangan reglament, segmentlar xaritasi va boshlang‘ich KPI bazasi',
    checkpoint: '4-hafta yakuni: 100% sinflarda aloqa kanali faol va baseline qayd etilgan',
  },
  {
    month: '2-oy',
    title: 'Amaliy sinov va jalb etish',
    focus: 'Uch bosqichli mexanizmni to‘liq ishlatish va segmentlangan tadbirlarni o‘tkazish.',
    milestones: [
      '5-hafta: Haftalik «5 daqiqalik sinf dayjesti»ni barcha tanlangan sinflarda muntazam yuborish.',
      '6-hafta: «Band ota-onalar» uchun 15 daqiqalik onlayn brifing va «Faol guruh» bilan hamkorlik uchrashuvi.',
      '7-hafta: Xavf guruhidagi o‘quvchilarning oilalari bilan psixolog ishtirokida 1:1 rejalar tuzish.',
      '8-hafta: Birinchi oraliq anonim so‘rovnoma va raqamli dashboard orqali tuzatishlar kiritish.',
    ],
    deliverable: 'Ishlayotgan 4 segmentli formatlar va birinchi oraliq tahliliy hisobot',
    checkpoint: '8-hafta yakuni: ishtirok ≥ 65%, javob vaqti ≤ 18 soat',
  },
  {
    month: '3-oy',
    title: 'Tahlil, optimallashtirish va kengaytirish',
    focus: 'Natijalarni mustahkamlash, KPI ni baholash va tajribani butun maktabga joriy etish.',
    milestones: [
      '9-hafta: Eng yaxshi natija ko‘rsatgan muloqot shablonlari va uchrashuv ssenariylarini saralash.',
      '10-hafta: Xavflarni qayta baholash va pasayish kuzatilgan segmentlar bilan qo‘shimcha manzilli ish.',
      '11-hafta: Yakuniy qoniqish so‘rovnomasi, davomat va murojaatlar statistikasi taqqoslanishi (1-oy vs 3-oy).',
      '12-hafta: Pedagogik kengashda loyiha himoyasi va maktab miqyosida barqaror joriy etish rejasi.',
    ],
    deliverable: 'Yakuniy KPI hisobot, uslubiy qo‘llanma va kengaytirish qarori',
    checkpoint: '12-hafta yakuni: ishtirok ≥ 80%, davomat ≥ 96%, qoniqish ≥ 4.4/5',
  },
];

export const SLIDES: SlideDefinition[] = [
  {
    id: 1,
    code: '01 / 08',
    kicker: 'Titul slayd',
    title: 'Ota-onalar bilan ishlash samaradorligi',
    visualKey: 'cover',
    figureCaption: 'Zamonaviy maktab va oila hamkorligi modeli',
    speakerNotes:
      'Assalomu alaykum, hurmatli ishtirokchilar. Bugun sizlarga maktab va oila hamkorligini tizimli, qulay va o‘lchanadigan bosqichga olib chiqishga qaratilgan «Ota-onalar bilan ishlash samaradorligi» loyihasini taqdim etamiz. Taqdimot 7 ta asosiy tarkibiy bo‘limni qamrab oladi.',
  },
  {
    id: 2,
    code: '02 / 08',
    kicker: '1-bo‘lim',
    title: 'Loyiha pasporti',
    visualKey: 'passport',
    figureCaption: 'Loyihaning asosiy parametrlari va resurslar xaritasi',
    speakerNotes:
      'Ushbu slaydda loyihaning qisqa pasporti keltirilgan: muddati 3 oy, maqsadli auditoriya 5–9-sinflar, asosiy metodologiya esa tezkor axborot, segmentlangan jalb etish va raqamli monitoring uchligiga tayanadi.',
  },
  {
    id: 3,
    code: '03 / 08',
    kicker: '2-bo‘lim',
    title: 'Dolzarbligi',
    visualKey: 'relevance',
    figureCaption: 'Oila va maktab o‘rtasidagi uzluksiz aloqa ko‘prigi',
    speakerNotes:
      'Nega aynan hozir bu loyiha zarur? Chunki axborot kechikishi, bir xil yondashuv va o‘qituvchi yuklamasi hamkorlik samarasini pasaytiradi. Maqsadimiz — muammodan keyin emas, muammodan oldin muloqot qiladigan tizim yaratish.',
  },
  {
    id: 4,
    code: '04 / 08',
    kicker: '3-bo‘lim',
    title: 'Maqsad va vazifalar',
    visualKey: 'goals',
    figureCaption: 'Umumiy ta’lim natijasiga bosqichma-bosqich erishish sxemasi',
    speakerNotes:
      'Loyihaning bosh maqsadi — 3 oy ichida ota-onalar ishtirokini 42% dan 80% gacha oshirish va davomatni 96%+ darajada barqarorlashtirish. Buning uchun 5 ta aniq va o‘lchanadigan vazifa belgilangan.',
  },
  {
    id: 5,
    code: '05 / 08',
    kicker: '4-bo‘lim',
    title: '3 bosqichli amaliy mexanizm',
    visualKey: 'mechanism',
    figureCaption: 'Tezkor axborot · Segmentlangan jalb etish · Raqamli monitoring',
    speakerNotes:
      'Mexanizm uchta o‘zaro bog‘langan halqadan iborat: 1) haftalik dayjest va 24 soatlik javob standarti; 2) ota-onalarni 4 ta segmentga bo‘lib manzilli ishlash; 3) barcha ko‘rsatkichlarni raqamli dashboard orqali boshqarish.',
  },
  {
    id: 6,
    code: '06 / 08',
    kicker: '5-bo‘lim',
    title: 'KPI jadvali',
    visualKey: 'kpi',
    figureCaption: 'Asosiy natijadorlik ko‘rsatkichlarini kuzatish dashboardi',
    speakerNotes:
      'Samaradorlik taxmin bilan emas, raqamlar bilan baholanadi. Slaydda 7 ta asosiy KPI — boshlang‘ich holat, 3 oylik maqsad, o‘lchash davriyligi va mas’ul ijrochi bilan keltirilgan.',
  },
  {
    id: 7,
    code: '07 / 08',
    kicker: '6-bo‘lim',
    title: 'Natijalar va xavflar',
    visualKey: 'risks',
    figureCaption: 'Kutilayotgan samara va xavflarni boshqarish muvozanati',
    speakerNotes:
      'Kutilayotgan asosiy natijalar qatorida ishtirok o‘sishi, 4 barobar tezkor muloqot va o‘qituvchi vaqtining tejalishi bor. Shu bilan birga, raqamli charchoq, texnik cheklov va maxfiylik xavflariga oldindan choralar belgilangan.',
  },
  {
    id: 8,
    code: '08 / 08',
    kicker: '7-bo‘lim',
    title: '1–3 oylik yo‘l xaritasi',
    visualKey: 'roadmap',
    figureCaption: 'Uch oylik bosqichma-bosqich joriy etish rejasi',
    speakerNotes:
      'Loyiha 3 oyga bo‘lingan: 1-oy diagnostika va tayyorgarlik, 2-oy amaliy sinov va segmentlangan jalb etish, 3-oy tahlil va maktab miqyosida kengaytirish. Har oy yakunida aniq nazorat nuqtasi (checkpoint) mavjud.',
  },
];

export const PROJECT_SECTIONS = [
  { id: 'sec-1', number: '1', label: 'Loyiha pasporti' },
  { id: 'sec-2', number: '2', label: 'Dolzarbligi' },
  { id: 'sec-3', number: '3', label: 'Maqsad va vazifalar' },
  { id: 'sec-4', number: '4', label: '3 bosqichli mexanizm' },
  { id: 'sec-5', number: '5', label: 'KPI jadvali' },
  { id: 'sec-6', number: '6', label: 'Natijalar va xavflar' },
  { id: 'sec-7', number: '7', label: '1–3 oylik yo‘l xaritasi' },
] as const;

// ---------- SIGNATURE SEMINAR & WORKSHOP DATA ----------

export type AccentTone = 'violet' | 'coral' | 'teal' | 'gold';

export interface WhyChangeCard {
  accent: AccentTone;
  title: string;
  description: string;
}

export const WHY_CHANGE_CARDS: WhyChangeCard[] = [
  {
    accent: 'violet',
    title: 'Axborot tarqoq va kechikmoqda',
    description:
      'Ota-onalar ko‘plab guruhlarda muhim xabarlarni yo‘qotib qo‘yadi. Qisqa, haftalik va tartibli dayjest ularning ishonchini darhol oshiradi.',
  },
  {
    accent: 'coral',
    title: 'Oila ehtiyojlari turlicha',
    description:
      'Har bir ota-onaning ish vaqti, raqamli ko‘nikmasi va imkoniyati har xil. Barchaga bir xil majlis o‘tkazish o‘rniga segmentlangan yondashuv zarur.',
  },
  {
    accent: 'teal',
    title: 'Natijani raqamsiz o‘lchab bo‘lmaydi',
    description:
      'Qatnashuv, javob tezligi va qoniqish indeksi aniq KPI jadvalida ko‘rinsa, boshqaruv qarorlari taxminga emas, faktga tayanadi.',
  },
];

export const WHY_CHANGE_QUESTION =
  'Savol: oxirgi chorakda ota-onalar bilan muloqotingizda nima yaxshi ishladi va nima o‘zgardi?';

export interface SixPillarItem {
  accent: AccentTone;
  title: string;
  description: string;
}

export const SIX_PILLARS: SixPillarItem[] = [
  {
    accent: 'violet',
    title: 'Tezkor xabardorlik',
    description: 'Muhim yangilik va davomat haqida 2 soat ichida aniq, muloyim xabar beradi.',
  },
  {
    accent: 'coral',
    title: 'Hurmat va empatiya',
    description: 'Ayblash o‘rniga ota-onani tinglaydi va hamkorlik ohangida yechim taklif etadi.',
  },
  {
    accent: 'teal',
    title: 'Raqamli intizom',
    description: 'Tartibli kanal, haftalik dayjest va oddiy dashboarddan maqsadli foydalanadi.',
  },
  {
    accent: 'violet',
    title: 'Segmentlangan yondashuv',
    description: 'Band, faol yoki yordamga muhtoj oilalar uchun mos muloqot shaklini tanlaydi.',
  },
  {
    accent: 'coral',
    title: 'Ijobiy qayta aloqa',
    description: 'Har chorakda har bir o‘quvchi haqida kamida bitta yutuqli xabar ulashadi.',
  },
  {
    accent: 'teal',
    title: 'Doimiy monitoring',
    description: 'Oylik 3 savolli anonim so‘rovnoma asosida o‘z ishini muntazam yaxshilab boradi.',
  },
];

export const TRADITIONAL_VS_MODERN = {
  traditionalTitle: 'An’anaviy yondashuv',
  traditionalPoints: [
    'Faqat muammo chiqqanda bog‘laniladi',
    'Uzoq, bir tomonlama va tanqidiy majlislar',
    'Barcha ota-onalarga bir xil xabar va format',
    'Natija taxminiy baholanadi, KPI yuritilmaydi',
    'Shaxsiy masalalar umumiy chatda muhokama qilinadi',
  ],
  modernTitle: 'Zamonaviy yondashuv',
  modernPoints: [
    'Muntazam profilaktik va ijobiy muloqot',
    '30–40 daqiqalik maqsadli, yechimga qaratilgan uchrashuv',
    '4 segment bo‘yicha moslashtirilgan gibrid format',
    'Raqamli dashboard va oylik qoniqish o‘lchovi',
    'Maxfiylik saqlanadi: individual masala 1:1 kanalda',
  ],
};

export interface ActiveMethodCard {
  accent: AccentTone;
  title: string;
  minutes: number;
  description: string;
}

export const ACTIVE_METHODS: ActiveMethodCard[] = [
  {
    accent: 'violet',
    title: 'Tezkor dayjest',
    minutes: 5,
    description:
      'Haftalik mavzular, muhim sanalar va sinf yutuqlarini 5 qisqa bandda jamlab yuboring.',
  },
  {
    accent: 'coral',
    title: 'Fikrla — ulash — kelish',
    minutes: 7,
    description:
      'Ota-onalar avval savolga yakka javob beradi, so‘ng kichik guruhda muhokama qilib taklif aytadi.',
  },
  {
    accent: 'teal',
    title: 'Muammo xaritasi',
    minutes: 8,
    description:
      'Markaziy masala atrofida sabab, uy sharoitidagi ko‘mak va maktab yordamini bog‘lab chizing.',
  },
  {
    accent: 'violet',
    title: 'Chiqish chiptasi',
    minutes: 3,
    description:
      'Uchrashuv yakunida har bir ota-ona bitta foydali xulosa va bitta savolini qoldiradi.',
  },
];

export const CASE_STUDY_PROMPT =
  'Sinfingizdagi ota-onalarning yarmi umumiy majlisga kela olmayapti, guruhdagi xabarlarga esa kam javob berishmoqda. Siz qanday 3 qadamli yechim taklif qilasiz?';

export const CASE_STUDY_STEPS = [
  {
    accent: 'violet' as AccentTone,
    step: '1. Sabab',
    minutes: 5,
    description: '4–5 kishilik guruhda qatnashuv pastligining asosiy 3 sababini aniqlang.',
  },
  {
    accent: 'coral' as AccentTone,
    step: '2. Yechim',
    minutes: 10,
    description: 'Band ota-onalar uchun tezkor onlayn va qulay oflayn format ishlab chiqing.',
  },
  {
    accent: 'teal' as AccentTone,
    step: '3. Taqdimot',
    minutes: 2,
    description: 'Har bir guruh eng amaliy va tez ishlaydigan bitta g‘oyasini taqdim etadi.',
  },
];

export interface ActionPlanColumn {
  id: string;
  accent: AccentTone;
  horizon: string;
  summary: string;
  defaultTasks: string[];
}

export const ACTION_PLAN_COLUMNS: ActionPlanColumn[] = [
  {
    id: 'tomorrow',
    accent: 'violet',
    horizon: 'Ertaga',
    summary: 'Tezkor boshlash uchun 3 ta eng sodda qadam.',
    defaultTasks: [
      'Sinf uchun yagona rasmiy Telegram-kanal qoidalarini e’lon qiling',
      'Qisqa 3 savolli kirish so‘rovnoma havolasini yuboring',
      '2 nafar o‘quvchining ota-onasiga shaxsiy ijobiy xabar yozing',
    ],
  },
  {
    id: 'week',
    accent: 'coral',
    horizon: 'Shu hafta',
    summary: 'Segmentlash va birinchi haftalik dayjest.',
    defaultTasks: [
      'Ota-onalarni 4 ta segmentga (faol, band, ko‘mak, oflayn) ajrating',
      'Ilk «5 daqiqalik sinf dayjesti»ni juma kuni e’lon qiling',
      'Band ota-onalar uchun 15 daqiqalik onlayn brifing belgilang',
    ],
  },
  {
    id: 'month',
    accent: 'teal',
    horizon: 'Shu oy',
    summary: 'Monitoring, tahlil va natijani mustahkamlash.',
    defaultTasks: [
      'KPI dashboard jadvalini to‘ldirib, boshlang‘ich holatni qayd eting',
      'Xavf guruhidagi o‘quvchilar bilan 1:1 reja tuzing',
      'Oylik anonim so‘rovnoma olib, keyingi oy rejasini yangilang',
    ],
  },
];

