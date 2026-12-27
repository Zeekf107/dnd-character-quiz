import { Check, ChevronLeft, ChevronRight, Lock, Shield, Sparkles, Star, Wrench } from 'lucide-react';
import {
  ALL_SKILLS,
  CLASS_PROFICIENCIES,
  ELF_KEEN_SENSES_OPTIONS,
  SKILL_BY_NAME,
} from '../data/level1Data';
import { StatBadge } from './StatLinks';

export default function ProficienciesSlide({
  character,
  proficiencies,
  onChangeProficiencies,
  onStatClick,
  onBack,
  onContinue,
  showBackToSummary,
  onBackToSummary,
}) {
  const cls = character.classChoice;
  const species = character.species;
  const bg = character.background;

  const classProf = CLASS_PROFICIENCIES[cls?.id] || {
    saves: [],
    armor: [],
    weapons: [],
    skillCount: 2,
    skillOptions: ALL_SKILLS.map((s) => s.name),
  };

  // Already-granted skills from Background (comma-separated string in dndData.js)
  const backgroundSkills = bg?.skills
    ? bg.skills.split(',').map((s) => s.trim()).filter(Boolean)
    : [];

  const isElf = species?.id === 'elf';
  const isHuman = species?.id === 'human';
  const hasSkilledFeat = bg?.originFeat === 'Skilled';
  const expertiseCount = classProf.expertiseCount || 0;

  const classSkills = proficiencies.classSkills || [];
  const speciesSkill = proficiencies.speciesSkill || null;
  const skilledSkills = proficiencies.skilledSkills || [];
  const expertiseSkills = proficiencies.expertiseSkills || [];

  // All skills currently locked/selected across sources (for preventing duplicates & computing Expertise)
  const nonClassSelected = new Set([
    ...backgroundSkills,
    ...(speciesSkill ? [speciesSkill] : []),
    ...skilledSkills,
  ]);

  const allProficientSkills = Array.from(
    new Set([
      ...backgroundSkills,
      ...classSkills,
      ...(speciesSkill ? [speciesSkill] : []),
      ...skilledSkills,
    ]),
  ).sort();

  function toggleListSkill(key, skillName, maxCount, blockedSet) {
    const current = proficiencies[key] || [];
    if (current.includes(skillName)) {
      const next = current.filter((s) => s !== skillName);
      // Also drop from expertise if no longer proficient
      const nextExp =
        key === 'classSkills' || key === 'skilledSkills'
          ? expertiseSkills.filter((s) => s !== skillName || backgroundSkills.includes(s))
          : expertiseSkills;
      onChangeProficiencies({
        ...proficiencies,
        [key]: next,
        expertiseSkills: nextExp,
      });
      return;
    }
    if (blockedSet?.has(skillName)) return;
    if (current.length >= maxCount) return;
    onChangeProficiencies({
      ...proficiencies,
      [key]: [...current, skillName],
    });
  }

  function handleSelectSpeciesSkill(skillName) {
    const next = speciesSkill === skillName ? null : skillName;
    onChangeProficiencies({
      ...proficiencies,
      speciesSkill: next,
      expertiseSkills: expertiseSkills.filter((s) => s !== speciesSkill || s === next),
    });
  }

  const classComplete = classSkills.length === classProf.skillCount;
  const speciesComplete = (!isElf && !isHuman) || Boolean(speciesSkill);
  const skilledComplete = !hasSkilledFeat || skilledSkills.length === 3;
  const expertiseComplete = expertiseCount === 0 || expertiseSkills.length === expertiseCount;

  const totalRequired =
    classProf.skillCount + (isElf || isHuman ? 1 : 0) + (hasSkilledFeat ? 3 : 0) + expertiseCount;
  const totalSelected =
    classSkills.length + (speciesSkill ? 1 : 0) + skilledSkills.length + expertiseSkills.length;

  return (
    <section className="animate-rpg-in max-w-5xl mx-auto">
      {/* Header */}
      <div className="text-center mb-6">
        <span className="inline-block font-pixel text-[0.55rem] px-2.5 py-1 bg-[#1B2C38] border border-[#8A6C36] text-[#E6C67E] tracking-wider uppercase mb-2.5">
          STEP 06 • PROFICIENCIES (LV 1)
        </span>
        <h1 className="font-display text-2xl sm:text-4xl font-bold text-[#FFF4D6] tracking-wide">
          Choose Your Proficiencies
        </h1>
        <p className="mt-2 text-sm sm:text-base text-[#C2D2DE] max-w-2xl mx-auto">
          Your <strong className="text-[#E6C67E]">{cls?.name || 'Class'}</strong>,{' '}
          <strong className="text-[#E6C67E]">{species?.name || 'Species'}</strong>, and{' '}
          <strong className="text-[#E6C67E]">{bg?.name || 'Background'}</strong> grant automatic
          training plus skill picks. Tap any stat chip to inspect its utility.
        </p>

        <div className="mt-3 inline-flex items-center gap-2 font-pixel text-[0.52rem] px-3 py-1.5 bg-[#1B2C38] border border-[#C9A25B]/80 text-[#E6C67E]">
          <Sparkles className="w-3.5 h-3.5 text-[#A78BFA]" />
          <span>
            SELECTIONS: {totalSelected} / {totalRequired}
          </span>
        </div>
      </div>

      <div className="space-y-4">
        {/* Included Automatic Proficiencies */}
        <div className="rpg-panel p-4 sm:p-5">
          <span className="rpg-corner rpg-corner-tl" />
          <span className="rpg-corner rpg-corner-tr" />
          <span className="rpg-corner rpg-corner-bl" />
          <span className="rpg-corner rpg-corner-br" />

          <div className="flex items-center gap-2 font-pixel text-[0.55rem] text-[#E6C67E] uppercase tracking-wider mb-3">
            <Shield className="w-4 h-4 text-[#A78BFA]" />
            Included Automatically (Level 1)
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
            <div className="rpg-panel-deep p-3 space-y-2">
              <div className="font-pixel text-[0.48rem] text-[#9EB3C2]">SAVING THROWS</div>
              <div className="flex flex-wrap gap-1.5">
                {classProf.saves.map((code) => (
                  <StatBadge key={code} code={code} onStatClick={onStatClick} />
                ))}
              </div>
              <div className="pt-1 border-t border-[#2C4759] text-[0.72rem] text-[#C7D5DF]">
                <strong className="text-[#E6C67E]">Armor:</strong> {classProf.armor.join(', ')}
              </div>
              <div className="text-[0.72rem] text-[#C7D5DF]">
                <strong className="text-[#E6C67E]">Weapons:</strong> {classProf.weapons.join(', ')}
              </div>
            </div>

            <div className="rpg-panel-deep p-3 space-y-2">
              <div className="font-pixel text-[0.48rem] text-[#9EB3C2]">
                BACKGROUND SKILLS ({bg?.name?.toUpperCase() || 'ORIGIN'})
              </div>
              <div className="flex flex-wrap gap-1.5">
                {backgroundSkills.length > 0 ? (
                  backgroundSkills.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center gap-1 px-2 py-1 border border-[#C9A25B]/80 bg-[#243B4A] text-[#FFF4D6] text-xs font-medium"
                    >
                      <Lock className="w-3 h-3 text-[#E6C67E]" />
                      {skill}
                    </span>
                  ))
                ) : (
                  <span className="text-[#8FA7B8]">Select a background first.</span>
                )}
              </div>
            </div>

            <div className="rpg-panel-deep p-3 space-y-2">
              <div className="font-pixel text-[0.48rem] text-[#9EB3C2]">TOOL PROFICIENCY</div>
              <div className="flex items-center gap-2 text-sm text-[#F1ECE1] font-medium">
                <Wrench className="w-4 h-4 text-[#E6C67E] shrink-0" />
                <span>{bg?.tool || '—'}</span>
              </div>
              {bg?.originFeat && (
                <div className="pt-1 border-t border-[#2C4759] text-[0.72rem] text-[#DDD6FE]">
                  <strong>Origin Feat:</strong> {bg.originFeat}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Class Skill Picks */}
        <div className="rpg-panel p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <h2 className="font-display text-lg font-bold text-[#E6C67E]">
              {cls?.name || 'Class'} Skills — Choose {classProf.skillCount}
            </h2>
            <span
              className={`font-pixel text-[0.5rem] px-2 py-1 border ${
                classComplete
                  ? 'border-[#34D399] bg-[#10B981]/20 text-[#6EE7B7]'
                  : 'border-[#C9A25B] bg-[#141D26] text-[#E6C67E]'
              }`}
            >
              {classSkills.length} / {classProf.skillCount}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {classProf.skillOptions.map((skillName) => {
              const info = SKILL_BY_NAME[skillName.toLowerCase()];
              const isSelected = classSkills.includes(skillName);
              const isLockedByOther = nonClassSelected.has(skillName);
              const isMaxed = !isSelected && classSkills.length >= classProf.skillCount;

              return (
                <div
                  key={skillName}
                  role="button"
                  tabIndex={isLockedByOther || isMaxed ? -1 : 0}
                  onClick={() =>
                    !isLockedByOther &&
                    !isMaxed &&
                    toggleListSkill('classSkills', skillName, classProf.skillCount, nonClassSelected)
                  }
                  onKeyDown={(e) => {
                    if ((e.key === 'Enter' || e.key === ' ') && !isLockedByOther && !isMaxed) {
                      e.preventDefault();
                      toggleListSkill('classSkills', skillName, classProf.skillCount, nonClassSelected);
                    }
                  }}
                  className={`flex items-center justify-between gap-2 px-3 py-2.5 border-2 transition-all ${
                    isSelected
                      ? 'bg-[#2C4759] border-[#E6C67E] text-[#FFF8E7] cursor-pointer shadow-[0_0_12px_rgba(201,162,91,0.22)]'
                      : isLockedByOther
                        ? 'bg-[#141D26]/70 border-[#2C4759] text-[#7E96A7] cursor-not-allowed'
                        : isMaxed
                          ? 'bg-[#141D26]/60 border-[#2C4759] text-[#7E96A7] opacity-65 cursor-not-allowed'
                          : 'bg-[#1B2C38] border-[#8A6C36]/60 text-[#E4EDF3] hover:border-[#E6C67E] cursor-pointer'
                  }`}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className={`w-4 h-4 flex items-center justify-center border shrink-0 ${
                        isSelected
                          ? 'bg-[#C9A25B] border-[#FFF0C2] text-[#141D26]'
                          : 'border-[#8A6C36] bg-[#101820]'
                      }`}
                    >
                      {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                      {!isSelected && isLockedByOther && <Lock className="w-2.5 h-2.5 text-[#7E96A7]" />}
                    </span>
                    <span className="text-xs sm:text-sm font-medium truncate">{skillName}</span>
                  </div>
                  {info?.stat && <StatBadge code={info.stat} onStatClick={onStatClick} compact />}
                </div>
              );
            })}
          </div>
        </div>

        {/* Species Bonus Skill (Elf Keen Senses / Human Skillful) */}
        {(isElf || isHuman) && (
          <div className="rpg-panel p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h2 className="font-display text-lg font-bold text-[#E6C67E]">
                {isElf ? 'Elf — Keen Senses (Choose 1)' : 'Human — Skillful (Choose 1)'}
              </h2>
              <span
                className={`font-pixel text-[0.5rem] px-2 py-1 border ${
                  speciesComplete
                    ? 'border-[#34D399] bg-[#10B981]/20 text-[#6EE7B7]'
                    : 'border-[#C9A25B] bg-[#141D26] text-[#E6C67E]'
                }`}
              >
                {speciesSkill ? 1 : 0} / 1
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {(isElf ? ELF_KEEN_SENSES_OPTIONS : ALL_SKILLS.map((s) => s.name)).map(
                (skillName) => {
                  const info = SKILL_BY_NAME[skillName.toLowerCase()];
                  const isSelected = speciesSkill === skillName;
                  const alreadyOwned =
                    backgroundSkills.includes(skillName) ||
                    classSkills.includes(skillName) ||
                    skilledSkills.includes(skillName);

                  return (
                    <div
                      key={skillName}
                      role="button"
                      tabIndex={alreadyOwned ? -1 : 0}
                      onClick={() => !alreadyOwned && handleSelectSpeciesSkill(skillName)}
                      onKeyDown={(e) => {
                        if ((e.key === 'Enter' || e.key === ' ') && !alreadyOwned) {
                          e.preventDefault();
                          handleSelectSpeciesSkill(skillName);
                        }
                      }}
                      className={`flex items-center justify-between gap-2 px-3 py-2 border-2 transition-all ${
                        isSelected
                          ? 'bg-[#2C4759] border-[#E6C67E] text-[#FFF8E7] cursor-pointer'
                          : alreadyOwned
                            ? 'bg-[#141D26]/70 border-[#2C4759] text-[#7E96A7] cursor-not-allowed'
                            : 'bg-[#1B2C38] border-[#8A6C36]/60 text-[#E4EDF3] hover:border-[#E6C67E] cursor-pointer'
                      }`}
                    >
                      <span className="text-xs font-medium truncate">
                        {isSelected ? '✓ ' : ''}
                        {skillName}
                      </span>
                      {info?.stat && <StatBadge code={info.stat} onStatClick={onStatClick} compact />}
                    </div>
                  );
                },
              )}
            </div>
          </div>
        )}

        {/* Skilled Origin Feat (Charlatan, Noble, Scribe) */}
        {hasSkilledFeat && (
          <div className="rpg-panel p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h2 className="font-display text-lg font-bold text-[#E6C67E]">
                Origin Feat: Skilled — Choose 3 Bonus Skills
              </h2>
              <span
                className={`font-pixel text-[0.5rem] px-2 py-1 border ${
                  skilledComplete
                    ? 'border-[#34D399] bg-[#10B981]/20 text-[#6EE7B7]'
                    : 'border-[#C9A25B] bg-[#141D26] text-[#E6C67E]'
                }`}
              >
                {skilledSkills.length} / 3
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
              {ALL_SKILLS.map((skill) => {
                const isSelected = skilledSkills.includes(skill.name);
                const blocked =
                  backgroundSkills.includes(skill.name) ||
                  classSkills.includes(skill.name) ||
                  speciesSkill === skill.name;
                const isMaxed = !isSelected && skilledSkills.length >= 3;

                return (
                  <div
                    key={skill.id}
                    role="button"
                    tabIndex={blocked || isMaxed ? -1 : 0}
                    onClick={() =>
                      !blocked &&
                      !isMaxed &&
                      toggleListSkill(
                        'skilledSkills',
                        skill.name,
                        3,
                        new Set([
                          ...backgroundSkills,
                          ...classSkills,
                          ...(speciesSkill ? [speciesSkill] : []),
                        ]),
                      )
                    }
                    onKeyDown={(e) => {
                      if ((e.key === 'Enter' || e.key === ' ') && !blocked && !isMaxed) {
                        e.preventDefault();
                        toggleListSkill(
                          'skilledSkills',
                          skill.name,
                          3,
                          new Set([
                            ...backgroundSkills,
                            ...classSkills,
                            ...(speciesSkill ? [speciesSkill] : []),
                          ]),
                        );
                      }
                    }}
                    className={`flex items-center justify-between gap-2 px-3 py-2 border-2 transition-all ${
                      isSelected
                        ? 'bg-[#2C4759] border-[#A78BFA] text-[#FFF8E7] cursor-pointer'
                        : blocked || isMaxed
                          ? 'bg-[#141D26]/60 border-[#2C4759] text-[#7E96A7] cursor-not-allowed opacity-70'
                          : 'bg-[#1B2C38] border-[#8A6C36]/60 text-[#E4EDF3] hover:border-[#A78BFA] cursor-pointer'
                    }`}
                  >
                    <span className="text-xs font-medium truncate">
                      {isSelected ? '✓ ' : ''}
                      {skill.name}
                    </span>
                    <StatBadge code={skill.stat} onStatClick={onStatClick} compact />
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Expertise (Rogue Lv 1 picks 2, Ranger Deft Explorer Lv 1 picks 1) */}
        {expertiseCount > 0 && (
          <div className="rpg-panel p-4 sm:p-5 border-[#8B5CF6]/80">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2">
                <Star className="w-4 h-4 text-[#A78BFA]" />
                <h2 className="font-display text-lg font-bold text-[#DDD6FE]">
                  {cls?.name} Expertise (2× Proficiency) — Choose {expertiseCount}
                </h2>
              </div>
              <span
                className={`font-pixel text-[0.5rem] px-2 py-1 border ${
                  expertiseComplete
                    ? 'border-[#34D399] bg-[#10B981]/20 text-[#6EE7B7]'
                    : 'border-[#A78BFA] bg-[#141D26] text-[#DDD6FE]'
                }`}
              >
                {expertiseSkills.length} / {expertiseCount}
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {allProficientSkills.map((skillName) => {
                const isSelected = expertiseSkills.includes(skillName);
                const isMaxed = !isSelected && expertiseSkills.length >= expertiseCount;
                return (
                  <button
                    key={skillName}
                    type="button"
                    disabled={isMaxed}
                    onClick={() =>
                      toggleListSkill('expertiseSkills', skillName, expertiseCount, new Set())
                    }
                    className={`font-pixel text-[0.52rem] px-3 py-2 border transition-all ${
                      isSelected
                        ? 'bg-[#8B5CF6]/35 border-[#E6C67E] text-[#FFF8E7] cursor-pointer'
                        : isMaxed
                          ? 'bg-[#141D26]/60 border-[#2C4759] text-[#6B8294] cursor-not-allowed'
                          : 'bg-[#1B2C38] border-[#8B5CF6]/70 text-[#DDD6FE] hover:border-[#E6C67E] cursor-pointer'
                    }`}
                  >
                    {isSelected ? '★ ' : ''}
                    {skillName.toUpperCase()}
                  </button>
                );
              })}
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
          <span>BACKGROUND</span>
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
            <span>STATS</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
