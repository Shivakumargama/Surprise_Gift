import { motion } from 'framer-motion';
import { Clock, Sun } from 'lucide-react';
import { pickImages } from '../utils/mediaHelpers';
import { LotusDivider, LotusMotif } from './LotusMotif';
import { SafeImage } from './SafeImage';

export function KoragajjaSection() {
  const templePhotos = pickImages(
    ['IMG_20260308_124049.jpg', 'IMG-20260308-WA0007.jpg', 'IMG-20260308-WA0008.jpg'],
    3
  );

  return (
    <section
      id="koragajja"
      className="relative mx-auto w-full max-w-6xl px-4 py-10 sm:px-8 sm:py-14"
    >
      <motion.div
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.85 }}
        className="relative overflow-hidden rounded-[2.2rem] border border-sky-100/25 bg-gradient-to-b from-sky-950/60 via-[#0b1f44]/75 to-slate-950/85 p-6 shadow-[0_25px_70px_-20px_rgba(56,189,248,0.28)] backdrop-blur-xl sm:p-10 lg:p-12"
      >
        {/* Soft peaceful white-blue ambient glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-sky-100/15 blur-[90px]"
        />

        <div className="relative z-10 mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-100/25 bg-white/10 px-4 py-1.5 text-xs font-medium tracking-[0.2em] text-sky-100 uppercase">
            <Sun className="h-3.5 w-3.5 text-sky-200" />
            <span>Koragajja Temple Memory</span>
          </div>

          <h2 className="font-serif-display mt-4 text-3xl font-semibold text-white sm:text-5xl">
            One unforgettable day ❤️
          </h2>

          <LotusDivider />

          <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-sky-200/20 bg-sky-400/10 px-4 py-2 text-sm text-sky-100">
            <Clock className="h-4 w-4 text-sky-200" />
            <span>
              When we went to Koragajja Temple, we spent around 6–7 hours together.
            </span>
          </div>

          <p className="font-serif-display mt-6 text-xl italic leading-relaxed text-sky-100/90 sm:text-2xl">
            “Some days become unforgettable not because of what happened, but because of the time we
            spent together.”
          </p>
        </div>

        {/* Actual verified photographs from the Koragajja Temple day */}
        <div className="relative z-10 mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {templePhotos.map((photo, idx) => (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: idx * 0.12 }}
              className={`overflow-hidden rounded-3xl border border-sky-100/20 bg-white/5 p-2.5 backdrop-blur-md ${
                idx === 0 ? 'sm:col-span-2 lg:col-span-1' : ''
              }`}
            >
              <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-slate-900">
                <SafeImage
                  src={photo.thumbSrc}
                  alt={`Koragajja Temple day memory ${idx + 1}`}
                  className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
              <div className="mt-2.5 flex items-center justify-between px-2 pb-1 text-xs text-sky-100/75">
                <span>Koragajja Temple Day</span>
                <LotusMotif size={18} glow={false} />
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
