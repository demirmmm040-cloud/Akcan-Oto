import { FormEvent, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { BUSINESS_INFO, getWhatsAppUrl } from '../data/workshopData';

interface FormState {
  name: string;
  phone: string;
  vehicle: string;
  serviceType: string;
  notes: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  phone: '',
  vehicle: '',
  serviceType: 'Periyodik Bakım & Yağ Değişimi',
  notes: '',
};

export function ContactPage() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [error, setError] = useState<string>('');
  const [submittedSummary, setSubmittedSummary] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanedPhone = form.phone.replace(/\s+/g, '');

    if (!form.name.trim()) {
      setError('Lütfen adınızı ve soyadınızı yazın.');
      return;
    }
    if (cleanedPhone.length < 10) {
      setError('Lütfen geçerli bir telefon numarası girin (ör. 0544 215 93 47).');
      return;
    }
    if (!form.vehicle.trim()) {
      setError('Lütfen araç marka ve model bilgisini girin.');
      return;
    }

    setError('');
    const summary = `Merhaba Akcan Oto Tamir Özel Servis,\nAd Soyad: ${form.name.trim()}\nTelefon: ${form.phone.trim()}\nAraç: ${form.vehicle.trim()}\nTalep Edilen İşlem: ${form.serviceType}\nNot: ${form.notes.trim() || 'Belirtilmedi'}`;
    setSubmittedSummary(summary);
  };

  return (
    <div className="bg-[#F5F5F2] min-h-screen">
      {/* Header */}
      <section className="bg-[#0E1014] text-white border-b border-white/10 py-12 lg:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-4">
          <p className="text-xs font-medium text-[#8E94A2]">
            Şehitkamil Sanayi · Gaziantep
          </p>
          <h1 className="font-display text-[clamp(2rem,3.6vw,3rem)] font-extrabold tracking-tight text-white">
            İletişim, Randevu &amp; Yol Tarifi
          </h1>
          <p className="text-base text-[#B4B8C2] max-w-2xl leading-relaxed">
            Telefon veya WhatsApp üzerinden doğrudan ustamıza ulaşabilir, yol tarifi
            alabilir ya da aşağıdaki formu doldurarak aracınız için hızlı servis kaydı
            oluşturabilirsiniz.
          </p>
        </div>
      </section>

      {/* Contact Info + Appointment Form */}
      <section className="py-12 lg:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-[#E2E2DC] rounded-lg p-6 space-y-5">
              <h2 className="font-display text-lg font-bold text-[#141619]">
                Atölye Adresi &amp; İletişim
              </h2>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#9E1B1B] mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#141619]">Adres</p>
                    <p className="text-[#4B505B] mt-0.5 leading-relaxed">
                      {BUSINESS_INFO.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#9E1B1B] mt-1 shrink-0" aria-hidden="true" />
                  <div className="space-y-2 w-full">
                    <p className="font-semibold text-[#141619]">Telefon Numaraları</p>
                    {BUSINESS_INFO.secondaryPhones.map((item) => (
                      <div
                        key={item.display}
                        className="flex items-center justify-between gap-2 text-xs sm:text-sm"
                      >
                        <span className="text-[#4B505B]">{item.label}</span>
                        <a
                          href={item.tel}
                          className="font-mono font-semibold text-[#141619] hover:text-[#9E1B1B] tabular-nums whitespace-nowrap"
                        >
                          {item.display}
                        </a>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#9E1B1B] mt-1 shrink-0" aria-hidden="true" />
                  <div className="space-y-1.5 w-full">
                    <p className="font-semibold text-[#141619]">Çalışma Saatleri</p>
                    {BUSINESS_INFO.schedule.map((row) => (
                      <div
                        key={row.day}
                        className="flex items-center justify-between gap-2 text-xs sm:text-sm"
                      >
                        <span className="text-[#4B505B]">{row.day}</span>
                        <span className="font-mono text-[#141619] tabular-nums">
                          {row.hours}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-[#ECECE7] flex flex-col gap-2.5">
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-semibold text-white bg-[#141619] hover:bg-[#9E1B1B] rounded-md transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#25D366]" aria-hidden="true" />
                  WhatsApp ile Hızlı İletişim
                </a>
                <a
                  href={BUSINESS_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-semibold text-[#141619] border border-[#D4D4CD] hover:bg-[#F5F5F2] rounded-md transition-colors"
                >
                  <ExternalLink className="w-4 h-4 text-[#9E1B1B]" aria-hidden="true" />
                  Google Haritalar’da Yol Tarifi Al
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Validated Lead Capture Form */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-[#E2E2DC] rounded-lg p-6 sm:p-8">
              <div className="space-y-1.5 mb-6">
                <h2 className="font-display text-xl font-bold text-[#141619]">
                  Hızlı Randevu &amp; Arıza Bildirim Formu
                </h2>
                <p className="text-sm text-[#4B505B]">
                  Aracınızın bilgilerini yazın, kaydınızı oluşturup tek tıkla WhatsApp’a
                  aktarın.
                </p>
              </div>

              {submittedSummary ? (
                <div className="p-6 bg-[#F5F5F2] border border-[#E2E2DC] rounded-lg space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-6 h-6 text-[#128C7E] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div className="space-y-1">
                      <h3 className="font-display text-lg font-bold text-[#141619]">
                        Randevu Talebiniz Hazırlandı
                      </h3>
                      <p className="text-sm text-[#4B505B]">
                        Bilgilerinizi doğrudan servis WhatsApp hattımıza ileterek anında
                        geri dönüş alabilirsiniz.
                      </p>
                    </div>
                  </div>

                  <pre className="p-4 bg-white border border-[#E2E2DC] rounded-md text-xs text-[#4B505B] whitespace-pre-wrap font-sans leading-relaxed">
                    {submittedSummary}
                  </pre>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <a
                      href={getWhatsAppUrl(submittedSummary)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold text-white bg-[#141619] hover:bg-[#9E1B1B] rounded-md transition-colors"
                    >
                      <MessageCircle className="w-4 h-4 text-[#25D366]" aria-hidden="true" />
                      WhatsApp ile Gönder ({BUSINESS_INFO.phoneDisplay})
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedSummary(null);
                        setForm(INITIAL_FORM);
                      }}
                      className="px-4 py-3 text-xs font-semibold text-[#141619] border border-[#D4D4CD] hover:bg-white rounded-md transition-colors"
                    >
                      Yeni Form Doldur
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  {error && (
                    <div
                      role="alert"
                      className="p-3.5 text-xs font-medium text-[#9E1B1B] bg-[#9E1B1B]/10 border border-[#9E1B1B]/25 rounded-md"
                    >
                      {error}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold text-[#141619]"
                      >
                        Ad Soyad *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        placeholder="Örn. Mehmet Yılmaz"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full min-h-[44px] px-3.5 py-2.5 text-sm text-[#141619] bg-white border border-[#D4D4CD] rounded-md focus:outline-none focus:border-[#9E1B1B]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs font-semibold text-[#141619]"
                      >
                        Telefon Numarası *
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        required
                        placeholder="05XX XXX XX XX"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="w-full min-h-[44px] px-3.5 py-2.5 text-sm text-[#141619] bg-white border border-[#D4D4CD] rounded-md focus:outline-none focus:border-[#9E1B1B] tabular-nums"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-vehicle"
                        className="block text-xs font-semibold text-[#141619]"
                      >
                        Araç Marka / Model / Yıl *
                      </label>
                      <input
                        id="contact-vehicle"
                        type="text"
                        required
                        placeholder="Örn. Fiat Egea 1.3 Multijet 2020"
                        value={form.vehicle}
                        onChange={(e) => setForm({ ...form, vehicle: e.target.value })}
                        className="w-full min-h-[44px] px-3.5 py-2.5 text-sm text-[#141619] bg-white border border-[#D4D4CD] rounded-md focus:outline-none focus:border-[#9E1B1B]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-service"
                        className="block text-xs font-semibold text-[#141619]"
                      >
                        İşlem Türü
                      </label>
                      <select
                        id="contact-service"
                        value={form.serviceType}
                        onChange={(e) =>
                          setForm({ ...form, serviceType: e.target.value })
                        }
                        className="w-full min-h-[44px] px-3.5 py-2.5 text-sm text-[#141619] bg-white border border-[#D4D4CD] rounded-md focus:outline-none focus:border-[#9E1B1B]"
                      >
                        <option>Periyodik Bakım & Yağ Değişimi</option>
                        <option>Bilgisayarlı Arıza Tespiti</option>
                        <option>Motor & Mekanik Tamir</option>
                        <option>Fren, Ön Takım & Süspansiyon</option>
                        <option>Yedek Parça Talebi</option>
                        <option>Muayene / Uzun Yol Kontrolü</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-notes"
                      className="block text-xs font-semibold text-[#141619]"
                    >
                      Şikayet veya Ek Bilgi
                    </label>
                    <textarea
                      id="contact-notes"
                      rows={4}
                      placeholder="Aracınızdaki arıza belirtisini, ses veya uyarı lambası bilgisini kısaca yazabilirsiniz..."
                      value={form.notes}
                      onChange={(e) => setForm({ ...form, notes: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm text-[#141619] bg-white border border-[#D4D4CD] rounded-md focus:outline-none focus:border-[#9E1B1B]"
                    />
                  </div>

                  <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#9E1B1B] hover:bg-[#821414] rounded-md transition-colors"
                    >
                      Randevu Özeti Oluştur
                    </button>
                    <span className="text-xs text-[#6E7480]">
                      Acil durumlar için: {BUSINESS_INFO.phoneDisplay}
                    </span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Embedded Map Section */}
      <section className="pb-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="bg-white border border-[#E2E2DC] rounded-lg overflow-hidden">
            <div className="px-6 py-4 border-b border-[#E2E2DC] flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-base font-bold text-[#141619]">
                  Harita Konumu · Şehitkamil Sanayi
                </h2>
                <p className="text-xs text-[#6E7480] mt-0.5">{BUSINESS_INFO.address}</p>
              </div>
              <a
                href={BUSINESS_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9E1B1B] hover:text-[#821414]"
              >
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                Haritada Aç
              </a>
            </div>
            <div className="aspect-[16/7] min-h-[300px] w-full bg-[#ECECE7]">
              <iframe
                title="Akcan Oto Tamir Özel Servis Konumu - Şehitkamil Gaziantep"
                src={BUSINESS_INFO.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full border-0"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
