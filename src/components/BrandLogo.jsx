import React from 'react';

/**
 * PackHaat Original Brand Logo
 * - Mark: Open parcel box whose right upper flap + negative space subtly form the letter "P".
 * - Variants: "dark" (for light header/surfaces) and "light" (for dark #153B32 footer).
 * - Compact horizontal lockup keeps tagline separate so mobile header stays crisp.
 */
export function BrandMark({ className = 'h-9 w-9', variant = 'dark' }) {
  const isLight = variant === 'light';
  const primaryFill = isLight ? '#FAF7F0' : '#153B32';
  const flapFill = isLight ? '#E8D7BD' : '#E8D7BD';
  const accentFill = '#A63F20';
  const counterFill = isLight ? '#153B32' : '#FAF7F0';

  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Left box spine / P vertical stem */}
      <path d="M5 10.5L12.5 6.5V34L5 30V10.5Z" fill={flapFill} />
      {/* Upper open box body + folded right flap forming P bowl */}
      <path
        d="M12.5 6.5H25C30.5228 6.5 35 10.9772 35 16.5C35 22.0228 30.5228 26.5 25 26.5H12.5V6.5Z"
        fill={primaryFill}
      />
      {/* Open box interior / negative-space counter of P */}
      <path
        d="M17.2 11.2H24.4C27.3271 11.2 29.7 13.5729 29.7 16.5C29.7 19.4271 27.3271 21.8 24.4 21.8H17.2V11.2Z"
        fill={counterFill}
      />
      {/* Lower open parcel base flap fold */}
      <path d="M12.5 26.5H26.5L31 31L12.5 34V26.5Z" fill={accentFill} />
    </svg>
  );
}

export default function BrandLogo({ variant = 'dark', showBangla = true, size = 'md' }) {
  const isLight = variant === 'light';
  const markSize = size === 'sm' ? 'h-8 w-8' : 'h-9 w-9';
  const textSize = size === 'sm' ? 'text-xl' : 'text-[22px]';

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <BrandMark className={markSize} variant={variant} />
      <span className="flex items-baseline gap-1.5 leading-none">
        <span
          className={`font-sans font-bold tracking-tight ${textSize} ${
            isLight ? 'text-[#FAF7F0]' : 'text-[#153B32]'
          }`}
        >
          PackHaat
        </span>
        {showBangla && (
          <span
            className={`hidden sm:inline text-xs font-medium tracking-normal ${
              isLight ? 'text-[#E8D7BD]' : 'text-[#56655F]'
            }`}
          >
            প্যাকহাট
          </span>
        )}
      </span>
    </span>
  );
}
