import { useState } from 'react';
import { Check, Info, MessageCircle, Wrench } from 'lucide-react';
import { BRAND_DETAILS, getWhatsAppUrl } from '../data/workshopData';
import { ResilientImage } from '../components/ResilientImage';

export function BrandsPage() {
  const [selectedId, setSelectedId] = useState<string>(BRAND_DETAILS[0].id);
  const activeBrand =
    BRAND_DETAILS.find((b) => b.id === selectedId) ?? BRAND_DETAILS[0];

  return (
    <div className="bg-[#F5F5F2] min-h-screen">
      {/* Header */}
      <section className="bg-[#0E1014] text-white border-b border-white/10 py-12 lg:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs font-medium text-[#8E94A2]">
              Çoklu Marka Özel Servis Uzmanlığı
            </p>
            <h1 className="font-display text-[clamp(2rem,3.6vw,3rem)] font-extrabold tracking-tight text-white">
              Uzmanlık Markalarımız &amp; Motor Rehberi
            </h1>
            <p className="text-base text-[#B4B8C2] max-w-2xl leading-relaxed">
              Atölye tabelamızdaki 8 ana marka başta olmak üzere, binek ve hafif ticari
              tüm araçların motor kodlarına, kronik arızalarına ve üretici bakım
              standartlarına hakim teknik kadro ile hizmet veriyoruz.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="aspect-[16/10] rounded-lg overflow-hidden border border-white/15 bg-[#161920]">
              <ResilientImage
                src="/assets/aistudio/unnamed__55__aac35d2d.webp"
                alt="Akcan Oto Tamir Özel Servis marka logoları tabelası"
                fallbackTitle="Hizmet Verilen Markalar"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Brand Selector + Detail Panel */}
      <section className="py-12 lg:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Brand List */}
          <div className="lg:col-span-4 space-y-2">
            <p className="text-xs font-semibold text-[#6E7480] mb-3">
              İncelemek İstediğiniz Markayı Seçin
            </p>
            {BRAND_DETAILS.map((brand) => {
              const isSelected = brand.id === activeBrand.id;
              return (
                <button
                  key={brand.id}
                  type="button"
                  onClick={() => setSelectedId(brand.id)}
                  className={`w-full text-left px-4 py-3.5 rounded-lg border transition-colors flex items-center justify-between ${
                    isSelected
                      ? 'bg-[#0E1014] text-white border-[#0E1014]'
                      : 'bg-white text-[#141619] border-[#E2E2DC] hover:border-[#9E1B1B]/50'
                  }`}
                >
                  <div>
                    <p className="font-display text-sm font-bold">{brand.name}</p>
                    <p
                      className={`text-xs mt-0.5 ${
                        isSelected ? 'text-[#8E94A2]' : 'text-[#6E7480]'
                      }`}
                    >
                      {brand.origin}
                    </p>
                  </div>
                  <span
                    className={`font-mono text-xs tabular-nums ${
                      isSelected ? 'text-[#E5A93B]' : 'text-[#9E1B1B]'
                    }`}
                  >
                    {brand.popularModels.length} model
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Brand Technical Panel */}
          <div className="lg:col-span-8 bg-white border border-[#E2E2DC] rounded-lg p-6 sm:p-8 space-y-7">
            <div className="flex flex-wrap items-start justify-between gap-4 pb-6 border-b border-[#ECECE7]">
              <div>
                <p className="text-xs font-medium text-[#9E1B1B]">
                  {activeBrand.origin} · Özel Servis Kapsamı
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#141619] mt-1">
                  {activeBrand.name} Servis &amp; Bakım
                </h2>
              </div>
              <a
                href={getWhatsAppUrl(
                  `Merhaba, ${activeBrand.name} aracım için servis randevusu ve bilgi almak istiyorum.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#141619] hover:bg-[#9E1B1B] rounded-md transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366]" aria-hidden="true" />
                {activeBrand.name} Randevu Al
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2.5">
                <p className="text-xs font-semibold text-[#6E7480]">
                  Sık Servis Verdiğimiz Modeller
                </p>
                <div className="flex flex-wrap gap-2">
                  {activeBrand.popularModels.map((model) => (
                    <span
                      key={model}
                      className="px-3 py-1.5 text-xs font-medium text-[#141619] bg-[#F5F5F2] border border-[#E2E2DC] rounded-md"
                    >
                      {model}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-2.5">
                <p className="text-xs font-semibold text-[#6E7480]">
                  Uzmanlık Motor Kodları
                </p>
                <div className="flex flex-wrap gap-2">
                  {activeBrand.commonEngines.map((engine) => (
                    <span
                      key={engine}
                      className="px-3 py-1.5 text-xs font-mono font-medium text-[#141619] bg-[#F5F5F2] border border-[#E2E2DC] rounded-md"
                    >
                      {engine}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-3 pt-2">
              <p className="text-xs font-semibold text-[#141619] flex items-center gap-2">
                <Wrench className="w-4 h-4 text-[#9E1B1B]" aria-hidden="true" />
                Atölyemizde Öne Çıkan Bakım &amp; Onarım İşlemleri
              </p>
              <ul className="space-y-2.5">
                {activeBrand.expertiseNotes.map((note) => (
                  <li
                    key={note}
                    className="flex items-start gap-2.5 text-sm text-[#4B505B] leading-relaxed"
                  >
                    <Check
                      className="w-4 h-4 text-[#9E1B1B] mt-1 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-5 bg-[#F5F5F2] border border-[#E2E2DC] rounded-lg flex items-start gap-3">
              <Info className="w-5 h-5 text-[#9E1B1B] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold text-[#141619]">Usta Tavsiyesi</p>
                <p className="text-sm text-[#4B505B] mt-1 leading-relaxed">
                  {activeBrand.maintenanceTip}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
