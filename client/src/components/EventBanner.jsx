import { useState } from 'react';

const BANNER_GRADIENTS = [
  'from-dark-900 via-dark-800 to-primary-900',
  'from-primary-900 via-dark-900 to-dark-800',
  'from-dark-950 via-primary-900 to-primary-700',
];

/**
 * Cohesive event card banner with Luma-style floating date pill, price tag,
 * and automatic Canva-inspired gradient fallback when no banner_url is set.
 */
const EventBanner = ({ event, index = 0, heightClass = 'h-48' }) => {
  const [imgError, setImgError] = useState(false);

  const eventDate = event.start_time ? new Date(event.start_time) : null;
  const monthLabel = eventDate
    ? eventDate.toLocaleDateString('en-US', { month: 'short' }).toUpperCase()
    : 'TBA';
  const dayLabel = eventDate ? eventDate.toLocaleDateString('en-US', { day: '2-digit' }) : '--';
  const gradient = BANNER_GRADIENTS[index % BANNER_GRADIENTS.length];
  const hasImage = Boolean(event.banner_url) && !imgError;

  return (
    <div className={`relative ${heightClass} overflow-hidden bg-gradient-to-br ${gradient}`}>
      {hasImage ? (
        <img
          src={event.banner_url}
          alt={event.title}
          onError={() => setImgError(true)}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      ) : (
        <div className="absolute inset-0 bg-dot-grid opacity-80 flex flex-col justify-end p-5">
          <div className="absolute -right-8 -top-8 w-36 h-36 rounded-full bg-primary-400/20 blur-2xl" />
          <div className="absolute left-1/3 bottom-0 w-44 h-24 rounded-full bg-primary-500/15 blur-2xl" />
          <span className="text-[11px] font-bold uppercase tracking-widest text-primary-400 mb-1">
            {event.event_type || 'CampusSync Event'}
          </span>
          <p className="text-white/95 font-display font-bold text-lg leading-snug line-clamp-2 pr-14">
            {event.title}
          </p>
        </div>
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent pointer-events-none" />

      {/* Floating Luma-style date badge */}
      <div className="absolute top-3.5 left-3.5 z-10 bg-white/95 backdrop-blur-sm rounded-xl px-2.5 py-1.5 text-center shadow-md min-w-[46px]">
        <div className="text-[10px] font-extrabold tracking-wider text-primary-600 leading-none">
          {monthLabel}
        </div>
        <div className="text-base font-extrabold text-gray-900 leading-tight mt-0.5">
          {dayLabel}
        </div>
      </div>

      {/* Price pill */}
      <div className="absolute top-3.5 right-3.5 z-10">
        {event.is_paid ? (
          <span className="px-3 py-1 bg-amber-400 text-gray-950 rounded-full text-xs font-extrabold shadow-md">
            ₹{event.fee_amount}
          </span>
        ) : (
          <span className="px-3 py-1 bg-primary-400 text-gray-950 rounded-full text-xs font-extrabold shadow-md">
            Free
          </span>
        )}
      </div>

      {/* Committee pill */}
      <div className="absolute bottom-3.5 left-3.5 right-3.5 z-10 flex items-center justify-between gap-2">
        <span className="px-3 py-1 bg-white/15 backdrop-blur-md border border-white/25 rounded-full text-xs font-medium text-white truncate">
          {event.committee_name || 'Entrepreneurship Development Cell'}
        </span>
      </div>
    </div>
  );
};

export default EventBanner;
