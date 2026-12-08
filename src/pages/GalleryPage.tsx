import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, MessageCircle, X } from 'lucide-react';
import { GALLERY_PHOTOS, GalleryPhoto, getWhatsAppUrl } from '../data/workshopData';
import { ResilientImage } from '../components/ResilientImage';

type GalleryFilter = 'Tümü' | 'Atölye' | 'Servis Çalışması';

export function GalleryPage() {
  const [filter, setFilter] = useState<GalleryFilter>('Tümü');
  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);

  const filteredPhotos =
    filter === 'Tümü'
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((photo) => photo.category === filter);

  const activePhoto: GalleryPhoto | null =
    activePhotoIndex !== null ? filteredPhotos[activePhotoIndex] ?? null : null;

  useEffect(() => {
    if (activePhotoIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActivePhotoIndex(null);
      } else if (e.key === 'ArrowRight') {
        setActivePhotoIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredPhotos.length,
        );
      } else if (e.key === 'ArrowLeft') {
        setActivePhotoIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredPhotos.length) % filteredPhotos.length,
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activePhotoIndex, filteredPhotos.length]);

  const handleFilterChange = (nextFilter: GalleryFilter) => {
    setFilter(nextFilter);
    setActivePhotoIndex(null);
  };

  return (
    <div className="bg-[#F5F5F2] min-h-screen">
      {/* Header */}
      <section className="bg-[#0E1014] text-white border-b border-white/10 py-12 lg:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-4">
          <p className="text-xs font-medium text-[#8E94A2]">
            Şehitkamil Sanayi · 60189. Cd. No:22
          </p>
          <h1 className="font-display text-[clamp(2rem,3.6vw,3rem)] font-extrabold tracking-tight text-white">
            Atölye &amp; Servis Galerisi
          </h1>
          <p className="text-base text-[#B4B8C2] max-w-2xl leading-relaxed">
            Gaziantep Şehitkamil’deki servisimizden gerçek atölye kareleri ile uygulanan
            bakım, arıza tespiti ve yedek parça işlemlerimizi yakından inceleyin.
          </p>
        </div>
      </section>

      {/* Filter & Grid */}
      <section className="py-12 lg:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2 p-1.5 bg-white border border-[#E2E2DC] rounded-lg">
              {(['Tümü', 'Atölye', 'Servis Çalışması'] as GalleryFilter[]).map((tab) => {
                const isActive = filter === tab;
                const count =
                  tab === 'Tümü'
                    ? GALLERY_PHOTOS.length
                    : GALLERY_PHOTOS.filter((p) => p.category === tab).length;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => handleFilterChange(tab)}
                    className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap tabular-nums ${
                      isActive
                        ? 'bg-[#9E1B1B] text-white'
                        : 'text-[#4B505B] hover:text-[#141619] hover:bg-[#F5F5F2]'
                    }`}
                  >
                    {tab} ({count})
                  </button>
                );
              })}
            </div>

            <a
              href={getWhatsAppUrl('Merhaba, atölyeniz ve servisiniz hakkında bilgi almak istiyorum.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#141619] hover:bg-[#9E1B1B] rounded-md transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 text-[#25D366]" aria-hidden="true" />
              WhatsApp ile Fotoğraf Gönder
            </a>
          </div>

          {/* Photo Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPhotos.map((photo, index) => (
              <div
                key={photo.id}
                className="group bg-white border border-[#E2E2DC] rounded-lg overflow-hidden flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => setActivePhotoIndex(index)}
                  aria-label={`${photo.title} fotoğrafını büyüt`}
                  className="relative aspect-[4/3] w-full overflow-hidden bg-[#ECECE7] text-left focus-visible:outline-2 focus-visible:outline-[#9E1B1B]"
                >
                  <ResilientImage
                    src={photo.src}
                    alt={photo.alt}
                    fallbackTitle={photo.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-end justify-end p-4">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-white">
                      <Expand className="w-3.5 h-3.5" aria-hidden="true" />
                      Büyüt
                    </span>
                  </div>
                </button>
                <div className="p-5 space-y-1.5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#6E7480]">
                      <span>{photo.isRealWorkshop ? 'Gerçek Atölye Fotoğrafı' : 'Servis Uygulaması'}</span>
                      <span aria-hidden="true">·</span>
                      <span>{photo.category}</span>
                    </div>
                    <h2 className="font-display text-base font-bold text-[#141619] mt-1">
                      {photo.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-[#4B505B] mt-1.5 leading-relaxed">
                      {photo.caption}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {activePhoto && activePhotoIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 sm:p-8"
          onClick={() => setActivePhotoIndex(null)}
        >
          <div
            className="relative max-w-5xl w-full bg-[#0E1014] border border-white/15 rounded-xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10">
              <div className="min-w-0 pr-4">
                <p className="font-display text-sm sm:text-base font-bold text-white truncate">
                  {activePhoto.title}
                </p>
                <p className="text-xs text-[#8E94A2] truncate">{activePhoto.caption}</p>
              </div>
              <button
                type="button"
                onClick={() => setActivePhotoIndex(null)}
                aria-label="Görseli kapat"
                className="w-10 h-10 rounded-md flex items-center justify-center text-[#B4B8C2] hover:text-white hover:bg-white/10 transition-colors shrink-0"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative bg-black flex items-center justify-center max-h-[70vh]">
              <ResilientImage
                src={activePhoto.src}
                alt={activePhoto.alt}
                fallbackTitle={activePhoto.title}
                className="max-h-[70vh] w-auto object-contain"
              />

              <button
                type="button"
                onClick={() =>
                  setActivePhotoIndex(
                    (activePhotoIndex - 1 + filteredPhotos.length) % filteredPhotos.length,
                  )
                }
                aria-label="Önceki fotoğraf"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/75 hover:bg-black text-white flex items-center justify-center transition-colors"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() =>
                  setActivePhotoIndex((activePhotoIndex + 1) % filteredPhotos.length)
                }
                aria-label="Sonraki fotoğraf"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/75 hover:bg-black text-white flex items-center justify-center transition-colors"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="px-5 py-3.5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-[#8E94A2] tabular-nums">
                {activePhotoIndex + 1} / {filteredPhotos.length}
              </span>
              <a
                href={getWhatsAppUrl(`Merhaba, "${activePhoto.title}" hakkında bilgi almak istiyorum.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#161920] border border-white/15 hover:border-[#25D366]/60 rounded-md transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" aria-hidden="true" />
                Bu İşlem Hakkında WhatsApp’tan Sor
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
