import React, { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import {
  BUSINESS_INFO,
  GALLERY_ITEMS,
  GalleryFilter,
  GalleryItem,
  buildWhatsAppUrl,
} from '../data/decorData';
import { InstagramIcon, RoyalOrnamentDivider, WhatsAppIcon } from './RoyalMotifs';
import { SafeImage } from './SafeImage';

interface GallerySectionProps {
  onSelectServiceForBooking: (serviceName: string) => void;
}

const GALLERY_FILTERS: { id: GalleryFilter; label: string }[] = [
  { id: 'all', label: 'All Work' },
  { id: 'haldi-mehndi', label: 'Haldi & Mehndi' },
  { id: 'birthday-anniversary', label: 'Birthday & Anniversary' },
  { id: 'wedding-stage', label: 'Wedding & Stage' },
  { id: 'entrances-pyro', label: 'Welcome, Balloons & Pyro' },
];

export function GallerySection({ onSelectServiceForBooking }: GallerySectionProps) {
  const [activeFilter, setActiveFilter] = useState<GalleryFilter>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleItems =
    activeFilter === 'all'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.filter === activeFilter);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((curr) =>
      curr === null ? null : (curr - 1 + visibleItems.length) % visibleItems.length
    );
  }, [visibleItems.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((curr) => (curr === null ? null : (curr + 1) % visibleItems.length));
  }, [visibleItems.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const activeItem: GalleryItem | null =
    lightboxIndex !== null && visibleItems[lightboxIndex] ? visibleItems[lightboxIndex] : null;

  const handleBookSimilar = (item: GalleryItem) => {
    onSelectServiceForBooking(item.serviceType);
    closeLightbox();
    const el = document.getElementById('booking');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="gallery" className="bg-[#F3ECE0] text-[#16130F] py-20 sm:py-24 border-t border-[#9B7222]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Row with Instagram Link */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium tracking-wide text-[#9B7222]">
              Real Setups &amp; Event Portfolio
            </p>
            <h2
              className="font-display font-semibold text-[#16130F] mt-2 [text-wrap:balance]"
              style={{ fontSize: 'clamp(2rem, 3.6vw, 3rem)' }}
            >
              Our Work &amp; Photo Gallery
            </h2>
            <RoyalOrnamentDivider className="!justify-start my-4" />
            <p className="text-sm sm:text-base text-[#4A4237] leading-relaxed">
              Natural, realistic decoration setups crafted for homes, community halls, and marriage
              gardens across Indore — from Haldi marigold boards and Mehndi drapes to birthday
              balloons, romantic anniversary rooms, and flower rangolis.
            </p>
          </div>

          <a
            href={BUSINESS_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 self-start lg:self-end px-5 py-3 text-xs sm:text-sm font-semibold bg-[#0A0908] text-[#FAF6EE] hover:text-[#E4C275] border border-[#C99A3E]/40 rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9B7222]"
          >
            <InstagramIcon className="w-4 h-4 text-[#E4C275] shrink-0" />
            <span>{BUSINESS_INFO.instagramHandle}</span>
          </a>
        </div>

        {/* Gallery Filter Bar */}
        <div className="mt-10 flex flex-wrap items-center gap-1.5 p-1.5 bg-[#E8DEC9] border border-[#9B7222]/20 rounded-lg w-fit max-w-full">
          {GALLERY_FILTERS.map((filter) => {
            const isActive = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                onClick={() => {
                  setActiveFilter(filter.id);
                  setLightboxIndex(null);
                }}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9B7222] ${
                  isActive
                    ? 'bg-[#0A0908] text-[#E4C275]'
                    : 'text-[#3F372C] hover:text-[#16130F] hover:bg-[#FAF6EE]/60'
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        {/* Instagram-Style Photo Grid */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {visibleItems.map((item, idx) => {
            const isSpotlight = activeFilter === 'all' && item.featured;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className={`group relative text-left overflow-hidden rounded-xl border border-[#9B7222]/25 bg-[#14120E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9B7222] ${
                  isSpotlight ? 'sm:col-span-2 lg:col-span-2 aspect-[16/10]' : 'aspect-[4/3]'
                }`}
              >
                <SafeImage
                  src={item.image}
                  alt={item.imageAlt}
                  title={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                />

                {/* Measured Gradient Scrim for Legible Caption */}
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#0A0908]/90 via-[#0A0908]/25 to-transparent opacity-80 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-200"
                  aria-hidden="true"
                />

                {/* Top-Right Expand Cue */}
                <span
                  className="absolute top-3.5 right-3.5 w-9 h-9 rounded-md bg-[#0A0908]/75 border border-[#C99A3E]/40 text-[#E4C275] inline-flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                  aria-hidden="true"
                >
                  <Expand className="w-4 h-4" />
                </span>

                {/* Bottom Overlay Metadata */}
                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 translate-y-0 sm:translate-y-2 sm:group-hover:translate-y-0 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-all duration-200">
                  <div className="flex items-center gap-2 text-xs text-[#E4C275]">
                    <span>{item.serviceType}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.location}</span>
                  </div>
                  <h3 className="font-display text-lg sm:text-xl font-semibold text-[#FAF6EE] mt-0.5 leading-snug">
                    {item.title}
                  </h3>
                </div>
              </button>
            );
          })}
        </div>

        {/* Bottom Instagram Prompt */}
        <div className="mt-10 pt-8 border-t border-[#9B7222]/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-sm text-[#4A4237]">
            See our latest event reels and daily setup updates on Instagram.
          </p>
          <a
            href={BUSINESS_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#7B5B1B] hover:text-[#16130F] transition-colors whitespace-nowrap"
          >
            <InstagramIcon className="w-4 h-4 shrink-0" />
            <span>View Full Portfolio on Instagram</span>
          </a>
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 bg-[#0A0908]/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={closeLightbox}
        >
          <div
            className="relative max-w-4xl w-full bg-[#14120E] border border-[#C99A3E]/35 rounded-xl overflow-hidden text-[#FAF6EE]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close photo preview"
              className="absolute top-3 right-3 z-20 w-10 h-10 rounded-md bg-[#0A0908]/85 border border-[#C99A3E]/40 text-[#FAF6EE] hover:text-[#E4C275] inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E4C275]"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Image Viewport */}
            <div className="relative aspect-[16/10] bg-[#0A0908]">
              <SafeImage
                src={activeItem.image}
                alt={activeItem.imageAlt}
                title={activeItem.title}
                className="w-full h-full object-contain"
              />

              {visibleItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous photo"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-md bg-[#0A0908]/80 border border-[#C99A3E]/35 text-[#FAF6EE] hover:text-[#E4C275] inline-flex items-center justify-center transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next photo"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-md bg-[#0A0908]/80 border border-[#C99A3E]/35 text-[#FAF6EE] hover:text-[#E4C275] inline-flex items-center justify-center transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            {/* Lightbox Details & Actions */}
            <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#C99A3E]/20">
              <div>
                <div className="flex items-center gap-2 text-xs text-[#E4C275]">
                  <span>{activeItem.serviceType}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeItem.location}</span>
                </div>
                <h3 className="font-display text-2xl font-semibold text-[#FAF6EE] mt-1">
                  {activeItem.title}
                </h3>
                <p className="text-sm text-[#FAF6EE]/80 mt-1">{activeItem.caption}</p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <a
                  href={buildWhatsAppUrl(
                    `Hello Darbari Decoration! I saw "${activeItem.title}" (${activeItem.serviceType}) in your gallery and would like to book a similar setup in Indore.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold bg-[#C99A3E] text-[#0A0908] hover:bg-[#E4C275] rounded-md transition-colors whitespace-nowrap"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>Enquire Similar</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleBookSimilar(activeItem)}
                  className="inline-flex items-center px-4 py-2.5 text-xs sm:text-sm font-medium border border-[#C99A3E]/45 text-[#FAF6EE] hover:border-[#E4C275] hover:text-[#E4C275] rounded-md transition-colors whitespace-nowrap"
                >
                  Book This Style
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
