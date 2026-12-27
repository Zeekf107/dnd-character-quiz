import { useEffect } from 'react';
import { BookOpen, X } from 'lucide-react';
import { ABILITY_SCORES_GUIDE } from '../data/dndData';

export default function AbilityScoresDrawer({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#0a1017]/75 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Ability Scores Guide"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <aside className="rpg-panel animate-rpg-in w-full max-w-md h-full flex flex-col border-l-2 border-y-0 border-r-0 sm:border-l-2">
        {/* Drawer Header */}
        <div className="flex items-center justify-between gap-3 px-5 py-4 border-b-2 border-[#8A6C36]/80 bg-[#1B2C38]">
          <div className="flex items-center gap-2.5">
            <BookOpen className="w-5 h-5 text-[#E6C67E]" />
            <div>
              <h2 className="font-display text-lg font-bold text-[#E6C67E] leading-tight">
                Ability Scores Guide
              </h2>
              <p className="font-pixel text-[0.5rem] text-[#9EB3C2] tracking-wider uppercase mt-0.5">
                6 Core Stats • 2024 Rules
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            id="btn-close-stats-guide"
            aria-label="Close Ability Scores Guide"
            className="p-1.5 text-[#9EB3C2] hover:text-[#E6C67E] border border-[#8A6C36]/60 hover:border-[#E6C67E] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Cards */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-3.5">
          <div className="rpg-panel-deep p-3 text-xs text-[#C7D5DF] leading-relaxed">
            Every hero is defined by six stats. Higher scores boost your{' '}
            <span className="text-[#E6C67E] font-semibold">ability modifier</span> (+1 per 2 points
            above 10), raising your attacks, spell power, skills, and saves.
          </div>

          {ABILITY_SCORES_GUIDE.map((stat) => (
            <div key={stat.code} className="rpg-panel-deep p-3.5 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span
                    className="font-pixel text-[0.65rem] px-2 py-1 border bg-[#101820]"
                    style={{ borderColor: stat.accent, color: stat.accent }}
                  >
                    {stat.code}
                  </span>
                  <h3 className="font-display text-base font-bold text-[#F1ECE1]">
                    {stat.name}
                  </h3>
                </div>
              </div>

              <p className="text-xs font-medium text-[#E6C67E]">{stat.tagline}</p>
              <p className="text-xs text-[#D1DCE4] leading-relaxed">{stat.practical}</p>

              <div className="pt-1.5 border-t border-[#2C4759] space-y-1 text-[0.7rem]">
                <div className="flex gap-2">
                  <span className="font-pixel text-[0.48rem] text-[#9EB3C2] shrink-0 pt-0.5">
                    SKILLS:
                  </span>
                  <span className="text-[#F1ECE1]">{stat.skills.join(', ')}</span>
                </div>
                <div className="flex gap-2">
                  <span className="font-pixel text-[0.48rem] text-[#9EB3C2] shrink-0 pt-0.5">
                    SAVES:
                  </span>
                  <span className="text-[#CBD7E0]">{stat.saves}</span>
                </div>
                <div className="flex gap-2">
                  <span className="font-pixel text-[0.48rem] text-[#A78BFA] shrink-0 pt-0.5">
                    KEY FOR:
                  </span>
                  <span className="text-[#DDD6FE]">{stat.bestFor.join(', ')}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="px-5 py-3.5 border-t-2 border-[#8A6C36]/70 bg-[#141D26]">
          <button
            type="button"
            onClick={onClose}
            className="rpg-btn-secondary w-full py-2.5"
          >
            <span className="key-cap">B</span>
            <span>CLOSE GUIDE</span>
          </button>
        </div>
      </aside>
    </div>
  );
}
