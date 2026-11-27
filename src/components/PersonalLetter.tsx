import { useState } from 'react';
import { motion } from 'framer-motion';
import { Feather, RotateCcw } from 'lucide-react';
import { PERSONAL_LETTER_PARAGRAPHS } from '../data/storyData';
import { LotusDivider, LotusMotif } from './LotusMotif';

export function PersonalLetter() {
  const [revealKey, setRevealKey] = useState(0);

  const handleReadAgain = () => {
    setRevealKey((prev) => prev + 1);
    const el = document.getElementById('letter');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="letter"
      className="relative mx-auto w-full max-w-4xl px-4 py-10 sm:px-8 sm:py-14"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7 }}
        className="mx-auto max-w-2xl text-center"
      >
        <p className="text-xs font-semibold tracking-[0.24em] text-sky-300/85 uppercase">
          From Your Kempya &amp; Jagalaganta ❤️
        </p>
        <h2 className="font-serif-display mt-3 text-3xl font-semibold text-white sm:text-5xl">
          A Letter for My Gundamma
        </h2>
        <LotusDivider label="From The Heart" />
      </motion.div>

      {/* Elegant Blue-Tinted Paper Letter */}
      <motion.article
        key={revealKey}
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.8 }}
        className="letter-paper relative mt-10 overflow-hidden rounded-[2rem] px-6 py-10 text-slate-800 sm:px-12 sm:py-14"
      >
        {/* Subtle decorative lotus watermark */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-6 right-6 opacity-25"
        >
          <LotusMotif size={64} glow={false} />
        </div>

        <div className="mb-6 flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-sky-700/80 uppercase">
          <Feather className="h-4 w-4 text-sky-600" />
          <span>From Kempya (Jagalaganta) — For Shilpa</span>
        </div>

        <div className="space-y-5">
          {PERSONAL_LETTER_PARAGRAPHS.map((paragraph, idx) => {
            const isSalutation = idx === 0;
            const isSignature = idx >= PERSONAL_LETTER_PARAGRAPHS.length - 2;
            const isHighlightPromise = paragraph === 'One promise I want to make:';

            return (
              <motion.p
                key={`${revealKey}-${idx}`}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{
                  duration: 0.55,
                  delay: Math.min(idx * 0.05, 0.4),
                }}
                className={`font-handwriting leading-[1.6] ${
                  isSalutation
                    ? 'text-3xl font-bold text-sky-900 sm:text-4xl'
                    : isSignature
                      ? 'text-2xl font-bold text-sky-900 sm:text-3xl'
                      : isHighlightPromise
                        ? 'pt-2 text-2xl font-bold text-blue-800 sm:text-3xl'
                        : 'text-[1.45rem] font-medium text-slate-800 sm:text-[1.68rem]'
                }`}
              >
                {paragraph}
              </motion.p>
            );
          })}
        </div>

        <div className="mt-10 flex justify-center border-t border-sky-200/80 pt-8">
          <button
            type="button"
            onClick={handleReadAgain}
            className="inline-flex items-center gap-2.5 rounded-full border border-sky-500/35 bg-sky-600 px-7 py-3 text-xs font-semibold tracking-[0.18em] text-white uppercase shadow-lg transition hover:bg-sky-700 active:scale-[0.98]"
          >
            <RotateCcw className="h-4 w-4" />
            <span>READ IT AGAIN</span>
          </button>
        </div>
      </motion.article>
    </section>
  );
}
