import { jsPDF } from 'jspdf';
import { DM_CONFIG, getBuildProfile } from '../data/dndData';
import {
  ARMOR_CATALOG,
  calculateArmorClass,
  calculateLevel1Hp,
  WEAPON_CATALOG,
} from '../data/gearData';
import {
  ALL_SKILLS,
  BACKGROUND_MAGIC_INITIATE,
  CLASS_PROFICIENCIES,
  CLASS_SPELLCASTING_LV1,
  getAutomaticSpeciesSpells,
  getStatModifier,
  parseStatCodes,
  STAT_CODES,
} from '../data/level1Data';
import { buildCharacterNarrative } from './narrativeBuilder';
import { getPortraitUrl, resolveLineagePortraitKey } from './portraitRegistry';
import { resolveCharacterName } from './submissionHelper';

const PROF_BONUS = 2; // Level 1 proficiency bonus

// Theme palette — dark slate headers with printable warm-parchment body
const COLORS = {
  slateDark: [20, 29, 38],     // #141D26
  slateMid: [36, 59, 74],      // #243B4A
  gold: [190, 148, 72],        // #BE9448
  goldLight: [230, 198, 126],  // #E6C67E
  violet: [109, 69, 199],      // #6D45C7
  violetSoft: [238, 232, 252], // #EEE8FC
  parchment: [250, 247, 240],  // #FAF7F0
  cardBg: [255, 255, 255],     // #FFFFFF
  line: [205, 196, 178],       // #CDC4B2
  ink: [26, 35, 43],           // #1A232B
  muted: [92, 108, 122],       // #5C6C7A
  cream: [255, 244, 214],      // #FFF4D6
  emerald: [16, 128, 92],      // #10805C
  redSoft: [180, 56, 56],      // #B43838
};

function sanitizeFilename(name) {
  return (name || 'Unnamed_Adventurer')
    .trim()
    .replace(/[^a-zA-Z0-9_-]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 50) || 'Unnamed_Adventurer';
}

function loadImageAsDataUrl(src) {
  return new Promise((resolve) => {
    if (!src) {
      resolve(null);
      return;
    }
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const size = 256;
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#141D26';
        ctx.fillRect(0, 0, size, size);

        // Center-crop square cover fit
        const scale = Math.max(size / img.width, size / img.height);
        const w = img.width * scale;
        const h = img.height * scale;
        ctx.drawImage(img, (size - w) / 2, (size - h) / 2, w, h);
        resolve(canvas.toDataURL('image/jpeg', 0.88));
      } catch {
        resolve(null);
      }
    };
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function drawSectionHeader(doc, x, y, w, title) {
  doc.setFillColor(...COLORS.slateMid);
  doc.rect(x, y, w, 17, 'F');
  doc.setDrawColor(...COLORS.gold);
  doc.setLineWidth(0.8);
  doc.line(x, y + 17, x + w, y + 17);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.2);
  doc.setTextColor(...COLORS.goldLight);
  doc.text(title.toUpperCase(), x + 7, y + 11.5);
  return y + 17;
}

function drawCard(doc, x, y, w, h, borderColor = COLORS.line, fillColor = COLORS.cardBg) {
  doc.setFillColor(...fillColor);
  doc.setDrawColor(...borderColor);
  doc.setLineWidth(0.8);
  doc.roundedRect(x, y, w, h, 3, 3, 'FD');
}

function signed(num) {
  return num >= 0 ? `+${num}` : `${num}`;
}

/**
 * Generates and downloads a formatted 2-page D&D 5e (2024 rules) Level 1
 * Character Sheet PDF populated with all of the player's choices.
 */
export async function exportCharacterSheetPdf(
  character,
  rawName,
  customPresentationNote = '',
) {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'pt',
    format: 'letter', // 612 x 792 pt
  });

  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();
  const margin = 30;
  const contentW = pageW - margin * 2;

  const charName = resolveCharacterName(rawName);
  const cls = character.classChoice;
  const species = character.species;
  const lineage = character.lineage;
  const bg = character.background;
  const feature = character.classFeature;

  const presentationText = character.presentation
    ? character.presentation.id === 'custom' && customPresentationNote.trim()
      ? `Custom (${customPresentationNote.trim()})`
      : character.presentation.name
    : '—';

  const finalStats = Object.fromEntries(
    STAT_CODES.map((code) => [
      code,
      (character.stats?.base?.[code] ?? 8) + (character.stats?.bonuses?.[code] ?? 0),
    ]),
  );
  const primaryCodes = new Set(parseStatCodes(cls?.primaryStat || ''));
  const acInfo = calculateArmorClass(
    cls?.id,
    character.gear?.armorId,
    character.gear?.shield,
    finalStats,
  );
  const hpInfo = calculateLevel1Hp(character, finalStats);
  const armorObj = ARMOR_CATALOG.find((a) => a.id === character.gear?.armorId);
  const speed = lineage?.id === 'wood-elf' ? '35 ft' : species?.speed || '30 ft';
  const initMod = getStatModifier(finalStats.DEX);

  const classProf = CLASS_PROFICIENCIES[cls?.id];
  const saveSet = new Set(classProf?.saves || []);
  const bgSkills = bg?.skills
    ? bg.skills.split(',').map((s) => s.trim()).filter(Boolean)
    : [];
  const proficientSet = new Set([
    ...bgSkills,
    ...(character.proficiencies?.classSkills || []),
    ...(character.proficiencies?.speciesSkill ? [character.proficiencies.speciesSkill] : []),
    ...(character.proficiencies?.skilledSkills || []),
  ]);
  const expertiseSet = new Set(character.proficiencies?.expertiseSkills || []);
  const isThaumaturge = cls?.id === 'cleric' && feature?.id === 'thaumaturge';
  const thaumaturgeBonus = isThaumaturge ? Math.max(1, getStatModifier(finalStats.WIS)) : 0;

  // Load portrait (prefer species/subrace portrait, fallback to class emblem)
  const lineageKey = resolveLineagePortraitKey(
    species?.id,
    lineage?.id,
    character.presentation?.id,
  );
  const portraitSrc =
    getPortraitUrl(lineageKey) || getPortraitUrl(cls?.portraitKey) || null;
  const portraitDataUrl = await loadImageAsDataUrl(portraitSrc);

  // =========================================================================
  // PAGE 1 — CORE CHARACTER SHEET
  // =========================================================================
  doc.setFillColor(...COLORS.parchment);
  doc.rect(0, 0, pageW, pageH, 'F');

  // Outer decorative frame
  doc.setDrawColor(...COLORS.gold);
  doc.setLineWidth(1.4);
  doc.rect(14, 14, pageW - 28, pageH - 28);
  doc.setDrawColor(...COLORS.slateMid);
  doc.setLineWidth(0.5);
  doc.rect(18, 18, pageW - 36, pageH - 36);

  // Header Banner
  const bannerY = margin;
  const bannerH = 92;
  doc.setFillColor(...COLORS.slateDark);
  doc.rect(margin, bannerY, contentW, bannerH, 'F');
  doc.setDrawColor(...COLORS.gold);
  doc.setLineWidth(1.5);
  doc.rect(margin, bannerY, contentW, bannerH);

  // Portrait Box in TOP-LEFT corner of banner
  const portSize = 72;
  const portX = margin + 10;
  const portY = bannerY + 10;
  doc.setFillColor(...COLORS.slateMid);
  doc.rect(portX - 2, portY - 2, portSize + 4, portSize + 4, 'F');
  doc.setDrawColor(...COLORS.goldLight);
  doc.setLineWidth(1.2);
  doc.rect(portX - 2, portY - 2, portSize + 4, portSize + 4);
  if (portraitDataUrl) {
    doc.addImage(portraitDataUrl, 'JPEG', portX, portY, portSize, portSize);
  } else {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(...COLORS.goldLight);
    doc.text('PORTRAIT', portX + portSize / 2, portY + portSize / 2 + 3, { align: 'center' });
  }

  // Banner Info to the right of the top-left portrait
  const textX = portX + portSize + 14;
  const textMaxW = contentW - (textX - margin) - 12;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(...COLORS.goldLight);
  doc.text(
    `D&D 5E (2024 RULES) • LEVEL 1 CHARACTER SHEET • ${DM_CONFIG.campaignTitle.toUpperCase()}`,
    textX,
    bannerY + 16,
    { maxWidth: textMaxW },
  );

  doc.setFont('times', 'bold');
  doc.setFontSize(22);
  doc.setTextColor(...COLORS.cream);
  doc.text(charName, textX, bannerY + 38, { maxWidth: textMaxW });

  // Compact metadata grid inside banner
  const metaY = bannerY + 54;
  const colStep = textMaxW / 3;
  const featureLabel =
    cls?.id === 'cleric'
      ? `Order: ${feature?.name || '—'}`
      : cls?.id === 'warlock'
        ? `Invoc: ${feature?.name || '—'}`
        : null;

  const metaItems = [
    ['CLASS & LEVEL', `${cls?.name || '—'} • Lv 1${featureLabel ? ` (${featureLabel})` : ''}`],
    ['SPECIES & LINEAGE', `${species?.name || '—'}${lineage && lineage.id !== 'standard-lineage' ? ` (${lineage.name})` : ''}`],
    ['BACKGROUND / FEAT', `${bg?.name || '—'} • ${bg?.originFeat || '—'}`],
  ];
  metaItems.forEach(([label, val], idx) => {
    const mx = textX + idx * colStep;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6.2);
    doc.setTextColor(...COLORS.goldLight);
    doc.text(label, mx, metaY);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(235, 240, 245);
    const lines = doc.splitTextToSize(val, colStep - 8);
    doc.text(lines.slice(0, 2), mx, metaY + 10);
  });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(6.5);
  doc.setTextColor(180, 198, 212);
  doc.text(
    `Presentation: ${presentationText}   |   Role: ${cls?.role || '—'}   |   Primary: ${cls?.primaryStat || '—'}`,
    textX,
    bannerY + bannerH - 7,
    { maxWidth: textMaxW },
  );

  // Vitals Strip
  const vitalsY = bannerY + bannerH + 12;
  const vitalsH = 48;
  const vitals = [
    { label: 'ARMOR CLASS', value: `${acInfo.ac}`, sub: acInfo.formula },
    { label: 'MAX HP (LV 1)', value: `${hpInfo.hp}`, sub: hpInfo.formula },
    { label: 'INITIATIVE', value: signed(initMod), sub: 'DEX modifier' },
    { label: 'SPEED', value: speed, sub: species?.name || 'Base speed' },
    { label: 'PROF. BONUS', value: `+${PROF_BONUS}`, sub: 'Level 1' },
    { label: 'HIT DIE', value: `1${cls?.hitDie || 'd8'}`, sub: cls?.name || 'Class' },
  ];
  const vGap = 7;
  const vW = (contentW - vGap * (vitals.length - 1)) / vitals.length;
  vitals.forEach((v, i) => {
    const vx = margin + i * (vW + vGap);
    const highlightBorder =
      i === 0 ? COLORS.gold : i === 1 ? COLORS.emerald : COLORS.slateMid;
    drawCard(doc, vx, vitalsY, vW, vitalsH, highlightBorder, COLORS.cardBg);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(5.8);
    doc.setTextColor(...COLORS.muted);
    doc.text(v.label, vx + vW / 2, vitalsY + 11, { align: 'center' });

    doc.setFont('times', 'bold');
    doc.setFontSize(17);
    doc.setTextColor(...COLORS.ink);
    doc.text(v.value, vx + vW / 2, vitalsY + 30, { align: 'center' });

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(5.3);
    doc.setTextColor(...COLORS.muted);
    const subLines = doc.splitTextToSize(v.sub, vW - 6);
    doc.text(subLines[0] || '', vx + vW / 2, vitalsY + 41, { align: 'center' });
  });

  // Main Two-Column Body on Page 1
  const bodyY = vitalsY + vitalsH + 14;
  const leftW = 166;
  const rightX = margin + leftW + 14;
  const rightW = contentW - leftW - 14;

  // LEFT COLUMN: Ability Scores + Saving Throws + Tool Profs
  let ly = bodyY;
  ly = drawSectionHeader(doc, margin, ly, leftW, 'Ability Scores');
  ly += 6;

  STAT_CODES.forEach((code) => {
    const base = character.stats?.base?.[code] ?? 8;
    const bonus = character.stats?.bonuses?.[code] ?? 0;
    const total = base + bonus;
    const mod = getStatModifier(total);
    const isPrimary = primaryCodes.has(code);

    drawCard(
      doc,
      margin,
      ly,
      leftW,
      46,
      isPrimary ? COLORS.gold : COLORS.line,
      isPrimary ? [255, 251, 240] : COLORS.cardBg,
    );

    // Modifier circle badge
    doc.setFillColor(...(isPrimary ? COLORS.slateDark : COLORS.slateMid));
    doc.circle(margin + 28, ly + 23, 15, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.setTextColor(...COLORS.goldLight);
    doc.text(signed(mod), margin + 28, ly + 27, { align: 'center' });

    // Code + label
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(...COLORS.ink);
    doc.text(code + (isPrimary ? ' ★' : ''), margin + 52, ly + 19);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.2);
    doc.setTextColor(...COLORS.muted);
    doc.text(
      `Base ${base}${bonus ? ` + Origin ${bonus}` : ''}`,
      margin + 52,
      ly + 32,
    );

    // Total score box on right
    doc.setFont('times', 'bold');
    doc.setFontSize(18);
    doc.setTextColor(...COLORS.ink);
    doc.text(`${total}`, margin + leftW - 14, ly + 29, { align: 'right' });

    ly += 51;
  });

  // Saving Throws
  ly += 6;
  ly = drawSectionHeader(doc, margin, ly, leftW, 'Saving Throws');
  ly += 6;
  drawCard(doc, margin, ly, leftW, 98, COLORS.line, COLORS.cardBg);
  STAT_CODES.forEach((code, idx) => {
    const sy = ly + 15 + idx * 14.5;
    const isProf = saveSet.has(code);
    const val = getStatModifier(finalStats[code]) + (isProf ? PROF_BONUS : 0);

    doc.setDrawColor(...COLORS.slateMid);
    doc.setLineWidth(0.8);
    if (isProf) {
      doc.setFillColor(...COLORS.slateMid);
      doc.circle(margin + 14, sy - 2.5, 3.3, 'FD');
    } else {
      doc.circle(margin + 14, sy - 2.5, 3.3, 'S');
    }

    doc.setFont('helvetica', isProf ? 'bold' : 'normal');
    doc.setFontSize(8.2);
    doc.setTextColor(...COLORS.ink);
    doc.text(code, margin + 25, sy);
    doc.text(signed(val), margin + leftW - 12, sy, { align: 'right' });
  });
  ly += 108;

  // Proficiencies Summary (Tools / Languages / Armor / Weapons)
  const profBoxH = Math.max(70, pageH - 28 - ly);
  ly = drawSectionHeader(doc, margin, ly, leftW, 'Training & Tools');
  ly += 6;
  drawCard(doc, margin, ly, leftW, profBoxH - 23, COLORS.line, COLORS.cardBg);
  let ty = ly + 13;
  const armorTraining = [
    ...(classProf?.armor || []),
    ...(cls?.id === 'cleric' && feature?.id === 'protector' ? ['Heavy Armor'] : []),
  ];
  const weaponTraining = [
    ...(classProf?.weapons || []),
    ...(cls?.id === 'cleric' && feature?.id === 'protector' ? ['Martial Weapons'] : []),
  ];
  const trainingLines = [
    ['Armor', Array.from(new Set(armorTraining)).join(', ') || 'None'],
    ['Weapons', Array.from(new Set(weaponTraining)).join(', ') || 'Simple'],
    ['Tool', bg?.tool || '—'],
    ...(character.gear?.instruments?.length
      ? [['Instruments', character.gear.instruments.join(', ')]]
      : []),
  ];
  trainingLines.forEach(([k, v]) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6.5);
    doc.setTextColor(...COLORS.violet);
    doc.text(`${k.toUpperCase()}:`, margin + 9, ty);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.1);
    doc.setTextColor(...COLORS.ink);
    const wrapped = doc.splitTextToSize(v, leftW - 18);
    doc.text(wrapped, margin + 9, ty + 9);
    ty += 10 + wrapped.length * 8.5;
  });

  // RIGHT COLUMN: Skills (All 18) + Weapons Table + Armor & Shield
  let ry = bodyY;
  ry = drawSectionHeader(doc, rightX, ry, rightW, 'Skills (All 18 • ★ = Expertise)');
  ry += 6;

  const skillRowH = 14.3;
  const skillsBoxH = ALL_SKILLS.length * skillRowH + 14;
  drawCard(doc, rightX, ry, rightW, skillsBoxH, COLORS.line, COLORS.cardBg);

  ALL_SKILLS.forEach((skill, idx) => {
    const sy = ry + 13 + idx * skillRowH;
    const isProf = proficientSet.has(skill.name);
    const isExp = expertiseSet.has(skill.name);
    const extraBonus =
      isThaumaturge && (skill.name === 'Arcana' || skill.name === 'Religion')
        ? thaumaturgeBonus
        : 0;
    const total =
      getStatModifier(finalStats[skill.stat]) +
      (isProf ? (isExp ? PROF_BONUS * 2 : PROF_BONUS) : 0) +
      extraBonus;

    // Alternating subtle row tint
    if (idx % 2 === 1) {
      doc.setFillColor(246, 244, 238);
      doc.rect(rightX + 3, sy - 9.5, rightW - 6, skillRowH, 'F');
    }

    doc.setDrawColor(...COLORS.slateMid);
    doc.setLineWidth(0.75);
    if (isProf) {
      doc.setFillColor(...(isExp ? COLORS.violet : COLORS.slateMid));
      doc.circle(rightX + 13, sy - 2.5, 3.2, 'FD');
    } else {
      doc.circle(rightX + 13, sy - 2.5, 3.2, 'S');
    }

    doc.setFont('helvetica', isProf ? 'bold' : 'normal');
    doc.setFontSize(8);
    doc.setTextColor(...COLORS.ink);
    const extraTag = extraBonus ? ` (+WIS)` : '';
    doc.text(`${skill.name}${isExp ? ' ★' : ''}${extraTag}`, rightX + 24, sy);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.6);
    doc.setTextColor(...COLORS.muted);
    doc.text(`(${skill.stat})`, rightX + rightW - 58, sy);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.2);
    doc.setTextColor(...(isExp ? COLORS.violet : isProf ? COLORS.emerald : COLORS.ink));
    doc.text(signed(total), rightX + rightW - 12, sy, { align: 'right' });
  });

  ry += skillsBoxH + 10;

  // Starting Weapons & Attacks
  ry = drawSectionHeader(doc, rightX, ry, rightW, 'Starting Weapons & Attacks');
  ry += 6;
  const selectedWeapons = (character.gear?.weapons || []).map(
    (name) => WEAPON_CATALOG.find((w) => w.name === name) || { name, damage: '—', mastery: '—', properties: '—' },
  );
  const atkBoxH = Math.max(82, 24 + Math.max(1, selectedWeapons.length) * 24);
  drawCard(doc, rightX, ry, rightW, atkBoxH, COLORS.line, COLORS.cardBg);

  // Table header
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(6.2);
  doc.setTextColor(...COLORS.muted);
  doc.text('WEAPON', rightX + 10, ry + 13);
  doc.text('DAMAGE', rightX + 128, ry + 13);
  doc.text('MASTERY', rightX + 204, ry + 13);
  doc.text('PROPERTIES', rightX + 258, ry + 13);
  doc.setDrawColor(...COLORS.line);
  doc.line(rightX + 8, ry + 17, rightX + rightW - 8, ry + 17);

  if (selectedWeapons.length === 0) {
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(8);
    doc.setTextColor(...COLORS.muted);
    doc.text('No starting weapons selected.', rightX + 10, ry + 36);
  } else {
    selectedWeapons.forEach((w, idx) => {
      const wy = ry + 31 + idx * 24;
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.2);
      doc.setTextColor(...COLORS.ink);
      doc.text(w.name, rightX + 10, wy);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.6);
      doc.text(w.damage, rightX + 128, wy);

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7);
      doc.setTextColor(...COLORS.violet);
      doc.text(w.mastery, rightX + 204, wy);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(6.6);
      doc.setTextColor(...COLORS.muted);
      const propLines = doc.splitTextToSize(w.properties || '—', rightW - 268);
      doc.text(propLines[0] || '—', rightX + 258, wy);

      if (idx < selectedWeapons.length - 1) {
        doc.setDrawColor(232, 226, 214);
        doc.line(rightX + 8, wy + 7, rightX + rightW - 8, wy + 7);
      }
    });
  }

  ry += atkBoxH + 10;

  // Armor & Shield Equipped
  ry = drawSectionHeader(doc, rightX, ry, rightW, 'Equipped Armor & Gear');
  ry += 6;
  const gearRemH = Math.max(54, pageH - 28 - ry);
  drawCard(doc, rightX, ry, rightW, gearRemH, COLORS.line, COLORS.cardBg);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(...COLORS.ink);
  const armorLine = `${armorObj?.name || 'Unarmored'}${character.gear?.shield ? ' + Shield (+2 AC)' : ''}  —  AC ${acInfo.ac}`;
  doc.text(armorLine, rightX + 10, ry + 16);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.2);
  doc.setTextColor(...COLORS.muted);
  doc.text(`Formula: ${acInfo.formula}`, rightX + 10, ry + 28);
  if (armorObj?.note) {
    const noteLines = doc.splitTextToSize(armorObj.note, rightW - 20);
    doc.text(noteLines.slice(0, 2), rightX + 10, ry + 40);
  }

  // Page 1 footer
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(6.5);
  doc.setTextColor(...COLORS.muted);
  doc.text(
    `Chronicles of the Realm • Page 1 of 2 • Forged for ${DM_CONFIG.dmEmail}`,
    pageW / 2,
    pageH - 20,
    { align: 'center' },
  );

  // =========================================================================
  // PAGE 2 — SPELLS, CLASS FEATURE, CHRONICLE, BUILD PROFILE & DM NOTES
  // =========================================================================
  doc.addPage('letter', 'portrait');
  doc.setFillColor(...COLORS.parchment);
  doc.rect(0, 0, pageW, pageH, 'F');

  doc.setDrawColor(...COLORS.gold);
  doc.setLineWidth(1.4);
  doc.rect(14, 14, pageW - 28, pageH - 28);
  doc.setDrawColor(...COLORS.slateMid);
  doc.setLineWidth(0.5);
  doc.rect(18, 18, pageW - 36, pageH - 36);

  let p2y = margin;

  // Compact Page 2 Header
  doc.setFillColor(...COLORS.slateDark);
  doc.rect(margin, p2y, contentW, 34, 'F');
  doc.setDrawColor(...COLORS.gold);
  doc.setLineWidth(1.2);
  doc.rect(margin, p2y, contentW, 34);
  doc.setFont('times', 'bold');
  doc.setFontSize(14);
  doc.setTextColor(...COLORS.cream);
  doc.text(`${charName} — Spells, Chronicle & Notes`, margin + 12, p2y + 22);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(...COLORS.goldLight);
  doc.text(`${species?.name || ''} ${cls?.name || ''} • LV 1`, margin + contentW - 12, p2y + 21, {
    align: 'right',
  });
  p2y += 46;

  // Level 1 Spellcasting Section
  const baseCast = CLASS_SPELLCASTING_LV1[cls?.id] || null;
  const bgMagic = BACKGROUND_MAGIC_INITIATE[bg?.id] || null;
  const autoSpells = getAutomaticSpeciesSpells(species, lineage);
  const classCantrips = character.spells?.classCantrips || [];
  const featCantrips = character.spells?.featCantrips || [];
  const classLevel1 = character.spells?.classLevel1 || [];
  const featLevel1 = character.spells?.featLevel1 || [];
  const hasAnySpells =
    Boolean(baseCast || bgMagic) ||
    autoSpells.length > 0 ||
    classCantrips.length > 0 ||
    classLevel1.length > 0;

  p2y = drawSectionHeader(doc, margin, p2y, contentW, 'Level 1 Spellcasting');
  p2y += 6;

  if (!hasAnySpells) {
    drawCard(doc, margin, p2y, contentW, 36, COLORS.line, COLORS.cardBg);
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(8.5);
    doc.setTextColor(...COLORS.muted);
    doc.text(
      'No Level 1 spellcasting selected — this hero relies on steel, skill, and grit at Level 1.',
      margin + 12,
      p2y + 22,
    );
    p2y += 46;
  } else {
    const castStat = baseCast?.stat || (cls?.id === 'cleric' ? 'WIS' : null);
    const castMod = castStat ? getStatModifier(finalStats[castStat]) : null;
    const spellDC = castMod !== null ? 8 + PROF_BONUS + castMod : null;
    const spellAtk = castMod !== null ? PROF_BONUS + castMod : null;

    const spellLines = [];
    if (autoSpells.length > 0) {
      spellLines.push([
        'Heritage Spells',
        autoSpells.map((s) => `${s.name} (${s.type})`).join(', '),
      ]);
    }
    const allCantrips = Array.from(new Set([...classCantrips, ...featCantrips]));
    if (allCantrips.length > 0) {
      spellLines.push(['Cantrips', allCantrips.join(', ')]);
    }
    const allL1 = Array.from(new Set([...classLevel1, ...featLevel1]));
    if (allL1.length > 0) {
      spellLines.push(['1st-Level Spells', allL1.join(', ')]);
    }

    const rowHeightEst = spellLines.reduce((acc, [, v]) => {
      const wrapped = doc.splitTextToSize(v, contentW - 120);
      return acc + Math.max(18, wrapped.length * 11 + 8);
    }, 0);
    const cardH = Math.max(46, (castStat ? 28 : 10) + rowHeightEst);
    drawCard(doc, margin, p2y, contentW, cardH, COLORS.violet, COLORS.cardBg);

    let sy = p2y + 14;
    if (castStat) {
      doc.setFillColor(...COLORS.violetSoft);
      doc.rect(margin + 6, p2y + 5, contentW - 12, 18, 'F');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.5);
      doc.setTextColor(...COLORS.violet);
      doc.text(
        `SPELLCASTING ABILITY: ${castStat}   |   SPELL SAVE DC: ${spellDC}   |   SPELL ATTACK: ${signed(spellAtk)}`,
        margin + 12,
        p2y + 17,
      );
      sy = p2y + 34;
    }

    spellLines.forEach(([label, val]) => {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.8);
      doc.setTextColor(...COLORS.slateMid);
      doc.text(label.toUpperCase(), margin + 12, sy);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.2);
      doc.setTextColor(...COLORS.ink);
      const wrapped = doc.splitTextToSize(val, contentW - 125);
      doc.text(wrapped, margin + 115, sy);
      sy += Math.max(16, wrapped.length * 11 + 6);
    });

    p2y += cardH + 12;
  }

  // Class Feature / Origin Feat Spotlight
  if (feature || bg?.originFeat) {
    p2y = drawSectionHeader(doc, margin, p2y, contentW, 'Key Level 1 Features');
    p2y += 6;
    const featItems = [];
    if (feature) {
      const fType =
        cls?.id === 'cleric' ? 'Divine Order' : cls?.id === 'warlock' ? 'Eldritch Invocation' : 'Feature';
      featItems.push([`${fType}: ${feature.name}`, feature.description || feature.summary || '']);
    }
    if (bg?.originFeat) {
      featItems.push([`Origin Feat: ${bg.originFeat}`, bg.summary || '']);
    }
    const featH = featItems.reduce((acc, [, desc]) => {
      const wrapped = doc.splitTextToSize(desc, contentW - 24);
      return acc + 18 + wrapped.length * 10.5;
    }, 10);
    drawCard(doc, margin, p2y, contentW, featH, COLORS.gold, COLORS.cardBg);
    let fy = p2y + 15;
    featItems.forEach(([title, desc]) => {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.5);
      doc.setTextColor(...COLORS.ink);
      doc.text(title, margin + 12, fy);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.6);
      doc.setTextColor(...COLORS.muted);
      const wrapped = doc.splitTextToSize(desc, contentW - 24);
      doc.text(wrapped, margin + 12, fy + 11);
      fy += 18 + wrapped.length * 10.5;
    });
    p2y += featH + 12;
  }

  // Character Chronicle Narrative
  const narrative = buildCharacterNarrative(character, rawName);
  if (narrative.length > 0) {
    p2y = drawSectionHeader(doc, margin, p2y, contentW, 'Character Chronicle');
    p2y += 6;
    const paraBlocks = narrative.map((sec) => ({
      label: sec.label,
      lines: doc.splitTextToSize(sec.text, contentW - 24),
    }));
    const nH = paraBlocks.reduce((acc, b) => acc + 12 + b.lines.length * 11.2 + 5, 10);
    drawCard(doc, margin, p2y, contentW, nH, COLORS.line, COLORS.cardBg);
    let ny = p2y + 14;
    paraBlocks.forEach((b) => {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7);
      doc.setTextColor(...COLORS.gold);
      doc.text(b.label.toUpperCase(), margin + 12, ny);
      doc.setFont('times', 'normal');
      doc.setFontSize(9.2);
      doc.setTextColor(...COLORS.ink);
      doc.text(b.lines, margin + 12, ny + 11);
      ny += 12 + b.lines.length * 11.2 + 5;
    });
    p2y += nH + 12;
  }

  // Build Profile: Strengths, Weaknesses & Playstyle
  const speciesProfile = getBuildProfile(species?.id);
  const classProfile = getBuildProfile(cls?.id);
  const strengths = [
    ...(classProfile?.strengths || []),
    ...(speciesProfile?.strengths?.slice(0, 1) || []),
  ];
  const weaknesses = [
    ...(classProfile?.weaknesses || []),
    ...(speciesProfile?.weaknesses?.slice(0, 1) || []),
  ];
  if (strengths.length > 0 || weaknesses.length > 0) {
    p2y = drawSectionHeader(doc, margin, p2y, contentW, 'Build Profile — Strengths & Weaknesses');
    p2y += 6;
    const halfW = (contentW - 10) / 2;
    const sLines = strengths.map((s) => doc.splitTextToSize(`+ ${s}`, halfW - 18));
    const wLines = weaknesses.map((w) => doc.splitTextToSize(`− ${w}`, halfW - 18));
    const colH =
      Math.max(
        sLines.reduce((a, l) => a + l.length * 10 + 3, 18),
        wLines.reduce((a, l) => a + l.length * 10 + 3, 18),
      ) + 6;
    drawCard(doc, margin, p2y, halfW, colH, COLORS.emerald, COLORS.cardBg);
    drawCard(doc, margin + halfW + 10, p2y, halfW, colH, COLORS.redSoft, COLORS.cardBg);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7);
    doc.setTextColor(...COLORS.emerald);
    doc.text('KEY STRENGTHS', margin + 10, p2y + 13);
    doc.setTextColor(...COLORS.redSoft);
    doc.text('WATCH OUT FOR', margin + halfW + 20, p2y + 13);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.4);
    doc.setTextColor(...COLORS.ink);
    let sy = p2y + 24;
    sLines.forEach((lines) => {
      doc.text(lines, margin + 10, sy);
      sy += lines.length * 10 + 3;
    });
    let wy = p2y + 24;
    wLines.forEach((lines) => {
      doc.text(lines, margin + halfW + 20, wy);
      wy += lines.length * 10 + 3;
    });

    p2y += colH + 12;
  }

  // Ruled DM & Session Notes box filling remaining Page 2 space
  const notesRemH = pageH - 36 - p2y;
  if (notesRemH > 60) {
    p2y = drawSectionHeader(doc, margin, p2y, contentW, 'DM & Session Notes');
    p2y += 6;
    const boxH = Math.max(40, pageH - 34 - p2y);
    drawCard(doc, margin, p2y, contentW, boxH, COLORS.line, COLORS.cardBg);
    doc.setDrawColor(232, 226, 214);
    doc.setLineWidth(0.5);
    for (let lineY = p2y + 22; lineY < p2y + boxH - 10; lineY += 18) {
      doc.line(margin + 12, lineY, margin + contentW - 12, lineY);
    }
  }

  // Page 2 footer
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(6.5);
  doc.setTextColor(...COLORS.muted);
  doc.text(
    `Chronicles of the Realm • Page 2 of 2 • Forged for ${DM_CONFIG.dmEmail}`,
    pageW / 2,
    pageH - 20,
    { align: 'center' },
  );

  const filename = `${sanitizeFilename(charName)}_Lv1_Sheet.pdf`;
  doc.save(filename);
  return filename;
}
