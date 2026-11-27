import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Laugh, Sparkles } from 'lucide-react';
import { INSIDE_JOKES } from '../data/storyData';
import { LotusDivider } from './LotusMotif';

export function InsideJokes() {
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});

  const toggleCard = (id: string) => {
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="inside-jokes"
      className="relative mx-auto w-full max-w-6xl px-4 py-10 sm:px-8 sm:py-14"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7 }}
        className="mx-auto max-w-2xl text-center"
      >
        <p className="text-xs font-semibold tracking-[0.24em] text-sky-300/85 uppercase">
          Our Little Inside Jokes 😂
        </p>
        <h2 className="font-serif-display mt-3 text-3xl font-semibold text-white sm:text-5xl">
          Things only we understand!
        </h2>
        <LotusDivider label="Tap Each Card" />
      </motion.div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {INSIDE_JOKES.map((card, idx) => {
          const isOpen = Boolean(revealedIds[card.id]);
          return (
            <motion.button
              key={card.id}
              type="button"
              onClick={() => toggleCard(card.id)}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.07 }}
              whileTap={{ scale: 0.98 }}
              className={`glass-blue group relative flex min-h-[210px] w-full cursor-pointer flex-col justify-between overflow-hidden rounded-3xl p-6 text-left transition-all duration-300 ${
                isOpen
                  ? 'border-sky-300/60 bg-sky-500/20 shadow-[0_15px_45px_-12px_rgba(56,189,248,0.5)]'
                  : 'hover:border-sky-300/45 hover:-translate-y-1'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="rounded-full border border-sky-200/25 bg-sky-400/15 px-3 py-1 text-[11px] font-semibold tracking-wider text-sky-200 uppercase">
                  {card.tag}
                </span>
                <Laugh className="h-5 w-5 text-sky-300/85 transition-transform group-hover:rotate-12" />
              </div>

              <AnimatePresence mode="wait">
                {!isOpen ? (
                  <motion.div
                    key="front"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    className="my-4"
                  >
                    <h3 className="font-serif-display text-3xl font-semibold text-white">
                      {card.title}
                    </h3>
                    <p className="mt-2 flex items-center gap-1.5 text-xs font-medium text-sky-300/80">
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>Tap to reveal</span>
                    </p>
                  </motion.div>
                ) : (
                  <motion.div
                    key="back"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    className="my-3"
                  >
                    <h3 className="font-handwriting text-2xl font-bold text-sky-200 sm:text-3xl">
                      {card.revealTitle}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-sky-50/90">
                      {card.message}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              <span className="text-[11px] text-sky-200/60">
                {isOpen ? 'Tap to hide' : 'Tap to open'}
              </span>
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}
