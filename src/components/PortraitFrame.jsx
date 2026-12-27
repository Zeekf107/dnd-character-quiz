import { getPortraitUrl } from '../utils/portraitRegistry';
import RpgIcon from './RpgIcon';

/**
 * Framed 32-bit RPG portrait with ornate gold corners.
 * Uses a real generated image when available under src/assets/portraits/,
 * optionally falls back to a secondary key (e.g. approved species portrait),
 * and otherwise renders a bespoke emblem crest matching the slate-and-gold UI.
 */
export default function PortraitFrame({
  portraitKey,
  fallbackPortraitKey,
  icon = 'Sparkles',
  accent = '#C9A25B',
  label,
  sublabel,
  alt = 'Character portrait',
  className = '',
  compact = false,
}) {
  const primaryUrl = getPortraitUrl(portraitKey);
  const fallbackUrl = !primaryUrl && fallbackPortraitKey ? getPortraitUrl(fallbackPortraitKey) : null;
  const resolvedUrl = primaryUrl || fallbackUrl;
  const isFallbackSpecies = !primaryUrl && Boolean(fallbackUrl);

  return (
    <div
      className={`rpg-panel-deep relative overflow-hidden portrait-scanlines aspect-square ${className}`}
      style={{
        borderColor: '#C9A25B',
      }}
    >
      {/* Ornate pixel corners */}
      <span className="rpg-corner rpg-corner-tl" />
      <span className="rpg-corner rpg-corner-tr" />
      <span className="rpg-corner rpg-corner-bl" />
      <span className="rpg-corner rpg-corner-br" />

      {resolvedUrl ? (
        <>
          <img
            src={resolvedUrl}
            alt={alt}
            className="w-full h-full object-cover object-top transition-transform duration-300"
          />
          {/* Subtle vignette for frame cohesion */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 35%, transparent 52%, rgba(14, 21, 28, 0.55) 100%)',
            }}
          />
          {/* Show a crisp crest badge only when falling back to the species portrait */}
          {isFallbackSpecies && icon && (
            <div
              className="absolute bottom-2 right-2 flex items-center justify-center border-2 border-[#C9A25B] bg-[#141D26]/90 shadow-lg"
              style={{
                width: compact ? '2rem' : '2.6rem',
                height: compact ? '2rem' : '2.6rem',
                boxShadow: `0 0 14px ${accent}55`,
              }}
              title={label || 'Selected crest'}
            >
              <RpgIcon
                name={icon}
                className={compact ? 'w-4 h-4' : 'w-5 h-5'}
                style={{ color: accent }}
              />
            </div>
          )}
        </>
      ) : (
        /* Ornate Emblem Fallback Frame */
        <div
          className="relative w-full h-full flex flex-col items-center justify-center p-3 text-center"
          style={{
            background: `radial-gradient(circle at 50% 42%, ${accent}2b 0%, rgba(36, 59, 74, 0.92) 48%, rgba(16, 25, 34, 0.98) 100%)`,
          }}
        >
          {/* Decorative arcane ring */}
          <div
            className="relative flex items-center justify-center rounded-full border-2 border-dashed mb-2"
            style={{
              width: compact ? '3.4rem' : '5.5rem',
              height: compact ? '3.4rem' : '5.5rem',
              borderColor: `${accent}88`,
              boxShadow: `inset 0 0 22px ${accent}28, 0 0 20px ${accent}20`,
            }}
          >
            <div
              className="flex items-center justify-center rounded-full border"
              style={{
                width: compact ? '2.5rem' : '4.2rem',
                height: compact ? '2.5rem' : '4.2rem',
                borderColor: '#C9A25B88',
                backgroundColor: 'rgba(20, 29, 38, 0.8)',
              }}
            >
              <RpgIcon
                name={icon}
                className={compact ? 'w-5 h-5' : 'w-9 h-9'}
                style={{ color: accent }}
              />
            </div>
          </div>

          {!compact && label && (
            <span
              className="font-pixel text-[0.55rem] tracking-wider uppercase leading-relaxed px-2"
              style={{ color: '#E6C67E' }}
            >
              {label}
            </span>
          )}
          {!compact && sublabel && (
            <span className="mt-1 text-[0.65rem] text-[#9EB3C2] tracking-wide">
              {sublabel}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
