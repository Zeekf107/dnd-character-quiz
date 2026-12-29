// Automatically discovers any portrait assets placed under src/assets/portraits/
// Supported extensions: .png, .jpg, .jpeg, .webp
const modules = import.meta.glob('../assets/portraits/**/*.{png,jpg,jpeg,webp}', {
  eager: true,
  import: 'default',
});

const normalizedPortraits = {};

for (const [path, url] of Object.entries(modules)) {
  // Turn '../assets/portraits/species/elf.jpg' into 'species/elf'
  const match = path.match(/portraits\/(.+)\.(png|jpe?g|webp)$/i);
  if (match && match[1]) {
    normalizedPortraits[match[1].toLowerCase()] = url;
  }
}

/**
 * Look up a portrait URL by its logical key (e.g. "species/elf", "classes/wizard", "hero_banner").
 * Returns null if the image file has not been added yet, allowing PortraitFrame to show its
 * ornate RPG emblem fallback.
 */
export function getPortraitUrl(key) {
  if (!key) return null;
  const cleanKey = key.replace(/\.(png|jpe?g|webp)$/i, '').toLowerCase();
  return normalizedPortraits[cleanKey] ?? null;
}

/**
 * Resolve a species portrait key for a given presentation (e.g. "feminine", "masculine",
 * "androgynous", "custom"). Prefers `species/<presentation>/<speciesId>` when present,
 * falling back cleanly to `species/<speciesId>`.
 */
export function resolveSpeciesPortraitKey(speciesId, presentationId) {
  if (!speciesId) return null;
  const cleanSpecies = speciesId.toLowerCase();
  if (presentationId) {
    const variantKey = `species/${presentationId.toLowerCase()}/${cleanSpecies}`;
    if (normalizedPortraits[variantKey]) {
      return variantKey;
    }
  }
  return `species/${cleanSpecies}`;
}

/**
 * Resolve a subrace / lineage portrait key for a given presentation.
 * Checks `lineages/<presentation>/<species>/<lineage>`, then `lineages/<species>/<lineage>`,
 * and falls back cleanly to the base species portrait.
 */
export function resolveLineagePortraitKey(speciesId, lineageId, presentationId) {
  if (!speciesId) return null;
  const cleanSpecies = speciesId.toLowerCase();
  if (lineageId && lineageId !== 'standard-lineage') {
    const cleanLineage = lineageId.toLowerCase();
    if (presentationId) {
      const genderedKey = `lineages/${presentationId.toLowerCase()}/${cleanSpecies}/${cleanLineage}`;
      if (normalizedPortraits[genderedKey]) {
        return genderedKey;
      }
    }
    const defaultKey = `lineages/${cleanSpecies}/${cleanLineage}`;
    if (normalizedPortraits[defaultKey]) {
      return defaultKey;
    }
  }
  return resolveSpeciesPortraitKey(speciesId, presentationId);
}

/**
 * List of loaded portrait keys (handy for debugging or displaying asset coverage).
 */
export function getLoadedPortraitKeys() {
  return Object.keys(normalizedPortraits).sort();
}
