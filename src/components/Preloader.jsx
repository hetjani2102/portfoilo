import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Preloader({ onComplete }) {
  const [count, setCount] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const start = performance.now();
    const duration = 700;
    let rafId;

    const tick = (now) => {
      const elapsed = now - start;
      const progress = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * 100));

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setVisible(false);
          onComplete?.();
        }, 120);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{
            clipPath: 'inset(0% 0% 100% 0%)',
            transition: { duration: 0.65, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#080908] px-6 py-8 text-[#f4f3ee] sm:px-12"
          aria-hidden="true"
        >
          <div className="flex items-center justify-between font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#a3a39d]">
            <span>Het Jani</span>
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#d8ff4b]" />
              Portfolio
            </span>
          </div>

          <div className="flex items-baseline justify-between gap-4 border-t border-white/10 pt-6">
            <span className="font-display text-[clamp(3rem,10vw,7.5rem)] font-semibold leading-none tracking-[-0.04em] tabular-nums">
              {String(count).padStart(3, '0')}
              <span className="text-[#d8ff4b]">%</span>
            </span>
            <span className="hidden font-serif-accent text-3xl italic text-[#a3a39d] sm:inline">
              Software Developer
            </span>
          </div>

          <div className="h-[2px] w-full overflow-hidden bg-white/10">
            <div className="h-full bg-[#d8ff4b] transition-[width] duration-75" style={{ width: `${count}%` }} />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
