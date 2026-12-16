import edcLogo from '../assets/EDC.jpeg';

/**
 * CampusSync brand lockup featuring the official EDC Logo.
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
        className={`${iconDimensions} rounded-full bg-white p-0.5 overflow-hidden border ${
          isDarkSurface ? 'border-white/25 shadow-lg shadow-black/25' : 'border-gray-200 shadow-sm'
        } flex items-center justify-center shrink-0`}
      >
        <img
          src={edcLogo}
          alt="EDC Logo"
          className="w-full h-full object-contain rounded-full"
        />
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
