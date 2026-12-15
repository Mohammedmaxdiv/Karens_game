import { useState } from 'react';
import { UserCheck, UserX } from 'lucide-react';
import type { WorldItem } from '../data/worlds';

interface WorldCardProps {
  world: WorldItem;
  characterName?: string;
  isSelected: boolean;
  onSelect: (world: WorldItem) => void;
}

function AstralThroneFallbackArt() {
  return (
    <svg
      viewBox="0 0 400 260"
      className="h-full w-full object-cover"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="astralSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#080b16" />
          <stop offset="60%" stopColor="#0f1529" />
          <stop offset="100%" stopColor="#070911" />
        </linearGradient>
        <radialGradient id="astralMoon" cx="50%" cy="40%" r="45%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="35%" stopColor="#f5d77f" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#d4af37" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="goldGate" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f7e29c" />
          <stop offset="100%" stopColor="#9c7a1c" />
        </linearGradient>
      </defs>
      <rect width="400" height="260" fill="url(#astralSky)" />
      <circle cx="200" cy="96" r="78" fill="url(#astralMoon)" />
      <circle cx="200" cy="96" r="24" fill="#ffffff" fillOpacity="0.9" />
      <circle cx="200" cy="96" r="46" fill="none" stroke="#d4af37" strokeOpacity="0.45" strokeWidth="1" />
      <circle cx="200" cy="96" r="64" fill="none" stroke="#ffffff" strokeOpacity="0.2" strokeDasharray="3 5" strokeWidth="1" />
      <g fill="#ffffff" fillOpacity="0.7">
        <circle cx="52" cy="44" r="1.3" />
        <circle cx="114" cy="28" r="1" />
        <circle cx="310" cy="38" r="1.4" />
        <circle cx="356" cy="76" r="1.1" />
        <circle cx="76" cy="118" r="1" />
        <circle cx="332" cy="126" r="1.2" />
      </g>
      <path d="M0 210 Q105 182 200 198 T400 186 L400 260 L0 260 Z" fill="#090c18" />
      <path d="M135 205 L152 146 L166 154 L166 205 Z" fill="#13192e" stroke="#d4af37" strokeOpacity="0.4" strokeWidth="0.9" />
      <path d="M265 205 L248 146 L234 154 L234 205 Z" fill="#13192e" stroke="#d4af37" strokeOpacity="0.4" strokeWidth="0.9" />
      <path d="M174 206 L174 132 Q200 108 226 132 L226 206" fill="none" stroke="url(#goldGate)" strokeWidth="2.4" />
      <path d="M188 206 L188 148 Q200 132 212 148 L212 206" fill="#d4af37" fillOpacity="0.14" />
      <line x1="200" y1="120" x2="200" y2="206" stroke="#f5d77f" strokeOpacity="0.35" strokeWidth="1" />
    </svg>
  );
}

export function WorldCard({
  world,
  characterName,
  isSelected,
  onSelect,
}: WorldCardProps) {
  const [imageError, setImageError] = useState(false);
  const isComingSoon = world.status === 'coming_soon';
  const hasRegistered = Boolean(characterName && characterName.trim().length > 0);

  return (
    <button
      type="button"
      onClick={() => onSelect(world)}
      aria-pressed={isSelected}
      className={`group relative flex flex-col overflow-hidden rounded-xl border text-right transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5d77f] ${
        isSelected
          ? 'border-[#f5d77f] bg-[#0a0d17]/90 shadow-[0_0_28px_rgba(212,175,55,0.28)] -translate-y-0.5'
          : 'border-[#d4af37]/30 bg-[#070912]/80 hover:border-[#f5d77f]/70 hover:bg-[#0a0d17]/88 hover:-translate-y-0.5'
      }`}
    >
      {/* Artwork container */}
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#d4af37]/20 bg-[#090c17]">
        {world.imageSrc && !imageError ? (
          <img
            src={world.imageSrc}
            alt={world.nameAr}
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className={`h-full w-full object-cover transition-transform duration-300 group-hover:scale-105 ${
              isComingSoon ? 'opacity-65 saturate-75' : 'opacity-95'
            }`}
          />
        ) : (
          <div className={isComingSoon ? 'h-full w-full opacity-75' : 'h-full w-full'}>
            <AstralThroneFallbackArt />
          </div>
        )}

        {/* Measured scrim for crisp edge blend */}
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070912] via-[#070912]/25 to-transparent"
          aria-hidden="true"
        />

        {/* World index in top-right (subtle unboxed typographic mark) */}
        <div className="pointer-events-none absolute top-3 right-3 text-xs font-medium tracking-wide text-white/85 drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)]">
          0{world.order}
        </div>

        {/* Coming soon label (clean unboxed bar, strictly Gold & White) */}
        {isComingSoon && (
          <div className="pointer-events-none absolute top-3 left-3 border-b border-[#f5d77f]/75 bg-[#05070d]/80 px-2.5 py-0.5 text-xs font-bold tracking-wide text-[#f5d77f]">
            قريباً
          </div>
        )}
      </div>

      {/* Card Content */}
      <div className="flex flex-1 flex-col justify-between gap-3 p-4">
        <div className="space-y-1.5">
          <div className="flex items-baseline justify-between gap-2">
            <h2 className="text-lg font-bold tracking-tight text-white transition-colors group-hover:text-[#f5d77f]">
              {world.nameAr}
            </h2>
            {world.nameEn && (
              <span className="font-display-karins shrink-0 text-xs font-bold tracking-[0.18em] text-[#d4af37]">
                {world.nameEn}
              </span>
            )}
          </div>

          <p className="line-clamp-2 text-sm leading-relaxed text-white/75">
            {world.description}
          </p>
        </div>

        {/* Hairline divider + Player registration state */}
        <div className="flex items-center justify-between border-t border-white/10 pt-2.5 text-xs">
          {hasRegistered ? (
            <div className="flex items-center gap-1.5 font-medium text-[#f5d77f]">
              <UserCheck className="h-3.5 w-3.5 shrink-0 text-[#d4af37]" aria-hidden="true" />
              <span className="truncate">{characterName}</span>
            </div>
          ) : (
            <div className="flex items-center gap-1.5 text-white/60">
              <UserX className="h-3.5 w-3.5 shrink-0 text-[#d4af37]/75" aria-hidden="true" />
              <span>لم يتم التسجيل</span>
            </div>
          )}

          {isSelected && (
            <span className="font-semibold text-[#f5d77f]">مُختار</span>
          )}
        </div>
      </div>
    </button>
  );
}
