import { Check, ChevronLeft, ChevronRight, Info, Music, Shield, Sword } from 'lucide-react';
import {
  calculateArmorClass,
  calculateLevel1Hp,
  canUseShield,
  getProficientArmors,
  getProficientWeapons,
  INSTRUMENT_CATALOG,
  MAX_BARD_INSTRUMENTS,
  MAX_STARTING_WEAPONS,
} from '../data/gearData';
import { STAT_CODES } from '../data/level1Data';
import { getArmorIconUrl } from '../utils/armorIconRegistry';
import { getInstrumentIconUrl } from '../utils/instrumentIconRegistry';
import { getWeaponIconUrl } from '../utils/weaponIconRegistry';

export default function GearSlide({
  character,
  gearState,
  onChangeGear,
  onInspectRule,
  onBack,
  onContinue,
  showBackToSummary,
  onBackToSummary,
}) {
  const cls = character.classChoice;
  const classId = cls?.id;
  const classFeatureId = character.classFeature?.id;
  const isBard = classId === 'bard';

  const armors = getProficientArmors(classId, classFeatureId);
  const shieldAllowed = canUseShield(classId);
  const weapons = getProficientWeapons(classId, classFeatureId);

  const finalStats = Object.fromEntries(
    STAT_CODES.map((code) => [
      code,
      (character.stats?.base?.[code] ?? 8) + (character.stats?.bonuses?.[code] ?? 0),
    ]),
  );

  const selectedArmor = gearState.armorId || armors[0]?.id || 'unarmored';
  const useShield = Boolean(gearState.shield && shieldAllowed);
  const selectedWeapons = gearState.weapons || [];
  const selectedInstruments = gearState.instruments || [];

  const acInfo = calculateArmorClass(classId, selectedArmor, useShield, finalStats);
  const hpInfo = calculateLevel1Hp(character, finalStats);

  function selectArmor(armorId) {
    onChangeGear({
      ...gearState,
      armorId,
    });
  }

  function toggleShield() {
    if (!shieldAllowed) return;
    onChangeGear({
      ...gearState,
      shield: !useShield,
    });
  }

  function toggleWeapon(weaponName) {
    if (selectedWeapons.includes(weaponName)) {
      onChangeGear({
        ...gearState,
        weapons: selectedWeapons.filter((w) => w !== weaponName),
      });
      return;
    }
    if (selectedWeapons.length >= MAX_STARTING_WEAPONS) return;
    onChangeGear({
      ...gearState,
      weapons: [...selectedWeapons, weaponName],
    });
  }

  function toggleInstrument(instrumentName) {
    if (selectedInstruments.includes(instrumentName)) {
      onChangeGear({
        ...gearState,
        instruments: selectedInstruments.filter((i) => i !== instrumentName),
      });
      return;
    }
    if (selectedInstruments.length >= MAX_BARD_INSTRUMENTS) return;
    onChangeGear({
      ...gearState,
      instruments: [...selectedInstruments, instrumentName],
    });
  }

  // Group proficient weapons by category
  const weaponGroups = weapons.reduce((acc, w) => {
    if (!acc[w.category]) acc[w.category] = [];
    acc[w.category].push(w);
    return acc;
  }, {});

  return (
    <section className="animate-rpg-in max-w-5xl mx-auto">
      {/* Header */}
      <div className="text-center mb-6">
        <span className="inline-block font-pixel text-[0.55rem] px-2.5 py-1 bg-[#1B2C38] border border-[#8A6C36] text-[#E6C67E] tracking-wider uppercase mb-2.5">
          STEP 09 • LEVEL 1 ARMOR &amp; WEAPONS
        </span>
        <h1 className="font-display text-2xl sm:text-4xl font-bold text-[#FFF4D6] tracking-wide">
          Choose Starting Gear
        </h1>
        <p className="mt-2 text-sm sm:text-base text-[#C2D2DE] max-w-2xl mx-auto">
          Showing only the armor, shields, and weapons your{' '}
          <strong className="text-[#E6C67E]">{cls?.name || 'Class'}</strong> is proficient in at
          Level 1. Pick 1 armor setup and up to {MAX_STARTING_WEAPONS} starting weapons.
        </p>
      </div>

      {/* Live Armor Class & Standard HP Banner */}
      <div className="rpg-panel p-4 mb-5 flex flex-col lg:flex-row items-center justify-between gap-4">
        <span className="rpg-corner rpg-corner-tl" />
        <span className="rpg-corner rpg-corner-tr" />
        <span className="rpg-corner rpg-corner-bl" />
        <span className="rpg-corner rpg-corner-br" />

        <div className="flex flex-wrap items-center justify-center lg:justify-start gap-5">
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 flex flex-col items-center justify-center bg-[#0E151C] border-2 border-[#E6C67E] shadow-[0_0_16px_rgba(201,162,91,0.3)]">
              <span className="font-pixel text-[0.42rem] text-[#9EB3C2]">AC</span>
              <span className="font-display text-2xl font-bold text-[#FFF4D6] leading-none mt-0.5">
                {acInfo.ac}
              </span>
            </div>
            <div>
              <div className="font-pixel text-[0.52rem] text-[#E6C67E] uppercase">
                Armor Class
              </div>
              <p className="text-xs text-[#C7D5DF] mt-1">{acInfo.formula}</p>
            </div>
          </div>

          <div className="hidden sm:block w-px h-10 bg-[#2C4759]" />

          <div className="flex items-center gap-3">
            <div className="w-14 h-14 flex flex-col items-center justify-center bg-[#0E151C] border-2 border-[#34D399] shadow-[0_0_16px_rgba(52,211,153,0.25)]">
              <span className="font-pixel text-[0.42rem] text-[#9EB3C2]">HP</span>
              <span className="font-display text-2xl font-bold text-[#6EE7B7] leading-none mt-0.5">
                {hpInfo.hp}
              </span>
            </div>
            <div>
              <div className="font-pixel text-[0.52rem] text-[#34D399] uppercase">
                Max HP (Lv 1)
              </div>
              <p className="text-xs text-[#C7D5DF] mt-1">{hpInfo.formula}</p>
            </div>
          </div>
        </div>

        <div className="font-pixel text-[0.5rem] px-3 py-1.5 bg-[#1B2C38] border border-[#8A6C36] text-[#E6C67E] shrink-0">
          WEAPONS: {selectedWeapons.length} / {MAX_STARTING_WEAPONS}
        </div>
      </div>

      <div className="space-y-5">
        {/* Armor & Shield Section */}
        <div className="rpg-panel p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#2C4759]">
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-[#E6C67E]" />
              <h2 className="font-display text-lg font-bold text-[#E6C67E]">
                Proficient Armor &amp; Shield
              </h2>
            </div>

            {shieldAllowed && (
              <button
                type="button"
                id="btn-toggle-shield"
                onClick={toggleShield}
                className={`inline-flex items-center gap-2 font-pixel text-[0.5rem] px-3 py-1.5 border-2 transition-all cursor-pointer ${
                  useShield
                    ? 'bg-[#2C4759] border-[#E6C67E] text-[#FFF8E7] shadow-[0_0_12px_rgba(201,162,91,0.28)]'
                    : 'bg-[#141D26] border-[#8A6C36]/70 text-[#A9BCCB] hover:border-[#E6C67E] hover:text-[#E6C67E]'
                }`}
              >
                {getArmorIconUrl('shield') ? (
                  <img
                    src={getArmorIconUrl('shield')}
                    alt="Shield"
                    className="w-7 h-7 shrink-0 rounded-[2px] object-contain"
                  />
                ) : (
                  <Shield className="w-3.5 h-3.5 text-[#E6C67E]" />
                )}
                <span>{useShield ? 'SHIELD EQUIPPED (+2 AC)' : '+ EQUIP SHIELD (+2 AC)'}</span>
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {armors.map((armor) => {
              const isSelected = selectedArmor === armor.id;
              const strWarning = armor.strReq > 0 && finalStats.STR < armor.strReq;
              const iconUrl = getArmorIconUrl(armor.id);
              return (
                <button
                  key={armor.id}
                  type="button"
                  onClick={() => selectArmor(armor.id)}
                  className={`text-left p-2.5 border-2 transition-all cursor-pointer flex items-center gap-3 ${
                    isSelected
                      ? 'bg-[#2C4759] border-[#E6C67E] shadow-[0_0_14px_rgba(201,162,91,0.24)]'
                      : 'bg-[#1B2C38] border-[#8A6C36]/60 hover:border-[#E6C67E]'
                  }`}
                >
                  {iconUrl && (
                    <img
                      src={iconUrl}
                      alt={armor.name}
                      className="w-12 h-12 shrink-0 rounded-[2px] object-contain"
                      loading="lazy"
                    />
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-sm font-bold text-[#F1ECE1] truncate">
                        {armor.name}
                      </span>
                      {isSelected && <Check className="w-4 h-4 text-[#E6C67E] shrink-0" />}
                    </div>
                    <div className="mt-0.5 font-pixel text-[0.44rem] text-[#A78BFA] uppercase">
                      {armor.category}
                    </div>
                    <p className="mt-1 text-xs text-[#C7D5DF] leading-snug">{armor.note}</p>
                    {strWarning && (
                      <p className="mt-1 text-[0.68rem] text-[#FCA5A5]">
                        Note: STR {armor.strReq} recommended (−10 ft Speed if below)
                      </p>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Weapons Section */}
        <div className="rpg-panel p-4 sm:p-5 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#2C4759]">
            <div className="flex items-center gap-2">
              <Sword className="w-5 h-5 text-[#E6C67E]" />
              <h2 className="font-display text-lg font-bold text-[#E6C67E]">
                Proficient Weapons — Choose up to {MAX_STARTING_WEAPONS}
              </h2>
            </div>
            <span
              className={`font-pixel text-[0.48rem] px-2.5 py-1 border ${
                selectedWeapons.length > 0
                  ? 'border-[#34D399] bg-[#10B981]/20 text-[#6EE7B7]'
                  : 'border-[#C9A25B] bg-[#141D26] text-[#E6C67E]'
              }`}
            >
              {selectedWeapons.length} / {MAX_STARTING_WEAPONS}
            </span>
          </div>

          {Object.entries(weaponGroups).map(([category, list]) => (
            <div key={category} className="space-y-2.5">
              <h3 className="font-pixel text-[0.5rem] text-[#C9A25B] uppercase tracking-wider">
                {category}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {list.map((weapon) => {
                  const isSelected = selectedWeapons.includes(weapon.name);
                  const isMaxed = !isSelected && selectedWeapons.length >= MAX_STARTING_WEAPONS;
                  const iconUrl = getWeaponIconUrl(weapon.id);
                  return (
                    <button
                      key={weapon.id}
                      type="button"
                      disabled={isMaxed}
                      onClick={() => toggleWeapon(weapon.name)}
                      className={`text-left p-2.5 border-2 transition-all flex items-center gap-3 ${
                        isSelected
                          ? 'bg-[#2C4759] border-[#E6C67E] shadow-[0_0_12px_rgba(201,162,91,0.22)] cursor-pointer'
                          : isMaxed
                            ? 'bg-[#141D26]/60 border-[#2C4759] opacity-60 cursor-not-allowed'
                            : 'bg-[#1B2C38] border-[#8A6C36]/60 hover:border-[#E6C67E] cursor-pointer'
                      }`}
                    >
                      {iconUrl && (
                        <img
                          src={iconUrl}
                          alt={weapon.name}
                          className="w-12 h-12 shrink-0 rounded-[2px] object-contain"
                          loading="lazy"
                        />
                      )}
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-display text-sm font-bold text-[#F1ECE1] truncate">
                            {weapon.name}
                          </span>
                          {isSelected && <Check className="w-4 h-4 text-[#E6C67E] shrink-0" />}
                        </div>
                        <div className="mt-1 flex flex-wrap items-center gap-1.5">
                          <span className="font-pixel text-[0.44rem] text-[#E6C67E]">
                            {weapon.damage}
                          </span>
                          <span
                            role="button"
                            tabIndex={0}
                            title={`View ${weapon.mastery} mastery rules`}
                            onClick={(e) => {
                              e.stopPropagation();
                              onInspectRule?.({ kind: 'mastery', name: weapon.mastery });
                            }}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                e.stopPropagation();
                                onInspectRule?.({ kind: 'mastery', name: weapon.mastery });
                              }
                            }}
                            className="inline-flex items-center gap-1 font-pixel text-[0.42rem] px-1.5 py-0.5 bg-[#8B5CF6]/20 border border-[#8B5CF6]/70 text-[#DDD6FE] hover:bg-[#8B5CF6]/40 hover:border-[#E6C67E] transition-colors cursor-pointer"
                          >
                            <span>{weapon.mastery.toUpperCase()}</span>
                            <Info className="w-2.5 h-2.5 opacity-80" />
                          </span>
                        </div>
                        <p className="mt-1 text-[0.7rem] text-[#A9BCCB] leading-snug">
                          {weapon.properties}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Bard Musical Instruments Section */}
        {isBard && (
          <div className="rpg-panel p-4 sm:p-5 border-[#8B5CF6]/80 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#2C4759]">
              <div className="flex items-center gap-2">
                <Music className="w-5 h-5 text-[#A78BFA]" />
                <h2 className="font-display text-lg font-bold text-[#DDD6FE]">
                  Bard Musical Instruments — Choose up to {MAX_BARD_INSTRUMENTS}
                </h2>
              </div>
              <span
                className={`font-pixel text-[0.48rem] px-2.5 py-1 border ${
                  selectedInstruments.length === MAX_BARD_INSTRUMENTS
                    ? 'border-[#34D399] bg-[#10B981]/20 text-[#6EE7B7]'
                    : 'border-[#A78BFA] bg-[#141D26] text-[#DDD6FE]'
                }`}
              >
                {selectedInstruments.length} / {MAX_BARD_INSTRUMENTS}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {INSTRUMENT_CATALOG.map((inst) => {
                const isSelected = selectedInstruments.includes(inst.name);
                const isMaxed =
                  !isSelected && selectedInstruments.length >= MAX_BARD_INSTRUMENTS;
                const iconUrl = getInstrumentIconUrl(inst.id);
                return (
                  <button
                    key={inst.id}
                    type="button"
                    disabled={isMaxed}
                    onClick={() => toggleInstrument(inst.name)}
                    className={`text-left p-2.5 border-2 transition-all flex items-center gap-3 ${
                      isSelected
                        ? 'bg-[#2C4759] border-[#A78BFA] shadow-[0_0_12px_rgba(139,92,246,0.28)] cursor-pointer'
                        : isMaxed
                          ? 'bg-[#141D26]/60 border-[#2C4759] opacity-60 cursor-not-allowed'
                          : 'bg-[#1B2C38] border-[#8A6C36]/60 hover:border-[#A78BFA] cursor-pointer'
                    }`}
                  >
                    {iconUrl && (
                      <img
                        src={iconUrl}
                        alt={inst.name}
                        className="w-12 h-12 shrink-0 rounded-[2px] object-contain"
                        loading="lazy"
                      />
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display text-sm font-bold text-[#F1ECE1] truncate">
                          {inst.name}
                        </span>
                        {isSelected && <Check className="w-4 h-4 text-[#A78BFA] shrink-0" />}
                      </div>
                      <div className="mt-0.5 font-pixel text-[0.42rem] text-[#E6C67E] uppercase">
                        {inst.style}
                      </div>
                      <p className="mt-1 text-[0.72rem] text-[#C2D2DE] leading-snug">
                        {inst.note}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Bottom Navigation */}
      <div className="mt-8 pt-4 border-t border-[#2C4759] flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="rpg-btn-secondary px-4 py-2.5 text-[0.56rem]"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>SPELLS</span>
        </button>

        <div className="flex items-center gap-2.5 ml-auto">
          {showBackToSummary && (
            <button
              type="button"
              onClick={onBackToSummary}
              className="rpg-btn-arcane px-3.5 py-2.5 text-[0.54rem]"
            >
              <span>BACK TO SUMMARY</span>
            </button>
          )}
          <button
            type="button"
            onClick={onContinue}
            className="rpg-btn-primary px-5 py-2.5 text-[0.56rem]"
          >
            <span>SUMMARY</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
