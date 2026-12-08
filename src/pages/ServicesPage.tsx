import { useState } from 'react';
import { AlertCircle, Check, MessageCircle, Phone } from 'lucide-react';
import {
  BUSINESS_INFO,
  SERVICES,
  ServiceCategory,
  getWhatsAppUrl,
} from '../data/workshopData';
import { ResilientImage } from '../components/ResilientImage';

const CATEGORIES: ServiceCategory[] = [
  'Tümü',
  'Arıza Tespiti',
  'Motor & Mekanik',
  'Periyodik Bakım',
  'Fren & Yürüyen',
  'Yedek Parça',
];

const PROCESS_STEPS = [
  {
    num: '01.',
    title: 'Bilgisayarlı & Fiziksel Ön Kontrol',
    desc: 'Aracınız atölyemize girdiğinde şikayetiniz dinlenir, OBD-II arıza tespiti ve lift üstü görsel kontrol yapılır.',
  },
  {
    num: '02.',
    title: 'Şeffaf Bilgilendirme & Onay',
    desc: 'Değişmesi gereken parçalar ve işçilik tutarı işlem öncesinde net biçimde paylaşılır, onayınız olmadan işleme başlanmaz.',
  },
  {
    num: '03.',
    title: 'Uzman Onarım & Doğru Parça',
    desc: 'Akcan Oto Yedek Parça desteğiyle şasi numarasına tam uyumlu parçalar takılır, mekanik montaj titizlikle yapılır.',
  },
  {
    num: '04.',
    title: 'Yol Testi & Güvenli Teslim',
    desc: 'Onarım sonrası sızdırmazlık, elektronik arıza silme ve yol testi yapılarak aracınız güvenle teslim edilir.',
  },
];

export function ServicesPage() {
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory>('Tümü');

  const filteredServices =
    selectedCategory === 'Tümü'
      ? SERVICES
      : SERVICES.filter((item) => item.category === selectedCategory);

  return (
    <div className="bg-[#F5F5F2] min-h-screen">
      {/* Page Hero */}
      <section className="bg-[#0E1014] text-white border-b border-white/10 py-12 lg:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-4">
          <p className="text-xs font-medium text-[#8E94A2]">
            Akcan Oto Tamir Özel Servis · Gaziantep
          </p>
          <h1 className="font-display text-[clamp(2rem,3.6vw,3rem)] font-extrabold tracking-tight text-white max-w-3xl">
            Servis &amp; Bakım Hizmetlerimiz
          </h1>
          <p className="text-base text-[#B4B8C2] max-w-2xl leading-relaxed">
            Binek ve hafif ticari tüm araçlar için mekanik, elektronik, periyodik bakım ve
            orijinal yedek parça hizmetlerimizi inceleyin. Belirtileri kontrol edip tek
            tıkla WhatsApp üzerinden fiyat alabilirsiniz.
          </p>
        </div>
      </section>

      {/* Filter Bar + Service Cards */}
      <section className="py-12 lg:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-10">
          <div className="flex flex-wrap items-center gap-2 p-1.5 bg-white border border-[#E2E2DC] rounded-lg w-fit">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-[#9E1B1B] text-white'
                      : 'text-[#4B505B] hover:text-[#141619] hover:bg-[#F5F5F2]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="space-y-8">
            {filteredServices.map((service) => (
              <article
                key={service.id}
                className="bg-white border border-[#E2E2DC] rounded-lg overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
              >
                <div className="lg:col-span-5 min-h-[260px] bg-[#ECECE7]">
                  <ResilientImage
                    src={service.image}
                    alt={service.imageAlt}
                    fallbackTitle={service.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-6">
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#6E7480]">
                      <span className="font-mono font-semibold text-[#9E1B1B] tabular-nums">
                        {service.index}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{service.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">Tahmini Süre: {service.estimatedTime}</span>
                    </div>

                    <h2 className="font-display text-2xl font-bold text-[#141619]">
                      {service.title}
                    </h2>

                    <p className="text-sm sm:text-base text-[#4B505B] leading-relaxed">
                      {service.fullDesc}
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                      <div className="space-y-2.5">
                        <p className="text-xs font-semibold text-[#141619]">
                          Uygulanan İşlemler
                        </p>
                        <ul className="space-y-2">
                          {service.operations.map((op) => (
                            <li
                              key={op}
                              className="flex items-start gap-2 text-xs sm:text-sm text-[#4B505B]"
                            >
                              <Check
                                className="w-4 h-4 text-[#9E1B1B] mt-0.5 shrink-0"
                                aria-hidden="true"
                              />
                              <span>{op}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="space-y-2.5 bg-[#F5F5F2] border border-[#E2E2DC] rounded-md p-4">
                        <p className="text-xs font-semibold text-[#141619] flex items-center gap-1.5">
                          <AlertCircle
                            className="w-3.5 h-3.5 text-[#9E1B1B]"
                            aria-hidden="true"
                          />
                          Ne Zaman Kontrol Ettirmelisiniz?
                        </p>
                        <ul className="space-y-1.5">
                          {service.symptoms.map((sym) => (
                            <li
                              key={sym}
                              className="text-xs text-[#4B505B] leading-relaxed"
                            >
                              · {sym}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#ECECE7] flex flex-wrap items-center gap-3">
                    <a
                      href={getWhatsAppUrl(service.whatsappMsg)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#141619] hover:bg-[#9E1B1B] rounded-md transition-colors whitespace-nowrap"
                    >
                      <MessageCircle
                        className="w-4 h-4 text-[#25D366]"
                        aria-hidden="true"
                      />
                      Bu Hizmet İçin WhatsApp’tan Fiyat Al
                    </a>
                    <a
                      href={BUSINESS_INFO.phoneTel}
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#141619] border border-[#E2E2DC] hover:bg-[#F5F5F2] rounded-md transition-colors whitespace-nowrap tabular-nums"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#9E1B1B]" aria-hidden="true" />
                      {BUSINESS_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Transparent 4-Step Process */}
      <section className="py-14 bg-white border-t border-[#E2E2DC]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-10 space-y-2">
            <p className="text-xs font-semibold text-[#9E1B1B] tracking-wide">
              Çalışma Düzenimiz
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#141619]">
              Atölyemizde Servis Süreci Nasıl İşler?
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.num}
                className="p-6 bg-[#F5F5F2] border border-[#E2E2DC] rounded-lg space-y-2.5"
              >
                <p className="font-mono text-sm font-semibold text-[#9E1B1B] tabular-nums">
                  {step.num}
                </p>
                <h3 className="font-display text-base font-bold text-[#141619]">
                  {step.title}
                </h3>
                <p className="text-sm text-[#4B505B] leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
