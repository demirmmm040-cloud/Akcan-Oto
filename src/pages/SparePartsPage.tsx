import { FormEvent, useState } from 'react';
import { Check, MessageCircle, PackageCheck, Phone, ShieldCheck } from 'lucide-react';
import { PART_CATEGORIES, getWhatsAppUrl } from '../data/workshopData';
import { ResilientImage } from '../components/ResilientImage';

export function SparePartsPage() {
  const [vehicleInfo, setVehicleInfo] = useState('');
  const [vinCode, setVinCode] = useState('');
  const [partQuery, setPartQuery] = useState('');
  const [error, setError] = useState('');
  const [preparedMsg, setPreparedMsg] = useState<string | null>(null);

  const handleInquiry = (e: FormEvent) => {
    e.preventDefault();
    if (!vehicleInfo.trim()) {
      setError('Lütfen araç marka, model ve yıl bilgisini girin.');
      return;
    }
    if (!partQuery.trim()) {
      setError('Lütfen aradığınız yedek parçayı yazın.');
      return;
    }
    setError('');
    const msg = `Merhaba Ramazan Bey (Akcan Oto Yedek Parça),\nAraç: ${vehicleInfo.trim()}\nŞasi No (VIN): ${vinCode.trim() || 'Belirtilmedi'}\nİstenen Parça(lar): ${partQuery.trim()}\nStok ve fiyat bilgisi alabilir miyim?`;
    setPreparedMsg(msg);
  };

  return (
    <div className="bg-[#F5F5F2] min-h-screen">
      {/* Header */}
      <section className="bg-[#0E1014] text-white border-b border-white/10 py-12 lg:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs font-medium text-[#8E94A2]">
              Ramazan Akcan · Sanayi 60189. Cd. No:22
            </p>
            <h1 className="font-display text-[clamp(2rem,3.6vw,3rem)] font-extrabold tracking-tight text-white">
              Akcan Oto Yedek Parça
            </h1>
            <p className="text-base text-[#B4B8C2] leading-relaxed max-w-2xl">
              Tamirhanemizin hemen bitişiğinde hizmet veren yedek parça mağazamızla,
              şasi numaranıza (VIN) %100 uyumlu orijinal OEM ve garantili eşdeğer
              parçaları beklemeden temin ediyoruz.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href={getWhatsAppUrl(
                  'Merhaba Ramazan Bey, yedek parça stok ve fiyat bilgisi sormak istiyorum.',
                  true,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold text-white bg-[#9E1B1B] hover:bg-[#821414] rounded-md transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366]" aria-hidden="true" />
                Parça Hattına WhatsApp’tan Sor
              </a>
              <a
                href="tel:+905443172068"
                className="inline-flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold text-white border border-white/15 hover:border-white/35 rounded-md transition-colors tabular-nums"
              >
                <Phone className="w-3.5 h-3.5 text-[#C53030]" aria-hidden="true" />
                0544 317 20 68
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="aspect-[4/3] rounded-lg overflow-hidden border border-white/15 bg-[#161920]">
              <ResilientImage
                src="/src/assets/images/stock_spare_parts_1796724621867.jpg"
                alt="Orijinal ve eşdeğer otomotiv yedek parçaları: filtreler, balatalar, bujiler, triger setleri"
                fallbackTitle="Akcan Oto Yedek Parça"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 6 Part Categories Grid */}
      <section className="py-14 lg:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-10">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-semibold text-[#9E1B1B] tracking-wide">
              Stok &amp; Tedarik Grupları
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#141619]">
              Binek ve Hafif Ticari Araç Yedek Parça Gruplarımız
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PART_CATEGORIES.map((cat) => (
              <article
                key={cat.id}
                className="bg-white border border-[#E2E2DC] rounded-lg p-6 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs text-[#6E7480]">
                    <span className="font-mono font-semibold text-[#9E1B1B] tabular-nums">
                      {cat.index}
                    </span>
                    <span className="truncate max-w-[75%]">{cat.brandsCarried}</span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#141619]">
                    {cat.title}
                  </h3>
                  <p className="text-sm text-[#4B505B] leading-relaxed">
                    {cat.description}
                  </p>
                  <ul className="space-y-1.5 pt-2 border-t border-[#ECECE7]">
                    {cat.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-xs text-[#4B505B]"
                      >
                        <Check className="w-3.5 h-3.5 text-[#9E1B1B] shrink-0" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={getWhatsAppUrl(
                    `Merhaba Ramazan Bey, "${cat.title}" grubundan yedek parça fiyat bilgisi almak istiyorum.`,
                    true,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#141619] bg-[#F5F5F2] hover:bg-[#141619] hover:text-white border border-[#E2E2DC] rounded-md transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#128C7E]" aria-hidden="true" />
                  Stok &amp; Fiyat Sor
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive VIN / Part Inquiry Form */}
      <section className="py-14 bg-white border-t border-[#E2E2DC]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-5">
            <p className="text-xs font-semibold text-[#9E1B1B] tracking-wide">
              Şasi Numarası İle Doğru Eşleştirme
            </p>
            <h2 className="font-display text-2xl font-bold text-[#141619]">
              Yanlış Parça Riskini Ortadan Kaldırın
            </h2>
            <p className="text-sm text-[#4B505B] leading-relaxed">
              Aynı marka ve model araçlarda dahi üretim yılına ve motor koduna göre fren
              diski çapı veya filtre tipi değişebilir. Ruhsatınızdaki 17 haneli şasi
              numarası (VIN) ile kontrol yaparak %100 uyumlu parçayı hazırlıyoruz.
            </p>
            <div className="space-y-3 pt-2 text-xs text-[#4B505B]">
              <div className="flex items-start gap-2.5">
                <PackageCheck className="w-4 h-4 text-[#9E1B1B] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Atölyede montaj veya yalnızca parça satışı imkanı</span>
              </div>
              <div className="flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-[#9E1B1B] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Orijinal OEM ve garantili eşdeğer marka alternatifleri</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#F5F5F2] border border-[#E2E2DC] rounded-lg p-6 sm:p-8">
            <h3 className="font-display text-lg font-bold text-[#141619] mb-4">
              Hızlı Parça Stok &amp; Fiyat Sorgulama
            </h3>

            {preparedMsg ? (
              <div className="space-y-4">
                <pre className="p-4 bg-white border border-[#E2E2DC] rounded-md text-xs text-[#4B505B] whitespace-pre-wrap font-sans leading-relaxed">
                  {preparedMsg}
                </pre>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={getWhatsAppUrl(preparedMsg, true)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold text-white bg-[#141619] hover:bg-[#9E1B1B] rounded-md transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-[#25D366]" aria-hidden="true" />
                    Ramazan Akcan’a WhatsApp ile Gönder (0544 317 20 68)
                  </a>
                  <button
                    type="button"
                    onClick={() => setPreparedMsg(null)}
                    className="px-4 py-3 text-xs font-semibold text-[#141619] border border-[#D4D4CD] hover:bg-white rounded-md transition-colors"
                  >
                    Bilgileri Düzenle
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleInquiry} noValidate className="space-y-4">
                {error && (
                  <div
                    role="alert"
                    className="p-3 text-xs font-medium text-[#9E1B1B] bg-[#9E1B1B]/10 border border-[#9E1B1B]/25 rounded-md"
                  >
                    {error}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="part-vehicle"
                      className="block text-xs font-semibold text-[#141619]"
                    >
                      Araç Marka / Model / Yıl *
                    </label>
                    <input
                      id="part-vehicle"
                      type="text"
                      placeholder="Örn. Renault Megane 4 1.5 dCi 2019"
                      value={vehicleInfo}
                      onChange={(e) => setVehicleInfo(e.target.value)}
                      className="w-full min-h-[44px] px-3.5 py-2 text-sm bg-white border border-[#D4D4CD] rounded-md focus:outline-none focus:border-[#9E1B1B]"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label
                      htmlFor="part-vin"
                      className="block text-xs font-semibold text-[#141619]"
                    >
                      Şasi Numarası / VIN (Opsiyonel)
                    </label>
                    <input
                      id="part-vin"
                      type="text"
                      placeholder="Ruhsattaki 17 haneli kod"
                      value={vinCode}
                      onChange={(e) => setVinCode(e.target.value.toUpperCase())}
                      className="w-full min-h-[44px] px-3.5 py-2 text-sm font-mono bg-white border border-[#D4D4CD] rounded-md focus:outline-none focus:border-[#9E1B1B]"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="part-query"
                    className="block text-xs font-semibold text-[#141619]"
                  >
                    İhtiyacınız Olan Parça(lar) *
                  </label>
                  <textarea
                    id="part-query"
                    rows={3}
                    placeholder="Örn. Ön fren disk ve balata takımı, 5W-30 motor yağı ve filtre seti..."
                    value={partQuery}
                    onChange={(e) => setPartQuery(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D4D4CD] rounded-md focus:outline-none focus:border-[#9E1B1B]"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#9E1B1B] hover:bg-[#821414] rounded-md transition-colors"
                >
                  Parça Talebi Hazırla
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
