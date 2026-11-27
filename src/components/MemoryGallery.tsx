import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Grid,
  Heart,
  Layers,
  Maximize2,
  X,
} from 'lucide-react';
import { MEDIA_MANIFEST, type MediaImage } from '../generated/mediaManifest';
import { LotusDivider } from './LotusMotif';
import { SafeImage } from './SafeImage';
import { TiltCard } from './TiltCard';

type ViewMode = 'masonry' | 'polaroid';

export function MemoryGallery() {
  const images = MEDIA_MANIFEST.images;
  const [viewMode, setViewMode] = useState<ViewMode>('masonry');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const featuredPolaroids = useMemo(() => {
    const preferred = [
      'file_0000000041a071fabe65d493c4703667.png',
      'file_00000000e65c820883db744aa3fe4403.png',
      'IMG-20260726-WA0016.jpg',
      'IMG_20261106_115107.jpg',
    ];
    const picked: MediaImage[] = [];
    for (const name of preferred) {
      const found = images.find((img) => img.filename === name);
      if (found) picked.push(found);
    }
    return picked.length > 0 ? picked : images.slice(0, 4);
  }, [images]);

  const activePhoto = activeIndex !== null ? images[activeIndex] : null;

  const goNext = useCallback(() => {
    if (images.length === 0) return;
    setActiveIndex((prev) => (prev === null ? 0 : (prev + 1) % images.length));
  }, [images.length]);

  const goPrev = useCallback(() => {
    if (images.length === 0) return;
    setActiveIndex((prev) =>
      prev === null ? 0 : (prev - 1 + images.length) % images.length
    );
  }, [images.length]);

  const closeLightbox = useCallback(() => setActiveIndex(null), []);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft') goPrev();
    };
    window.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [activeIndex, closeLightbox, goNext, goPrev]);

  const openPhotoById = (id: string) => {
    const idx = images.findIndex((img) => img.id === id);
    if (idx !== -1) setActiveIndex(idx);
  };

  return (
    <section
      id="memories"
      className="relative mx-auto w-full max-w-7xl px-4 py-10 sm:px-8 sm:py-14"
    >
      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7 }}
        className="mx-auto max-w-2xl text-center"
      >
        <p className="text-xs font-semibold tracking-[0.24em] text-sky-300/85 uppercase">
          Our Little Memories
        </p>
        <h2 className="font-serif-display mt-3 text-3xl font-semibold text-white sm:text-5xl">
          Every frame, a piece of our story
        </h2>
        <LotusDivider label={`${images.length} Photographs`} />
        <p className="mt-2 text-sm text-sky-100/75 sm:text-base">
          Tap any photograph to open it in full screen. Swipe or use arrow keys to browse.
        </p>
      </motion.div>

      {/* Featured 3D Floating Polaroid Highlights */}
      {featuredPolaroids.length > 0 && (
        <div className="mt-10">
          <p className="mb-4 text-center text-xs font-medium tracking-[0.2em] text-sky-200/75 uppercase">
            Scrapbook Highlights
          </p>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
            {featuredPolaroids.map((photo, i) => {
              const tiltRotation = i % 2 === 0 ? '-rotate-2' : 'rotate-2';
              return (
                <motion.div
                  key={`highlight-${photo.id}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.6, delay: i * 0.08 }}
                >
                  <TiltCard maxTilt={8}>
                    <button
                      type="button"
                      onClick={() => openPhotoById(photo.id)}
                      className={`group block w-full cursor-pointer rounded-2xl border border-sky-100/30 bg-[#f0f7ff] p-2 pb-4 text-left shadow-[0_20px_40px_-15px_rgba(2,10,28,0.85)] transition duration-300 hover:rotate-0 ${tiltRotation}`}
                    >
                      <div className="aspect-[3/4] w-full overflow-hidden rounded-xl bg-slate-900">
                        <SafeImage
                          src={photo.thumbSrc}
                          alt={photo.label}
                          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      <div className="mt-2.5 flex items-center justify-between px-1">
                        <span className="font-handwriting text-lg font-semibold text-slate-800">
                          {photo.label}
                        </span>
                        <Heart className="h-3.5 w-3.5 text-sky-500" />
                      </div>
                    </button>
                  </TiltCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      )}

      {/* Layout Switcher */}
      <div className="mt-14 flex flex-wrap items-center justify-between gap-4">
        <div className="text-xs text-sky-200/75 sm:text-sm">
          Showing all <span className="font-semibold text-white">{images.length}</span>{' '}
          memories in chronological order
        </div>
        <div className="inline-flex rounded-full border border-sky-200/20 bg-slate-950/55 p-1 backdrop-blur-md">
          <button
            type="button"
            onClick={() => setViewMode('masonry')}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
              viewMode === 'masonry'
                ? 'bg-sky-500 text-white shadow'
                : 'text-sky-200/75 hover:text-white'
            }`}
          >
            <Layers className="h-3.5 w-3.5" />
            <span>Masonry</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('polaroid')}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
              viewMode === 'polaroid'
                ? 'bg-sky-500 text-white shadow'
                : 'text-sky-200/75 hover:text-white'
            }`}
          >
            <Grid className="h-3.5 w-3.5" />
            <span>Polaroid Wall</span>
          </button>
        </div>
      </div>

      {/* Main Gallery (Natural aspect ratios — never crops faces) */}
      {viewMode === 'masonry' ? (
        <div className="mt-6 columns-2 gap-3 sm:columns-3 sm:gap-5 lg:columns-4">
          {images.map((photo, idx) => {
            const isPolaroidAccent = idx % 5 === 0;
            return (
              <motion.div
                key={photo.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.45 }}
                className="mb-3 break-inside-avoid sm:mb-5"
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`group relative block w-full cursor-pointer overflow-hidden text-left transition-all duration-300 hover:-translate-y-1 ${
                    isPolaroidAccent
                      ? 'rounded-2xl border border-sky-100/30 bg-[#eef6ff] p-2 pb-3 shadow-xl'
                      : 'glass-blue rounded-2xl p-1.5 shadow-lg hover:border-sky-300/45'
                  }`}
                >
                  <div
                    className="relative w-full overflow-hidden rounded-xl bg-slate-900"
                    style={{ aspectRatio: `${photo.width} / ${photo.height}` }}
                  >
                    <SafeImage
                      src={photo.thumbSrc}
                      alt={`${photo.label}${photo.dateHint ? ` (${photo.dateHint})` : ''}`}
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    <span className="pointer-events-none absolute right-2.5 bottom-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-slate-950/65 text-sky-100 opacity-0 backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100">
                      <Maximize2 className="h-3.5 w-3.5" />
                    </span>
                  </div>
                  <div className="mt-2 flex items-center justify-between px-1.5">
                    <span
                      className={`text-xs font-medium ${
                        isPolaroidAccent ? 'font-handwriting text-base text-slate-800' : 'text-sky-100/85'
                      }`}
                    >
                      {photo.label}
                    </span>
                    {photo.dateHint && (
                      <span
                        className={`text-[10px] ${
                          isPolaroidAccent ? 'text-slate-500' : 'text-sky-300/70'
                        }`}
                      >
                        {photo.dateHint}
                      </span>
                    )}
                  </div>
                </button>
              </motion.div>
            );
          })}
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 sm:gap-6">
          {images.map((photo, idx) => (
            <motion.div
              key={`pol-${photo.id}`}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.4 }}
            >
              <TiltCard maxTilt={6}>
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`group block w-full cursor-pointer rounded-2xl border border-sky-100/30 bg-[#f2f8ff] p-2 pb-3.5 text-left shadow-xl transition hover:shadow-sky-500/20 ${
                    idx % 3 === 0 ? '-rotate-1' : idx % 3 === 1 ? 'rotate-1' : 'rotate-0'
                  } hover:rotate-0`}
                >
                  <div className="aspect-[4/5] w-full overflow-hidden rounded-xl bg-slate-900">
                    <SafeImage
                      src={photo.thumbSrc}
                      alt={photo.label}
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="mt-2.5 flex items-center justify-between px-1">
                    <span className="font-handwriting text-lg font-semibold text-slate-800">
                      {photo.label}
                    </span>
                    {photo.dateHint && (
                      <span className="text-[11px] font-medium text-slate-500">
                        {photo.dateHint}
                      </span>
                    )}
                  </div>
                </button>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      )}

      {/* Full-Screen Cinematic Lightbox */}
      <AnimatePresence>
        {activePhoto && activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeLightbox}
            onTouchStart={(e) => {
              touchStartX.current = e.changedTouches[0]?.clientX ?? null;
            }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null) return;
              const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
              const diff = endX - touchStartX.current;
              if (diff > 50) goPrev();
              else if (diff < -50) goNext();
              touchStartX.current = null;
            }}
            role="dialog"
            aria-modal="true"
            aria-label={`Viewing ${activePhoto.label}`}
            className="fixed inset-0 z-[80] flex flex-col items-center justify-center bg-slate-950/92 p-4 backdrop-blur-xl sm:p-8"
          >
            {/* Top bar */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="mb-3 flex w-full max-w-5xl items-center justify-between text-sky-100"
            >
              <div>
                <p className="font-serif-display text-xl font-semibold text-white sm:text-2xl">
                  {activePhoto.label}
                </p>
                <p className="text-xs text-sky-200/75">
                  {activeIndex + 1} of {images.length}
                  {activePhoto.dateHint ? ` • ${activePhoto.dateHint}` : ''}
                </p>
              </div>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close photo viewer"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-sky-200/25 bg-white/10 text-white transition hover:bg-sky-500/30"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Image container */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[78vh] w-full max-w-5xl items-center justify-center"
            >
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous photo"
                className="absolute left-1 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-sky-200/25 bg-slate-950/65 text-white backdrop-blur-md transition hover:bg-sky-500/40 sm:left-3"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>

              <motion.img
                key={activePhoto.id}
                src={activePhoto.src}
                alt={activePhoto.label}
                initial={{ opacity: 0.4, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25 }}
                className="max-h-[76vh] max-w-full rounded-2xl border border-sky-200/20 object-contain shadow-2xl"
              />

              <button
                type="button"
                onClick={goNext}
                aria-label="Next photo"
                className="absolute right-1 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-sky-200/25 bg-slate-950/65 text-white backdrop-blur-md transition hover:bg-sky-500/40 sm:right-3"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </div>

            <p className="mt-3 text-center text-xs text-sky-200/60">
              Swipe left/right on mobile or press ← / → and Esc on keyboard
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
