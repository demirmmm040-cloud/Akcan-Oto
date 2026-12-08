import { ArrowRight, MessageCircle, ShieldCheck, Star, Wrench } from 'lucide-react';
import {
  BUSINESS_INFO,
  CUSTOMER_REVIEWS,
  PageKey,
  getWhatsAppUrl,
} from '../data/workshopData';
import { ResilientImage } from '../components/ResilientImage';

interface AboutPageProps {
  onNavigate: (page: PageKey) => void;
}

const PRINCIPLES = [
  {
    index: '01.',
    title: 'Önce Doğru Arıza Tespiti',
    desc: 'Gereksiz parça değişiminin önüne geçmek için önce bilgisayarlı diyagnostik ve mekanik ölçüm ile arızanın kaynağını netleştiriyoruz.',
  },
  {
    index: '02.',
    title: 'Yan Yana Tamir & Yedek Parça',
    desc: 'Bitişiğimizdeki Akcan Oto Yedek Parça sayesinde şasi numarasına tam uyumlu parçaları dışarıdan beklemek zorunda kalmadan temin ediyoruz.',
  },
  {
    index: '03.',
    title: 'Açık İletişim ve Net Fiyat',
    desc: 'İşleme başlamadan önce yapılacak tüm uygulamaları ve maliyet kalemlerini paylaşıyor, sürpriz faturalara yer bırakmıyoruz.',
  },
  {
    index: '04.',
    title: 'Zamanında ve Garantili Teslim',
    desc: 'Gaziantep esnafının ve sürücülerinin zamanına saygı duyuyor, söz verdiğimiz saatte aracınızı test edilmiş halde teslim ediyoruz.',
  },
];

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="bg-[#F5F5F2] min-h-screen">
      {/* Header */}
      <section className="bg-[#0E1014] text-white border-b border-white/10 py-12 lg:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-4">
          <p className="text-xs font-medium text-[#8E94A2]">
            İsmail Akcan &amp; Ramazan Akcan · Şehitkamil Sanayi
          </p>
          <h1 className="font-display text-[clamp(2rem,3.6vw,3rem)] font-extrabold tracking-tight text-white max-w-3xl">
            Gaziantep’te Güvenilir Ustalık ve Entegre Yedek Parça Çözümü
          </h1>
          <p className="text-base text-[#B4B8C2] max-w-2xl leading-relaxed">
            “{BUSINESS_INFO.slogan}” anlayışıyla çıktığımız yolda, 4,8 Google puanı ve 79
            müşteri değerlendirmesiyle Şehitkamil Sanayi’de dürüst ve kalıcı işçilik
            sunmaya devam ediyoruz.
          </p>
        </div>
      </section>

      {/* Main Story + Dual Workshop Images */}
      <section className="py-12 lg:py-16 bg-white border-b border-[#E2E2DC]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-6 space-y-5 flex flex-col justify-center">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#141619]">
              Özel Servis ve Yedek Parça Tek Çatı Altında
            </h2>
            <p className="text-sm sm:text-base text-[#4B505B] leading-relaxed">
              Sanayi 60189. Cadde No:22 adresinde yan yana faaliyet gösteren{' '}
              <strong className="text-[#141619]">Akcan Oto Tamir Özel Servis</strong> ve{' '}
              <strong className="text-[#141619]">Akcan Oto Yedek Parça</strong>, araç
              sahiplerinin sanayide parça arama ve usta bekleme derdini ortadan kaldırır.
            </p>
            <p className="text-sm sm:text-base text-[#4B505B] leading-relaxed">
              Renault, Fiat, Volkswagen, Ford, Opel, Hyundai, Toyota ve Mitsubishi başta
              olmak üzere her marka binek ve hafif ticari aracın periyodik bakım, motor
              mekanik onarım ve bilgisayarlı arıza tespiti işlerini aynı titizlikle
              gerçekleştiriyoruz.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-3">
              <div className="p-4 bg-[#F5F5F2] border border-[#E2E2DC] rounded-lg">
                <div className="flex items-center gap-2 text-[#9E1B1B] font-semibold text-xs">
                  <Wrench className="w-4 h-4" aria-hidden="true" />
                  Özel Servis Hattı
                </div>
                <p className="font-display text-sm font-bold text-[#141619] mt-1.5">
                  İsmail Akcan
                </p>
                <a
                  href="tel:+905442159347"
                  className="font-mono text-xs text-[#4B505B] hover:text-[#9E1B1B] tabular-nums mt-0.5 inline-block"
                >
                  0544 215 93 47
                </a>
              </div>
              <div className="p-4 bg-[#F5F5F2] border border-[#E2E2DC] rounded-lg">
                <div className="flex items-center gap-2 text-[#9E1B1B] font-semibold text-xs">
                  <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                  Yedek Parça Hattı
                </div>
                <p className="font-display text-sm font-bold text-[#141619] mt-1.5">
                  Ramazan Akcan
                </p>
                <a
                  href="tel:+905443172068"
                  className="font-mono text-xs text-[#4B505B] hover:text-[#9E1B1B] tabular-nums mt-0.5 inline-block"
                >
                  0544 317 20 68
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch">
            <div className="rounded-lg overflow-hidden border border-[#E2E2DC] bg-[#ECECE7] min-h-[260px]">
              <ResilientImage
                src="/assets/aistudio/unnamed__54__b07e9c7b.webp"
                alt="Akcan Oto Tamir ve Akcan Oto Yedek Parça yan yana dükkan cephesi"
                fallbackTitle="Akcan Oto Cephe"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="rounded-lg overflow-hidden border border-[#E2E2DC] bg-[#ECECE7] min-h-[260px]">
              <ResilientImage
                src="/assets/aistudio/unnamed__56__bb799b32.webp"
                alt="Atölye içi servis liftleri ve teknisyenler"
                fallbackTitle="Servis Alanımız"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Core Principles */}
      <section className="py-12 lg:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-10 space-y-2">
            <p className="text-xs font-semibold text-[#9E1B1B] tracking-wide">
              Hizmet İlkelerimiz
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#141619]">
              Müşterilerimizin Bizi Tercih Etme Nedenleri
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {PRINCIPLES.map((item) => (
              <div
                key={item.index}
                className="p-6 bg-white border border-[#E2E2DC] rounded-lg space-y-2.5"
              >
                <p className="font-mono text-sm font-semibold text-[#9E1B1B] tabular-nums">
                  {item.index}
                </p>
                <h3 className="font-display text-lg font-bold text-[#141619]">
                  {item.title}
                </h3>
                <p className="text-sm text-[#4B505B] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews & CTA */}
      <section className="py-12 lg:py-16 bg-white border-t border-[#E2E2DC]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#141619]">
                Müşteri Memnuniyeti: {BUSINESS_INFO.rating} / 5
              </h2>
              <p className="text-sm text-[#4B505B] mt-1 tabular-nums">
                Google üzerinde {BUSINESS_INFO.reviewCount} doğrulanmış müşteri yorumu
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#141619] hover:bg-[#9E1B1B] rounded-md transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366]" aria-hidden="true" />
                WhatsApp Randevu
              </a>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-[#141619] border border-[#D4D4CD] hover:bg-[#F5F5F2] rounded-md transition-colors"
              >
                Adres ve Yol Tarifi
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CUSTOMER_REVIEWS.map((review) => (
              <div
                key={review.author}
                className="p-6 bg-[#F5F5F2] border border-[#E2E2DC] rounded-lg space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-1 text-[#D99B26]">
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 fill-[#D99B26]" aria-hidden="true" />
                    ))}
                  </div>
                  <p className="text-sm text-[#4B505B] leading-relaxed">“{review.text}”</p>
                </div>
                <div className="pt-3 border-t border-[#E2E2DC]">
                  <p className="text-sm font-semibold text-[#141619]">{review.author}</p>
                  <p className="text-xs text-[#6E7480] mt-0.5">{review.vehicle}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
