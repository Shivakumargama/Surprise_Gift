import { type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, RotateCcw } from 'lucide-react';
import { STORY_PAGES, type PageId } from '../data/storyData';
import { LotusMotif } from './LotusMotif';

interface PageShellProps {
  pageId: PageId;
  onNavigate: (pageId: PageId) => void;
  onReplayOpening: () => void;
  children: ReactNode;
}

export function PageShell({
  pageId,
  onNavigate,
  onReplayOpening,
  children,
}: PageShellProps) {
  const currentIndex = STORY_PAGES.findIndex((p) => p.id === pageId);
  const currentMeta = STORY_PAGES[currentIndex];
  const prevPage = currentIndex > 0 ? STORY_PAGES[currentIndex - 1] : null;
  const nextPage =
    currentIndex >= 0 && currentIndex < STORY_PAGES.length - 1
      ? STORY_PAGES[currentIndex + 1]
      : null;

  return (
    <motion.div
      key={`page-${pageId}`}
      initial={{ opacity: 0, y: 28, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -20, scale: 0.99 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex min-h-[calc(100dvh-5rem)] flex-col justify-between pb-24 md:pb-12"
    >
      {/* Luminous cinematic opening veil sweep */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0.55, scaleY: 1 }}
        animate={{ opacity: 0, scaleY: 0 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        style={{ originY: 0 }}
        className="pointer-events-none fixed inset-x-0 top-0 z-30 h-44 bg-gradient-to-b from-sky-400/20 via-blue-500/10 to-transparent blur-xl"
      />

      {/* Top Chapter Indicator */}
      {currentMeta && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="mx-auto mt-3 flex items-center justify-center gap-2.5 px-4 text-center md:mt-6"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-sky-200/20 bg-sky-500/10 px-4 py-1 text-[11px] font-semibold tracking-[0.22em] text-sky-200/90 uppercase backdrop-blur-md">
            <LotusMotif size={16} glow={false} />
            <span>
              {currentMeta.chapterLabel} of {STORY_PAGES.length} • {currentMeta.title}
            </span>
          </span>
        </motion.div>
      )}

      {/* Main Page Content */}
      <div className="flex-1">{children}</div>

      {/* Bottom Page-by-Page Transition Controls */}
      <motion.footer
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="mx-auto mt-6 w-full max-w-5xl px-4 sm:px-8"
      >
        <div className="glass-blue flex flex-col items-center justify-between gap-4 rounded-3xl px-5 py-4 sm:flex-row sm:px-7">
          {prevPage ? (
            <button
              type="button"
              onClick={() => onNavigate(prevPage.id)}
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full border border-sky-200/25 bg-white/5 px-5 py-2.5 text-xs font-semibold text-sky-100 transition hover:border-sky-300/50 hover:bg-sky-500/20 sm:w-auto"
            >
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
              <span>Previous: {prevPage.navLabel}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onNavigate('quiz')}
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full border border-sky-200/25 bg-white/5 px-5 py-2.5 text-xs font-semibold text-sky-100 transition hover:border-sky-300/50 hover:bg-sky-500/20 sm:w-auto"
            >
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
              <span>Back to Quiz</span>
            </button>
          )}

          <div className="hidden items-center gap-1.5 sm:flex" aria-hidden="true">
            {STORY_PAGES.map((p) => (
              <button
                key={`dot-${p.id}`}
                type="button"
                onClick={() => onNavigate(p.id)}
                title={p.title}
                className={`h-2 rounded-full transition-all ${
                  p.id === pageId
                    ? 'w-6 bg-sky-300 shadow-[0_0_10px_rgba(125,211,252,0.9)]'
                    : 'w-2 bg-sky-200/30 hover:bg-sky-200/60'
                }`}
              />
            ))}
          </div>

          {nextPage ? (
            <button
              type="button"
              onClick={() => onNavigate(nextPage.id)}
              className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-sky-200/45 bg-gradient-to-r from-sky-500 to-blue-600 px-6 py-3 text-xs font-semibold tracking-wider text-white uppercase shadow-[0_10px_28px_-6px_rgba(56,189,248,0.65)] transition hover:scale-[1.03] hover:shadow-[0_14px_34px_-4px_rgba(125,211,252,0.85)] active:scale-[0.98] sm:w-auto"
            >
              <span>Next: {nextPage.title}</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onReplayOpening}
              className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-sky-200/45 bg-gradient-to-r from-sky-500 to-indigo-600 px-6 py-3 text-xs font-semibold tracking-wider text-white uppercase shadow-[0_10px_28px_-6px_rgba(56,189,248,0.65)] transition hover:scale-[1.03] sm:w-auto"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Replay From Beginning</span>
            </button>
          )}
        </div>
      </motion.footer>
    </motion.div>
  );
}
