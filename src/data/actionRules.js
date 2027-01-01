// =============================================================================
// D&D 5e (2024 PHB) Standard Actions, Combat Options & Weapon Mastery Rules
// Used by RulesPopupModal.jsx and TopHudBar / GearSlide / SummarySheet.
// =============================================================================

export const ACTION_RULES = [
  {
    id: 'attack',
    name: 'Attack',
    type: 'Action',
    accent: '#EF4444',
    summary: 'Attack with a weapon or an Unarmed Strike.',
    rules: 'When you take the Attack action, you can make one attack roll with a weapon or an Unarmed Strike (more if you have Extra Attack). You can draw or stow one weapon as part of each attack, and move between attacks.',
  },
  {
    id: 'dash',
    name: 'Dash',
    type: 'Action',
    accent: '#34D399',
    summary: 'Gain extra movement equal to your Speed for this turn.',
    rules: 'You gain extra movement for the current turn equal to your Speed (after applying any modifiers). This effectively doubles the distance you can cover this turn.',
  },
  {
    id: 'disengage',
    name: 'Disengage',
    type: 'Action',
    accent: '#60A5FA',
    summary: 'Move without provoking Opportunity Attacks this turn.',
    rules: "Your movement doesn't provoke Opportunity Attacks for the rest of the current turn.",
  },
  {
    id: 'dodge',
    name: 'Dodge',
    type: 'Action',
    accent: '#E6C67E',
    summary: 'Attackers have Disadvantage; Advantage on DEX saves.',
    rules: 'Until the start of your next turn, any attack roll made against you has Disadvantage if you can see the attacker, and you make Dexterity saving throws with Advantage. Ends if you are Incapacitated or your Speed becomes 0.',
  },
  {
    id: 'help',
    name: 'Help',
    type: 'Action',
    accent: '#A78BFA',
    summary: 'Grant an ally Advantage on an ability check or attack roll.',
    rules: 'Choose one: (1) Assist an ally on an ability check you are proficient in, giving them Advantage; or (2) Distract an enemy within 5 ft so the next ally’s attack against it before your next turn has Advantage.',
  },
  {
    id: 'hide',
    name: 'Hide',
    type: 'Action',
    accent: '#94A3B8',
    summary: 'Make a DC 15 DEX (Stealth) check to become Invisible.',
    rules: 'While Heavily Obscured or behind Three-Quarters/Total Cover and out of sight, make a DC 15 Dexterity (Stealth) check. On a success, you have the Invisible condition until found, making a loud sound, attacking, or casting a spell with a Verbal component.',
  },
  {
    id: 'influence',
    name: 'Influence',
    type: 'Action',
    accent: '#F59E0B',
    summary: 'Urge a monster to do something via CHA or WIS check.',
    rules: 'Attempt to sway a creature using Deception, Intimidation, Performance, Persuasion, or Animal Handling. The DM determines the DC based on the creature’s attitude (Friendly, Indifferent, or Hostile).',
  },
  {
    id: 'magic',
    name: 'Magic',
    type: 'Action',
    accent: '#8B5CF6',
    summary: 'Cast a spell, use a magic item, or use a magical feature.',
    rules: 'Cast a spell with a casting time of an Action, activate a magic item that requires the Magic action, or use a class/species feature that specifies the Magic action.',
  },
  {
    id: 'ready',
    name: 'Ready',
    type: 'Action',
    accent: '#C9A25B',
    summary: 'Prepare an action to trigger using your Reaction.',
    rules: 'Pick a perceivable trigger and an action (or movement). When the trigger occurs before your next turn, you may use your Reaction to act. Readying a spell requires Concentration and consumes the slot if cast.',
  },
  {
    id: 'search',
    name: 'Search',
    type: 'Action',
    accent: '#38BDF8',
    summary: 'Make a WIS check to discern something hidden.',
    rules: 'Make a Wisdom check (Insight, Medicine, Perception, or Survival) to notice hidden creatures, diagnose a wound, track footprints, or read someone’s intentions.',
  },
  {
    id: 'study',
    name: 'Study',
    type: 'Action',
    accent: '#818CF8',
    summary: 'Make an INT check to recall lore or analyze clues.',
    rules: 'Make an Intelligence check (Arcana, History, Investigation, Nature, or Religion) to recall information, uncover illusions, or examine a creature, object, or environment.',
  },
  {
    id: 'utilize',
    name: 'Utilize',
    type: 'Action',
    accent: '#FBBF24',
    summary: 'Use a nonmagical object (lever, lockpicks, rope, trap).',
    rules: 'Interact with a second object on your turn or use an object that requires an action, such as unlocking a door with Thieves’ Tools, applying oil, or pulling a heavy lever.',
  },
  {
    id: 'unarmed-strike',
    name: 'Unarmed Strike',
    type: 'Attack Option',
    accent: '#F87171',
    summary: 'Deal damage, Grapple, or Shove instead of a weapon attack.',
    rules: 'Choose one: (1) Damage — attack roll vs. AC for 1 + STR Bludgeoning; (2) Grapple — target saves STR/DEX (DC 8 + STR + PB) or is Grappled; or (3) Shove — target saves STR/DEX or is pushed 5 ft or knocked Prone.',
  },
  {
    id: 'opportunity-attack',
    name: 'Opportunity Attack',
    type: 'Reaction',
    accent: '#FB7185',
    summary: 'Strike a hostile creature leaving your reach.',
    rules: 'When a visible creature leaves your reach using its action, Bonus Action, Reaction, or movement, use your Reaction to make one melee attack against it with a weapon or an Unarmed Strike.',
  },
];

export const WEAPON_MASTERY_RULES = {
  Cleave: {
    name: 'Cleave',
    type: 'Weapon Mastery',
    accent: '#EF4444',
    summary: 'Hit a second adjacent enemy once per turn.',
    rules: 'If you hit a creature with a melee attack roll using this weapon, you can make a melee attack roll with the weapon against a second creature within 5 feet of the first and within your reach. On a hit, deal weapon damage without adding your ability modifier (unless negative).',
  },
  Graze: {
    name: 'Graze',
    type: 'Weapon Mastery',
    accent: '#F59E0B',
    summary: 'Deal ability modifier damage even on a miss.',
    rules: 'If your attack roll with this weapon misses a creature, you can deal damage to that creature equal to the ability modifier you used to make the attack roll. Same damage type as the weapon.',
  },
  Nick: {
    name: 'Nick',
    type: 'Weapon Mastery',
    accent: '#34D399',
    summary: 'Move your Light off-hand extra attack into the Attack action.',
    rules: 'When you make the extra attack of the Light property, you can make it as part of the Attack action instead of as a Bonus Action (once per turn), freeing up your Bonus Action for spells or class features.',
  },
  Push: {
    name: 'Push',
    type: 'Weapon Mastery',
    accent: '#60A5FA',
    summary: 'Push a Large or smaller target 10 ft away on hit.',
    rules: 'If you hit a creature with this weapon, you can push the creature up to 10 feet straight away from yourself if it is Large or smaller (no saving throw required).',
  },
  Sap: {
    name: 'Sap',
    type: 'Weapon Mastery',
    accent: '#A78BFA',
    summary: 'Target has Disadvantage on its next attack roll.',
    rules: 'If you hit a creature with this weapon, that creature has Disadvantage on its next attack roll before the start of your next turn.',
  },
  Slow: {
    name: 'Slow',
    type: 'Weapon Mastery',
    accent: '#38BDF8',
    summary: 'Reduce target’s Speed by 10 ft until your next turn.',
    rules: 'If you hit a creature with this weapon and deal damage to it, you can reduce its Speed by 10 feet until the start of your next turn (does not stack).',
  },
  Topple: {
    name: 'Topple',
    type: 'Weapon Mastery',
    accent: '#C9A25B',
    summary: 'Target must pass a CON save or fall Prone.',
    rules: 'If you hit a creature with this weapon, you can force it to make a Constitution saving throw (DC 8 + ability mod + PB). On a failed save, the creature has the Prone condition.',
  },
  Vex: {
    name: 'Vex',
    type: 'Weapon Mastery',
    accent: '#FBBF24',
    summary: 'Gain Advantage on your next attack vs. that target.',
    rules: 'If you hit a creature with this weapon and deal damage to it, you have Advantage on your next attack roll against that creature before the end of your next turn.',
  },
};

export function getActionRuleById(id) {
  return ACTION_RULES.find((a) => a.id === id) || null;
}

export function getMasteryRule(name) {
  if (!name) return null;
  return WEAPON_MASTERY_RULES[name] || null;
}
