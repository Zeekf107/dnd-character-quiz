// =============================================================================
// D&D 5e (2024 Rules) Character Creator Data
// Edit DM_CONFIG below to change the recipient email or campaign name.
// Drop custom art files into src/assets/portraits/ matching the portraitKey
// (e.g., src/assets/portraits/species/dwarf.jpg or classes/wizard.png) and Vite
// will pick them up automatically via src/utils/portraitRegistry.js.
// =============================================================================

export const DM_CONFIG = {
  // Dungeon Master email address for mailto: submissions
  dmEmail: 'gonzalo.fiol2@gmail.com',
  campaignTitle: 'New Campaign',
  // Set to 'mailto' (zero-cost default). Structured so you can easily swap to
  // 'formspree' or 'emailjs' in src/utils/submissionHelper.js later.
  submissionMode: 'mailto',
  formspreeEndpoint: '',
};

export const LEVEL_1_CLASS_FEATURE_CLASSES = ['cleric', 'warlock'];

export const DIVINE_ORDERS = [
  {
    id: 'protector',
    name: 'Protector',
    tag: 'MARTIAL',
    accent: '#C9A25B',
    icon: 'Shield',
    summary: 'Trained for war with Martial Weapons and Heavy Armor.',
    description:
      'You have dedicated yourself to standing on the front line as a shield of faith. Protector grants proficiency with Martial Weapons and training with Heavy Armor right at Level 1.',
    traits: [
      { label: 'Weapons', value: 'Proficiency with Martial Weapons' },
      { label: 'Armor', value: 'Training with Heavy Armor' },
      { label: 'Playstyle', value: 'Stalwart frontline defender holding the line' },
    ],
  },
  {
    id: 'thaumaturge',
    name: 'Thaumaturge',
    tag: 'MYSTIC',
    accent: '#A78BFA',
    icon: 'Sparkles',
    summary: 'Extra Cleric cantrip plus stronger Arcana and Religion checks.',
    description:
      'You channel deeper sacred lore and arcane understanding. Thaumaturge grants 1 extra Cleric cantrip and adds your Wisdom modifier (minimum +1) to Intelligence (Arcana) and Intelligence (Religion) checks.',
    traits: [
      { label: 'Spellcasting', value: 'Learn 1 extra Cleric cantrip (4 total at Lv 1)' },
      { label: 'Knowledge Bonus', value: '+WIS mod (min +1) to Arcana & Religion checks' },
      { label: 'Playstyle', value: 'Spell-focused divine scholar and ritual caster' },
    ],
  },
];

export const ELDRITCH_INVOCATIONS = [
  {
    id: 'armor-of-shadows',
    name: 'Armor of Shadows',
    tag: 'DEFENSE',
    accent: '#60A5FA',
    icon: 'Shield',
    summary: 'Cast Mage Armor on yourself at will without spending a spell slot.',
    description:
      'Wreathe yourself in protective arcane force whenever danger threatens. You can cast Mage Armor on yourself at will without expending a spell slot (AC 13 + DEX).',
    traits: [
      { label: 'Effect', value: 'Cast Mage Armor on self at will (no slot)' },
      { label: 'Prerequisite', value: 'None (Level 1 eligible)' },
      { label: 'Playstyle', value: 'Higher reliable AC without light armor' },
    ],
  },
  {
    id: 'eldritch-mind',
    name: 'Eldritch Mind',
    tag: 'FOCUS',
    accent: '#A78BFA',
    icon: 'Eye',
    summary: 'Advantage on Constitution saves to maintain Concentration.',
    description:
      'Your mind is steeled by eldritch discipline. You have Advantage on Constitution saving throws that you make to maintain Concentration on a spell.',
    traits: [
      { label: 'Effect', value: 'Advantage on Concentration saving throws' },
      { label: 'Prerequisite', value: 'None (Level 1 eligible)' },
      { label: 'Playstyle', value: 'Keeps Hex and control spells locked in reliably' },
    ],
  },
  {
    id: 'pact-of-the-blade',
    name: 'Pact of the Blade',
    tag: 'MELEE',
    accent: '#EF4444',
    icon: 'Sword',
    summary: 'Conjure a magic pact weapon and attack using Charisma.',
    description:
      'As a Bonus Action, conjure a Simple or Martial melee weapon (or bond a magic weapon). You are proficient with it, can use Charisma instead of STR/DEX for attack and damage, and can deal Necrotic, Psychic, or Radiant damage.',
    traits: [
      { label: 'Effect', value: 'Bonus Action pact weapon; use CHA for attacks/damage' },
      { label: 'Prerequisite', value: 'None (Level 1 eligible)' },
      { label: 'Playstyle', value: 'Classic spellsword / hexblade-style skirmisher' },
    ],
  },
  {
    id: 'pact-of-the-chain',
    name: 'Pact of the Chain',
    tag: 'FAMILIAR',
    accent: '#34D399',
    icon: 'PawPrint',
    summary: 'Learn Find Familiar with special upgraded forms (Imp, Quasit, etc.).',
    description:
      'You learn Find Familiar and can cast it as a Magic action without a spell slot. Choose from classic beasts or special forms including Imp, Pseudodragon, Quasit, Skeleton, Slaad Tadpole, Sphinx of Wonder, Sprite, or Venomous Snake.',
    traits: [
      { label: 'Effect', value: 'Free Find Familiar with upgraded pact forms' },
      { label: 'Prerequisite', value: 'None (Level 1 eligible)' },
      { label: 'Playstyle', value: 'Scout, spy, and combat companion synergy' },
    ],
  },
  {
    id: 'pact-of-the-tome',
    name: 'Pact of the Tome',
    tag: 'GRIMOIRE',
    accent: '#C9A25B',
    icon: 'BookOpen',
    summary: 'Summon a Book of Shadows granting 3 extra cantrips & 2 rituals.',
    description:
      'Stitch together a Book of Shadows after a Short or Long Rest. Choose 3 cantrips and 2 1st-level Ritual spells from any class spell list — they count as Warlock spells while you hold the book.',
    traits: [
      { label: 'Effect', value: '+3 cantrips & +2 1st-level Ritual spells from any list' },
      { label: 'Prerequisite', value: 'None (Level 1 eligible)' },
      { label: 'Playstyle', value: 'Maximum arcane utility and ritual problem-solving' },
    ],
  },
  {
    id: 'lessons-of-the-first-ones',
    name: 'Lessons of the First Ones',
    tag: 'FEAT',
    accent: '#E8C56E',
    icon: 'Star',
    summary: 'Gain an additional Origin Feat of your choice.',
    description:
      'You have received ancient knowledge from an elder entity of the multiverse, granting you one Origin Feat of your choice (such as Alert, Lucky, Tough, Skilled, or Magic Initiate).',
    traits: [
      { label: 'Effect', value: 'Gain 1 bonus Origin Feat at Level 1' },
      { label: 'Prerequisite', value: 'None (Level 1 eligible)' },
      { label: 'Playstyle', value: 'Flexible customization for any Warlock build' },
    ],
  },
];

export const SLIDE_IDS = {
  INTRO: 'intro',
  PRESENTATION: 'presentation',
  SPECIES: 'species',
  LINEAGE: 'lineage',
  CLASS: 'class',
  CLASS_FEATURE: 'class-feature',
  BACKGROUND: 'background',
  PROFICIENCIES: 'proficiencies',
  STATS: 'stats',
  SPELLS: 'spells',
  GEAR: 'gear',
  SUMMARY: 'summary',
};

export const STEP_META = [
  { id: SLIDE_IDS.INTRO, label: 'Title', short: '00' },
  { id: SLIDE_IDS.PRESENTATION, label: 'Gender', short: '01' },
  { id: SLIDE_IDS.SPECIES, label: 'Species', short: '02' },
  { id: SLIDE_IDS.LINEAGE, label: 'Lineage', short: '03' },
  { id: SLIDE_IDS.CLASS, label: 'Class', short: '04' },
  { id: SLIDE_IDS.BACKGROUND, label: 'Background', short: '05' },
  { id: SLIDE_IDS.PROFICIENCIES, label: 'Proficiencies', short: '06' },
  { id: SLIDE_IDS.STATS, label: 'Stats', short: '07' },
  { id: SLIDE_IDS.SPELLS, label: 'Spells', short: '08' },
  { id: SLIDE_IDS.GEAR, label: 'Gear', short: '09' },
  { id: SLIDE_IDS.SUMMARY, label: 'Summary', short: '10' },
];

export const PRESENTATIONS = [
  {
    id: 'masculine',
    name: 'Masculine ♂',
    symbol: '♂',
    tag: '♂ HE / HIM',
    accent: '#C9A25B',
    icon: 'Sword',
    portraitKey: 'presentation/masculine',
    summary: 'Bold bearing, strong silhouette, and classic heroic presence.',
    description:
      'Your character presents with a masculine silhouette, voice, or demeanor. Whether a stoic vanguard knight, a dashing bard, or a rugged wilderness tracker, this choice shapes only your flavor and how the world introduces your legend.',
    traits: [
      { label: 'Symbol & Pronouns', value: '♂  He / Him' },
      { label: 'Rules Impact', value: 'Purely narrative — zero mechanical restriction' },
      { label: 'Portrait Set', value: 'Uses masculine species portraits across all slides' },
    ],
  },
  {
    id: 'feminine',
    name: 'Feminine ♀',
    symbol: '♀',
    tag: '♀ SHE / HER',
    accent: '#8B5CF6',
    icon: 'Sparkles',
    portraitKey: 'presentation/feminine',
    summary: 'Graceful poise, striking presence, and arcane or martial elegance.',
    description:
      'Your character presents with a feminine silhouette, voice, or demeanor. From iron-willed paladins to enigmatic star druids, your presence commands the room and leaves an unforgettable mark on every chronicle.',
    traits: [
      { label: 'Symbol & Pronouns', value: '♀  She / Her' },
      { label: 'Rules Impact', value: 'Purely narrative — zero mechanical restriction' },
      { label: 'Portrait Set', value: 'Uses feminine species portraits across all slides' },
    ],
  },
];

export const SPECIES = [
  {
    id: 'aasimar',
    name: 'Aasimar',
    tag: 'CELESTIAL',
    size: 'Medium or Small',
    speed: '30 ft',
    icon: 'Sun',
    accent: '#E8C56E',
    portraitKey: 'species/aasimar',
    summary: 'Mortals carrying a spark of the Upper Planes and divine destiny.',
    description:
      'Aasimar bear within their souls the light of the heavens. Marked by luminous eyes, metallic freckles, or a faint halo shimmer, they balance ordinary mortal ambition with an otherworldly duty—whether radiant protector or shadowed avenger.',
    traits: [
      { label: 'Celestial Resistance', value: 'Resistance to Necrotic and Radiant damage' },
      { label: 'Darkvision', value: 'See in dim light and darkness up to 60 ft' },
      { label: 'Healing Hands', value: 'Magic action: heal d4s equal to Proficiency Bonus (1/Long Rest)' },
      { label: 'Light Bearer', value: 'You know the Light cantrip (Charisma)' },
      { label: 'Celestial Revelation (Lv 3)', value: 'Bonus Action transformation with chosen legacy' },
    ],
    lineagePrompt: 'Choose the Celestial Revelation that awakens within you at 3rd level.',
    lineages: [
      {
        id: 'heavenly-wings',
        name: 'Heavenly Wings',
        tag: 'FLIGHT',
        icon: 'Feather',
        accent: '#E8C56E',
        summary: 'Sprout luminous spectral wings and take command of the skies.',
        description:
          'Spectral wings unfurl from your shoulders for 1 minute, granting a Fly Speed equal to your walking Speed and letting you add your Proficiency Bonus as extra Radiant damage once per turn.',
        traits: [
          { label: 'Mobility', value: 'Fly Speed equal to Speed (30 ft) for 1 minute' },
          { label: 'Bonus Damage', value: '+PB Radiant damage once on each of your turns' },
          { label: 'Vibe', value: 'Valkyrie vanguard, radiant herald, angelic scout' },
        ],
      },
      {
        id: 'inner-radiance',
        name: 'Inner Radiance',
        tag: 'AURA',
        icon: 'Sun',
        accent: '#F59E0B',
        summary: 'Blaze like a living beacon, scorching foes who dare stand close.',
        description:
          'Searing light pours from your eyes and mouth for 1 minute, shedding bright light in a 10-ft radius. At the end of each turn, nearby creatures take Radiant damage equal to your Proficiency Bonus.',
        traits: [
          { label: 'Aura', value: '10 ft Bright Light + automatic Radiant damage each turn' },
          { label: 'Bonus Damage', value: '+PB Radiant damage once on each of your turns' },
          { label: 'Vibe', value: 'Solar zealot, frontline beacon, purifying champion' },
        ],
      },
      {
        id: 'necrotic-shroud',
        name: 'Necrotic Shroud',
        tag: 'FEAR',
        icon: 'Skull',
        accent: '#8B5CF6',
        summary: 'Unleash ghostly flightless wings and dread shadows from within.',
        description:
          'Your eyes turn into pools of darkness as dark wings erupt behind you. Non-allied creatures within 10 ft must succeed on a Charisma save or become Frightened of you until your next turn.',
        traits: [
          { label: 'Control', value: 'AoE Frightened pulse on activation (CHA save)' },
          { label: 'Bonus Damage', value: '+PB Necrotic damage once on each of your turns' },
          { label: 'Vibe', value: 'Fallen angel, grim inquisitor, twilight avenger' },
        ],
      },
    ],
  },
  {
    id: 'dragonborn',
    name: 'Dragonborn',
    tag: 'DRACONIC',
    size: 'Medium',
    speed: '30 ft',
    icon: 'Flame',
    accent: '#D99B3D',
    portraitKey: 'species/dragonborn',
    summary: 'Proud draconic warriors armed with elemental breath and wings.',
    description:
      'Born of ancient draconic bloodlines, Dragonborn walk with unmistakable dignity, ridged scales, and elemental fury. In the 2024 rules, Dragonborn breathe devastating energy in a Cone or Line—and gain temporary spectral flight at 5th level.',
    traits: [
      { label: 'Draconic Ancestry', value: 'Choose a dragon lineage determining element & resistance' },
      { label: 'Breath Weapon', value: 'Replace an Attack: 15-ft Cone or 30-ft Line (1d10 scaling)' },
      { label: 'Damage Resistance', value: 'Permanent resistance to your ancestry element' },
      { label: 'Darkvision', value: '60 ft' },
      { label: 'Draconic Flight (Lv 5)', value: 'Bonus Action: sprout wings for 10 min (1/Long Rest)' },
    ],
    lineagePrompt: 'Select your Draconic Ancestry to determine your breath weapon and resistance.',
    lineages: [
      {
        id: 'chromatic-red-gold-brass',
        name: 'Gold / Red / Brass',
        tag: 'FIRE',
        icon: 'Flame',
        accent: '#F97316',
        summary: 'Scales forged in ember and flame; Fire breath & resistance.',
        description:
          'You carry the fiery lineage of Gold, Red, or Brass dragons. Your breath weapon erupts as scorching flame, and you shrug off extreme heat and magical fires with ease.',
        traits: [
          { label: 'Damage Type', value: 'Fire (Breath Weapon & Resistance)' },
          { label: 'Ancestry Options', value: 'Gold (noble), Red (fierce), or Brass (talkative)' },
          { label: 'Best Feel', value: 'Iconic elemental vanguard or blazing sorcerer' },
        ],
      },
      {
        id: 'bronze-blue',
        name: 'Bronze / Blue',
        tag: 'LIGHTNING',
        icon: 'Zap',
        accent: '#38BDF8',
        summary: 'Crackling storm-born scales; Lightning breath & resistance.',
        description:
          'Tempests run through your veins. Whether descended from honorable Bronze coast-guardians or imperious Blue desert lords, your roar breaks like thunder.',
        traits: [
          { label: 'Damage Type', value: 'Lightning (Breath Weapon & Resistance)' },
          { label: 'Ancestry Options', value: 'Bronze (coastal sentinel) or Blue (desert sovereign)' },
          { label: 'Best Feel', value: 'Arcane knight, tempest striker, daring swashbuckler' },
        ],
      },
      {
        id: 'silver-white',
        name: 'Silver / White',
        tag: 'COLD',
        icon: 'Snowflake',
        accent: '#93C5FD',
        summary: 'Frost-rimmed majesty; Cold breath & resistance.',
        description:
          'Your scales gleam like sunlit ice or blizzard steel. Your breath weapon freezes foes in their tracks, while winter winds barely chill your hide.',
        traits: [
          { label: 'Damage Type', value: 'Cold (Breath Weapon & Resistance)' },
          { label: 'Ancestry Options', value: 'Silver (chivalric) or White (primal hunter)' },
          { label: 'Best Feel', value: 'Frost paladin, northern ranger, stoic monk' },
        ],
      },
      {
        id: 'black-copper',
        name: 'Black / Copper',
        tag: 'ACID',
        icon: 'Droplets',
        accent: '#4ADE80',
        summary: 'Caustic wit and corrosive power; Acid breath & resistance.',
        description:
          'From shadowy marsh-bound Black dragons to mischievous Copper storytellers, your lineage yields armor-melting Acid and a razor-sharp survival instinct.',
        traits: [
          { label: 'Damage Type', value: 'Acid (Breath Weapon & Resistance)' },
          { label: 'Ancestry Options', value: 'Black (cunning) or Copper (clever)' },
          { label: 'Best Feel', value: 'Trickster bard, swamp druid, ruthless rogue' },
        ],
      },
      {
        id: 'green',
        name: 'Green Dragon',
        tag: 'POISON',
        icon: 'FlaskConical',
        accent: '#22C55E',
        summary: 'Emerald schemer exhaling toxic mist; Poison breath & resistance.',
        description:
          'Shimmering emerald scales betray a lineage of deep-forest tacticians and silver-tongued diplomats. Your breath clouds the air with stinging venom.',
        traits: [
          { label: 'Damage Type', value: 'Poison (Breath Weapon & Resistance)' },
          { label: 'Ancestry Options', value: 'Green (ancient forest schemer)' },
          { label: 'Best Feel', value: 'Enchanter, assassin, cunning diplomat' },
        ],
      },
    ],
  },
  {
    id: 'dwarf',
    name: 'Dwarf',
    tag: 'STONEBORN',
    size: 'Medium',
    speed: '30 ft',
    icon: 'Hammer',
    accent: '#C98A5B',
    portraitKey: 'species/dwarf',
    summary: 'Unbreakable smiths and tunnel-wardens with tremorsense and grit.',
    description:
      'Carved by mountain hardship and tempered at the forge, Dwarves stand resolute against poison, darkness, and siege. In 2024, Dwarves have unified traits—including 120-foot Darkvision, extra Hit Points every level, and magical Stonecunning Tremorsense.',
    traits: [
      { label: 'Darkvision', value: 'Superior 120 ft darkvision' },
      { label: 'Dwarven Resilience', value: 'Poison resistance + Advantage on Poisoned saves' },
      { label: 'Dwarven Toughness', value: '+1 maximum Hit Point at every single level' },
      { label: 'Stonecunning', value: 'Bonus Action: Tremorsense 60 ft on stone (PB/Long Rest)' },
    ],
    lineages: [],
  },
  {
    id: 'elf',
    name: 'Elf',
    tag: 'FEYBLOOD',
    size: 'Medium',
    speed: '30 ft',
    icon: 'Sparkles',
    accent: '#A78BFA',
    portraitKey: 'species/elf',
    summary: 'Graceful, long-lived wanderers gifted with Fey magic and Trance.',
    description:
      'Shaped by the wonder of the Feywild, Elves perceive magic, memory, and beauty with sharpened senses. They never sleep—entering a meditative 4-hour Trance instead—and inherit potent spellcasting from their chosen Elven Lineage.',
    traits: [
      { label: 'Darkvision', value: '60 ft (upgraded to 120 ft for Drow)' },
      { label: 'Fey Ancestry', value: 'Advantage on saves to avoid or end Charmed' },
      { label: 'Keen Senses', value: 'Proficiency in Insight, Perception, or Survival' },
      { label: 'Trance', value: 'Finish a Long Rest in just 4 hours of meditation' },
    ],
    lineagePrompt: 'Choose your Elven Lineage to unlock innate cantrips and leveled spells.',
    lineages: [
      {
        id: 'high-elf',
        name: 'High Elf',
        tag: 'ARCANE',
        icon: 'BookOpen',
        accent: '#60A5FA',
        summary: 'Scholars of starlight who reshape their cantrip each dawn.',
        description:
          'Steeped in high magic and crystalline libraries, High Elves master Prestidigitation (swappable for any Wizard cantrip after a Long Rest), Detect Magic, and Misty Step.',
        traits: [
          { label: 'Cantrip (Lv 1)', value: 'Prestidigitation (swap to any Wizard cantrip daily)' },
          { label: 'Lv 3 & Lv 5 Spells', value: 'Detect Magic (Lv 3), Misty Step (Lv 5)' },
          { label: 'Vibe', value: 'Arcane prodigy, noble duelist, celestial strategist' },
        ],
      },
      {
        id: 'wood-elf',
        name: 'Wood Elf',
        tag: 'SWIFT',
        icon: 'Trees',
        accent: '#4ADE80',
        summary: 'Fleet guardians of ancient groves with 35 ft speed.',
        description:
          'Swift as wind through the canopy, Wood Elves move faster than most mortals and weave primal magic effortlessly—calling upon Druidcraft, Longstrider, and Pass without Trace.',
        traits: [
          { label: 'Speed', value: 'Increased base Speed to 35 ft' },
          { label: 'Lv 1 / 3 / 5 Spells', value: 'Druidcraft, Longstrider, Pass without Trace' },
          { label: 'Vibe', value: 'Silent sniper, primal warden, shadow runner' },
        ],
      },
      {
        id: 'drow',
        name: 'Drow',
        tag: 'UMBRAL',
        icon: 'Moon',
        accent: '#8B5CF6',
        summary: 'Subterranean mystics with 120 ft Darkvision and starless magic.',
        description:
          'Raised beneath glowing fungi and cavern vaults, Drow see twice as far in pitch darkness and command Dancing Lights, Faerie Fire, and Darkness.',
        traits: [
          { label: 'Darkvision', value: 'Expanded to 120 ft' },
          { label: 'Lv 1 / 3 / 5 Spells', value: 'Dancing Lights, Faerie Fire, Darkness' },
          { label: 'Vibe', value: 'Twilight assassin, gloom warlock, defiant exile' },
        ],
      },
    ],
  },
  {
    id: 'gnome',
    name: 'Gnome',
    tag: 'INVENTIVE',
    size: 'Small',
    speed: '30 ft',
    icon: 'Wrench',
    accent: '#34D399',
    portraitKey: 'species/gnome',
    summary: 'Clever fey-touched tinkerers with ironclad mental defenses.',
    description:
      'Small in stature yet overflowing with curiosity, Gnomes shrug off hostile spells aimed at their minds thanks to Gnomish Cunning. Whether whispering to forest beasts or assembling clockwork wonders, they bring spark to every party.',
    traits: [
      { label: 'Darkvision', value: '60 ft' },
      { label: 'Gnomish Cunning', value: 'Advantage on INT, WIS, and CHA saving throws!' },
      { label: 'Gnomish Lineage', value: 'Choose Forest (nature illusions) or Rock (clockwork gadgets)' },
    ],
    lineagePrompt: 'Select your Gnomish Lineage.',
    lineages: [
      {
        id: 'forest-gnome',
        name: 'Forest Gnome',
        tag: 'WHIMSY',
        icon: 'Trees',
        accent: '#34D399',
        summary: 'Speak directly with animals and weave playful illusions.',
        description:
          'At home among mossy roots and twinkling fireflies, Forest Gnomes know Minor Illusion and always have Speak with Animals prepared (with free casts equal to PB per Long Rest).',
        traits: [
          { label: 'Cantrip', value: 'Minor Illusion' },
          { label: 'Spell', value: 'Speak with Animals (PB free casts / Long Rest)' },
          { label: 'Vibe', value: 'Beast-friend scout, trickster druid, fey bard' },
        ],
      },
      {
        id: 'rock-gnome',
        name: 'Rock Gnome',
        tag: 'ARTISAN',
        icon: 'Cog',
        accent: '#F59E0B',
        summary: 'Craft tiny working clockwork devices with Mending & Prestidigitation.',
        description:
          'Masters of gears, lenses, and alchemy, Rock Gnomes know Mending and Prestidigitation and can assemble tiny wind-up clockwork gadgets that produce sparks, light, or sound.',
        traits: [
          { label: 'Cantrips', value: 'Mending and Prestidigitation' },
          { label: 'Clockwork Devices', value: 'Build up to 3 tiny magical gadgets on demand' },
          { label: 'Vibe', value: 'Arcane engineer, curious wizard, gadgeteer rogue' },
        ],
      },
    ],
  },
  {
    id: 'goliath',
    name: 'Goliath',
    tag: 'GIANTKIN',
    size: 'Medium',
    speed: '35 ft',
    icon: 'Mountain',
    accent: '#94A3B8',
    portraitKey: 'species/goliath',
    summary: 'Towering champions channeling the elemental might of giants.',
    description:
      'Standing 7 to 8 feet tall, Goliaths carry the unmistakable legacy of the ancient giants. They stride faster than most mortals, lift colossal loads, awaken a giant ancestry boon, and can literally grow to Large size at 5th level.',
    traits: [
      { label: 'Speed', value: '35 ft base walking Speed' },
      { label: 'Powerful Build', value: 'Count as one size larger for carrying; Advantage vs Grappled' },
      { label: 'Large Form (Lv 5)', value: 'Bonus Action: become Large for 10 min (Advantage on STR)' },
      { label: 'Giant Ancestry', value: 'PB/Long Rest supernatural giant boon' },
    ],
    lineagePrompt: 'Choose the Giant Ancestry echoing through your blood.',
    lineages: [
      {
        id: 'cloud-giant',
        name: "Cloud's Jaunt",
        tag: 'TELEPORT',
        icon: 'Cloud',
        accent: '#E2E8F0',
        summary: 'Step through mist with a 30-ft Bonus Action teleport.',
        description: 'As a Bonus Action, magically teleport up to 30 feet to an unoccupied space you can see.',
        traits: [
          { label: 'Boon', value: '30 ft Bonus Action teleport (PB / Long Rest)' },
          { label: 'Best For', value: 'Mobile strikers, paladins, tactical positioning' },
        ],
      },
      {
        id: 'fire-giant',
        name: "Fire's Burn",
        tag: 'SEARING',
        icon: 'Flame',
        accent: '#F97316',
        summary: 'Add 1d10 Fire damage to your weapon or unarmed strikes.',
        description: 'When you hit a target with an attack roll and deal damage, ignite it for an extra 1d10 Fire damage.',
        traits: [
          { label: 'Boon', value: '+1d10 Fire damage on hit (PB / Long Rest)' },
          { label: 'Best For', value: 'Burst damage fighters, zealots, smiths' },
        ],
      },
      {
        id: 'frost-giant',
        name: "Frost's Chill",
        tag: 'SLOW',
        icon: 'Snowflake',
        accent: '#38BDF8',
        summary: 'Add 1d6 Cold damage and reduce target Speed by 10 ft.',
        description: 'Your strike bites like winter wind, dealing an extra 1d6 Cold damage and slowing your target until your next turn.',
        traits: [
          { label: 'Boon', value: '+1d6 Cold damage & -10 ft Speed (PB / Long Rest)' },
          { label: 'Best For', value: 'Battlefield controllers, frost wardens' },
        ],
      },
      {
        id: 'hill-giant',
        name: "Hill's Tumble",
        tag: 'KNOCKDOWN',
        icon: 'Mountain',
        accent: '#A16207',
        summary: 'Knock Large or smaller foes Prone on hit—no save!',
        description: 'When you hit a Large or smaller creature with an attack, slam them straight to the ground with the Prone condition.',
        traits: [
          { label: 'Boon', value: 'Automatic Prone on hit (PB / Long Rest)' },
          { label: 'Best For', value: 'Melee bruisers setting up Advantage for allies' },
        ],
      },
      {
        id: 'stone-giant',
        name: "Stone's Endurance",
        tag: 'TANK',
        icon: 'Shield',
        accent: '#94A3B8',
        summary: 'Use your Reaction to shrug off 1d12 + CON damage.',
        description: 'When you take damage, roll 1d12 + Constitution modifier and reduce the incoming blow accordingly.',
        traits: [
          { label: 'Boon', value: 'Reaction: reduce damage by 1d12 + CON (PB / Long Rest)' },
          { label: 'Best For', value: 'Frontline tanks, casters holding Concentration' },
        ],
      },
      {
        id: 'storm-giant',
        name: "Storm's Thunder",
        tag: 'RETRIBUTION',
        icon: 'Zap',
        accent: '#8B5CF6',
        summary: 'Counterattack foes within 60 ft with 1d8 Thunder damage.',
        description: 'When a creature within 60 ft damages you, strike back as a Reaction with a booming clap of 1d8 Thunder damage.',
        traits: [
          { label: 'Boon', value: 'Reaction: 1d8 Thunder retaliation (PB / Long Rest)' },
          { label: 'Best For', value: 'Aggro defenders, storm-themed heroes' },
        ],
      },
    ],
  },
  {
    id: 'halfling',
    name: 'Halfling',
    tag: 'FORTUNATE',
    size: 'Small',
    speed: '30 ft',
    icon: 'Clover',
    accent: '#4ADE80',
    portraitKey: 'species/halfling',
    summary: 'Plucky, lucky adventurers who reroll natural 1s with a grin.',
    description:
      'Wherever fate threatens to go wrong, Halflings seem to find the one lucky bounce that turns disaster into triumph. Small, fearless against dread, and nimble through crowds, they thrive as daring rogues, warmhearted clerics, and bold wanderers.',
    traits: [
      { label: 'Luck', value: 'Reroll any natural 1 on a d20 Test!' },
      { label: 'Brave', value: 'Advantage on saves to avoid or end Frightened' },
      { label: 'Halfling Nimbleness', value: 'Move freely through spaces of larger creatures' },
      { label: 'Naturally Stealthy', value: 'Take the Hide action even when obscured by a larger ally' },
    ],
    lineages: [],
  },
  {
    id: 'human',
    name: 'Human',
    tag: 'VERSATILE',
    size: 'Medium or Small',
    speed: '30 ft',
    icon: 'Star',
    accent: '#C9A25B',
    portraitKey: 'species/human',
    summary: 'Driven, adaptable heroes who start with a bonus Origin Feat.',
    description:
      'Short-lived compared to elves or dwarves, Humans burn bright with ambition and adaptability. In 2024, they shine brighter than ever: refreshing Heroic Inspiration every Long Rest, claiming an extra Skill, and starting with a SECOND Origin Feat at Level 1.',
    traits: [
      { label: 'Resourceful', value: 'Gain Heroic Inspiration after every Long Rest' },
      { label: 'Skillful', value: 'Proficiency in 1 extra Skill of your choice' },
      { label: 'Versatile', value: 'Gain 1 extra Origin Feat at Level 1!' },
    ],
    lineages: [],
  },
  {
    id: 'orc',
    name: 'Orc',
    tag: 'UNYIELDING',
    size: 'Medium',
    speed: '30 ft',
    icon: 'Shield',
    accent: '#65A30D',
    portraitKey: 'species/orc',
    summary: 'Fierce, steadfast champions built to charge in and refuse to fall.',
    description:
      'In the 2024 Player’s Handbook, Orcs are honorable, resilient trailblazers gifted with staggering stamina. They sprint across the battlefield with Adrenaline Rush, pierce pitch darkness to 120 feet, and stand back up at 1 HP when death comes calling.',
    traits: [
      { label: 'Adrenaline Rush', value: 'Bonus Action Dash + gain Temp HP equal to PB (PB/Short Rest)' },
      { label: 'Darkvision', value: 'Superior 120 ft darkvision' },
      { label: 'Relentless Endurance', value: 'Drop to 1 HP instead of 0 HP (1/Long Rest)' },
    ],
    lineages: [],
  },
  {
    id: 'tiefling',
    name: 'Tiefling',
    tag: 'FIENDISH',
    size: 'Medium or Small',
    speed: '30 ft',
    icon: 'Flame',
    accent: '#E11D48',
    portraitKey: 'species/tiefling',
    summary: 'Charismatic heirs of lower-plane legacies, horns, and innate magic.',
    description:
      'Bound by ancestry to the Abyss, Hades, or the Nine Hells, Tieflings forge their own destiny beneath the gaze of skeptical kingdoms. With curved horns, expressive eyes, and unmistakable aura, they wield innate elemental resistance and escalating fiendish spells.',
    traits: [
      { label: 'Darkvision', value: '60 ft' },
      { label: 'Otherworldly Presence', value: 'You know the Thaumaturgy cantrip' },
      { label: 'Fiendish Legacy', value: 'Choose Abyssal, Chthonic, or Infernal magic & resistance' },
    ],
    lineagePrompt: 'Choose the Fiendish Legacy etched into your bloodline.',
    lineages: [
      {
        id: 'abyssal',
        name: 'Abyssal',
        tag: 'POISON',
        icon: 'FlaskConical',
        accent: '#22C55E',
        summary: 'Chaotic Abyssal vigor: Poison resistance & venomous spells.',
        description: 'Channel raw planar chaos with Poison resistance, Poison Spray, Ray of Sickness, and Hold Person.',
        traits: [
          { label: 'Resistance', value: 'Poison damage' },
          { label: 'Lv 1 / 3 / 5 Spells', value: 'Poison Spray, Ray of Sickness, Hold Person' },
          { label: 'Vibe', value: 'Wild-hearted rebel, plague-breaker, chaotic mage' },
        ],
      },
      {
        id: 'chthonic',
        name: 'Chthonic',
        tag: 'NECROTIC',
        icon: 'Skull',
        accent: '#8B5CF6',
        summary: 'Shadowed Hades heritage: Necrotic resistance & soul magic.',
        description: 'Touched by the gloom of the underworld, gaining Necrotic resistance, Chill Touch, False Life, and Ray of Enfeeblement.',
        traits: [
          { label: 'Resistance', value: 'Necrotic damage' },
          { label: 'Lv 1 / 3 / 5 Spells', value: 'Chill Touch, False Life, Ray of Enfeeblement' },
          { label: 'Vibe', value: 'Soul-guide, grim warlock, silent nightblade' },
        ],
      },
      {
        id: 'infernal',
        name: 'Infernal',
        tag: 'FIRE',
        icon: 'Flame',
        accent: '#F43F5E',
        summary: 'Regal Nine Hells lineage: Fire resistance & hellfire spells.',
        description: 'Command disciplined flames from the Nine Hells with Fire resistance, Fire Bolt, Hellish Rebuke, and Darkness.',
        traits: [
          { label: 'Resistance', value: 'Fire damage' },
          { label: 'Lv 1 / 3 / 5 Spells', value: 'Fire Bolt, Hellish Rebuke, Darkness' },
          { label: 'Vibe', value: 'Sharp-tongued tactician, hellfire knight, fiery bard' },
        ],
      },
    ],
  },
];

export const CLASSES = [
  {
    id: 'barbarian',
    name: 'Barbarian',
    tag: 'BRUISER',
    primaryStat: 'STR',
    role: 'Frontline Vanguard / Striker',
    hitDie: 'd12',
    icon: 'Axe',
    accent: '#EF4444',
    portraitKey: 'classes/barbarian',
    summary: 'Unstoppable fury, massive health pool, and primal Weapon Mastery.',
    description:
      'Channel primal Rage to halve incoming physical blows, boost every heavy weapon strike, and dominate the front line. In 2024, Rage lasts longer, fuels out-of-combat Primal Knowledge skill checks, and pairs with Brutal Strike.',
    traits: [
      { label: 'Primary Stat', value: 'Strength (backed by Constitution)' },
      { label: 'Hit Die', value: 'd12 (Highest HP in the game)' },
      { label: 'Playstyle Feel', value: 'Charge in fearlessly, soak damage, shatter defenses' },
    ],
    subclasses: [
      {
        id: 'berserker',
        name: 'Path of the Berserker',
        tag: 'FURY',
        icon: 'Flame',
        accent: '#EF4444',
        summary: 'Relentless pure-damage juggernaut fueled by Frenzy.',
        description: 'Unleash Reckless Attacks loaded with extra d6 Frenzy damage and shrug off Charmed/Frightened effects while raging.',
        traits: [
          { label: 'Core Hook', value: 'Frenzy adds bonus d6 damage to Reckless Attacks' },
          { label: 'Mindless Rage', value: 'Immunity to Charmed & Frightened while raging' },
        ],
      },
      {
        id: 'wild-heart',
        name: 'Path of the Wild Heart',
        tag: 'PRIMAL',
        icon: 'PawPrint',
        accent: '#22C55E',
        summary: 'Call upon Bear, Eagle, or Wolf animal spirits each Rage.',
        description: 'Adapt dynamically every time you rage—Bear resists nearly all damage, Eagle dashes wildly, Wolf grants pack Advantage to allies.',
        traits: [
          { label: 'Core Hook', value: 'Swap between Bear, Eagle, or Wolf aspect per Rage' },
          { label: 'Flavor', value: 'Speak with Animals & Beast Sense as rituals' },
        ],
      },
      {
        id: 'world-tree',
        name: 'Path of the World Tree',
        tag: 'GUARDIAN',
        icon: 'Trees',
        accent: '#10B981',
        summary: 'Protective root-warden granting Temp HP and teleport pulls.',
        description: 'Tap into the cosmic tree Yggdrasil to shield nearby allies with Vitality every turn, extend reach with spectral branches, and pull enemies into position.',
        traits: [
          { label: 'Core Hook', value: 'Recurring Temp HP to allies + 10-ft bonus melee reach' },
          { label: 'Control', value: 'Pull enemies with Branches of the Tree (Lv 6)' },
        ],
      },
      {
        id: 'zealot',
        name: 'Path of the Zealot',
        tag: 'DIVINE',
        icon: 'Sun',
        accent: '#F59E0B',
        summary: 'Radiant or necrotic fanatic who heals mid-battle.',
        description: 'An avatar of sacred fury dealing bonus divine damage once per turn and carrying a pool of healing dice to keep fighting past the brink.',
        traits: [
          { label: 'Core Hook', value: 'Divine Fury bonus Radiant/Necrotic damage each turn' },
          { label: 'Sustain', value: 'Warrior of the Gods self-healing d12 pool' },
        ],
      },
    ],
  },
  {
    id: 'bard',
    name: 'Bard',
    tag: 'SUPPORT',
    primaryStat: 'CHA',
    role: 'Master Support / Control / Face',
    hitDie: 'd8',
    icon: 'Music',
    accent: '#EC4899',
    portraitKey: 'classes/bard',
    summary: 'Inspiring virtuoso bending combat and diplomacy through magic.',
    description:
      'Every note, flourish, and sharp quip weaves arcane reality. Bards lift allies with Bardic Inspiration dice, unlock Jack of All Trades across every skill check, and cast from any spell tradition at high levels.',
    traits: [
      { label: 'Primary Stat', value: 'Charisma (backed by Dexterity)' },
      { label: 'Hit Die', value: 'd8' },
      { label: 'Playstyle Feel', value: 'Versatile maestro: buff allies, control foes, own social scenes' },
    ],
    subclasses: [
      {
        id: 'dance',
        name: 'College of Dance',
        tag: 'AGILE',
        icon: 'Feather',
        accent: '#F472B6',
        summary: 'Unarmored acrobatic striker weaving unarmed blows with Inspiration.',
        description: 'Turn combat into breathtaking choreography—add CHA to AC, weave graceful unarmed kicks when inspiring allies, and lift party initiative.',
        traits: [
          { label: 'Core Hook', value: 'Unarmored Defense (DEX + CHA) & Agile Strikes' },
          { label: 'Party Boon', value: 'Inspiring Movement lets allies reposition as Reactions' },
        ],
      },
      {
        id: 'glamour',
        name: 'College of Glamour',
        tag: 'FEY',
        icon: 'Sparkles',
        accent: '#C084FC',
        summary: 'Fey-touched enchantress dazzling crowds and commanding space.',
        description: 'Drape allies in Fey Temp HP while whisking them across the battlefield, and bend enemies with effortless Charm magic.',
        traits: [
          { label: 'Core Hook', value: 'Mantle of Inspiration grants Temp HP + free movement' },
          { label: 'Control', value: 'Beguiling Magic triggers free Charmed/Frightened saves' },
        ],
      },
      {
        id: 'lore',
        name: 'College of Lore',
        tag: 'SCHOLAR',
        icon: 'BookOpen',
        accent: '#60A5FA',
        summary: 'Skill-hoarding archivist sabotaging enemy rolls with Cutting Words.',
        description: 'The ultimate spellcasting generalist: pick up 3 extra skills, shrink enemy attacks/damage with sharp wit, and steal spells early.',
        traits: [
          { label: 'Core Hook', value: 'Cutting Words subtracts Inspiration die from enemy rolls' },
          { label: 'Versatility', value: 'Magical Discoveries unlocks extra spells at Lv 6' },
        ],
      },
      {
        id: 'valor',
        name: 'College of Valor',
        tag: 'MARTIAL',
        icon: 'Shield',
        accent: '#C9A25B',
        summary: 'Armored battle-skald blending steel, shields, and war-hymns.',
        description: 'Lead from the thick of combat in medium armor and shield, boosting ally AC/damage with Combat Inspiration and weaving cantrips into Extra Attack.',
        traits: [
          { label: 'Core Hook', value: 'Medium Armor, Shields, Martial Weapons + Extra Attack' },
          { label: 'Spell-Steel', value: 'Replace one attack with a cantrip at Lv 6' },
        ],
      },
    ],
  },
  {
    id: 'cleric',
    name: 'Cleric',
    tag: 'DIVINE',
    primaryStat: 'WIS',
    role: 'Healer / Protector / Radiant Caster',
    hitDie: 'd8',
    icon: 'Sun',
    accent: '#FACC15',
    portraitKey: 'classes/cleric',
    summary: 'Armored conduit of divine miracles, healing, and blazing wrath.',
    description:
      'Far from fragile heal-bots, 2024 Clerics choose a Divine Order (heavy armor Protector or spell-focused Thaumaturge), unleash Channel Divinity bursts, and anchor the party through crises with Spirit Guardians and timely heals.',
    traits: [
      { label: 'Primary Stat', value: 'Wisdom (backed by Constitution)' },
      { label: 'Hit Die', value: 'd8' },
      { label: 'Playstyle Feel', value: 'Resilient miracle-worker shifting effortlessly between support & smiting' },
    ],
    subclasses: [
      {
        id: 'life',
        name: 'Life Domain',
        tag: 'HEALER',
        icon: 'Heart',
        accent: '#4ADE80',
        summary: 'Unmatched restorative power keeping the entire party upright.',
        description: 'Every healing spell surges with bonus vitality, and Preserve Life pulls battered companions back from the brink in a single pulse.',
        traits: [
          { label: 'Core Hook', value: 'Disciple of Life supercharges every healing spell' },
          { label: 'Channel Divinity', value: 'Preserve Life distributes massive emergency HP' },
        ],
      },
      {
        id: 'light',
        name: 'Light Domain',
        tag: 'BLASTER',
        icon: 'Sun',
        accent: '#F59E0B',
        summary: 'Solar artillery armed with Fireball and dazzling Warding Flare.',
        description: 'Blaze through undead and darkness with Radiance of the Dawn, impose Disadvantage on attackers, and add iconic fire spells to your list.',
        traits: [
          { label: 'Core Hook', value: 'Warding Flare protects allies with blinding flashes' },
          { label: 'Offense', value: 'Fireball & Burning Hands baked into your domain' },
        ],
      },
      {
        id: 'trickery',
        name: 'Trickery Domain',
        tag: 'ILLUSION',
        icon: 'Eye',
        accent: '#A855F7',
        summary: 'Mischievous illusionist casting spells through a spectral double.',
        description: 'Grant Advantage on Stealth, conjure a movable illusory duplicate to teleport and cast from safely, and confound foes relentlessly.',
        traits: [
          { label: 'Core Hook', value: 'Invoke Duplicity creates a teleporting spell-clone' },
          { label: 'Utility', value: 'Blessing of the Trickster boosts party Stealth' },
        ],
      },
      {
        id: 'war',
        name: 'War Domain',
        tag: 'MARTIAL',
        icon: 'Sword',
        accent: '#DC2626',
        summary: 'Relentless battle-priest landing extra weapon blows and Guided Strikes.',
        description: 'Bless your own blade or turn an ally’s near-miss into a crushing hit with +10 Guided Strike, backed by Bonus Action War Priest attacks.',
        traits: [
          { label: 'Core Hook', value: 'War Priest Bonus Action attacks & +10 Guided Strike' },
          { label: 'Combat', value: 'Always-prepared Spiritual Weapon & Crusader’s Mantle' },
        ],
      },
    ],
  },
  {
    id: 'druid',
    name: 'Druid',
    tag: 'PRIMAL',
    primaryStat: 'WIS',
    role: 'Controller / Shapeshifter / Support',
    hitDie: 'd8',
    icon: 'Trees',
    accent: '#22C55E',
    portraitKey: 'classes/druid',
    summary: 'Shape-shifting keeper of storms, starlight, and untamed wilds.',
    description:
      'Command the living world with Primal spells and Wild Shape. In 2024, Druids can speak while transformed, choose Warden (martial) or Magician (extra cantrip/Arcana), and blend terrain control with extraordinary versatility.',
    traits: [
      { label: 'Primary Stat', value: 'Wisdom (backed by Constitution)' },
      { label: 'Hit Die', value: 'd8' },
      { label: 'Playstyle Feel', value: 'Creative tactician shifting between beasts, storms, and battlefield control' },
    ],
    subclasses: [
      {
        id: 'land',
        name: 'Circle of the Land',
        tag: 'ELEMENTAL',
        icon: 'Compass',
        accent: '#4ADE80',
        summary: 'Master caster tailoring spell lists to Arid, Polar, Temperate, or Tropical.',
        description: 'Swap terrain attunement each Long Rest, recover expended spell slots on a Short Rest, and unleash Land’s Aid to blast foes while healing an ally.',
        traits: [
          { label: 'Core Hook', value: 'Flexible terrain spells + Natural Recovery slot regen' },
          { label: 'Utility', value: 'Land’s Aid AoE bloom heals & damages at once' },
        ],
      },
      {
        id: 'moon',
        name: 'Circle of the Moon',
        tag: 'BEAST',
        icon: 'PawPrint',
        accent: '#34D399',
        summary: 'Apex shapeshifter wading into melee as mighty toughened beasts.',
        description: 'Wild Shape as a Bonus Action into high-CR beasts fortified with massive Temp HP, boosted AC, and radiant Lunar strikes.',
        traits: [
          { label: 'Core Hook', value: 'Stronger combat Wild Shapes with Temp HP buffer' },
          { label: 'Spell-Beast', value: 'Cast select Circle spells even while transformed' },
        ],
      },
      {
        id: 'sea',
        name: 'Circle of the Sea',
        tag: 'TEMPEST',
        icon: 'Waves',
        accent: '#38BDF8',
        summary: 'Oceanic tempest caller shrouded in raging Wrath of the Sea.',
        description: 'Spend Wild Shape to summon a whipping watery aura that pushes enemies backward and lashes them with cold thunder.',
        traits: [
          { label: 'Core Hook', value: 'Wrath of the Sea emanation deals Cold damage + push' },
          { label: 'Mobility', value: 'Swim Speed, Flight (Lv 10), and storm resistance' },
        ],
      },
      {
        id: 'stars',
        name: 'Circle of the Stars',
        tag: 'COSMIC',
        icon: 'Star',
        accent: '#A78BFA',
        summary: 'Celestial oracle channeling Archer, Chalice, or Dragon star-forms.',
        description: 'Trade beast shapes for luminous constellation forms—sniping with Archer bolts, doubling heals with Chalice, or locking Concentration with Dragon.',
        traits: [
          { label: 'Core Hook', value: 'Starry Form constellations + free Guiding Bolt casts' },
          { label: 'Reliability', value: 'Dragon form prevents low Concentration rolls' },
        ],
      },
    ],
  },
  {
    id: 'fighter',
    name: 'Fighter',
    tag: 'MARTIAL',
    primaryStat: 'STR / DEX',
    role: 'Weapon Master / Striker / Defender',
    hitDie: 'd10',
    icon: 'Sword',
    accent: '#94A3B8',
    portraitKey: 'classes/fighter',
    summary: 'Relentless tactician mastering every blade, bow, and maneuver.',
    description:
      'Nobody matches a Fighter’s precision with arms and armor. Armed with Second Wind healing (now usable to boost failed skill checks via Tactical Mind!), Action Surge bursts, and multiple Weapon Masteries, Fighters excel in every campaign.',
    traits: [
      { label: 'Primary Stat', value: 'Strength or Dexterity' },
      { label: 'Hit Die', value: 'd10' },
      { label: 'Playstyle Feel', value: 'Crisp, dependable tactical powerhouse with explosive Action Surge turns' },
    ],
    subclasses: [
      {
        id: 'battle-master',
        name: 'Battle Master',
        tag: 'TACTICIAN',
        icon: 'Crosshair',
        accent: '#C9A25B',
        summary: 'Chessmaster of steel tripping, disarming, and commanding allies.',
        description: 'Spend Superiority Dice on iconic Maneuvers like Trip Attack, Riposte, Precision Attack, or Commander’s Strike to outplay every foe.',
        traits: [
          { label: 'Core Hook', value: 'Superiority Dice + 3 customizable Combat Maneuvers' },
          { label: 'Feel', value: 'High-skill tactical duelist and battlefield general' },
        ],
      },
      {
        id: 'champion',
        name: 'Champion',
        tag: 'CRIT KING',
        icon: 'Crown',
        accent: '#F59E0B',
        summary: 'Pure athletic perfection scoring Critical Hits on 19–20.',
        description: 'Simple, devastating, and heroic: expanded crit range, Advantage on Initiative, free Heroic Inspiration in combat, and bonus Fighting Styles.',
        traits: [
          { label: 'Core Hook', value: 'Critical Hits on 19–20 + Remarkable Athlete' },
          { label: 'Feel', value: 'Effortless anime protagonist swinging for huge crits' },
        ],
      },
      {
        id: 'eldritch-knight',
        name: 'Eldritch Knight',
        tag: 'SPELLSWORD',
        icon: 'Wand',
        accent: '#8B5CF6',
        summary: 'Arcane warrior weaving Shield and weapon cantrips with steel.',
        description: 'Blend martial mastery with Wizard magic—summon bonded weapons straight to your hand, deflect blows with Shield, and weave cantrips into Extra Attack.',
        traits: [
          { label: 'Core Hook', value: 'Wizard spellcasting + War Magic attack weaving' },
          { label: 'Defense', value: 'Unmatched frontline AC with armor + Shield spell' },
        ],
      },
      {
        id: 'psi-warrior',
        name: 'Psi Warrior',
        tag: 'PSIONIC',
        icon: 'Sparkles',
        accent: '#38BDF8',
        summary: 'Telekinetic knight hurling foes and shielding allies with thought.',
        description: 'Harness Psionic Energy Dice to cushion incoming hits with Protective Field, slam targets with extra force, and leap effortlessly across chasms.',
        traits: [
          { label: 'Core Hook', value: 'Psionic Strike, Protective Field & Telekinetic Movement' },
          { label: 'Feel', value: 'Jedi-like arcane vanguard powered by Intelligence' },
        ],
      },
    ],
  },
  {
    id: 'monk',
    name: 'Monk',
    tag: 'SKIRMISHER',
    primaryStat: 'DEX / WIS',
    role: 'Agile Striker / Disabler / Flanker',
    hitDie: 'd8',
    icon: 'Wind',
    accent: '#06B6D4',
    portraitKey: 'classes/monk',
    summary: 'Blindingly fast martial artist deflecting blows with disciplined Focus.',
    description:
      'Revitalized in 2024, Monks are exhilarating acrobats! Deflect Attacks stops melee AND ranged hits, Uncanny Metabolism refills Focus on Initiative, and Flurry of Blows chains crisp unarmed combos every single round.',
    traits: [
      { label: 'Primary Stat', value: 'Dexterity & Wisdom' },
      { label: 'Hit Die', value: 'd8' },
      { label: 'Playstyle Feel', value: 'High-speed combo striker weaving between danger untouched' },
    ],
    subclasses: [
      {
        id: 'mercy',
        name: 'Warrior of Mercy',
        tag: 'HEAL/HARM',
        icon: 'Heart',
        accent: '#4ADE80',
        summary: 'Masked physician dealing necrotic strikes and swift healing touches.',
        description: 'Balance life and death in a single flurry—patch up fallen friends with Hand of Healing and poison enemies effortlessly with Hand of Harm.',
        traits: [
          { label: 'Core Hook', value: 'Replace unarmed strikes with healing or necrotic bursts' },
          { label: 'Utility', value: 'Remove conditions like Poisoned or Blinded at Lv 6' },
        ],
      },
      {
        id: 'shadow',
        name: 'Warrior of Shadow',
        tag: 'NINJA',
        icon: 'Moon',
        accent: '#8B5CF6',
        summary: 'Shinobi vanishing into living darkness and teleporting behind foes.',
        description: 'Conjure mobile magical Darkness you can see right through, strike unseen, and leap between shadows at will with Shadow Step.',
        traits: [
          { label: 'Core Hook', value: 'See-through Darkness cloud + Shadow Step teleport' },
          { label: 'Feel', value: 'Iconic shinobi striker dominating low-light arenas' },
        ],
      },
      {
        id: 'elements',
        name: 'Warrior of the Elements',
        tag: 'BENDER',
        icon: 'Flame',
        accent: '#F97316',
        summary: 'Channel fire, frost, lightning, and acid across 15-ft whip strikes.',
        description: 'Ignite Elemental Attunement to extend unarmed reach to 15 feet, push/pull targets across hazards, and unleash swirling AoE bursts.',
        traits: [
          { label: 'Core Hook', value: '15-ft elemental punches with push/pull control' },
          { label: 'Feel', value: 'Avatar-style martial bender controlling the whole map' },
        ],
      },
      {
        id: 'open-hand',
        name: 'Warrior of the Open Hand',
        tag: 'MASTER',
        icon: 'Hand',
        accent: '#C9A25B',
        summary: 'Pure kung-fu perfection knocking foes prone, back, or reactionless.',
        description: 'Every Flurry of Blows can Topple, Push, or Addle an opponent while self-healing Wholeness of Body keeps your momentum unstoppable.',
        traits: [
          { label: 'Core Hook', value: 'Open Hand Technique riders on Flurry of Blows' },
          { label: 'Sustain', value: 'Bonus Action self-heal with Wholeness of Body' },
        ],
      },
    ],
  },
  {
    id: 'paladin',
    name: 'Paladin',
    tag: 'CRUSADER',
    primaryStat: 'STR / CHA',
    role: 'Frontline Protector / Burst / Aura',
    hitDie: 'd10',
    icon: 'Shield',
    accent: '#E8C56E',
    portraitKey: 'classes/paladin',
    summary: 'Oath-bound knight radiating protective auras and radiant Smites.',
    description:
      'Sworn to a sacred ideal, Paladins anchor the front line with heavy armor, Bonus Action Lay on Hands healing, Divine Smite spikes, and the legendary Aura of Protection adding Charisma to nearby allies’ saving throws.',
    traits: [
      { label: 'Primary Stat', value: 'Strength & Charisma' },
      { label: 'Hit Die', value: 'd10' },
      { label: 'Playstyle Feel', value: 'Stalwart radiant commander shielding allies and punishing bosses' },
    ],
    subclasses: [
      {
        id: 'devotion',
        name: 'Oath of Devotion',
        tag: 'PARAGON',
        icon: 'Sun',
        accent: '#FACC15',
        summary: 'Golden champion of honor whose sacred blade never misses.',
        description: 'Add Charisma directly to weapon attack rolls with Sacred Weapon, shine bright light against fiends, and shield your party from Charm effects.',
        traits: [
          { label: 'Core Hook', value: 'Sacred Weapon adds CHA mod to all attack rolls' },
          { label: 'Aura', value: 'Aura of Devotion blocks Charmed for allies' },
        ],
      },
      {
        id: 'glory',
        name: 'Oath of Glory',
        tag: 'HEROIC',
        icon: 'Crown',
        accent: '#F97316',
        summary: 'Inspiring legend boosting party speed and Temp HP after smites.',
        description: 'Turn every Divine Smite into a cheering burst of Temporary HP for friends, smash feats of strength, and race across the battlefield.',
        traits: [
          { label: 'Core Hook', value: 'Inspiring Smite splashes Temp HP to allies' },
          { label: 'Aura', value: 'Aura of Alacrity grants +10 ft Speed to nearby friends' },
        ],
      },
      {
        id: 'ancients',
        name: 'Oath of the Ancients',
        tag: 'GREEN KNIGHT',
        icon: 'Trees',
        accent: '#22C55E',
        summary: 'Fey- sworn sentinel resisting hostile spells and ensnaring foes.',
        description: 'Protect the beauty of the living world with Nature’s Wrath vines, Moonbeam, Misty Step, and an aura halving Necrotic, Psychic, and Radiant damage.',
        traits: [
          { label: 'Core Hook', value: 'Aura of Warding grants key planar damage resistances' },
          { label: 'Control', value: 'Nature’s Wrath restrains clustered enemies' },
        ],
      },
      {
        id: 'vengeance',
        name: 'Oath of Vengeance',
        tag: 'AVENGER',
        icon: 'Flame',
        accent: '#EF4444',
        summary: 'Relentless hunter swearing vows of Advantage against bosses.',
        description: 'Single out the biggest threat on the map with Vow of Enmity for guaranteed Advantage on every strike, backed by Hunter’s Mark and Misty Step.',
        traits: [
          { label: 'Core Hook', value: 'Vow of Enmity grants Advantage vs a chosen foe' },
          { label: 'Offense', value: 'Premier single-target boss-slaying paladin' },
        ],
      },
    ],
  },
  {
    id: 'ranger',
    name: 'Ranger',
    tag: 'TRACKER',
    primaryStat: 'DEX / WIS',
    role: 'Skirmisher / Scout / Hybrid Striker',
    hitDie: 'd10',
    icon: 'Crosshair',
    accent: '#10B981',
    portraitKey: 'classes/ranger',
    summary: 'Sharp-eyed frontier hunter wielding steel, bow, and primal spells.',
    description:
      'From shadowy ruins to sunlit peaks, Rangers read every track and strike first. With free Hunter’s Mark casts, Weapon Mastery, Expertise, and primal utility magic, they shine in exploration and relentless combat.',
    traits: [
      { label: 'Primary Stat', value: 'Dexterity & Wisdom' },
      { label: 'Hit Die', value: 'd10' },
      { label: 'Playstyle Feel', value: 'Resourceful skirmisher dominating terrain, scouting, and sustained DPS' },
    ],
    subclasses: [
      {
        id: 'beast-master',
        name: 'Beast Master',
        tag: 'COMPANION',
        icon: 'PawPrint',
        accent: '#4ADE80',
        summary: 'Bond with a loyal Beast of the Land, Sea, or Sky that scales with you.',
        description: 'Fight shoulder-to-shoulder with a customizable primal companion that intercepts enemies, knocks foes prone, and returns easily after a rest.',
        traits: [
          { label: 'Core Hook', value: 'Commandable primal companion acting on your turn' },
          { label: 'Feel', value: 'Iconic hero-and-beast duo across land, air, or sea' },
        ],
      },
      {
        id: 'fey-wanderer',
        name: 'Fey Wanderer',
        tag: 'CHARMING',
        icon: 'Sparkles',
        accent: '#EC4899',
        summary: 'Silver-tongued planar scout adding Wisdom to Charisma checks.',
        description: 'Carry the eerie whimsy of the Feywild—deal extra Psychic damage on every new target, excel at diplomacy, and bounce Charm/Fear right back at casters.',
        traits: [
          { label: 'Core Hook', value: 'Dreadful Strikes psychic burst + WIS to CHA checks' },
          { label: 'Magic', value: 'Misty Step, Charm Person, and free Summon Fey' },
        ],
      },
      {
        id: 'gloom-stalker',
        name: 'Gloom Stalker',
        tag: 'AMBUSH',
        icon: 'Moon',
        accent: '#6366F1',
        summary: 'Invisible terror of the dark unleashing devastating opening rounds.',
        description: 'Turn invisible to Darkvision creatures while in darkness, add WIS to Initiative, and strike with Dreadful Ambusher psychic bursts.',
        traits: [
          { label: 'Core Hook', value: 'Umbral Sight invisibility + lethal opening burst' },
          { label: 'Feel', value: 'Silent dungeon predator striking before foes react' },
        ],
      },
      {
        id: 'hunter',
        name: 'Hunter',
        tag: 'SLAYER',
        icon: 'Target',
        accent: '#C9A25B',
        summary: 'Versatile monster-slayer adapting tactics to hordes or colossi.',
        description: 'Pick Colossus Slayer for relentless single-target damage or Horde Breaker for sweeping multi-target combos, and read monster resistances instantly.',
        traits: [
          { label: 'Core Hook', value: 'Swappable Hunter’s Prey & Defensive Tactics' },
          { label: 'Scout', value: 'Hunter’s Lore exposes immunities & vulnerabilities' },
        ],
      },
    ],
  },
  {
    id: 'rogue',
    name: 'Rogue',
    tag: 'SKULKER',
    primaryStat: 'DEX',
    role: 'Burst Striker / Scout / Skill Expert',
    hitDie: 'd8',
    icon: 'Feather',
    accent: '#A855F7',
    portraitKey: 'classes/rogue',
    summary: 'Precision opportunist dealing huge Sneak Attacks with Cunning Strikes.',
    description:
      'Outsmart brute force with timing, skills, and lethal precision. The 2024 Rogue introduces Cunning Strike—trade Sneak Attack dice to trip, poison, disarm, or blind your foes on the spot—while owning locks, traps, and stealth.',
    traits: [
      { label: 'Primary Stat', value: 'Dexterity' },
      { label: 'Hit Die', value: 'd8' },
      { label: 'Playstyle Feel', value: 'Clever opportunist landing surgical crits and controlling encounters' },
    ],
    subclasses: [
      {
        id: 'arcane-trickster',
        name: 'Arcane Trickster',
        tag: 'SPELLTHIEF',
        icon: 'Wand',
        accent: '#8B5CF6',
        summary: 'Wield an invisible Mage Hand alongside illusion and enchantment magic.',
        description: 'Pick pockets across the room with ghostly Mage Hand Legerdemain and pair Sneak Attack with Booming Blade, Disguise Self, or Invisibility.',
        traits: [
          { label: 'Core Hook', value: 'Invisible Mage Hand + Wizard spellcasting' },
          { label: 'Feel', value: 'Charming phantom thief outsmarting mages' },
        ],
      },
      {
        id: 'assassin',
        name: 'Assassin',
        tag: 'LETHAL',
        icon: 'Crosshair',
        accent: '#EF4444',
        summary: 'Strike first with Advantage on Initiative and boosted round-1 damage.',
        description: 'Exploit openings before enemies raise a shield—gain Initiative Advantage, deal bonus damage on your first turn, and master disguises and poisons.',
        traits: [
          { label: 'Core Hook', value: 'Assassinate grants Initiative Advantage & round-1 spike' },
          { label: 'Utility', value: 'Disguise & Poisoner’s Kit mastery' },
        ],
      },
      {
        id: 'soulknife',
        name: 'Soulknife',
        tag: 'PSIONIC',
        icon: 'Sparkles',
        accent: '#38BDF8',
        summary: 'Manifest glowing Psychic Blades that leave no mark and link minds.',
        description: 'Never worry about being disarmed—throw telepathic knives of pure force, boost failed skill checks with Psi-Bolstered Knack, and whisper telepathically.',
        traits: [
          { label: 'Core Hook', value: 'Conjured Psychic Blades + telepathic comms' },
          { label: 'Skills', value: 'Psi-Bolstered Knack turns near-misses into successes' },
        ],
      },
      {
        id: 'thief',
        name: 'Thief',
        tag: 'ACROBAT',
        icon: 'Key',
        accent: '#C9A25B',
        summary: 'Trigger magic items as a Bonus Action and scale any sheer wall.',
        description: 'Pure dungeon-delving mastery: Fast Hands lets you use gadgets, scrolls, and traps as Bonus Actions while Second-Story Work grants effortless climbing.',
        traits: [
          { label: 'Core Hook', value: 'Fast Hands Bonus Action item & magic-item use' },
          { label: 'Mobility', value: 'Climb Speed & longer jumps for vertical arenas' },
        ],
      },
    ],
  },
  {
    id: 'sorcerer',
    name: 'Sorcerer',
    tag: 'ARCANE',
    primaryStat: 'CHA',
    role: 'Burst Blaster / Metamagic Caster',
    hitDie: 'd6',
    icon: 'Zap',
    accent: '#C084FC',
    portraitKey: 'classes/sorcerer',
    summary: 'Innate spellcaster bending spells with Metamagic and Innate Sorcery.',
    description:
      'Magic isn’t learned from dusty books—it burns right inside your blood. In 2024, Innate Sorcery surges your Spell Save DC and grants Advantage on spell attacks while Metamagic lets you Quicken, Twin, or Heighten spells on the fly.',
    traits: [
      { label: 'Primary Stat', value: 'Charisma' },
      { label: 'Hit Die', value: 'd6' },
      { label: 'Playstyle Feel', value: 'Explosive, rule-breaking arcane prodigy reshaping spells in real time' },
    ],
    subclasses: [
      {
        id: 'aberrant',
        name: 'Aberrant Sorcery',
        tag: 'PSYCHIC',
        icon: 'Eye',
        accent: '#A855F7',
        summary: 'Alien mind-magic granting telepathy and subtle psychic casting.',
        description: 'Touched by the Far Realm, weave telepathic links across your party and cast unsettling Psionic Spells straight through Sorcery Points.',
        traits: [
          { label: 'Core Hook', value: 'Telepathic Speech + subtle Psionic Spells' },
          { label: 'Theme', value: 'Eldritch prodigy, dream-walker, mind-bender' },
        ],
      },
      {
        id: 'clockwork',
        name: 'Clockwork Sorcery',
        tag: 'ORDER',
        icon: 'Cog',
        accent: '#C9A25B',
        summary: 'Cancel Advantage/Disadvantage and weave geometric force wards.',
        description: 'Channel Mechanus to flatten chaotic rolls with Restore Balance, swap out bonus abjuration/transmutation spells, and absorb damage with Bastion of Law.',
        traits: [
          { label: 'Core Hook', value: 'Restore Balance cancels Advantage or Disadvantage' },
          { label: 'Defense', value: 'Bastion of Law rotating damage-shield ward' },
        ],
      },
      {
        id: 'draconic',
        name: 'Draconic Sorcery',
        tag: 'ELEMENTAL',
        icon: 'Flame',
        accent: '#F97316',
        summary: 'Scaled resilience, extra HP, and elemental blasts boosted by Charisma.',
        description: 'Armorless defense powered by DEX + CHA, bonus HP every level, elemental damage boosts, and permanent dragon wings later in your legend.',
        traits: [
          { label: 'Core Hook', value: 'Draconic Resilience AC (10 + DEX + CHA) & bonus HP' },
          { label: 'Offense', value: 'Add CHA mod to your chosen elemental spells (Lv 6)' },
        ],
      },
      {
        id: 'wild-magic',
        name: 'Wild Magic Sorcery',
        tag: 'CHAOS',
        icon: 'Dices',
        accent: '#EC4899',
        summary: 'Embrace glorious chaos with Tides of Chaos Advantage & Surge rolls.',
        description: 'Give yourself Advantage on a crucial roll and invite a joyful, unpredictable Wild Magic Surge that can shower butterflies, cast Fireball, or bend time.',
        traits: [
          { label: 'Core Hook', value: 'Tides of Chaos Advantage + iconic Wild Magic Surge table' },
          { label: 'Feel', value: 'High-drama, unforgettable table moments every session' },
        ],
      },
    ],
  },
  {
    id: 'warlock',
    name: 'Warlock',
    tag: 'PACTBOUND',
    primaryStat: 'CHA',
    role: 'Artillery / Controller / Eldritch Knight',
    hitDie: 'd8',
    icon: 'Moon',
    accent: '#8B5CF6',
    portraitKey: 'classes/warlock',
    summary: 'Customizable mystic wielding Short-Rest Pact Magic and Invocations.',
    description:
      'Forge a fateful pact for Eldritch power—then customize your hero like a tactical RPG skill tree with Eldritch Invocations! Blast foes with Eldritch Blast, bind a shimmering Pact Blade, or serve alongside an exotic Familiar.',
    traits: [
      { label: 'Primary Stat', value: 'Charisma' },
      { label: 'Hit Die', value: 'd8' },
      { label: 'Playstyle Feel', value: 'Modular dark-fantasy hero recharging big spells every Short Rest' },
    ],
    subclasses: [
      {
        id: 'archfey',
        name: 'Archfey Patron',
        tag: 'FEYSTEP',
        icon: 'Sparkles',
        accent: '#34D399',
        summary: 'Dashing trickster teleporting repeatedly with dazzling Misty Steps.',
        description: 'Chain free Steps of the Fey teleports that leave behind taunts, Temp HP, or vanishing invisibility while weaving beguiling fey glamour.',
        traits: [
          { label: 'Core Hook', value: 'Free Misty Steps with Refreshing, Taunting, or Misty riders' },
          { label: 'Feel', value: 'Elusive trickster impossible to pin down' },
        ],
      },
      {
        id: 'celestial',
        name: 'Celestial Patron',
        tag: 'RADIANT',
        icon: 'Sun',
        accent: '#E8C56E',
        summary: 'Radiant pact-bearer healing allies with Bonus Action light dice.',
        description: 'Wield Healing Light from 60 ft without even spending spell slots, blaze with Radiant/Fire magic, and defy death with radiant resilience.',
        traits: [
          { label: 'Core Hook', value: 'Healing Light bonus-action pool + Sacred Flame' },
          { label: 'Feel', value: 'Unconventional angelic champion powered by a pact' },
        ],
      },
      {
        id: 'fiend',
        name: 'Fiend Patron',
        tag: 'HELLFIRE',
        icon: 'Flame',
        accent: '#EF4444',
        summary: 'Siphon Temp HP on every kill and rain down iconic Fireballs.',
        description: 'Feed on fallen foes with Dark One’s Blessing, rig key saving throws with Dark One’s Own Luck, and wield devastating infernal magic.',
        traits: [
          { label: 'Core Hook', value: 'Dark One’s Blessing grants Temp HP whenever foes drop' },
          { label: 'Offense', value: 'Command, Fireball, and Fiendish Resilience' },
        ],
      },
      {
        id: 'great-old-one',
        name: 'Great Old One Patron',
        tag: 'ELDRITCH',
        icon: 'Eye',
        accent: '#8B5CF6',
        summary: 'Cosmic whisperer casting silently with Awakened Mind telepathy.',
        description: 'Strike deals with star-spawned entities beyond mortal ken—cast Enchantment/Illusion spells completely unnoticed and bend minds with telepathic dread.',
        traits: [
          { label: 'Core Hook', value: 'Awakened Mind telepathy + Psychic Spells silent casting' },
          { label: 'Control', value: 'Clairvoyant Combatant & Eldritch Hex debuffs' },
        ],
      },
    ],
  },
  {
    id: 'wizard',
    name: 'Wizard',
    tag: 'SCHOLAR',
    primaryStat: 'INT',
    role: 'Controller / Utility / Grand Caster',
    hitDie: 'd6',
    icon: 'BookOpen',
    accent: '#3B82F6',
    portraitKey: 'classes/wizard',
    summary: 'Master of the largest spellbook in D&D, bending every rule of magic.',
    description:
      'Through relentless study and arcane geometry, Wizards command unmatched breadth—from ritual problem-solving to battlefield-warping control spells. In 2024, Memorize Spell lets you swap a prepared spell on a Short Rest!',
    traits: [
      { label: 'Primary Stat', value: 'Intelligence' },
      { label: 'Hit Die', value: 'd6' },
      { label: 'Playstyle Feel', value: 'Brilliant tactician with the exact right spell for every disaster' },
    ],
    subclasses: [
      {
        id: 'abjurer',
        name: 'Abjurer',
        tag: 'WARDEN',
        icon: 'Shield',
        accent: '#60A5FA',
        summary: 'Shield-mage projecting a rechargeable Arcane Ward over self and allies.',
        description: 'Every Abjuration spell powers a floating kinetic barrier that absorbs damage before your HP is even touched—and later shuts down enemy casters.',
        traits: [
          { label: 'Core Hook', value: 'Arcane Ward replenishing HP shield around you' },
          { label: 'Control', value: 'Elite Counterspell and Dispel Magic specialist' },
        ],
      },
      {
        id: 'diviner',
        name: 'Diviner',
        tag: 'ORACLE',
        icon: 'Eye',
        accent: '#A78BFA',
        summary: 'Bend fate itself by replacing any d20 roll with pre-rolled Portent dice.',
        description: 'Roll two d20s every morning and rewrite reality—guaranteeing a critical ally save or forcing a boss to fail your nastiest spell.',
        traits: [
          { label: 'Core Hook', value: 'Portent replaces d20 rolls with stored destiny dice' },
          { label: 'Efficiency', value: 'Expert Divination refunds lower spell slots' },
        ],
      },
      {
        id: 'evoker',
        name: 'Evoker',
        tag: 'BLASTER',
        icon: 'Flame',
        accent: '#F97316',
        summary: 'Sculpt blazing Fireballs safely around your allies in melee.',
        description: 'Drop massive elemental devastation right on top of the vanguard without singing a hair on your friends’ heads using Sculpt Spells.',
        traits: [
          { label: 'Core Hook', value: 'Sculpt Spells protects allies inside your AoE blasts' },
          { label: 'Feel', value: 'Classic grand-artillery archmage' },
        ],
      },
      {
        id: 'illusionist',
        name: 'Illusionist',
        tag: 'PHANTOM',
        icon: 'Sparkles',
        accent: '#EC4899',
        summary: 'Weave hyper-real sights, sounds, and decoy doubles as Bonus Actions.',
        description: 'Turn creative imagination into battlefield dominance—upgrade Minor Illusion to combine sound and image, summon illusory doubles to absorb hits, and confuse foes endlessly.',
        traits: [
          { label: 'Core Hook', value: 'Improved Illusions + Bonus Action casting tricks' },
          { label: 'Feel', value: 'High-creativity trickster rewarding clever plans' },
        ],
      },
    ],
  },
];

export const BACKGROUNDS = [
  {
    id: 'acolyte',
    name: 'Acolyte',
    originFeat: 'Magic Initiate (Cleric)',
    stats: 'INT, WIS, CHA',
    skills: 'Insight, Religion',
    tool: "Calligrapher's Supplies",
    icon: 'Sun',
    accent: '#E8C56E',
    summary: 'Devoted temple keeper versed in sacred rites and minor blessings.',
    description: 'You spent your youth tending altars, copying scripture, and counseling pilgrims. Your faith grants you Cleric cantrips and a daily 1st-level blessing.',
    traits: [
      { label: 'Origin Feat', value: 'Magic Initiate (Cleric) — 2 cantrips + 1st-lvl spell' },
      { label: 'Skills', value: 'Insight, Religion' },
      { label: 'Ability Boosts', value: '+2 / +1 across INT, WIS, CHA' },
    ],
  },
  {
    id: 'artisan',
    name: 'Artisan',
    originFeat: 'Crafter',
    stats: 'STR, DEX, INT',
    skills: 'Investigation, Persuasion',
    tool: "Artisan's Tools",
    icon: 'Hammer',
    accent: '#C98A5B',
    summary: 'Guild-trained maker crafting gear faster and earning 20% discounts.',
    description: 'From blacksmiths to jewelers, you learned the dignity of fine work. Your eye spots quality instantly and lets you assemble practical adventuring tools on the road.',
    traits: [
      { label: 'Origin Feat', value: 'Crafter — 20% discount, fast crafting, 3 tool proficiencies' },
      { label: 'Skills', value: 'Investigation, Persuasion' },
      { label: 'Ability Boosts', value: '+2 / +1 across STR, DEX, INT' },
    ],
  },
  {
    id: 'charlatan',
    name: 'Charlatan',
    originFeat: 'Skilled',
    stats: 'DEX, CON, CHA',
    skills: 'Deception, Sleight of Hand',
    tool: 'Forgery Kit',
    icon: 'Dices',
    accent: '#EC4899',
    summary: 'Smooth-talking con artist armed with counterfeit seals and three extra skills.',
    description: 'You know how to sell a miracle, slip out the back window, and stay two steps ahead of gullible nobles with an extra trio of proficiencies.',
    traits: [
      { label: 'Origin Feat', value: 'Skilled — 3 extra Skill or Tool proficiencies' },
      { label: 'Skills', value: 'Deception, Sleight of Hand' },
      { label: 'Ability Boosts', value: '+2 / +1 across DEX, CON, CHA' },
    ],
  },
  {
    id: 'criminal',
    name: 'Criminal',
    originFeat: 'Alert',
    stats: 'DEX, CON, INT',
    skills: 'Sleight of Hand, Stealth',
    tool: "Thieves' Tools",
    icon: 'Key',
    accent: '#8B5CF6',
    summary: 'Streetwise operator who always watches the exits and acts first.',
    description: 'Dark alleys taught you patience and survival. With Alert, you add Proficiency Bonus to Initiative and swap Initiative turns with a willing ally.',
    traits: [
      { label: 'Origin Feat', value: 'Alert — +PB Initiative & Initiative Swap' },
      { label: 'Skills', value: 'Sleight of Hand, Stealth' },
      { label: 'Ability Boosts', value: '+2 / +1 across DEX, CON, INT' },
    ],
  },
  {
    id: 'entertainer',
    name: 'Entertainer',
    originFeat: 'Musician',
    stats: 'STR, DEX, CHA',
    skills: 'Acrobatics, Performance',
    tool: 'Musical Instrument',
    icon: 'Music',
    accent: '#F472B6',
    summary: 'Magnetic performer granting free Heroic Inspiration to allies after rests.',
    description: 'You thrive under tavern lanterns and theater spotlights. After every Short or Long Rest, your songs rally companions with Heroic Inspiration.',
    traits: [
      { label: 'Origin Feat', value: 'Musician — grant Heroic Inspiration to allies per rest' },
      { label: 'Skills', value: 'Acrobatics, Performance' },
      { label: 'Ability Boosts', value: '+2 / +1 across STR, DEX, CHA' },
    ],
  },
  {
    id: 'farmer',
    name: 'Farmer',
    originFeat: 'Tough',
    stats: 'STR, CON, WIS',
    skills: 'Animal Handling, Nature',
    tool: "Carpenter's Tools",
    icon: 'Trees',
    accent: '#4ADE80',
    summary: 'Sun-weathered salt of the earth boasting massive bonus Hit Points.',
    description: 'Years of dawn harvests forged an iron constitution. The Tough feat adds +2 maximum HP for every single character level!',
    traits: [
      { label: 'Origin Feat', value: 'Tough — +2 max HP per level (huge durability!)' },
      { label: 'Skills', value: 'Animal Handling, Nature' },
      { label: 'Ability Boosts', value: '+2 / +1 across STR, CON, WIS' },
    ],
  },
  {
    id: 'guard',
    name: 'Guard',
    originFeat: 'Alert',
    stats: 'STR, INT, WIS',
    skills: 'Athletics, Perception',
    tool: 'Gaming Set',
    icon: 'Shield',
    accent: '#94A3B8',
    summary: 'Vigilant watch-sentinel trained to spot ambushes before they spring.',
    description: 'Hours walking rain-slick ramparts sharpened your instincts. You react first when steel clears scabbards and coordinate allies with Alert.',
    traits: [
      { label: 'Origin Feat', value: 'Alert — +PB Initiative & Initiative Swap' },
      { label: 'Skills', value: 'Athletics, Perception' },
      { label: 'Ability Boosts', value: '+2 / +1 across STR, INT, WIS' },
    ],
  },
  {
    id: 'guide',
    name: 'Guide',
    originFeat: 'Magic Initiate (Druid)',
    stats: 'DEX, CON, WIS',
    skills: 'Stealth, Survival',
    tool: "Cartographer's Tools",
    icon: 'Compass',
    accent: '#10B981',
    summary: 'Pathfinder steeped in wild trails and primal Druid charms.',
    description: 'You read wind, stars, and hoofprints better than city maps. Your bond with the wilds unlocks 2 Druid cantrips and a 1st-level spell.',
    traits: [
      { label: 'Origin Feat', value: 'Magic Initiate (Druid) — 2 cantrips + 1st-lvl spell' },
      { label: 'Skills', value: 'Stealth, Survival' },
      { label: 'Ability Boosts', value: '+2 / +1 across DEX, CON, WIS' },
    ],
  },
  {
    id: 'hermit',
    name: 'Hermit',
    originFeat: 'Healer',
    stats: 'CON, WIS, CHA',
    skills: 'Medicine, Religion',
    tool: 'Herbalism Kit',
    icon: 'Heart',
    accent: '#34D399',
    summary: 'Solitary mystic returning with herbal remedies and reliable field medicine.',
    description: 'In quiet contemplation you mastered the pulse of living things. Your Healer feat lets you restore HP efficiently using a Healer’s Kit and reroll 1s on heals.',
    traits: [
      { label: 'Origin Feat', value: 'Healer — Battle Medic kit healing & reroll 1s on heals' },
      { label: 'Skills', value: 'Medicine, Religion' },
      { label: 'Ability Boosts', value: '+2 / +1 across CON, WIS, CHA' },
    ],
  },
  {
    id: 'merchant',
    name: 'Merchant',
    originFeat: 'Lucky',
    stats: 'CON, INT, CHA',
    skills: 'Animal Handling, Persuasion',
    tool: "Navigator's Tools",
    icon: 'Coins',
    accent: '#C9A25B',
    summary: 'Savvy caravan trader always carrying a stroke of timely fortune.',
    description: 'Trade routes taught you when to haggle and when to bet big. The Lucky feat gives you Luck Points equal to PB to grant Advantage or disrupt foes.',
    traits: [
      { label: 'Origin Feat', value: 'Lucky — PB Luck Points for Advantage / Disadvantage' },
      { label: 'Skills', value: 'Animal Handling, Persuasion' },
      { label: 'Ability Boosts', value: '+2 / +1 across CON, INT, CHA' },
    ],
  },
  {
    id: 'noble',
    name: 'Noble',
    originFeat: 'Skilled',
    stats: 'STR, INT, CHA',
    skills: 'History, Persuasion',
    tool: 'Gaming Set',
    icon: 'Crown',
    accent: '#F59E0B',
    summary: 'Highborn heir trained in courtly etiquette, lineage, and refined skills.',
    description: 'Raised among banners and tutors, you navigate high society with ease and bring three bonus Skill or Tool proficiencies to your party.',
    traits: [
      { label: 'Origin Feat', value: 'Skilled — 3 extra Skill or Tool proficiencies' },
      { label: 'Skills', value: 'History, Persuasion' },
      { label: 'Ability Boosts', value: '+2 / +1 across STR, INT, CHA' },
    ],
  },
  {
    id: 'sage',
    name: 'Sage',
    originFeat: 'Magic Initiate (Wizard)',
    stats: 'CON, INT, WIS',
    skills: 'Arcana, History',
    tool: "Calligrapher's Supplies",
    icon: 'BookOpen',
    accent: '#60A5FA',
    summary: 'Archivist armed with forbidden lore and versatile Wizard spells.',
    description: 'Endless nights amid candlelight and dusty tomes unlocked arcane fundamentals—giving you 2 Wizard cantrips and a 1st-level spell (like Shield or Find Familiar!).',
    traits: [
      { label: 'Origin Feat', value: 'Magic Initiate (Wizard) — 2 cantrips + 1st-lvl spell' },
      { label: 'Skills', value: 'Arcana, History' },
      { label: 'Ability Boosts', value: '+2 / +1 across CON, INT, WIS' },
    ],
  },
  {
    id: 'sailor',
    name: 'Sailor',
    originFeat: 'Tavern Brawler',
    stats: 'STR, DEX, WIS',
    skills: 'Acrobatics, Perception',
    tool: "Navigator's Tools",
    icon: 'Anchor',
    accent: '#38BDF8',
    summary: 'Salt-sprayed deckhand with fierce fists and improvised-weapon grit.',
    description: 'Rough seas and dockside brawls made you quick on your feet and dangerous even unarmed, knocking enemies back with Tavern Brawler pushes.',
    traits: [
      { label: 'Origin Feat', value: 'Tavern Brawler — enhanced unarmed strikes & 5-ft push' },
      { label: 'Skills', value: 'Acrobatics, Perception' },
      { label: 'Ability Boosts', value: '+2 / +1 across STR, DEX, WIS' },
    ],
  },
  {
    id: 'scribe',
    name: 'Scribe',
    originFeat: 'Skilled',
    stats: 'DEX, INT, WIS',
    skills: 'Investigation, Perception',
    tool: "Calligrapher's Supplies",
    icon: 'Feather',
    accent: '#A78BFA',
    summary: 'Sharp-eyed chronicler catching clues, ciphers, and fine print.',
    description: 'Nothing escapes a Scribe’s eye. Years indexing royal records grant keen Investigation, Perception, and three bonus Skilled proficiencies.',
    traits: [
      { label: 'Origin Feat', value: 'Skilled — 3 extra Skill or Tool proficiencies' },
      { label: 'Skills', value: 'Investigation, Perception' },
      { label: 'Ability Boosts', value: '+2 / +1 across DEX, INT, WIS' },
    ],
  },
  {
    id: 'soldier',
    name: 'Soldier',
    originFeat: 'Savage Attacker',
    stats: 'STR, DEX, CON',
    skills: 'Athletics, Intimidation',
    tool: 'Gaming Set',
    icon: 'Axe',
    accent: '#EF4444',
    summary: 'Campaign veteran drilling ruthless strikes that reroll damage dice.',
    description: 'You know the rhythm of shield walls and war drums. Savage Attacker lets you roll weapon damage twice once per turn and take the higher result.',
    traits: [
      { label: 'Origin Feat', value: 'Savage Attacker — roll weapon damage twice (1/turn)' },
      { label: 'Skills', value: 'Athletics, Intimidation' },
      { label: 'Ability Boosts', value: '+2 / +1 across STR, DEX, CON' },
    ],
  },
  {
    id: 'wayfarer',
    name: 'Wayfarer',
    originFeat: 'Lucky',
    stats: 'DEX, WIS, CHA',
    skills: 'Insight, Stealth',
    tool: "Thieves' Tools",
    icon: 'MapPin',
    accent: '#F59E0B',
    summary: 'Road-worn wanderer surviving every crossroad by wit and sheer luck.',
    description: 'No roof held you long. Armed with street smarts, quiet steps, and a pouch of Lucky breaks, you always land on your feet.',
    traits: [
      { label: 'Origin Feat', value: 'Lucky — PB Luck Points for Advantage / Disadvantage' },
      { label: 'Skills', value: 'Insight, Stealth' },
      { label: 'Ability Boosts', value: '+2 / +1 across DEX, WIS, CHA' },
    ],
  },
];

export const ABILITY_SCORES_GUIDE = [
  {
    code: 'STR',
    name: 'Strength',
    accent: '#EF4444',
    tagline: 'Raw power, melee force & physical dominance.',
    skills: ['Athletics'],
    saves: 'Grapple escapes, resisting knockbacks & brutal forces.',
    practical:
      'Boosts melee weapon accuracy and damage (greatswords, axes, spears), heavy armor capability, jump distance, carrying capacity, and shoving/grappling enemies off ledges or into hazards.',
    bestFor: ['Barbarian', 'Paladin', 'Fighter (heavy)'],
  },
  {
    code: 'DEX',
    name: 'Dexterity',
    accent: '#34D399',
    tagline: 'Reflexes, agility, stealth & initiative speed.',
    skills: ['Acrobatics', 'Sleight of Hand', 'Stealth'],
    saves: 'Dodging Fireballs, dragon breath, and sudden floor traps.',
    practical:
      'Arguably the most versatile stat in 5e: increases Initiative (act first!), Armor Class in light/medium armor, ranged bow/crossbow attacks, finesse blades, lockpicking, and sneaking past sentries.',
    bestFor: ['Rogue', 'Monk', 'Ranger', 'Finesse Fighter'],
  },
  {
    code: 'CON',
    name: 'Constitution',
    accent: '#F59E0B',
    tagline: 'Stamina, vitality & spell-concentration grit.',
    skills: ['(Endurance — no dedicated skill)'],
    saves: 'Poison, disease, cold, and keeping Concentration on active spells.',
    practical:
      'Every character wants solid CON. Each +1 modifier grants +1 HP at every single level and makes it dramatically harder for enemy hits to shatter your Concentration spells.',
    bestFor: ['Everyone — especially frontliners & casters'],
  },
  {
    code: 'INT',
    name: 'Intelligence',
    accent: '#60A5FA',
    tagline: 'Analytical genius, arcane lore & tactical recall.',
    skills: ['Arcana', 'History', 'Investigation', 'Nature', 'Religion'],
    saves: 'Psychic illusions and mind-warping aberrations.',
    practical:
      'Fuels Wizard spellcasting and Psi Warrior/Eldritch Knight powers. Outside combat, high INT helps you identify monsters, crack ancient ciphers, spot hidden mechanisms, and recall pivotal lore.',
    bestFor: ['Wizard', 'Eldritch Knight', 'Arcane Trickster', 'Psi Warrior'],
  },
  {
    code: 'WIS',
    name: 'Wisdom',
    accent: '#22C55E',
    tagline: 'Intuition, awareness, willpower & primal insight.',
    skills: ['Animal Handling', 'Insight', 'Medicine', 'Perception', 'Survival'],
    saves: 'Defending against Hold Person, Charm, Fear, and domination.',
    practical:
      'Powers Cleric, Druid, Monk, and Ranger features. High Perception prevents ambushes and spots secret doors, Insight catches lies, and strong WIS saves keep you in control of your own hero.',
    bestFor: ['Cleric', 'Druid', 'Monk', 'Ranger'],
  },
  {
    code: 'CHA',
    name: 'Charisma',
    accent: '#C084FC',
    tagline: 'Force of personality, leadership & innate magic.',
    skills: ['Deception', 'Intimidation', 'Performance', 'Persuasion'],
    saves: 'Banishment, possession, and cosmic planar dread.',
    practical:
      'Fuels Bard, Paladin, Sorcerer, and Warlock magic. High CHA lets you steer negotiations with kings, bluff past guards, haggle better deals, and rally frightened allies into legend.',
    bestFor: ['Bard', 'Paladin', 'Sorcerer', 'Warlock'],
  },
];

// =============================================================================
// Build Profiles — Strengths, Weaknesses & Playstyle Impact
// Keyed by species, class, or background `id` so players immediately see how
// each choice shapes their character's tactical strengths and trade-offs.
// =============================================================================

export const BUILD_PROFILES = {
  // --- 10 Core 2024 Species ---
  aasimar: {
    strengths: [
      'Dual resistance to both Radiant and Necrotic damage',
      'Built-in Healing Hands + scaling Lv 3 transformation burst',
    ],
    weaknesses: [
      'Main transformation is once per Long Rest—save it for key fights',
      'Less everyday skill/feat flexibility than Human or Elf',
    ],
    playstyle: 'Clutch celestial hero who saves their radiant or necrotic form to swing boss fights.',
  },
  dragonborn: {
    strengths: [
      'Elemental Breath Weapon swaps smoothly into Attack actions for AoE',
      'Permanent elemental resistance plus spectral flight at Lv 5',
    ],
    weaknesses: [
      'Breath damage tapers slightly vs. single targets compared to top weapon combos',
      'Elemental resistance can feel situational depending on the campaign',
    ],
    playstyle: 'Front-and-center warrior or caster mixing elemental blasts with aerial mobility.',
  },
  dwarf: {
    strengths: [
      'Extra HP at every level plus Poison resistance and 120 ft Darkvision',
      'Bonus Action Stonecunning Tremorsense detects hidden foes through stone',
    ],
    weaknesses: [
      'No innate spellcasting or mobility bursts',
      'Tremorsense only works while standing on stone surfaces',
    ],
    playstyle: 'Unshakeable anchor built to survive long dungeon crawls and ambushes.',
  },
  elf: {
    strengths: [
      'Free lineage spells (including Misty Step, Pass without Trace, or Darkness)',
      '4-hour Trance rest, extra skill, and Advantage vs. Charmed',
    ],
    weaknesses: [
      'No built-in HP buffer or damage resistances',
      'Most offensive value leans on smart spell timing',
    ],
    playstyle: 'Graceful, versatile specialist using fey magic and keen senses to outplay threats.',
  },
  gnome: {
    strengths: [
      'Gnomish Cunning gives Advantage on ALL INT, WIS, and CHA saving throws',
      'Handy utility magic (Minor Illusion / Speak with Animals or clockwork gadgets)',
    ],
    weaknesses: [
      'Small size limits heavy weapon setups and grappling options',
      'Modest physical durability compared to Dwarf, Orc, or Goliath',
    ],
    playstyle: 'Clever spellcaster or trickster who laughs off enemy mind-control spells.',
  },
  goliath: {
    strengths: [
      '35 ft Speed plus versatile PB/Long Rest Giant Ancestry combat boons',
      'Powerful Build and Lv 5 Large Form dominate grappling and carrying',
    ],
    weaknesses: [
      'No Darkvision — relies on torches, allies, or spells in dim dungeons',
      'Less suited to subtle stealth than smaller, nimble species',
    ],
    playstyle: 'Towering athletic juggernaut imposing physical pressure across the battlefield.',
  },
  halfling: {
    strengths: [
      'Luck lets you reroll natural 1s on virtually every d20 roll',
      'Advantage vs. Frightened plus easy hiding behind larger allies',
    ],
    weaknesses: [
      'No Darkvision for underground scouting',
      'Small size and no innate combat damage boost',
    ],
    playstyle: 'Plucky, ultra-consistent opportunist who avoids disaster and weaves through crowds.',
  },
  human: {
    strengths: [
      'Extra Origin Feat AND extra Skill proficiency at Level 1',
      'Daily Heroic Inspiration refreshes after every Long Rest',
    ],
    weaknesses: [
      'No Darkvision, innate resistances, or racial spellcasting',
      'Power depends heavily on choosing a strong bonus Origin Feat',
    ],
    playstyle: 'Hyper-customizable builder who tailors early feats and skills to any concept.',
  },
  orc: {
    strengths: [
      'Relentless Endurance cheats death at 1 HP once per Long Rest',
      'Adrenaline Rush gives Bonus Action Dash + Temp HP every Short Rest',
    ],
    weaknesses: [
      'Few social, arcane, or out-of-combat utility traits',
      'Aggressive mobility shines most when you want to close into melee',
    ],
    playstyle: 'Relentless frontline charger who stays standing when everyone else falls.',
  },
  tiefling: {
    strengths: [
      'Guaranteed resistance (Fire, Poison, or Necrotic) plus scaling innate spells',
      'Strong roleplay presence with free Thaumaturgy cantrip',
    ],
    weaknesses: [
      'Innate spells are once per Long Rest unless you spend your own spell slots',
      'Less raw durability than Dwarf, Goliath, or Orc',
    ],
    playstyle: 'Charismatic outsider blending elemental resistance with timely fiendish magic.',
  },

  // --- 12 Core 2024 Classes ---
  barbarian: {
    strengths: [
      'Largest HP pool (d12) and Rage halves physical weapon damage',
      'Huge, reliable melee bursts via Reckless Attack and Brutal Strike',
    ],
    weaknesses: [
      'Vulnerable to mental saving throws (Charm/Hold/Fear) and long-range flyers',
      'Cannot cast or concentrate on spells while raging',
    ],
    playstyle: 'Fearless frontline brawler — charge in, absorb hits, and force enemies to deal with you.',
  },
  bard: {
    strengths: [
      'Elite party support with Bardic Inspiration, healing, and battlefield control',
      'Owns social encounters and skill checks with Expertise and Jack of All Trades',
    ],
    weaknesses: [
      'Lower single-target burst damage than pure strikers like Paladin or Rogue',
      'Modest armor/HP unless you pick Valor or Dance',
    ],
    playstyle: 'Charismatic conductor — lift allies, disrupt enemy turns, and dominate roleplay.',
  },
  cleric: {
    strengths: [
      'Strong armor, dependable healing, and devastating AoE aura (Spirit Guardians)',
      'Flexible Divine Order lets you lean heavily into either armor or casting',
    ],
    weaknesses: [
      'Low Dexterity makes Initiative and AoE reflex saves slower',
      'High-impact spells often compete for Concentration',
    ],
    playstyle: 'Sturdy miracle-worker anchoring the midline while keeping the entire team alive.',
  },
  druid: {
    strengths: [
      'Unmatched battlefield terrain control, summons, and scouting versatility',
      'Wild Shape offers creative problem-solving and extra survivability',
    ],
    weaknesses: [
      'Many best spells require Concentration — getting hit hurts',
      'More rules nuance to track (beast forms + large prepared spell list)',
    ],
    playstyle: 'Creative nature tactician shaping the map, soaking danger, and adapting to any obstacle.',
  },
  fighter: {
    strengths: [
      'Most attacks per turn, Action Surge spike damage, and Weapon Mastery combos',
      'Dependable on Short Rests with Second Wind self-healing & Tactical Mind',
    ],
    weaknesses: [
      'Limited innate magic or AoE answers without Eldritch Knight/items',
      'Fewer out-of-combat utility tools than dedicated skill/spell classes',
    ],
    playstyle: 'Crisp weapon master — consistent every round with explosive boss-melting bursts.',
  },
  monk: {
    strengths: [
      'Top-tier speed, free Bonus Action strikes, and Deflect Attacks mitigation',
      'Great at disrupting casters, flanking backlines, and dodging hazards',
    ],
    weaknesses: [
      'Needs high DEX, WIS, and CON — tight stat budget at early levels',
      'Focus Points run dry fast if you spam every ability in one fight',
    ],
    playstyle: 'High-tempo anime skirmisher — dash past tanks, lock down key foes, and slip away.',
  },
  paladin: {
    strengths: [
      'Legendary Aura of Protection boosts nearby allies’ saving throws massively',
      'Heavy armor, Lay on Hands healing, and crushing Divine Smite bursts',
    ],
    weaknesses: [
      'Limited ranged options — flying or kiting foes force creative positioning',
      'Spell slots vanish quickly if you Smite on every crit',
    ],
    playstyle: 'Radiant vanguard — stand beside allies to shield their saves and delete priority threats.',
  },
  ranger: {
    strengths: [
      'Strong early-to-mid damage blending archery/dual-wielding with Weapon Mastery',
      'Excels at tracking, stealth, Initiative, and utility primal spells',
    ],
    weaknesses: [
      'Hunter’s Mark competes for your Bonus Action and Concentration slot',
      'Can feel pulled thin between DEX, WIS, and CON',
    ],
    playstyle: 'Resourceful frontier hunter — strike first, pick off threats, and lead exploration.',
  },
  rogue: {
    strengths: [
      'Unrivaled skill reliability, stealth, lockpicking, and zero-resource Sneak Attack',
      'Cunning Strike trades damage dice for trip, poison, or blind control',
    ],
    weaknesses: [
      'Single big attack per turn means a miss feels costly',
      'Fragile in prolonged melee if caught without Cunning Action escape',
    ],
    playstyle: 'Surgical opportunist — exploit Advantage, disable priority targets, and never get pinned down.',
  },
  sorcerer: {
    strengths: [
      'Metamagic (Quickened, Twinned, Subtle) lets you bend spell rules in real time',
      'Innate Sorcery raises your Save DC and grants Advantage on spell attacks',
    ],
    weaknesses: [
      'Tiny d6 Hit Die and very fragile AC unless built around Draconic/Shield',
      'Smaller spell selection than Wizard — every pick matters',
    ],
    playstyle: 'Explosive arcane prodigy — unleash hyper-efficient, rule-breaking combo turns.',
  },
  warlock: {
    strengths: [
      'Eldritch Invocations offer deep RPG-style build customization',
      'High-impact Pact Magic slots refresh completely on a Short Rest',
    ],
    weaknesses: [
      'Very few spell slots per fight — you rely heavily on Eldritch Blast or Pact Blade',
      'Drops off if your campaign rarely takes Short Rests',
    ],
    playstyle: 'Modular dark-fantasy hero firing reliable beams or steel while saving big slots for turning points.',
  },
  wizard: {
    strengths: [
      'Largest, most versatile spellbook in D&D — an answer for every problem',
      'Ritual casting and Memorize Spell keep utility unmatched all campaign',
    ],
    weaknesses: [
      'Squishiest class (d6 HP, no armor) — smart positioning is mandatory',
      'Relies on Long Rests and careful spell preparation',
    ],
    playstyle: 'Grand battlefield strategist — reshape encounters with control spells and devastating AoEs.',
  },

  // --- 16 Core 2024 Backgrounds (Playstyle + Feat Impact) ---
  acolyte: {
    playstyle: 'Adds free Cleric cantrips and a daily healing/buff spell — ideal for spiritual or supportive heroes.',
  },
  artisan: {
    playstyle: 'Saves gold with 20% discounts and speeds up crafting — rewards creative downtime planning.',
  },
  charlatan: {
    playstyle: 'Grants 3 extra skill/tool proficiencies for maximum flexibility in social and infiltration builds.',
  },
  criminal: {
    playstyle: 'Alert (+PB Initiative + swap) helps you act first and coordinate ambush turns immediately.',
  },
  entertainer: {
    playstyle: 'Musician feeds free Heroic Inspiration to the whole party every rest — huge teamwide consistency.',
  },
  farmer: {
    playstyle: 'Tough (+2 HP per level) is pure durability — turns fragile casters sturdy and tanks near-immortal.',
  },
  guard: {
    playstyle: 'Alert pairs with Perception to prevent surprises and let key controllers go first in Round 1.',
  },
  guide: {
    playstyle: 'Adds Druid cantrips (like Guidance or Shillelagh) plus a daily primal spell for outdoor versatility.',
  },
  hermit: {
    playstyle: 'Healer turns inexpensive Healer’s Kits into reliable combat revives and boosts healing dice.',
  },
  merchant: {
    playstyle: 'Lucky provides clutch rerolls on attacks or saving throws — strong on virtually every class.',
  },
  noble: {
    playstyle: 'Skilled (+3 proficiencies) rounds out party knowledge, diplomacy, and courtly roleplay.',
  },
  sage: {
    playstyle: 'Magic Initiate (Wizard) unlocks elite picks like Shield or Find Familiar for any class.',
  },
  sailor: {
    playstyle: 'Tavern Brawler boosts unarmed brawling and adds 5-ft knockback control in tight quarters.',
  },
  scribe: {
    playstyle: 'Investigation, Perception, and 3 Skilled picks create a razor-sharp detective or lore-hunter.',
  },
  soldier: {
    playstyle: 'Savage Attacker smooths out melee damage rolls by rolling weapon damage twice once per turn.',
  },
  wayfarer: {
    playstyle: 'Blends Stealth, Thieves’ Tools, and Lucky rerolls for scrappy self-sufficient wanderers.',
  },
};

export function getBuildProfile(id) {
  if (!id) return null;
  return BUILD_PROFILES[id.toLowerCase()] ?? null;
}
