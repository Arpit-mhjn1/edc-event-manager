/**
 * Custom CampusSync SVG mark + brand lockup replacing boxed JPEG logos.
 */
const BrandLogo = ({
  variant = 'light',
  subtitle = 'Campus Event & EDC Management Portal',
  showSubtitle = true,
  size = 'md',
}) => {
  const isDarkSurface = variant === 'dark';
  const iconDimensions = size === 'sm' ? 'w-9 h-9' : size === 'lg' ? 'w-12 h-12' : 'w-10 h-10';
  const titleSize = size === 'sm' ? 'text-base' : size === 'lg' ? 'text-2xl' : 'text-lg sm:text-xl';

  return (
    <div className="inline-flex items-center gap-3 min-w-0">
      <div
        className={`${iconDimensions} rounded-xl bg-dark-900 border ${
          isDarkSurface ? 'border-white/15 shadow-lg shadow-black/25' : 'border-gray-200 shadow-sm'
        } flex items-center justify-center shrink-0`}
      >
        <svg viewBox="0 0 64 64" className="w-full h-full p-1" fill="none" aria-hidden="true">
          <rect x="11" y="16" width="42" height="36" rx="9" stroke="#F8FAFC" strokeWidth="4" />
          <path d="M11 25C11 20.0294 15.0294 16 20 16H44C48.9706 16 53 20.0294 53 25V28H11V25Z" fill="#84CC16" />
          <path d="M22 10V19M42 10V19" stroke="#84CC16" strokeWidth="4" strokeLinecap="round" />
          <path
            d="M32 32.5L34.3 38.2L40 40.5L34.3 42.8L32 48.5L29.7 42.8L24 40.5L29.7 38.2L32 32.5Z"
            fill="#A3E635"
          />
        </svg>
      </div>
      <div className="min-w-0 leading-tight">
        <div
          className={`font-display font-extrabold tracking-tight truncate ${titleSize} ${
            isDarkSurface ? 'text-white' : 'text-gray-900'
          }`}
        >
          Campus<span className={isDarkSurface ? 'text-primary-400' : 'text-primary-600'}>Sync</span>
        </div>
        {showSubtitle && subtitle && (
          <div
            className={`text-[11px] font-medium truncate mt-0.5 ${
              isDarkSurface ? 'text-gray-300' : 'text-gray-500'
            }`}
          >
            {subtitle}
          </div>
        )}
      </div>
    </div>
  );
};

export default BrandLogo;
