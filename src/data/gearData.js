// =============================================================================
// D&D 5e (2024 PHB) Level 1 Starting Weapons & Armor
// Used by GearSlide.jsx to display only the armor, shields, and weapons
// each class is proficient in, plus live AC calculation from Ability Scores.
// =============================================================================

import { getStatModifier } from './level1Data';

export const ARMOR_CATALOG = [
  {
    id: 'unarmored',
    name: 'Unarmored',
    category: 'Unarmored',
    baseAc: 10,
    dexCap: null,
    stealthDisadv: false,
    strReq: 0,
    note: 'No armor worn. Barbarian adds CON; Monk adds WIS.',
  },
  // Light Armor
  {
    id: 'leather',
    name: 'Leather Armor',
    category: 'Light Armor',
    baseAc: 11,
    dexCap: null,
    stealthDisadv: false,
    strReq: 0,
    note: 'AC 11 + DEX. Quiet and agile.',
  },
  {
    id: 'studded-leather',
    name: 'Studded Leather',
    category: 'Light Armor',
    baseAc: 12,
    dexCap: null,
    stealthDisadv: false,
    strReq: 0,
    note: 'AC 12 + DEX. Top light armor pick.',
  },
  // Medium Armor
  {
    id: 'hide',
    name: 'Hide Armor',
    category: 'Medium Armor',
    baseAc: 12,
    dexCap: 2,
    stealthDisadv: false,
    strReq: 0,
    note: 'AC 12 + DEX (max +2).',
  },
  {
    id: 'chain-shirt',
    name: 'Chain Shirt',
    category: 'Medium Armor',
    baseAc: 13,
    dexCap: 2,
    stealthDisadv: false,
    strReq: 0,
    note: 'AC 13 + DEX (max +2). No stealth penalty.',
  },
  {
    id: 'scale-mail',
    name: 'Scale Mail',
    category: 'Medium Armor',
    baseAc: 14,
    dexCap: 2,
    stealthDisadv: true,
    strReq: 0,
    note: 'AC 14 + DEX (max +2). Disadvantage on Stealth.',
  },
  {
    id: 'breastplate',
    name: 'Breastplate',
    category: 'Medium Armor',
    baseAc: 14,
    dexCap: 2,
    stealthDisadv: false,
    strReq: 0,
    note: 'AC 14 + DEX (max +2). Quiet steel.',
  },
  // Heavy Armor
  {
    id: 'ring-mail',
    name: 'Ring Mail',
    category: 'Heavy Armor',
    baseAc: 14,
    dexCap: 0,
    stealthDisadv: true,
    strReq: 0,
    note: 'Flat AC 14. No STR requirement.',
  },
  {
    id: 'chain-mail',
    name: 'Chain Mail',
    category: 'Heavy Armor',
    baseAc: 16,
    dexCap: 0,
    stealthDisadv: true,
    strReq: 13,
    note: 'Flat AC 16. Standard starter heavy armor (STR 13).',
  },
];

export const WEAPON_CATALOG = [
  // Simple Melee
  { id: 'club', name: 'Club', category: 'Simple Melee', damage: '1d4 Bludg.', properties: 'Light', mastery: 'Slow', monkOk: true, rogueOk: false },
  { id: 'dagger', name: 'Dagger', category: 'Simple Melee', damage: '1d4 Pierc.', properties: 'Finesse, Light, Thrown', mastery: 'Nick', monkOk: true, rogueOk: true },
  { id: 'greatclub', name: 'Greatclub', category: 'Simple Melee', damage: '1d8 Bludg.', properties: 'Two-Handed', mastery: 'Push', monkOk: false, rogueOk: false },
  { id: 'handaxe', name: 'Handaxe', category: 'Simple Melee', damage: '1d6 Slash.', properties: 'Light, Thrown', mastery: 'Vex', monkOk: true, rogueOk: false },
  { id: 'javelin', name: 'Javelin', category: 'Simple Melee', damage: '1d6 Pierc.', properties: 'Thrown (30/120)', mastery: 'Slow', monkOk: true, rogueOk: false },
  { id: 'light-hammer', name: 'Light Hammer', category: 'Simple Melee', damage: '1d4 Bludg.', properties: 'Light, Thrown', mastery: 'Nick', monkOk: true, rogueOk: false },
  { id: 'mace', name: 'Mace', category: 'Simple Melee', damage: '1d6 Bludg.', properties: '—', mastery: 'Sap', monkOk: true, rogueOk: false },
  { id: 'quarterstaff', name: 'Quarterstaff', category: 'Simple Melee', damage: '1d6/1d8 Bludg.', properties: 'Versatile', mastery: 'Topple', monkOk: true, rogueOk: false },
  { id: 'sickle', name: 'Sickle', category: 'Simple Melee', damage: '1d4 Slash.', properties: 'Light', mastery: 'Nick', monkOk: true, rogueOk: false },
  { id: 'spear', name: 'Spear', category: 'Simple Melee', damage: '1d6/1d8 Pierc.', properties: 'Thrown, Versatile', mastery: 'Sap', monkOk: true, rogueOk: false },

  // Simple Ranged
  { id: 'light-crossbow', name: 'Light Crossbow', category: 'Simple Ranged', damage: '1d8 Pierc.', properties: 'Ammo (80/320), Two-Handed', mastery: 'Slow', monkOk: false, rogueOk: true },
  { id: 'shortbow', name: 'Shortbow', category: 'Simple Ranged', damage: '1d6 Pierc.', properties: 'Ammo (80/320), Two-Handed', mastery: 'Vex', monkOk: false, rogueOk: true },
  { id: 'sling', name: 'Sling', category: 'Simple Ranged', damage: '1d4 Bludg.', properties: 'Ammo (30/120)', mastery: 'Slow', monkOk: false, rogueOk: false },

  // Martial Melee
  { id: 'battleaxe', name: 'Battleaxe', category: 'Martial Melee', damage: '1d8/1d10 Slash.', properties: 'Versatile', mastery: 'Topple', monkOk: false, rogueOk: false },
  { id: 'flail', name: 'Flail', category: 'Martial Melee', damage: '1d8 Bludg.', properties: '—', mastery: 'Sap', monkOk: false, rogueOk: false },
  { id: 'glaive', name: 'Glaive', category: 'Martial Melee', damage: '1d10 Slash.', properties: 'Heavy, Reach, Two-Handed', mastery: 'Graze', monkOk: false, rogueOk: false },
  { id: 'greataxe', name: 'Greataxe', category: 'Martial Melee', damage: '1d12 Slash.', properties: 'Heavy, Two-Handed', mastery: 'Cleave', monkOk: false, rogueOk: false },
  { id: 'greatsword', name: 'Greatsword', category: 'Martial Melee', damage: '2d6 Slash.', properties: 'Heavy, Two-Handed', mastery: 'Graze', monkOk: false, rogueOk: false },
  { id: 'halberd', name: 'Halberd', category: 'Martial Melee', damage: '1d10 Slash.', properties: 'Heavy, Reach, Two-Handed', mastery: 'Cleave', monkOk: false, rogueOk: false },
  { id: 'longsword', name: 'Longsword', category: 'Martial Melee', damage: '1d8/1d10 Slash.', properties: 'Versatile', mastery: 'Sap', monkOk: false, rogueOk: false },
  { id: 'maul', name: 'Maul', category: 'Martial Melee', damage: '2d6 Bludg.', properties: 'Heavy, Two-Handed', mastery: 'Topple', monkOk: false, rogueOk: false },
  { id: 'rapier', name: 'Rapier', category: 'Martial Melee', damage: '1d8 Pierc.', properties: 'Finesse', mastery: 'Vex', monkOk: false, rogueOk: true },
  { id: 'scimitar', name: 'Scimitar', category: 'Martial Melee', damage: '1d6 Slash.', properties: 'Finesse, Light', mastery: 'Nick', monkOk: true, rogueOk: true },
  { id: 'shortsword', name: 'Shortsword', category: 'Martial Melee', damage: '1d6 Pierc.', properties: 'Finesse, Light', mastery: 'Vex', monkOk: true, rogueOk: true },
  { id: 'warhammer', name: 'Warhammer', category: 'Martial Melee', damage: '1d8/1d10 Bludg.', properties: 'Versatile', mastery: 'Push', monkOk: false, rogueOk: false },
  { id: 'whip', name: 'Whip', category: 'Martial Melee', damage: '1d4 Slash.', properties: 'Finesse, Reach', mastery: 'Slow', monkOk: false, rogueOk: true },

  // Martial Ranged
  { id: 'hand-crossbow', name: 'Hand Crossbow', category: 'Martial Ranged', damage: '1d6 Pierc.', properties: 'Ammo, Light', mastery: 'Vex', monkOk: false, rogueOk: true },
  { id: 'heavy-crossbow', name: 'Heavy Crossbow', category: 'Martial Ranged', damage: '1d10 Pierc.', properties: 'Ammo, Heavy, Two-Handed', mastery: 'Push', monkOk: false, rogueOk: false },
  { id: 'longbow', name: 'Longbow', category: 'Martial Ranged', damage: '1d8 Pierc.', properties: 'Ammo (150/600), Heavy, Two-Handed', mastery: 'Slow', monkOk: false, rogueOk: false },
];

export const CLASS_GEAR_PROF = {
  barbarian: { armorCats: ['Unarmored', 'Light Armor', 'Medium Armor'], shield: true, weapons: 'all' },
  bard: { armorCats: ['Unarmored', 'Light Armor'], shield: false, weapons: 'simple' },
  cleric: { armorCats: ['Unarmored', 'Light Armor', 'Medium Armor'], shield: true, weapons: 'simple' },
  druid: { armorCats: ['Unarmored', 'Light Armor'], shield: true, weapons: 'simple' },
  fighter: { armorCats: ['Unarmored', 'Light Armor', 'Medium Armor', 'Heavy Armor'], shield: true, weapons: 'all' },
  monk: { armorCats: ['Unarmored'], shield: false, weapons: 'monk' },
  paladin: { armorCats: ['Unarmored', 'Light Armor', 'Medium Armor', 'Heavy Armor'], shield: true, weapons: 'all' },
  ranger: { armorCats: ['Unarmored', 'Light Armor', 'Medium Armor'], shield: true, weapons: 'all' },
  rogue: { armorCats: ['Unarmored', 'Light Armor'], shield: false, weapons: 'rogue' },
  sorcerer: { armorCats: ['Unarmored'], shield: false, weapons: 'simple' },
  warlock: { armorCats: ['Unarmored', 'Light Armor'], shield: false, weapons: 'simple' },
  wizard: { armorCats: ['Unarmored'], shield: false, weapons: 'simple' },
};

export function getProficientArmors(classId, classFeatureId) {
  const cfg = CLASS_GEAR_PROF[classId] || { armorCats: ['Unarmored'], shield: false };
  const cats =
    classId === 'cleric' && classFeatureId === 'protector' && !cfg.armorCats.includes('Heavy Armor')
      ? [...cfg.armorCats, 'Heavy Armor']
      : cfg.armorCats;
  return ARMOR_CATALOG.filter((a) => cats.includes(a.category));
}

export function canUseShield(classId) {
  return Boolean(CLASS_GEAR_PROF[classId]?.shield);
}

export function getProficientWeapons(classId, classFeatureId) {
  if (classId === 'cleric' && classFeatureId === 'protector') return WEAPON_CATALOG;
  const mode = CLASS_GEAR_PROF[classId]?.weapons || 'simple';
  if (mode === 'all') return WEAPON_CATALOG;
  if (mode === 'monk') return WEAPON_CATALOG.filter((w) => w.monkOk);
  if (mode === 'rogue') return WEAPON_CATALOG.filter((w) => w.category.startsWith('Simple') || w.rogueOk);
  return WEAPON_CATALOG.filter((w) => w.category.startsWith('Simple'));
}

export const MAX_STARTING_WEAPONS = 3;

/**
 * Computes Level 1 Armor Class from chosen armor, shield toggle, class, and final ability scores.
 */
export function calculateArmorClass(classId, armorId, useShield, finalStats) {
  const dex = getStatModifier(finalStats?.DEX ?? 10);
  const con = getStatModifier(finalStats?.CON ?? 10);
  const wis = getStatModifier(finalStats?.WIS ?? 10);
  const shieldBonus = useShield && canUseShield(classId) ? 2 : 0;

  if (!armorId || armorId === 'unarmored') {
    if (classId === 'barbarian') return { ac: 10 + dex + con + shieldBonus, formula: '10 + DEX + CON' + (shieldBonus ? ' + Shield' : '') };
    if (classId === 'monk') return { ac: 10 + dex + wis, formula: '10 + DEX + WIS (Unarmored Defense)' };
    return { ac: 10 + dex + shieldBonus, formula: '10 + DEX' + (shieldBonus ? ' + Shield' : '') };
  }

  const armor = ARMOR_CATALOG.find((a) => a.id === armorId);
  if (!armor) return { ac: 10 + dex + shieldBonus, formula: '10 + DEX' };

  const dexApplied = armor.dexCap === null ? dex : Math.min(dex, armor.dexCap);
  return {
    ac: armor.baseAc + dexApplied + shieldBonus,
    formula:
      armor.dexCap === 0
        ? `${armor.baseAc}${shieldBonus ? ' + Shield' : ''}`
        : armor.dexCap === 2
          ? `${armor.baseAc} + DEX (max 2)${shieldBonus ? ' + Shield' : ''}`
          : `${armor.baseAc} + DEX${shieldBonus ? ' + Shield' : ''}`,
  };
}

/**
 * Computes Level 1 Standard Hit Points (2024 PHB):
 *   Max Hit Die + CON modifier + Dwarven Toughness (+1) + Tough Origin Feat (+2)
 */
export function calculateLevel1Hp(character, finalStatsOverride) {
  const hitDieStr = character?.classChoice?.hitDie || 'd8';
  const maxDie = parseInt(hitDieStr.replace(/\D/g, ''), 10) || 8;
  const conScore =
    finalStatsOverride?.CON ??
    (character?.stats?.base?.CON ?? 8) + (character?.stats?.bonuses?.CON ?? 0);
  const conMod = getStatModifier(conScore);

  const dwarfBonus = character?.species?.id === 'dwarf' ? 1 : 0;
  const toughBonus = character?.background?.originFeat === 'Tough' ? 2 : 0;

  const hp = Math.max(1, maxDie + conMod + dwarfBonus + toughBonus);
  const parts = [`${maxDie} (${hitDieStr})`, `${conMod >= 0 ? '+' : ''}${conMod} (CON)`];
  if (dwarfBonus) parts.push('+1 (Dwarf)');
  if (toughBonus) parts.push('+2 (Tough)');

  return {
    hp,
    formula: parts.join(' '),
  };
}

// =============================================================================
// Musical Instruments (Bard starting proficiencies — choose up to 3)
// =============================================================================

export const MAX_BARD_INSTRUMENTS = 3;

export const INSTRUMENT_CATALOG = [
  { id: 'lute', name: 'Lute', style: 'Stringed', note: 'Classic tavern balladry and melodic chords.' },
  { id: 'lyre', name: 'Lyre', style: 'Stringed', note: 'Ancient, noble harp-like tones.' },
  { id: 'viol', name: 'Viol', style: 'Stringed', note: 'Rich bowed melodies for court or drama.' },
  { id: 'dulcimer', name: 'Dulcimer', style: 'Stringed', note: 'Bright hammered strings with rhythmic sparkle.' },
  { id: 'flute', name: 'Flute', style: 'Woodwind', note: 'Light, nimble tunes ideal on the road.' },
  { id: 'pan-flute', name: 'Pan Flute', style: 'Woodwind', note: 'Haunting, pastoral melodies of the wilds.' },
  { id: 'shawm', name: 'Shawm', style: 'Woodwind', note: 'Bold double-reed horn for processions.' },
  { id: 'bagpipes', name: 'Bagpipes', style: 'Woodwind', note: 'Thunderous march calls that rally allies.' },
  { id: 'horn', name: 'Horn', style: 'Brass', note: 'Resonant battlefield signals and fanfare.' },
  { id: 'drum', name: 'Drum', style: 'Percussion', note: 'Driving war-beats and steady marching tempo.' },
];
