import { useState } from 'react';
import { Check, Clock, MessageCircle, ShieldAlert } from 'lucide-react';
import { getWhatsAppUrl } from '../data/workshopData';

type FuelType = 'dizel' | 'benzin-lpg';
type MileageTier = '10k' | '30k' | '60k' | '90k';

interface MaintenancePlan {
  label: string;
  kmTitle: string;
  duration: string;
  summary: string;
  replacements: string[];
  inspections: string[];
  warningNote: string;
}

const PLANS: Record<FuelType, Record<MileageTier, MaintenancePlan>> = {
  dizel: {
    '10k': {
      label: '10.000 - 15.000 km',
      kmTitle: 'Standart Dizel Yağ & Filtre Bakımı',
      duration: '45 - 60 Dakika',
      summary:
        'Dizel motorlarda kurum ve DPF tıkanıklığını önlemek için her 10.000 - 15.000 km’de bir yapılması gereken temel koruyucu bakımdır.',
      replacements: [
        'DPF uyumlu tam sentetik motor yağı (5W-30 / 0W-30)',
        'Orijinal yağ filtresi ve karter tapası contası',
        'Hava filtresi ve aktif karbonlu polen filtresi',
      ],
      inspections: [
        'Bilgisayarlı DPF doluluk ve enjektör geri dönüş kontrolü',
        'Fren balatası, disk kalınlığı ve alt takım boşluk kontrolü',
        'Antifriz derecesi, cam suyu ve akü marş ölçümü',
      ],
      warningNote:
        'Şehir içi kısa mesafe kullanımlarında dizel yağının 10.000 km’yi aşmadan yenilenmesi turboyu korur.',
    },
    '30k': {
      label: '30.000 - 45.000 km',
      kmTitle: 'Kapsamlı Dizel Bakım + Yakıt Sistemi',
      duration: '60 - 90 Dakika',
      summary:
        'Standart yağ bakımına ek olarak yüksek basınçlı dizel enjektörleri koruyan mazot filtresi ve fren hidroliği testlerini kapsar.',
      replacements: [
        'Tam sentetik motor yağı ve yağ filtresi',
        'Hava filtresi ve polen filtresi',
        'Su ayırıcılı orijinal mazot (yakıt) filtresi',
      ],
      inspections: [
        'Fren hidroliği nem oranı ölçümü ve gerekirse değişimi',
        'Turbo basınç hortumları ve intercooler kaçak kontrolü',
        'Kızdırma bujisi direnç ve akü şarj dinamosu testi',
      ],
      warningNote:
        'Yakıt filtresinin gecikmesi enjektör memelerinde aşınmaya ve sabahları geç çalışmaya yol açar.',
    },
    '60k': {
      label: '60.000 - 75.000 km',
      kmTitle: 'Orta Ağır Bakım (Fren & Kayış Kontrolleri)',
      duration: '2 - 3 Saat',
      summary:
        'Sıvı ve filtrelerin yanı sıra fren sistemi, V-kayışı grubu ve şanzıman/diferansiyel yağlarının yenilenmesini içerir.',
      replacements: [
        'Motor yağı + tüm 4’lü filtre seti (yağ, hava, polen, mazot)',
        'V-kayışı (alternatör kayışı) ve gergi rulmanı kontrol/değişim',
        'Fren hidrolik yağı komple yenileme',
        'Ön / arka fren balataları (aşınma durumuna göre)',
      ],
      inspections: [
        'Manuel / otomatik şanzıman yağı seviye ve renk kontrolü',
        'Amortisör, salıncak burcu ve rotil boşluk testi',
        'EGR valfi ve emme manifoldu kurum birikimi kontrolü',
      ],
      warningNote:
        '60.000 km civarında fren hidroliğinin yenilenmesi ABS modülatörünü ve fren pedal hissini korur.',
    },
    '90k': {
      label: '90.000+ km (Ağır Bakım)',
      kmTitle: 'Dizel Ağır Bakım (Triger Seti & Devirdaim)',
      duration: 'Yarım Gün / 1 Gün',
      summary:
        'Motorun ana mekanik ömrünü belirleyen triger kayışı veya zincir seti, devirdaim pompası ve soğutma sıvısı yenilemesidir.',
      replacements: [
        'Komple triger kayış / zincir seti ve gergi bilyaları',
        'Devirdaim (su pompası) ve komple organik antifriz',
        'Motor yağı + tüm filtreler (yağ, hava, polen, mazot)',
        'V-kayışı ve krank kasnağı kontrol/yenileme',
      ],
      inspections: [
        'Debriyaj baskı balata ve volan titreşim kontrolü',
        'Radyatör, termostat ve soğutma hortumları basınç testi',
        'Bilgisayarlı tam sistem tarama ve adaptasyon',
      ],
      warningNote:
        'Triger kayışı kopması subap ve piston hasarına yol açar; zamanı dolan setlerde erteleme yapılmamalıdır.',
    },
  },
  'benzin-lpg': {
    '10k': {
      label: '10.000 - 15.000 km',
      kmTitle: 'Standart Benzin & LPG Yağ Bakımı',
      duration: '45 Dakika',
      summary:
        'Benzinli ve LPG’li motorlarda yüksek yanma sıcaklığına dayanıklı motor yağı ve temiz hava akışı için temel bakımdır.',
      replacements: [
        'Motor koduna uygun tam sentetik motor yağı',
        'Yağ filtresi, hava filtresi ve polen filtresi',
        'LPG’li araçlarda LPG kesici ve gaz filtresi kontrol/değişim',
      ],
      inspections: [
        'Buji ve ateşleme bobini görsel kontrolü',
        'Fren balatası, el freni ve alt takım kontrolü',
        'Soğutma suyu antifriz ve akü voltaj ölçümü',
      ],
      warningNote:
        'LPG’li araçlar daha yüksek ısıda çalıştığı için motor yağı ve hava filtresi temizliği daha da önemlidir.',
    },
    '30k': {
      label: '30.000 - 45.000 km',
      kmTitle: 'Benzin / LPG Ateşleme & Filtre Bakımı',
      duration: '60 - 90 Dakika',
      summary:
        'Tekleme, çekiş düşüklüğü ve fazla yakıt tüketimini önlemek için ateşleme bujilerinin ve yakıt/gaz filtrelerinin yenilenmesidir.',
      replacements: [
        'Motor yağı ve tüm filtreler',
        'Ateşleme bujileri (standart veya LPG uyumlu iridyum)',
        'LPG filtresi ve benzin filtresi (araç tipine göre)',
      ],
      inspections: [
        'Boğaz kelebeği temizliği ve rölanti adaptasyonu',
        'Fren diski, balata ve hidrolik kontrolü',
        'Bilgisayarlı yakıt trim (LTFT / STFT) değer analizi',
      ],
      warningNote:
        'Eskimiş bujiler ateşleme bobininin yanmasına ve yakıt tüketiminin %15’e kadar artmasına neden olur.',
    },
    '60k': {
      label: '60.000 - 75.000 km',
      kmTitle: 'Orta Ağır Bakım (Fren, V-Kayışı & Sıvılar)',
      duration: '2 - 3 Saat',
      summary:
        'Tüm yürüyen aksam, fren hidroliği, şanzıman yağı ve V-kayışı grubunun elden geçirildiği kapsamlı ara bakımdır.',
      replacements: [
        'Motor yağı, filtreler ve ateşleme bujileri',
        'V-kayışı ve gergi bilyaları',
        'Fren hidroliği değişimi ve balata kontrolü',
      ],
      inspections: [
        'Subap boşluk / kompresyon testi (özellikle LPG’li motorlarda)',
        'Ön takım salıncak, rotil, z-rot ve amortisör kontrolleri',
        'Klima gazı ve soğutma performansı kontrolü',
      ],
      warningNote:
        'LPG’li araçlarda her 60.000 km’de bir subap ayarı ve kompresyon kontrolü yaptırmak motoru korur.',
    },
    '90k': {
      label: '90.000+ km (Ağır Bakım)',
      kmTitle: 'Benzin & LPG Ağır Bakım (Triger & Soğutma)',
      duration: 'Yarım Gün / 1 Gün',
      summary:
        'Triger seti, devirdaim pompası, termostat ve tüm soğutma sıvılarının yenilendiği tam kapsamlı ağır bakımdır.',
      replacements: [
        'Komple triger kayışı / zinciri ve bilyaları',
        'Devirdaim pompası, termostat ve komple antifriz',
        'Motor yağı, tüm filtreler ve ateşleme bujileri',
        'V-kayışı seti ve gereken hortum bağlantıları',
      ],
      inspections: [
        'Debriyaj seti, şanzıman takozları ve aks körükleri',
        'Silindir kapak contası ve yağ kaçak kontrolleri',
        'OBD-II sensör taraması ve yol testi',
      ],
      warningNote:
        'Gaziantep yaz sıcaklarında eskiyen devirdaim ve termostat ağır trafikte hararete neden olabilir.',
    },
  },
};

export function MaintenanceGuidePage() {
  const [fuel, setFuel] = useState<FuelType>('dizel');
  const [mileage, setMileage] = useState<MileageTier>('10k');

  const activePlan = PLANS[fuel][mileage];
  const fuelLabel = fuel === 'dizel' ? 'Dizel' : 'Benzin / LPG';

  return (
    <div className="bg-[#F5F5F2] min-h-screen">
      {/* Header */}
      <section className="bg-[#0E1014] text-white border-b border-white/10 py-12 lg:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-4">
          <p className="text-xs font-medium text-[#8E94A2]">
            İnteraktif Periyodik Bakım Rehberi
          </p>
          <h1 className="font-display text-[clamp(2rem,3.6vw,3rem)] font-extrabold tracking-tight text-white max-w-3xl">
            Kilometre Bakım Planlayıcısı
          </h1>
          <p className="text-base text-[#B4B8C2] max-w-2xl leading-relaxed">
            Aracınızın yakıt tipini ve güncel kilometresini seçin; hangi parçaların
            değişmesi gerektiğini, kontrol listemizi ve tahmini servis süresini hemen
            görüntüleyin.
          </p>
        </div>
      </section>

      {/* Interactive Planner */}
      <section className="py-12 lg:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-8">
          {/* Controls Bar */}
          <div className="bg-white border border-[#E2E2DC] rounded-lg p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-4 space-y-2">
              <p className="text-xs font-semibold text-[#6E7480]">1. Yakıt Tipini Seçin</p>
              <div className="grid grid-cols-2 gap-2 p-1 bg-[#F5F5F2] border border-[#E2E2DC] rounded-md">
                <button
                  type="button"
                  onClick={() => setFuel('dizel')}
                  className={`py-2.5 text-xs font-semibold rounded transition-colors ${
                    fuel === 'dizel'
                      ? 'bg-[#0E1014] text-white'
                      : 'text-[#4B505B] hover:text-[#141619]'
                  }`}
                >
                  Dizel
                </button>
                <button
                  type="button"
                  onClick={() => setFuel('benzin-lpg')}
                  className={`py-2.5 text-xs font-semibold rounded transition-colors ${
                    fuel === 'benzin-lpg'
                      ? 'bg-[#0E1014] text-white'
                      : 'text-[#4B505B] hover:text-[#141619]'
                  }`}
                >
                  Benzin / LPG
                </button>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-2">
              <p className="text-xs font-semibold text-[#6E7480]">
                2. Kilometre Aralığını Seçin
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-1 bg-[#F5F5F2] border border-[#E2E2DC] rounded-md">
                {(['10k', '30k', '60k', '90k'] as MileageTier[]).map((tier) => {
                  const isActive = mileage === tier;
                  return (
                    <button
                      key={tier}
                      type="button"
                      onClick={() => setMileage(tier)}
                      className={`py-2.5 px-2 text-xs font-semibold rounded transition-colors tabular-nums ${
                        isActive
                          ? 'bg-[#9E1B1B] text-white'
                          : 'text-[#4B505B] hover:text-[#141619]'
                      }`}
                    >
                      {PLANS[fuel][tier].label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Dynamic Result Card */}
          <div className="bg-white border border-[#E2E2DC] rounded-lg p-6 sm:p-8 space-y-8">
            <div className="flex flex-wrap items-start justify-between gap-4 pb-6 border-b border-[#ECECE7]">
              <div className="space-y-2 max-w-2xl">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#6E7480]">
                  <span className="font-semibold text-[#9E1B1B]">{fuelLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{activePlan.label}</span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 tabular-nums">
                    <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                    {activePlan.duration}
                  </span>
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#141619]">
                  {activePlan.kmTitle}
                </h2>
                <p className="text-sm sm:text-base text-[#4B505B] leading-relaxed">
                  {activePlan.summary}
                </p>
              </div>

              <a
                href={getWhatsAppUrl(
                  `Merhaba, ${fuelLabel} aracım için "${activePlan.kmTitle}" (${activePlan.label}) bakım fiyatını öğrenmek istiyorum.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold text-white bg-[#141619] hover:bg-[#9E1B1B] rounded-md transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366]" aria-hidden="true" />
                Bu Bakım İçin WhatsApp’tan Fiyat Al
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <h3 className="font-display text-base font-bold text-[#141619]">
                  Değişecek Parça ve Sıvılar
                </h3>
                <ul className="space-y-2.5">
                  {activePlan.replacements.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#4B505B]"
                    >
                      <Check
                        className="w-4 h-4 text-[#9E1B1B] mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-3">
                <h3 className="font-display text-base font-bold text-[#141619]">
                  Atölyede Yapılacak Kontroller
                </h3>
                <ul className="space-y-2.5">
                  {activePlan.inspections.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#4B505B]"
                    >
                      <Check
                        className="w-4 h-4 text-[#141619] mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="p-5 bg-[#F5F5F2] border border-[#E2E2DC] rounded-lg flex items-start gap-3">
              <ShieldAlert className="w-5 h-5 text-[#9E1B1B] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold text-[#141619]">Önemli Servis Notu</p>
                <p className="text-sm text-[#4B505B] mt-1 leading-relaxed">
                  {activePlan.warningNote}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
