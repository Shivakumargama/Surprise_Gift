import { motion } from 'framer-motion';
import { TIMELINE_STEPS } from '../data/storyData';
import { pickImage } from '../utils/mediaHelpers';
import { LotusDivider } from './LotusMotif';
import { SafeImage } from './SafeImage';

export function FriendshipTimeline() {
  return (
    <section
      id="story"
      className="relative mx-auto w-full max-w-5xl px-4 py-10 sm:px-8 sm:py-14"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7 }}
        className="mx-auto max-w-2xl text-center"
      >
        <p className="text-xs font-semibold tracking-[0.24em] text-sky-300/85 uppercase">
          How It All Started
        </p>
        <h2 className="font-serif-display mt-3 text-3xl font-semibold text-white sm:text-5xl">
          Every beautiful story starts with a small moment...
        </h2>
        <LotusDivider label="Our Beginning" />
      </motion.div>

      <div className="relative mt-14">
        {/* Vertical glowing timeline spine */}
        <motion.div
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          style={{ originY: 0 }}
          aria-hidden="true"
          className="absolute top-0 bottom-0 left-5 w-px bg-gradient-to-b from-sky-300/80 via-blue-400/50 to-indigo-400/20 md:left-1/2 md:-translate-x-1/2"
        />

        <div className="space-y-12 md:space-y-16">
          {TIMELINE_STEPS.map((step, idx) => {
            const photo = pickImage(step.preferredFilename, idx + 2);
            const isEven = idx % 2 === 0;

            return (
              <motion.div
                key={step.stepNumber}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="relative flex flex-col gap-6 pl-14 md:grid md:grid-cols-2 md:items-center md:gap-12 md:pl-0"
              >
                {/* Glowing timeline node */}
                <div
                  aria-hidden="true"
                  className="absolute top-4 left-5 flex h-6 w-6 -translate-x-1/2 items-center justify-center rounded-full border border-sky-200/80 bg-[#081b3b] shadow-[0_0_18px_rgba(125,211,252,0.85)] md:top-1/2 md:left-1/2 md:-translate-y-1/2"
                >
                  <span className="h-2 w-2 rounded-full bg-sky-200" />
                </div>

                {/* Story card */}
                <div className={isEven ? 'md:pr-8 md:text-right' : 'md:order-2 md:pl-8 md:text-left'}>
                  <div className="glass-blue rounded-3xl p-6 sm:p-7">
                    <span className="inline-block rounded-full border border-sky-300/30 bg-sky-400/15 px-3 py-1 text-xs font-semibold tracking-[0.2em] text-sky-200">
                      CHAPTER {step.stepNumber}
                    </span>
                    <h3 className="font-serif-display mt-3 text-2xl font-semibold text-white sm:text-3xl">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-sky-100/85 sm:text-base">
                      {step.description}
                    </p>
                  </div>
                </div>

                {/* Accompanying real photo */}
                <div className={isEven ? 'md:pl-8' : 'md:order-1 md:pr-8'}>
                  {photo && (
                    <div className="glass-blue-light mx-auto max-w-[320px] overflow-hidden rounded-3xl p-2.5">
                      <div
                        className={`overflow-hidden rounded-2xl bg-slate-900 ${
                          photo.orientation === 'landscape' ? 'aspect-[16/10]' : 'aspect-[4/5]'
                        }`}
                      >
                        <SafeImage
                          src={photo.thumbSrc}
                          alt={step.title}
                          className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                        />
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
