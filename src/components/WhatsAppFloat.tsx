import { MessageCircle } from 'lucide-react';
import { getWhatsAppUrl } from '../data/workshopData';

export function WhatsAppFloat() {
  return (
    <a
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp üzerinden Akcan Oto Tamir Özel Servis ile iletişime geçin"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#0E1014] hover:bg-[#191D24] border border-white/15 text-white shadow-xl shadow-black/25 transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
    >
      <MessageCircle className="w-5 h-5 text-[#25D366] shrink-0" aria-hidden="true" />
      <span className="text-xs sm:text-sm font-semibold whitespace-nowrap">
        WhatsApp Destek
      </span>
    </a>
  );
}
