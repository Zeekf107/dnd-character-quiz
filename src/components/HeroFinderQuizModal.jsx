import { useMemo, useState } from 'react';
import { Check, Compass, RotateCcw, Sparkles, X } from 'lucide-react';
import { CLASSES } from '../data/dndData';
import PortraitFrame from './PortraitFrame';
import { StatLinksGroup } from './StatLinks';

// 7 questions covering BOTH combat style and out-of-combat utility.
// Each option awards points to `classes` (and subtle playstyle `subclasses`
// tie-breaker weights) to rank the top 3 Level 1 class matches.
const QUIZ_QUESTIONS = [
  {
    id: 'combat_opener',
    category: 'COMBAT',
    prompt: 'When battle erupts, what is your instinctive opening move?',
    options: [
      {
        label: 'Charge straight in and hit the biggest threat hard.',
        detail: 'Frontline momentum, heavy blows, and intimidation.',
        classes: { barbarian: 4, fighter: 3, paladin: 3 },
        subclasses: {
          berserker: 3,
          zealot: 2,
          champion: 3,
          vengeance: 3,
          glory: 2,
        },
      },
      {
        label: 'Slip past the frontline to strike a vulnerable target.',
        detail: 'Speed, stealth, precision, and timing.',
        classes: { rogue: 4, monk: 3, ranger: 3 },
        subclasses: {
          assassin: 3,
          shadow: 3,
          'gloom-stalker': 3,
          soulknife: 2,
          'open-hand': 2,
        },
      },
      {
        label: 'Warp the battlefield with a decisive spell.',
        detail: 'AoE blasts, elemental hazards, or disabling control.',
        classes: { wizard: 4, sorcerer: 3, druid: 3, warlock: 2 },
        subclasses: {
          evoker: 3,
          diviner: 2,
          draconic: 2,
          land: 2,
          sea: 2,
          fiend: 2,
          'wild-magic': 2,
        },
      },
      {
        label: 'Shield allies, heal wounds, and swing the tempo together.',
        detail: 'Protection, wards, buffs, and battlefield leadership.',
        classes: { cleric: 4, bard: 3, paladin: 2, druid: 2 },
        subclasses: {
          life: 3,
          light: 2,
          glamour: 3,
          devotion: 3,
          stars: 2,
          'world-tree': 3,
          celestial: 2,
        },
      },
    ],
  },
  {
    id: 'combat_range',
    category: 'COMBAT',
    prompt: 'Where do you feel most at home during a dangerous fight?',
    options: [
      {
        label: 'Toe-to-toe in heavy melee, daring enemies to hit me.',
        detail: 'High durability, taunts, and relentless close combat.',
        classes: { barbarian: 4, paladin: 3, fighter: 3, druid: 1 },
        subclasses: {
          'wild-heart': 3,
          'world-tree': 2,
          moon: 3,
          ancients: 2,
          war: 3,
          'battle-master': 2,
        },
      },
      {
        label: 'Dancing in and out of reach — hit, reposition, repeat.',
        detail: 'High mobility, reactions, and skirmisher flow.',
        classes: { monk: 4, rogue: 3, bard: 2, ranger: 2 },
        subclasses: {
          dance: 3,
          elements: 3,
          'open-hand': 2,
          thief: 2,
          archfey: 3,
          'beast-master': 2,
        },
      },
      {
        label: 'Mid-range, flexing between weapon strikes and clutch spells.',
        detail: 'Hybrid tactics that adapt every single round.',
        classes: { cleric: 3, ranger: 3, warlock: 3, paladin: 2, fighter: 2 },
        subclasses: {
          'eldritch-knight': 3,
          'psi-warrior': 3,
          valor: 3,
          hunter: 3,
          'arcane-trickster': 2,
          'fey-wanderer': 2,
        },
      },
      {
        label: 'Safe in the backline orchestrating spells from afar.',
        detail: 'Long-range artillery, summons, and tactical geometry.',
        classes: { wizard: 4, sorcerer: 4, warlock: 2, bard: 1 },
        subclasses: {
          abjurer: 3,
          diviner: 3,
          evoker: 2,
          aberrant: 3,
          clockwork: 3,
          'great-old-one': 3,
          stars: 2,
        },
      },
    ],
  },
  {
    id: 'combat_tempo',
    category: 'COMBAT',
    prompt: 'Which resource rhythm sounds most fun to play?',
    options: [
      {
        label: 'Reliable every turn — strong attacks with minimal bookkeeping.',
        detail: 'Always ready to swing, shoot, or sprint.',
        classes: { fighter: 4, rogue: 3, barbarian: 3, ranger: 2 },
        subclasses: {
          champion: 3,
          hunter: 3,
          assassin: 2,
          berserker: 2,
          thief: 2,
        },
      },
      {
        label: 'Quick tactical spikes that recharge on Short Rests.',
        detail: 'Snappy combat tricks and frequent resets.',
        classes: { warlock: 4, monk: 4, fighter: 3 },
        subclasses: {
          'battle-master': 3,
          'psi-warrior': 2,
          mercy: 2,
          fiend: 2,
          archfey: 2,
          celestial: 2,
        },
      },
      {
        label: 'Rule-breaking combo turns burning big spell resources.',
        detail: 'Metamagic, smites, and game-changing bursts.',
        classes: { sorcerer: 4, paladin: 3, wizard: 2, cleric: 2 },
        subclasses: {
          draconic: 3,
          'wild-magic': 3,
          vengeance: 2,
          light: 2,
          evoker: 2,
          aberrant: 2,
        },
      },
      {
        label: 'Clever reactions, illusions, and messing with enemy rolls.',
        detail: 'Outsmart the DM instead of just out-damaging them.',
        classes: { bard: 4, wizard: 3, rogue: 2, sorcerer: 2 },
        subclasses: {
          lore: 3,
          diviner: 3,
          illusionist: 3,
          clockwork: 3,
          trickery: 3,
          'arcane-trickster': 3,
        },
      },
    ],
  },
  {
    id: 'utility_problem',
    category: 'UTILITY',
    prompt: 'A locked ancient vault blocks the party. How do you solve it?',
    options: [
      {
        label: 'Crack the lock, disarm the trap, or scout another way in.',
        detail: 'Finesse, perception, and nimble problem solving.',
        classes: { rogue: 4, ranger: 3, monk: 2 },
        subclasses: {
          thief: 3,
          soulknife: 2,
          'arcane-trickster': 2,
          'gloom-stalker': 2,
          shadow: 2,
        },
      },
      {
        label: 'Analyze the runes and cast the exact spell to bypass it.',
        detail: 'Arcana, rituals, and magical versatility.',
        classes: { wizard: 4, druid: 2, sorcerer: 2, warlock: 2 },
        subclasses: {
          abjurer: 2,
          diviner: 2,
          illusionist: 2,
          land: 2,
          'great-old-one': 2,
          clockwork: 2,
        },
      },
      {
        label: 'Talk the guard into handing over the key — or bluff past them.',
        detail: 'Persuasion, deception, disguise, and charm.',
        classes: { bard: 4, warlock: 2, sorcerer: 2, rogue: 2 },
        subclasses: {
          glamour: 3,
          lore: 2,
          'fey-wanderer': 3,
          trickery: 2,
          archfey: 2,
          assassin: 1,
        },
      },
      {
        label: 'Brace my shoulders and force the heavy iron door open.',
        detail: 'Athletics, durability, and direct action.',
        classes: { barbarian: 4, fighter: 3, paladin: 2 },
        subclasses: {
          berserker: 2,
          glory: 3,
          champion: 2,
          'wild-heart': 2,
          'open-hand': 2,
        },
      },
    ],
  },
  {
    id: 'utility_exploration',
    category: 'UTILITY',
    prompt: 'Between battles, which party role do you enjoy owning most?',
    options: [
      {
        label: 'The Guide — tracking threats, surviving wilds, and befriending beasts.',
        detail: 'Survival, Nature, Perception, and Animal Handling.',
        classes: { ranger: 4, druid: 4, barbarian: 1 },
        subclasses: {
          'beast-master': 3,
          'wild-heart': 3,
          hunter: 2,
          moon: 2,
          land: 2,
          sea: 2,
        },
      },
      {
        label: 'The Scholar — recalling lore, decoding mysteries, and rituals.',
        detail: 'Arcana, History, Investigation, and Religion.',
        classes: { wizard: 4, bard: 3, cleric: 2, fighter: 1 },
        subclasses: {
          lore: 3,
          diviner: 2,
          'psi-warrior': 2,
          'eldritch-knight': 2,
          stars: 2,
          soulknife: 2,
        },
      },
      {
        label: 'The Face — leading diplomacy, inspiring crowds, and making deals.',
        detail: 'Persuasion, Deception, Performance, and Intimidation.',
        classes: { bard: 4, paladin: 3, sorcerer: 2, warlock: 2 },
        subclasses: {
          glamour: 2,
          valor: 2,
          devotion: 2,
          'fey-wanderer': 3,
          draconic: 2,
          fiend: 2,
        },
      },
      {
        label: 'The Guardian — tending wounds, lifting curses, and keeping watch.',
        detail: 'Medicine, Insight, Protection, and steady support.',
        classes: { cleric: 4, monk: 2, paladin: 2, druid: 2 },
        subclasses: {
          life: 3,
          mercy: 3,
          ancients: 2,
          'world-tree': 2,
          celestial: 3,
          abjurer: 2,
        },
      },
    ],
  },
  {
    id: 'power_source',
    category: 'FANTASY',
    prompt: 'Which source of power speaks to your character’s story?',
    options: [
      {
        label: 'Pure grit, weapon mastery, and physical perfection.',
        detail: 'Steel, muscle, and disciplined instincts.',
        classes: { fighter: 4, barbarian: 3, monk: 3, rogue: 2 },
        subclasses: {
          'battle-master': 3,
          champion: 2,
          'open-hand': 3,
          berserker: 2,
          thief: 2,
        },
      },
      {
        label: 'Raw arcane talent — spellbooks, bloodlines, or cosmic geometry.',
        detail: 'Commanding reality itself with thought or instinct.',
        classes: { wizard: 4, sorcerer: 4, fighter: 1, rogue: 1 },
        subclasses: {
          evoker: 2,
          illusionist: 2,
          aberrant: 2,
          clockwork: 2,
          'eldritch-knight': 2,
          'arcane-trickster': 2,
        },
      },
      {
        label: 'Sacred vows, celestial grace, or the fury of untamed nature.',
        detail: 'Power bound to a higher ideal or living world.',
        classes: { cleric: 3, paladin: 3, druid: 3, ranger: 2 },
        subclasses: {
          devotion: 2,
          zealot: 3,
          life: 2,
          light: 2,
          stars: 2,
          ancients: 3,
          elements: 2,
        },
      },
      {
        label: 'Forbidden pacts, shadowy secrets, or whimsical fey bargains.',
        detail: 'Mysterious gifts with unforgettable drama.',
        classes: { warlock: 4, rogue: 2, bard: 2, ranger: 1 },
        subclasses: {
          'great-old-one': 3,
          archfey: 3,
          fiend: 2,
          shadow: 3,
          trickery: 3,
          'gloom-stalker': 2,
        },
      },
    ],
  },
  {
    id: 'spotlight',
    category: 'PLAYSTYLE',
    prompt: 'Pick the single moment that would make your night at the table:',
    options: [
      {
        label: 'Landing a jaw-dropping boss-killing crit or radiant smite.',
        detail: 'Everyone at the table cheers when the dice explode.',
        classes: { paladin: 4, fighter: 3, barbarian: 3, rogue: 2 },
        subclasses: {
          vengeance: 3,
          champion: 3,
          assassin: 3,
          zealot: 2,
          war: 2,
        },
      },
      {
        label: 'Turning a hopeless failure into a miracle save or clutch heal.',
        detail: 'The calm hero who holds the whole party together.',
        classes: { cleric: 4, bard: 3, paladin: 2, druid: 2 },
        subclasses: {
          life: 3,
          diviner: 3,
          clockwork: 2,
          mercy: 3,
          celestial: 2,
          'world-tree': 2,
        },
      },
      {
        label: 'Dropping a wildly creative spell or illusion that ruins the villain’s plan.',
        detail: 'Pure tactical genius the DM never saw coming.',
        classes: { wizard: 4, sorcerer: 3, druid: 2, bard: 2 },
        subclasses: {
          illusionist: 3,
          'wild-magic': 3,
          abjurer: 2,
          trickery: 2,
          'arcane-trickster': 2,
          sea: 2,
        },
      },
      {
        label: 'Vanishing cleanly, disarming a trap, and stealing the relic unseen.',
        detail: 'Effortless style, precision, and cool under pressure.',
        classes: { rogue: 4, monk: 3, ranger: 3, warlock: 1 },
        subclasses: {
          thief: 3,
          soulknife: 3,
          shadow: 3,
          'gloom-stalker': 3,
          archfey: 2,
        },
      },
    ],
  },
];

function computeRecommendations(answers) {
  const classScores = {};
  const subclassScores = {};

  for (const cls of CLASSES) {
    classScores[cls.id] = 0;
    for (const sub of cls.subclasses || []) {
      subclassScores[`${cls.id}:${sub.id}`] = 0;
    }
  }

  answers.forEach((optionIdx, qIdx) => {
    const chosen = QUIZ_QUESTIONS[qIdx]?.options[optionIdx];
    if (!chosen) return;

    for (const [clsId, pts] of Object.entries(chosen.classes || {})) {
      classScores[clsId] = (classScores[clsId] || 0) + pts;
    }

    for (const cls of CLASSES) {
      for (const sub of cls.subclasses || []) {
        const subPts = chosen.subclasses?.[sub.id] || 0;
        if (subPts > 0) {
          const key = `${cls.id}:${sub.id}`;
          subclassScores[key] = (subclassScores[key] || 0) + subPts;
        }
      }
    }
  });

  // For each class, find its highest-scoring subclass tailored to the player's answers
  const combos = CLASSES.map((cls) => {
    const rankedSubs = [...(cls.subclasses || [])].sort((a, b) => {
      const diff =
        (subclassScores[`${cls.id}:${b.id}`] || 0) -
        (subclassScores[`${cls.id}:${a.id}`] || 0);
      return diff;
    });
    const bestSub = rankedSubs[0];
    const subBonus = bestSub ? subclassScores[`${cls.id}:${bestSub.id}`] || 0 : 0;
    return {
      classChoice: cls,
      subclass: bestSub,
      classScore: classScores[cls.id] || 0,
      subclassScore: subBonus,
      totalScore: (classScores[cls.id] || 0) * 1.4 + subBonus,
    };
  }).sort((a, b) => b.totalScore - a.totalScore);

  return {
    primary: combos[0],
    secondary: combos.slice(1, 3),
  };
}

export default function HeroFinderQuizModal({
  isOpen,
  onClose,
  onApplyRecommendation,
  onStatClick,
}) {
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState([]);

  const isComplete = stepIndex >= QUIZ_QUESTIONS.length;
  const currentQuestion = QUIZ_QUESTIONS[stepIndex];

  const recommendation = useMemo(
    () => (isComplete ? computeRecommendations(answers) : null),
    [isComplete, answers],
  );

  if (!isOpen) return null;

  function handleAnswer(optionIdx) {
    const next = [...answers.slice(0, stepIndex), optionIdx];
    setAnswers(next);
    setStepIndex(stepIndex + 1);
  }

  function handleRetake() {
    setAnswers([]);
    setStepIndex(0);
  }

  function handleClose() {
    handleRetake();
    onClose();
  }

  function handleApplyCombo(combo) {
    if (!combo) return;
    onApplyRecommendation(combo.classChoice);
    handleClose();
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#0a1017]/82 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Class Quiz"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div className="rpg-panel animate-rpg-in w-full max-w-3xl max-h-[92vh] flex flex-col overflow-hidden">
        <span className="rpg-corner rpg-corner-tl" />
        <span className="rpg-corner rpg-corner-tr" />
        <span className="rpg-corner rpg-corner-bl" />
        <span className="rpg-corner rpg-corner-br" />

        {/* Header */}
        <div className="flex items-center justify-between gap-3 px-4 py-3 sm:px-6 border-b-2 border-[#8A6C36]/70 bg-[#1B2C38]">
          <div className="flex items-center gap-2.5">
            <Compass className="w-5 h-5 text-[#E6C67E]" />
            <div>
              <h2 className="font-display text-lg font-bold text-[#E6C67E] leading-tight">
                Class Finder Quiz
              </h2>
              <p className="font-pixel text-[0.48rem] text-[#A78BFA] uppercase tracking-wider mt-0.5">
                {isComplete
                  ? 'TOP 3 PLAYSTYLE MATCHES'
                  : `QUESTION ${stepIndex + 1} OF ${QUIZ_QUESTIONS.length} • ${currentQuestion.category}`}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close quiz"
            className="p-1.5 text-[#9EB3C2] hover:text-[#E6C67E] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Progress Bar */}
        <div className="h-1.5 bg-[#0E151C] w-full">
          <div
            className="h-full bg-gradient-to-r from-[#8B5CF6] to-[#E6C67E] transition-all duration-300"
            style={{
              width: `${((isComplete ? QUIZ_QUESTIONS.length : stepIndex) / QUIZ_QUESTIONS.length) * 100}%`,
            }}
          />
        </div>

        {/* Body */}
        <div className="overflow-y-auto p-4 sm:p-6">
          {!isComplete && currentQuestion && (
            <div className="space-y-4">
              <div className="text-center">
                <span
                  className={`inline-block font-pixel text-[0.46rem] px-2 py-0.5 border mb-2.5 uppercase tracking-wider ${
                    currentQuestion.category === 'COMBAT'
                      ? 'bg-[#EF4444]/15 border-[#F87171]/70 text-[#FCA5A5]'
                      : currentQuestion.category === 'UTILITY'
                        ? 'bg-[#10B981]/15 border-[#34D399]/70 text-[#6EE7B7]'
                        : 'bg-[#8B5CF6]/20 border-[#A78BFA]/70 text-[#DDD6FE]'
                  }`}
                >
                  {currentQuestion.category}
                </span>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#FFF4D6] leading-snug">
                  {currentQuestion.prompt}
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {currentQuestion.options.map((opt, idx) => (
                  <button
                    key={opt.label}
                    type="button"
                    onClick={() => handleAnswer(idx)}
                    className="rpg-card text-left p-4 cursor-pointer flex flex-col gap-1.5"
                  >
                    <span className="font-pixel text-[0.46rem] text-[#A78BFA]">
                      OPTION 0{idx + 1}
                    </span>
                    <span className="font-display text-sm sm:text-base font-bold text-[#F1ECE1] leading-snug">
                      {opt.label}
                    </span>
                    <span className="text-xs text-[#A9BCCB] leading-relaxed">
                      {opt.detail}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {isComplete && recommendation && (
            <div className="space-y-5">
              {/* Primary Match */}
              <div className="rpg-panel-deep p-4 sm:p-5 border-[#E6C67E]">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 font-pixel text-[0.52rem] px-2.5 py-1 bg-[#8B5CF6]/25 border border-[#8B5CF6] text-[#DDD6FE] uppercase">
                    <Sparkles className="w-3.5 h-3.5 text-[#E6C67E]" />
                    #1 Top Match
                  </span>
                  <div className="flex items-center gap-1.5">
                    <span className="font-pixel text-[0.44rem] text-[#9EB3C2]">PRIMARY:</span>
                    <StatLinksGroup
                      statString={recommendation.primary.classChoice.primaryStat}
                      onStatClick={onStatClick}
                      compact
                    />
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4">
                  <div className="w-24 sm:w-28 shrink-0">
                    <PortraitFrame
                      portraitKey={recommendation.primary.classChoice.portraitKey}
                      icon={recommendation.primary.classChoice.icon}
                      accent={recommendation.primary.classChoice.accent}
                      alt={recommendation.primary.classChoice.name}
                      compact
                    />
                  </div>

                  <div className="flex-1 text-center sm:text-left min-w-0">
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#E6C67E] leading-tight">
                      {recommendation.primary.classChoice.name}
                    </h3>
                    <div className="mt-1 font-pixel text-[0.52rem] text-[#A78BFA] uppercase tracking-wider">
                      {recommendation.primary.classChoice.id === 'cleric'
                        ? 'LV 1 CHOICE: DIVINE ORDER (PROTECTOR / THAUMATURGE)'
                        : recommendation.primary.classChoice.id === 'warlock'
                          ? 'LV 1 CHOICE: ELDRITCH INVOCATION'
                          : recommendation.primary.classChoice.role}
                    </div>
                    <p className="mt-2 text-xs sm:text-sm text-[#DDE7EE] leading-relaxed">
                      {recommendation.primary.classChoice.summary}
                    </p>
                    <div className="mt-3 flex flex-wrap items-center justify-center sm:justify-start gap-2">
                      <button
                        type="button"
                        id="btn-apply-quiz-match"
                        onClick={() => handleApplyCombo(recommendation.primary)}
                        className="rpg-btn-primary px-4 py-2.5 text-[0.56rem]"
                      >
                        <Check className="w-3.5 h-3.5" />
                        <span>USE {recommendation.primary.classChoice.name.toUpperCase()}</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* 2 Secondary Class Matches */}
              <div>
                <h4 className="font-pixel text-[0.54rem] text-[#C9A25B] uppercase tracking-wider mb-3">
                  2 Secondary Class Matches
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {recommendation.secondary.map((combo, idx) => (
                    <div
                      key={combo.classChoice.id}
                      className="rpg-panel-deep p-4 flex flex-col h-full gap-3 border-[#8A6C36]/80"
                    >
                      <div className="flex items-start gap-3">
                        <div className="w-16 shrink-0">
                          <PortraitFrame
                            portraitKey={combo.classChoice.portraitKey}
                            icon={combo.classChoice.icon}
                            accent={combo.classChoice.accent}
                            alt={combo.classChoice.name}
                            compact
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <span className="font-pixel text-[0.44rem] text-[#9EB3C2]">
                            #{idx + 2} ALTERNATE
                          </span>
                          <h5 className="font-display text-lg font-bold text-[#F1ECE1] leading-tight">
                            {combo.classChoice.name}
                          </h5>
                          <div className="mt-0.5 font-pixel text-[0.42rem] text-[#A78BFA] uppercase leading-relaxed">
                            {combo.classChoice.id === 'cleric'
                              ? 'LV 1: DIVINE ORDER'
                              : combo.classChoice.id === 'warlock'
                                ? 'LV 1: ELDRITCH INVOCATION'
                                : combo.classChoice.tag}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="font-pixel text-[0.44rem] text-[#9EB3C2]">PRIMARY:</span>
                        <StatLinksGroup
                          statString={combo.classChoice.primaryStat}
                          onStatClick={onStatClick}
                          compact
                        />
                      </div>

                      <p className="text-xs text-[#C7D5DF] leading-relaxed flex-1">
                        {combo.classChoice.summary}
                      </p>

                      <button
                        type="button"
                        onClick={() => handleApplyCombo(combo)}
                        className="rpg-btn-secondary w-full py-2 text-[0.52rem]"
                      >
                        <span>PICK {combo.classChoice.name.toUpperCase()}</span>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-4 py-3.5 sm:px-6 border-t-2 border-[#8A6C36]/70 bg-[#141D26] flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-2.5">
          {isComplete ? (
            <>
              <button
                type="button"
                onClick={handleRetake}
                className="rpg-btn-secondary px-4 py-2.5 text-[0.56rem]"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>RETAKE QUIZ</span>
              </button>
              <button
                type="button"
                onClick={handleClose}
                className="rpg-btn-arcane px-4 py-2.5 text-[0.56rem]"
              >
                <span>CLOSE</span>
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={() =>
                  stepIndex > 0 ? setStepIndex(stepIndex - 1) : handleClose()
                }
                className="rpg-btn-secondary px-4 py-2.5 text-[0.56rem]"
              >
                <span className="key-cap">B</span>
                <span>{stepIndex > 0 ? 'PREVIOUS' : 'CLOSE'}</span>
              </button>
              <span className="font-pixel text-[0.46rem] text-[#7E96A7] text-center sm:text-right">
                COMBAT &amp; UTILITY PLAYSTYLE • 7 QUESTIONS
              </span>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
