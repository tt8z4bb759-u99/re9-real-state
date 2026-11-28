import { useState } from 'react';
import { cn } from '@/lib/utils';

export interface BrandLogoProps {
  variant?: 'light' | 'dark';
  className?: string;
  showTagline?: boolean;
}

function BrandLogoSvg({
  variant,
  className,
  showTagline,
}: {
  variant: 'light' | 'dark';
  className?: string;
  showTagline: boolean;
}) {
  const amberColor = '#C68B2C';
  const secondaryColor = variant === 'dark' ? '#FFFFFF' : '#2B2B2B';

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={showTagline ? '0 0 420 190' : '0 0 302 154'}
      role="img"
      aria-label="RE9 Tres Ríos Real Estate"
      className={cn('h-11 w-auto shrink-0 select-none', className)}
    >
      {/* Letter R — open top-left geometric form */}
      <path
        d="M 4 6 H 58 C 85 6 104 26 104 51 C 104 71 93 86 76 92 L 105 148 H 76 L 48 93 H 32 V 148 H 4 V 67 H 56 C 69 67 77 59 77 49.5 C 77 40 69 32 56 32 H 4 Z"
        fill={amberColor}
      />

      {/* Letter E — extended central horizontal bar */}
      <path
        d="M 115 6 H 184 V 32 H 142 V 67 H 202 V 93 H 142 V 122 H 184 V 148 H 115 Z"
        fill={amberColor}
      />

      {/* Key-shaped 9 — circular bow with keyhole + slanted bit & twin key teeth */}
      <path
        fillRule="evenodd"
        d="M 252 6 C 276.3 6 296 25.7 296 50 C 296 74.3 276.3 94 252 94 C 227.7 94 208 74.3 208 50 C 208 25.7 227.7 6 252 6 Z M 252 32 C 242.1 32 234 40.1 234 50 C 234 59.9 242.1 68 252 68 C 261.9 68 270 59.9 270 50 C 270 40.1 261.9 32 252 32 Z"
        fill={amberColor}
      />
      <path
        d="M 293 66 L 261 148 H 233 L 237.8 135.7 L 223.8 130.3 L 228.0 119.6 L 242.0 125.0 L 245.3 116.6 L 231.3 111.2 L 235.5 100.6 L 249.5 106.0 L 256.0 89.5 Z"
        fill={amberColor}
      />

      {showTagline && (
        <>
          {/* Official "Tres Ríos" mark */}
          <text
            x="279"
            y="147"
            fill={secondaryColor}
            fontFamily="Georgia, 'Times New Roman', serif"
            fontStyle="italic"
            fontWeight="700"
            fontSize="31"
            letterSpacing="0.4"
          >
            Tres Ríos
          </text>

          {/* Horizontal contrast rule under R and E */}
          <rect x="4" y="164" width="180" height="20" fill={secondaryColor} />

          {/* Bold uppercase REAL ESTATE wordmark */}
          <text
            x="195"
            y="184"
            fill={secondaryColor}
            fontFamily="'Montserrat', 'Plus Jakarta Sans', system-ui, sans-serif"
            fontWeight="800"
            fontSize="26"
            letterSpacing="4.1"
          >
            REAL ESTATE
          </text>
        </>
      )}
    </svg>
  );
}

export function BrandLogo({
  variant = 'light',
  className,
  showTagline = true,
}: BrandLogoProps) {
  const [imageError, setImageError] = useState(false);

  if (variant === 'light' && showTagline && !imageError) {
    return (
      <img
        src="/logo-re9.png"
        alt="RE9 Tres Ríos Real Estate"
        onError={() => setImageError(true)}
        className={cn('h-11 w-auto shrink-0 object-contain select-none', className)}
      />
    );
  }

  return (
    <BrandLogoSvg
      variant={variant}
      className={className}
      showTagline={showTagline}
    />
  );
}

export default BrandLogo;
