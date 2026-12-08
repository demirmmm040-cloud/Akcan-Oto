import {
  ArrowRight,
  Calculator,
  Car,
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  Package,
  Phone,
  Star,
} from 'lucide-react';
import {
  BRAND_DETAILS,
  BUSINESS_INFO,
  CUSTOMER_REVIEWS,
  PageKey,
  SERVICES,
  getWhatsAppUrl,
} from '../data/workshopData';
import { ResilientImage } from '../components/ResilientImage';

interface HomePageProps {
  onNavigate: (page: PageKey) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const featuredServices = SERVICES.slice(0, 5);

  return (
    <div>
      {/* 1. Hero Section — Architectural Carbon Graphite Canvas */}
      <section className="relative bg-[#0E1014] text-white border-b border-white/10 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(158,27,27,0.16),transparent_55%)]"
        />
        <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            {/* Hero Copy */}
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-[#B4B8C2] tabular-nums">
                <span>Şehitkamil Sanayi, Gaziantep</span>
                <span aria-hidden="true" className="text-[#5C6270]">
                  ·
                </span>
                <span className="inline-flex items-center gap-1 text-[#E5A93B] font-semibold">
                  <Star className="w-3.5 h-3.5 fill-[#E5A93B]" aria-hidden="true" />
                  {BUSINESS_INFO.rating} / 5 ({BUSINESS_INFO.reviewCount} Yorum)
                </span>
                <span aria-hidden="true" className="text-[#5C6270]">
                  ·
                </span>
                <span>{BUSINESS_INFO.hoursSummary}</span>
              </div>

              <h1 className="font-display text-[clamp(2.2rem,4vw,3.45rem)] font-extrabold tracking-tight leading-[1.08] text-white">
                Her Türlü Aracın Tamir ve Bakımı Güvenle Yapılır.
              </h1>

              <p className="text-base sm:text-lg text-[#B4B8C2] leading-relaxed max-w-xl">
                Gaziantep Şehitkamil Sanayi’de bilgisayarlı arıza tespiti, motor-mekanik
                onarım, periyodik bakım ve bitişiğimizdeki Akcan Oto Yedek Parça desteğiyle
                aracınızı tek merkezden, şeffaf işçilikle teslim ediyoruz.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-white bg-[#9E1B1B] hover:bg-[#821414] rounded-md transition-colors duration-150 whitespace-nowrap"
                >
                  Randevu &amp; Yol Tarifi
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-semibold text-white bg-[#161920] border border-white/15 hover:border-[#25D366]/60 rounded-md transition-colors duration-150 whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 text-[#25D366]" aria-hidden="true" />
                  WhatsApp’tan Yazın
                </a>

                <a
                  href={BUSINESS_INFO.phoneTel}
                  className="inline-flex items-center gap-2 px-3 py-3 text-sm font-mono font-semibold text-[#D0D4DD] hover:text-white transition-colors whitespace-nowrap tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#C53030]" aria-hidden="true" />
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </div>
            </div>

            {/* Hero Real Workshop Photo */}
            <div className="lg:col-span-6 flex">
              <div className="relative w-full min-h-[300px] sm:min-h-[380px] lg:min-h-[450px] rounded-lg overflow-hidden border border-white/15 bg-[#161920]">
                <ResilientImage
                  src="/assets/aistudio/unnamed__54__b07e9c7b.webp"
                  alt="Akcan Oto Tamir Özel Servis ve Akcan Oto Yedek Parça Gaziantep iş yeri dış görünümü"
                  fallbackTitle="AKCAN OTO TAMİR ÖZEL SERVİS"
                  className="w-full h-full lg:h-full object-cover object-center"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/55 to-transparent p-5 sm:p-6">
                  <p className="font-display text-sm sm:text-base font-bold text-white">
                    Akcan Oto Tamir Özel Servis &amp; Yedek Parça
                  </p>
                  <p className="text-xs sm:text-sm text-[#D0D4DD] mt-0.5">
                    Sanayi, 60189. Cd. No:22 · Şehitkamil / Gaziantep
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Proof & Quick Spec Strip */}
        <div className="relative border-t border-white/10 bg-[#14171D]">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
              <div className="py-5 sm:pr-6">
                <p className="font-mono tabular-nums text-lg font-semibold text-white">
                  4,8 / 5 Puan
                </p>
                <p className="text-xs text-[#8E94A2] mt-1">
                  79 Müşteri Google Değerlendirmesi
                </p>
              </div>
              <div className="py-5 sm:px-6">
                <p className="font-mono tabular-nums text-lg font-semibold text-white">
                  08:00 – 19:00
                </p>
                <p className="text-xs text-[#8E94A2] mt-1">
                  Pazartesi - Cumartesi Hizmet
                </p>
              </div>
              <div className="py-5 sm:px-6">
                <p className="font-display text-lg font-semibold text-white">
                  Bilgisayarlı Teşhis
                </p>
                <p className="text-xs text-[#8E94A2] mt-1">
                  OBD-II Arıza Okuma ve Canlı Analiz
                </p>
              </div>
              <div className="py-5 sm:pl-6">
                <p className="font-display text-lg font-semibold text-white">
                  Entegre Yedek Parça
                </p>
                <p className="text-xs text-[#8E94A2] mt-1">
                  Bitişik Akcan Oto Yedek Parça Stoğu
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Capabilities Bento Grid */}
      <section className="py-16 lg:py-20 bg-[#F5F5F2]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-semibold text-[#9E1B1B] tracking-wide">
                Uzmanlık Alanlarımız
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#141619]">
                Aracınızın İhtiyacı Olan Tüm Bakım ve Onarım İşlemleri
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#141619] hover:text-[#9E1B1B] transition-colors whitespace-nowrap self-start md:self-auto"
            >
              Tüm Hizmetleri İncele
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {featuredServices.map((service, idx) => {
              const spanClass =
                idx === 0
                  ? 'md:col-span-7'
                  : idx === 1
                    ? 'md:col-span-5'
                    : 'md:col-span-4';

              return (
                <article
                  key={service.id}
                  className={`${spanClass} group bg-white border border-[#E2E2DC] rounded-lg overflow-hidden flex flex-col transition-colors duration-150 hover:border-[#C7C7BF]`}
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#ECECE7]">
                    <ResilientImage
                      src={service.image}
                      alt={service.imageAlt}
                      fallbackTitle={service.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="p-6 flex flex-col flex-1 justify-between space-y-5">
                    <div className="space-y-2.5">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#6E7480]">
                        <span className="font-mono font-semibold text-[#9E1B1B] tabular-nums">
                          {service.index}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{service.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{service.estimatedTime}</span>
                      </div>
                      <h3 className="font-display text-xl font-bold text-[#141619]">
                        {service.title}
                      </h3>
                      <p className="text-sm text-[#4B505B] leading-relaxed">
                        {service.shortDesc}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#ECECE7] flex items-center justify-between gap-4">
                      <button
                        type="button"
                        onClick={() => onNavigate('services')}
                        className="text-xs font-semibold text-[#141619] hover:text-[#9E1B1B] transition-colors inline-flex items-center gap-1.5 whitespace-nowrap"
                      >
                        Detayları Gör
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                      <a
                        href={getWhatsAppUrl(service.whatsappMsg)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#141619] hover:text-[#9E1B1B] transition-colors whitespace-nowrap"
                      >
                        <MessageCircle
                          className="w-3.5 h-3.5 text-[#128C7E]"
                          aria-hidden="true"
                        />
                        WhatsApp Fiyat Al
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Dedicated Interactive Tools Strip (Links to the new deep pages) */}
      <section className="py-14 bg-white border-y border-[#E2E2DC]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-8 space-y-2">
            <p className="text-xs font-semibold text-[#9E1B1B] tracking-wide">
              Servis Araçları &amp; Rehberler
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#141619]">
              Aracınız İçin İnteraktif Planlama ve Parça Desteği
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <button
              type="button"
              onClick={() => onNavigate('maintenance')}
              className="group text-left p-6 bg-[#F5F5F2] border border-[#E2E2DC] hover:border-[#9E1B1B]/40 rounded-lg transition-colors flex flex-col justify-between space-y-5"
            >
              <div className="space-y-3">
                <Calculator className="w-6 h-6 text-[#9E1B1B]" aria-hidden="true" />
                <h3 className="font-display text-lg font-bold text-[#141619]">
                  Kilometre Bakım Planlayıcı
                </h3>
                <p className="text-sm text-[#4B505B] leading-relaxed">
                  Aracınızın yakıt tipini ve kilometresini seçin; değişmesi gereken filtre,
                  yağ ve ağır bakım parçalarını hemen görün.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9E1B1B] group-hover:translate-x-0.5 transition-transform">
                Bakım Planını Hesapla
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('parts')}
              className="group text-left p-6 bg-[#F5F5F2] border border-[#E2E2DC] hover:border-[#9E1B1B]/40 rounded-lg transition-colors flex flex-col justify-between space-y-5"
            >
              <div className="space-y-3">
                <Package className="w-6 h-6 text-[#9E1B1B]" aria-hidden="true" />
                <h3 className="font-display text-lg font-bold text-[#141619]">
                  Akcan Oto Yedek Parça
                </h3>
                <p className="text-sm text-[#4B505B] leading-relaxed">
                  Şasi numaranızla (VIN) uyumlu orijinal ve eşdeğer yedek parçaları doğrudan
                  Ramazan Akcan yedek parça birimimize sorun.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9E1B1B] group-hover:translate-x-0.5 transition-transform">
                Parça Katalog &amp; Sorgulama
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('brands')}
              className="group text-left p-6 bg-[#F5F5F2] border border-[#E2E2DC] hover:border-[#9E1B1B]/40 rounded-lg transition-colors flex flex-col justify-between space-y-5"
            >
              <div className="space-y-3">
                <Car className="w-6 h-6 text-[#9E1B1B]" aria-hidden="true" />
                <h3 className="font-display text-lg font-bold text-[#141619]">
                  Marka &amp; Motor Rehberi
                </h3>
                <p className="text-sm text-[#4B505B] leading-relaxed">
                  Renault, Fiat, Volkswagen, Ford, Opel, Hyundai, Toyota ve Mitsubishi
                  motorlarına özel kronik kontrolleri inceleyin.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9E1B1B] group-hover:translate-x-0.5 transition-transform">
                Markaları İncele
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* 4. Workshop Proof & Brand Coverage */}
      <section className="py-16 lg:py-20 bg-[#F5F5F2]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <p className="text-xs font-semibold text-[#9E1B1B] tracking-wide">
                  Gerçek Atölye &amp; Çoklu Marka Tecrübesi
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#141619]">
                  Binek ve Hafif Ticari Tüm Araçlara Özel Servis
                </h2>
                <p className="text-sm sm:text-base text-[#4B505B] leading-relaxed">
                  İsmail Akcan yönetimindeki özel servisimiz ve Ramazan Akcan yönetimindeki
                  Akcan Oto Yedek Parça birimimizle, aracınız için gereken hem işçiliği hem
                  parçayı aynı adreste sunuyoruz.
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-2.5 pt-2">
                {BRAND_DETAILS.map((brand) => (
                  <button
                    key={brand.id}
                    type="button"
                    onClick={() => onNavigate('brands')}
                    className="px-3.5 py-2.5 text-left text-xs font-semibold text-[#141619] bg-white border border-[#E2E2DC] hover:border-[#9E1B1B] rounded-md transition-colors flex items-center justify-between"
                  >
                    <span className="truncate">{brand.name}</span>
                    <ArrowRight className="w-3 h-3 text-[#6E7480] shrink-0" aria-hidden="true" />
                  </button>
                ))}
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('gallery')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#141619] hover:bg-[#9E1B1B] rounded-md transition-colors whitespace-nowrap"
                >
                  Atölye Galerisini Gör
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('faq')}
                  className="text-xs font-semibold text-[#4B505B] hover:text-[#9E1B1B] transition-colors whitespace-nowrap"
                >
                  Sıkça Sorulan Sorular →
                </button>
              </div>
            </div>

            {/* Real workshop signage & interior split */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch">
              <div className="rounded-lg overflow-hidden border border-[#E2E2DC] bg-white min-h-[260px]">
                <ResilientImage
                  src="/assets/aistudio/unnamed__55__aac35d2d.webp"
                  alt="Akcan Oto Tamir Özel Servis marka tabelaları ve bilgisayarlı arıza tespiti girişi"
                  fallbackTitle="Marka Uzmanlığı"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-lg overflow-hidden border border-[#E2E2DC] bg-white min-h-[260px]">
                <ResilientImage
                  src="/assets/aistudio/unnamed__56__bb799b32.webp"
                  alt="Akcan Oto Tamir iç atölyede bakım yapılan araçlar ve ustalar"
                  fallbackTitle="İç Servis Alanı"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Customer Reviews adjacent to rating proof */}
          <div className="pt-10 border-t border-[#E2E2DC]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
              <div>
                <h3 className="font-display text-xl font-bold text-[#141619]">
                  Gaziantep Sürücülerinin Değerlendirmeleri
                </h3>
                <p className="text-xs text-[#6E7480] mt-1 tabular-nums">
                  Google İşletme Profili · 4,8 Ortalama · 79 Gerçek Müşteri Görüşü
                </p>
              </div>
              <a
                href={BUSINESS_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold text-[#9E1B1B] hover:text-[#821414] transition-colors whitespace-nowrap"
              >
                Google’da Tüm Yorumları Gör →
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {CUSTOMER_REVIEWS.map((review) => (
                <div
                  key={review.author}
                  className="bg-white border border-[#E2E2DC] rounded-lg p-6 flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center gap-1 text-[#D99B26]" aria-label="5 yıldız">
                      {Array.from({ length: review.rating }).map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-[#D99B26]" aria-hidden="true" />
                      ))}
                    </div>
                    <p className="text-sm text-[#4B505B] leading-relaxed">
                      “{review.text}”
                    </p>
                  </div>
                  <div className="pt-3 border-t border-[#ECECE7]">
                    <p className="text-sm font-semibold text-[#141619]">{review.author}</p>
                    <p className="text-xs text-[#6E7480] mt-0.5">
                      {review.vehicle} · {review.context}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Conversion & Directions Strip */}
      <section className="py-16 bg-white border-t border-[#E2E2DC]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="bg-[#0E1014] text-white rounded-xl p-8 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border border-white/10">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-semibold text-[#E5A93B] tracking-wide">
                Hızlı İletişim &amp; Yol Tarifi
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
                Aracınız İçin Randevu Alın veya Doğrudan Atölyemize Gelin
              </h2>
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 text-sm text-[#B4B8C2] pt-1">
                <span className="inline-flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#C53030] shrink-0" aria-hidden="true" />
                  {BUSINESS_INFO.address}
                </span>
                <span className="inline-flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#C53030] shrink-0" aria-hidden="true" />
                  {BUSINESS_INFO.hoursSummary}
                </span>
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 text-xs text-[#B4B8C2]">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#25D366] shrink-0" aria-hidden="true" />
                  İşlem öncesi net arıza ve maliyet bilgisi
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#25D366] shrink-0" aria-hidden="true" />
                  WhatsApp üzerinden fotoğraf ve arıza paylaşımı
                </li>
              </ul>
            </div>

            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-end">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#9E1B1B] hover:bg-[#821414] rounded-md transition-colors w-full sm:w-auto lg:w-72"
              >
                İletişim Formu &amp; Harita
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-white bg-[#161920] border border-white/15 hover:border-[#25D366]/60 rounded-md transition-colors w-full sm:w-auto lg:w-72"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366]" aria-hidden="true" />
                WhatsApp ile Mesaj Gönder
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
