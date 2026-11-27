import { useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Sparkles, Volume2 } from 'lucide-react';
import { pickImage } from '../utils/mediaHelpers';
import { LotusMotif } from './LotusMotif';
import { SafeImage } from './SafeImage';

interface OpeningScreenProps {
  onEnter: () => void;
  onJumpToSection?: (sectionId: string) => void;
}

export function OpeningScreen({ onEnter, onJumpToSection }: OpeningScreenProps) {
  const reduceMotion = useReducedMotion();
  const [isLeaving, setIsLeaving] = useState(false);
  const heroPhoto = pickImage('IMG_20260425_230215.jpg', 0);

  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 500], [0, 60]);

  const handleEnterClick = () => {
    if (isLeaving) return;
    setIsLeaving(true);
    setTimeout(() => {
      onEnter();
    }, 520);
  };

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: isLeaving ? 0 : 1, scale: isLeaving ? 1.03 : 1 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden px-4 py-12 sm:px-8"
    >
      {/* Full-screen cinematic photograph backdrop with soft blue atmospheric grading */}
      {heroPhoto && (
        <motion.div
          style={reduceMotion ? undefined : { y: bgY }}
          initial={{ scale: 1.08, opacity: 0 }}
          animate={{ scale: 1.0, opacity: 0.42 }}
          transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute inset-0 z-0"
        >
          <SafeImage
            src={heroPhoto.src}
            alt="Gundamma and her best friend"
            loading="eager"
            className="h-full w-full object-cover object-top filter saturate-[0.9] brightness-[0.82]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#040b18]/85 via-[#071631]/65 to-[#040b18]/95" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.18)_0%,rgba(6,16,36,0.75)_70%)]" />
        </motion.div>
      )}

      {/* Optional quick shortcut for revisiting users */}
      {onJumpToSection && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.6, duration: 0.6 }}
          className="relative z-20 mb-6 flex flex-wrap items-center justify-center gap-2 self-center sm:absolute sm:top-6 sm:right-6 sm:mb-0"
        >
          <button
            type="button"
            onClick={() => onJumpToSection('memories')}
            className="rounded-full border border-sky-200/20 bg-slate-950/45 px-3.5 py-1.5 text-xs font-medium text-sky-100/80 backdrop-blur-md transition hover:border-sky-300/50 hover:text-white"
          >
            Memories
          </button>
          <button
            type="button"
            onClick={() => onJumpToSection('letter')}
            className="rounded-full border border-sky-200/20 bg-slate-950/45 px-3.5 py-1.5 text-xs font-medium text-sky-100/80 backdrop-blur-md transition hover:border-sky-300/50 hover:text-white"
          >
            Letter
          </button>
        </motion.div>
      )}

      {/* Central glassmorphic storybook card + framed portrait */}
      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center gap-8 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
        {/* Text column */}
        <div className="flex max-w-xl flex-col items-center text-center lg:items-start lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-sky-300/25 bg-sky-400/10 px-4 py-1.5 text-xs font-medium tracking-[0.2em] text-sky-200 uppercase backdrop-blur-md"
          >
            <LotusMotif size={20} glow={false} />
            <span>For Shilpa</span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.45 }}
            className="font-handwriting text-2xl text-sky-200/95 sm:text-3xl"
          >
            A little world, made just for you...
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.7 }}
            className="font-serif-display mt-3 bg-gradient-to-r from-white via-sky-100 to-sky-300 bg-clip-text text-4xl font-semibold tracking-tight text-transparent sm:text-6xl lg:text-7xl"
          >
            Hey, Gundamma! ❤️
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.0 }}
            className="mt-5 max-w-lg text-base leading-relaxed text-sky-100/85 sm:text-lg"
          >
            Some people enter our lives unexpectedly and become unforgettable parts of our story.
            This little world is for one such person.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 1.25 }}
            className="mt-8 flex flex-col items-center gap-3 sm:flex-row lg:items-start"
          >
            <button
              type="button"
              onClick={handleEnterClick}
              className="group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full border border-sky-200/45 bg-gradient-to-r from-sky-500/90 via-blue-500/90 to-indigo-500/90 px-7 py-4 text-sm font-semibold tracking-[0.14em] text-white uppercase shadow-[0_12px_36px_-6px_rgba(56,189,248,0.65)] transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_18px_46px_-4px_rgba(125,211,252,0.85)] active:scale-[0.98] sm:px-9"
            >
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              <Sparkles className="h-4 w-4 text-sky-100" />
              <span>ENTER YOUR LITTLE WORLD ✨</span>
            </button>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.55, duration: 0.8 }}
            className="mt-4 flex items-center gap-2 text-xs text-sky-200/65"
          >
            <Volume2 className="h-3.5 w-3.5 text-sky-300/80" />
            <span>Soft background music starts gently once you enter</span>
          </motion.p>
        </div>

        {/* Framed luminous photo reveal */}
        {heroPhoto && (
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 26 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-[280px] sm:max-w-[330px] lg:max-w-[360px]"
          >
            <div className="pointer-events-none absolute -inset-4 rounded-[2.2rem] bg-gradient-to-tr from-sky-400/25 via-blue-500/15 to-violet-400/20 blur-2xl" />
            <div className="glass-blue relative overflow-hidden rounded-[2rem] p-3">
              <div className="aspect-[3/4] overflow-hidden rounded-[1.45rem] bg-slate-900">
                <SafeImage
                  src={heroPhoto.src}
                  alt="A special memory together"
                  loading="eager"
                  className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
              <div className="mt-3 flex items-center justify-between px-2 pb-1 text-xs text-sky-100/80">
                <span className="font-handwriting text-lg text-sky-200">
                  A Little World for Gundamma
                </span>
                <span className="text-sky-300/80">💙</span>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </motion.section>
  );
}
