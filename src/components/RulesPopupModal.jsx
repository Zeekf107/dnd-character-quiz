import { useEffect } from 'react';
import { BookOpen, Sparkles, Sword, X } from 'lucide-react';
import { getActionRuleById, getMasteryRule } from '../data/actionRules';
import { getSpellRules } from '../data/spellRules';

/**
 * Reusable RPG-styled pop-up modal displaying the full 2024 PHB rules for any:
 *   - Spell:   { kind: 'spell', name: 'Fire Bolt' }
 *   - Action:  { kind: 'action', id: 'dodge' }
 *   - Mastery: { kind: 'mastery', name: 'Vex' }
 */
export default function RulesPopupModal({ item, onClose }) {
  useEffect(() => {
    if (!item) return;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [item, onClose]);

  if (!item) return null;

  let accent = '#A78BFA';
  let headerBadge = 'RULES';
  let title = '';
  let body = null;
  let Icon = BookOpen;

  if (item.kind === 'spell') {
    const spell = getSpellRules(item.name);
    if (!spell) return null;
    Icon = Sparkles;
    accent = spell.level === 'Cantrip' ? '#A78BFA' : '#E6C67E';
    headerBadge = `${spell.level.toUpperCase()} • ${spell.school.toUpperCase()}`;
    title = item.name;
    body = (
      <div className="space-y-3">
        {/* Badges row */}
        {(spell.ritual || spell.concentration) && (
          <div className="flex flex-wrap gap-1.5">
            {spell.ritual && (
              <span className="font-pixel text-[0.44rem] px-2 py-0.5 bg-[#10B981]/20 border border-[#34D399] text-[#6EE7B7]">
                RITUAL
              </span>
            )}
            {spell.concentration && (
              <span className="font-pixel text-[0.44rem] px-2 py-0.5 bg-[#8B5CF6]/20 border border-[#A78BFA] text-[#DDD6FE]">
                CONCENTRATION
              </span>
            )}
          </div>
        )}

        {/* Stats grid */}
        <div className="rpg-panel-deep p-3 grid grid-cols-2 gap-x-4 gap-y-2 text-xs">
          <div>
            <div className="font-pixel text-[0.42rem] text-[#9EB3C2]">CASTING TIME</div>
            <div className="text-[#F1ECE1] font-medium mt-0.5">{spell.castingTime}</div>
          </div>
          <div>
            <div className="font-pixel text-[0.42rem] text-[#9EB3C2]">RANGE</div>
            <div className="text-[#F1ECE1] font-medium mt-0.5">{spell.range}</div>
          </div>
          <div>
            <div className="font-pixel text-[0.42rem] text-[#9EB3C2]">COMPONENTS</div>
            <div className="text-[#F1ECE1] font-medium mt-0.5">{spell.components}</div>
          </div>
          <div>
            <div className="font-pixel text-[0.42rem] text-[#9EB3C2]">DURATION</div>
            <div className="text-[#F1ECE1] font-medium mt-0.5">{spell.duration}</div>
          </div>
          <div>
            <div className="font-pixel text-[0.42rem] text-[#9EB3C2]">ATTACK / SAVE</div>
            <div className="text-[#E6C67E] font-medium mt-0.5">{spell.saveOrAttack}</div>
          </div>
          <div>
            <div className="font-pixel text-[0.42rem] text-[#9EB3C2]">EFFECT / DAMAGE</div>
            <div className="text-[#6EE7B7] font-medium mt-0.5">{spell.damage}</div>
          </div>
        </div>

        {/* Full Rules */}
        <p className="text-xs sm:text-sm text-[#DDE7EE] leading-relaxed">{spell.rules}</p>

        {/* Higher Levels / Scaling */}
        {spell.higherLevels && spell.higherLevels !== 'None.' && (
          <div className="rpg-panel-deep p-2.5 border-[#C9A25B]/60 text-xs text-[#E6C67E] leading-relaxed">
            <span className="font-pixel text-[0.44rem] mr-1.5 uppercase">
              {spell.level === 'Cantrip' ? 'CANTRIP UPGRADE:' : 'USING A HIGHER-LEVEL SLOT:'}
            </span>
            <span className="text-[#F1ECE1]">{spell.higherLevels}</span>
          </div>
        )}
      </div>
    );
  } else if (item.kind === 'action') {
    const action = getActionRuleById(item.id);
    if (!action) return null;
    Icon = Sword;
    accent = action.accent || '#E6C67E';
    headerBadge = action.type.toUpperCase();
    title = action.name;
    body = (
      <div className="space-y-3">
        <p className="text-sm font-semibold" style={{ color: accent }}>
          {action.summary}
        </p>
        <p className="text-xs sm:text-sm text-[#DDE7EE] leading-relaxed">{action.rules}</p>
      </div>
    );
  } else if (item.kind === 'mastery') {
    const mastery = getMasteryRule(item.name);
    if (!mastery) return null;
    Icon = Sword;
    accent = mastery.accent || '#A78BFA';
    headerBadge = 'WEAPON MASTERY';
    title = mastery.name;
    body = (
      <div className="space-y-3">
        <p className="text-sm font-semibold" style={{ color: accent }}>
          {mastery.summary}
        </p>
        <p className="text-xs sm:text-sm text-[#DDE7EE] leading-relaxed">{mastery.rules}</p>
      </div>
    );
  } else {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-[75] flex items-center justify-center p-4 bg-[#0a1017]/75 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="rules-popup-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="rpg-panel animate-rpg-in w-full max-w-lg max-h-[88vh] flex flex-col overflow-hidden"
        style={{ borderColor: accent }}
      >
        <span className="rpg-corner rpg-corner-tl" />
        <span className="rpg-corner rpg-corner-tr" />
        <span className="rpg-corner rpg-corner-bl" />
        <span className="rpg-corner rpg-corner-br" />

        {/* Header */}
        <div className="flex items-center justify-between gap-3 px-4 py-3 border-b-2 border-[#8A6C36]/70 bg-[#1B2C38]">
          <div className="flex items-center gap-2.5 min-w-0">
            <Icon className="w-5 h-5 shrink-0" style={{ color: accent }} />
            <div className="min-w-0">
              <div
                className="font-pixel text-[0.44rem] uppercase tracking-wider truncate"
                style={{ color: accent }}
              >
                {headerBadge}
              </div>
              <h3
                id="rules-popup-title"
                className="font-display text-lg font-bold text-[#F1ECE1] leading-tight truncate"
              >
                {title}
              </h3>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close rules popup"
            className="p-1 text-[#9EB3C2] hover:text-[#E6C67E] cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-4 sm:p-5 overflow-y-auto">{body}</div>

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
