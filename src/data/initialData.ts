import {
  ClassroomStudent,
  DayAttendance,
  HomeworkStatus,
  LiteraryQuote,
  PortalState,
  StudentRecord,
  StudentWeekEntry,
  WeekData,
} from '../types/portal';

export const PRESCHOOL_ACTIVITIES: string[] = [
  'Matematik Etkinliği',
  'Fen Etkinliği',
  'Sanat Etkinliği',
  'Drama Etkinliği',
  'Türkçe Dil Etkinliği',
  'Oyun ve Hareket Etkinliği',
  'Müzik Etkinliği',
  'Okuma Yazmaya Hazırlık',
];

export const INITIAL_STUDENTS: StudentRecord[] = [
  { id: 'stu-1', firstName: 'Ahmet', maskedLastName: 'Y***', studentNo: '101' },
  { id: 'stu-2', firstName: 'Zeynep', maskedLastName: 'K***', studentNo: '102' },
  { id: 'stu-3', firstName: 'Emirhan', maskedLastName: 'D***', studentNo: '103' },
  { id: 'stu-4', firstName: 'Elif', maskedLastName: 'A***', studentNo: '104' },
  { id: 'stu-5', firstName: 'Kerem', maskedLastName: 'Ö***', studentNo: '105' },
  { id: 'stu-6', firstName: 'Defne', maskedLastName: 'Ş***', studentNo: '106' },
  { id: 'stu-7', firstName: 'Yusuf', maskedLastName: 'Ç***', studentNo: '107' },
  { id: 'stu-8', firstName: 'Ecrin', maskedLastName: 'T***', studentNo: '108' },
  { id: 'stu-9', firstName: 'Mert', maskedLastName: 'B***', studentNo: '109' },
  { id: 'stu-10', firstName: 'Azra', maskedLastName: 'G***', studentNo: '110' },
];

export const INITIAL_CLASSROOM_STUDENTS: ClassroomStudent[] = [
  { id: 'cls-1', firstName: 'Ahmet', maskedLastName: 'Y***', handRaised: true, spokenCount: 0 },
  { id: 'cls-2', firstName: 'Zeynep', maskedLastName: 'K***', handRaised: true, spokenCount: 1 },
  { id: 'cls-3', firstName: 'Emirhan', maskedLastName: 'D***', handRaised: false, spokenCount: 0 },
  { id: 'cls-4', firstName: 'Elif', maskedLastName: 'A***', handRaised: true, spokenCount: 0 },
  { id: 'cls-5', firstName: 'Kerem', maskedLastName: 'Ö***', handRaised: false, spokenCount: 1 },
  { id: 'cls-6', firstName: 'Defne', maskedLastName: 'Ş***', handRaised: true, spokenCount: 0 },
  { id: 'cls-7', firstName: 'Yusuf', maskedLastName: 'Ç***', handRaised: false, spokenCount: 0 },
  { id: 'cls-8', firstName: 'Ecrin', maskedLastName: 'T***', handRaised: true, spokenCount: 0 },
  { id: 'cls-9', firstName: 'Mert', maskedLastName: 'B***', handRaised: false, spokenCount: 0 },
  { id: 'cls-10', firstName: 'Azra', maskedLastName: 'G***', handRaised: true, spokenCount: 0 },
  { id: 'cls-11', firstName: 'Deniz', maskedLastName: 'M***', handRaised: false, spokenCount: 0 },
  { id: 'cls-12', firstName: 'Berra', maskedLastName: 'E***', handRaised: true, spokenCount: 0 },
  { id: 'cls-13', firstName: 'Çağan', maskedLastName: 'S***', handRaised: false, spokenCount: 0 },
  { id: 'cls-14', firstName: 'Nehir', maskedLastName: 'K***', handRaised: true, spokenCount: 0 },
  { id: 'cls-15', firstName: 'Arda', maskedLastName: 'P***', handRaised: false, spokenCount: 0 },
  { id: 'cls-16', firstName: 'İpek', maskedLastName: 'U***', handRaised: false, spokenCount: 0 },
  { id: 'cls-17', firstName: 'Eymen', maskedLastName: 'V***', handRaised: true, spokenCount: 0 },
  { id: 'cls-18', firstName: 'Miray', maskedLastName: 'H***', handRaised: false, spokenCount: 0 },
  { id: 'cls-19', firstName: 'Rüzgar', maskedLastName: 'N***', handRaised: false, spokenCount: 0 },
  { id: 'cls-20', firstName: 'Lina', maskedLastName: 'Z***', handRaised: true, spokenCount: 0 },
];

function createEntry(
  homework: HomeworkStatus,
  days: [DayAttendance, DayAttendance, DayAttendance, DayAttendance, DayAttendance],
  note = ''
): StudentWeekEntry {
  return {
    homework,
    attendance: {
      pzt: days[0],
      sal: days[1],
      car: days[2],
      per: days[3],
      cum: days[4],
    },
    note,
  };
}

export const INITIAL_WEEKS: WeekData[] = [
  {
    id: 'week-1',
    label: '1. Hafta',
    dateRange: '14 – 18 Aralık 2026',
    entries: {
      'stu-1': createEntry('yapildi', ['var', 'var', 'var', 'var', 'var'], 'Matematik örüntü oyununda çok istekli.'),
      'stu-2': createEntry('yapildi', ['var', 'var', 'var', 'var', 'var'], 'Drama etkinliğinde harika canlandırma yaptı.'),
      'stu-3': createEntry('eksik', ['var', 'var', 'yok', 'var', 'var'], 'Çarşamba devamsız, kes-yapıştır çalışması yarım.'),
      'stu-4': createEntry('yapildi', ['var', 'var', 'var', 'var', 'var'], 'Makas kullanımı çok gelişti.'),
      'stu-5': createEntry('yapilmadi', ['var', 'izinli', 'var', 'var', 'var'], 'Salı sağlık izni.'),
      'stu-6': createEntry('yapildi', ['var', 'var', 'var', 'var', 'var'], 'Sanat etkinliğinde özgün renkler kullandı.'),
      'stu-7': createEntry('yapildi', ['var', 'var', 'var', 'yok', 'var'], 'Fen deneyinde meraklı sorular sordu.'),
      'stu-8': createEntry('eksik', ['var', 'var', 'var', 'var', 'var'], 'Çizgi takip sayfası evde tamamlanacak.'),
      'stu-9': createEntry('yapildi', ['var', 'var', 'var', 'var', 'var'], 'Arkadaşlarıyla paylaşımcı.'),
      'stu-10': createEntry('yapildi', ['var', 'var', 'var', 'var', 'izinli'], 'Cuma aile izni.'),
    },
  },
  {
    id: 'week-2',
    label: '2. Hafta',
    dateRange: '21 – 25 Aralık 2026',
    entries: {
      'stu-1': createEntry('yapildi', ['var', 'var', 'var', 'var', 'var'], '1-20 arası nesne eşleştirmeyi tamamladı.'),
      'stu-2': createEntry('yapildi', ['var', 'var', 'var', 'var', 'var'], 'Fen etkinliğinde gözlem lideri oldu.'),
      'stu-3': createEntry('yapildi', ['var', 'var', 'var', 'var', 'var'], 'Eksik sanat çalışmasını tamamladı.'),
      'stu-4': createEntry('yapildi', ['var', 'var', 'izinli', 'var', 'var'], 'Ritim ve müzik oyununa aktif katıldı.'),
      'stu-5': createEntry('eksik', ['var', 'var', 'var', 'var', 'var'], 'Evdeki fen gözlem resmi getirilecek.'),
      'stu-6': createEntry('yapildi', ['var', 'var', 'var', 'var', 'var'], 'Hikâye tamamlama etkinliğinde çok yaratıcı.'),
      'stu-7': createEntry('yapilmadi', ['yok', 'var', 'var', 'var', 'var'], 'Pazartesi devamsız.'),
      'stu-8': createEntry('yapildi', ['var', 'var', 'var', 'var', 'var'], 'İnce motor becerilerinde güzel ilerleme.'),
      'stu-9': createEntry('yapildi', ['var', 'var', 'var', 'var', 'yok'], 'Drama oyununda çok keyifliydi.'),
      'stu-10': createEntry('yapildi', ['var', 'var', 'var', 'var', 'var'], 'Sayı bloklarıyla kule kurdu.'),
    },
  },
  {
    id: 'week-3',
    label: '3. Hafta',
    dateRange: '28 Aralık – 1 Ocak 2027',
    entries: {
      'stu-1': createEntry('yapildi', ['var', 'var', 'var', 'var', 'var'], ''),
      'stu-2': createEntry('yapildi', ['var', 'var', 'var', 'var', 'var'], ''),
      'stu-3': createEntry('yapildi', ['var', 'var', 'var', 'var', 'var'], ''),
      'stu-4': createEntry('yapildi', ['var', 'var', 'var', 'var', 'var'], ''),
      'stu-5': createEntry('yapildi', ['var', 'var', 'var', 'var', 'var'], ''),
      'stu-6': createEntry('yapildi', ['var', 'var', 'var', 'var', 'var'], ''),
      'stu-7': createEntry('eksik', ['var', 'var', 'var', 'var', 'var'], ''),
      'stu-8': createEntry('yapildi', ['var', 'var', 'var', 'var', 'var'], ''),
      'stu-9': createEntry('yapildi', ['var', 'var', 'var', 'var', 'var'], ''),
      'stu-10': createEntry('yapildi', ['var', 'var', 'var', 'var', 'var'], ''),
    },
  },
];

export const INITIAL_PORTAL_STATE: PortalState = {
  students: INITIAL_STUDENTS,
  weeks: INITIAL_WEEKS,
  games: [
    {
      id: 'game-canva-1',
      name: 'Etkileşimli Sınıf Oyunu',
      url: 'https://boar-h0fkqf.my.canva.site/',
      category: 'Canva Oyunu',
      addedAt: '2026-12-22',
    },
    {
      id: 'game-1',
      name: '6 Yaş Sayı ve Örüntü Oyunu',
      url: 'https://wordwall.net/tr',
      category: 'Matematik Etkinliği',
      addedAt: '2026-12-18',
    },
    {
      id: 'game-2',
      name: 'Renkler ve Şekiller Eşleştirme',
      url: 'https://www.mathplayground.com',
      category: 'Dikkat & Görsel Algı',
      addedAt: '2026-12-19',
    },
    {
      id: 'game-3',
      name: 'Mevsimler ve Doğa Keşfi',
      url: 'https://www.geoguessr.com/seterra/tr',
      category: 'Fen Etkinliği',
      addedAt: '2026-12-20',
    },
  ],
  assignments: [
    {
      id: 'hw-1',
      title: 'Evdeki Nesnelerle 1–20 Sayma ve Renk Örüntüsü',
      weekLabel: '2. Hafta',
      subject: 'Matematik Etkinliği',
      description:
        '6 yaş grubumuz için evdeki düğme, blok veya mandallarla 2’li renk örüntüsü (örneğin kırmızı-mavi-kırmızı-mavi) oluşturup toplam nesne sayısını birlikte sayınız.',
      dueDate: '2026-12-25',
      dueTime: '17:00',
      createdAt: '2026-12-21',
    },
    {
      id: 'hw-2',
      title: 'Yüzen ve Batan Nesneler Gözlem Deneyi',
      weekLabel: '2. Hafta',
      subject: 'Fen Etkinliği',
      description:
        'Bir kap suyun içine tahta kaşık, metal kaşık, yaprak, plastik kapak ve taş bırakmadan önce çocuğunuzla tahmin yürütünüz; gözlem sonucunu küçük bir resimle kâğıda çiziniz.',
      dueDate: '2026-12-28',
      dueTime: '18:00',
      createdAt: '2026-12-22',
    },
    {
      id: 'hw-3',
      title: 'Kış Mevsimi Pamuk ve Renkli Kâğıt Kolajı',
      weekLabel: '3. Hafta',
      subject: 'Sanat Etkinliği',
      description:
        'Çocuk makası ile renkli kâğıtları kesip pamuk yardımıyla kendi kış manzarası resmini oluşturunuz. Kesme ve yapıştırma aşamasında çocuğunuzun kendi başına denemesine fırsat veriniz.',
      dueDate: '2026-12-30',
      dueTime: '17:30',
      createdAt: '2026-12-22',
    },
    {
      id: 'hw-4',
      title: 'Duygularımızı Canlandıralım — Aile Drama Oyunu',
      weekLabel: '3. Hafta',
      subject: 'Drama Etkinliği',
      description:
        'Ayna karşısında ve aile bireyleriyle mutlu, şaşkın, heyecanlı ve meraklı yüz ifadelerini canlandırıp bu duyguları ne zaman hissettiğimiz üzerine kısa sohbet ediniz.',
      dueDate: '2027-01-02',
      dueTime: '16:00',
      createdAt: '2026-12-22',
    },
  ],
  lessonPlans: [
    {
      id: 'plan-1',
      weekNumber: 1,
      weekLabel: '1. Hafta',
      title: 'Sayıları Tanıyorum, Geometrik Şekilleri Eşleştiriyorum (6 Yaş)',
      subject: 'Matematik Etkinliği',
      objectives:
        '1’den 20’ye kadar ritmik sayar; nesne sayısı ile rakamı eşleştirir; daire, kare, üçgen ve dikdörtgen şekillerini sınıf içi nesnelerde ayırt eder.',
      activities:
        '1) Çember zamanında ritmik sayma ve parmak oyunu (10 dk)\n2) Renkli ahşap bloklarla 2’li ve 3’lü örüntü kurma (15 dk)\n3) Sınıfta şekil avı oyunu ve değerlendirme (15 dk)',
      duration: '40 dk',
      uploadedAt: '2026-12-14',
    },
    {
      id: 'plan-2',
      weekNumber: 2,
      weekLabel: '2. Hafta',
      title: 'Ana Renklerin Dansı ve Suyun Yolculuğu Deneyi (6 Yaş)',
      subject: 'Fen Etkinliği',
      objectives:
        'Olay ve nesnelerle ilgili tahminde bulunur, neden-sonuç ilişkisi kurar; ana renklerin karışımıyla oluşan ara renkleri gözlemler.',
      activities:
        '1) Şeffaf bardaklarda kırmızı-sarı-mavi su karışımı tahmini (10 dk)\n2) Damlalık kullanarak ara renkleri (turuncu, yeşil, mor) keşfetme (15 dk)\n3) Gözlem defterine deney resmi çizme ve sohbet (15 dk)',
      duration: '40 dk',
      uploadedAt: '2026-12-18',
    },
    {
      id: 'plan-3',
      weekNumber: 3,
      weekLabel: '3. Hafta',
      title: 'Doğal Malzemelerle Baskı ve Özgün Kolaj Atölyesi (6 Yaş)',
      subject: 'Sanat Etkinliği',
      objectives:
        'Küçük kas gelişimini destekleyen kesme, yırtma-yapıştırma ve fırça tutma becerilerini geliştirir; özgün sanat ürünü oluşturur.',
      activities:
        '1) Kuru yaprak ve süngerle sulu boya baskı denemesi (15 dk)\n2) Çocuk makası ile şerit kesme ve kolaj tamamlama (15 dk)\n3) Sınıf sergi duvarına eserleri asma ve arkadaşlarını takdir etme (10 dk)',
      duration: '40 dk',
      uploadedAt: '2026-12-21',
    },
    {
      id: 'plan-4',
      weekNumber: 4,
      weekLabel: '4. Hafta',
      title: 'Ormandaki Dostlar — Yaratıcı Drama ve Ritim Çemberi (6 Yaş)',
      subject: 'Drama Etkinliği',
      objectives:
        'Beden dilini ve ses tonunu yaratıcı biçimde kullanır; empati kurar, grup içinde sırasını bekleyerek rol üstlenir.',
      activities:
        '1) Müzik eşliğinde sincap, ayı ve kuş yürüyüşü ısınma oyunu (10 dk)\n2) "Kayıp Palamut" hikâyesinin doğaçlama canlandırılması (20 dk)\n3) Rahatlama nefesi ve duygu paylaşım çemberi (10 dk)',
      duration: '40 dk',
      uploadedAt: '2026-12-22',
    },
  ],
  resources: [
    {
      id: 'res-1',
      title: '6 Yaş Grubu Sanat ve Fen Etkinliği Malzeme Bilgilendirmesi',
      category: 'duyuru',
      content:
        'Sevgili velilerimiz, bu hafta gerçekleştireceğimiz Sanat Etkinliği (kış kolajı) ve Fen Etkinliği (yüzen-batan nesneler) için çocuklarımızın çantasında 1 adet çocuk makası, prit yapıştırıcı ve küçük bir el havlusu bulundurmanızı rica ederim. — Elif Murat',
      createdAt: '2026-12-22',
    },
    {
      id: 'res-2',
      title: '6 Yaş Okuma Yazmaya Hazırlık ve İnce Motor Gelişim Notu',
      category: 'not',
      content:
        '6 yaş grubu çocuklarımızda kalem tutma ve el-göz koordinasyonunu desteklemek için evde oyun hamuru yoğurma, mandal takma, boncuk dizme ve her akşam 15 dakika resimli hikâye kitabı üzerine sohbet etme çok faydalıdır.',
      createdAt: '2026-12-20',
    },
    {
      id: 'res-3',
      title: 'MEB Okul Öncesi Etkinlik Havuzu ve Aile Katılım Rehberi',
      category: 'kaynak',
      content:
        '6 yaş grubu için evde uygulanabilecek matematik, fen, sanat, drama ve hareket etkinlik örnekleri içeren resmi kaynak.',
      linkUrl: 'https://tegm.meb.gov.tr',
      linkLabel: 'Okul Öncesi Etkinlik Kaynağına Git',
      createdAt: '2026-12-19',
    },
  ],
  classroomStudents: INITIAL_CLASSROOM_STUDENTS,
};

export const TURKISH_LITERARY_QUOTES: LiteraryQuote[] = [
  {
    id: 'q-1',
    text: 'Dünyanın en basit, en zavallı, hatta en ahmak adamı bile, insanı hayretten hayrete düşürecek ne müthiş ve karışık bir ruha maliktir.',
    author: 'Sabahattin Ali',
    work: 'Kürk Mantolu Madonna',
  },
  {
    id: 'q-2',
    text: 'İnsan, evrende gövdesi kadar değil, yüreği kadar yer kaplar.',
    author: 'Yaşar Kemal',
    work: 'İnce Memed',
  },
  {
    id: 'q-3',
    text: 'Ne içindeyim zamanın, ne de büsbütün dışında; yekpare, geniş bir anın parçalanmaz akışında.',
    author: 'Ahmet Hamdi Tanpınar',
    work: 'Bütün Şiirleri',
  },
  {
    id: 'q-4',
    text: 'Hayatta en hakiki mürşit ilimdir, fendir.',
    author: 'Mustafa Kemal Atatürk',
    work: 'Samsun Konuşması, 1924',
  },
  {
    id: 'q-5',
    text: 'Yaşamak bir ağaç gibi tek ve hür ve bir orman gibi kardeşçesine.',
    author: 'Nâzım Hikmet',
    work: 'Davet',
  },
  {
    id: 'q-6',
    text: 'Bir insanı sevmekle başlar her şey.',
    author: 'Sait Faik Abasıyanık',
    work: 'Alemdağ’da Var Bir Yılan',
  },
  {
    id: 'q-7',
    text: 'İnsan ancak bildiği kadar özgür, okuduğu kadar derindir.',
    author: 'Cemil Meriç',
    work: 'Bu Ülke',
  },
  {
    id: 'q-8',
    text: 'Kelimeler albayım, bazı anlamlara gelmiyor.',
    author: 'Oğuz Atay',
    work: 'Tehlikeli Oyunlar',
  },
  {
    id: 'q-9',
    text: 'Eğitimdir ki bir milleti ya hür, bağımsız, şanlı, yüksek bir topluluk halinde yaşatır; ya da esaret ve sefalete terk eder.',
    author: 'Mustafa Kemal Atatürk',
    work: 'Maarif Kongresi',
  },
  {
    id: 'q-10',
    text: 'İlim ilim bilmektir, ilim kendin bilmektir; sen kendini bilmezsin, ya nice okumaktır.',
    author: 'Yunus Emre',
    work: 'Divan',
  },
  {
    id: 'q-11',
    text: 'Dünle beraber gitti cancağızım, ne kadar söz varsa düne ait; şimdi yeni şeyler söylemek lazım.',
    author: 'Mevlânâ Celâleddîn-i Rûmî',
    work: 'Mesnevî',
  },
  {
    id: 'q-12',
    text: 'Hayat kısa, kuşlar uçuyor.',
    author: 'Cemal Süreya',
    work: 'Sevda Sözleri',
  },
  {
    id: 'q-13',
    text: 'Bütün kitapları bir tek kitabı daha iyi anlamak için okuruz: İnsanı.',
    author: 'Peyami Safa',
    work: 'Eğitim, Gençlik, Üniversite',
  },
  {
    id: 'q-14',
    text: 'Bir gün bir kitap okudum ve bütün hayatım değişti.',
    author: 'Orhan Pamuk',
    work: 'Yeni Hayat',
  },
  {
    id: 'q-15',
    text: 'Güzel günler göreceğiz çocuklar, güneşli günler göreceğiz.',
    author: 'Nâzım Hikmet',
    work: 'Nikbinlik',
  },
  {
    id: 'q-16',
    text: 'Kitaplar da dostlar gibi az fakat iyi seçilmiş olmalıdır.',
    author: 'Reşat Nuri Güntekin',
    work: 'Çalıkuşu',
  },
  {
    id: 'q-17',
    text: 'Suskunluğum asaletimdendir; her lafa verilecek bir cevabım var, lakin bir lafa bakarım laf mı diye.',
    author: 'Mevlânâ Celâleddîn-i Rûmî',
    work: 'Fîhi Mâ Fîh',
  },
  {
    id: 'q-18',
    text: 'İnsan, düşlerinin büyüklüğü kadar yaşar.',
    author: 'Zülfü Livaneli',
    work: 'Serenad',
  },
  {
    id: 'q-19',
    text: 'Bir çocuğun kalbine dokunan öğretmen, bir ülkenin yarınına yön verir.',
    author: 'Halide Edib Adıvar',
    work: 'Mor Salkımlı Ev',
  },
  {
    id: 'q-20',
    text: 'Yalnızlık paylaşılmaz, paylaşılırsa yalnızlık olmaz.',
    author: 'Özdemir Asaf',
    work: 'Yalnızlık Paylaşılmaz',
  },
  {
    id: 'q-21',
    text: 'Güzel şeyleri düşünen insan, güzel dünyalar kurar.',
    author: 'Cahit Zarifoğlu',
    work: 'Yaşamak',
  },
  {
    id: 'q-22',
    text: 'Bedava yaşıyoruz, bedava; hava bedava, bulut bedava.',
    author: 'Orhan Veli Kanık',
    work: 'Garip',
  },
];
