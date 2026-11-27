import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Gift, Heart, LockOpen, Sparkles, Star } from 'lucide-react';
import { pickImages } from '../utils/mediaHelpers';
import { LotusDivider, LotusMotif } from './LotusMotif';
import { SafeImage } from './SafeImage';

export function SurpriseGift() {
  const reduceMotion = useReducedMotion();
  const [isOpened, setIsOpened] = useState(false);
  const [secretRevealed, setSecretRevealed] = useState(false);

  const surprisePhotos = pickImages(
    [
      'IMG-20261122-WA0015.jpg',
      'IMG-20260726-WA0016.jpg',
      'file_00000000e65c820883db744aa3fe4403.png',
    ],
    3
  );

  return (
    <section
      id="surprise"
      className="relative mx-auto w-full max-w-5xl px-4 py-10 sm:px-8 sm:py-14"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75 }}
        className="glass-blue relative overflow-hidden rounded-[2.2rem] p-6 text-center sm:p-10 lg:p-12"
      >
        {/* Burst particles when gift is opened */}
        <AnimatePresence>
          {isOpened && !reduceMotion && (
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
              {Array.from({ length: 18 }, (_, i) => {
                const angle = (i / 18) * Math.PI * 2;
                const dist = 120 + (i % 4) * 55;
                return (
                  <motion.div
                    key={`burst-${i}`}
                    initial={{ x: '50%', y: '35%', scale: 0.3, opacity: 1 }}
                    animate={{
                      x: `calc(50% + ${Math.cos(angle) * dist}px)`,
                      y: `calc(35% + ${Math.sin(angle) * dist}px)`,
                      scale: [0.4, 1.2, 0.7],
                      opacity: [1, 0.9, 0],
                      rotate: [0, i % 2 === 0 ? 180 : -180],
                    }}
                    transition={{ duration: 1.8, ease: 'easeOut' }}
                    className="absolute text-sky-200"
                  >
                    {i % 2 === 0 ? (
                      <Star className="h-4 w-4 fill-sky-200 text-sky-100" />
                    ) : (
                      <LotusMotif size={20} glow={false} />
                    )}
                  </motion.div>
                );
              })}
            </div>
          )}
        </AnimatePresence>

        <div className="relative z-10 flex flex-col items-center">
          <p className="text-xs font-semibold tracking-[0.24em] text-sky-300/85 uppercase">
            A Little Surprise For You 🎁
          </p>
          <h2 className="font-serif-display mt-3 text-3xl font-semibold text-white sm:text-5xl">
            Gundamma, there is something waiting for you...
          </h2>
          <LotusDivider />

          {/* Interactive 3D Gift Box */}
          <div className="my-8 flex flex-col items-center">
            <motion.button
              type="button"
              onClick={() => setIsOpened(true)}
              whileHover={!isOpened ? { scale: 1.05, y: -4 } : undefined}
              whileTap={!isOpened ? { scale: 0.96 } : undefined}
              aria-label="Open your surprise gift box"
              className="group relative flex h-44 w-44 cursor-pointer flex-col items-center justify-end focus:outline-none sm:h-48 sm:w-48"
              style={{ perspective: 900 }}
            >
              {/* Soft blue glow under box */}
              <div className="absolute bottom-2 h-10 w-36 rounded-full bg-sky-400/35 blur-xl transition-all group-hover:bg-sky-300/50" />

              {/* Gift Lid */}
              <motion.div
                animate={
                  isOpened
                    ? { y: -46, x: 18, rotateZ: 24, rotateX: -20, opacity: 0.92 }
                    : reduceMotion
                      ? undefined
                      : { y: [0, -5, 0] }
                }
                transition={
                  isOpened
                    ? { duration: 0.7, ease: [0.22, 1, 0.36, 1] }
                    : { duration: 2.6, repeat: Infinity, ease: 'easeInOut' }
                }
                className="relative z-20 flex h-11 w-40 items-center justify-center rounded-xl border border-sky-100/50 bg-gradient-to-r from-sky-400 via-blue-500 to-indigo-500 shadow-xl"
              >
                {/* Ribbon bow */}
                <div className="absolute -top-4 flex items-center justify-center gap-0.5">
                  <span className="h-5 w-6 -rotate-12 rounded-full border-2 border-sky-100 bg-sky-200/30" />
                  <span className="h-3.5 w-3.5 rounded-full bg-white shadow" />
                  <span className="h-5 w-6 rotate-12 rounded-full border-2 border-sky-100 bg-sky-200/30" />
                </div>
                <div className="h-full w-6 bg-white/80" />
              </motion.div>

              {/* Gift Base */}
              <div className="relative z-10 flex h-28 w-36 items-center justify-center overflow-hidden rounded-b-2xl rounded-t-md border border-sky-200/40 bg-gradient-to-br from-sky-500 via-blue-600 to-indigo-700 shadow-2xl">
                <div className="absolute inset-y-0 w-6 bg-white/75" />
                <div className="absolute inset-x-0 h-5 bg-white/30" />
                {isOpened ? (
                  <Sparkles className="relative z-10 h-8 w-8 text-white drop-shadow" />
                ) : (
                  <Gift className="relative z-10 h-8 w-8 text-sky-950/80" />
                )}
              </div>
            </motion.button>

            {!isOpened && (
              <button
                type="button"
                onClick={() => setIsOpened(true)}
                className="mt-6 inline-flex items-center gap-2.5 rounded-full border border-sky-200/45 bg-gradient-to-r from-sky-500 to-blue-600 px-7 py-3.5 text-sm font-semibold tracking-wider text-white shadow-[0_12px_32px_-6px_rgba(56,189,248,0.65)] transition hover:scale-[1.03] active:scale-[0.98]"
              >
                <span>OPEN YOUR SURPRISE 🎁</span>
              </button>
            )}
          </div>

          {/* Revealed Surprise Content */}
          <AnimatePresence>
            {isOpened && (
              <motion.div
                initial={{ opacity: 0, y: 24, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="mt-2 w-full space-y-8 text-left"
              >
                {/* Personal Surprise Note */}
                <div className="rounded-3xl border border-sky-200/25 bg-slate-950/45 p-6 text-center sm:p-8">
                  <p className="font-handwriting text-2xl text-sky-200 sm:text-3xl">
                    “A Little Piece of My Heart, Forever — Gundamma”
                  </p>
                  <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-sky-100/85 sm:text-base">
                    Every photo here holds a moment I never want to lose — from celebrations and
                    smiling candid frames to tiny keepsakes from your Kempya &amp; Jagalaganta that
                    remind me how lucky I am to have you in my life.
                  </p>
                </div>

                {/* Surprise Photo Reveal Grid */}
                <div className="grid gap-5 sm:grid-cols-3">
                  {surprisePhotos.map((photo, i) => (
                    <motion.div
                      key={photo.id}
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.15 + i * 0.12 }}
                      className="overflow-hidden rounded-3xl border border-sky-200/25 bg-[#eef6ff] p-2.5 pb-4 shadow-xl"
                    >
                      <div className="aspect-[3/4] overflow-hidden rounded-2xl bg-slate-900">
                        <SafeImage
                          src={photo.thumbSrc}
                          alt={`Surprise keepsake ${i + 1}`}
                          className="h-full w-full object-cover object-top"
                        />
                      </div>
                      <div className="mt-2.5 flex items-center justify-between px-1">
                        <span className="font-handwriting text-lg font-semibold text-slate-800">
                          {i === 0 ? 'Gundamma Keepsake' : `Surprise #${i + 1}`}
                        </span>
                        <Heart className="h-4 w-4 text-sky-500" />
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Secret Message Interaction */}
                <div className="flex flex-col items-center">
                  <button
                    type="button"
                    onClick={() => setSecretRevealed((prev) => !prev)}
                    className="inline-flex items-center gap-2 rounded-full border border-sky-300/35 bg-sky-500/20 px-6 py-3 text-sm font-medium text-sky-100 transition hover:bg-sky-500/35"
                  >
                    <LockOpen className="h-4 w-4 text-sky-200" />
                    <span>
                      {secretRevealed
                        ? 'Hide Secret Note'
                        : 'Tap to Unlock Secret Message ✨'}
                    </span>
                  </button>

                  <AnimatePresence>
                    {secretRevealed && (
                      <motion.div
                        initial={{ opacity: 0, y: 12, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.35 }}
                        className="mt-4 max-w-xl rounded-2xl border border-sky-200/30 bg-gradient-to-br from-sky-500/20 to-indigo-500/20 p-5 text-center"
                      >
                        <p className="font-handwriting text-2xl text-white sm:text-3xl">
                          No matter how busy life gets, one look at your smile still makes any rough
                          day feel lighter. Keep shining, Gundamma! 💙
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </section>
  );
}
