import { useEffect } from 'react';
import { Info, X } from 'lucide-react';
import { ABILITY_SCORES_GUIDE } from '../data/dndData';

const STAT_BY_CODE = Object.fromEntries(
  ABILITY_SCORES_GUIDE.map((s) => [s.code.toUpperCase(), s]),
);

const STAT_CODE_REGEX = /\b(STR|DEX|CON|INT|WIS|CHA)\b/g;

/**
 * Clickable stat chip (e.g., STR, DEX, INT) that opens the mini stat popup.
 * Uses e.stopPropagation() so it works cleanly inside clickable ChoiceCards.
 */
export function StatBadge({ code, onStatClick, compact = false }) {
  const clean = (code || '').toUpperCase();
  const stat = STAT_BY_CODE[clean];
  if (!stat) return null;

  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onStatClick?.(clean);
      }}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.stopPropagation();
        }
      }}
      title={`Click to view ${stat.name} (${stat.code}) description & utility`}
      aria-label={`View ${stat.name} stat description`}
      className={`inline-flex items-center gap-1 font-pixel border transition-all cursor-pointer hover:brightness-125 hover:-translate-y-px active:translate-y-0 ${
        compact ? 'text-[0.46rem] px-1.5 py-0.5' : 'text-[0.52rem] px-2 py-1'
      }`}
      style={{
        borderColor: `${stat.accent}cc`,
        color: stat.accent,
        backgroundColor: 'rgba(16, 24, 32, 0.9)',
        boxShadow: `0 0 8px ${stat.accent}22`,
      }}
    >
      <span>{stat.code}</span>
      {!compact && <Info className="w-2.5 h-2.5 opacity-80" />}
    </button>
  );
}

/**
 * Renders a string like "STR / DEX" or "INT, WIS, CHA" as clickable StatBadge chips.
 */
export function StatLinksGroup({ statString, onStatClick, compact = false }) {
  if (!statString) return null;
  const matches = statString.match(STAT_CODE_REGEX);
  if (!matches || matches.length === 0) {
    return <span>{statString}</span>;
  }

  const separator = statString.includes('/') ? '/' : ',';

  return (
    <span className="inline-flex flex-wrap items-center gap-1">
      {matches.map((code, idx) => (
        <span key={`${code}-${idx}`} className="inline-flex items-center gap-1">
          <StatBadge code={code} onStatClick={onStatClick} compact={compact} />
          {idx < matches.length - 1 && (
            <span className="text-[#7E96A7] font-pixel text-[0.44rem]">{separator}</span>
          )}
        </span>
      ))}
    </span>
  );
}

/**
 * Compact pop-up mini menu showing a single Ability Score's description & utility.
 */
export function StatPopupModal({ statCode, onClose, onSelectStat }) {
  useEffect(() => {
    if (!statCode) return;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [statCode, onClose]);

  if (!statCode) return null;
  const stat = STAT_BY_CODE[statCode.toUpperCase()];
  if (!stat) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-[#0a1017]/70 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="stat-popup-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="rpg-panel animate-rpg-in w-full max-w-md overflow-hidden"
        style={{ borderColor: stat.accent }}
      >
        <span className="rpg-corner rpg-corner-tl" />
        <span className="rpg-corner rpg-corner-tr" />
        <span className="rpg-corner rpg-corner-bl" />
        <span className="rpg-corner rpg-corner-br" />

        {/* Header */}
        <div className="flex items-center justify-between gap-3 px-4 py-3 border-b-2 border-[#8A6C36]/70 bg-[#1B2C38]">
          <div className="flex items-center gap-2.5">
            <span
              className="font-pixel text-[0.65rem] px-2 py-1 border bg-[#101820]"
              style={{ borderColor: stat.accent, color: stat.accent }}
            >
              {stat.code}
            </span>
            <h3
              id="stat-popup-title"
              className="font-display text-lg font-bold text-[#F1ECE1] leading-none"
            >
              {stat.name}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close stat popup"
            className="p-1 text-[#9EB3C2] hover:text-[#E6C67E] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-5 space-y-3">
          <p className="text-sm font-semibold" style={{ color: stat.accent }}>
            {stat.tagline}
          </p>
          <p className="text-xs sm:text-sm text-[#DDE7EE] leading-relaxed">
            {stat.practical}
          </p>

          <div className="rpg-panel-deep p-3 space-y-1.5 text-xs">
            <div className="flex gap-2">
              <span className="font-pixel text-[0.46rem] text-[#9EB3C2] shrink-0 pt-0.5">
                SKILLS:
              </span>
              <span className="text-[#F1ECE1]">{stat.skills.join(', ')}</span>
            </div>
            <div className="flex gap-2">
              <span className="font-pixel text-[0.46rem] text-[#9EB3C2] shrink-0 pt-0.5">
                SAVES:
              </span>
              <span className="text-[#CBD7E0]">{stat.saves}</span>
            </div>
            <div className="flex gap-2">
              <span className="font-pixel text-[0.46rem] text-[#A78BFA] shrink-0 pt-0.5">
                KEY FOR:
              </span>
              <span className="text-[#DDD6FE]">{stat.bestFor.join(', ')}</span>
            </div>
          </div>

          {/* Quick switch between all 6 stats inside the mini popup */}
          <div className="pt-1 flex flex-wrap items-center gap-1.5">
            {ABILITY_SCORES_GUIDE.map((s) => {
              const active = s.code === stat.code;
              return (
                <button
                  key={s.code}
                  type="button"
                  onClick={() => onSelectStat?.(s.code)}
                  className={`font-pixel text-[0.45rem] px-2 py-1 border cursor-pointer transition-colors ${
                    active
                      ? 'bg-[#243B4A] border-[#E6C67E] text-[#FFF8E7]'
                      : 'bg-[#101820] border-[#2C4759] text-[#8FA7B8] hover:border-[#C9A25B] hover:text-[#E6C67E]'
                  }`}
                >
                  {s.code}
                </button>
              );
            })}
          </div>
        </div>

        {/* Footer */}
        <div className="px-4 py-3 border-t-2 border-[#8A6C36]/70 bg-[#141D26] flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rpg-btn-secondary px-4 py-2 text-[0.54rem]"
          >
            CLOSE
          </button>
        </div>
      </div>
    </div>
  );
}
