interface BrandMarkProps {
  inverted?: boolean;
  size?: 'sm' | 'md';
}

export function BrandMark({ inverted = false, size = 'md' }: BrandMarkProps) {
  const iconBox = size === 'sm' ? 'h-8 w-8' : 'h-9 w-9';
  const textSize = size === 'sm' ? 'text-[17px]' : 'text-[19px]';

  return (
    <div className="flex items-center gap-2.5 select-none">
      <div
        className={`${iconBox} rounded-xl flex items-center justify-center shrink-0 transition-transform duration-200 ${
          inverted
            ? 'bg-white/14 text-white ring-1 ring-white/20'
            : 'bg-[#087F5B] text-white shadow-sm shadow-[#087F5B]/20'
        }`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
          <path
            d="M12 3C7.58 3 4 6.58 4 11c0 5.25 6.4 9.25 7.45 9.86a1.1 1.1 0 0 0 1.1 0C13.6 20.25 20 16.25 20 11c0-4.42-3.58-8-8-8Z"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path
            d="M7.5 11.5h2.2l1.3-2.8 2 5.4 1.3-2.6h2.2"
            stroke={inverted ? '#7FE0C5' : '#DDF4E8'}
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <span
        className={`${textSize} font-display font-extrabold tracking-tight whitespace-nowrap shrink-0 ${
          inverted ? 'text-white' : 'text-[#202B27] dark:text-[#ECF4F0]'
        }`}
      >
        VitalSprings
      </span>
    </div>
  );
}
