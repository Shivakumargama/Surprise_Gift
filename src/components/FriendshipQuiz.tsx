import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Sparkles, Star } from 'lucide-react';
import { QUIZ_DATA } from '../data/storyData';
import { LotusMotif } from './LotusMotif';

interface FriendshipQuizProps {
  onContinue: () => void;
  onJumpToSection?: (sectionId: string) => void;
}

export function FriendshipQuiz({ onContinue, onJumpToSection }: FriendshipQuizProps) {
  const [selected, setSelected] = useState<'A' | 'B' | 'C' | 'D' | null>(null);
  const isCorrect = selected === QUIZ_DATA.correctOption;

  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -24 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center px-4 py-16 sm:px-6"
    >
      {/* Quick navigation pill if revisiting */}
      {onJumpToSection && (
        <div className="mb-6 flex items-center gap-2 sm:absolute sm:top-6 sm:right-6 sm:mb-0">
          <button
            type="button"
            onClick={() => onJumpToSection('memories')}
            className="rounded-full border border-sky-200/20 bg-slate-950/45 px-3.5 py-1.5 text-xs font-medium text-sky-100/80 backdrop-blur-md transition hover:border-sky-300/50 hover:text-white"
          >
            Jump to Memories
          </button>
          <button
            type="button"
            onClick={() => onJumpToSection('letter')}
            className="rounded-full border border-sky-200/20 bg-slate-950/45 px-3.5 py-1.5 text-xs font-medium text-sky-100/80 backdrop-blur-md transition hover:border-sky-300/50 hover:text-white"
          >
            Jump to Letter
          </button>
        </div>
      )}

      <div className="glass-blue relative w-full max-w-2xl overflow-hidden rounded-[2rem] p-6 sm:p-10">
        {/* Celebration floating stars when correct */}
        <AnimatePresence>
          {isCorrect && (
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
              {Array.from({ length: 14 }, (_, i) => (
                <motion.div
                  key={`star-${i}`}
                  initial={{
                    opacity: 0,
                    scale: 0.4,
                    x: `${(i * 7 + 8) % 90}%`,
                    y: '85%',
                  }}
                  animate={{
                    opacity: [0, 1, 0],
                    scale: [0.5, 1.2, 0.7],
                    y: ['85%', `${10 + (i % 4) * 15}%`],
                    rotate: [0, i % 2 === 0 ? 140 : -140],
                  }}
                  transition={{ duration: 2.2, delay: i * 0.08, ease: 'easeOut' }}
                  className="absolute text-sky-200"
                >
                  <Star className="h-4 w-4 fill-sky-200/80 text-sky-100" />
                </motion.div>
              ))}
            </div>
          )}
        </AnimatePresence>

        <div className="relative z-10 flex flex-col items-center text-center">
          <LotusMotif size={44} />

          <h2 className="font-serif-display mt-3 text-3xl font-semibold text-white sm:text-4xl">
            {QUIZ_DATA.heading}
          </h2>
          <p className="mt-2 max-w-md text-sm text-sky-100/80 sm:text-base">
            {QUIZ_DATA.subtitle}
          </p>

          <div className="mt-7 w-full rounded-2xl border border-sky-200/20 bg-slate-950/35 p-5 text-left sm:p-6">
            <p className="text-xs font-semibold tracking-[0.18em] text-sky-300/90 uppercase">
              Memory Check
            </p>
            <h3 className="font-serif-display mt-1.5 text-2xl font-medium text-sky-50 sm:text-3xl">
              {QUIZ_DATA.question}
            </h3>

            <div className="mt-5 grid gap-3">
              {QUIZ_DATA.options.map((opt) => {
                const isThisSelected = selected === opt.id;
                const isThisCorrect = opt.id === QUIZ_DATA.correctOption;

                let stateClasses =
                  'border-sky-200/20 bg-sky-950/40 text-sky-50 hover:border-sky-300/60 hover:bg-sky-900/50';

                if (selected !== null) {
                  if (isThisCorrect) {
                    stateClasses =
                      'border-sky-300 bg-sky-500/25 text-white shadow-[0_0_25px_-5px_rgba(56,189,248,0.55)]';
                  } else if (isThisSelected) {
                    stateClasses =
                      'border-indigo-300/60 bg-indigo-500/20 text-sky-100';
                  } else {
                    stateClasses =
                      'border-sky-200/10 bg-slate-950/30 text-sky-200/50';
                  }
                }

                return (
                  <motion.button
                    key={opt.id}
                    type="button"
                    whileTap={selected === null ? { scale: 0.985 } : undefined}
                    onClick={() => {
                      if (selected === null) setSelected(opt.id);
                    }}
                    disabled={selected !== null}
                    className={`flex w-full items-center justify-between gap-3 rounded-xl border px-4 py-3.5 text-left text-sm transition-all duration-300 sm:px-5 sm:py-4 sm:text-base ${stateClasses} ${
                      selected === null ? 'cursor-pointer' : 'cursor-default'
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-sky-200/35 bg-sky-400/15 text-xs font-bold text-sky-100">
                        {opt.id}
                      </span>
                      <span>{opt.text}</span>
                    </div>
                    {selected !== null && isThisCorrect && (
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-sky-300" />
                    )}
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Feedback + complete story reveal */}
          <AnimatePresence mode="wait">
            {selected !== null && (
              <motion.div
                key={selected}
                initial={{ opacity: 0, y: 14, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.45 }}
                className="mt-6 w-full rounded-2xl border border-sky-300/30 bg-gradient-to-br from-sky-500/15 via-blue-500/10 to-indigo-500/15 p-5 text-left sm:p-6"
              >
                <div className="flex items-center gap-2 text-sm font-semibold text-sky-200">
                  <Sparkles className="h-4 w-4 text-sky-300" />
                  <span>
                    {isCorrect
                      ? 'Yes!! You remembered it right, Gundamma! 🌟'
                      : QUIZ_DATA.funnyWrongResponses[selected]}
                  </span>
                </div>

                <div className="mt-3 rounded-xl border border-sky-200/15 bg-slate-950/40 p-4">
                  <p className="text-[11px] font-semibold tracking-[0.18em] text-sky-300/80 uppercase">
                    Correct Answer — Option A
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-sky-50 sm:text-base">
                    “{QUIZ_DATA.storyReveal}”
                  </p>
                </div>

                <div className="mt-6 flex justify-center">
                  <button
                    type="button"
                    onClick={onContinue}
                    className="group inline-flex items-center gap-2.5 rounded-full border border-sky-200/45 bg-gradient-to-r from-sky-500 to-blue-600 px-7 py-3.5 text-sm font-semibold tracking-wider text-white shadow-[0_10px_30px_-5px_rgba(56,189,248,0.65)] transition hover:scale-[1.03] hover:shadow-[0_14px_38px_-4px_rgba(125,211,252,0.85)] active:scale-[0.98]"
                  >
                    <span>SHOW ME OUR STORY ❤️</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.section>
  );
}
