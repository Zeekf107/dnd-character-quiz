// =============================================================================
// Modular "Plug-and-Play" Character Chronicle Builder
// Every section (pronouns, species, lineage, class, subclass, background) is an
// independent template fragment using {subj}, {Subj}, {obj}, {poss}, {Poss},
// and {self} tokens so changing ANY choice updates the story seamlessly.
// =============================================================================

export function getPronouns(presentationId) {
  if (presentationId === 'feminine') {
    return {
      subj: 'she',
      Subj: 'She',
      obj: 'her',
      poss: 'her',
      Poss: 'Her',
      self: 'herself',
      noun: 'heroine',
    };
  }
  return {
    subj: 'he',
    Subj: 'He',
    obj: 'him',
    poss: 'his',
    Poss: 'His',
    self: 'himself',
    noun: 'hero',
  };
}

function interpolate(template, p, vars = {}) {
  return template
    .replaceAll('{subj}', p.subj)
    .replaceAll('{Subj}', p.Subj)
    .replaceAll('{obj}', p.obj)
    .replaceAll('{poss}', p.poss)
    .replaceAll('{Poss}', p.Poss)
    .replaceAll('{self}', p.self)
    .replaceAll('{noun}', p.noun)
    .replaceAll('{name}', vars.name || 'This adventurer');
}

const SPECIES_FRAGMENTS = {
  aasimar:
    '{name} is an Aasimar, a mortal carrying a quiet spark of the Upper Planes. Whether {poss} gaze shimmers with celestial light or veiled purpose, {subj} walks between ordinary ambition and otherworldly destiny, shrugging off radiant and necrotic harm while mending wounds with a touch.',
  dragonborn:
    '{name} is a Dragonborn, bearing proud ridged scales, swept horns, and the unmistakable presence of ancient draconic blood. Built for both steel and spectacle, {subj} commands elemental breath in battle and will one day unfurl spectral wings to claim the skies.',
  dwarf:
    '{name} is a Dwarf, shaped by mountain stone, stubborn resolve, and forge-tempered grit. Hard to poison and tougher to fell than most folk, {subj} sees deep into pitch darkness and reads tremors through solid stone before an ambush can even spring.',
  elf:
    '{name} is an Elf, graceful and keen-eyed, touched by the ageless wonder of the Feywild. Resistant to charms that bind lesser minds, {subj} restores {poss} spirit in a serene four-hour trance each night and greets every dawn alert and composed.',
  gnome:
    '{name} is a Gnome, small in stature yet brimming with sharp curiosity and bright ingenuity. Quick-witted and surprisingly hard to rattle, {subj} shrugs off hostile enchantments aimed at {poss} mind while finding clever, unexpected solutions to every obstacle.',
  goliath:
    '{name} is a Goliath, a towering figure striding faster than most mortals and carrying the echo of ancient giantkind in {poss} veins. Naturally imposing and athletically relentless, {subj} brings raw physical presence wherever {subj} stands.',
  halfling:
    '{name} is a Halfling, nimble, warmhearted, and blessed with uncanny good fortune. Where disaster threatens to strike others, {subj} somehow finds the lucky break that keeps {poss} stride steady, slipping fearlessly past towering threats.',
  human:
    '{name} is a Human, driven by fierce adaptability and a spirit that refuses to sit idle. Resourceful from the very first day of {poss} journey, {subj} brings well-rounded skill and renewed heroic resolve after every rest.',
  orc:
    '{name} is an Orc, steadfast, fierce, and built to outlast hardship through sheer determination. Gifted with sharp darkvision and sudden bursts of adrenaline, {subj} refuses to stay down when the odds turn dire.',
  tiefling:
    '{name} is a Tiefling, marked by striking horns, sharp poise, and a lower-plane legacy that turns heads in every tavern. Unbothered by skepticism, {subj} channels innate fiendish resilience and subtle otherworldly presence to carve out {poss} own legend.',
};

const LINEAGE_FRAGMENTS = {
  // Aasimar revelations
  'heavenly-wings':
    'As {poss} celestial legacy awakens, luminous spectral wings answer {poss} call, lifting {obj} effortlessly above the fray.',
  'inner-radiance':
    'When pressed to the brink, searing inner radiance blazes from within {obj}, scorching any foe foolish enough to linger close.',
  'necrotic-shroud':
    'Yet {poss} divine spark carries a shadowed edge: dark, ghostly wings and chilling dread erupt around {obj} when {subj} unleashes {poss} true form.',

  // Dragonborn ancestries
  'chromatic-red-gold-brass':
    '{Poss} draconic ancestry burns with fire, letting {obj} shrug off searing heat and unleash roaring flames across the battlefield.',
  'bronze-blue':
    '{Poss} draconic ancestry crackles with lightning, lending {obj} storm-forged resilience and a thunderous, arcing breath.',
  'silver-white':
    '{Poss} draconic ancestry gleams with frost, shielding {obj} from bitter cold while chilling enemies with icy blasts.',
  'black-copper':
    '{Poss} draconic ancestry runs caustic and sharp, granting resistance to corrosion and a fierce acid breath.',
  green:
    '{Poss} draconic ancestry whispers with emerald venom, hardening {obj} against poison and cloaking foes in stinging mist.',

  // Elf lineages
  'high-elf':
    'Raised among the traditions of the High Elves, {subj} attunes to refined arcane magic each dawn, carrying spells of insight and sudden silver-bright steps.',
  'wood-elf':
    'As a Wood Elf, {subj} moves swift as wind beneath the canopy, weaving primal magic that hastens {poss} stride and hides {poss} trail from pursuers.',
  drow:
    'With the heritage of the Drow, {poss} sight pierces deep cavern darkness effortlessly, paired with innate shadow-lit magics of fire and gloom.',

  // Gnome lineages
  'forest-gnome':
    'As a Forest Gnome, {subj} feels right at home among mossy glades—casting playful illusions and trading quiet words with woodland beasts.',
  'rock-gnome':
    'As a Rock Gnome, {subj} loves brass gears, lenses, and clever craft, tinkering together tiny magical clockwork devices on the road.',

  // Goliath giant ancestries
  'cloud-giant':
    'Touched by Cloud Giant magic, {subj} can step straight through drifting mist to reappear across the skirmish in a heartbeat.',
  'fire-giant':
    'Touched by Fire Giant might, {poss} strikes flare with sudden searing heat that scorches steel and hide alike.',
  'frost-giant':
    'Touched by Frost Giant chill, {poss} blows bite like winter wind, slowing every opponent caught in {poss} wake.',
  'hill-giant':
    'Touched by Hill Giant heft, {subj} hits hard enough to knock hulking foes straight off their feet.',
  'stone-giant':
    'Touched by Stone Giant grit, {subj} reacts instinctively to shrug off punishing blows like living granite.',
  'storm-giant':
    'Touched by Storm Giant fury, {subj} answers attacks from afar with booming claps of retributive thunder.',

  // Tiefling fiendish legacies
  abyssal:
    '{Poss} Abyssal legacy courses with chaotic vigor, hardening {obj} against venom and fueling caustic planar magic.',
  chthonic:
    '{Poss} Chthonic legacy carries the chill of the underworld, shielding {obj} from necrotic harm while drawing on somber soul-magic.',
  infernal:
    '{Poss} Infernal legacy burns with disciplined Nine Hells heritage, resisting flame and striking back with sharp bursts of hellfire.',
};

const CLASS_FRAGMENTS = {
  barbarian:
    'In battle, {subj} fights as a Barbarian, unleashing primal Rage to weather brutal blows and shatter defenses with relentless martial force.',
  bard:
    'In battle and at court, {subj} carries the mantle of a Bard, weaving music, wit, and arcane inspiration to lift allies and bend the rhythm of every encounter.',
  cleric:
    'Guided by sacred conviction, {subj} serves as a Cleric—an armored conduit of restorative miracles, protective wards, and radiant wrath.',
  druid:
    'Attuned to the living world, {subj} walks the path of a Druid, shaping storms, shifting into wild forms, and commanding untamed terrain with quiet mastery.',
  fighter:
    'Disciplined and dependable, {subj} fights as a Fighter, mastering steel, timing, and decisive bursts of speed when a skirmish hangs in the balance.',
  monk:
    'Swift as a drawn breath, {subj} trains as a Monk, turning discipline, agility, and focused strikes into breathtaking flurries of motion.',
  paladin:
    'Bound by a solemn oath, {subj} stands as a Paladin, anchoring the front line with stalwart armor, healing hands, and radiant smites.',
  ranger:
    'Sharp-eyed and self-reliant, {subj} roams as a Ranger, blending keen frontier tracking, decisive ranged or close strikes, and practical primal magic.',
  rogue:
    'Patient and surgical, {subj} thrives as a Rogue, exploiting every opening, slipping past peril unseen, and turning timing into devastating precision.',
  sorcerer:
    'Magic burns naturally inside {poss} veins as a Sorcerer, allowing {obj} to bend and reshape spells on instinct for explosive, rule-breaking moments.',
  warlock:
    'Marked by an otherworldly pact, {subj} wields power as a Warlock, customizing arcane gifts and eldritch strikes that return fresh after every brief respite.',
  wizard:
    'Armed with sharp intellect and a carefully kept spellbook, {subj} studies as a Wizard, always searching for the exact arcane formula to turn the tide.',
};

const CLASS_FEATURE_CLAUSE = (classChoice, classFeature) => {
  if (!classFeature) return '';
  const desc = classFeature.summary
    ? classFeature.summary.charAt(0).toLowerCase() + classFeature.summary.slice(1).replace(/\.$/, '')
    : 'a signature Level 1 calling';
  if (classChoice?.id === 'cleric') {
    return `Sworn to the ${classFeature.name} Divine Order, {poss} sacred training emphasizes: ${desc}.`;
  }
  if (classChoice?.id === 'warlock') {
    return `Bound by the ${classFeature.name} Eldritch Invocation, {poss} pact grants: ${desc}.`;
  }
  return `Guided by ${classFeature.name}, {poss} path emphasizes: ${desc}.`;
};

/**
 * Generates an array of cohesive, modular narrative paragraphs from the current character selections.
 * Each paragraph updates independently whenever any single choice changes.
 */
export function buildCharacterNarrative(character, rawName = '') {
  const name = (rawName || '').trim() || 'This unnamed adventurer';
  const p = getPronouns(character.presentation?.id);
  const paragraphs = [];

  // Module 1: Species + Lineage
  if (character.species) {
    const speciesText =
      SPECIES_FRAGMENTS[character.species.id] ||
      `{name} is a ${character.species.name}, carrying the proud traits and heritage of {poss} people.`;
    const lineageText =
      character.lineage && character.lineage.id !== 'standard-lineage'
        ? LINEAGE_FRAGMENTS[character.lineage.id] ||
          `{Poss} ${character.lineage.name} lineage further sets {obj} apart with distinctive gifts.`
        : '';

    const combined = [speciesText, lineageText].filter(Boolean).join(' ');
    paragraphs.push({
      id: 'heritage',
      label: 'Heritage & Lineage',
      text: interpolate(combined, p, { name }),
    });
  }

  // Module 2: Class + Level 1 Class Feature (Divine Order / Eldritch Invocation)
  if (character.classChoice) {
    const classText =
      CLASS_FRAGMENTS[character.classChoice.id] ||
      `{subj} fights as a ${character.classChoice.name}, bringing vital strength to any adventuring party.`;
    const featureText = character.classFeature
      ? CLASS_FEATURE_CLAUSE(character.classChoice, character.classFeature)
      : '';
    const combined = [classText, featureText].filter(Boolean).join(' ');
    paragraphs.push({
      id: 'vocation',
      label: 'Class & Path',
      text: interpolate(combined, p, { name }),
    });
  }

  // Module 3: Background + Origin Feat
  if (character.background) {
    const bgSummary = character.background.summary
      ? character.background.summary.charAt(0).toLowerCase() +
        character.background.summary.slice(1).replace(/\.$/, '')
      : 'hard-won experience before setting out';
    const bgText = `Before taking up the adventurer’s road, {subj} lived as a ${character.background.name} — ${bgSummary}. That past still sharpens {poss} edge today through the ${character.background.originFeat} feat, preparing {obj} for whatever legend awaits ahead.`;
    paragraphs.push({
      id: 'origin',
      label: 'Origin & Edge',
      text: interpolate(bgText, p, { name }),
    });
  }

  return paragraphs;
}
