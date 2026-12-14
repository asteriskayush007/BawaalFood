import React from 'react';

/**
 * Global SVG clip-path definitions rendered once at the root so cards,
 * badges, and Jharokha arched frames can reference them cleanly.
 */
export const GlobalSvgDefs: React.FC = () => (
  <svg width="0" height="0" className="absolute pointer-events-none" aria-hidden="true">
    <defs>
      {/* Mughal / Jharokha arch silhouette matching My Delhi vertical showcase cards */}
      <clipPath id="jharokha-arch" clipPathUnits="objectBoundingBox">
        <path d="M 0,1 L 0,0.34 C 0,0.16 0.16,0.10 0.34,0.07 C 0.44,0.05 0.48,0.02 0.5,0 C 0.52,0.02 0.56,0.05 0.66,0.07 C 0.84,0.10 1,0.16 1,0.34 L 1,1 Z" />
      </clipPath>
      {/* Scalloped sticker badge */}
      <clipPath id="scallop-badge" clipPathUnits="objectBoundingBox">
        <polygon points="0.5,0 0.62,0.08 0.77,0.04 0.83,0.18 0.96,0.23 0.92,0.38 1,0.5 0.92,0.62 0.96,0.77 0.83,0.82 0.77,0.96 0.62,0.92 0.5,1 0.38,0.92 0.23,0.96 0.17,0.82 0.04,0.77 0.08,0.62 0,0.5 0.08,0.38 0.04,0.23 0.17,0.18 0.23,0.04 0.38,0.08" />
      </clipPath>
    </defs>
  </svg>
);

interface ScallopDividerProps {
  topColor: string;
  bottomColor: string;
  flip?: boolean;
  className?: string;
}

/**
 * Festive scalloped circle transition between two color-blocked sections.
 */
export const ScallopDivider: React.FC<ScallopDividerProps> = ({
  topColor,
  bottomColor,
  flip = false,
  className = '',
}) => (
  <div
    className={`relative w-full overflow-hidden leading-none select-none pointer-events-none ${className}`}
    style={{ backgroundColor: bottomColor, height: '24px' }}
    aria-hidden="true"
  >
    <div
      className="w-full h-full"
      style={{
        backgroundImage: `radial-gradient(circle at 18px ${flip ? '24px' : '0px'}, ${topColor} 18px, transparent 19px)`,
        backgroundSize: '36px 24px',
        backgroundRepeat: 'repeat-x',
      }}
    />
  </div>
);

interface HexButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'cream' | 'yellow' | 'red' | 'dark' | 'green';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

const HEX_VARIANT_FILL: Record<NonNullable<HexButtonProps['variant']>, string> = {
  cream: '#FFF4DF',
  yellow: '#FFC928',
  red: '#D92720',
  dark: '#191512',
  green: '#164B35',
};

const HEX_VARIANT_TEXT: Record<NonNullable<HexButtonProps['variant']>, string> = {
  cream: 'text-[#191512] hover:text-[#D92720]',
  yellow: 'text-[#191512]',
  red: 'text-[#FFF4DF]',
  dark: 'text-[#FFC928]',
  green: 'text-[#FFF4DF]',
};

const HEX_SIZE_CLASSES: Record<NonNullable<HexButtonProps['size']>, string> = {
  sm: 'px-6 py-2 text-[11px]',
  md: 'px-7 py-2.5 text-xs',
  lg: 'px-9 py-3.5 text-sm',
};

/**
 * Hexagonal / chamfered ticket-frame button inspired directly by My Delhi's
 * outlined BOOK A TABLE / ABOUT US buttons (SVG polygon border + hard shadow).
 */
export const HexButton: React.FC<HexButtonProps> = ({
  variant = 'cream',
  size = 'md',
  className = '',
  children,
  ...props
}) => {
  const fill = HEX_VARIANT_FILL[variant];
  return (
    <button
      {...props}
      className={`group relative inline-flex items-center justify-center font-display font-extrabold uppercase tracking-[0.12em] cursor-pointer transition-transform duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 disabled:opacity-50 ${HEX_SIZE_CLASSES[size]} ${HEX_VARIANT_TEXT[variant]} ${className}`}
    >
      {/* Hard offset charcoal shadow polygon */}
      <svg
        viewBox="0 0 200 50"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full translate-x-[3px] translate-y-[3px] pointer-events-none"
        aria-hidden="true"
      >
        <polygon points="14,1 186,1 199,25 186,49 14,49 1,25" fill="#191512" />
      </svg>

      {/* Main foreground polygon */}
      <svg
        viewBox="0 0 200 50"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full pointer-events-none"
        aria-hidden="true"
      >
        <polygon
          points="14,1 186,1 199,25 186,49 14,49 1,25"
          fill={fill}
          stroke="#191512"
          strokeWidth="2.2"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      <span className="relative z-10 inline-flex items-center gap-2 whitespace-nowrap">
        {children}
      </span>
    </button>
  );
};

interface VegBadgeProps {
  isVeg: boolean;
  size?: 'sm' | 'md';
}

/**
 * Standard Indian FSSAI Veg / Non-Veg mark.
 */
export const VegBadge: React.FC<VegBadgeProps> = ({ isVeg, size = 'sm' }) => {
  const box = size === 'sm' ? 'w-4 h-4' : 'w-5 h-5';
  const inner = size === 'sm' ? 'w-2 h-2' : 'w-2.5 h-2.5';
  return (
    <span
      title={isVeg ? 'Pure Veg' : 'Non-Veg'}
      className={`inline-flex items-center justify-center ${box} border-2 bg-[#FFF9EE] shrink-0 ${
        isVeg ? 'border-[#164B35]' : 'border-[#D92720]'
      }`}
    >
      {isVeg ? (
        <span className={`${inner} rounded-full bg-[#164B35]`} />
      ) : (
        <span className="w-0 h-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-b-[7px] border-b-[#D92720]" />
      )}
    </span>
  );
};

/**
 * Centered arched wordmark lockup inspired by My Delhi's header center emblem.
 */
export const BawaalChevronLogo: React.FC<{ light?: boolean }> = ({ light = false }) => (
  <div className="inline-flex flex-col items-center justify-center select-none leading-none">
    <svg viewBox="0 0 200 54" className="w-36 sm:w-48 h-10 sm:h-12 overflow-visible" aria-label="BAWAAAL FOOD">
      {/* Bold condensed wordmark */}
      <text
        x="100"
        y="33"
        textAnchor="middle"
        className="font-poster uppercase"
        fill={light ? '#FFF4DF' : '#191512'}
        fontSize="35"
        letterSpacing="1.8"
      >
        BAWAAAL
      </text>
      <text
        x="100"
        y="48"
        textAnchor="middle"
        className="font-display uppercase"
        fill={light ? '#FFC928' : '#D92720'}
        fontSize="10"
        fontWeight="800"
        letterSpacing="4.5"
      >
        DESI FOOD • LUCKNOW
      </text>
    </svg>
  </div>
);
