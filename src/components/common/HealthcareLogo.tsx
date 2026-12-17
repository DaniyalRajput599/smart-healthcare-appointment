import React from 'react';

export interface HealthcareLogoProps {
  variant?: 'full' | 'symbol' | 'wordmark';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

export const HealthcareLogo: React.FC<HealthcareLogoProps> = ({
  variant = 'full',
  size = 'md',
  className = '',
}) => {
  const sizeMap = {
    sm: { symbol: 28, text: 'text-lg', subtext: 'text-[9px]' },
    md: { symbol: 36, text: 'text-xl', subtext: 'text-[11px]' },
    lg: { symbol: 44, text: 'text-2xl', subtext: 'text-xs' },
    xl: { symbol: 54, text: 'text-3xl', subtext: 'text-sm' },
  };

  const currentSize = sizeMap[size];

  const SymbolIcon = (
    <svg
      width={currentSize.symbol}
      height={currentSize.symbol}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0 transition-transform duration-300 group-hover:scale-105"
    >
      <defs>
        <linearGradient id="logo-teal-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0D9488" />
          <stop offset="100%" stopColor="#0F766E" />
        </linearGradient>
      </defs>
      {/* Squircle Background */}
      <rect width="48" height="48" rx="14" fill="url(#logo-teal-grad)" />
      
      {/* Subtle border reflection */}
      <rect
        x="1.5"
        y="1.5"
        width="45"
        height="45"
        rx="12.5"
        stroke="#FFFFFF"
        strokeOpacity="0.25"
        strokeWidth="1.5"
      />

      {/* Vertical Cross Bar */}
      <rect x="21" y="10" width="6" height="28" rx="3" fill="#FFFFFF" fillOpacity="0.25" />

      {/* Horizontal ECG Heart Pulse Rhythm */}
      <path
        d="M 9 24 L 17 24 L 20 18 L 24 30 L 28 14 L 31 24 L 39 24"
        stroke="#FFFFFF"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Heart Pulse Accent Beacon */}
      <circle cx="28" cy="14" r="2.2" fill="#34D399" />
    </svg>
  );

  const Wordmark = (
    <div className="flex flex-col leading-none select-none">
      <div className={`font-heading font-extrabold tracking-tight ${currentSize.text} flex items-center`}>
        <span className="text-primary">Health</span>
        <span className="text-foreground">care</span>
      </div>
      <span className={`font-sans font-medium tracking-wider uppercase text-muted-foreground ${currentSize.subtext} mt-0.5`}>
        Medical Care & Queue
      </span>
    </div>
  );

  return (
    <div className={`group inline-flex items-center gap-3 ${className}`}>
      {(variant === 'full' || variant === 'symbol') && SymbolIcon}
      {(variant === 'full' || variant === 'wordmark') && Wordmark}
    </div>
  );
};
