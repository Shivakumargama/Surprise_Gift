import { useMemo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Laugh, Sparkles, Star } from 'lucide-react';
import { LotusDivider } from './LotusMotif';

export function KonajeKalluSection() {
  const reduceMotion = useReducedMotion();

  const fallingStars = useMemo(
    () =>
      Array.from({ length: 10 }, (_, i) => ({
        id: i,
        left: `${8 + i * 9}%`,
        delay: i * 0.45,
        duration: 3.4 + (i % 3) * 0.8,
        size: 14 + (i % 3) * 5,
      })),
    []
  );

  return (
    <section
      id="konaje-kallu"
      className="relative mx-auto w-full max-w-5xl px-4 py-10 sm:px-8 sm:py-14"
    >
      <motion.div
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.75 }}
        className="glass-blue relative overflow-hidden rounded-[2.2rem] p-6 sm:p-10 lg:p-12"
      >
        {/* Playful falling-star animation */}
        {!reduceMotion && (
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            {fallingStars.map((s) => (
              <motion.div
                key={s.id}
                style={{ left: s.left }}
                initial={{ y: -30, opacity: 0, rotate: 0 }}
                animate={{
                  y: ['-10%', '110%'],
                  opacity: [0, 0.75, 0.5, 0],
                  rotate: [0, 220],
                }}
                transition={{
                  duration: s.duration,
                  delay: s.delay,
                  repeat: Infinity,
                  ease: 'easeIn',
                }}
                className="absolute top-0 text-sky-200/70"
              >
                <Star style={{ width: s.size, height: s.size }} className="fill-sky-200/40" />
              </motion.div>
            ))}
          </div>
        )}

        <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12">
          {/* Scrapbook story card */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-300/30 bg-sky-400/15 px-4 py-1.5 text-xs font-semibold tracking-[0.18em] text-sky-200 uppercase">
              <Laugh className="h-3.5 w-3.5 text-sky-300" />
              <span>Konaje Kallu Adventure</span>
            </div>

            <motion.h2
              initial={{ opacity: 0, rotate: -1.5 }}
              whileInView={{ opacity: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="font-serif-display mt-4 text-3xl font-semibold text-white sm:text-5xl"
            >
              Operation: Gundamma&apos;s Balance 😂
            </motion.h2>

            <LotusDivider />

            <div className="mt-4 rounded-2xl border border-sky-200/20 bg-slate-950/45 p-5 sm:p-6">
              <p className="text-base leading-relaxed text-sky-50 sm:text-lg">
                “When we went to Konaje Kallu, you kept falling down. That became one of the
                funniest memories!”
              </p>
            </div>

            <p className="font-handwriting mt-5 flex items-center gap-2 text-2xl text-sky-200 sm:text-3xl">
              <Sparkles className="h-5 w-5 shrink-0 text-sky-300" />
              <span>Some memories never get old, especially when Gundamma is involved!</span>
            </p>
          </div>

          {/* Cute animated custom SVG character illustration */}
          <div className="flex justify-center lg:col-span-5">
            <div className="relative w-full max-w-[280px] rotate-1 rounded-3xl border border-sky-200/30 bg-gradient-to-b from-sky-900/50 to-slate-950/70 p-6 shadow-2xl">
              <div className="absolute -top-3 left-1/2 h-5 w-20 -translate-x-1/2 -rotate-2 rounded-sm bg-sky-200/30 backdrop-blur-sm" />
              <motion.svg
                viewBox="0 0 220 210"
                className="mx-auto h-48 w-48"
                animate={
                  reduceMotion
                    ? undefined
                    : {
                        rotate: [-4, 5, -3, 0],
                        y: [0, -5, 0],
                      }
                }
                transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
                aria-label="Playful balance meter illustration"
              >
                {/* Hill slope */}
                <path
                  d="M15 175 Q110 138 205 180 L205 200 L15 200 Z"
                  fill="url(#hillBlue)"
                  fillOpacity="0.6"
                />
                {/* Cute round mascot character giggling & wobbling */}
                <circle cx="110" cy="108" r="38" fill="#BAE6FD" />
                <circle cx="110" cy="108" r="34" fill="url(#charGrad)" />
                {/* Happy laughing eyes */}
                <path
                  d="M93 102 Q98 95 103 102"
                  stroke="#0F172A"
                  strokeWidth="3"
                  strokeLinecap="round"
                  fill="none"
                />
                <path
                  d="M117 102 Q122 95 127 102"
                  stroke="#0F172A"
                  strokeWidth="3"
                  strokeLinecap="round"
                  fill="none"
                />
                {/* Big cheerful smile */}
                <path
                  d="M98 114 Q110 127 122 114"
                  stroke="#0F172A"
                  strokeWidth="3"
                  strokeLinecap="round"
                  fill="#F8FAFC"
                />
                {/* Rosy cheeks */}
                <circle cx="88" cy="112" r="5" fill="#93C5FD" fillOpacity="0.8" />
                <circle cx="132" cy="112" r="5" fill="#93C5FD" fillOpacity="0.8" />
                {/* Waving arms for balance */}
                <path
                  d="M74 108 Q55 92 48 98"
                  stroke="#BAE6FD"
                  strokeWidth="6"
                  strokeLinecap="round"
                  fill="none"
                />
                <path
                  d="M146 108 Q165 90 172 98"
                  stroke="#BAE6FD"
                  strokeWidth="6"
                  strokeLinecap="round"
                  fill="none"
                />
                {/* Wobble lines */}
                <path
                  d="M52 72 Q60 64 68 72"
                  stroke="#7DD3FC"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  fill="none"
                />
                <path
                  d="M152 72 Q160 64 168 72"
                  stroke="#7DD3FC"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  fill="none"
                />
                <defs>
                  <linearGradient id="hillBlue" x1="110" y1="140" x2="110" y2="200" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#38BDF8" />
                    <stop offset="1" stopColor="#1E3A8A" />
                  </linearGradient>
                  <linearGradient id="charGrad" x1="110" y1="74" x2="110" y2="142" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#F0F9FF" />
                    <stop offset="1" stopColor="#7DD3FC" />
                  </linearGradient>
                </defs>
              </motion.svg>
              <div className="mt-2 rounded-xl border border-sky-200/20 bg-sky-500/10 px-3 py-2 text-center">
                <p className="text-xs font-semibold tracking-wider text-sky-200 uppercase">
                  Gravity Status
                </p>
                <p className="font-handwriting text-xl text-white">
                  10/10 Laughs • 0/10 Balance 😂
                </p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
