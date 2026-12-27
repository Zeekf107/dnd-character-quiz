import { DM_CONFIG } from '../data/dndData';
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
import { buildCharacterNarrative } from './narrativeBuilder';

export function resolveCharacterName(rawName) {
  const trimmed = (rawName || '').trim();
  return trimmed.length > 0 ? trimmed : 'Unnamed Adventurer';
}

export function formatBuildSummary(character, rawName, customPresentationNote = '') {
  const name = resolveCharacterName(rawName);
  const presentation = character.presentation
    ? character.presentation.id === 'custom' && customPresentationNote.trim()
      ? `Custom (${customPresentationNote.trim()})`
      : `${character.presentation.name} [${character.presentation.tag}]`
    : 'Not selected';

  const species = character.species ? character.species.name : 'Not selected';
  const lineage = character.lineage
    ? character.lineage.name
    : character.species && (!character.species.lineages || character.species.lineages.length === 0)
      ? 'Standard Lineage'
      : 'Standard Lineage';

  const cls = character.classChoice ? character.classChoice.name : 'Not selected';
  const background = character.background ? character.background.name : 'Not selected';
  const originFeat = character.background ? character.background.originFeat : '—';
  const primaryStat = character.classChoice ? character.classChoice.primaryStat : '—';
  const role = character.classChoice ? character.classChoice.role : '—';
  const hitDie = character.classChoice ? character.classChoice.hitDie : '—';

  const lines = [
    `=== D&D 5e (2024) LEVEL 1 CHARACTER ===`,
    `Character Name : ${name}`,
    `Campaign       : ${DM_CONFIG.campaignTitle}`,
    `Gender         : ${presentation}`,
    `Species        : ${species}`,
    `Lineage        : ${lineage}`,
    `Class          : ${cls} (Lv 1 | Primary: ${primaryStat} | Hit Die: ${hitDie})`,
    ...(character.classFeature
      ? [
          `${
            character.classChoice?.id === 'cleric'
              ? 'Divine Order   '
              : character.classChoice?.id === 'warlock'
                ? 'Invocation     '
                : 'Class Feature  '
          }: ${character.classFeature.name}`,
        ]
      : []),
    `Combat Role    : ${role}`,
    `Background     : ${background}`,
    `Origin Feat    : ${originFeat}`,
  ];

  // Ability Scores
  if (character.stats?.base) {
    const statLine = STAT_CODES.map((code) => {
      const total = (character.stats.base[code] ?? 8) + (character.stats.bonuses?.[code] ?? 0);
      return `${code} ${total} (${formatModifier(total)})`;
    }).join(' | ');
    lines.push(`Ability Scores : ${statLine}`);
  }

  // Proficiencies
  const bgSkills = character.background?.skills
    ? character.background.skills.split(',').map((s) => s.trim()).filter(Boolean)
    : [];
  const allSkills = Array.from(
    new Set([
      ...bgSkills,
      ...(character.proficiencies?.classSkills || []),
      ...(character.proficiencies?.speciesSkill ? [character.proficiencies.speciesSkill] : []),
      ...(character.proficiencies?.skilledSkills || []),
    ]),
  ).sort();
  if (allSkills.length > 0) {
    lines.push(`Skills         : ${allSkills.join(', ')}`);
  }
  if (character.proficiencies?.expertiseSkills?.length > 0) {
    lines.push(`Expertise      : ${character.proficiencies.expertiseSkills.join(', ')}`);
  }
  if (character.background?.tool) {
    lines.push(`Tool Prof.     : ${character.background.tool}`);
  }

  // Level 1 Spells
  const autoSpells = getAutomaticSpeciesSpells(character.species, character.lineage).map(
    (s) => s.name,
  );
  const cantrips = [
    ...autoSpells,
    ...(character.spells?.classCantrips || []),
    ...(character.spells?.featCantrips || []),
  ];
  const level1Spells = [
    ...(character.spells?.classLevel1 || []),
    ...(character.spells?.featLevel1 || []),
  ];
  if (cantrips.length > 0) {
    lines.push(`Cantrips       : ${Array.from(new Set(cantrips)).join(', ')}`);
  }
  if (level1Spells.length > 0) {
    lines.push(`1st-Lvl Spells : ${Array.from(new Set(level1Spells)).join(', ')}`);
  }

  // Starting Gear & AC
  if (character.gear || character.stats?.base) {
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
    const hpInfo = calculateLevel1Hp(character, finalStats);
    const armorLabel = `${armorObj?.name || 'Unarmored'}${character.gear?.shield ? ' + Shield' : ''} (AC ${acInfo.ac})`;
    lines.push(`Max HP (Lv 1)  : ${hpInfo.hp} [${hpInfo.formula}]`);
    lines.push(`Armor & AC     : ${armorLabel}`);
    if (character.gear?.weapons?.length > 0) {
      lines.push(`Weapons        : ${character.gear.weapons.join(', ')}`);
    }
    if (character.gear?.instruments?.length > 0) {
      lines.push(`Instruments    : ${character.gear.instruments.join(', ')}`);
    }
  }

  const narrative = buildCharacterNarrative(character, rawName);
  if (narrative.length > 0) {
    lines.push('');
    lines.push(`--- CHARACTER CHRONICLE ---`);
    for (const section of narrative) {
      lines.push(section.text);
      lines.push('');
    }
  }

  lines.push(`=======================================`);
  lines.push(`Forged with Chronicles of the Realm (2024 Rules)`);

  return lines.join('\n');
}

export function buildMailtoLink(character, rawName, customPresentationNote = '') {
  const name = resolveCharacterName(rawName);
  const subject = `[D&D 2024 Lv1] ${name} — ${character.species?.name || 'Hero'} ${character.classChoice?.name || ''}`.trim();
  const body = formatBuildSummary(character, rawName, customPresentationNote);

  return `mailto:${encodeURIComponent(DM_CONFIG.dmEmail)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export async function sendBuildToDM(character, rawName, customPresentationNote = '') {
  const name = resolveCharacterName(rawName);
  const summary = formatBuildSummary(character, rawName, customPresentationNote);

  if (DM_CONFIG.submissionMode === 'formspree' && DM_CONFIG.formspreeEndpoint) {
    const res = await fetch(DM_CONFIG.formspreeEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        characterName: name,
        level: 1,
        summary,
        species: character.species?.name,
        lineage: character.lineage?.name || 'Standard Lineage',
        className: character.classChoice?.name,
        background: character.background?.name,
      }),
    });
    if (!res.ok) {
      throw new Error('Failed to send build via Formspree endpoint.');
    }
    return { method: 'formspree', ok: true };
  }

  const mailtoUrl = buildMailtoLink(character, rawName, customPresentationNote);
  window.location.href = mailtoUrl;
  return { method: 'mailto', ok: true, mailtoUrl };
}
