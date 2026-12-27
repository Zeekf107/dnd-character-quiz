// Automatically discovers any weapon icon assets placed under src/assets/weapons/
// Supported extensions: .png, .jpg, .jpeg, .webp
const modules = import.meta.glob('../assets/weapons/*.{png,jpg,jpeg,webp}', {
  eager: true,
  import: 'default',
});

const weaponIcons = {};

for (const [path, url] of Object.entries(modules)) {
  const match = path.match(/weapons\/(.+)\.(png|jpe?g|webp)$/i);
  if (match && match[1]) {
    weaponIcons[match[1].toLowerCase()] = url;
  }
}

/**
 * Look up a weapon icon URL by its weapon catalog ID (e.g. "longsword", "heavy-crossbow").
 */
export function getWeaponIconUrl(weaponId) {
  if (!weaponId) return null;
  return weaponIcons[weaponId.toLowerCase()] ?? null;
}
