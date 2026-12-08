import { useState } from 'react';
import { ArrowRight, ChevronDown, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_INFO, FAQ_ITEMS, PageKey, getWhatsAppUrl } from '../data/workshopData';

interface FaqPageProps {
  onNavigate: (page: PageKey) => void;
}

export function FaqPage({ onNavigate }: FaqPageProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="bg-[#F5F5F2] min-h-screen">
      {/* Header */}
      <section className="bg-[#0E1014] text-white border-b border-white/10 py-12 lg:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-4">
          <p className="text-xs font-medium text-[#8E94A2]">
            Merak Edilenler · Servis Süreci &amp; Yedek Parça
          </p>
          <h1 className="font-display text-[clamp(2rem,3.6vw,3rem)] font-extrabold tracking-tight text-white">
            Sıkça Sorulan Sorular
          </h1>
          <p className="text-base text-[#B4B8C2] max-w-2xl leading-relaxed">
            Randevu, yedek parça temini, bilgisayarlı arıza tespiti ve fiyatlandırma
            süreçlerimiz hakkında en sık sorulan soruların yanıtlarını aşağıda
            bulabilirsiniz.
          </p>
        </div>
      </section>

      {/* Accordion + Direct Contact Sidebar */}
      <section className="py-12 lg:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.q}
                  className="bg-white border border-[#E2E2DC] rounded-lg overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-[#FAF9F6] transition-colors"
                  >
                    <span className="font-display text-base font-bold text-[#141619]">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#6E7480] shrink-0 transition-transform duration-150 ${
                        isOpen ? 'rotate-180 text-[#9E1B1B]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 pt-1 text-sm text-[#4B505B] leading-relaxed border-t border-[#ECECE7]">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <aside className="lg:col-span-4 bg-[#0E1014] text-white border border-white/10 rounded-lg p-6 space-y-5">
            <h2 className="font-display text-lg font-bold text-white">
              Farklı Bir Sorunuz Mu Var?
            </h2>
            <p className="text-sm text-[#B4B8C2] leading-relaxed">
              Aracınızdaki arıza belirtisini veya yaptırmak istediğiniz işlemi doğrudan
              WhatsApp üzerinden yazabilir ya da telefonla ustamıza ulaşabilirsiniz.
            </p>
            <div className="space-y-3 pt-1">
              <a
                href={getWhatsAppUrl('Merhaba, aracımla ilgili bir soru sormak istiyorum.')}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full px-4 py-3 text-xs font-semibold text-white bg-[#161920] border border-white/15 hover:border-[#25D366]/60 rounded-md transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366]" aria-hidden="true" />
                WhatsApp’tan Soru Sor
              </a>
              <a
                href={BUSINESS_INFO.phoneTel}
                className="flex items-center justify-center gap-2 w-full px-4 py-3 text-xs font-mono font-semibold text-white bg-[#9E1B1B] hover:bg-[#821414] rounded-md transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                {BUSINESS_INFO.phoneDisplay}
              </a>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="flex items-center justify-center gap-2 w-full px-4 py-3 text-xs font-semibold text-[#D0D4DD] hover:text-white border border-white/15 rounded-md transition-colors"
              >
                İletişim Formuna Git
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
