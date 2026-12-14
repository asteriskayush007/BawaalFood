import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { HERO_DISHES } from '../data/menu';
import { useRouter } from '../context/RouterContext';

/**
 * Generates a crisp 26-point Haldi Yellow starburst polygon matching My Delhi's
 * iconic centered starburst medallion (pure saffron-yellow burst on spiced terracotta).
 */
function buildStarburstPoints(points = 26, outerR = 198, innerR = 160): string {
  const cx = 200;
  const cy = 200;
  const step = (Math.PI * 2) / (points * 2);
  const out: string[] = [];
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = i * step - Math.PI / 2;
    out.push(`${(cx + r * Math.cos(angle)).toFixed(1)},${(cy + r * Math.sin(angle)).toFixed(1)}`);
  }
  return out.join(' ');
}

const STARBURST_POINTS = buildStarburstPoints(26, 198, 160);

/**
 * Per-letter keystone layout for "BAWAAAL":
 * Top edge stays locked flat at y=0 while letter height tapers dramatically
 * from the outer edges toward the center peak, creating an authentic Indian
 * street-poster marquee arch.
 */
const ARCH_LETTERS: { ch: string; x: number; sx: number; sy: number }[] = [
  { ch: 'B', x: 14, sx: 1.32, sy: 3.3 },
  { ch: 'A', x: 96, sx: 1.22, sy: 2.95 },
  { ch: 'W', x: 174, sx: 1.12, sy: 2.58 },
  { ch: 'A', x: 282, sx: 1.04, sy: 2.22 },
  { ch: 'A', x: 358, sx: 0.97, sy: 1.88 },
  { ch: 'A', x: 430, sx: 0.90, sy: 1.56 },
  { ch: 'L', x: 498, sx: 0.84, sy: 1.25 },
];

/**
 * Vintage Indian calendar-art style portrait medallion (Bottom Left).
 */
const LeftHeritageMedallion: React.FC = () => (
  <svg viewBox="0 0 180 180" className="w-full h-full" aria-hidden="true">
    <defs>
      <clipPath id="med-left-clip">
        <circle cx="90" cy="90" r="86" />
      </clipPath>
    </defs>
    <circle cx="90" cy="90" r="88" fill="#7E8E4F" stroke="#191512" strokeWidth="3.5" />
    <g clipPath="url(#med-left-clip)">
      {/* Draped emerald & gold saree shoulders */}
      <path d="M24,185 C30,132 54,124 90,124 C126,124 150,132 156,185 Z" fill="#164B35" stroke="#191512" strokeWidth="2.5" />
      <path d="M46,128 Q90,162 134,128" fill="none" stroke="#FFC928" strokeWidth="4" />
      <path d="M52,136 Q90,168 128,136" fill="none" stroke="#D92720" strokeWidth="2.2" />
      {/* Neck & Gold Necklace */}
      <rect x="77" y="106" width="26" height="24" rx="8" fill="#D59568" stroke="#191512" strokeWidth="2" />
      <path d="M68,124 Q90,140 112,124" fill="none" stroke="#FFC928" strokeWidth="3.5" />
      {/* Hair back */}
      <ellipse cx="90" cy="76" rx="34" ry="38" fill="#1E1815" />
      {/* Face */}
      <path d="M63,70 C63,46 117,46 117,70 C117,96 106,112 90,112 C74,112 63,96 63,70 Z" fill="#E1A678" stroke="#191512" strokeWidth="2.2" />
      {/* Subtle cheek blush */}
      <ellipse cx="73" cy="87" rx="5" ry="3" fill="#D92720" opacity="0.22" />
      <ellipse cx="107" cy="87" rx="5" ry="3" fill="#D92720" opacity="0.22" />
      {/* Hair parting & Maang Tikka */}
      <path d="M60,68 C64,44 82,40 90,46 C98,40 116,44 120,68 C110,54 96,52 90,58 C84,52 70,54 60,68 Z" fill="#1E1815" />
      <line x1="90" y1="42" x2="90" y2="57" stroke="#FFC928" strokeWidth="2" />
      <circle cx="90" cy="59" r="3.8" fill="#FFC928" stroke="#191512" strokeWidth="1.2" />
      {/* Bindi */}
      <circle cx="90" cy="68" r="2.6" fill="#D92720" />
      {/* Expressive Arched Brows & Kajal Eyes */}
      <path d="M69,72 Q77,67 84,72" fill="none" stroke="#191512" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M96,72 Q103,67 111,72" fill="none" stroke="#191512" strokeWidth="2.2" strokeLinecap="round" />
      <ellipse cx="77" cy="78" rx="4.5" ry="3" fill="#FFF9EE" stroke="#191512" strokeWidth="1.5" />
      <circle cx="77" cy="78" r="2" fill="#191512" />
      <ellipse cx="103" cy="78" rx="4.5" ry="3" fill="#FFF9EE" stroke="#191512" strokeWidth="1.5" />
      <circle cx="103" cy="78" r="2" fill="#191512" />
      {/* Nose & Nose Ring */}
      <path d="M90,78 L88,89 L92,90" fill="none" stroke="#191512" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="84" cy="91" r="2.4" fill="none" stroke="#FFC928" strokeWidth="1.6" />
      {/* Smile */}
      <path d="M81,98 Q90,104 99,98" fill="none" stroke="#B62822" strokeWidth="2.4" strokeLinecap="round" />
      {/* Jhumkas */}
      <circle cx="60" cy="88" r="4" fill="#FFC928" stroke="#191512" strokeWidth="1.4" />
      <path d="M56,93 L64,93 L62,102 L58,102 Z" fill="#FFC928" stroke="#191512" strokeWidth="1.2" />
      <circle cx="120" cy="88" r="4" fill="#FFC928" stroke="#191512" strokeWidth="1.4" />
      <path d="M116,93 L124,93 L122,102 L118,102 Z" fill="#FFC928" stroke="#191512" strokeWidth="1.2" />
    </g>
  </svg>
);

/**
 * Vintage Indian calendar-art style turbaned chef/raja medallion (Bottom Right).
 */
const RightHeritageMedallion: React.FC = () => (
  <svg viewBox="0 0 180 180" className="w-full h-full" aria-hidden="true">
    <defs>
      <clipPath id="med-right-clip">
        <circle cx="90" cy="90" r="86" />
      </clipPath>
    </defs>
    <circle cx="90" cy="90" r="88" fill="#7E8E4F" stroke="#191512" strokeWidth="3.5" />
    <g clipPath="url(#med-right-clip)">
      {/* Kurta & Jacket */}
      <path d="M22,185 C28,132 52,124 90,124 C128,124 152,132 158,185 Z" fill="#D92720" stroke="#191512" strokeWidth="2.5" />
      <path d="M74,124 L90,152 L106,124" fill="#FFF4DF" stroke="#191512" strokeWidth="2" />
      {/* Face */}
      <path d="M62,74 C62,50 118,50 118,74 C118,102 106,118 90,118 C74,118 62,102 62,74 Z" fill="#D69464" stroke="#191512" strokeWidth="2.2" />
      {/* Tilak */}
      <path d="M90,63 L90,71" stroke="#D92720" strokeWidth="3.2" strokeLinecap="round" />
      {/* Brows & Eyes */}
      <path d="M68,75 Q76,70 84,75" fill="none" stroke="#191512" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M96,75 Q104,70 112,75" fill="none" stroke="#191512" strokeWidth="2.6" strokeLinecap="round" />
      <ellipse cx="76" cy="82" rx="4.5" ry="2.8" fill="#FFF9EE" stroke="#191512" strokeWidth="1.5" />
      <circle cx="76" cy="82" r="2" fill="#191512" />
      <ellipse cx="104" cy="82" rx="4.5" ry="2.8" fill="#FFF9EE" stroke="#191512" strokeWidth="1.5" />
      <circle cx="104" cy="82" r="2" fill="#191512" />
      {/* Nose */}
      <path d="M90,82 L88,92 L93,93" fill="none" stroke="#191512" strokeWidth="1.8" strokeLinecap="round" />
      {/* Royal Handlebar Moustache */}
      <path d="M62,99 C72,91 84,94 90,99 C96,94 108,91 118,99 C108,105 97,102 90,101 C83,102 72,105 62,99 Z" fill="#191512" />
      {/* Vibrant Folded Saffron & Pink Rajasthani/Lucknowi Pagdi */}
      <path d="M52,66 C44,34 68,20 92,22 C116,24 136,38 128,66 C112,56 68,56 52,66 Z" fill="#F07824" stroke="#191512" strokeWidth="2.4" />
      <path d="M54,56 Q90,34 126,56" fill="none" stroke="#FFC928" strokeWidth="6" />
      <path d="M58,44 Q90,26 122,44" fill="none" stroke="#D92720" strokeWidth="4.5" />
      {/* Kalgi Plume & Jewel */}
      <path d="M92,24 L100,8 L109,26 Z" fill="#FFC928" stroke="#191512" strokeWidth="2" strokeLinejoin="round" />
      <circle cx="96" cy="27" r="4.5" fill="#D92720" stroke="#FFC928" strokeWidth="1.5" />
    </g>
  </svg>
);

export const HeroSection: React.FC = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  const { navigate } = useRouter();

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_DISHES.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, []);

  const currentDish = HERO_DISHES[activeSlide];

  return (
    <section className="relative w-full h-[100svh] min-h-[580px] bg-[#DF4B1D] overflow-hidden flex flex-col justify-start select-none">
      {/* Left & Right 44px Geometric Diamond Strips on Desktop (exact My Delhi framing) */}
      <div
        className="hidden lg:block absolute inset-y-0 left-0 w-[44px] diamond-strip-y z-20 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="hidden lg:block absolute inset-y-0 right-0 w-[44px] diamond-strip-y z-20 pointer-events-none"
        aria-hidden="true"
      />

      {/* Top Giant Keystone-Perspective Mirrored Wordmark (MY DELHI | IHLED YM silhouette) */}
      <div className="relative z-10 w-full max-w-[1340px] mx-auto px-3 sm:px-6 lg:px-14 pt-3 sm:pt-4">
        <svg
          viewBox="0 0 1200 340"
          className="w-full h-auto max-h-[34vh] sm:max-h-[42vh] overflow-visible"
          aria-label="BAWAAAL FOOD"
        >
          {/* Left Half: Top pinned flat along y=0, bottom sweeps upward toward center */}
          <g transform="translate(0, 14)">
            {ARCH_LETTERS.map((l, idx) => (
              <g key={`l-${idx}`} transform={`translate(${l.x}, 0) scale(${l.sx}, ${l.sy})`}>
                {/* Solid Charcoal 3D Extrude Shadow */}
                {[12, 9, 6, 3].map((off) => (
                  <text
                    key={`ls-${off}`}
                    x={off * 0.45}
                    y={-15 + off * 0.65}
                    dominantBaseline="text-before-edge"
                    className="font-poster uppercase"
                    fontSize="102"
                    fill="#191512"
                  >
                    {l.ch}
                  </text>
                ))}
                {/* Haldi/Saffron Gold Letterface */}
                <text
                  x="0"
                  y="-15"
                  dominantBaseline="text-before-edge"
                  className="font-poster uppercase"
                  fontSize="102"
                  fill="#FBB417"
                >
                  {l.ch}
                </text>
              </g>
            ))}
          </g>

          {/* Right Half: Exact Horizontal Mirror around x=600 */}
          <g transform="translate(1200, 14) scale(-1, 1)">
            {ARCH_LETTERS.map((l, idx) => (
              <g key={`r-${idx}`} transform={`translate(${l.x}, 0) scale(${l.sx}, ${l.sy})`}>
                {[12, 9, 6, 3].map((off) => (
                  <text
                    key={`rs-${off}`}
                    x={off * 0.45}
                    y={-15 + off * 0.65}
                    dominantBaseline="text-before-edge"
                    className="font-poster uppercase"
                    fontSize="102"
                    fill="#191512"
                  >
                    {l.ch}
                  </text>
                ))}
                <text
                  x="0"
                  y="-15"
                  dominantBaseline="text-before-edge"
                  className="font-poster uppercase"
                  fontSize="102"
                  fill="#FBB417"
                >
                  {l.ch}
                </text>
              </g>
            ))}
          </g>
        </svg>
      </div>

      {/* Center Starburst & Flanking Devanagari (tucked cleanly into the arch notch) */}
      <div className="relative z-10 flex-1 flex items-center justify-center max-w-[1280px] w-full mx-auto px-3 sm:px-8 lg:px-16 -mt-8 sm:-mt-20 lg:-mt-24">
        <div className="w-full flex items-center justify-center gap-3 sm:grid sm:grid-cols-12 sm:gap-0">
          {/* Left Devanagari */}
          <div className="sm:col-span-3 flex justify-end sm:pr-4">
            <span className="font-hindi font-bold text-[#191512] text-2xl sm:text-4xl lg:text-[50px] whitespace-nowrap">
              बवाल
            </span>
          </div>

          {/* Center Giant Starburst + Oversized Dish Cutout */}
          <div className="sm:col-span-6 relative flex items-center justify-center">
            <button
              type="button"
              onClick={() => navigate('/menu', { category: currentDish.category })}
              title={`Explore ${currentDish.dishName}`}
              className="group relative w-[200px] h-[200px] sm:w-[360px] sm:h-[360px] lg:w-[430px] lg:h-[430px] flex items-center justify-center cursor-pointer focus:outline-none"
            >
              <svg viewBox="0 0 400 400" className="w-full h-full" aria-hidden="true">
                <polygon points={STARBURST_POINTS} fill="#FBB417" />
              </svg>

              <div className="absolute inset-0 flex items-center justify-center p-2 sm:p-4">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentDish.id}
                    src={currentDish.image}
                    alt={currentDish.dishName}
                    initial={{ opacity: 0, scale: 0.88 }}
                    animate={{ opacity: 1, scale: 1.04 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full h-full object-contain drop-shadow-[0_16px_22px_rgba(25,21,18,0.45)] group-hover:scale-110 transition-transform duration-300"
                  />
                </AnimatePresence>
              </div>
            </button>
          </div>

          {/* Right Devanagari */}
          <div className="sm:col-span-3 flex justify-start sm:pl-4">
            <span className="font-hindi font-bold text-[#191512] text-2xl sm:text-4xl lg:text-[50px] whitespace-nowrap">
              फूड
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Corner Vintage Portrait Medallions (sliced cleanly by bottom hero fold) */}
      <div
        className="hidden sm:block absolute -bottom-16 lg:-bottom-20 left-8 lg:left-20 w-36 h-36 lg:w-48 lg:h-48 z-10 pointer-events-none"
        aria-hidden="true"
      >
        <LeftHeritageMedallion />
      </div>
      <div
        className="hidden sm:block absolute -bottom-16 lg:-bottom-20 right-8 lg:right-20 w-36 h-36 lg:w-48 lg:h-48 z-10 pointer-events-none"
        aria-hidden="true"
      >
        <RightHeritageMedallion />
      </div>
    </section>
  );
};
