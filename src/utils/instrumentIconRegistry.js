// Automatically discovers any instrument icon assets placed under src/assets/instruments/
// Supported extensions: .png, .jpg, .jpeg, .webp
const modules = import.meta.glob('../assets/instruments/*.{png,jpg,jpeg,webp}', {
  eager: true,
  import: 'default',
});

const instrumentIcons = {};

for (const [path, url] of Object.entries(modules)) {
  const match = path.match(/instruments\/(.+)\.(png|jpe?g|webp)$/i);
  if (match && match[1]) {
    instrumentIcons[match[1].toLowerCase()] = url;
  }
}

/**
 * Look up an instrument icon URL by its catalog ID (e.g. "lute", "pan-flute").
 */
export function getInstrumentIconUrl(instrumentId) {
  if (!instrumentId) return null;
  return instrumentIcons[instrumentId.toLowerCase()] ?? null;
}
