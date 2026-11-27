import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BookHeart, Film, Gift, Home, Images, Menu, Sparkles, X } from 'lucide-react';
import { STORY_PAGES, type PageId } from '../data/storyData';
import { LotusMotif } from './LotusMotif';

interface NavigationControlsProps {
  activePage: PageId;
  onNavigate: (pageId: PageId) => void;
  onReplayOpening: () => void;
}

const MOBILE_PRIMARY: { id: PageId; label: string; icon: typeof Home }[] = [
  { id: 'welcome', label: 'Home', icon: Home },
  { id: 'story', label: 'Story', icon: Sparkles },
  { id: 'memories', label: 'Photos', icon: Images },
  { id: 'videos', label: 'Videos', icon: Film },
  { id: 'letter', label: 'Letter', icon: BookHeart },
];

export function NavigationControls({
  activePage,
  onNavigate,
  onReplayOpening,
}: NavigationControlsProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const currentIdx = Math.max(
    0,
    STORY_PAGES.findIndex((p) => p.id === activePage)
  );
  const progressRatio = (currentIdx + 1) / STORY_PAGES.length;

  const handleSelectPage = (id: PageId) => {
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  return (
    <>
      {/* Top Chapter Progress Bar */}
      <motion.div
        aria-hidden="true"
        animate={{ scaleX: progressRatio }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        style={{ originX: 0 }}
        className="fixed top-0 right-0 left-0 z-50 h-[3px] bg-gradient-to-r from-sky-400 via-cyan-200 to-indigo-400 shadow-[0_0_12px_rgba(125,211,252,0.85)]"
      />

      {/* Desktop Top Floating Glass Nav */}
      <header className="pointer-events-none fixed top-4 right-0 left-0 z-40 hidden justify-center px-3 md:flex">
        <nav
          aria-label="Primary navigation"
          className="glass-blue pointer-events-auto flex max-w-full flex-wrap items-center justify-center gap-0.5 rounded-full px-2.5 py-1.5 lg:gap-1 lg:px-3"
        >
          <button
            type="button"
            onClick={onReplayOpening}
            title="Return to opening screen"
            className="mr-1 flex items-center gap-1.5 rounded-full px-2 py-1 text-xs font-semibold text-sky-200 transition hover:bg-white/10"
          >
            <LotusMotif size={18} glow={false} />
            <span className="font-serif-display text-sm tracking-wide">Gundamma</span>
          </button>

          {STORY_PAGES.map((sec) => {
            const isActive = activePage === sec.id;
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => handleSelectPage(sec.id)}
                className={`rounded-full px-2 py-1 text-[11px] font-medium transition lg:px-2.5 lg:py-1.5 lg:text-xs ${
                  isActive
                    ? 'bg-sky-500/85 text-white shadow-[0_0_15px_rgba(56,189,248,0.55)]'
                    : 'text-sky-100/80 hover:bg-white/10 hover:text-white'
                }`}
              >
                {sec.navLabel}
              </button>
            );
          })}
        </nav>
      </header>

      {/* Mobile Bottom Floating Navigation */}
      <nav
        aria-label="Mobile navigation"
        className="fixed right-2 bottom-2 left-2 z-40 md:hidden"
      >
        <div className="glass-blue flex items-center justify-around rounded-2xl px-1.5 py-1.5">
          {MOBILE_PRIMARY.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectPage(item.id)}
                className={`flex flex-1 flex-col items-center gap-0.5 rounded-xl py-1.5 text-[10px] font-medium transition ${
                  isActive ? 'bg-sky-500/35 text-white' : 'text-sky-100/75'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{item.label}</span>
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Open all chapters menu"
            className="flex flex-1 flex-col items-center gap-0.5 rounded-xl py-1.5 text-[10px] font-medium text-sky-100/80"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            <span>All Pages</span>
          </button>
        </div>
      </nav>

      {/* Mobile Full Chapters Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.2 }}
            className="glass-blue fixed right-3 bottom-20 left-3 z-40 max-h-[70vh] overflow-y-auto rounded-3xl p-4 md:hidden"
          >
            <div className="mb-3 flex items-center justify-between px-1">
              <span className="font-serif-display text-lg font-semibold text-white">
                Explore Every Page
              </span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close menu"
                className="rounded-full p-1 text-sky-200"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {STORY_PAGES.map((sec) => (
                <button
                  key={`drawer-${sec.id}`}
                  type="button"
                  onClick={() => handleSelectPage(sec.id)}
                  className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 text-left text-xs font-medium ${
                    activePage === sec.id
                      ? 'border-sky-300 bg-sky-500/30 text-white'
                      : 'border-sky-200/15 bg-slate-950/40 text-sky-100/85'
                  }`}
                >
                  <Gift className="h-3.5 w-3.5 shrink-0 text-sky-300" />
                  <span className="truncate">{sec.navLabel}</span>
                </button>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onReplayOpening();
                }}
                className="col-span-2 rounded-xl border border-sky-200/20 bg-white/5 px-3 py-2.5 text-center text-xs font-medium text-sky-200"
              >
                Replay Opening &amp; Quiz
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
