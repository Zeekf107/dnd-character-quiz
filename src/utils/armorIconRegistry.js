// Automatically discovers any armor & shield icon assets placed under src/assets/armor/
// Supported extensions: .png, .jpg, .jpeg, .webp
const modules = import.meta.glob('../assets/armor/*.{png,jpg,jpeg,webp}', {
  eager: true,
  import: 'default',
});

const armorIcons = {};

for (const [path, url] of Object.entries(modules)) {
  const match = path.match(/armor\/(.+)\.(png|jpe?g|webp)$/i);
  if (match && match[1]) {
    armorIcons[match[1].toLowerCase()] = url;
  }
}

/**
 * Look up an armor or shield icon URL by its catalog ID (e.g. "chain-mail", "shield").
 */
export function getArmorIconUrl(armorId) {
  if (!armorId) return null;
  return armorIcons[armorId.toLowerCase()] ?? null;
}
