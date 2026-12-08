/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { WhatsAppFloat } from './components/WhatsAppFloat';
import { ALL_ROUTES, PageKey } from './data/workshopData';
import { AboutPage } from './pages/AboutPage';
import { BrandsPage } from './pages/BrandsPage';
import { ContactPage } from './pages/ContactPage';
import { FaqPage } from './pages/FaqPage';
import { GalleryPage } from './pages/GalleryPage';
import { HomePage } from './pages/HomePage';
import { MaintenanceGuidePage } from './pages/MaintenanceGuidePage';
import { ServicesPage } from './pages/ServicesPage';
import { SparePartsPage } from './pages/SparePartsPage';

function getPageFromHash(): PageKey {
  const currentHash = window.location.hash || '#/';
  const matched = ALL_ROUTES.find((item) => item.hash === currentHash);
  return matched ? matched.key : 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageKey>(() => getPageFromHash());

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPage(getPageFromHash());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (page: PageKey) => {
    const target = ALL_ROUTES.find((item) => item.key === page);
    if (target && window.location.hash !== target.hash) {
      window.location.hash = target.hash;
    }
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F5F2] text-[#141619]">
      <Header currentPage={currentPage} onNavigate={handleNavigate} />

      <main className="flex-1">
        {currentPage === 'home' && <HomePage onNavigate={handleNavigate} />}
        {currentPage === 'services' && <ServicesPage />}
        {currentPage === 'maintenance' && <MaintenanceGuidePage />}
        {currentPage === 'brands' && <BrandsPage />}
        {currentPage === 'parts' && <SparePartsPage />}
        {currentPage === 'gallery' && <GalleryPage />}
        {currentPage === 'about' && <AboutPage onNavigate={handleNavigate} />}
        {currentPage === 'faq' && <FaqPage onNavigate={handleNavigate} />}
        {currentPage === 'contact' && <ContactPage />}
      </main>

      <Footer onNavigate={handleNavigate} />
      <WhatsAppFloat />
    </div>
  );
}
