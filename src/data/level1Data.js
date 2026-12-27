// =============================================================================
// D&D 5e (2024 PHB) Level 1 Rules Data:
//   - All 18 Skills + Class Proficiencies (armor, weapons, saves, skill picks)
//   - Standard 27-Point Buy cost table & recommended arrays per class
//   - Level 1 Spell lists (Cantrips & 1st-level spells) per caster class
//   - Species / Lineage / Background Origin Feat Level 1 spell grants
// =============================================================================

export const ALL_SKILLS = [
  { id: 'acrobatics', name: 'Acrobatics', stat: 'DEX' },
  { id: 'animal-handling', name: 'Animal Handling', stat: 'WIS' },
  { id: 'arcana', name: 'Arcana', stat: 'INT' },
  { id: 'athletics', name: 'Athletics', stat: 'STR' },
  { id: 'deception', name: 'Deception', stat: 'CHA' },
  { id: 'history', name: 'History', stat: 'INT' },
  { id: 'insight', name: 'Insight', stat: 'WIS' },
  { id: 'intimidation', name: 'Intimidation', stat: 'CHA' },
  { id: 'investigation', name: 'Investigation', stat: 'INT' },
  { id: 'medicine', name: 'Medicine', stat: 'WIS' },
  { id: 'nature', name: 'Nature', stat: 'INT' },
  { id: 'perception', name: 'Perception', stat: 'WIS' },
  { id: 'performance', name: 'Performance', stat: 'CHA' },
  { id: 'persuasion', name: 'Persuasion', stat: 'CHA' },
  { id: 'religion', name: 'Religion', stat: 'INT' },
  { id: 'sleight-of-hand', name: 'Sleight of Hand', stat: 'DEX' },
  { id: 'stealth', name: 'Stealth', stat: 'DEX' },
  { id: 'survival', name: 'Survival', stat: 'WIS' },
];

export const SKILL_BY_NAME = Object.fromEntries(
  ALL_SKILLS.map((s) => [s.name.toLowerCase(), s]),
);

export const CLASS_PROFICIENCIES = {
  barbarian: {
    saves: ['STR', 'CON'],
    armor: ['Light Armor', 'Medium Armor', 'Shields'],
    weapons: ['Simple Weapons', 'Martial Weapons'],
    skillCount: 2,
    skillOptions: ['Animal Handling', 'Athletics', 'Intimidation', 'Nature', 'Perception', 'Survival'],
  },
  bard: {
    saves: ['DEX', 'CHA'],
    armor: ['Light Armor'],
    weapons: ['Simple Weapons'],
    skillCount: 3,
    skillOptions: ALL_SKILLS.map((s) => s.name),
  },
  cleric: {
    saves: ['WIS', 'CHA'],
    armor: ['Light Armor', 'Medium Armor', 'Shields'],
    weapons: ['Simple Weapons'],
    skillCount: 2,
    skillOptions: ['History', 'Insight', 'Medicine', 'Persuasion', 'Religion'],
  },
  druid: {
    saves: ['INT', 'WIS'],
    armor: ['Light Armor', 'Shields'],
    weapons: ['Simple Weapons'],
    skillCount: 2,
    skillOptions: ['Arcana', 'Animal Handling', 'Insight', 'Medicine', 'Nature', 'Perception', 'Religion', 'Survival'],
  },
  fighter: {
    saves: ['STR', 'CON'],
    armor: ['Light Armor', 'Medium Armor', 'Heavy Armor', 'Shields'],
    weapons: ['Simple Weapons', 'Martial Weapons'],
    skillCount: 2,
    skillOptions: ['Acrobatics', 'Animal Handling', 'Athletics', 'History', 'Insight', 'Intimidation', 'Persuasion', 'Perception', 'Survival'],
  },
  monk: {
    saves: ['STR', 'DEX'],
    armor: ['None (Unarmored Defense)'],
    weapons: ['Simple Weapons', 'Light Martial Weapons'],
    skillCount: 2,
    skillOptions: ['Acrobatics', 'Athletics', 'History', 'Insight', 'Religion', 'Stealth'],
  },
  paladin: {
    saves: ['WIS', 'CHA'],
    armor: ['Light Armor', 'Medium Armor', 'Heavy Armor', 'Shields'],
    weapons: ['Simple Weapons', 'Martial Weapons'],
    skillCount: 2,
    skillOptions: ['Athletics', 'Insight', 'Intimidation', 'Medicine', 'Persuasion', 'Religion'],
  },
  ranger: {
    saves: ['STR', 'DEX'],
    armor: ['Light Armor', 'Medium Armor', 'Shields'],
    weapons: ['Simple Weapons', 'Martial Weapons'],
    skillCount: 3,
    skillOptions: ['Animal Handling', 'Athletics', 'Insight', 'Investigation', 'Nature', 'Perception', 'Stealth', 'Survival'],
    expertiseCount: 1,
  },
  rogue: {
    saves: ['DEX', 'INT'],
    armor: ['Light Armor'],
    weapons: ['Simple Weapons', 'Finesse / Light Martial Weapons'],
    skillCount: 4,
    skillOptions: ['Acrobatics', 'Athletics', 'Deception', 'Insight', 'Intimidation', 'Investigation', 'Perception', 'Persuasion', 'Sleight of Hand', 'Stealth'],
    expertiseCount: 2,
  },
  sorcerer: {
    saves: ['CON', 'CHA'],
    armor: ['None'],
    weapons: ['Simple Weapons'],
    skillCount: 2,
    skillOptions: ['Arcana', 'Deception', 'Insight', 'Intimidation', 'Persuasion', 'Religion'],
  },
  warlock: {
    saves: ['WIS', 'CHA'],
    armor: ['Light Armor'],
    weapons: ['Simple Weapons'],
    skillCount: 2,
    skillOptions: ['Arcana', 'Deception', 'History', 'Intimidation', 'Investigation', 'Nature', 'Religion'],
  },
  wizard: {
    saves: ['INT', 'WIS'],
    armor: ['None'],
    weapons: ['Simple Weapons'],
    skillCount: 2,
    skillOptions: ['Arcana', 'History', 'Insight', 'Investigation', 'Medicine', 'Nature', 'Religion'],
  },
};

export const ELF_KEEN_SENSES_OPTIONS = ['Insight', 'Perception', 'Survival'];

// =============================================================================
// Point Buy (27 points, base score range 8–16)
// =============================================================================

export const STAT_CODES = ['STR', 'DEX', 'CON', 'INT', 'WIS', 'CHA'];

export const POINT_BUY_TOTAL = 27;
export const POINT_BUY_MIN = 8;
export const POINT_BUY_MAX = 16;

export const POINT_BUY_COSTS = {
  8: 0,
  9: 1,
  10: 2,
  11: 3,
  12: 4,
  13: 5,
  14: 7,
  15: 9,
  16: 12,
};

export const DEFAULT_BASE_STATS = {
  STR: 8,
  DEX: 8,
  CON: 8,
  INT: 8,
  WIS: 8,
  CHA: 8,
};

export const CLASS_RECOMMENDED_POINT_BUY = {
  barbarian: { STR: 15, DEX: 13, CON: 14, INT: 8, WIS: 12, CHA: 10 },
  bard: { STR: 8, DEX: 14, CON: 13, INT: 12, WIS: 10, CHA: 15 },
  cleric: { STR: 14, DEX: 10, CON: 13, INT: 8, WIS: 15, CHA: 12 },
  druid: { STR: 8, DEX: 14, CON: 14, INT: 12, WIS: 15, CHA: 8 },
  fighter: { STR: 15, DEX: 13, CON: 14, INT: 10, WIS: 12, CHA: 8 },
  monk: { STR: 10, DEX: 15, CON: 14, INT: 8, WIS: 15, CHA: 8 },
  paladin: { STR: 15, DEX: 10, CON: 13, INT: 8, WIS: 10, CHA: 15 },
  ranger: { STR: 10, DEX: 15, CON: 14, INT: 8, WIS: 15, CHA: 8 },
  rogue: { STR: 8, DEX: 15, CON: 14, INT: 12, WIS: 12, CHA: 10 },
  sorcerer: { STR: 8, DEX: 14, CON: 14, INT: 10, WIS: 10, CHA: 15 },
  warlock: { STR: 8, DEX: 14, CON: 14, INT: 10, WIS: 10, CHA: 15 },
  wizard: { STR: 8, DEX: 14, CON: 14, INT: 15, WIS: 12, CHA: 8 },
};

// Exact 27-point Min-Max arrays using the 8–16 range:
// Primary 16 (12) + Secondary 15 (9) + Tertiary 13 (5) + 9 (1) + 8 (0) + 8 (0) = 27 pts.
// With a +2/+1 Background origin boost, Primary reaches 18 (+4 mod) and Secondary reaches 16 (+3 mod).
export const CLASS_MIN_MAX_POINT_BUY = {
  barbarian: { STR: 16, DEX: 13, CON: 15, INT: 8, WIS: 9, CHA: 8 },
  bard: { STR: 8, DEX: 15, CON: 13, INT: 8, WIS: 9, CHA: 16 },
  cleric: { STR: 13, DEX: 8, CON: 15, INT: 8, WIS: 16, CHA: 9 },
  druid: { STR: 8, DEX: 13, CON: 15, INT: 9, WIS: 16, CHA: 8 },
  fighter: { STR: 16, DEX: 13, CON: 15, INT: 8, WIS: 9, CHA: 8 },
  monk: { STR: 9, DEX: 16, CON: 13, INT: 8, WIS: 15, CHA: 8 },
  paladin: { STR: 16, DEX: 8, CON: 13, INT: 8, WIS: 9, CHA: 15 },
  ranger: { STR: 8, DEX: 16, CON: 13, INT: 9, WIS: 15, CHA: 8 },
  rogue: { STR: 8, DEX: 16, CON: 15, INT: 13, WIS: 9, CHA: 8 },
  sorcerer: { STR: 8, DEX: 13, CON: 15, INT: 8, WIS: 9, CHA: 16 },
  warlock: { STR: 8, DEX: 13, CON: 15, INT: 8, WIS: 9, CHA: 16 },
  wizard: { STR: 8, DEX: 13, CON: 15, INT: 16, WIS: 9, CHA: 8 },
};

export function getPointBuySpent(scores) {
  return STAT_CODES.reduce((sum, code) => sum + (POINT_BUY_COSTS[scores?.[code] ?? 8] ?? 0), 0);
}

export function getStatModifier(score) {
  return Math.floor((score - 10) / 2);
}

export function formatModifier(score) {
  const mod = getStatModifier(score);
  return mod >= 0 ? `+${mod}` : `${mod}`;
}

/**
 * Parses a class's `primaryStat` string (e.g. "STR / DEX") into an array of stat codes.
 */
export function parseStatCodes(statString) {
  if (!statString) return [];
  return statString.match(/\b(STR|DEX|CON|INT|WIS|CHA)\b/g) || [];
}

// =============================================================================
// Level 1 Spells (2024 PHB)
// =============================================================================

export const CLASS_SPELLCASTING_LV1 = {
  bard: { cantrips: 2, level1: 4, stat: 'CHA', list: 'bard' },
  cleric: { cantrips: 3, level1: 4, stat: 'WIS', list: 'cleric' },
  druid: { cantrips: 2, level1: 4, stat: 'WIS', list: 'druid' },
  paladin: { cantrips: 0, level1: 2, stat: 'CHA', list: 'paladin' },
  ranger: { cantrips: 0, level1: 2, stat: 'WIS', list: 'ranger' },
  sorcerer: { cantrips: 4, level1: 2, stat: 'CHA', list: 'sorcerer' },
  warlock: { cantrips: 2, level1: 2, stat: 'CHA', list: 'warlock' },
  wizard: { cantrips: 3, level1: 4, stat: 'INT', list: 'wizard' },
};

export const BACKGROUND_MAGIC_INITIATE = {
  acolyte: { list: 'cleric', label: 'Magic Initiate (Cleric)', cantrips: 2, level1: 1 },
  guide: { list: 'druid', label: 'Magic Initiate (Druid)', cantrips: 2, level1: 1 },
  sage: { list: 'wizard', label: 'Magic Initiate (Wizard)', cantrips: 2, level1: 1 },
};

export const SPELLS_BY_LIST = {
  bard: {
    cantrips: [
      { id: 'blade-ward', name: 'Blade Ward', school: 'Abjuration', note: 'Subtract 1d4 from attacks against you.' },
      { id: 'dancing-lights', name: 'Dancing Lights', school: 'Illusion', note: 'Create up to 4 floating torchlights.' },
      { id: 'friends', name: 'Friends', school: 'Enchantment', note: 'Advantage on CHA checks vs. one creature.' },
      { id: 'light', name: 'Light', school: 'Evocation', note: 'Make an object glow brightly for 1 hour.' },
      { id: 'mage-hand', name: 'Mage Hand', school: 'Conjuration', note: 'Spectral hand manipulates light objects.' },
      { id: 'mending', name: 'Mending', school: 'Transmutation', note: 'Repair a single break or tear.' },
      { id: 'message', name: 'Message', school: 'Transmutation', note: 'Whisper secretly across 120 ft.' },
      { id: 'minor-illusion', name: 'Minor Illusion', school: 'Illusion', note: 'Conjure a brief sound or static image.' },
      { id: 'prestidigitation', name: 'Prestidigitation', school: 'Transmutation', note: 'Minor magical tricks, sparks, or cleaning.' },
      { id: 'true-strike', name: 'True Strike', school: 'Divination', note: 'Weapon attack using your spellcasting stat.' },
      { id: 'vicious-mockery', name: 'Vicious Mockery', school: 'Enchantment', note: '1d6 Psychic + Disadvantage on next attack.' },
    ],
    level1: [
      { id: 'charm-person', name: 'Charm Person', school: 'Enchantment', note: 'Humanoid regards you as a friendly acquaintance.' },
      { id: 'command', name: 'Command', school: 'Enchantment', note: 'Speak a one-word order a foe must obey.' },
      { id: 'cure-wounds', name: 'Cure Wounds', school: 'Abjuration', note: 'Heal 2d8 + spellcasting mod by touch.' },
      { id: 'detect-magic', name: 'Detect Magic', school: 'Divination', note: 'Sense magical auras within 30 ft (Ritual).' },
      { id: 'disguise-self', name: 'Disguise Self', school: 'Illusion', note: 'Illusorily alter your clothes and appearance.' },
      { id: 'dissonant-whispers', name: 'Dissonant Whispers', school: 'Enchantment', note: '3d6 Psychic + force target to flee.' },
      { id: 'faerie-fire', name: 'Faerie Fire', school: 'Evocation', note: 'Outline foes; attacks against them have Advantage.' },
      { id: 'feather-fall', name: 'Feather Fall', school: 'Transmutation', note: 'Reaction to slow falling allies safely.' },
      { id: 'healing-word', name: 'Healing Word', school: 'Abjuration', note: 'Bonus Action ranged heal (2d4 + mod).' },
      { id: 'heroism', name: 'Heroism', school: 'Enchantment', note: 'Immune to Frightened + recurring Temp HP.' },
      { id: 'sleep', name: 'Sleep', school: 'Enchantment', note: 'Incapacitate foes in a drowsy spell cloud.' },
      { id: 'thunderwave', name: 'Thunderwave', school: 'Evocation', note: '2d8 Thunder cube + push enemies 10 ft.' },
    ],
  },
  cleric: {
    cantrips: [
      { id: 'guidance', name: 'Guidance', school: 'Divination', note: 'Add +1d4 to a chosen ability check.' },
      { id: 'light', name: 'Light', school: 'Evocation', note: 'Make an object glow brightly for 1 hour.' },
      { id: 'mending', name: 'Mending', school: 'Transmutation', note: 'Repair a single break or tear.' },
      { id: 'resistance', name: 'Resistance', school: 'Abjuration', note: 'Reduce one elemental/necrotic/radiant hit by 1d4.' },
      { id: 'sacred-flame', name: 'Sacred Flame', school: 'Evocation', note: '1d8 Radiant, ignores cover.' },
      { id: 'spare-the-dying', name: 'Spare the Dying', school: 'Necromancy', note: 'Stabilize a dying ally at range.' },
      { id: 'thaumaturgy', name: 'Thaumaturgy', school: 'Transmutation', note: 'Booming voice, flickering lights, minor wonders.' },
      { id: 'toll-the-dead', name: 'Toll the Dead', school: 'Necromancy', note: '1d8 (or 1d12 vs. wounded foes) Necrotic.' },
    ],
    level1: [
      { id: 'bane', name: 'Bane', school: 'Enchantment', note: 'Foes subtract 1d4 from attacks & saves.' },
      { id: 'bless', name: 'Bless', school: 'Enchantment', note: '3 allies add +1d4 to attacks & saves.' },
      { id: 'command', name: 'Command', school: 'Enchantment', note: 'Speak a one-word order a foe must obey.' },
      { id: 'cure-wounds', name: 'Cure Wounds', school: 'Abjuration', note: 'Heal 2d8 + WIS mod by touch.' },
      { id: 'detect-magic', name: 'Detect Magic', school: 'Divination', note: 'Sense magical auras within 30 ft (Ritual).' },
      { id: 'guiding-bolt', name: 'Guiding Bolt', school: 'Evocation', note: '4d6 Radiant + Advantage on next attack.' },
      { id: 'healing-word', name: 'Healing Word', school: 'Abjuration', note: 'Bonus Action ranged heal (2d4 + mod).' },
      { id: 'inflict-wounds', name: 'Inflict Wounds', school: 'Necromancy', note: '2d10 Necrotic touch strike.' },
      { id: 'sanctuary', name: 'Sanctuary', school: 'Abjuration', note: 'Foes must pass WIS save to attack protected ally.' },
      { id: 'shield-of-faith', name: 'Shield of Faith', school: 'Abjuration', note: 'Bonus Action +2 AC for 10 min.' },
    ],
  },
  druid: {
    cantrips: [
      { id: 'druidcraft', name: 'Druidcraft', school: 'Transmutation', note: 'Predict weather, bloom flowers, tiny effects.' },
      { id: 'elementalism', name: 'Elementalism', school: 'Transmutation', note: 'Minor air, earth, fire, or water effects.' },
      { id: 'guidance', name: 'Guidance', school: 'Divination', note: 'Add +1d4 to a chosen ability check.' },
      { id: 'mending', name: 'Mending', school: 'Transmutation', note: 'Repair a single break or tear.' },
      { id: 'poison-spray', name: 'Poison Spray', school: 'Necromancy', note: '1d12 Poison attack roll (30 ft).' },
      { id: 'produce-flame', name: 'Produce Flame', school: 'Conjuration', note: 'Hand torch that hurls 1d8 Fire.' },
      { id: 'shillelagh', name: 'Shillelagh', school: 'Transmutation', note: 'Empower club/staff to strike with WIS.' },
      { id: 'starry-wisp', name: 'Starry Wisp', school: 'Evocation', note: '1d8 Radiant + target sheds dim light.' },
      { id: 'thorn-whip', name: 'Thorn Whip', school: 'Transmutation', note: '1d6 Piercing + pull foe 10 ft closer.' },
    ],
    level1: [
      { id: 'absorb-elements', name: 'Absorb Elements', school: 'Abjuration', note: 'Halve elemental hit & empower next strike.' },
      { id: 'animal-friendship', name: 'Animal Friendship', school: 'Enchantment', note: 'Calm and charm a beast for 24 hours.' },
      { id: 'cure-wounds', name: 'Cure Wounds', school: 'Abjuration', note: 'Heal 2d8 + WIS mod by touch.' },
      { id: 'detect-magic', name: 'Detect Magic', school: 'Divination', note: 'Sense magical auras within 30 ft (Ritual).' },
      { id: 'entangle', name: 'Entangle', school: 'Conjuration', note: 'Grasping vines restrain foes in a 20-ft square.' },
      { id: 'faerie-fire', name: 'Faerie Fire', school: 'Evocation', note: 'Outline foes; attacks against them have Advantage.' },
      { id: 'fog-cloud', name: 'Fog Cloud', school: 'Conjuration', note: 'Heavily obscure a 20-ft radius sphere.' },
      { id: 'goodberry', name: 'Goodberry', school: 'Conjuration', note: 'Conjure 10 healing berries (1 HP + food each).' },
      { id: 'healing-word', name: 'Healing Word', school: 'Abjuration', note: 'Bonus Action ranged heal (2d4 + mod).' },
      { id: 'ice-knife', name: 'Ice Knife', school: 'Conjuration', note: '1d10 Piercing + 2d6 Cold splash.' },
      { id: 'longstrider', name: 'Longstrider', school: 'Transmutation', note: '+10 ft Speed for 1 hour (no Concentration).' },
      { id: 'speak-with-animals', name: 'Speak with Animals', school: 'Divination', note: 'Talk directly with beasts (Ritual).' },
    ],
  },
  paladin: {
    cantrips: [],
    level1: [
      { id: 'bless', name: 'Bless', school: 'Enchantment', note: '3 allies add +1d4 to attacks & saves.' },
      { id: 'command', name: 'Command', school: 'Enchantment', note: 'Speak a one-word order a foe must obey.' },
      { id: 'compelled-duel', name: 'Compelled Duel', school: 'Enchantment', note: 'Challenge a single foe to focus on you.' },
      { id: 'cure-wounds', name: 'Cure Wounds', school: 'Abjuration', note: 'Heal 2d8 + CHA mod by touch.' },
      { id: 'divine-favor', name: 'Divine Favor', school: 'Transmutation', note: 'Bonus Action: +1d4 Radiant on weapon hits.' },
      { id: 'divine-smite', name: 'Divine Smite', school: 'Evocation', note: 'Bonus Action on hit: +2d8 Radiant burst.' },
      { id: 'heroism', name: 'Heroism', school: 'Enchantment', note: 'Immune to Frightened + recurring Temp HP.' },
      { id: 'searing-smite', name: 'Searing Smite', school: 'Evocation', note: 'Ignite target for ongoing Fire damage.' },
      { id: 'shield-of-faith', name: 'Shield of Faith', school: 'Abjuration', note: 'Bonus Action +2 AC for 10 min.' },
      { id: 'thunderous-smite', name: 'Thunderous Smite', school: 'Evocation', note: '2d6 Thunder + push & knock Prone.' },
    ],
  },
  ranger: {
    cantrips: [],
    level1: [
      { id: 'cure-wounds', name: 'Cure Wounds', school: 'Abjuration', note: 'Heal 2d8 + WIS mod by touch.' },
      { id: 'detect-magic', name: 'Detect Magic', school: 'Divination', note: 'Sense magical auras within 30 ft (Ritual).' },
      { id: 'ensnaring-strike', name: 'Ensnaring Strike', school: 'Conjuration', note: 'Restrain a hit target with thorny vines.' },
      { id: 'entangle', name: 'Entangle', school: 'Conjuration', note: 'Grasping vines restrain foes in a 20-ft square.' },
      { id: 'fog-cloud', name: 'Fog Cloud', school: 'Conjuration', note: 'Heavily obscure a 20-ft radius sphere.' },
      { id: 'goodberry', name: 'Goodberry', school: 'Conjuration', note: 'Conjure 10 healing berries (1 HP + food each).' },
      { id: 'hail-of-thorns', name: 'Hail of Thorns', school: 'Conjuration', note: 'Ranged hit bursts into thorny AoE.' },
      { id: 'hunters-mark', name: "Hunter's Mark", school: 'Divination', note: '+1d6 Force on hits & Advantage tracking prey.' },
      { id: 'jump', name: 'Jump', school: 'Transmutation', note: 'Bonus Action leap up to 30 ft.' },
      { id: 'longstrider', name: 'Longstrider', school: 'Transmutation', note: '+10 ft Speed for 1 hour (no Concentration).' },
      { id: 'speak-with-animals', name: 'Speak with Animals', school: 'Divination', note: 'Talk directly with beasts (Ritual).' },
    ],
  },
  sorcerer: {
    cantrips: [
      { id: 'acid-splash', name: 'Acid Splash', school: 'Evocation', note: '1d6 Acid splash in a 5-ft radius.' },
      { id: 'blade-ward', name: 'Blade Ward', school: 'Abjuration', note: 'Subtract 1d4 from attacks against you.' },
      { id: 'chill-touch', name: 'Chill Touch', school: 'Necromancy', note: '1d10 Necrotic + blocks healing.' },
      { id: 'fire-bolt', name: 'Fire Bolt', school: 'Evocation', note: '1d10 Fire attack (120 ft range).' },
      { id: 'light', name: 'Light', school: 'Evocation', note: 'Make an object glow brightly for 1 hour.' },
      { id: 'mage-hand', name: 'Mage Hand', school: 'Conjuration', note: 'Spectral hand manipulates light objects.' },
      { id: 'mind-sliver', name: 'Mind Sliver', school: 'Enchantment', note: '1d6 Psychic + -1d4 to next saving throw.' },
      { id: 'minor-illusion', name: 'Minor Illusion', school: 'Illusion', note: 'Conjure a brief sound or static image.' },
      { id: 'prestidigitation', name: 'Prestidigitation', school: 'Transmutation', note: 'Minor magical tricks, sparks, or cleaning.' },
      { id: 'ray-of-frost', name: 'Ray of Frost', school: 'Evocation', note: '1d8 Cold + -10 ft target Speed.' },
      { id: 'shocking-grasp', name: 'Shocking Grasp', school: 'Evocation', note: '1d8 Lightning + blocks Opportunity Attacks.' },
      { id: 'sorcerous-burst', name: 'Sorcerous Burst', school: 'Evocation', note: '1d8 chosen element (explodes on 8!).' },
    ],
    level1: [
      { id: 'burning-hands', name: 'Burning Hands', school: 'Evocation', note: '3d6 Fire in a 15-ft cone.' },
      { id: 'chaos-bolt', name: 'Chaos Bolt', school: 'Evocation', note: 'Wild elemental bolt that can leap targets.' },
      { id: 'charm-person', name: 'Charm Person', school: 'Enchantment', note: 'Humanoid regards you as a friendly acquaintance.' },
      { id: 'chromatic-orb', name: 'Chromatic Orb', school: 'Evocation', note: '3d8 chosen element (bounces on doubles!).' },
      { id: 'detect-magic', name: 'Detect Magic', school: 'Divination', note: 'Sense magical auras within 30 ft.' },
      { id: 'ice-knife', name: 'Ice Knife', school: 'Conjuration', note: '1d10 Piercing + 2d6 Cold splash.' },
      { id: 'mage-armor', name: 'Mage Armor', school: 'Abjuration', note: 'Base AC becomes 13 + DEX for 8 hours.' },
      { id: 'magic-missile', name: 'Magic Missile', school: 'Evocation', note: '3 auto-hitting darts of Force damage.' },
      { id: 'shield', name: 'Shield', school: 'Abjuration', note: 'Reaction: +5 AC until your next turn.' },
      { id: 'sleep', name: 'Sleep', school: 'Enchantment', note: 'Incapacitate foes in a drowsy spell cloud.' },
      { id: 'thunderwave', name: 'Thunderwave', school: 'Evocation', note: '2d8 Thunder cube + push enemies 10 ft.' },
    ],
  },
  warlock: {
    cantrips: [
      { id: 'blade-ward', name: 'Blade Ward', school: 'Abjuration', note: 'Subtract 1d4 from attacks against you.' },
      { id: 'chill-touch', name: 'Chill Touch', school: 'Necromancy', note: '1d10 Necrotic + blocks healing.' },
      { id: 'eldritch-blast', name: 'Eldritch Blast', school: 'Evocation', note: '1d10 Force beam (120 ft, Warlock staple).' },
      { id: 'friends', name: 'Friends', school: 'Enchantment', note: 'Advantage on CHA checks vs. one creature.' },
      { id: 'mage-hand', name: 'Mage Hand', school: 'Conjuration', note: 'Spectral hand manipulates light objects.' },
      { id: 'mind-sliver', name: 'Mind Sliver', school: 'Enchantment', note: '1d6 Psychic + -1d4 to next saving throw.' },
      { id: 'minor-illusion', name: 'Minor Illusion', school: 'Illusion', note: 'Conjure a brief sound or static image.' },
      { id: 'poison-spray', name: 'Poison Spray', school: 'Necromancy', note: '1d12 Poison attack roll (30 ft).' },
      { id: 'prestidigitation', name: 'Prestidigitation', school: 'Transmutation', note: 'Minor magical tricks, sparks, or cleaning.' },
      { id: 'toll-the-dead', name: 'Toll the Dead', school: 'Necromancy', note: '1d8 (or 1d12 vs. wounded foes) Necrotic.' },
    ],
    level1: [
      { id: 'armor-of-agathys', name: 'Armor of Agathys', school: 'Abjuration', note: '5 Temp HP + deal 5 Cold to melee attackers.' },
      { id: 'arms-of-hadar', name: 'Arms of Hadar', school: 'Conjuration', note: '2d6 Necrotic burst + block Reactions.' },
      { id: 'charm-person', name: 'Charm Person', school: 'Enchantment', note: 'Humanoid regards you as a friendly acquaintance.' },
      { id: 'expeditious-retreat', name: 'Expeditious Retreat', school: 'Transmutation', note: 'Bonus Action Dash for 10 min.' },
      { id: 'hellish-rebuke', name: 'Hellish Rebuke', school: 'Evocation', note: 'Reaction: scorch attacker for 2d10 Fire.' },
      { id: 'hex', name: 'Hex', school: 'Enchantment', note: '+1d6 Necrotic on every hit + curse stat checks.' },
      { id: 'protection-from-evil', name: 'Protection from Evil and Good', school: 'Abjuration', note: 'Ward vs. planar & undead threats.' },
      { id: 'witch-bolt', name: 'Witch Bolt', school: 'Evocation', note: '2d12 Lightning + ongoing bolt damage.' },
    ],
  },
  wizard: {
    cantrips: [
      { id: 'acid-splash', name: 'Acid Splash', school: 'Evocation', note: '1d6 Acid splash in a 5-ft radius.' },
      { id: 'blade-ward', name: 'Blade Ward', school: 'Abjuration', note: 'Subtract 1d4 from attacks against you.' },
      { id: 'fire-bolt', name: 'Fire Bolt', school: 'Evocation', note: '1d10 Fire attack (120 ft range).' },
      { id: 'light', name: 'Light', school: 'Evocation', note: 'Make an object glow brightly for 1 hour.' },
      { id: 'mage-hand', name: 'Mage Hand', school: 'Conjuration', note: 'Spectral hand manipulates light objects.' },
      { id: 'message', name: 'Message', school: 'Transmutation', note: 'Whisper secretly across 120 ft.' },
      { id: 'mind-sliver', name: 'Mind Sliver', school: 'Enchantment', note: '1d6 Psychic + -1d4 to next saving throw.' },
      { id: 'minor-illusion', name: 'Minor Illusion', school: 'Illusion', note: 'Conjure a brief sound or static image.' },
      { id: 'prestidigitation', name: 'Prestidigitation', school: 'Transmutation', note: 'Minor magical tricks, sparks, or cleaning.' },
      { id: 'ray-of-frost', name: 'Ray of Frost', school: 'Evocation', note: '1d8 Cold + -10 ft target Speed.' },
      { id: 'shocking-grasp', name: 'Shocking Grasp', school: 'Evocation', note: '1d8 Lightning + blocks Opportunity Attacks.' },
      { id: 'toll-the-dead', name: 'Toll the Dead', school: 'Necromancy', note: '1d8 (or 1d12 vs. wounded foes) Necrotic.' },
    ],
    level1: [
      { id: 'burning-hands', name: 'Burning Hands', school: 'Evocation', note: '3d6 Fire in a 15-ft cone.' },
      { id: 'chromatic-orb', name: 'Chromatic Orb', school: 'Evocation', note: '3d8 chosen element (bounces on doubles!).' },
      { id: 'detect-magic', name: 'Detect Magic', school: 'Divination', note: 'Sense magical auras within 30 ft (Ritual).' },
      { id: 'disguise-self', name: 'Disguise Self', school: 'Illusion', note: 'Illusorily alter your clothes and appearance.' },
      { id: 'find-familiar', name: 'Find Familiar', school: 'Conjuration', note: 'Summon a loyal scouting spirit companion (Ritual).' },
      { id: 'fog-cloud', name: 'Fog Cloud', school: 'Conjuration', note: 'Heavily obscure a 20-ft radius sphere.' },
      { id: 'grease', name: 'Grease', school: 'Conjuration', note: 'Slippery 10-ft square knocks foes Prone.' },
      { id: 'ice-knife', name: 'Ice Knife', school: 'Conjuration', note: '1d10 Piercing + 2d6 Cold splash.' },
      { id: 'identify', name: 'Identify', school: 'Divination', note: 'Reveal magic item properties (Ritual).' },
      { id: 'mage-armor', name: 'Mage Armor', school: 'Abjuration', note: 'Base AC becomes 13 + DEX for 8 hours.' },
      { id: 'magic-missile', name: 'Magic Missile', school: 'Evocation', note: '3 auto-hitting darts of Force damage.' },
      { id: 'shield', name: 'Shield', school: 'Abjuration', note: 'Reaction: +5 AC until your next turn.' },
      { id: 'sleep', name: 'Sleep', school: 'Enchantment', note: 'Incapacitate foes in a drowsy spell cloud.' },
      { id: 'thunderwave', name: 'Thunderwave', school: 'Evocation', note: '2d8 Thunder cube + push enemies 10 ft.' },
    ],
  },
};

/**
 * Returns guaranteed Level 1 spells granted automatically by Species / Lineage.
 */
export function getAutomaticSpeciesSpells(species, lineage) {
  const auto = [];
  if (!species) return auto;

  if (species.id === 'aasimar') {
    auto.push({ name: 'Light', type: 'Cantrip', source: 'Aasimar (Light Bearer)' });
  }
  if (species.id === 'elf') {
    if (lineage?.id === 'high-elf') {
      auto.push({
        name: 'Prestidigitation',
        type: 'Cantrip',
        source: 'High Elf (swappable daily for any Wizard cantrip)',
      });
    } else if (lineage?.id === 'wood-elf') {
      auto.push({ name: 'Druidcraft', type: 'Cantrip', source: 'Wood Elf Lineage' });
    } else if (lineage?.id === 'drow') {
      auto.push({ name: 'Dancing Lights', type: 'Cantrip', source: 'Drow Lineage' });
    }
  }
  if (species.id === 'gnome') {
    if (lineage?.id === 'forest-gnome') {
      auto.push({ name: 'Minor Illusion', type: 'Cantrip', source: 'Forest Gnome' });
      auto.push({ name: 'Speak with Animals', type: '1st Level', source: 'Forest Gnome (PB/Long Rest)' });
    } else if (lineage?.id === 'rock-gnome') {
      auto.push({ name: 'Mending', type: 'Cantrip', source: 'Rock Gnome' });
      auto.push({ name: 'Prestidigitation', type: 'Cantrip', source: 'Rock Gnome' });
    }
  }
  if (species.id === 'tiefling') {
    auto.push({ name: 'Thaumaturgy', type: 'Cantrip', source: 'Tiefling (Otherworldly Presence)' });
    if (lineage?.id === 'abyssal') {
      auto.push({ name: 'Poison Spray', type: 'Cantrip', source: 'Abyssal Legacy' });
    } else if (lineage?.id === 'chthonic') {
      auto.push({ name: 'Chill Touch', type: 'Cantrip', source: 'Chthonic Legacy' });
    } else if (lineage?.id === 'infernal') {
      auto.push({ name: 'Fire Bolt', type: 'Cantrip', source: 'Infernal Legacy' });
    }
  }

  return auto;
}
