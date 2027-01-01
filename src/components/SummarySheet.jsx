import { useState } from 'react';
import {
  Check,
  Compass,
  Copy,
  Dices,
  FileDown,
  Mail,
  RotateCcw,
  ScrollText,
  ShieldAlert,
  Sparkles,
  TrendingUp,
  UserCheck,
} from 'lucide-react';
import {
  DM_CONFIG,
  getBuildProfile,
  LEVEL_1_CLASS_FEATURE_CLASSES,
  SLIDE_IDS,
} from '../data/dndData';
import {
  ARMOR_CATALOG,
  calculateArmorClass,
  calculateLevel1Hp,
} from '../data/gearData';
import {
  formatModifier,
  getAutomaticSpeciesSpells,
  STAT_CODES,
} from '../data/level1Data';
import { buildCharacterNarrative } from '../utils/narrativeBuilder';
import { exportCharacterSheetPdf } from '../utils/pdfCharacterSheet';
import {
  formatBuildSummary,
  resolveCharacterName,
  sendBuildToDM,
} from '../utils/submissionHelper';
import PortraitFrame from './PortraitFrame';
import { StatLinksGroup } from './StatLinks';
import { resolveLineagePortraitKey } from '../utils/portraitRegistry';

export default function SummarySheet({
  character,
  characterName,
  onCharacterNameChange,
  customPresentationNote,
  onEditSlide,
  onStartOver,
  onRandomize,
  onStatClick,
  onInspectRule,
}) {
  const [copied, setCopied] = useState(false);
  const [sendStatus, setSendStatus] = useState(null);

  const resolvedName = resolveCharacterName(characterName);
  const summaryText = formatBuildSummary(character, characterName, customPresentationNote);
  const narrativeParagraphs = buildCharacterNarrative(character, characterName);

  const bgSkills = character.background?.skills
    ? character.background.skills.split(',').map((s) => s.trim()).filter(Boolean)
    : [];
  const allProficientSkills = Array.from(
    new Set([
      ...bgSkills,
      ...(character.proficiencies?.classSkills || []),
      ...(character.proficiencies?.speciesSkill ? [character.proficiencies.speciesSkill] : []),
      ...(character.proficiencies?.skilledSkills || []),
    ]),
  ).sort();

  const autoSpells = getAutomaticSpeciesSpells(character.species, character.lineage).map(
    (s) => s.name,
  );
  const allCantrips = Array.from(
    new Set([
      ...autoSpells,
      ...(character.spells?.classCantrips || []),
      ...(character.spells?.featCantrips || []),
    ]),
  );
  const allLevel1Spells = Array.from(
    new Set([
      ...(character.spells?.classLevel1 || []),
      ...(character.spells?.featLevel1 || []),
    ]),
  );

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback copy method for restricted contexts
      const textarea = document.createElement('textarea');
      textarea.value = summaryText;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    }
  }

  async function handleDownloadPdf() {
    try {
      const filename = await exportCharacterSheetPdf(
        character,
        characterName,
        customPresentationNote,
      );
      setSendStatus(`Downloaded ${filename}! Ready to attach or print.`);
      setTimeout(() => setSendStatus(null), 5000);
    } catch (err) {
      setSendStatus(`Could not generate PDF: ${err.message}`);
    }
  }

  async function handleSend() {
    try {
      const filename = await exportCharacterSheetPdf(
        character,
        characterName,
        customPresentationNote,
      );
      const result = await sendBuildToDM(character, characterName, customPresentationNote);
      setSendStatus(
        result.method === 'formspree'
          ? `Sent directly to your DM and downloaded ${filename}!`
          : `Downloaded ${filename} and opening your email client to send ${resolvedName} to ${DM_CONFIG.dmEmail} — please attach the PDF to the email.`,
      );
      setTimeout(() => setSendStatus(null), 8000);
    } catch (err) {
      setSendStatus(`Could not send automatically: ${err.message}. Try Copy Summary or Download PDF!`);
    }
  }

  const hasLv1Feature = LEVEL_1_CLASS_FEATURE_CLASSES.includes(character.classChoice?.id);
  const featureLabel =
    character.classChoice?.id === 'cleric'
      ? 'Divine Order'
      : character.classChoice?.id === 'warlock'
        ? 'Eldritch Invocation'
        : 'Class Feature';
  const featureShortLabel =
    character.classChoice?.id === 'cleric'
      ? 'Divine Order'
      : character.classChoice?.id === 'warlock'
        ? 'Invocation'
        : 'Feature';

  const rows = [
    {
      label: 'Gender',
      slide: SLIDE_IDS.PRESENTATION,
      value: character.presentation
        ? `${character.presentation.name} (${character.presentation.tag})`
        : '—',
    },
    {
      label: 'Species',
      slide: SLIDE_IDS.SPECIES,
      value: character.species?.name || '—',
    },
    {
      label: 'Lineage / Ancestry',
      slide: SLIDE_IDS.LINEAGE,
      value: character.lineage?.name || 'Standard Lineage',
    },
    {
      label: 'Class (Level 1)',
      slide: SLIDE_IDS.CLASS,
      value: character.classChoice
        ? `${character.classChoice.name} (${character.classChoice.hitDie})`
        : '—',
    },
    ...(hasLv1Feature
      ? [
          {
            label: `${featureLabel} (Lv 1)`,
            slide: SLIDE_IDS.CLASS_FEATURE,
            value: character.classFeature?.name || '—',
          },
        ]
      : []),
    {
      label: 'Background',
      slide: SLIDE_IDS.BACKGROUND,
      value: character.background?.name || '—',
    },
    {
      label: 'Origin Feat',
      slide: SLIDE_IDS.BACKGROUND,
      value: character.background?.originFeat || '—',
    },
  ];

  return (
    <section className="animate-rpg-in max-w-5xl mx-auto">
      {/* Banner Header */}
      <div className="text-center mb-6">
        <span className="inline-flex items-center gap-2 font-pixel text-[0.58rem] px-3 py-1.5 bg-[#8B5CF6]/20 border border-[#8B5CF6] text-[#DDD6FE] uppercase tracking-wider mb-3">
          <Sparkles className="w-3.5 h-3.5 text-[#E6C67E]" />
          Level 1 Legend Ready
        </span>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#E6C67E] tracking-wide">
          Character Chronicle
        </h1>
        <p className="mt-2 text-sm sm:text-base text-[#C7D5DF] max-w-2xl mx-auto">
          Review your finished Level 1 build below, name your hero, and copy or email your sheet
          straight to your Dungeon Master.
        </p>
      </div>

      {/* Quick Jump Edit Menu — toggle directly to any choice without stepping linearly */}
      <div
        className="rpg-panel-deep mb-4 px-3 py-2.5 sm:px-4 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2"
        role="navigation"
        aria-label="Jump directly to any character choice"
      >
        <span className="font-pixel text-[0.46rem] text-[#A78BFA] uppercase tracking-wider mr-1">
          EDIT CHOICE:
        </span>
        {[
          { label: 'Gender', slide: SLIDE_IDS.PRESENTATION },
          { label: 'Species', slide: SLIDE_IDS.SPECIES },
          { label: 'Lineage', slide: SLIDE_IDS.LINEAGE },
          { label: 'Class', slide: SLIDE_IDS.CLASS },
          ...(hasLv1Feature ? [{ label: featureShortLabel, slide: SLIDE_IDS.CLASS_FEATURE }] : []),
          { label: 'Background', slide: SLIDE_IDS.BACKGROUND },
          { label: 'Proficiencies', slide: SLIDE_IDS.PROFICIENCIES },
          { label: 'Stats', slide: SLIDE_IDS.STATS },
          { label: 'Spells', slide: SLIDE_IDS.SPELLS },
          { label: 'Gear', slide: SLIDE_IDS.GEAR },
        ].map((item) => (
          <button
            key={item.slide}
            type="button"
            id={`btn-summary-jump-${item.slide}`}
            onClick={() => onEditSlide(item.slide)}
            className="font-pixel text-[0.48rem] px-2 py-1.5 border border-[#8A6C36]/80 bg-[#1B2C38] text-[#E6C67E] hover:border-[#E6C67E] hover:bg-[#2C4759] hover:text-[#FFF8E7] transition-colors cursor-pointer uppercase tracking-wider"
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Main Retro Character Sheet Panel */}
      <div className="rpg-panel p-5 sm:p-7">
        <span className="rpg-corner rpg-corner-tl" />
        <span className="rpg-corner rpg-corner-tr" />
        <span className="rpg-corner rpg-corner-bl" />
        <span className="rpg-corner rpg-corner-br" />

        <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-6 items-start">
          {/* Portrait & Quick Stat Tags */}
          <div className="mx-auto w-56 sm:w-64 lg:w-full space-y-3">
            <PortraitFrame
              portraitKey={character.classChoice?.portraitKey}
              fallbackPortraitKey={resolveLineagePortraitKey(
                character.species?.id,
                character.lineage?.id,
                character.presentation?.id,
              )}
              icon={character.classChoice?.icon || character.species?.icon}
              accent={character.classChoice?.accent || character.species?.accent || '#C9A25B'}
              label={resolvedName}
              sublabel={`${character.species?.name || 'Hero'} ${character.classChoice?.name || ''}`}
              alt={`${resolvedName} portrait`}
            />

            {(() => {
              const finalStats = Object.fromEntries(
                STAT_CODES.map((code) => [
                  code,
                  (character.stats?.base?.[code] ?? 8) + (character.stats?.bonuses?.[code] ?? 0),
                ]),
              );
              const acInfo = calculateArmorClass(
                character.classChoice?.id,
                character.gear?.armorId,
                character.gear?.shield,
                finalStats,
              );
              const hpInfo = calculateLevel1Hp(character, finalStats);
              return (
                <div className="grid grid-cols-2 gap-2">
                  <div className="rpg-panel-deep p-2.5 text-center border-[#E6C67E]/80">
                    <div className="font-pixel text-[0.44rem] text-[#E6C67E]">AC</div>
                    <div className="font-display text-2xl font-bold text-[#FFF4D6] leading-tight mt-0.5">
                      {acInfo.ac}
                    </div>
                  </div>
                  <div className="rpg-panel-deep p-2.5 text-center border-[#34D399]/80">
                    <div className="font-pixel text-[0.44rem] text-[#34D399]">MAX HP</div>
                    <div className="font-display text-2xl font-bold text-[#6EE7B7] leading-tight mt-0.5">
                      {hpInfo.hp}
                    </div>
                  </div>
                </div>
              );
            })()}

            <div className="rpg-panel-deep p-3 space-y-2">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-pixel text-[0.52rem] text-[#9EB3C2]">PRIMARY</span>
                {character.classChoice?.primaryStat ? (
                  <StatLinksGroup
                    statString={character.classChoice.primaryStat}
                    onStatClick={onStatClick}
                    compact
                  />
                ) : (
                  <span className="font-bold text-[#E6C67E]">—</span>
                )}
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="font-pixel text-[0.52rem] text-[#9EB3C2]">HIT DIE</span>
                <span className="font-bold text-[#DDD6FE]">
                  {character.classChoice?.hitDie || '—'}
                </span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="font-pixel text-[0.52rem] text-[#9EB3C2]">SPEED</span>
                <span className="font-bold text-[#F1ECE1]">
                  {character.lineage?.id === 'wood-elf'
                    ? '35 ft'
                    : character.species?.speed || '30 ft'}
                </span>
              </div>
              {character.classChoice?.role && (
                <div className="pt-2 border-t border-[#2C4759] text-[0.72rem] text-[#C7D5DF] text-center">
                  {character.classChoice.role}
                </div>
              )}
            </div>
          </div>

          {/* Sheet Details & Controls */}
          <div className="space-y-5 min-w-0">
            {/* Character Name Input */}
            <div className="rpg-panel-deep p-4">
              <label
                htmlFor="character-name-input"
                className="flex items-center gap-2 font-pixel text-[0.58rem] text-[#E6C67E] uppercase tracking-wider mb-2.5"
              >
                <UserCheck className="w-4 h-4 text-[#A78BFA]" />
                Character Name
              </label>
              <input
                id="character-name-input"
                type="text"
                value={characterName}
                onChange={(e) => onCharacterNameChange(e.target.value)}
                placeholder="Unnamed Adventurer (leave blank to default)"
                maxLength={60}
                className="w-full px-4 py-3 font-display text-lg font-bold tracking-wide bg-[#0E151C] border-2 border-[#C9A25B]/80 focus:border-[#E6C67E] focus:outline-none text-[#FFF8E7] placeholder:text-[#5F7687] placeholder:font-sans placeholder:font-normal placeholder:text-sm"
              />
              <p className="mt-1.5 text-[0.72rem] text-[#9EB3C2]">
                Optional — defaults gracefully to{' '}
                <span className="text-[#E6C67E]">&ldquo;Unnamed Adventurer&rdquo;</span> if left
                blank.
              </p>
            </div>

            {/* Approved Choices Table */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {rows.map((row) => (
                <button
                  key={row.label}
                  type="button"
                  onClick={() => onEditSlide(row.slide)}
                  className="rpg-panel-deep p-3 text-left group hover:border-[#E6C67E] transition-colors cursor-pointer"
                  title={`Click to change ${row.label}`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-pixel text-[0.5rem] text-[#9EB3C2] uppercase tracking-wider">
                      {row.label}
                    </span>
                    <span className="font-pixel text-[0.44rem] text-[#A78BFA] opacity-0 group-hover:opacity-100 transition-opacity">
                      EDIT
                    </span>
                  </div>
                  <div className="mt-1.5 font-display text-sm sm:text-base font-bold text-[#F1ECE1] leading-snug">
                    {row.value}
                  </div>
                </button>
              ))}
            </div>

            {/* Formatted Background Preview */}
            {character.background && (
              <div className="rpg-panel-deep p-3.5 text-xs text-[#C7D5DF] flex flex-wrap items-center gap-x-5 gap-y-2">
                <span>
                  <strong className="text-[#E6C67E]">BG Skills:</strong> {character.background.skills}
                </span>
                <span className="inline-flex items-center gap-1.5 flex-wrap">
                  <strong className="text-[#E6C67E]">Boosts:</strong>
                  <StatLinksGroup
                    statString={character.background.stats}
                    onStatClick={onStatClick}
                    compact
                  />
                </span>
                <span>
                  <strong className="text-[#E6C67E]">Tool:</strong> {character.background.tool}
                </span>
              </div>
            )}

            {/* Level 1 Ability Scores Grid */}
            {character.stats?.base && (
              <button
                type="button"
                onClick={() => onEditSlide(SLIDE_IDS.STATS)}
                className="w-full rpg-panel-deep p-3.5 text-left hover:border-[#E6C67E] transition-colors cursor-pointer"
                title="Click to edit Point Buy Ability Scores"
              >
                <div className="flex items-center justify-between mb-2.5">
                  <span className="font-pixel text-[0.5rem] text-[#E6C67E] uppercase tracking-wider">
                    Ability Scores (Point Buy + Origin)
                  </span>
                  <span className="font-pixel text-[0.44rem] text-[#A78BFA]">EDIT</span>
                </div>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                  {STAT_CODES.map((code) => {
                    const total =
                      (character.stats.base[code] ?? 8) + (character.stats.bonuses?.[code] ?? 0);
                    return (
                      <div
                        key={code}
                        className="bg-[#0E151C] border border-[#2C4759] px-2 py-2 text-center"
                      >
                        <div className="font-pixel text-[0.44rem] text-[#9EB3C2]">{code}</div>
                        <div className="font-display text-lg font-bold text-[#FFF4D6] leading-tight mt-0.5">
                          {total}
                        </div>
                        <div className="font-pixel text-[0.48rem] text-[#34D399]">
                          {formatModifier(total)}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </button>
            )}

            {/* Level 1 Proficiencies & Spells */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => onEditSlide(SLIDE_IDS.PROFICIENCIES)}
                className="rpg-panel-deep p-3.5 text-left hover:border-[#E6C67E] transition-colors cursor-pointer space-y-1.5"
                title="Click to edit Proficiencies"
              >
                <div className="flex items-center justify-between">
                  <span className="font-pixel text-[0.5rem] text-[#E6C67E] uppercase">
                    Proficient Skills
                  </span>
                  <span className="font-pixel text-[0.44rem] text-[#A78BFA]">EDIT</span>
                </div>
                <p className="text-xs text-[#D6E1E8] leading-relaxed">
                  {allProficientSkills.length > 0 ? allProficientSkills.join(', ') : '—'}
                </p>
                {character.proficiencies?.expertiseSkills?.length > 0 && (
                  <p className="text-[0.72rem] text-[#DDD6FE]">
                    <strong>Expertise:</strong> {character.proficiencies.expertiseSkills.join(', ')}
                  </p>
                )}
              </button>

              <div className="rpg-panel-deep p-3.5 text-left hover:border-[#E6C67E] transition-colors space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-pixel text-[0.5rem] text-[#E6C67E] uppercase">
                    Level 1 Spells
                  </span>
                  <button
                    type="button"
                    onClick={() => onEditSlide(SLIDE_IDS.SPELLS)}
                    className="font-pixel text-[0.44rem] text-[#A78BFA] hover:text-[#E6C67E] cursor-pointer"
                  >
                    EDIT
                  </button>
                </div>
                {allCantrips.length === 0 && allLevel1Spells.length === 0 ? (
                  <p className="text-xs text-[#9EB3C2]">No Level 1 spells selected.</p>
                ) : (
                  <div className="space-y-2 text-xs text-[#D6E1E8] leading-snug">
                    {allCantrips.length > 0 && (
                      <div>
                        <strong className="text-[#A78BFA] block mb-1">Cantrips:</strong>
                        <div className="flex flex-wrap gap-1.5">
                          {allCantrips.map((spellName) => (
                            <button
                              key={`sum-c-${spellName}`}
                              type="button"
                              onClick={() => onInspectRule?.({ kind: 'spell', name: spellName })}
                              className="px-2 py-0.5 text-[0.7rem] bg-[#101820] border border-[#8B5CF6]/70 text-[#EDE9FE] hover:border-[#E6C67E] hover:text-[#FFF8E7] transition-colors cursor-pointer"
                            >
                              {spellName}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                    {allLevel1Spells.length > 0 && (
                      <div>
                        <strong className="text-[#E6C67E] block mb-1">1st Level:</strong>
                        <div className="flex flex-wrap gap-1.5">
                          {allLevel1Spells.map((spellName) => (
                            <button
                              key={`sum-l1-${spellName}`}
                              type="button"
                              onClick={() => onInspectRule?.({ kind: 'spell', name: spellName })}
                              className="px-2 py-0.5 text-[0.7rem] bg-[#101820] border border-[#C9A25B]/70 text-[#FFF4D6] hover:border-[#E6C67E] transition-colors cursor-pointer"
                            >
                              {spellName}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Level 1 Starting Gear & Armor Class */}
            {(() => {
              const finalStats = Object.fromEntries(
                STAT_CODES.map((code) => [
                  code,
                  (character.stats?.base?.[code] ?? 8) + (character.stats?.bonuses?.[code] ?? 0),
                ]),
              );
              const armorObj = ARMOR_CATALOG.find((a) => a.id === character.gear?.armorId);
              const acInfo = calculateArmorClass(
                character.classChoice?.id,
                character.gear?.armorId,
                character.gear?.shield,
                finalStats,
              );
              return (
                <button
                  type="button"
                  onClick={() => onEditSlide(SLIDE_IDS.GEAR)}
                  className="w-full rpg-panel-deep p-3.5 text-left hover:border-[#E6C67E] transition-colors cursor-pointer space-y-1.5"
                  title="Click to edit Starting Armor & Weapons"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-pixel text-[0.5rem] text-[#E6C67E] uppercase">
                      Starting Gear &amp; Armor Class
                    </span>
                    <span className="font-pixel text-[0.44rem] text-[#A78BFA]">EDIT</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-[#D6E1E8]">
                    <span>
                      <strong className="text-[#E6C67E]">AC:</strong>{' '}
                      <span className="font-bold text-[#34D399]">{acInfo.ac}</span> ({armorObj?.name || 'Unarmored'}
                      {character.gear?.shield ? ' + Shield' : ''})
                    </span>
                    <span>
                      <strong className="text-[#E6C67E]">Weapons:</strong>{' '}
                      {character.gear?.weapons?.length > 0
                        ? character.gear.weapons.join(', ')
                        : 'None selected'}
                    </span>
                    {character.gear?.instruments?.length > 0 && (
                      <span>
                        <strong className="text-[#A78BFA]">Instruments:</strong>{' '}
                        {character.gear.instruments.join(', ')}
                      </span>
                    )}
                  </div>
                </button>
              );
            })()}

            {/* Modular Plug-and-Play Character Chronicle Paragraphs */}
            {narrativeParagraphs.length > 0 && (
              <div className="rpg-panel-deep p-4 border-[#C9A25B]/80 space-y-3">
                <div className="flex items-center gap-2 font-pixel text-[0.54rem] text-[#E6C67E] uppercase tracking-wider">
                  <ScrollText className="w-4 h-4 text-[#A78BFA] shrink-0" />
                  Character Chronicle
                </div>
                <div className="space-y-2.5">
                  {narrativeParagraphs.map((section) => (
                    <p
                      key={section.id}
                      className="text-sm text-[#E4EDF3] leading-relaxed"
                    >
                      {section.text}
                    </p>
                  ))}
                </div>
              </div>
            )}

            {/* Combined Build Profile: Strengths, Weaknesses & Playstyle */}
            {(() => {
              const speciesProfile = getBuildProfile(character.species?.id);
              const classProfile = getBuildProfile(character.classChoice?.id);
              const bgProfile = getBuildProfile(character.background?.id);
              const strengths = [
                ...(classProfile?.strengths || []),
                ...(speciesProfile?.strengths?.slice(0, 1) || []),
              ];
              const weaknesses = [
                ...(classProfile?.weaknesses || []),
                ...(speciesProfile?.weaknesses?.slice(0, 1) || []),
              ];
              if (strengths.length === 0 && weaknesses.length === 0 && !classProfile?.playstyle) {
                return null;
              }
              return (
                <div className="space-y-2.5 pt-1">
                  <div className="font-pixel text-[0.54rem] text-[#C9A25B] uppercase tracking-wider">
                    Build Profile — Strengths, Weaknesses &amp; Playstyle
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {strengths.length > 0 && (
                      <div className="rpg-panel-deep p-3 border-[#34D399]/60">
                        <div className="flex items-center gap-1.5 font-pixel text-[0.5rem] text-[#34D399] uppercase tracking-wider mb-2">
                          <TrendingUp className="w-3.5 h-3.5 shrink-0" />
                          Key Strengths
                        </div>
                        <ul className="space-y-1.5 text-xs text-[#D8E5EE] leading-snug">
                          {strengths.map((point) => (
                            <li key={point} className="flex gap-1.5">
                              <span className="text-[#34D399] font-bold shrink-0">+</span>
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {weaknesses.length > 0 && (
                      <div className="rpg-panel-deep p-3 border-[#F87171]/55">
                        <div className="flex items-center gap-1.5 font-pixel text-[0.5rem] text-[#FCA5A5] uppercase tracking-wider mb-2">
                          <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
                          Watch Out For
                        </div>
                        <ul className="space-y-1.5 text-xs text-[#D8E5EE] leading-snug">
                          {weaknesses.map((point) => (
                            <li key={point} className="flex gap-1.5">
                              <span className="text-[#F87171] font-bold shrink-0">−</span>
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  {(classProfile?.playstyle || bgProfile?.playstyle) && (
                    <div className="rpg-panel-deep px-3.5 py-2.5 border-[#8B5CF6]/65 space-y-1.5">
                      {classProfile?.playstyle && (
                        <div className="flex items-start gap-2 text-xs text-[#E4DCF7] leading-relaxed">
                          <Compass className="w-4 h-4 text-[#A78BFA] shrink-0 mt-0.5" />
                          <span>
                            <strong className="font-pixel text-[0.48rem] text-[#A78BFA] uppercase tracking-wider mr-1.5">
                              CORE PLAYSTYLE:
                            </strong>
                            {classProfile.playstyle}
                          </span>
                        </div>
                      )}
                      {bgProfile?.playstyle && (
                        <div className="text-[0.74rem] text-[#C7D5DF] leading-relaxed pl-6">
                          <strong className="text-[#E6C67E]">{character.background.name}:</strong>{' '}
                          {bgProfile.playstyle}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })()}

            {/* Status toast */}
            {sendStatus && (
              <div className="px-3.5 py-2.5 bg-[#8B5CF6]/20 border border-[#A78BFA] text-xs text-[#EDE9FE]">
                {sendStatus}
              </div>
            )}

            {/* Action Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              <button
                type="button"
                id="btn-copy-summary"
                onClick={handleCopy}
                className="rpg-btn-secondary py-3.5 px-3"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-[#4ADE80]" />
                    <span className="text-[#4ADE80]">COPIED!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-[#E6C67E]" />
                    <span>COPY SUMMARY</span>
                  </>
                )}
              </button>

              <button
                type="button"
                id="btn-download-pdf"
                onClick={handleDownloadPdf}
                className="rpg-btn-arcane py-3.5 px-3"
              >
                <FileDown className="w-4 h-4" />
                <span>DOWNLOAD PDF</span>
              </button>

              <button
                type="button"
                id="btn-send-dm"
                onClick={handleSend}
                className="rpg-btn-primary py-3.5 px-3"
              >
                <Mail className="w-4 h-4" />
                <span>SEND TO DM</span>
              </button>
            </div>

            {/* Copyable raw text preview */}
            <details className="group">
              <summary className="cursor-pointer font-pixel text-[0.52rem] text-[#9EB3C2] hover:text-[#E6C67E] select-none py-1">
                ▸ PREVIEW DISCORD / EMAIL TEXT
              </summary>
              <pre className="mt-2 p-3.5 text-xs font-mono leading-relaxed text-[#D6E1E8] bg-[#0E151C] border border-[#2C4759] overflow-x-auto whitespace-pre-wrap">
                {summaryText}
              </pre>
            </details>
          </div>
        </div>
      </div>

      {/* Bottom Start Over Bar */}
      <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-xs text-[#8DA4B5]">
          Recipient DM email: <span className="text-[#C9A25B] font-mono">{DM_CONFIG.dmEmail}</span>{' '}
          (configurable in <code className="text-[#A78BFA]">src/data/dndData.js</code>)
        </p>
        <div className="flex flex-wrap items-center gap-2.5">
          {onRandomize && (
            <button
              type="button"
              id="btn-summary-randomize"
              onClick={onRandomize}
              className="rpg-btn-arcane px-4 py-2.5 text-[0.58rem]"
            >
              <Dices className="w-3.5 h-3.5" />
              <span>RANDOMIZE</span>
            </button>
          )}
          <button
            type="button"
            id="btn-start-over"
            onClick={onStartOver}
            className="rpg-btn-secondary px-4 py-2.5 text-[0.58rem]"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>START OVER</span>
          </button>
        </div>
      </div>
    </section>
  );
}
