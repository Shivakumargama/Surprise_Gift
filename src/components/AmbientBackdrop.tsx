import { useMemo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface AmbientBackdropProps {
  petalCount?: number;
  particleCount?: number;
  intensity?: 'calm' | 'luminous';
}

export function AmbientBackdrop({
  petalCount = 10,
  particleCount = 18,
  intensity = 'calm',
}: AmbientBackdropProps) {
  const reduceMotion = useReducedMotion();

  const petals = useMemo(
    () =>
      Array.from({ length: petalCount }, (_, i) => ({
        id: i,
        left: `${(i * 100) / petalCount + ((i % 3) * 4 - 2)}%`,
        delay: (i * 1.4) % 9,
        duration: 14 + (i % 5) * 3,
        size: 16 + (i % 4) * 5,
        sway: i % 2 === 0 ? 36 : -36,
        rotateStart: (i * 35) % 360,
      })),
    [petalCount]
  );

  const particles = useMemo(
    () =>
      Array.from({ length: particleCount }, (_, i) => ({
        id: i,
        left: `${(i * 5.7 + 3) % 96}%`,
        top: `${(i * 11.3 + 7) % 92}%`,
        size: 2 + (i % 3) * 1.5,
        duration: 5 + (i % 4) * 2,
        delay: (i * 0.7) % 5,
      })),
    [particleCount]
  );

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Dreamy layered atmospheric blue light */}
      <div
        className={`absolute -top-40 -left-32 h-[34rem] w-[34rem] rounded-full blur-[120px] ${
          intensity === 'luminous' ? 'bg-sky-500/20' : 'bg-sky-500/12'
        }`}
      />
      <div
        className={`absolute top-1/3 -right-36 h-[30rem] w-[30rem] rounded-full blur-[130px] ${
          intensity === 'luminous' ? 'bg-indigo-400/18' : 'bg-blue-600/12'
        }`}
      />
      <div className="absolute -bottom-32 left-1/4 h-[28rem] w-[28rem] rounded-full bg-cyan-400/10 blur-[130px]" />

      {/* Subtle twinkling blue particles */}
      {particles.map((p) => (
        <motion.span
          key={`particle-${p.id}`}
          className="absolute rounded-full bg-sky-200/60 shadow-[0_0_8px_rgba(186,230,253,0.75)]"
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
          }}
          animate={
            reduceMotion
              ? undefined
              : {
                  opacity: [0.15, 0.85, 0.2],
                  y: [0, -14, 0],
                  scale: [0.9, 1.25, 0.9],
                }
          }
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}

      {/* Delicate floating blue-white lotus petals */}
      {!reduceMotion &&
        petals.map((petal) => (
          <motion.div
            key={`petal-${petal.id}`}
            className="absolute -top-12"
            style={{ left: petal.left }}
            initial={{ y: -40, x: 0, rotate: petal.rotateStart, opacity: 0 }}
            animate={{
              y: ['0vh', '108vh'],
              x: [0, petal.sway, -petal.sway * 0.6, petal.sway * 0.4],
              rotate: [petal.rotateStart, petal.rotateStart + 180],
              opacity: [0, 0.55, 0.45, 0],
            }}
            transition={{
              duration: petal.duration,
              delay: petal.delay,
              repeat: Infinity,
              ease: 'linear',
            }}
          >
            <svg
              width={petal.size}
              height={petal.size * 1.35}
              viewBox="0 0 24 32"
              fill="none"
            >
              <path
                d="M12 1C17.5 8 22 15.5 20.5 23C19.3 28.5 15.8 31 12 31C8.2 31 4.7 28.5 3.5 23C2 15.5 6.5 8 12 1Z"
                fill="url(#petalGrad)"
                fillOpacity="0.65"
              />
              <defs>
                <linearGradient id="petalGrad" x1="12" y1="1" x2="12" y2="31" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#E0F2FE" />
                  <stop offset="0.55" stopColor="#7DD3FC" />
                  <stop offset="1" stopColor="#C4B5FD" stopOpacity="0.5" />
                </linearGradient>
              </defs>
            </svg>
          </motion.div>
        ))}
    </div>
  );
}
