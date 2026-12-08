import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, MessageCircle, X } from 'lucide-react';
import { ALL_ROUTES, PageKey, getWhatsAppUrl } from '../data/workshopData';

interface HeaderProps {
  currentPage: PageKey;
  onNavigate: (page: PageKey) => void;
}

type DropdownKey = 'servis' | 'kurumsal' | null;

export function Header({ currentPage, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<DropdownKey>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const handleLinkClick = (page: PageKey) => {
    setMobileOpen(false);
    setOpenDropdown(null);
    onNavigate(page);
  };

  const isServiceGroup =
    currentPage === 'services' ||
    currentPage === 'maintenance' ||
    currentPage === 'brands';
  const isCorporateGroup =
    currentPage === 'gallery' || currentPage === 'about' || currentPage === 'faq';

  return (
    <header className="sticky top-0 z-40 bg-[#FFFFFF]/95 backdrop-blur-md border-b border-[#E2E2DC]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="font-display text-lg font-extrabold tracking-tight text-[#141619] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9E1B1B]"
        >
          AKCAN OTO TAMİR
        </a>

        {/* Zone 2: 5 Concise single-line items with clean submenus */}
        <nav
          ref={navRef}
          aria-label="Ana Menü"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#4B505B]"
        >
          <a
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home');
            }}
            aria-current={currentPage === 'home' ? 'page' : undefined}
            className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 ${
              currentPage === 'home'
                ? 'text-[#141619] font-semibold'
                : 'hover:text-[#141619]'
            }`}
          >
            Ana Sayfa
            <span
              aria-hidden="true"
              className={`absolute left-0 right-0 -bottom-0.5 h-0.5 bg-[#9E1B1B] transition-transform duration-150 origin-left ${
                currentPage === 'home' ? 'scale-x-100' : 'scale-x-0'
              }`}
            />
          </a>

          {/* Dropdown 1: Servis & Bakım */}
          <div className="relative">
            <button
              type="button"
              aria-expanded={openDropdown === 'servis'}
              onClick={() =>
                setOpenDropdown((prev) => (prev === 'servis' ? null : 'servis'))
              }
              className={`inline-flex items-center gap-1 py-1 whitespace-nowrap shrink-0 transition-colors duration-150 ${
                isServiceGroup
                  ? 'text-[#141619] font-semibold'
                  : 'hover:text-[#141619]'
              }`}
            >
              <span>Servis &amp; Bakım</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  openDropdown === 'servis' ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            {openDropdown === 'servis' && (
              <div className="absolute left-0 top-full mt-2 w-56 bg-white border border-[#E2E2DC] rounded-lg shadow-lg py-1.5 z-50">
                <button
                  type="button"
                  onClick={() => handleLinkClick('services')}
                  className={`w-full text-left px-4 py-2.5 text-sm transition-colors ${
                    currentPage === 'services'
                      ? 'bg-[#F5F5F2] text-[#9E1B1B] font-semibold'
                      : 'text-[#141619] hover:bg-[#F5F5F2]'
                  }`}
                >
                  Hizmetlerimiz
                </button>
                <button
                  type="button"
                  onClick={() => handleLinkClick('maintenance')}
                  className={`w-full text-left px-4 py-2.5 text-sm transition-colors ${
                    currentPage === 'maintenance'
                      ? 'bg-[#F5F5F2] text-[#9E1B1B] font-semibold'
                      : 'text-[#141619] hover:bg-[#F5F5F2]'
                  }`}
                >
                  Bakım Planlayıcı
                </button>
                <button
                  type="button"
                  onClick={() => handleLinkClick('brands')}
                  className={`w-full text-left px-4 py-2.5 text-sm transition-colors ${
                    currentPage === 'brands'
                      ? 'bg-[#F5F5F2] text-[#9E1B1B] font-semibold'
                      : 'text-[#141619] hover:bg-[#F5F5F2]'
                  }`}
                >
                  Uzmanlık Markaları
                </button>
              </div>
            )}
          </div>

          <a
            href="#/yedek-parca"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('parts');
            }}
            aria-current={currentPage === 'parts' ? 'page' : undefined}
            className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 ${
              currentPage === 'parts'
                ? 'text-[#141619] font-semibold'
                : 'hover:text-[#141619]'
            }`}
          >
            Yedek Parça
            <span
              aria-hidden="true"
              className={`absolute left-0 right-0 -bottom-0.5 h-0.5 bg-[#9E1B1B] transition-transform duration-150 origin-left ${
                currentPage === 'parts' ? 'scale-x-100' : 'scale-x-0'
              }`}
            />
          </a>

          {/* Dropdown 2: Atölye & Kurumsal */}
          <div className="relative">
            <button
              type="button"
              aria-expanded={openDropdown === 'kurumsal'}
              onClick={() =>
                setOpenDropdown((prev) => (prev === 'kurumsal' ? null : 'kurumsal'))
              }
              className={`inline-flex items-center gap-1 py-1 whitespace-nowrap shrink-0 transition-colors duration-150 ${
                isCorporateGroup
                  ? 'text-[#141619] font-semibold'
                  : 'hover:text-[#141619]'
              }`}
            >
              <span>Atölye &amp; Bilgi</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  openDropdown === 'kurumsal' ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            {openDropdown === 'kurumsal' && (
              <div className="absolute left-0 top-full mt-2 w-56 bg-white border border-[#E2E2DC] rounded-lg shadow-lg py-1.5 z-50">
                <button
                  type="button"
                  onClick={() => handleLinkClick('gallery')}
                  className={`w-full text-left px-4 py-2.5 text-sm transition-colors ${
                    currentPage === 'gallery'
                      ? 'bg-[#F5F5F2] text-[#9E1B1B] font-semibold'
                      : 'text-[#141619] hover:bg-[#F5F5F2]'
                  }`}
                >
                  Atölye &amp; Galeri
                </button>
                <button
                  type="button"
                  onClick={() => handleLinkClick('about')}
                  className={`w-full text-left px-4 py-2.5 text-sm transition-colors ${
                    currentPage === 'about'
                      ? 'bg-[#F5F5F2] text-[#9E1B1B] font-semibold'
                      : 'text-[#141619] hover:bg-[#F5F5F2]'
                  }`}
                >
                  Hakkımızda
                </button>
                <button
                  type="button"
                  onClick={() => handleLinkClick('faq')}
                  className={`w-full text-left px-4 py-2.5 text-sm transition-colors ${
                    currentPage === 'faq'
                      ? 'bg-[#F5F5F2] text-[#9E1B1B] font-semibold'
                      : 'text-[#141619] hover:bg-[#F5F5F2]'
                  }`}
                >
                  Sıkça Sorulanlar
                </button>
              </div>
            )}
          </div>

          <a
            href="#/iletisim"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('contact');
            }}
            aria-current={currentPage === 'contact' ? 'page' : undefined}
            className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 ${
              currentPage === 'contact'
                ? 'text-[#141619] font-semibold'
                : 'hover:text-[#141619]'
            }`}
          >
            İletişim
            <span
              aria-hidden="true"
              className={`absolute left-0 right-0 -bottom-0.5 h-0.5 bg-[#9E1B1B] transition-transform duration-150 origin-left ${
                currentPage === 'contact' ? 'scale-x-100' : 'scale-x-0'
              }`}
            />
          </a>
        </nav>

        {/* Zone 3: 1 Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#141619] hover:bg-[#9E1B1B] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E1B1B]"
          >
            <MessageCircle className="w-4 h-4 text-[#25D366]" aria-hidden="true" />
            WhatsApp Randevu
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Menüyü kapat' : 'Menüyü aç'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-[#E2E2DC] text-[#141619] hover:bg-[#F5F5F2] transition-colors"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer listing all 9 pages cleanly */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#E2E2DC] bg-white px-4 py-4 space-y-1 max-h-[80vh] overflow-y-auto">
          <nav aria-label="Mobil Menü" className="grid grid-cols-1 gap-1">
            {ALL_ROUTES.map((item) => {
              const isActive = currentPage === item.key;
              return (
                <a
                  key={item.key}
                  href={item.hash}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.key);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex items-center min-h-[44px] px-3 rounded-md text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#F5F5F2] text-[#9E1B1B] font-semibold'
                      : 'text-[#141619] hover:bg-[#F5F5F2]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
          <div className="pt-3 border-t border-[#E2E2DC]">
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full min-h-[44px] px-4 py-2.5 text-sm font-semibold text-white bg-[#141619] hover:bg-[#9E1B1B] rounded-md transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#25D366]" aria-hidden="true" />
              WhatsApp Randevu Al
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
