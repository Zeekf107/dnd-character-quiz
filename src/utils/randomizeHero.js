import {
  BACKGROUNDS,
  CLASSES,
  DIVINE_ORDERS,
  ELDRITCH_INVOCATIONS,
  PRESENTATIONS,
  SPECIES,
} from '../data/dndData';
import {
  canUseShield,
  getProficientArmors,
  getProficientWeapons,
  INSTRUMENT_CATALOG,
  MAX_BARD_INSTRUMENTS,
} from '../data/gearData';
import {
  ALL_SKILLS,
  BACKGROUND_MAGIC_INITIATE,
  CLASS_PROFICIENCIES,
  CLASS_RECOMMENDED_POINT_BUY,
  CLASS_SPELLCASTING_LV1,
  ELF_KEEN_SENSES_OPTIONS,
  parseStatCodes,
  SPELLS_BY_LIST,
} from '../data/level1Data';

const MASCULINE_NAMES = [
  'Thalor',
  'Kaelen',
  'Bramwell',
  'Dorian',
  'Garrick',
  'Torin',
  'Varek',
  'Alden',
  'Corvus',
  'Ronan',
];

const FEMININE_NAMES = [
  'Lyra',
  'Seraphina',
  'Vexia',
  'Isolde',
  'Freya',
  'Mireille',
  'Astrid',
  'Talia',
  'Nyx',
  'Rowan',
];

function pickRandom(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function pickUnique(list, count, excluded = new Set()) {
  const pool = list.filter((item) => !excluded.has(item));
  const copy = [...pool];
  const result = [];
  while (result.length < count && copy.length > 0) {
    const idx = Math.floor(Math.random() * copy.length);
    result.push(copy.splice(idx, 1)[0]);
  }
  return result;
}

/**
 * Rolls a complete, valid Level 1 D&D 5e (2024) character build including
 * proficiencies, 27-point buy ability scores + background boosts, and Level 1 spells.
 */
export function generateRandomHero(getStandardLineageOption) {
  const presentation = pickRandom(PRESENTATIONS);
  const species = pickRandom(SPECIES);
  // Aasimar Celestial Revelation unlocks at Lv 3, so at Level 1 all Aasimar use Standard Lineage.
  const hasLv1Lineage =
    species.id !== 'aasimar' && species.lineages && species.lineages.length > 0;
  const lineage = hasLv1Lineage
    ? pickRandom(species.lineages)
    : getStandardLineageOption(species);

  const classChoice = pickRandom(CLASSES);
  const background = pickRandom(BACKGROUNDS);

  // Proficiencies
  const bgSkills = background.skills
    ? background.skills.split(',').map((s) => s.trim()).filter(Boolean)
    : [];
  const used = new Set(bgSkills);

  let speciesSkill = null;
  if (species.id === 'elf') {
    speciesSkill = pickUnique(ELF_KEEN_SENSES_OPTIONS, 1, used)[0] || null;
    if (speciesSkill) used.add(speciesSkill);
  } else if (species.id === 'human') {
    speciesSkill = pickUnique(ALL_SKILLS.map((s) => s.name), 1, used)[0] || null;
    if (speciesSkill) used.add(speciesSkill);
  }

  const classProf = CLASS_PROFICIENCIES[classChoice.id];
  const classSkills = pickUnique(classProf?.skillOptions || [], classProf?.skillCount || 2, used);
  classSkills.forEach((s) => used.add(s));

  const skilledSkills =
    background.originFeat === 'Skilled'
      ? pickUnique(ALL_SKILLS.map((s) => s.name), 3, used)
      : [];
  skilledSkills.forEach((s) => used.add(s));

  const expertiseSkills = classProf?.expertiseCount
    ? pickUnique(Array.from(used), classProf.expertiseCount)
    : [];

  // Point Buy + Origin Modifiers
  const base = {
    ...(CLASS_RECOMMENDED_POINT_BUY[classChoice.id] || {
      STR: 10,
      DEX: 14,
      CON: 14,
      INT: 10,
      WIS: 12,
      CHA: 12,
    }),
  };
  const primaryCodes = new Set(parseStatCodes(classChoice.primaryStat));
  const eligible = parseStatCodes(background.stats);
  const bonuses = {};
  if (eligible.length >= 2) {
    const sorted = [...eligible].sort((a, b) => {
      const aPri = primaryCodes.has(a) ? 2 : a === 'CON' ? 1 : 0;
      const bPri = primaryCodes.has(b) ? 2 : b === 'CON' ? 1 : 0;
      return bPri - aPri;
    });
    bonuses[sorted[0]] = 2;
    bonuses[sorted[1]] = 1;
  }

  // Level 1 Class Feature: Divine Order (Cleric) or Eldritch Invocation (Warlock)
  const classFeature =
    classChoice.id === 'cleric'
      ? pickRandom(DIVINE_ORDERS)
      : classChoice.id === 'warlock'
        ? pickRandom(ELDRITCH_INVOCATIONS)
        : null;

  // Level 1 Spells
  const classCast = CLASS_SPELLCASTING_LV1[classChoice.id];
  const bonusCantrips =
    classChoice.id === 'cleric' && classFeature?.id === 'thaumaturge' ? 1 : 0;
  const classCantrips =
    classCast && classCast.cantrips + bonusCantrips > 0
      ? pickUnique(
          SPELLS_BY_LIST[classCast.list].cantrips.map((s) => s.name),
          classCast.cantrips + bonusCantrips,
        )
      : [];
  const classLevel1 =
    classCast && classCast.level1 > 0
      ? pickUnique(SPELLS_BY_LIST[classCast.list].level1.map((s) => s.name), classCast.level1)
      : [];

  const bgMagic = BACKGROUND_MAGIC_INITIATE[background.id];
  const featCantrips = bgMagic
    ? pickUnique(SPELLS_BY_LIST[bgMagic.list].cantrips.map((s) => s.name), bgMagic.cantrips)
    : [];
  const featLevel1 = bgMagic
    ? pickUnique(SPELLS_BY_LIST[bgMagic.list].level1.map((s) => s.name), bgMagic.level1)
    : [];

  const namePool = presentation.id === 'feminine' ? FEMININE_NAMES : MASCULINE_NAMES;
  const characterName = pickRandom(namePool);

  // Starting Gear (armor, shield, up to 2 proficient weapons, plus 3 instruments for Bard)
  const profArmors = getProficientArmors(classChoice.id, classFeature?.id);
  const armorPick = pickRandom(profArmors);
  const shieldPick = canUseShield(classChoice.id) && Math.random() > 0.45;
  const profWeapons = getProficientWeapons(classChoice.id, classFeature?.id);
  const weaponPicks = pickUnique(
    profWeapons.map((w) => w.name),
    Math.min(2, profWeapons.length),
  );
  const instrumentPicks =
    classChoice.id === 'bard'
      ? pickUnique(
          INSTRUMENT_CATALOG.map((i) => i.name),
          MAX_BARD_INSTRUMENTS,
        )
      : [];

  return {
    characterName,
    character: {
      presentation,
      species,
      lineage,
      classChoice,
      classFeature,
      background,
      proficiencies: {
        classSkills,
        speciesSkill,
        skilledSkills,
        expertiseSkills,
      },
      stats: {
        base,
        bonusMode: '2-1',
        bonuses,
      },
      spells: {
        classCantrips,
        classLevel1,
        featCantrips,
        featLevel1,
      },
      gear: {
        armorId: armorPick?.id || 'unarmored',
        shield: shieldPick,
        weapons: weaponPicks,
        instruments: instrumentPicks,
      },
    },
  };
}
