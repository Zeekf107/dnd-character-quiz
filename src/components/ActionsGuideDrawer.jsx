import { useEffect } from 'react';
import { Info, Shield, Swords, X } from 'lucide-react';
import { ACTION_RULES, WEAPON_MASTERY_RULES } from '../data/actionRules';

/**
 * Toggleable slide-out drawer listing all 2024 PHB standard combat actions
 * and weapon mastery properties. Clicking any item opens RulesPopupModal.
 */
export default function ActionsGuideDrawer({ isOpen, onClose, onSelectRule }) {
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
      className="fixed inset-0 z-50 flex justify-end bg-[#0a1017]/65 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Actions and Combat Guide"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <aside className="rpg-panel animate-rpg-in w-full max-w-md h-full flex flex-col overflow-hidden rounded-none border-r-0">
        {/* Header */}
        <div className="flex items-center justify-between gap-3 px-4 py-3.5 border-b-2 border-[#8A6C36]/80 bg-[#1B2C38]">
          <div className="flex items-center gap-2.5">
            <Swords className="w-5 h-5 text-[#E6C67E]" />
            <div>
              <h2 className="font-display text-lg font-bold text-[#E6C67E] leading-tight">
                Actions &amp; Combat Guide
              </h2>
              <p className="font-pixel text-[0.44rem] text-[#A78BFA] uppercase mt-0.5">
                2024 PHB • CLICK ANY ITEM FOR FULL RULES
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close actions guide"
            className="p-1.5 text-[#9EB3C2] hover:text-[#E6C67E] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto flex-1 p-4 space-y-5">
          {/* Standard Actions */}
          <div className="space-y-2">
            <div className="font-pixel text-[0.5rem] text-[#C9A25B] uppercase tracking-wider">
              Standard Actions &amp; Combat Options
            </div>
            <div className="space-y-2">
              {ACTION_RULES.map((action) => (
                <button
                  key={action.id}
                  type="button"
                  onClick={() => onSelectRule({ kind: 'action', id: action.id })}
                  className="w-full text-left rpg-panel-deep p-3 hover:border-[#E6C67E] transition-colors cursor-pointer flex items-start justify-between gap-2.5"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-display text-sm font-bold text-[#F1ECE1]">
                        {action.name}
                      </span>
                      <span
                        className="font-pixel text-[0.4rem] px-1.5 py-0.5 border"
                        style={{
                          borderColor: `${action.accent}99`,
                          color: action.accent,
                          backgroundColor: 'rgba(16,24,32,0.85)',
                        }}
                      >
                        {action.type.toUpperCase()}
                      </span>
                    </div>
                    <p className="text-xs text-[#C2D2DE] mt-1 leading-snug">{action.summary}</p>
                  </div>
                  <Info className="w-4 h-4 text-[#A78BFA] shrink-0 mt-0.5" />
                </button>
              ))}
            </div>
          </div>

          {/* Weapon Mastery Properties */}
          <div className="space-y-2">
            <div className="flex items-center gap-1.5 font-pixel text-[0.5rem] text-[#C9A25B] uppercase tracking-wider">
              <Shield className="w-3.5 h-3.5 text-[#A78BFA]" />
              Weapon Mastery Properties
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {Object.values(WEAPON_MASTERY_RULES).map((mastery) => (
                <button
                  key={mastery.name}
                  type="button"
                  onClick={() => onSelectRule({ kind: 'mastery', name: mastery.name })}
                  className="text-left rpg-panel-deep p-2.5 hover:border-[#A78BFA] transition-colors cursor-pointer"
                >
                  <div className="flex items-center justify-between gap-1">
                    <span
                      className="font-pixel text-[0.48rem] uppercase"
                      style={{ color: mastery.accent }}
                    >
                      {mastery.name}
                    </span>
                    <Info className="w-3 h-3 text-[#9EB3C2]" />
                  </div>
                  <p className="text-[0.7rem] text-[#C2D2DE] mt-1 leading-snug">
                    {mastery.summary}
                  </p>
                </button>
              ))}
            </div>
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
      </aside>
    </div>
  );
}
