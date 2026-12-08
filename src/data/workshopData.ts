export type PageKey =
  | 'home'
  | 'services'
  | 'parts'
  | 'brands'
  | 'maintenance'
  | 'gallery'
  | 'about'
  | 'faq'
  | 'contact';

export const BUSINESS_INFO = {
  name: 'AKCAN OTO TAMİR ÖZEL SERVİS',
  shortName: 'AKCAN OTO TAMİR',
  slogan: 'Her türlü aracın tamir ve bakımı yapılır.',
  address: 'Sanayi, 60189. Cd. No:22, 27110 Şehitkamil/Gaziantep',
  district: 'Şehitkamil, Gaziantep',
  phoneDisplay: '0544 215 93 47',
  phoneRaw: '905442159347',
  phoneTel: 'tel:+905442159347',
  partsPhoneRaw: '905443172068',
  secondaryPhones: [
    { label: 'İsmail Akcan (Özel Servis)', display: '0544 215 93 47', tel: 'tel:+905442159347' },
    { label: 'Servis İkinci Hat', display: '0544 824 88 39', tel: 'tel:+905448248839' },
    { label: 'Ramazan Akcan (Yedek Parça)', display: '0544 317 20 68', tel: 'tel:+905443172068' },
  ],
  hoursSummary: 'Açık · Kapanış saati: 19:00',
  schedule: [
    { day: 'Pazartesi - Cuma', hours: '08:00 - 19:00' },
    { day: 'Cumartesi', hours: '08:00 - 19:00' },
    { day: 'Pazar', hours: 'Kapalı (Acil durumlar için telefon)' },
  ],
  rating: '4,8',
  reviewCount: 79,
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=AKCAN+OTO+TAMİR+ÖZEL+SERVİS,+Sanayi,+60189.+Cd.+No:22,+27110+Şehitkamil/Gaziantep',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Sanayi,%2060189.%20Cd.%20No:22,%2027110%20%C5%9Eehitkamil/Gaziantep&t=&z=16&ie=UTF8&iwloc=&output=embed',
};

export function getWhatsAppUrl(message?: string, usePartsLine = false): string {
  const defaultMsg =
    'Merhaba Akcan Oto Tamir Özel Servis, aracım için bakım ve tamir hakkında bilgi almak istiyorum.';
  const text = encodeURIComponent(message || defaultMsg);
  const targetPhone = usePartsLine ? BUSINESS_INFO.partsPhoneRaw : BUSINESS_INFO.phoneRaw;
  return `https://wa.me/${targetPhone}?text=${text}`;
}

export interface NavRoute {
  key: PageKey;
  label: string;
  hash: string;
}

export const ALL_ROUTES: NavRoute[] = [
  { key: 'home', label: 'Ana Sayfa', hash: '#/' },
  { key: 'services', label: 'Hizmetlerimiz', hash: '#/hizmetler' },
  { key: 'maintenance', label: 'Bakım Planlayıcı', hash: '#/bakim-plani' },
  { key: 'brands', label: 'Uzmanlık Markaları', hash: '#/markalar' },
  { key: 'parts', label: 'Yedek Parça', hash: '#/yedek-parca' },
  { key: 'gallery', label: 'Atölye & Galeri', hash: '#/galeri' },
  { key: 'about', label: 'Hakkımızda', hash: '#/hakkimizda' },
  { key: 'faq', label: 'Sıkça Sorulanlar', hash: '#/sss' },
  { key: 'contact', label: 'İletişim', hash: '#/iletisim' },
];

export type ServiceCategory =
  | 'Tümü'
  | 'Arıza Tespiti'
  | 'Motor & Mekanik'
  | 'Periyodik Bakım'
  | 'Fren & Yürüyen'
  | 'Yedek Parça';

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  category: Exclude<ServiceCategory, 'Tümü'>;
  shortDesc: string;
  fullDesc: string;
  symptoms: string[];
  image: string;
  imageAlt: string;
  operations: string[];
  estimatedTime: string;
  whatsappMsg: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'bilgisayarli-ariza-tespiti',
    index: '01.',
    title: 'Bilgisayarlı Arıza Tespiti',
    category: 'Arıza Tespiti',
    shortDesc:
      'Güncel OBD-II teşhis cihazları ile motor, şanzıman, ABS, airbag ve enjeksiyon hatalarını nokta atışı tespit ediyoruz.',
    fullDesc:
      'Deneme-yanılma ile parça değiştirmek yerine, profesyonel arıza tespit cihazlarımızla aracınızın elektronik kontrol ünitesindeki hata kodlarını ve canlı sensör verilerini analiz ediyoruz.',
    symptoms: [
      'Gösterge panelinde motor arıza veya kızdırma lambası yanması',
      'Araçta ani çekiş düşüklüğü ve yakıt tüketiminin artması',
      'Sabahları zor çalışma, rölanti dalgalanması veya tekleme',
    ],
    image: '/src/assets/images/stock_engine_diagnostics_1796724621850.jpg',
    imageAlt: 'Bilgisayarlı arıza tespit cihazı ile motor kontrolü yapan servis ustası',
    operations: [
      'Motor arıza lambası (Check Engine) analizi',
      'Canlı enjektör, turbo basınç ve DPF değer ölçümü',
      'ABS, ESP ve hava yastığı beyin taraması',
      'Bakım kilometre sıfırlama ve adaptasyon',
    ],
    estimatedTime: '20 - 40 Dakika',
    whatsappMsg: 'Merhaba, aracım için bilgisayarlı arıza tespiti yaptırmak istiyorum.',
  },
  {
    id: 'motor-mekanik-onarim',
    index: '02.',
    title: 'Motor & Mekanik Tamir',
    category: 'Motor & Mekanik',
    shortDesc:
      'Triger setinden baskı balataya, silindir kapağından komple motor revizyonuna kadar her marka araçta uzman mekanik işçilik.',
    fullDesc:
      'Binek ve hafif ticari araçlarda oluşan mekanik arızaları teknik ölçüm aletleri, doğru tork değerleri ve yılların sanayi tecrübesiyle kalıcı şekilde çözüyoruz.',
    symptoms: [
      'Debriyaj kavramasının yukarıda tutması veya vites geçişlerinde sertlik',
      'Motor bölümünden gelen anormal zincir, kayış veya rulman sesi',
      'Hararet yükselmesi, soğutma suyu eksiltme veya yağ kaçağı',
    ],
    image: '/assets/aistudio/unnamed__56__bb799b32.webp',
    imageAlt: 'Akcan Oto Tamir servis alanında lift üzerinde bakım yapılan araçlar',
    operations: [
      'Triger kayışı / zinciri ve devirdaim değişimi',
      'Debriyaj seti, baskı balata ve volan yenileme',
      'Silindir kapak contası ve motor revizyonu',
      'Soğutma sistemi, radyatör ve termostat onarımı',
    ],
    estimatedTime: 'Aynı gün / Arızaya göre 1-2 gün',
    whatsappMsg: 'Merhaba, aracımın motor ve mekanik bakımı için bilgi ve fiyat almak istiyorum.',
  },
  {
    id: 'periyodik-bakim-yag',
    index: '03.',
    title: 'Periyodik Bakım & Yağ Değişimi',
    category: 'Periyodik Bakım',
    shortDesc:
      'Üretici onaylı tam sentetik motor yağı, yağ, hava, polen ve yakıt filtre değişimleri ile motor ömrünü koruyoruz.',
    fullDesc:
      'Gaziantep iklim koşullarına ve aracınızın motor koduna uygun tam sentetik motor yağları ve kaliteli filtre gruplarıyla eksiksiz 10.000 / 15.000 km periyodik bakımı gerçekleştiriyoruz.',
    symptoms: [
      'Son bakım üzerinden 10.000 - 15.000 km veya 1 yıl geçmesi',
      'Motor sesinin artması ve yakıt ekonomisinin düşmesi',
      'Klima açıldığında kabin içine toz veya koku gelmesi',
    ],
    image: '/src/assets/images/stock_oil_maintenance_1796724620827.jpg',
    imageAlt: 'Periyodik bakımda sentetik motor yağı dolumu',
    operations: [
      'Üretici spesifikasyonuna uygun tam sentetik motor yağı',
      'Yağ, hava, karbonlu polen ve yakıt filtresi değişimi',
      'Antifriz derece kontrolü ve sıvı seviyeleri tamamlama',
      'Alt takım, kayış ve akü genel güvenlik kontrolü',
    ],
    estimatedTime: '45 - 60 Dakika',
    whatsappMsg: 'Merhaba, aracımın periyodik yağ ve filtre bakımı için fiyat öğrenmek istiyorum.',
  },
  {
    id: 'fren-suspansiyon',
    index: '04.',
    title: 'Fren, Ön Takım & Süspansiyon',
    category: 'Fren & Yürüyen',
    shortDesc:
      'Fren balatası, disk değişimi, amortisör, salıncak ve rot başı kontrolleriyle yol güvenliğinizi en üst seviyede tutuyoruz.',
    fullDesc:
      'Sürüş güvenliğinin temeli olan fren ve yürüyen aksam parçalarını hassas kontrol altında tutuyor, titreşim ve ses problemlerini kökten gideriyoruz.',
    symptoms: [
      'Frene basıldığında direksiyonda titreme veya sürtünme sesi',
      'Bozuk yollarda ve kasislerde ön takımdan lokurtu gelmesi',
      'Aracın düz yolda sağa veya sola çekmesi, lastiklerin düzensiz aşınması',
    ],
    image: '/src/assets/images/stock_brake_suspension_1796724621601.jpg',
    imageAlt: 'Lift üzerinde fren diski ve süspansiyon kontrolü',
    operations: [
      'Ön ve arka fren balatası ile disk değişimi',
      'Fren hidrolik yağı test ve yenileme',
      'Amortisör, helezon yay ve z-rot değişimi',
      'Salıncak burcu, rotil ve aks körüğü onarımı',
    ],
    estimatedTime: '1 - 2 Saat',
    whatsappMsg: 'Merhaba, aracımın fren veya ön takım kontrolü için randevu almak istiyorum.',
  },
  {
    id: 'yedek-parca-tedarik',
    index: '05.',
    title: 'Orijinal & Eşdeğer Yedek Parça',
    category: 'Yedek Parça',
    shortDesc:
      'Yan dükkanımız Akcan Oto Yedek Parça güvencesiyle doğru şasi numarasına göre parçayı beklemeden temin ediyoruz.',
    fullDesc:
      'Tamirhanemizin hemen bitişiğindeki Akcan Oto Yedek Parça mağazamız sayesinde şasi numarasıyla uyumlu filtre, balata, triger ve elektrik aksamı parçalarına anında ulaşıyoruz.',
    symptoms: [
      'Sanayide parça aramak için vakit kaybetmek istemeyen sürücüler',
      'Yanlış veya uyumsuz parça riskini ortadan kaldırmak isteyenler',
      'Hem parça garantisi hem işçilik garantisini tek yerden almak isteyenler',
    ],
    image: '/src/assets/images/stock_spare_parts_1796724621867.jpg',
    imageAlt: 'Düzenli otomotiv yedek parça stoğu: filtreler, balatalar, bujiler ve triger setleri',
    operations: [
      'Şasi numarası (VIN) ile %100 uyumlu parça tespiti',
      'Orijinal OEM ve garantili eşdeğer parça seçenekleri',
      'Filtre, buji, kayış, balata ve sensör stokları',
      'Parça + işçilik tek noktadan garantili çözüm',
    ],
    estimatedTime: 'Anında Stok / Hızlı Tedarik',
    whatsappMsg: 'Merhaba, aracım için yedek parça fiyatı ve stok bilgisi sormak istiyorum.',
  },
  {
    id: 'servis-genel-kontrol',
    index: '06.',
    title: 'Uzun Yol & Muayene Öncesi Kontrol',
    category: 'Periyodik Bakım',
    shortDesc:
      'TÜVTÜRK araç muayenesi veya şehirler arası yolculuk öncesi aracınızın tüm mekanik ve aydınlatma sistemlerini test ediyoruz.',
    fullDesc:
      'Muayeneden tek seferde geçmeniz ve yolda sürpriz yaşamamanız için egzoz, fren, aydınlatma, silecek, lastik ve sıvı kaçaklarını detaylı şekilde gözden geçiriyoruz.',
    symptoms: [
      'TÜVTÜRK periyodik muayene randevusunun yaklaşması',
      'Şehirler arası aile veya iş seyahati öncesi güvenlik kontrolü',
      'İkinci el araç alım-satım öncesi mekanik durum tespiti',
    ],
    image: '/src/assets/images/stock_hero_workshop_1796724620787.jpg',
    imageAlt: 'Modern servis liftinde detaylı kontrol edilen binek otomobil',
    operations: [
      'Fren tutma dengesi ve el freni ayarı',
      'Far ayarı, sinyal ve tüm aydınlatma kontrolleri',
      'Motor ve şanzıman altı yağ / su kaçağı kontrolü',
      'Akü marş gücü ve şarj dinamosu ölçümü',
    ],
    estimatedTime: '30 - 45 Dakika',
    whatsappMsg: 'Merhaba, muayene veya uzun yol öncesi araç kontrolü için randevu almak istiyorum.',
  },
];

export interface BrandDetail {
  id: string;
  name: string;
  origin: string;
  popularModels: string[];
  commonEngines: string[];
  expertiseNotes: string[];
  maintenanceTip: string;
}

export const BRAND_DETAILS: BrandDetail[] = [
  {
    id: 'renault',
    name: 'Renault & Dacia',
    origin: 'Fransa / Ortak Platform',
    popularModels: ['Clio', 'Megane', 'Symbol', 'Fluence', 'Duster', 'Sandero'],
    commonEngines: ['1.5 dCi', '1.3 TCe', '1.0 TCe', '1.6 16V'],
    expertiseNotes: [
      '1.5 dCi motorlarda enjektör, turbo hortumu ve periyodik mazot filtresi bakımı',
      'EDC otomatik şanzıman kavraması ve yağ değişimi kontrolleri',
      'Triger kayışı + devirdaim seti zamanında değişimi (80.000 km / 4 yıl)',
    ],
    maintenanceTip:
      '1.5 dCi dizel motorlarda her bakımda su ayırıcılı orijinal yakıt filtresi kullanmak enjektör ömrünü uzatır.',
  },
  {
    id: 'fiat',
    name: 'Fiat',
    origin: 'İtalya / Türkiye',
    popularModels: ['Egea', 'Doblo', 'Fiorino', 'Linea', 'Punto'],
    commonEngines: ['1.3 Multijet', '1.6 Multijet', '1.4 Fire'],
    expertiseNotes: [
      '1.3 Multijet zincir seti uzama kontrolü ve gergi değişimi',
      'Ticari Doblo / Fiorino modellerde ağır hizmet debriyaj ve ön takım yenileme',
      'DPF (Partikül Filtresi) doluluk oranı ölçümü ve EGR temizliği',
    ],
    maintenanceTip:
      '1.3 Multijet motorlarda 5W-30 DPF uyumlu motor yağı kullanımı zincir gergi basıncını korur.',
  },
  {
    id: 'volkswagen',
    name: 'Volkswagen & Skoda & Seat',
    origin: 'Almanya / VAG Grubu',
    popularModels: ['Passat', 'Golf', 'Polo', 'Jetta', 'Transporter', 'Octavia', 'Leon'],
    commonEngines: ['1.6 TDI', '2.0 TDI', '1.4 TSI', '1.0 TSI', '1.5 TSI'],
    expertiseNotes: [
      'TDI motorlarda EGR soğutucusu, DPF ve devirdaim kaçak onarımları',
      'DSG kuru kavrama mekatronik basınç tüpü ve kavrama kontrolleri',
      'VAG grubuna özel OBD-II adaptasyon ve gizli hata kodu analizi',
    ],
    maintenanceTip:
      'VAG TDI ve TSI motorlarda VW 504.00 / 507.00 onaylı motor yağı kullanımı kritik öneme sahiptir.',
  },
  {
    id: 'ford',
    name: 'Ford',
    origin: 'ABD / Avrupa',
    popularModels: ['Focus', 'Fiesta', 'Tourneo Courier', 'Transit Connect', 'Mondeo'],
    commonEngines: ['1.5 TDCi', '1.6 TDCi', '1.0 EcoBoost', '1.6 Ti-VCT'],
    expertiseNotes: [
      'Courier ve Connect hafif ticari araçlarda arka aks, fren ve debriyaj bakımı',
      '1.5 / 1.6 TDCi enjektör pulu kaçakları ve turbo yağlama hattı kontrolü',
      'EcoBoost motorlarda soğutma hortumları ve termostat gövdesi kontrolleri',
    ],
    maintenanceTip:
      'Ford motorlarında soğutma suyunun düzenli antifriz oranıyla yenilenmesi hararet riskini önler.',
  },
  {
    id: 'opel',
    name: 'Opel',
    origin: 'Almanya',
    popularModels: ['Astra J / K', 'Corsa D / E', 'Insignia', 'Mokka'],
    commonEngines: ['1.3 CDTI', '1.6 CDTI', '1.4 Turbo', '1.6 Atmosferik'],
    expertiseNotes: [
      '1.4 Turbo ve 1.6 motorlarda yağ soğutucusu ve termostat/su flanşı onarımı',
      '1.6 CDTI motorlarda zincir sesi teşhisi ve orijinal set değişimi',
      'Külbütör kapağı diyafram arızası ve vakum kaçak giderimi',
    ],
    maintenanceTip:
      'Opel benzinli turbo motorlarda soğutma sistemindeki en ufak terleme erken tespit edilirse silindir kapağı korunur.',
  },
  {
    id: 'hyundai',
    name: 'Hyundai & Kia',
    origin: 'Güney Kore',
    popularModels: ['Accent Blue', 'i20', 'i30', 'Elantra', 'Tucson', 'Rio', 'Ceed'],
    commonEngines: ['1.6 CRDi', '1.4 CRDi', '1.4 MPI', '1.6 GDI'],
    expertiseNotes: [
      '1.6 CRDi motorlarda yüksek basınç pompası ve kızdırma bujisi kontrolü',
      'LPG’li MPI motorlarda subap ayarı ve ateşleme bobini/buji yenilemesi',
      'Elektrikli direksiyon (EPS) kaplin burcu ses problemlerinin giderilmesi',
    ],
    maintenanceTip:
      'Hyundai CRDi dizel motorlar düzenli yağ ve orijinal yağ filtresiyle 400.000 km üzeri sorunsuz hizmet verir.',
  },
  {
    id: 'toyota',
    name: 'Toyota',
    origin: 'Japonya',
    popularModels: ['Corolla', 'Auris', 'Yaris', 'Avensis', 'Hilux'],
    commonEngines: ['1.4 D-4D', '1.6 Valvematic', '1.33 Dual VVT-i', '1.8 Hybrid'],
    expertiseNotes: [
      '1.4 D-4D motorlarda turbo yağ yakma kontrolü ve periyodik enjektör temizliği',
      'Multimode (MMT) şanzıman aktüatör kalibrasyonu ve baskı balata değişimi',
      'Hibrit ve benzinli modellerde standart fren/süspansiyon ve akü kontrolü',
    ],
    maintenanceTip:
      'Toyota 1.6 Valvematic ve D-4D motorlarda ince vizkoziteli (0W-20 / 5W-30) onaylı yağlar tercih edilmelidir.',
  },
  {
    id: 'mitsubishi',
    name: 'Mitsubishi & Hafif Ticari',
    origin: 'Japonya',
    popularModels: ['L200', 'Colt', 'Lancer', 'Space Star', 'Canter'],
    commonEngines: ['2.5 DI-D', '2.4 DI-D', '1.3 / 1.5 MIVEC'],
    expertiseNotes: [
      'L200 4x4 arazi ve pick-up araçlarda şaft, diferansiyel yağı ve ağır şasi bakımı',
      'Ön takım salıncak, rotil ve makas burcu yenileme işlemleri',
      'Dizel yakıt sistemi ve yüksek yük fren bakımları',
    ],
    maintenanceTip:
      '4x4 ticari araçlarda her 40.000 km’de bir diferansiyel ve arazi şanzımanı yağlarının kontrolü şarttır.',
  },
];

export interface PartCategory {
  id: string;
  index: string;
  title: string;
  brandsCarried: string;
  description: string;
  items: string[];
}

export const PART_CATEGORIES: PartCategory[] = [
  {
    id: 'filtre-yag',
    index: '01.',
    title: 'Filtre & Motor Yağı Grupları',
    brandsCarried: 'Mann-Filter · Bosch · Filtron · Castrol · Petronas · Motul',
    description:
      'Aracınızın motor koduna ve DPF sistemine uygun tam sentetik yağlar ile orijinal kalitede tüm filtre çeşitleri.',
    items: ['Yağ Filtresi', 'Hava Filtresi', 'Karbonlu Polen Filtresi', 'Mazot / Benzin Filtresi', '5W-30 / 5W-40 / 0W-20 Yağlar'],
  },
  {
    id: 'fren-balata',
    index: '02.',
    title: 'Fren Sistemleri (Disk, Balata, Hidrolik)',
    brandsCarried: 'Ferodo · Brembo · Bosch · TRW · Kale',
    description:
      'Ses ve toz yapmayan, yüksek ısıya dayanıklı ön/arka fren balataları, soğutmalı diskler ve DOT-4 hidrolikler.',
    items: ['Ön & Arka Fren Balatası', 'Hava Soğutmalı Fren Diski', 'El Freni Teli & Kampana', 'ABS Hız Sensörü', 'Fren Merkezi & Hortumlar'],
  },
  {
    id: 'triger-kayis',
    index: '03.',
    title: 'Triger Setleri, Zincir & Devirdaim',
    brandsCarried: 'INA · Gates · Continental · Dayco · SKF',
    description:
      'Motor senkronizasyonunu koruyan komple triger kayış kitleri, eksantrik zincir setleri, V-kayışlar ve su pompaları.',
    items: ['Komple Triger Kayış Seti', 'Eksantrik Zincir Seti', 'Devirdaim (Su Pompası)', 'V-Kayışı & Gergi Bilyası', 'Krank Kasnağı'],
  },
  {
    id: 'debriyaj-sanziman',
    index: '04.',
    title: 'Debriyaj, Volan & Aktarma',
    brandsCarried: 'LuK · Sachs · Valeo',
    description:
      'Binek ve ticari araçlar için uzun ömürlü baskı balata setleri, sabit/oynar göbekli volanlar ve debriyaj bilyaları.',
    items: ['Baskı Balata Seti', 'Hidrolik Debriyaj Bilyası', 'Çift Kütleli Volan', 'Aks Kafası & Komple Aks', 'Şanzıman Takozu'],
  },
  {
    id: 'on-takim',
    index: '05.',
    title: 'Ön Takım, Süspansiyon & Direksiyon',
    brandsCarried: 'Lemförder · Teknorot · Monroe · Sachs · Maysan',
    description:
      'Gaziantep ve şehirler arası yol şartlarına dayanıklı salıncaklar, amortisörler, rot başları ve tekerlek rulmanları.',
    items: ['Salıncak & Rotil', 'Rot Başı & Rot Mili', 'Z-Rot (Viraj Demir Çubuğu)', 'Ön/Arka Amortisör & Takoz', 'Porya & Teker Bilyası'],
  },
  {
    id: 'atesleme-sensor',
    index: '06.',
    title: 'Ateşleme, Elektrik & Sensörler',
    brandsCarried: 'NGK · Bosch · Denso · Beru · Hella',
    description:
      'Doğru yakıt tüketimi ve sorunsuz ilk çalıştırma için iridyum/nikel bujiler, kızdırma bujileri, bobinler ve motor sensörleri.',
    items: ['Ateşleme Bujisi & Bobin', 'Dizel Kızdırma Bujisi', 'Krank & Eksantrik Sensörü', 'Oksijen (Lambda) Sensörü', 'Akü & Şarj Parçaları'],
  },
];

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
  category: 'Atölye' | 'Servis Çalışması';
  isRealWorkshop: boolean;
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'real-exterior-wide',
    src: '/assets/aistudio/unnamed__54__b07e9c7b.webp',
    alt: 'Akcan Oto Tamir Özel Servis ve Akcan Oto Yedek Parça dış cephe görünümü',
    title: 'Akcan Oto Tamir & Yedek Parça Dış Cephe',
    caption: 'Şehitkamil Sanayi 60189. Cd. No:22 adresindeki yan yana servis ve yedek parça işletmelerimiz.',
    category: 'Atölye',
    isRealWorkshop: true,
  },
  {
    id: 'real-interior-bay',
    src: '/assets/aistudio/unnamed__56__bb799b32.webp',
    alt: 'Akcan Oto Tamir atölye içi liftler ve çalışan ustalar',
    title: 'Atölye İçi Servis Alanı',
    caption: 'Aynı anda birden fazla araca hizmet veren geniş iç servis alanımız ve lift istasyonlarımız.',
    category: 'Atölye',
    isRealWorkshop: true,
  },
  {
    id: 'real-brand-signage',
    src: '/assets/aistudio/unnamed__55__aac35d2d.webp',
    alt: 'Akcan Oto Tamir Özel Servis bilgisayarlı arıza tespiti tabelası ve hizmet verilen markalar',
    title: 'Özel Servis & Marka Uzmanlığı',
    caption: 'Renault, Fiat, Volkswagen, Ford, Mitsubishi, Hyundai, Toyota, Opel başta olmak üzere tüm araçlara servis.',
    category: 'Atölye',
    isRealWorkshop: true,
  },
  {
    id: 'stock-workshop-lift',
    src: '/src/assets/images/stock_hero_workshop_1796724620787.jpg',
    alt: 'Lift üzerinde bakım yapılan otomobil',
    title: 'Lift Üstü Alt Takım & Mekanik Kontrol',
    caption: 'Hidrolik liftlerde güvenli ve ergonomik alt takım, egzoz ve süspansiyon kontrolleri.',
    category: 'Servis Çalışması',
    isRealWorkshop: false,
  },
  {
    id: 'stock-diagnostics',
    src: '/src/assets/images/stock_engine_diagnostics_1796724621850.jpg',
    alt: 'Bilgisayarlı arıza tespiti yapan teknisyen',
    title: 'Bilgisayarlı Arıza Tespiti',
    caption: 'Elektronik kontrol ünitesi taraması ve gerçek zamanlı sensör değerlerinin incelenmesi.',
    category: 'Servis Çalışması',
    isRealWorkshop: false,
  },
  {
    id: 'stock-oil-service',
    src: '/src/assets/images/stock_oil_maintenance_1796724620827.jpg',
    alt: 'Sentetik motor yağı değişimi',
    title: 'Periyodik Yağ & Filtre Bakımı',
    caption: 'Motor koduna uygun kaliteli tam sentetik yağ ve filtre seti uygulamaları.',
    category: 'Servis Çalışması',
    isRealWorkshop: false,
  },
  {
    id: 'stock-brake-inspection',
    src: '/src/assets/images/stock_brake_suspension_1796724621601.jpg',
    alt: 'Fren diski ve kaliper kontrolü',
    title: 'Fren Diski & Balata Kontrolü',
    caption: 'Disk kalınlık ölçümü, kaliper temizliği ve güvenli fren sistemi bakımı.',
    category: 'Servis Çalışması',
    isRealWorkshop: false,
  },
  {
    id: 'stock-parts-bench',
    src: '/src/assets/images/stock_spare_parts_1796724621867.jpg',
    alt: 'Yedek parça stoğu: filtreler, balatalar ve triger setleri',
    title: 'Orijinal & Kaliteli Yedek Parça',
    caption: 'Akcan Oto Yedek Parça desteğiyle eksiksiz filtre, balata, buji ve triger setleri.',
    category: 'Servis Çalışması',
    isRealWorkshop: false,
  },
];

export const FAQ_ITEMS = [
  {
    q: 'Randevusuz doğrudan atölyenize gelebilir miyim?',
    a: 'Evet, çalışma saatlerimiz içinde (Pazartesi–Cumartesi 08:00 - 19:00) doğrudan Şehitkamil Sanayi 60189. Cd. No:22 adresindeki servisimize gelebilirsiniz. Ancak sıra beklemeden hızlıca lift almak için gelmeden önce WhatsApp veya 0544 215 93 47 üzerinden haber vermeniz işinizi hızlandırır.',
  },
  {
    q: 'Yedek parçayı kendim getirmem gerekiyor mu?',
    a: 'Hayır. Tamirhanemizin hemen yanındaki Akcan Oto Yedek Parça mağazamız sayesinde aracınızın şasi numarasına tam uyumlu orijinal veya eşdeğer parçaları anında temin ediyoruz. Dilerseniz yalnızca parça alımı için de Ramazan Akcan (0544 317 20 68) ile görüşebilirsiniz.',
  },
  {
    q: 'Bilgisayarlı arıza tespiti hangi marka araçlarda çalışıyor?',
    a: 'Renault, Fiat, Volkswagen, Ford, Opel, Hyundai, Toyota, Mitsubishi, Peugeot, Citroën, Dacia ve Skoda başta olmak üzere neredeyse tüm binek ve hafif ticari araçların OBD-II motor, ABS, airbag ve şanzıman beyinlerini okuyabiliyoruz.',
  },
  {
    q: 'İşlem yapılmadan önce fiyat bilgisi veriliyor mu?',
    a: 'Kesinlikle. Aracınızda tespit edilen arızalar, değişmesi gereken parçalar ve işçilik tutarı işlem öncesinde size net olarak anlatılır. Sizin onayınız olmadan hiçbir ek parça veya işlem yapılmaz.',
  },
  {
    q: 'Periyodik bakım ortalama ne kadar sürer?',
    a: 'Motor yağı, yağ-hava-polen-yakıt filtresi ve alt takım/fren kontrollerini içeren standart bir periyodik bakım ortalama 45–60 dakika içinde tamamlanır.',
  },
  {
    q: 'Hafif ticari araçlara (Doblo, Fiorino, Courier, Transporter) bakıyor musunuz?',
    a: 'Evet. Hem binek otomobillerin hem de şirket ve esnaf kullanımındaki hafif ticari araçların tüm mekanik, fren, ön takım ve bakım işlemlerini yapıyoruz.',
  },
];

export const CUSTOMER_REVIEWS = [
  {
    author: 'Mehmet Yılmaz',
    vehicle: 'Volkswagen Passat 1.6 TDI',
    rating: 5,
    text: 'Aracımdaki çekiş düşüklüğünü başka yerlerde bulamadılar, İsmail Usta bilgisayarlı tespitle sorunu 15 dakikada bulup çözdü. İşçilik de fiyat da çok makul.',
    context: 'Google Değerlendirmesi · Arıza Tespiti',
  },
  {
    author: 'Ahmet Demirtaş',
    vehicle: 'Fiat Doblo 1.3 Multijet',
    rating: 5,
    text: 'Hem tamirhane hem yedek parça yan yana olduğu için parça beklemek zorunda kalmadık. Periyodik bakım ve fren balatalarımız aynı gün tertemiz değişti.',
    context: 'Google Değerlendirmesi · Periyodik Bakım',
  },
  {
    author: 'Mustafa Kaya',
    vehicle: 'Opel Astra J',
    rating: 5,
    text: 'Gaziantep Sanayi’de güvenerek araç bırakabileceğiniz nadir ustalardan. Yapılacak işlemi önceden net söylüyorlar, sürpriz masraf çıkmıyor.',
    context: 'Google Değerlendirmesi · Mekanik Onarım',
  },
];
