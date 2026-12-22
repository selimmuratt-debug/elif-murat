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
      'stu-1': createEntry('yapildi', ['var', 'var', 'var', 'var', 'var'], 'Düzenli katılım.'),
      'stu-2': createEntry('yapildi', ['var', 'var', 'var', 'var', 'var'], 'Örnek sunum yaptı.'),
      'stu-3': createEntry('eksik', ['var', 'var', 'yok', 'var', 'var'], 'Çarşamba devamsız, 2 soru eksik.'),
      'stu-4': createEntry('yapildi', ['var', 'var', 'var', 'var', 'var'], ''),
      'stu-5': createEntry('yapilmadi', ['var', 'izinli', 'var', 'var', 'var'], 'Salı sağlık raporu.'),
      'stu-6': createEntry('yapildi', ['var', 'var', 'var', 'var', 'var'], 'Kitap özeti başarılı.'),
      'stu-7': createEntry('yapildi', ['var', 'var', 'var', 'yok', 'var'], ''),
      'stu-8': createEntry('eksik', ['var', 'var', 'var', 'var', 'var'], 'Çalışma kağıdı tamamlanacak.'),
      'stu-9': createEntry('yapildi', ['var', 'var', 'var', 'var', 'var'], ''),
      'stu-10': createEntry('yapildi', ['var', 'var', 'var', 'var', 'izinli'], 'Cuma aile izni.'),
    },
  },
  {
    id: 'week-2',
    label: '2. Hafta',
    dateRange: '21 – 25 Aralık 2026',
    entries: {
      'stu-1': createEntry('yapildi', ['var', 'var', 'var', 'var', 'var'], ''),
      'stu-2': createEntry('yapildi', ['var', 'var', 'var', 'var', 'var'], 'Grup liderliği üstlendi.'),
      'stu-3': createEntry('yapildi', ['var', 'var', 'var', 'var', 'var'], 'Eksiklerini kapattı.'),
      'stu-4': createEntry('yapildi', ['var', 'var', 'izinli', 'var', 'var'], ''),
      'stu-5': createEntry('eksik', ['var', 'var', 'var', 'var', 'var'], 'Etkinlik notu yarım.'),
      'stu-6': createEntry('yapildi', ['var', 'var', 'var', 'var', 'var'], ''),
      'stu-7': createEntry('yapilmadi', ['yok', 'var', 'var', 'var', 'var'], 'Pazartesi devamsız.'),
      'stu-8': createEntry('yapildi', ['var', 'var', 'var', 'var', 'var'], 'Çok iyi ilerleme.'),
      'stu-9': createEntry('yapildi', ['var', 'var', 'var', 'var', 'yok'], ''),
      'stu-10': createEntry('yapildi', ['var', 'var', 'var', 'var', 'var'], ''),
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
      name: 'Türkçe Kelime Avı',
      url: 'https://wordwall.net/tr',
      category: 'Dil & Kelime',
      addedAt: '2026-12-18',
    },
    {
      id: 'game-2',
      name: 'Zihin Matematiği Yarışı',
      url: 'https://www.mathplayground.com',
      category: 'Matematik',
      addedAt: '2026-12-19',
    },
    {
      id: 'game-3',
      name: 'Türkiye Haritası Keşfi',
      url: 'https://www.geoguessr.com/seterra/tr',
      category: 'Coğrafya',
      addedAt: '2026-12-20',
    },
  ],
  assignments: [
    {
      id: 'hw-1',
      title: 'Paragraf Analizi ve Ana Fikir Çalışması',
      weekLabel: '2. Hafta',
      subject: 'Türkçe',
      description:
        'Ders kitabındaki 74–78. sayfalar arasındaki metinleri okuyup her paragrafın ana fikrini deftere kendi cümlelerinizle özetleyiniz.',
      dueDate: '2026-12-25',
      dueTime: '17:00',
      createdAt: '2026-12-21',
    },
    {
      id: 'hw-2',
      title: 'Kesirlerle Problem Çözme Seti',
      weekLabel: '2. Hafta',
      subject: 'Matematik',
      description:
        'Çalışma fasikülündeki 12 adet günlük yaşam problemini çözüm adımlarını göstererek tamamlayınız.',
      dueDate: '2026-12-28',
      dueTime: '18:00',
      createdAt: '2026-12-22',
    },
    {
      id: 'hw-3',
      title: 'Haftalık Kitap Okuma ve Alıntı Defteri',
      weekLabel: '3. Hafta',
      subject: 'Okuma Kültürü',
      description:
        'Seçtiğiniz hikâye kitabından en az 40 sayfa okuyup beğendiğiniz 3 cümleyi kısa yorumunuzla birlikte kaydediniz.',
      dueDate: '2026-12-31',
      dueTime: '16:00',
      createdAt: '2026-12-22',
    },
  ],
  lessonPlans: [
    {
      id: 'plan-1',
      weekNumber: 1,
      weekLabel: '1. Hafta',
      title: 'Metinde Anlam, Yapı ve Söz Sanatları',
      subject: 'Türkçe',
      objectives:
        'Okuduğu metnin ana fikrini ve yardımcı fikirlerini belirler; benzetme ve kişileştirme sanatlarını örnekler üzerinden ayırt eder.',
      activities:
        '1) Kısa öykü çözümlemesi (15 dk)\n2) Eşli çalışma ile paragraf başlığı bulma (15 dk)\n3) Sınıf içi söz hakkı değerlendirmesi (10 dk)',
      duration: '40 + 40 dk',
      uploadedAt: '2026-12-14',
    },
    {
      id: 'plan-2',
      weekNumber: 2,
      weekLabel: '2. Hafta',
      title: 'Oran, Orantı ve Günlük Hayat Modellemesi',
      subject: 'Matematik',
      objectives:
        'İki çokluk arasındaki oranı ifade eder, ölçekli harita ve tarif problemlerinde doğru orantı kurar.',
      activities:
        '1) Harita ölçeği ile şehirler arası mesafe hesaplama (20 dk)\n2) Grup halinde problem kurma atölyesi (15 dk)\n3) Kısa değerlendirme soruları (10 dk)',
      duration: '40 + 40 dk',
      uploadedAt: '2026-12-21',
    },
  ],
  resources: [
    {
      id: 'res-1',
      title: 'Dönem Sonu Okuma Listesi ve Önerilen Yazarlar',
      category: 'duyuru',
      content:
        'Sevgili öğrenciler, Aralık ayı sonuna kadar okuma defterlerinize eklemeniz için Sait Faik, Ömer Seyfettin ve Reşat Nuri Güntekin seçkilerinden birer eser seçebilirsiniz.',
      createdAt: '2026-12-21',
    },
    {
      id: 'res-2',
      title: 'TDK Güncel Yazım Kılavuzu ve Noktalama Özeti',
      category: 'kaynak',
      content:
        'Kompozisyon ve paragraf ödevlerinde sık karıştırılan birleşik kelimeler, "de/da" ve "ki" yazımı için resmi kaynak.',
      linkUrl: 'https://sozluk.gov.tr',
      linkLabel: 'TDK Sözlük ve Kılavuza Git',
      createdAt: '2026-12-20',
    },
    {
      id: 'res-3',
      title: 'Haftalık Çalışma Düzeni Notu',
      category: 'not',
      content:
        'Her akşam 25 dakika tekrar + 20 dakika kitap okuma ritmini koruyan öğrencilerimiz hem ders başarısında hem odaklanmada büyük fark oluşturuyor.',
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
