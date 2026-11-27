import { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

export function CustomCursor() {
  const reduceMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [isInteractive, setIsInteractive] = useState(false);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);

  const springX = useSpring(rawX, { stiffness: 320, damping: 28, mass: 0.4 });
  const springY = useSpring(rawY, { stiffness: 320, damping: 28, mass: 0.4 });

  useEffect(() => {
    if (reduceMotion) return;
    const finePointer = window.matchMedia('(pointer: fine)');
    if (!finePointer.matches) return;

    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      const target = e.target as HTMLElement | null;
      const interactive = Boolean(
        target?.closest('a, button, [role="button"], input, select, video')
      );
      setIsInteractive(interactive);
    };

    const onDown = () => setIsPressed(true);
    const onUp = () => setIsPressed(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
    };
  }, [rawX, rawY, reduceMotion]);

  if (!enabled || reduceMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[90] -translate-x-1/2 -translate-y-1/2 mix-blend-screen"
      style={{ x: springX, y: springY }}
    >
      <motion.div
        animate={{
          scale: isPressed ? 0.78 : isInteractive ? 1.55 : 1,
          opacity: isInteractive ? 0.85 : 0.55,
        }}
        transition={{ duration: 0.18 }}
        className="h-8 w-8 rounded-full border border-sky-200/70 bg-sky-300/20 shadow-[0_0_24px_rgba(125,211,252,0.6)] backdrop-blur-[1px]"
      />
    </motion.div>
  );
}
