import { motion } from 'framer-motion';
import {
  Candy,
  Compass,
  Film,
  Flower2,
  Music,
  Palette,
  Sparkles,
  Utensils,
} from 'lucide-react';
import { FAVOURITE_THINGS, type FavouriteItem } from '../data/storyData';
import { LotusDivider, LotusMotif } from './LotusMotif';
import { TiltCard } from './TiltCard';

function getFavouriteIcon(name: FavouriteItem['iconName']) {
  switch (name) {
    case 'palette':
      return <Palette className="h-5 w-5 text-sky-200" />;
    case 'flower':
      return <Flower2 className="h-5 w-5 text-sky-200" />;
    case 'music':
      return <Music className="h-5 w-5 text-sky-200" />;
    case 'utensils':
      return <Utensils className="h-5 w-5 text-sky-200" />;
    case 'candy':
      return <Candy className="h-5 w-5 text-sky-200" />;
    case 'compass':
      return <Compass className="h-5 w-5 text-sky-200" />;
    case 'film':
      return <Film className="h-5 w-5 text-sky-200" />;
    case 'sparkles':
      return <Sparkles className="h-5 w-5 text-sky-200" />;
  }
}

export function FavouriteThings() {
  return (
    <section
      id="favourites"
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
          Things That Make You, You 🌷
        </p>
        <h2 className="font-serif-display mt-3 text-3xl font-semibold text-white sm:text-5xl">
          A few things that make you special.
        </h2>
        <LotusDivider label="Her Favourites" />
      </motion.div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {FAVOURITE_THINGS.map((fav, idx) => (
          <motion.div
            key={fav.category}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: idx * 0.05 }}
          >
            <TiltCard className="h-full" maxTilt={6}>
              <div className="glass-blue relative flex h-full flex-col justify-between overflow-hidden rounded-3xl p-6">
                <div className="pointer-events-none absolute -top-4 -right-4 opacity-20">
                  <LotusMotif size={72} glow={false} />
                </div>

                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-sky-200/25 bg-sky-400/15">
                      {getFavouriteIcon(fav.iconName)}
                    </span>
                    <span className="text-[11px] font-semibold tracking-[0.2em] text-sky-300/80 uppercase">
                      {fav.category}
                    </span>
                  </div>

                  <h3 className="font-serif-display mt-4 text-2xl font-semibold text-white">
                    {fav.title}
                  </h3>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {fav.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-sky-200/25 bg-sky-400/15 px-3 py-1 text-xs font-medium text-sky-100"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <p className="mt-4 text-xs leading-relaxed text-sky-100/75 sm:text-sm">
                  {fav.note}
                </p>
              </div>
            </TiltCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
