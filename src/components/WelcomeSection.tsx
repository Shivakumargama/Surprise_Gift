import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { pickImage } from '../utils/mediaHelpers';
import { LotusDivider, LotusMotif } from './LotusMotif';
import { SafeImage } from './SafeImage';
import { TiltCard } from './TiltCard';

const NICKNAMES = ['Gundamma', 'Jagalganti', 'Bakasuri'];

export function WelcomeSection() {
  const portraitPhoto = pickImage('1000183632.jpg', 1);

  return (
    <section
      id="welcome"
      className="relative mx-auto flex min-h-[75vh] w-full max-w-6xl flex-col items-center justify-center px-4 py-10 sm:px-8 sm:py-14"
    >
      <div className="grid w-full items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left: Portrait & Lotus Aura */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8 }}
          className="flex justify-center lg:col-span-5"
        >
          <TiltCard className="relative w-full max-w-[320px] sm:max-w-[360px]">
            <div className="pointer-events-none absolute -inset-4 rounded-[2.4rem] bg-gradient-to-br from-sky-400/25 via-blue-500/15 to-violet-400/20 blur-2xl" />
            <div className="glass-blue relative overflow-hidden rounded-[2rem] p-3">
              <div className="aspect-[3/4] overflow-hidden rounded-[1.5rem] bg-slate-900">
                {portraitPhoto && (
                  <SafeImage
                    src={portraitPhoto.src}
                    alt="Shilpa — Gundamma"
                    className="h-full w-full object-cover object-top"
                  />
                )}
              </div>
              <div className="mt-3 flex items-center justify-between px-2 pb-1">
                <span className="font-handwriting text-xl text-sky-100">Shilpa</span>
                <LotusMotif size={26} glow={false} />
              </div>
            </div>
          </TiltCard>
        </motion.div>

        {/* Right: Welcome Story & Playful Nicknames */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="flex flex-col items-center text-center lg:col-span-7 lg:items-start lg:text-left"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-300/25 bg-sky-400/10 px-4 py-1.5 text-xs font-medium tracking-[0.2em] text-sky-200 uppercase">
            <Sparkles className="h-3.5 w-3.5 text-sky-300" />
            <span>Welcome</span>
          </div>

          <h2 className="font-serif-display mt-4 bg-gradient-to-r from-white via-sky-100 to-sky-300 bg-clip-text text-4xl font-semibold leading-tight text-transparent sm:text-5xl lg:text-6xl">
            Welcome to our little universe, Gundamma.
          </h2>

          <LotusDivider />

          <p className="mt-3 max-w-2xl text-base leading-relaxed text-sky-100/85 sm:text-lg">
            Your smile, the way you talk, your craziness, and the way you make everyone happy —
            these little things make you someone truly special.
          </p>

          {/* Animated Nickname Reveal */}
          <div className="mt-8 w-full">
            <p className="mb-3 text-xs font-medium tracking-[0.22em] text-sky-300/80 uppercase">
              Known fondly as
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              {NICKNAMES.map((name, idx) => (
                <motion.div
                  key={name}
                  initial={{ opacity: 0, y: 14, scale: 0.92 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 + idx * 0.18 }}
                  whileHover={{ y: -3, scale: 1.04 }}
                  className="glass-blue-light flex items-center gap-2.5 rounded-full px-5 py-2.5 shadow-lg"
                >
                  <span className="h-2 w-2 rounded-full bg-sky-300 shadow-[0_0_8px_rgba(125,211,252,0.9)]" />
                  <span className="font-serif-display text-xl font-semibold tracking-wide text-white sm:text-2xl">
                    {name}
                  </span>
                </motion.div>
              ))}
            </div>
            <p className="font-handwriting mt-4 text-xl text-sky-200/85">
              Gundamma • Jagalganti • Bakasuri
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
