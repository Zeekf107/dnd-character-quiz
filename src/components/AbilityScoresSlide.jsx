import { ChevronLeft, ChevronRight, Flame, Minus, Plus, RotateCcw, Sparkles, Star } from 'lucide-react';
import { ABILITY_SCORES_GUIDE } from '../data/dndData';
import {
  CLASS_MIN_MAX_POINT_BUY,
  CLASS_RECOMMENDED_POINT_BUY,
  DEFAULT_BASE_STATS,
  formatModifier,
  getPointBuySpent,
  parseStatCodes,
  POINT_BUY_COSTS,
  POINT_BUY_MAX,
  POINT_BUY_MIN,
  POINT_BUY_TOTAL,
  STAT_CODES,
} from '../data/level1Data';
import { StatBadge } from './StatLinks';

export default function AbilityScoresSlide({
  character,
  statsState,
  onChangeStats,
  onStatClick,
  onBack,
  onContinue,
  showBackToSummary,
  onBackToSummary,
}) {
  const cls = character.classChoice;
  const bg = character.background;

  const baseScores = statsState.base || DEFAULT_BASE_STATS;
  const bonusMode = statsState.bonusMode || '2-1'; // '2-1' or '1-1-1'
  const bonuses = statsState.bonuses || {};

  const primaryCodes = new Set(parseStatCodes(cls?.primaryStat));
  const originEligible = new Set(parseStatCodes(bg?.stats));
  const eligibleList = STAT_CODES.filter((c) => originEligible.has(c));

  const pointsSpent = getPointBuySpent(baseScores);
  const pointsLeft = POINT_BUY_TOTAL - pointsSpent;

  function adjustBase(code, delta) {
    const current = baseScores[code] ?? POINT_BUY_MIN;
    const next = current + delta;
    if (next < POINT_BUY_MIN || next > POINT_BUY_MAX) return;
    const costDiff = POINT_BUY_COSTS[next] - POINT_BUY_COSTS[current];
    if (costDiff > pointsLeft) return;
    onChangeStats({
      ...statsState,
      base: { ...baseScores, [code]: next },
    });
  }

  function applyPreset(presetMap, forceTwoOne = false) {
    const preset = presetMap[cls?.id] || {
      STR: 10,
      DEX: 14,
      CON: 14,
      INT: 10,
      WIS: 12,
      CHA: 12,
    };
    const effectiveMode = forceTwoOne ? '2-1' : bonusMode;
    // Auto-assign background boosts prioritizing highest preset score (Primary 16 -> +2 = 18, Secondary 15 -> +1 = 16, Tertiary 13 -> +1 = 14)
    const nextBonuses = {};
    if (eligibleList.length === 3) {
      if (effectiveMode === '1-1-1') {
        eligibleList.forEach((c) => {
          nextBonuses[c] = 1;
        });
      } else {
        const sorted = [...eligibleList].sort((a, b) => {
          const scoreDiff = (preset[b] ?? 8) - (preset[a] ?? 8);
          if (scoreDiff !== 0) return scoreDiff;
          const aPri = primaryCodes.has(a) ? 2 : a === 'CON' ? 1 : 0;
          const bPri = primaryCodes.has(b) ? 2 : b === 'CON' ? 1 : 0;
          return bPri - aPri;
        });
        nextBonuses[sorted[0]] = 2;
        nextBonuses[sorted[1]] = 1;
      }
    }
    onChangeStats({
      ...statsState,
      bonusMode: effectiveMode,
      base: { ...preset },
      bonuses: nextBonuses,
    });
  }

  function applyRecommended() {
    applyPreset(CLASS_RECOMMENDED_POINT_BUY, false);
  }

  function applyMinMax() {
    applyPreset(CLASS_MIN_MAX_POINT_BUY, true);
  }

  function handleReset() {
    onChangeStats({
      base: { ...DEFAULT_BASE_STATS },
      bonusMode,
      bonuses:
        bonusMode === '1-1-1'
          ? Object.fromEntries(eligibleList.map((c) => [c, 1]))
          : {},
    });
  }

  function handleModeChange(mode) {
    if (mode === '1-1-1') {
      const nextBonuses = Object.fromEntries(eligibleList.map((c) => [c, 1]));
      onChangeStats({ ...statsState, bonusMode: mode, bonuses: nextBonuses });
    } else {
      onChangeStats({ ...statsState, bonusMode: mode, bonuses: {} });
    }
  }

  function setOriginBonus(code, value) {
    const nextBonuses = { ...bonuses };
    if (nextBonuses[code] === value) {
      delete nextBonuses[code];
    } else {
      // Ensure only one +2 and one +1 in 2-1 mode
      for (const k of Object.keys(nextBonuses)) {
        if (nextBonuses[k] === value) delete nextBonuses[k];
      }
      nextBonuses[code] = value;
    }
    onChangeStats({ ...statsState, bonuses: nextBonuses });
  }

  const boostTotal = Object.values(bonuses).reduce((sum, v) => sum + (v || 0), 0);

  return (
    <section className="animate-rpg-in max-w-5xl mx-auto">
      {/* Header */}
      <div className="text-center mb-6">
        <span className="inline-block font-pixel text-[0.55rem] px-2.5 py-1 bg-[#1B2C38] border border-[#8A6C36] text-[#E6C67E] tracking-wider uppercase mb-2.5">
          STEP 07 • POINT BUY (27 POINTS)
        </span>
        <h1 className="font-display text-2xl sm:text-4xl font-bold text-[#FFF4D6] tracking-wide">
          Assign Ability Scores
        </h1>
        <p className="mt-2 text-sm sm:text-base text-[#C2D2DE] max-w-2xl mx-auto">
          Spend up to <strong className="text-[#E6C67E]">27 points</strong> (base 8–16) and apply
          your <strong className="text-[#E6C67E]">{bg?.name || 'Background'}</strong> origin
          modifiers. Class primary stats are highlighted in violet.
        </p>
      </div>

      {/* Top Point Buy Control Bar */}
      <div className="rpg-panel p-4 mb-5 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
        <span className="rpg-corner rpg-corner-tl" />
        <span className="rpg-corner rpg-corner-tr" />
        <span className="rpg-corner rpg-corner-bl" />
        <span className="rpg-corner rpg-corner-br" />

        <div className="flex-1 space-y-2">
          <div className="flex items-center justify-between gap-3">
            <span className="font-pixel text-[0.56rem] text-[#E6C67E]">
              POINTS LEFT: {pointsLeft} / {POINT_BUY_TOTAL}
            </span>
            <span className="font-pixel text-[0.5rem] text-[#A78BFA]">
              ORIGIN BOOST: +{boostTotal} / +3
            </span>
          </div>
          <div className="h-2.5 bg-[#0E151C] border border-[#8A6C36]/70 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#8B5CF6] to-[#E6C67E] transition-all duration-200"
              style={{ width: `${Math.max(0, Math.min(100, (pointsSpent / POINT_BUY_TOTAL) * 100))}%` }}
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            id="btn-recommended-stats"
            onClick={applyRecommended}
            className="rpg-btn-arcane px-3.5 py-2.5 text-[0.52rem]"
            title="Balanced 27-point array tailored to your class"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>RECOMMENDED</span>
          </button>
          <button
            type="button"
            id="btn-minmax-stats"
            onClick={applyMinMax}
            className="rpg-btn-primary px-3.5 py-2.5 text-[0.52rem]"
            title="Dumps unused stats to 8 to push your primary stat to 16 (18 with +2 origin boost)"
          >
            <Flame className="w-3.5 h-3.5" />
            <span>MIN-MAX</span>
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="rpg-btn-secondary px-3 py-2.5 text-[0.52rem]"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>RESET</span>
          </button>
        </div>
      </div>

      {/* Origin Boost Mode & Feat Callout */}
      <div className="rpg-panel-deep p-3.5 mb-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
        <div className="space-y-1">
          <div className="text-[#E6C67E] font-semibold">
            {bg?.name || 'Background'} Origin Modifiers:{' '}
            <span className="text-[#FFF8E7]">{bg?.stats || '—'}</span>
          </div>
          {bg?.originFeat && (
            <div className="text-[#C7D5DF]">
              Origin Feat Included:{' '}
              <span className="text-[#DDD6FE] font-semibold">{bg.originFeat}</span>
            </div>
          )}
          {cls &&
            eligibleList.length > 0 &&
            !eligibleList.some((c) => primaryCodes.has(c)) && (
              <div className="text-[0.7rem] text-[#FCD34D]">
                Tip: Pick a Background with {cls.primaryStat} boost to reach 18 at Level 1 with Min-Max.
              </div>
            )}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => handleModeChange('2-1')}
            className={`font-pixel text-[0.5rem] px-3 py-1.5 border cursor-pointer transition-colors ${
              bonusMode === '2-1'
                ? 'bg-[#C9A25B] border-[#FFF0C2] text-[#141D26]'
                : 'bg-[#141D26] border-[#8A6C36] text-[#E6C67E] hover:border-[#E6C67E]'
            }`}
          >
            +2 / +1
          </button>
          <button
            type="button"
            onClick={() => handleModeChange('1-1-1')}
            className={`font-pixel text-[0.5rem] px-3 py-1.5 border cursor-pointer transition-colors ${
              bonusMode === '1-1-1'
                ? 'bg-[#C9A25B] border-[#FFF0C2] text-[#141D26]'
                : 'bg-[#141D26] border-[#8A6C36] text-[#E6C67E] hover:border-[#E6C67E]'
            }`}
          >
            +1 / +1 / +1
          </button>
        </div>
      </div>

      {/* 6 Ability Score Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {ABILITY_SCORES_GUIDE.map((stat) => {
          const code = stat.code;
          const base = baseScores[code] ?? 8;
          const originBonus = bonuses[code] || 0;
          const finalScore = base + originBonus;
          const isPrimary = primaryCodes.has(code);
          const isOriginEligible = originEligible.has(code);
          const canInc =
            base < POINT_BUY_MAX &&
            POINT_BUY_COSTS[base + 1] - POINT_BUY_COSTS[base] <= pointsLeft;
          const canDec = base > POINT_BUY_MIN;

          return (
            <div
              key={code}
              className={`rpg-panel-deep p-4 flex flex-col gap-3 transition-all ${
                isPrimary
                  ? 'border-[#A78BFA] shadow-[0_0_18px_rgba(139,92,246,0.28)]'
                  : isOriginEligible
                    ? 'border-[#C9A25B]'
                    : 'border-[#2C4759]'
              }`}
            >
              {/* Top labels */}
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2">
                  <StatBadge code={code} onStatClick={onStatClick} />
                  <h2 className="font-display text-base font-bold text-[#F1ECE1]">
                    {stat.name}
                  </h2>
                </div>
                <div className="text-right leading-none">
                  <div className="font-display text-2xl font-bold text-[#FFF4D6]">
                    {finalScore}
                  </div>
                  <div
                    className="font-pixel text-[0.54rem] mt-1"
                    style={{ color: finalScore >= 10 ? '#34D399' : '#FCA5A5' }}
                  >
                    {formatModifier(finalScore)}
                  </div>
                </div>
              </div>

              {/* Highlight Badges */}
              <div className="flex flex-wrap gap-1.5 min-h-[1.3rem]">
                {isPrimary && (
                  <span className="inline-flex items-center gap-1 font-pixel text-[0.44rem] px-1.5 py-0.5 bg-[#8B5CF6]/25 border border-[#A78BFA] text-[#DDD6FE]">
                    <Star className="w-2.5 h-2.5 fill-current" />
                    PRIMARY
                  </span>
                )}
                {isOriginEligible && (
                  <span className="inline-flex items-center font-pixel text-[0.44rem] px-1.5 py-0.5 bg-[#C9A25B]/20 border border-[#C9A25B] text-[#E6C67E]">
                    ORIGIN {originBonus > 0 ? `+${originBonus}` : 'ELIGIBLE'}
                  </span>
                )}
              </div>

              {/* Point Buy Stepper */}
              <div className="flex items-center justify-between gap-2 bg-[#0E151C] border border-[#2C4759] px-2.5 py-2">
                <button
                  type="button"
                  disabled={!canDec}
                  onClick={() => adjustBase(code, -1)}
                  aria-label={`Decrease ${stat.name}`}
                  className="w-8 h-8 flex items-center justify-center border border-[#8A6C36] bg-[#1B2C38] text-[#E6C67E] hover:border-[#E6C67E] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <div className="text-center">
                  <div className="font-pixel text-[0.65rem] text-[#F1ECE1]">BASE {base}</div>
                  <div className="text-[0.66rem] text-[#8FA7B8] mt-0.5">
                    Cost: {POINT_BUY_COSTS[base]} pt{POINT_BUY_COSTS[base] === 1 ? '' : 's'}
                  </div>
                </div>
                <button
                  type="button"
                  disabled={!canInc}
                  onClick={() => adjustBase(code, 1)}
                  aria-label={`Increase ${stat.name}`}
                  className="w-8 h-8 flex items-center justify-center border border-[#8A6C36] bg-[#1B2C38] text-[#E6C67E] hover:border-[#E6C67E] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              {/* Origin Modifier Picker for eligible stats */}
              {isOriginEligible && bonusMode === '2-1' && (
                <div className="flex items-center gap-2 pt-1">
                  <span className="font-pixel text-[0.44rem] text-[#9EB3C2]">BONUS:</span>
                  {[2, 1].map((val) => {
                    const active = originBonus === val;
                    return (
                      <button
                        key={val}
                        type="button"
                        onClick={() => setOriginBonus(code, val)}
                        className={`font-pixel text-[0.48rem] px-2.5 py-1 border cursor-pointer transition-colors ${
                          active
                            ? 'bg-[#C9A25B] border-[#FFF0C2] text-[#141D26]'
                            : 'bg-[#141D26] border-[#8A6C36]/70 text-[#E6C67E] hover:border-[#E6C67E]'
                        }`}
                      >
                        +{val}
                      </button>
                    );
                  })}
                </div>
              )}

              {isOriginEligible && bonusMode === '1-1-1' && (
                <div className="text-[0.68rem] text-[#E6C67E] font-medium pt-1">
                  ✓ +1 applied automatically from Background
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Bottom Navigation */}
      <div className="mt-8 pt-4 border-t border-[#2C4759] flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="rpg-btn-secondary px-4 py-2.5 text-[0.56rem]"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>PROFICIENCIES</span>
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
            <span>SPELLS</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
