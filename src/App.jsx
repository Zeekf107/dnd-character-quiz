import { useMemo, useRef, useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { ChevronLeft, ChevronRight, Compass, Dices } from 'lucide-react';
import {
  BACKGROUNDS,
  CLASSES,
  DIVINE_ORDERS,
  ELDRITCH_INVOCATIONS,
  LEVEL_1_CLASS_FEATURE_CLASSES,
  PRESENTATIONS,
  SLIDE_IDS,
  SPECIES,
  STEP_META,
} from './data/dndData';
import AbilityScoresDrawer from './components/AbilityScoresDrawer';
import AbilityScoresSlide from './components/AbilityScoresSlide';
import ActionsGuideDrawer from './components/ActionsGuideDrawer';
import ChoiceCard from './components/ChoiceCard';
import GearSlide from './components/GearSlide';
import HeroFinderQuizModal from './components/HeroFinderQuizModal';
import InspectionModal from './components/InspectionModal';
import IntroSlide from './components/IntroSlide';
import ProficienciesSlide from './components/ProficienciesSlide';
import RulesPopupModal from './components/RulesPopupModal';
import SpellsSlide from './components/SpellsSlide';
import { StatPopupModal } from './components/StatLinks';
import SummarySheet from './components/SummarySheet';
import TopHudBar from './components/TopHudBar';
import { DEFAULT_BASE_STATS } from './data/level1Data';
import {
  resolveLineagePortraitKey,
  resolveSpeciesPortraitKey,
} from './utils/portraitRegistry';
import { generateRandomHero } from './utils/randomizeHero';

const INITIAL_CHARACTER = {
  presentation: null,
  species: null,
  lineage: null,
  classChoice: null,
  classFeature: null,
  background: null,
  proficiencies: {
    classSkills: [],
    speciesSkill: null,
    skilledSkills: [],
    expertiseSkills: [],
  },
  stats: {
    base: { ...DEFAULT_BASE_STATS },
    bonusMode: '2-1',
    bonuses: {},
  },
  spells: {
    classCantrips: [],
    classLevel1: [],
    featCantrips: [],
    featLevel1: [],
  },
  gear: {
    armorId: 'unarmored',
    shield: false,
    weapons: [],
    instruments: [],
  },
};

function getStandardLineageOption(species) {
  return {
    id: 'standard-lineage',
    name: 'Standard Lineage',
    tag: 'UNIFIED',
    icon: species?.icon || 'Shield',
    accent: species?.accent || '#C9A25B',
    portraitKey: species?.portraitKey,
    summary: `${species?.name || 'This species'} has a single unified 2024 trait package — no extra subrace needed.`,
    description: `In the 2024 Player's Handbook, ${species?.name || 'this species'} doesn't split into separate subraces. Every member receives the full core species traits automatically, so approve this card to continue straight to your Class!`,
    traits: species?.traits || [
      { label: 'Lineage Status', value: 'Full core 2024 PHB species traits included' },
    ],
  };
}

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(SLIDE_IDS.INTRO);
  const [maxReachedIndex, setMaxReachedIndex] = useState(0);
  const [character, setCharacter] = useState(INITIAL_CHARACTER);
  const [characterName, setCharacterName] = useState('');
  const [customPresentationNote, setCustomPresentationNote] = useState('');
  const [inspectedItem, setInspectedItem] = useState(null);
  const [isStatsGuideOpen, setIsStatsGuideOpen] = useState(false);
  const [isActionsGuideOpen, setIsActionsGuideOpen] = useState(false);
  const [isQuizOpen, setIsQuizOpen] = useState(false);
  const [activeStatPopup, setActiveStatPopup] = useState(null);
  const [activeRulePopup, setActiveRulePopup] = useState(null);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const audioRef = useRef(null);
  const hasAutoStartedRef = useRef(false);

  const currentSlideIndex = STEP_META.findIndex((s) => s.id === currentSlide);

  function handleRandomizeHero() {
    const rolled = generateRandomHero(getStandardLineageOption);
    setCharacter(rolled.character);
    setCharacterName(rolled.characterName);
    setCustomPresentationNote('');
    setInspectedItem(null);
    setMaxReachedIndex(STEP_META.length - 1);
    setCurrentSlide(SLIDE_IDS.SUMMARY);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleApplyQuizRecommendation(classChoice) {
    const needsLv1Feature = LEVEL_1_CLASS_FEATURE_CLASSES.includes(classChoice.id);
    setCharacter((prev) => ({
      ...prev,
      classChoice,
      classFeature: prev.classChoice?.id === classChoice.id ? prev.classFeature : null,
      proficiencies:
        prev.classChoice?.id === classChoice.id
          ? prev.proficiencies
          : { ...prev.proficiencies, classSkills: [], expertiseSkills: [] },
      spells:
        prev.classChoice?.id === classChoice.id
          ? prev.spells
          : { ...prev.spells, classCantrips: [], classLevel1: [] },
      gear:
        prev.classChoice?.id === classChoice.id
          ? prev.gear
          : { armorId: 'unarmored', shield: false, weapons: [], instruments: [] },
    }));
    const classIdx = STEP_META.findIndex((s) => s.id === SLIDE_IDS.CLASS);
    setMaxReachedIndex((prev) => Math.max(prev, classIdx));

    const nextSlide = needsLv1Feature
      ? SLIDE_IDS.CLASS_FEATURE
      : !character.presentation
        ? SLIDE_IDS.PRESENTATION
        : !character.species
          ? SLIDE_IDS.SPECIES
          : !character.lineage
            ? SLIDE_IDS.LINEAGE
            : !character.background
              ? SLIDE_IDS.BACKGROUND
              : SLIDE_IDS.PROFICIENCIES;

    setCurrentSlide(nextSlide);
    setInspectedItem(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function startMusic() {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.45;
    audio
      .play()
      .then(() => setIsMusicPlaying(true))
      .catch(() => {
        // Browser blocked autoplay until explicit user toggle
        setIsMusicPlaying(false);
      });
  }

  function handleToggleMusic() {
    const audio = audioRef.current;
    if (!audio) return;
    hasAutoStartedRef.current = true;
    if (audio.paused) {
      startMusic();
    } else {
      audio.pause();
      setIsMusicPlaying(false);
    }
  }

  function goToSlide(slideId) {
    const idx = STEP_META.findIndex((s) => s.id === slideId);
    setCurrentSlide(slideId);
    setInspectedItem(null);
    if (idx > maxReachedIndex) {
      setMaxReachedIndex(idx);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleBackSlide() {
    if (currentSlide === SLIDE_IDS.CLASS_FEATURE) {
      goToSlide(SLIDE_IDS.CLASS);
      return;
    }
    if (currentSlide === SLIDE_IDS.BACKGROUND && hasLv1Feature) {
      goToSlide(SLIDE_IDS.CLASS_FEATURE);
      return;
    }
    const idx = STEP_META.findIndex((s) => s.id === currentSlide);
    if (idx > 0) {
      goToSlide(STEP_META[idx - 1].id);
    }
  }

  function handleStartOver() {
    setCharacter(INITIAL_CHARACTER);
    setCharacterName('');
    setCustomPresentationNote('');
    setInspectedItem(null);
    setMaxReachedIndex(0);
    setCurrentSlide(SLIDE_IDS.INTRO);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Dynamic lineage options for the approved species
  const activeSpeciesPortraitKey = useMemo(
    () => resolveSpeciesPortraitKey(character.species?.id, character.presentation?.id),
    [character.species?.id, character.presentation?.id],
  );

  const lineageOptions = useMemo(() => {
    if (!character.species) return [];
    // Aasimar Celestial Revelation unlocks at Level 3, so Level 1 uses unified Standard Lineage.
    if (
      character.species.id !== 'aasimar' &&
      character.species.lineages &&
      character.species.lineages.length > 0
    ) {
      return character.species.lineages.map((lin) => ({
        ...lin,
        portraitKey: resolveLineagePortraitKey(
          character.species.id,
          lin.id,
          character.presentation?.id,
        ),
      }));
    }
    return [
      {
        ...getStandardLineageOption(character.species),
        portraitKey: activeSpeciesPortraitKey,
      },
    ];
  }, [character.species, character.presentation?.id, activeSpeciesPortraitKey]);

  // Handle "[A] APPROVE & CONTINUE" from InspectionModal
  function handleApproveItem(item) {
    switch (currentSlide) {
      case SLIDE_IDS.PRESENTATION: {
        setCharacter((prev) => ({ ...prev, presentation: item }));
        goToSlide(SLIDE_IDS.SPECIES);
        break;
      }
      case SLIDE_IDS.SPECIES: {
        const sameSpecies = character.species?.id === item.id;
        const hasLv1Lineage =
          item.id !== 'aasimar' && item.lineages && item.lineages.length > 0;
        setCharacter((prev) => ({
          ...prev,
          species: item,
          lineage: sameSpecies
            ? prev.lineage
            : hasLv1Lineage
              ? null
              : getStandardLineageOption(item),
          proficiencies: sameSpecies
            ? prev.proficiencies
            : { ...prev.proficiencies, speciesSkill: null },
        }));
        goToSlide(SLIDE_IDS.LINEAGE);
        break;
      }
      case SLIDE_IDS.LINEAGE: {
        setCharacter((prev) => ({ ...prev, lineage: item }));
        goToSlide(SLIDE_IDS.CLASS);
        break;
      }
      case SLIDE_IDS.CLASS: {
        const sameClass = character.classChoice?.id === item.id;
        const needsLv1Feature = LEVEL_1_CLASS_FEATURE_CLASSES.includes(item.id);
        setCharacter((prev) => ({
          ...prev,
          classChoice: item,
          classFeature: sameClass ? prev.classFeature : null,
          proficiencies: sameClass
            ? prev.proficiencies
            : { ...prev.proficiencies, classSkills: [], expertiseSkills: [] },
          spells: sameClass
            ? prev.spells
            : { ...prev.spells, classCantrips: [], classLevel1: [] },
          gear: sameClass
            ? prev.gear
            : { armorId: 'unarmored', shield: false, weapons: [], instruments: [] },
        }));
        goToSlide(needsLv1Feature ? SLIDE_IDS.CLASS_FEATURE : SLIDE_IDS.BACKGROUND);
        break;
      }
      case SLIDE_IDS.CLASS_FEATURE: {
        const changedFeature = character.classFeature?.id !== item.id;
        setCharacter((prev) => ({
          ...prev,
          classFeature: item,
          spells:
            changedFeature && prev.classChoice?.id === 'cleric'
              ? { ...prev.spells, classCantrips: [] }
              : prev.spells,
          gear:
            changedFeature && prev.classChoice?.id === 'cleric'
              ? { ...prev.gear, armorId: 'unarmored', weapons: [] }
              : prev.gear,
        }));
        goToSlide(SLIDE_IDS.BACKGROUND);
        break;
      }
      case SLIDE_IDS.BACKGROUND: {
        const sameBg = character.background?.id === item.id;
        setCharacter((prev) => ({
          ...prev,
          background: item,
          proficiencies: sameBg
            ? prev.proficiencies
            : { ...prev.proficiencies, skilledSkills: [] },
          stats: sameBg ? prev.stats : { ...prev.stats, bonuses: {} },
          spells: sameBg
            ? prev.spells
            : { ...prev.spells, featCantrips: [], featLevel1: [] },
        }));
        goToSlide(SLIDE_IDS.PROFICIENCIES);
        break;
      }
      default:
        setInspectedItem(null);
    }
  }

  // Slide metadata & headers
  const slideHeader = (() => {
    switch (currentSlide) {
      case SLIDE_IDS.PRESENTATION:
        return {
          kicker: 'STEP 01 • GENDER',
          title: 'Choose Your Gender',
          subtitle:
            'Select Masculine ♂ or Feminine ♀. Updates your hero’s pronouns in the Character Chronicle and selects matching species portraits.',
          category: 'GENDER',
        };
      case SLIDE_IDS.SPECIES:
        return {
          kicker: 'STEP 02 • SPECIES (2024 PHB)',
          title: 'Choose Your Species',
          subtitle:
            'All 10 core Player’s Handbook species. Click any portrait to inspect its 2024 traits and innate gifts.',
          category: 'SPECIES',
        };
      case SLIDE_IDS.LINEAGE:
        return {
          kicker: `STEP 03 • ${character.species?.name?.toUpperCase() || 'SPECIES'} LINEAGE`,
          title:
            character.species?.id !== 'aasimar' && character.species?.lineages?.length
              ? `Choose Your ${character.species.name} Lineage`
              : `${character.species?.name || 'Species'} — Standard Lineage`,
          subtitle:
            character.species?.id === 'aasimar'
              ? 'Aasimar Celestial Revelation unlocks at Level 3 in 2024 rules — at Level 1 you begin with all core Aasimar traits.'
              : character.species?.lineagePrompt ||
                'Review your unified 2024 lineage traits and continue to choose your Class.',
          category: 'LINEAGE',
        };
      case SLIDE_IDS.CLASS:
        return {
          kicker: 'STEP 04 • CLASS (LEVEL 1)',
          title: 'Choose Your Class',
          subtitle:
            'All 12 core classes with primary stat, hit die, and role. Clerics choose a Divine Order and Warlocks choose an Eldritch Invocation at Level 1.',
          category: 'CLASS',
        };
      case SLIDE_IDS.CLASS_FEATURE: {
        const isCleric = character.classChoice?.id === 'cleric';
        return {
          kicker: isCleric
            ? 'STEP 04B • DIVINE ORDER (LV 1)'
            : 'STEP 04B • ELDRITCH INVOCATION (LV 1)',
          title: isCleric
            ? 'Choose Your Divine Order'
            : 'Choose Your Eldritch Invocation',
          subtitle: isCleric
            ? 'Select your Cleric’s sacred training: Protector (Heavy Armor & Martial Weapons) or Thaumaturge (+1 cantrip & stronger Arcana/Religion).'
            : 'Select your Warlock’s Level 1 Pact Boon invocation: Pact of the Blade, Pact of the Chain, or Pact of the Tome.',
          category: isCleric ? 'DIVINE ORDER' : 'INVOCATION',
        };
      }
      case SLIDE_IDS.BACKGROUND:
        return {
          kicker: 'STEP 05 • BACKGROUND & ORIGIN FEAT',
          title: 'Choose Your Background',
          subtitle:
            'Your past defines your starting Origin Feat, skills, tool proficiency, and eligible ability boosts.',
          category: 'BACKGROUND',
        };
      default:
        return null;
    }
  })();

  // Determine the cards & grid layout for the current selection slide
  const currentOptions = (() => {
    switch (currentSlide) {
      case SLIDE_IDS.PRESENTATION:
        return {
          items: PRESENTATIONS,
          selectedId: character.presentation?.id,
          gridClass: 'grid-cols-1 sm:grid-cols-2 max-w-2xl mx-auto',
          showPortrait: false,
        };
      case SLIDE_IDS.SPECIES:
        return {
          items: SPECIES.map((sp) => ({
            ...sp,
            portraitKey: resolveSpeciesPortraitKey(sp.id, character.presentation?.id),
          })),
          selectedId: character.species?.id,
          gridClass: 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-5',
          showPortrait: true,
        };
      case SLIDE_IDS.LINEAGE:
        return {
          items: lineageOptions,
          selectedId: character.lineage?.id,
          gridClass:
            lineageOptions.length === 1
              ? 'grid-cols-1 max-w-md mx-auto'
              : lineageOptions.length === 2
                ? 'grid-cols-1 sm:grid-cols-2 max-w-2xl mx-auto'
                : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
          showPortrait: true,
        };
      case SLIDE_IDS.CLASS:
        return {
          items: CLASSES,
          selectedId: character.classChoice?.id,
          gridClass: 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4',
          showPortrait: true,
          fallbackPortraitKey: activeSpeciesPortraitKey,
        };
      case SLIDE_IDS.CLASS_FEATURE: {
        const isCleric = character.classChoice?.id === 'cleric';
        const items = (isCleric ? DIVINE_ORDERS : ELDRITCH_INVOCATIONS).map((feat) => ({
          ...feat,
          portraitKey: `features/${feat.id}`,
        }));
        return {
          items,
          selectedId: character.classFeature?.id,
          gridClass: isCleric
            ? 'grid-cols-1 sm:grid-cols-2 max-w-3xl mx-auto'
            : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
          showPortrait: true,
          fallbackPortraitKey: character.classChoice?.portraitKey,
        };
      }
      case SLIDE_IDS.BACKGROUND:
        return {
          items: BACKGROUNDS,
          selectedId: character.background?.id,
          gridClass: 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4',
          showPortrait: false,
        };
      default:
        return null;
    }
  })();

  // Check if the player already has a selection on this slide so they can quickly advance if revisiting
  const canQuickForward = Boolean(
    currentSlide !== SLIDE_IDS.INTRO &&
      currentSlide !== SLIDE_IDS.SUMMARY &&
      currentOptions?.selectedId,
  );

  const hasLv1Feature = LEVEL_1_CLASS_FEATURE_CLASSES.includes(character.classChoice?.id);
  const featureNavLabel =
    character.classChoice?.id === 'cleric' ? 'DIVINE ORDER' : 'INVOCATION';

  function handleQuickForward() {
    if (currentSlide === SLIDE_IDS.CLASS && hasLv1Feature) {
      goToSlide(SLIDE_IDS.CLASS_FEATURE);
      return;
    }
    if (currentSlide === SLIDE_IDS.CLASS_FEATURE) {
      goToSlide(SLIDE_IDS.BACKGROUND);
      return;
    }
    if (currentSlideIndex < STEP_META.length - 1) {
      goToSlide(STEP_META[currentSlideIndex + 1].id);
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Persistent Looping Background Music */}
      <audio
        ref={audioRef}
        src="/audio/above_the_kingdom_spire.mp3"
        loop
        preload="auto"
      />

      {/* Persistent Top RPG HUD */}
      <TopHudBar
        currentSlide={currentSlide}
        maxReachedIndex={maxReachedIndex}
        onJumpToSlide={goToSlide}
        onOpenStatsGuide={() => setIsStatsGuideOpen(true)}
        onOpenActionsGuide={() => setIsActionsGuideOpen(true)}
        isMusicPlaying={isMusicPlaying}
        onToggleMusic={handleToggleMusic}
      />

      {/* Main Content Stage */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-3 sm:px-6 py-6 sm:py-8">
        {currentSlide === SLIDE_IDS.INTRO && (
          <IntroSlide
            onBegin={() => {
              if (!hasAutoStartedRef.current) {
                hasAutoStartedRef.current = true;
                startMusic();
              }
              goToSlide(SLIDE_IDS.PRESENTATION);
            }}
            onOpenQuiz={() => setIsQuizOpen(true)}
            onRandomize={handleRandomizeHero}
          />
        )}

        {currentSlide === SLIDE_IDS.SUMMARY && (
          <SummarySheet
            character={character}
            characterName={characterName}
            onCharacterNameChange={setCharacterName}
            customPresentationNote={customPresentationNote}
            onEditSlide={goToSlide}
            onStartOver={handleStartOver}
            onRandomize={handleRandomizeHero}
            onStatClick={(code) => setActiveStatPopup(code)}
            onInspectRule={(rule) => setActiveRulePopup(rule)}
          />
        )}

        {currentSlide === SLIDE_IDS.PROFICIENCIES && (
          <ProficienciesSlide
            character={character}
            proficiencies={character.proficiencies}
            onChangeProficiencies={(next) =>
              setCharacter((prev) => ({ ...prev, proficiencies: next }))
            }
            onStatClick={(code) => setActiveStatPopup(code)}
            onBack={() => goToSlide(SLIDE_IDS.BACKGROUND)}
            onContinue={() => goToSlide(SLIDE_IDS.STATS)}
            showBackToSummary={maxReachedIndex >= STEP_META.length - 1}
            onBackToSummary={() => goToSlide(SLIDE_IDS.SUMMARY)}
          />
        )}

        {currentSlide === SLIDE_IDS.STATS && (
          <AbilityScoresSlide
            character={character}
            statsState={character.stats}
            onChangeStats={(next) => setCharacter((prev) => ({ ...prev, stats: next }))}
            onStatClick={(code) => setActiveStatPopup(code)}
            onBack={() => goToSlide(SLIDE_IDS.PROFICIENCIES)}
            onContinue={() => goToSlide(SLIDE_IDS.SPELLS)}
            showBackToSummary={maxReachedIndex >= STEP_META.length - 1}
            onBackToSummary={() => goToSlide(SLIDE_IDS.SUMMARY)}
          />
        )}

        {currentSlide === SLIDE_IDS.SPELLS && (
          <SpellsSlide
            character={character}
            spellsState={character.spells}
            onChangeSpells={(next) => setCharacter((prev) => ({ ...prev, spells: next }))}
            onStatClick={(code) => setActiveStatPopup(code)}
            onInspectRule={(rule) => setActiveRulePopup(rule)}
            onBack={() => goToSlide(SLIDE_IDS.STATS)}
            onContinue={() => goToSlide(SLIDE_IDS.GEAR)}
            showBackToSummary={maxReachedIndex >= STEP_META.length - 1}
            onBackToSummary={() => goToSlide(SLIDE_IDS.SUMMARY)}
          />
        )}

        {currentSlide === SLIDE_IDS.GEAR && (
          <GearSlide
            character={character}
            gearState={character.gear}
            onChangeGear={(next) => setCharacter((prev) => ({ ...prev, gear: next }))}
            onInspectRule={(rule) => setActiveRulePopup(rule)}
            onBack={() => goToSlide(SLIDE_IDS.SPELLS)}
            onContinue={() => goToSlide(SLIDE_IDS.SUMMARY)}
            showBackToSummary={maxReachedIndex >= STEP_META.length - 1}
            onBackToSummary={() => goToSlide(SLIDE_IDS.SUMMARY)}
          />
        )}

        {slideHeader && currentOptions && (
          <section key={currentSlide} className="animate-rpg-in">
            {/* Compact Selected-So-Far Party Strip */}
            {(character.species || character.classChoice || character.presentation) && (
              <div className="mb-5 rpg-panel-deep px-3.5 py-2.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[0.72rem]">
                <span className="font-pixel text-[0.48rem] text-[#A78BFA] uppercase">
                  CURRENT BUILD (LV 1):
                </span>
                {character.presentation && (
                  <span className="text-[#E6C67E] font-medium">
                    {character.presentation.name}
                  </span>
                )}
                {character.species && (
                  <span className="text-[#F1ECE1]">
                    {character.species.name}
                    {character.lineage && character.lineage.id !== 'standard-lineage'
                      ? ` (${character.lineage.name})`
                      : ''}
                  </span>
                )}
                {character.classChoice && (
                  <span className="text-[#DDD6FE] font-medium">
                    {character.classChoice.name}
                    {character.classFeature ? ` (${character.classFeature.name})` : ''}
                  </span>
                )}
                {character.background && (
                  <span className="text-[#9EB3C2]">{character.background.name}</span>
                )}
              </div>
            )}

            {/* Slide Title Block */}
            <div className="text-center mb-6">
              <span className="inline-block font-pixel text-[0.55rem] px-2.5 py-1 bg-[#1B2C38] border border-[#8A6C36] text-[#E6C67E] tracking-wider uppercase mb-2.5">
                {slideHeader.kicker}
              </span>
              <h1 className="font-display text-2xl sm:text-4xl font-bold text-[#FFF4D6] tracking-wide">
                {slideHeader.title}
              </h1>
              <p className="mt-2 text-sm sm:text-base text-[#C2D2DE] max-w-2xl mx-auto">
                {slideHeader.subtitle}
              </p>

              {currentSlide === SLIDE_IDS.CLASS && (
                <div className="mt-4 inline-flex flex-wrap items-center justify-center gap-2.5 rpg-panel-deep px-3.5 py-2">
                  <span className="text-xs text-[#C2D2DE]">Unsure which playstyle fits you?</span>
                  <button
                    type="button"
                    onClick={() => setIsQuizOpen(true)}
                    className="rpg-btn-arcane px-3 py-1.5 text-[0.5rem]"
                  >
                    <Compass className="w-3 h-3" />
                    <span>CLASS QUIZ</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleRandomizeHero}
                    className="rpg-btn-secondary px-3 py-1.5 text-[0.5rem]"
                  >
                    <Dices className="w-3 h-3 text-[#E6C67E]" />
                    <span>RANDOMIZE</span>
                  </button>
                </div>
              )}
            </div>

            {/* Responsive Option Card Grid */}
            <div className={`grid gap-3.5 sm:gap-4 ${currentOptions.gridClass}`}>
              {currentOptions.items.map((item) => (
                <ChoiceCard
                  key={item.id}
                  item={item}
                  isSelected={currentOptions.selectedId === item.id}
                  showPortrait={currentOptions.showPortrait}
                  fallbackPortraitKey={currentOptions.fallbackPortraitKey}
                  metaLine={
                    currentSlide === SLIDE_IDS.BACKGROUND
                      ? `FEAT: ${item.originFeat}`
                      : currentSlide === SLIDE_IDS.CLASS
                        ? item.role
                        : undefined
                  }
                  onSelect={(picked) => setInspectedItem(picked)}
                  onStatClick={(code) => setActiveStatPopup(code)}
                />
              ))}
            </div>

            {/* Slide Bottom Navigation */}
            <div className="mt-8 pt-4 border-t border-[#2C4759] flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={handleBackSlide}
                className="rpg-btn-secondary px-4 py-2.5 text-[0.56rem]"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>
                  {currentSlide === SLIDE_IDS.CLASS_FEATURE
                    ? 'CLASS'
                    : currentSlide === SLIDE_IDS.BACKGROUND && hasLv1Feature
                      ? featureNavLabel
                      : STEP_META[currentSlideIndex - 1]?.label.toUpperCase() || 'BACK'}
                </span>
              </button>

              <div className="flex items-center gap-2.5 ml-auto">
                {maxReachedIndex >= STEP_META.length - 1 &&
                  currentSlide !== SLIDE_IDS.SUMMARY && (
                    <button
                      type="button"
                      onClick={() => goToSlide(SLIDE_IDS.SUMMARY)}
                      className="rpg-btn-arcane px-3.5 py-2.5 text-[0.54rem]"
                    >
                      <span>BACK TO SUMMARY</span>
                    </button>
                  )}

                {canQuickForward && (
                  <button
                    type="button"
                    onClick={handleQuickForward}
                    className="rpg-btn-primary px-4 py-2.5 text-[0.56rem]"
                  >
                    <span>
                      {currentSlide === SLIDE_IDS.CLASS && hasLv1Feature
                        ? featureNavLabel
                        : currentSlide === SLIDE_IDS.CLASS_FEATURE
                          ? 'BACKGROUND'
                          : STEP_META[currentSlideIndex + 1]?.label.toUpperCase() || 'CONTINUE'}
                    </span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </section>
        )}
      </main>

      {/* Subtle Footer */}
      <footer className="border-t border-[#243B4A] bg-[#0E151C]/80 py-3.5 px-4 text-center text-[0.7rem] text-[#7E96A7]">
        Chronicles of the Realm — Unofficial D&amp;D 5e (2024 Rules) Character Concept Quiz.
        All selections stay private in your browser until you copy or send them to your DM.
      </footer>

      {/* Inspection Modal ([A] Approve & Continue / [B] Go Back) */}
      <InspectionModal
        item={inspectedItem}
        categoryLabel={slideHeader?.category || 'CHOICE'}
        fallbackPortraitKey={
          currentSlide === SLIDE_IDS.CLASS ? activeSpeciesPortraitKey : undefined
        }
        customNoteValue={customPresentationNote}
        onCustomNoteChange={setCustomPresentationNote}
        onApprove={handleApproveItem}
        onBack={() => setInspectedItem(null)}
        onStatClick={(code) => setActiveStatPopup(code)}
      />

      {/* Global Toggleable Ability Scores Guide Drawer */}
      <AbilityScoresDrawer
        isOpen={isStatsGuideOpen}
        onClose={() => setIsStatsGuideOpen(false)}
      />

      {/* Global Toggleable Actions & Combat Guide Drawer */}
      <ActionsGuideDrawer
        isOpen={isActionsGuideOpen}
        onClose={() => setIsActionsGuideOpen(false)}
        onSelectRule={(rule) => setActiveRulePopup(rule)}
      />

      {/* Class & Subclass Quiz Modal (7 combat + utility questions) */}
      <HeroFinderQuizModal
        isOpen={isQuizOpen}
        onClose={() => setIsQuizOpen(false)}
        onApplyRecommendation={handleApplyQuizRecommendation}
        onStatClick={(code) => setActiveStatPopup(code)}
      />

      {/* Clickable Stat Description Mini Pop-up */}
      <StatPopupModal
        statCode={activeStatPopup}
        onClose={() => setActiveStatPopup(null)}
        onSelectStat={(code) => setActiveStatPopup(code)}
      />

      {/* Clickable Spell / Action / Mastery Rules Pop-up */}
      <RulesPopupModal
        item={activeRulePopup}
        onClose={() => setActiveRulePopup(null)}
      />

      {/* Vercel Web Analytics */}
      <Analytics />
    </div>
  );
}
