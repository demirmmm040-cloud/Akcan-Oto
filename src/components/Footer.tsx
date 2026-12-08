import { MapPin, Phone, Clock, MessageCircle, ExternalLink } from 'lucide-react';
import { BUSINESS_INFO, PageKey, getWhatsAppUrl } from '../data/workshopData';

interface FooterProps {
  onNavigate: (page: PageKey) => void;
}

const SERVICE_LINKS: { key: PageKey; label: string }[] = [
  { key: 'services', label: 'Servis & Bakım Hizmetleri' },
  { key: 'maintenance', label: 'Kilometre Bakım Planlayıcı' },
  { key: 'brands', label: 'Uzmanlık Markaları' },
  { key: 'parts', label: 'Akcan Oto Yedek Parça' },
];

const INFO_LINKS: { key: PageKey; label: string }[] = [
  { key: 'gallery', label: 'Atölye & Galeri' },
  { key: 'about', label: 'Hakkımızda' },
  { key: 'faq', label: 'Sıkça Sorulan Sorular' },
  { key: 'contact', label: 'İletişim & Yol Tarifi' },
];

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#0E1014] text-[#B4B8C2] border-t border-white/10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand & Summary */}
          <div className="md:col-span-4 space-y-4">
            <p className="font-display text-lg font-bold tracking-tight text-white">
              {BUSINESS_INFO.name}
            </p>
            <p className="text-sm text-[#8E94A2] leading-relaxed">
              “{BUSINESS_INFO.slogan}” Gaziantep Şehitkamil Sanayi’de binek ve hafif ticari
              araçlar için bilgisayarlı arıza tespiti, mekanik bakım ve yedek parça çözümleri.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#161920] border border-white/15 hover:border-[#25D366]/60 rounded-md transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366]" aria-hidden="true" />
                WhatsApp ile Yazın
              </a>
              <a
                href={BUSINESS_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#E2E4EA] border border-white/15 hover:border-white/35 hover:text-white rounded-md transition-colors whitespace-nowrap"
              >
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                Yol Tarifi Al
              </a>
            </div>
          </div>

          {/* Service Pages */}
          <div className="md:col-span-2 space-y-3">
            <p className="text-xs font-semibold text-[#848A96]">Servis &amp; Teknik</p>
            <ul className="space-y-2.5">
              {SERVICE_LINKS.map((item) => (
                <li key={item.key}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.key)}
                    className="text-sm text-[#C7CBD4] hover:text-white transition-colors text-left"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Corporate Pages */}
          <div className="md:col-span-2 space-y-3">
            <p className="text-xs font-semibold text-[#848A96]">Kurumsal</p>
            <ul className="space-y-2.5">
              {INFO_LINKS.map((item) => (
                <li key={item.key}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.key)}
                    className="text-sm text-[#C7CBD4] hover:text-white transition-colors text-left"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Address */}
          <div className="md:col-span-4 space-y-3.5 text-sm">
            <p className="text-xs font-semibold text-[#848A96]">Atölye Bilgileri</p>
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-[#C53030] mt-0.5 shrink-0" aria-hidden="true" />
              <p className="text-[#C7CBD4] leading-relaxed">{BUSINESS_INFO.address}</p>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-[#C53030] shrink-0" aria-hidden="true" />
              <a
                href={BUSINESS_INFO.phoneTel}
                className="font-mono tabular-nums text-white hover:text-[#E55353] transition-colors"
              >
                {BUSINESS_INFO.phoneDisplay}
              </a>
            </div>
            <div className="flex items-center gap-3">
              <Clock className="w-4 h-4 text-[#C53030] shrink-0" aria-hidden="true" />
              <span className="text-[#C7CBD4]">{BUSINESS_INFO.hoursSummary}</span>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#6E7480]">
          <p>
            © {new Date().getFullYear()} {BUSINESS_INFO.name}. Tüm hakları saklıdır.
          </p>
          <p className="tabular-nums">
            Google Puanı: {BUSINESS_INFO.rating} / 5 ({BUSINESS_INFO.reviewCount} Değerlendirme) ·{' '}
            {BUSINESS_INFO.district}
          </p>
        </div>
      </div>
    </footer>
  );
}
