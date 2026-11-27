import { motion } from 'framer-motion';
import { Check, RotateCcw, Sparkles } from 'lucide-react';
import { FINAL_PROMISES } from '../data/storyData';
import { pickImage } from '../utils/mediaHelpers';
import { LotusDivider, LotusMotif } from './LotusMotif';
import { SafeImage } from './SafeImage';
import { TiltCard } from './TiltCard';

interface FinalPromiseProps {
  onReplayOpening: () => void;
}

export function FinalPromise({ onReplayOpening }: FinalPromiseProps) {
  const closingPhoto = pickImage('file_00000000e65c820883db744aa3fe4403.png', 2);

  return (
    <section
      id="promise"
      className="relative mx-auto w-full max-w-6xl px-4 py-10 sm:px-8 sm:py-14"
    >
      <motion.div
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8 }}
        className="glass-blue relative overflow-hidden rounded-[2.4rem] p-6 sm:p-10 lg:p-14"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-sky-400/20 blur-[100px]"
        />

        <div className="relative z-10 grid items-center gap-10 lg:grid-cols-12">
          {/* Promises Column */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-300/30 bg-sky-400/15 px-4 py-1.5 text-xs font-semibold tracking-[0.2em] text-sky-200 uppercase">
              <Sparkles className="h-3.5 w-3.5 text-sky-300" />
              <span>A Promise For The Future</span>
            </div>

            <h2 className="font-serif-display mt-4 text-3xl font-semibold text-white sm:text-5xl">
              Until We Create Many More Memories...
            </h2>

            <p className="mt-4 text-base leading-relaxed text-sky-100/85 sm:text-lg">
              From our first-semester eraser story to our countless college memories, I&apos;m
              grateful for every little moment.
            </p>

            <div className="mt-7 space-y-3">
              {FINAL_PROMISES.map((promise, idx) => (
                <motion.div
                  key={promise}
                  initial={{ opacity: 0, x: -18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.5, delay: idx * 0.14 }}
                  className="flex items-center gap-3.5 rounded-2xl border border-sky-200/20 bg-slate-950/40 px-4 py-3.5"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-sky-400/20 text-sky-200">
                    <Check className="h-4 w-4" />
                  </span>
                  <span className="text-sm font-medium text-sky-50 sm:text-base">{promise}</span>
                </motion.div>
              ))}
            </div>

            <LotusDivider />

            <p className="text-base leading-relaxed text-sky-100/90 sm:text-lg">
              No matter where life takes us, I hope we never stop creating beautiful memories.
            </p>

            <p className="font-serif-display mt-3 text-2xl font-semibold text-sky-200 sm:text-3xl">
              Forever a special part of my story, Gundamma. ❤️
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onReplayOpening}
                className="inline-flex items-center gap-2 rounded-full border border-sky-200/35 bg-sky-500/20 px-6 py-3 text-xs font-semibold tracking-[0.16em] text-sky-100 uppercase transition hover:bg-sky-500/35"
              >
                <RotateCcw className="h-4 w-4" />
                <span>Replay From Opening</span>
              </button>
              <div className="flex items-center gap-2 text-xs text-sky-200/70">
                <LotusMotif size={24} glow={false} />
                <span>Made with genuine care for Shilpa</span>
              </div>
            </div>
          </div>

          {/* Closing Photograph */}
          <div className="flex justify-center lg:col-span-5">
            {closingPhoto && (
              <TiltCard className="w-full max-w-[330px]" maxTilt={6}>
                <div className="rounded-[2rem] border border-sky-200/30 bg-[#eef6ff] p-3 pb-5 shadow-2xl">
                  <div className="aspect-[3/4] overflow-hidden rounded-[1.4rem] bg-slate-900">
                    <SafeImage
                      src={closingPhoto.src}
                      alt="Forever a special memory with Gundamma"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <div className="mt-3 flex items-center justify-between px-2">
                    <span className="font-handwriting text-2xl font-bold text-slate-800">
                      Always Your Kempya &amp; Jagalaganta 💙
                    </span>
                    <LotusMotif size={24} glow={false} />
                  </div>
                </div>
              </TiltCard>
            )}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
