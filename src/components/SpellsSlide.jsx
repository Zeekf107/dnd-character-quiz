import { BookOpen, Check, ChevronLeft, ChevronRight, Info, Lock, Sparkles, Wand } from 'lucide-react';
import {
  BACKGROUND_MAGIC_INITIATE,
  CLASS_SPELLCASTING_LV1,
  getAutomaticSpeciesSpells,
  SPELLS_BY_LIST,
} from '../data/level1Data';
import { StatBadge } from './StatLinks';

function SpellInfoButton({ name, onInspectRule }) {
  return (
    <span
      role="button"
      tabIndex={0}
      title={`View full 2024 PHB rules for ${name}`}
      aria-label={`View rules for ${name}`}
      onClick={(e) => {
        e.stopPropagation();
        onInspectRule?.({ kind: 'spell', name });
      }}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          e.stopPropagation();
          onInspectRule?.({ kind: 'spell', name });
        }
      }}
      className="inline-flex items-center justify-center p-1 text-[#A78BFA] hover:text-[#E6C67E] hover:bg-[#101820]/70 border border-transparent hover:border-[#8A6C36]/70 transition-colors cursor-pointer shrink-0"
    >
      <Info className="w-3.5 h-3.5" />
    </span>
  );
}

export default function SpellsSlide({
  character,
  spellsState,
  onChangeSpells,
  onStatClick,
  onInspectRule,
  onBack,
  onContinue,
  showBackToSummary,
  onBackToSummary,
}) {
  const species = character.species;
  const lineage = character.lineage;
  const cls = character.classChoice;
  const bg = character.background;

  const autoSpeciesSpells = getAutomaticSpeciesSpells(species, lineage);
  const baseClassCasting = CLASS_SPELLCASTING_LV1[cls?.id] || null;
  const isThaumaturge = cls?.id === 'cleric' && character.classFeature?.id === 'thaumaturge';
  const classCasting = baseClassCasting
    ? {
        ...baseClassCasting,
        cantrips: baseClassCasting.cantrips + (isThaumaturge ? 1 : 0),
      }
    : null;
  const bgMagic = BACKGROUND_MAGIC_INITIATE[bg?.id] || null;

  const classCantrips = spellsState.classCantrips || [];
  const classLevel1 = spellsState.classLevel1 || [];
  const featCantrips = spellsState.featCantrips || [];
  const featLevel1 = spellsState.featLevel1 || [];

  function toggleSpell(key, spellName, maxCount) {
    const current = spellsState[key] || [];
    if (current.includes(spellName)) {
      onChangeSpells({
        ...spellsState,
        [key]: current.filter((s) => s !== spellName),
      });
      return;
    }
    if (current.length >= maxCount) return;
    onChangeSpells({
      ...spellsState,
      [key]: [...current, spellName],
    });
  }

  const hasAnyChoices = Boolean(classCasting || bgMagic);
  const hasAnyMagic = hasAnyChoices || autoSpeciesSpells.length > 0;

  return (
    <section className="animate-rpg-in max-w-5xl mx-auto">
      {/* Header */}
      <div className="text-center mb-6">
        <span className="inline-block font-pixel text-[0.55rem] px-2.5 py-1 bg-[#1B2C38] border border-[#8A6C36] text-[#E6C67E] tracking-wider uppercase mb-2.5">
          STEP 08 • LEVEL 1 SPELLS
        </span>
        <h1 className="font-display text-2xl sm:text-4xl font-bold text-[#FFF4D6] tracking-wide">
          Select Your Spells
        </h1>
        <p className="mt-2 text-sm sm:text-base text-[#C2D2DE] max-w-2xl mx-auto">
          Spells available at <strong className="text-[#E6C67E]">Level 1</strong> based on your
          species, lineage, class, and Origin Feat.
          {isThaumaturge && (
            <>
              {' '}
              Includes <strong className="text-[#A78BFA]">+1 bonus cantrip</strong> from
              Thaumaturge Divine Order.
            </>
          )}
        </p>
      </div>

      {/* No Magic at Level 1 */}
      {!hasAnyMagic && (
        <div className="rpg-panel p-8 text-center max-w-xl mx-auto space-y-3">
          <span className="rpg-corner rpg-corner-tl" />
          <span className="rpg-corner rpg-corner-tr" />
          <span className="rpg-corner rpg-corner-bl" />
          <span className="rpg-corner rpg-corner-br" />
          <div className="w-14 h-14 mx-auto flex items-center justify-center rounded-full border-2 border-[#C9A25B] bg-[#1B2C38]">
            <Wand className="w-6 h-6 text-[#A78BFA]" />
          </div>
          <h2 className="font-display text-xl font-bold text-[#E6C67E]">
            No Level 1 Spellcasting
          </h2>
          <p className="text-sm text-[#C7D5DF] leading-relaxed">
            Your current {species?.name || ''} {cls?.name || ''} ({bg?.name || ''}) relies on steel,
            skill, and grit rather than spells at Level 1. Continue directly to review your finished
            character!
          </p>
        </div>
      )}

      <div className="space-y-5">
        {/* Automatic Species / Lineage Spells */}
        {autoSpeciesSpells.length > 0 && (
          <div className="rpg-panel p-4 sm:p-5">
            <span className="rpg-corner rpg-corner-tl" />
            <span className="rpg-corner rpg-corner-tr" />
            <span className="rpg-corner rpg-corner-bl" />
            <span className="rpg-corner rpg-corner-br" />
            <div className="flex items-center gap-2 font-pixel text-[0.55rem] text-[#E6C67E] uppercase tracking-wider mb-3">
              <Sparkles className="w-4 h-4 text-[#A78BFA]" />
              Automatic Heritage Spells (Level 1)
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {autoSpeciesSpells.map((sp) => (
                <div
                  key={`${sp.name}-${sp.source}`}
                  className="rpg-panel-deep p-3 flex items-start justify-between gap-2 border-[#C9A25B]/80"
                >
                  <div className="flex items-start gap-2.5 min-w-0">
                    <Lock className="w-4 h-4 text-[#E6C67E] shrink-0 mt-0.5" />
                    <div className="min-w-0">
                      <div className="font-display text-sm font-bold text-[#FFF4D6]">{sp.name}</div>
                      <div className="font-pixel text-[0.44rem] text-[#A78BFA] mt-0.5">{sp.type}</div>
                      <div className="text-[0.7rem] text-[#B8C9D6] mt-1">{sp.source}</div>
                    </div>
                  </div>
                  <SpellInfoButton name={sp.name} onInspectRule={onInspectRule} />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Class Spellcasting (Level 1) */}
        {classCasting && (
          <div className="rpg-panel p-4 sm:p-5 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#2C4759]">
              <div className="flex items-center gap-2.5">
                <BookOpen className="w-5 h-5 text-[#E6C67E]" />
                <h2 className="font-display text-xl font-bold text-[#E6C67E]">
                  {cls.name} Spellcasting
                </h2>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="font-pixel text-[0.46rem] text-[#9EB3C2]">CASTING STAT:</span>
                <StatBadge code={classCasting.stat} onStatClick={onStatClick} compact />
              </div>
            </div>

            {classCasting.cantrips > 0 && (
              <div>
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span className="font-pixel text-[0.52rem] text-[#DDD6FE]">
                    CANTRIPS — CHOOSE {classCasting.cantrips}
                  </span>
                  <span
                    className={`font-pixel text-[0.48rem] px-2 py-0.5 border ${
                      classCantrips.length === classCasting.cantrips
                        ? 'border-[#34D399] bg-[#10B981]/20 text-[#6EE7B7]'
                        : 'border-[#C9A25B] bg-[#141D26] text-[#E6C67E]'
                    }`}
                  >
                    {classCantrips.length} / {classCasting.cantrips}
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  {SPELLS_BY_LIST[classCasting.list].cantrips.map((spell) => {
                    const selected = classCantrips.includes(spell.name);
                    const maxed = !selected && classCantrips.length >= classCasting.cantrips;
                    return (
                      <div
                        key={spell.id}
                        role="button"
                        tabIndex={0}
                        aria-disabled={maxed}
                        onClick={() => {
                          if (!maxed) toggleSpell('classCantrips', spell.name, classCasting.cantrips);
                        }}
                        onKeyDown={(e) => {
                          if (!maxed && (e.key === 'Enter' || e.key === ' ')) {
                            e.preventDefault();
                            toggleSpell('classCantrips', spell.name, classCasting.cantrips);
                          }
                        }}
                        className={`text-left p-3 border-2 transition-all ${
                          selected
                            ? 'bg-[#2C4759] border-[#E6C67E] shadow-[0_0_12px_rgba(201,162,91,0.22)] cursor-pointer'
                            : maxed
                              ? 'bg-[#141D26]/60 border-[#2C4759] opacity-65 cursor-not-allowed'
                              : 'bg-[#1B2C38] border-[#8A6C36]/60 hover:border-[#E6C67E] cursor-pointer'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-display text-sm font-bold text-[#F1ECE1]">
                            {spell.name}
                          </span>
                          <div className="flex items-center gap-1 shrink-0">
                            {selected && <Check className="w-4 h-4 text-[#E6C67E]" />}
                            <SpellInfoButton name={spell.name} onInspectRule={onInspectRule} />
                          </div>
                        </div>
                        <div className="font-pixel text-[0.42rem] text-[#A78BFA] mt-0.5 uppercase">
                          {spell.school}
                        </div>
                        <p className="text-[0.72rem] text-[#C2D2DE] mt-1 leading-snug">
                          {spell.note}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {classCasting.level1 > 0 && (
              <div>
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span className="font-pixel text-[0.52rem] text-[#DDD6FE]">
                    1ST-LEVEL PREPARED SPELLS — CHOOSE {classCasting.level1}
                  </span>
                  <span
                    className={`font-pixel text-[0.48rem] px-2 py-0.5 border ${
                      classLevel1.length === classCasting.level1
                        ? 'border-[#34D399] bg-[#10B981]/20 text-[#6EE7B7]'
                        : 'border-[#C9A25B] bg-[#141D26] text-[#E6C67E]'
                    }`}
                  >
                    {classLevel1.length} / {classCasting.level1}
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  {SPELLS_BY_LIST[classCasting.list].level1.map((spell) => {
                    const selected = classLevel1.includes(spell.name);
                    const maxed = !selected && classLevel1.length >= classCasting.level1;
                    return (
                      <div
                        key={spell.id}
                        role="button"
                        tabIndex={0}
                        aria-disabled={maxed}
                        onClick={() => {
                          if (!maxed) toggleSpell('classLevel1', spell.name, classCasting.level1);
                        }}
                        onKeyDown={(e) => {
                          if (!maxed && (e.key === 'Enter' || e.key === ' ')) {
                            e.preventDefault();
                            toggleSpell('classLevel1', spell.name, classCasting.level1);
                          }
                        }}
                        className={`text-left p-3 border-2 transition-all ${
                          selected
                            ? 'bg-[#2C4759] border-[#E6C67E] shadow-[0_0_12px_rgba(201,162,91,0.22)] cursor-pointer'
                            : maxed
                              ? 'bg-[#141D26]/60 border-[#2C4759] opacity-65 cursor-not-allowed'
                              : 'bg-[#1B2C38] border-[#8A6C36]/60 hover:border-[#E6C67E] cursor-pointer'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-display text-sm font-bold text-[#F1ECE1]">
                            {spell.name}
                          </span>
                          <div className="flex items-center gap-1 shrink-0">
                            {selected && <Check className="w-4 h-4 text-[#E6C67E]" />}
                            <SpellInfoButton name={spell.name} onInspectRule={onInspectRule} />
                          </div>
                        </div>
                        <div className="font-pixel text-[0.42rem] text-[#A78BFA] mt-0.5 uppercase">
                          {spell.school}
                        </div>
                        <p className="text-[0.72rem] text-[#C2D2DE] mt-1 leading-snug">
                          {spell.note}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Background Origin Feat: Magic Initiate */}
        {bgMagic && (
          <div className="rpg-panel p-4 sm:p-5 border-[#8B5CF6]/80 space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b border-[#2C4759]">
              <Wand className="w-4 h-4 text-[#A78BFA]" />
              <h2 className="font-display text-lg font-bold text-[#DDD6FE]">
                Origin Feat: {bgMagic.label}
              </h2>
            </div>

            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="font-pixel text-[0.48rem] text-[#E6C67E]">
                  BONUS CANTRIPS — CHOOSE {bgMagic.cantrips}
                </span>
                <span className="font-pixel text-[0.46rem] text-[#A78BFA]">
                  {featCantrips.length} / {bgMagic.cantrips}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                {SPELLS_BY_LIST[bgMagic.list].cantrips.map((spell) => {
                  const selected = featCantrips.includes(spell.name);
                  const maxed = !selected && featCantrips.length >= bgMagic.cantrips;
                  return (
                    <div
                      key={`feat-c-${spell.id}`}
                      role="button"
                      tabIndex={0}
                      aria-disabled={maxed}
                      onClick={() => {
                        if (!maxed) toggleSpell('featCantrips', spell.name, bgMagic.cantrips);
                      }}
                      onKeyDown={(e) => {
                        if (!maxed && (e.key === 'Enter' || e.key === ' ')) {
                          e.preventDefault();
                          toggleSpell('featCantrips', spell.name, bgMagic.cantrips);
                        }
                      }}
                      className={`text-left px-3 py-2 border-2 transition-all ${
                        selected
                          ? 'bg-[#2C4759] border-[#A78BFA] text-[#FFF8E7] cursor-pointer'
                          : maxed
                            ? 'bg-[#141D26]/60 border-[#2C4759] opacity-65 cursor-not-allowed'
                            : 'bg-[#1B2C38] border-[#8A6C36]/60 hover:border-[#A78BFA] cursor-pointer'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[#F1ECE1]">
                        <span>{spell.name}</span>
                        <div className="flex items-center gap-1 shrink-0">
                          {selected && <Check className="w-3.5 h-3.5 text-[#A78BFA]" />}
                          <SpellInfoButton name={spell.name} onInspectRule={onInspectRule} />
                        </div>
                      </div>
                      <div className="text-[0.68rem] text-[#A9BCCB] mt-0.5">{spell.note}</div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="font-pixel text-[0.48rem] text-[#E6C67E]">
                  BONUS 1ST-LEVEL SPELL — CHOOSE {bgMagic.level1}
                </span>
                <span className="font-pixel text-[0.46rem] text-[#A78BFA]">
                  {featLevel1.length} / {bgMagic.level1}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                {SPELLS_BY_LIST[bgMagic.list].level1.map((spell) => {
                  const selected = featLevel1.includes(spell.name);
                  const maxed = !selected && featLevel1.length >= bgMagic.level1;
                  return (
                    <div
                      key={`feat-l1-${spell.id}`}
                      role="button"
                      tabIndex={0}
                      aria-disabled={maxed}
                      onClick={() => {
                        if (!maxed) toggleSpell('featLevel1', spell.name, bgMagic.level1);
                      }}
                      onKeyDown={(e) => {
                        if (!maxed && (e.key === 'Enter' || e.key === ' ')) {
                          e.preventDefault();
                          toggleSpell('featLevel1', spell.name, bgMagic.level1);
                        }
                      }}
                      className={`text-left px-3 py-2 border-2 transition-all ${
                        selected
                          ? 'bg-[#2C4759] border-[#A78BFA] text-[#FFF8E7] cursor-pointer'
                          : maxed
                            ? 'bg-[#141D26]/60 border-[#2C4759] opacity-65 cursor-not-allowed'
                            : 'bg-[#1B2C38] border-[#8A6C36]/60 hover:border-[#A78BFA] cursor-pointer'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[#F1ECE1]">
                        <span>{spell.name}</span>
                        <div className="flex items-center gap-1 shrink-0">
                          {selected && <Check className="w-3.5 h-3.5 text-[#A78BFA]" />}
                          <SpellInfoButton name={spell.name} onInspectRule={onInspectRule} />
                        </div>
                      </div>
                      <div className="text-[0.68rem] text-[#A9BCCB] mt-0.5">{spell.note}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Navigation */}
      <div className="mt-8 pt-4 border-t border-[#2C4759] flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="rpg-btn-secondary px-4 py-2.5 text-[0.56rem]"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>STATS</span>
        </button>

        <div className="flex items-center gap-2.5 ml-auto">
          {showBackToSummary && (
            <button
              type="button"
              onClick={onBackToSummary}
              className="rpg-btn-arcane px-3.5 py-2.5 text-[0.54rem]"
            >
              <span>BACK TO SUMMARY</span>
            </button>
          )}
          <button
            type="button"
            onClick={onContinue}
            className="rpg-btn-primary px-5 py-2.5 text-[0.56rem]"
          >
            <span>GEAR</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
