import { useEffect } from 'react';
import { Compass, ShieldAlert, TrendingUp, X } from 'lucide-react';
import { getBuildProfile } from '../data/dndData';
import PortraitFrame from './PortraitFrame';
import { StatLinksGroup } from './StatLinks';

/**
 * Inspection Panel / Modal shown whenever a player clicks an option on any slide.
 * Features detailed lore/2024 traits and the two required tactile buttons:
 *   [A] APPROVE & CONTINUE
 *   [B] GO BACK
 */
export default function InspectionModal({
  item,
  categoryLabel,
  fallbackPortraitKey,
  customNoteValue,
  onCustomNoteChange,
  onApprove,
  onBack,
  onStatClick,
}) {
  useEffect(() => {
    if (!item) return;

    function handleKeyDown(e) {
      const tag = e.target?.tagName?.toLowerCase();
      const isTyping = tag === 'input' || tag === 'textarea';
      if (e.key === 'Escape') {
        e.preventDefault();
        onBack();
      } else if (e.key === 'Enter' && !isTyping) {
        e.preventDefault();
        onApprove(item);
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item, onApprove, onBack]);

  if (!item) return null;

  const isCustomPresentation = categoryLabel === 'PRESENTATION' && item.id === 'custom';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#0a1017]/82 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="inspect-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onBack();
      }}
    >
      <div className="rpg-panel animate-rpg-in w-full max-w-3xl max-h-[92vh] flex flex-col overflow-hidden">
        <span className="rpg-corner rpg-corner-tl" />
        <span className="rpg-corner rpg-corner-tr" />
        <span className="rpg-corner rpg-corner-bl" />
        <span className="rpg-corner rpg-corner-br" />

        {/* Header bar */}
        <div className="flex items-center justify-between gap-3 px-4 py-3 sm:px-6 border-b-2 border-[#8A6C36]/70 bg-[#1B2C38]/90">
          <div className="flex items-center gap-3 min-w-0">
            <span className="font-pixel text-[0.58rem] px-2 py-1 bg-[#8B5CF6]/25 border border-[#8B5CF6] text-[#DDD6FE] uppercase tracking-wider shrink-0">
              {categoryLabel}
            </span>
            {item.tag && (
              <span
                className="font-pixel text-[0.56rem] px-2 py-1 border bg-[#141D26]/80 uppercase tracking-wider truncate"
                style={{
                  borderColor: item.accent || '#C9A25B',
                  color: item.accent || '#E6C67E',
                }}
              >
                {item.tag}
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={onBack}
            aria-label="Close inspection panel"
            className="p-1.5 text-[#9EB3C2] hover:text-[#E6C67E] border border-transparent hover:border-[#C9A25B]/60 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto p-4 sm:p-6">
          <div className="grid grid-cols-1 md:grid-cols-[210px_1fr] gap-5 items-start">
            {/* Portrait Column */}
            <div className="mx-auto w-44 sm:w-52 md:w-full shrink-0">
              <PortraitFrame
                portraitKey={item.portraitKey}
                fallbackPortraitKey={fallbackPortraitKey}
                icon={item.icon}
                accent={item.accent || '#C9A25B'}
                label={item.name}
                sublabel={item.primaryStat ? `PRIMARY: ${item.primaryStat}` : item.originFeat ? 'ORIGIN FEAT' : item.size || '2024 PHB'}
                alt={`${item.name} portrait`}
              />
              {(item.size || item.speed || item.hitDie || item.primaryStat) && (
                <div className="mt-3 rpg-panel-deep p-2.5 space-y-1.5">
                  {item.primaryStat && (
                    <div className="flex items-center justify-between gap-2 text-[0.72rem]">
                      <span className="font-pixel text-[0.52rem] text-[#9EB3C2]">STAT</span>
                      <StatLinksGroup
                        statString={item.primaryStat}
                        onStatClick={onStatClick}
                        compact
                      />
                    </div>
                  )}
                  {item.hitDie && (
                    <div className="flex items-center justify-between text-[0.72rem]">
                      <span className="font-pixel text-[0.52rem] text-[#9EB3C2]">HIT DIE</span>
                      <span className="font-semibold text-[#DDD6FE]">{item.hitDie}</span>
                    </div>
                  )}
                  {item.size && (
                    <div className="flex items-center justify-between text-[0.72rem]">
                      <span className="font-pixel text-[0.52rem] text-[#9EB3C2]">SIZE</span>
                      <span className="font-semibold text-[#F1ECE1]">{item.size}</span>
                    </div>
                  )}
                  {item.speed && (
                    <div className="flex items-center justify-between text-[0.72rem]">
                      <span className="font-pixel text-[0.52rem] text-[#9EB3C2]">SPEED</span>
                      <span className="font-semibold text-[#F1ECE1]">{item.speed}</span>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Lore & 2024 Traits Column */}
            <div className="min-w-0">
              <h2
                id="inspect-modal-title"
                className="font-display text-2xl sm:text-3xl font-bold text-[#E6C67E] tracking-wide"
              >
                {item.name}
              </h2>
              {item.role && (
                <p className="mt-1 font-pixel text-[0.58rem] text-[#A78BFA] uppercase tracking-wider">
                  {item.role}
                </p>
              )}
              {item.originFeat && (
                <p className="mt-1.5 font-pixel text-[0.58rem] text-[#A78BFA] uppercase tracking-wider">
                  FEAT: {item.originFeat}
                </p>
              )}

              <p className="mt-3 text-sm sm:text-[0.95rem] leading-relaxed text-[#E7EEF3]">
                {item.description}
              </p>

              {/* Optional custom pronoun/expression input for Custom Presentation */}
              {isCustomPresentation && (
                <div className="mt-4 rpg-panel-deep p-3">
                  <label
                    htmlFor="custom-presentation-input"
                    className="block font-pixel text-[0.56rem] text-[#E6C67E] mb-2"
                  >
                    OPTIONAL PRONOUNS / FLAIR
                  </label>
                  <input
                    id="custom-presentation-input"
                    type="text"
                    value={customNoteValue}
                    onChange={(e) => onCustomNoteChange(e.target.value)}
                    placeholder="e.g. She/They, masked knight, shapeshifter..."
                    className="w-full px-3 py-2 text-sm bg-[#101820] border-2 border-[#8A6C36] focus:border-[#E6C67E] focus:outline-none text-[#F1ECE1] placeholder:text-[#6B8294]"
                  />
                </div>
              )}

              {/* Key 2024 Traits List */}
              {item.traits && item.traits.length > 0 && (
                <div className="mt-5">
                  <h3 className="font-pixel text-[0.58rem] text-[#C9A25B] uppercase tracking-wider mb-2.5">
                    Key 2024 Traits & Flavor
                  </h3>
                  <div className="space-y-2">
                    {item.traits.map((trait) => (
                      <div
                        key={trait.label}
                        className="rpg-panel-deep px-3 py-2.5 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3"
                      >
                        <span className="font-display text-sm font-bold text-[#E6C67E] shrink-0 sm:w-40">
                          {trait.label}
                        </span>
                        <span className="text-xs sm:text-sm text-[#D6E1E8] leading-snug">
                          {trait.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Strengths, Weaknesses & Playstyle Impact */}
              {(() => {
                const profile = getBuildProfile(item.id);
                if (!profile) return null;
                return (
                  <div className="mt-5 space-y-2.5">
                    <h3 className="font-pixel text-[0.58rem] text-[#C9A25B] uppercase tracking-wider">
                      Build Impact & Playstyle
                    </h3>

                    {(profile.strengths?.length > 0 || profile.weaknesses?.length > 0) && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {profile.strengths?.length > 0 && (
                          <div className="rpg-panel-deep p-3 border-[#34D399]/60">
                            <div className="flex items-center gap-1.5 font-pixel text-[0.5rem] text-[#34D399] uppercase tracking-wider mb-2">
                              <TrendingUp className="w-3.5 h-3.5 shrink-0" />
                              Strengths
                            </div>
                            <ul className="space-y-1.5 text-xs text-[#D8E5EE] leading-snug">
                              {profile.strengths.map((point) => (
                                <li key={point} className="flex gap-1.5">
                                  <span className="text-[#34D399] font-bold shrink-0">+</span>
                                  <span>{point}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {profile.weaknesses?.length > 0 && (
                          <div className="rpg-panel-deep p-3 border-[#F87171]/55">
                            <div className="flex items-center gap-1.5 font-pixel text-[0.5rem] text-[#FCA5A5] uppercase tracking-wider mb-2">
                              <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
                              Weaknesses
                            </div>
                            <ul className="space-y-1.5 text-xs text-[#D8E5EE] leading-snug">
                              {profile.weaknesses.map((point) => (
                                <li key={point} className="flex gap-1.5">
                                  <span className="text-[#F87171] font-bold shrink-0">−</span>
                                  <span>{point}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    )}

                    {profile.playstyle && (
                      <div className="rpg-panel-deep px-3 py-2.5 border-[#8B5CF6]/65 flex items-start gap-2.5">
                        <Compass className="w-4 h-4 text-[#A78BFA] shrink-0 mt-0.5" />
                        <div className="text-xs text-[#E4DCF7] leading-relaxed">
                          <span className="font-pixel text-[0.48rem] text-[#A78BFA] uppercase tracking-wider mr-2">
                            PLAYSTYLE:
                          </span>
                          {profile.playstyle}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })()}
            </div>
          </div>
        </div>

        {/* Tactile Bottom Action Bar */}
        <div className="px-4 py-3.5 sm:px-6 border-t-2 border-[#8A6C36]/70 bg-[#141D26]/95 flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBack}
            id="btn-inspect-back"
            className="rpg-btn-secondary px-4 py-3 sm:py-3.5"
          >
            <span className="key-cap">B</span>
            <span>GO BACK</span>
          </button>

          <button
            type="button"
            onClick={() => onApprove(item)}
            id="btn-inspect-approve"
            className="rpg-btn-primary px-5 py-3 sm:py-3.5"
          >
            <span className="key-cap">A</span>
            <span>APPROVE & CONTINUE</span>
          </button>
        </div>
      </div>
    </div>
  );
}
