import { BACKGROUNDS, CLASSES, PRESENTATIONS, SPECIES } from '../data/dndData';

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

/**
 * Rolls a complete, valid random D&D 5e (2024) character build.
 */
export function generateRandomHero(getStandardLineageOption) {
  const presentation = pickRandom(PRESENTATIONS);
  const species = pickRandom(SPECIES);
  const lineage =
    species.lineages && species.lineages.length > 0
      ? pickRandom(species.lineages)
      : getStandardLineageOption(species);

  const classChoice = pickRandom(CLASSES);
  const subclass = pickRandom(classChoice.subclasses || []);
  const background = pickRandom(BACKGROUNDS);

  const namePool = presentation.id === 'feminine' ? FEMININE_NAMES : MASCULINE_NAMES;
  const characterName = pickRandom(namePool);

  return {
    characterName,
    character: {
      presentation,
      species,
      lineage,
      classChoice,
      subclass,
      background,
    },
  };
}
