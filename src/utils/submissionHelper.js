import { DM_CONFIG } from '../data/dndData';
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
      : 'None';

  const cls = character.classChoice ? character.classChoice.name : 'Not selected';
  const subclass = character.subclass ? character.subclass.name : 'Not selected';
  const background = character.background ? character.background.name : 'Not selected';
  const originFeat = character.background ? character.background.originFeat : '—';
  const primaryStat = character.classChoice ? character.classChoice.primaryStat : '—';
  const role = character.classChoice ? character.classChoice.role : '—';
  const hitDie = character.classChoice ? character.classChoice.hitDie : '—';

  const lines = [
    `=== D&D 5e (2024) CHARACTER CONCEPT ===`,
    `Character Name : ${name}`,
    `Campaign       : ${DM_CONFIG.campaignTitle}`,
    `Gender         : ${presentation}`,
    `Species        : ${species}`,
    `Lineage        : ${lineage}`,
    `Class          : ${cls} (Primary: ${primaryStat} | Hit Die: ${hitDie})`,
    `Subclass (Lv3) : ${subclass}`,
    `Combat Role    : ${role}`,
    `Background     : ${background}`,
    `Origin Feat    : ${originFeat}`,
  ];

  if (character.background) {
    lines.push(`Skills         : ${character.background.skills}`);
    lines.push(`Ability Boosts : ${character.background.stats}`);
    lines.push(`Tool Prof.     : ${character.background.tool}`);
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
  const subject = `[D&D 2024 Build] ${name} — ${character.species?.name || 'Hero'} ${character.classChoice?.name || ''}`.trim();
  const body = formatBuildSummary(character, rawName, customPresentationNote);

  return `mailto:${encodeURIComponent(DM_CONFIG.dmEmail)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/**
 * Unified submission helper.
 * Default mode is zero-cost `mailto:`. To upgrade to Formspree or EmailJS later:
 *   1. Update DM_CONFIG.submissionMode in src/data/dndData.js
 *   2. Add your endpoint URL in DM_CONFIG.formspreeEndpoint
 *   3. Handle the response right here!
 */
export async function sendBuildToDM(character, rawName, customPresentationNote = '') {
  const name = resolveCharacterName(rawName);
  const summary = formatBuildSummary(character, rawName, customPresentationNote);

  if (DM_CONFIG.submissionMode === 'formspree' && DM_CONFIG.formspreeEndpoint) {
    const res = await fetch(DM_CONFIG.formspreeEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        characterName: name,
        summary,
        species: character.species?.name,
        lineage: character.lineage?.name || 'Standard Lineage',
        className: character.classChoice?.name,
        subclass: character.subclass?.name,
        background: character.background?.name,
      }),
    });
    if (!res.ok) {
      throw new Error('Failed to send build via Formspree endpoint.');
    }
    return { method: 'formspree', ok: true };
  }

  // Zero-cost default: open pre-filled email client via mailto:
  const mailtoUrl = buildMailtoLink(character, rawName, customPresentationNote);
  window.location.href = mailtoUrl;
  return { method: 'mailto', ok: true, mailtoUrl };
}
