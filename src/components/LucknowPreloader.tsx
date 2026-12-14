import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

interface LucknowPreloaderProps {
  onDone?: () => void;
}

/**
 * Brief Lucknowi Nawabi & Rumi Darwaza inspired entrance preloader.
 * Displays an animated Mughal Jharokha arch, Chikankari-inspired filigree
 * rings, and "Adaab Lucknow" bilingual greeting before revealing the site.
 */
export const LucknowPreloader: React.FC<LucknowPreloaderProps> = ({ onDone }) => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setVisible(false);
      onDone?.();
    }, 1250);
    return () => window.clearTimeout(timer);
  }, [onDone]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] bg-[#164B35] text-[#FFF4DF] flex flex-col items-center justify-center overflow-hidden px-6 select-none"
          aria-label="Loading Bawaal Food Lucknow"
        >
          {/* Subtle top & bottom Haldi geometric border */}
          <div
            className="absolute top-0 inset-x-0 h-3 bg-[#FFC928] border-b-2 border-[#191512]"
            aria-hidden="true"
          />
          <div
            className="absolute bottom-0 inset-x-0 h-3 bg-[#D92720] border-t-2 border-[#191512]"
            aria-hidden="true"
          />

          {/* Ornamental Rumi Darwaza / Mughal Arch Frame */}
          <div className="relative flex flex-col items-center text-center max-w-md w-full">
            {/* Mughal Jharokha Arch Emblem */}
            <div className="relative w-36 h-40 sm:w-44 sm:h-48 flex items-center justify-center mb-5">
              <svg
                viewBox="0 0 180 200"
                className="w-full h-full drop-shadow-[4px_4px_0_#191512]"
                aria-hidden="true"
              >
                {/* Outer Mughal Arch */}
                <path
                  d="M15,192 L15,82 C15,44 45,30 72,22 C83,18 87,12 90,6 C93,12 97,18 108,22 C135,30 165,44 165,82 L165,192 Z"
                  fill="#FFF4DF"
                  stroke="#191512"
                  strokeWidth="3.5"
                />
                {/* Inner Saffron Arch */}
                <path
                  d="M27,182 L27,86 C27,54 52,42 75,35 C84,32 88,26 90,20 C92,26 96,32 105,35 C128,42 153,54 153,86 L153,182 Z"
                  fill="#DF4B1D"
                  stroke="#191512"
                  strokeWidth="2.5"
                />
                {/* Decorative Sunburst / Mandala Ring */}
                <circle
                  cx="90"
                  cy="108"
                  r="36"
                  fill="#FFC928"
                  stroke="#191512"
                  strokeWidth="2.5"
                />
                {/* Minaret / Flame Crest */}
                <path
                  d="M90,82 C98,94 106,102 104,116 C103,126 96,132 90,132 C84,132 77,126 76,116 C74,102 82,94 90,82 Z"
                  fill="#D92720"
                  stroke="#191512"
                  strokeWidth="2"
                />
                {/* Top Finial Kalash */}
                <circle cx="90" cy="6" r="4.5" fill="#FFC928" stroke="#191512" strokeWidth="1.8" />
                {/* Ornate Corner Dots */}
                <circle cx="42" cy="170" r="3" fill="#FFC928" />
                <circle cx="138" cy="170" r="3" fill="#FFC928" />
              </svg>
            </div>

            {/* Adaab Lucknow Greeting */}
            <div className="space-y-1.5">
              <div className="font-hindi text-xl sm:text-2xl text-[#FFC928] tracking-wide">
                आदाब लखनऊ • मुस्कुराइए आप बवाल में हैं!
              </div>
              <div className="font-poster uppercase text-5xl sm:text-6xl tracking-wide text-[#FFF4DF] drop-shadow-[3px_3px_0_#191512]">
                BAWAAAL FOOD
              </div>
              <div className="font-display font-bold text-xs uppercase tracking-[0.26em] text-[#FFF4DF]/90 pt-1">
                Tawa Rolls • Momos • Roaring Wok
              </div>
            </div>

            {/* Crisp Saffron Progress Line */}
            <div className="w-56 sm:w-64 h-2 bg-[#191512] border border-[#FFC928]/60 mt-7 overflow-hidden">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
                className="w-full h-full bg-[#FFC928]"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
