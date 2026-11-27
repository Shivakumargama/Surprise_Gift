import { motion, useReducedMotion } from 'framer-motion';

interface LotusMotifProps {
  className?: string;
  size?: number;
  glow?: boolean;
}

export function LotusMotif({ className = '', size = 56, glow = true }: LotusMotifProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 100 84"
      fill="none"
      className={`${glow ? 'drop-shadow-[0_0_16px_rgba(125,211,252,0.4)]' : ''} ${className}`}
      animate={
        reduceMotion
          ? undefined
          : {
              scale: [1, 1.04, 1],
              opacity: [0.88, 1, 0.88],
            }
      }
      transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      aria-hidden="true"
    >
      {/* Back outer petals */}
      <path
        d="M50 68C32 66 14 55 8 36C21 34 34 42 44 56"
        fill="url(#lotusOuter)"
        fillOpacity="0.55"
      />
      <path
        d="M50 68C68 66 86 55 92 36C79 34 66 42 56 56"
        fill="url(#lotusOuter)"
        fillOpacity="0.55"
      />
      {/* Mid petals */}
      <path
        d="M50 68C35 60 22 44 24 22C36 25 45 38 49 56"
        fill="url(#lotusMid)"
        fillOpacity="0.78"
      />
      <path
        d="M50 68C65 60 78 44 76 22C64 25 55 38 51 56"
        fill="url(#lotusMid)"
        fillOpacity="0.78"
      />
      {/* Center petal */}
      <path
        d="M50 10C60 24 64 43 58 60C55 65 52.5 68 50 68C47.5 68 45 65 42 60C36 43 40 24 50 10Z"
        fill="url(#lotusCenter)"
      />
      {/* Gentle shimmer base */}
      <ellipse cx="50" cy="72" rx="22" ry="3.5" fill="#7DD3FC" fillOpacity="0.28" />
      <defs>
        <linearGradient id="lotusCenter" x1="50" y1="10" x2="50" y2="68" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFFFFF" />
          <stop offset="0.5" stopColor="#BAE6FD" />
          <stop offset="1" stopColor="#38BDF8" />
        </linearGradient>
        <linearGradient id="lotusMid" x1="50" y1="20" x2="50" y2="68" gradientUnits="userSpaceOnUse">
          <stop stopColor="#E0F2FE" />
          <stop offset="1" stopColor="#60A5FA" />
        </linearGradient>
        <linearGradient id="lotusOuter" x1="50" y1="32" x2="50" y2="68" gradientUnits="userSpaceOnUse">
          <stop stopColor="#C4B5FD" />
          <stop offset="1" stopColor="#3B82F6" />
        </linearGradient>
      </defs>
    </motion.svg>
  );
}

export function LotusDivider({ label }: { label?: string }) {
  return (
    <div className="my-4 flex items-center justify-center gap-4">
      <span className="h-px w-12 bg-gradient-to-r from-transparent via-sky-300/40 to-sky-200/70 sm:w-20" />
      <div className="flex items-center gap-2">
        <LotusMotif size={28} glow={false} />
        {label && (
          <span className="text-[11px] font-medium tracking-[0.26em] text-sky-200/75 uppercase">
            {label}
          </span>
        )}
      </div>
      <span className="h-px w-12 bg-gradient-to-l from-transparent via-sky-300/40 to-sky-200/70 sm:w-20" />
    </div>
  );
}
