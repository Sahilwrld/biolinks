// ─── ICON PACKS ────────────────────────────────────────────────────────────
// Each pack defines SVG data-URL strings used as CSS background-image tiles.
// To add a new profession: add an entry with id, label, and svgs array.
// SVGs must be URL-encoded. Keep viewBox small (24x24 or 32x32) for sharp tiling.

const encode = (svg) =>
  `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;

// Helper: simple single-path SVG at 32×32
const icon = (path, color = '%23ffffff') =>
  encode(
    `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32' width='32' height='32'><path fill='${color}' d='${path}'/></svg>`
  );

// ── PROFESSION ICON PACKS ──────────────────────────────────────────────────
export const ICON_PACKS = [
  {
    id: 'none',
    label: 'No Pattern',
    svgs: [],
  },
  {
    id: 'medical',
    label: '🩺 Medical',
    // stethoscope circle + cross
    svgs: [
      encode(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40' width='40' height='40'><text y='30' font-size='28' fill='%23ffffff'>🩺</text></svg>`),
      encode(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40' width='40' height='40'><text y='30' font-size='28' fill='%23ffffff'>❤️</text></svg>`),
    ],
    tile: 80,
    opacity: 0.07,
  },
  {
    id: 'creator',
    label: '🎬 Creator',
    svgs: [
      encode(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40' width='40' height='40'><text y='30' font-size='28' fill='%23ffffff'>🎬</text></svg>`),
      encode(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40' width='40' height='40'><text y='30' font-size='28' fill='%23ffffff'>🎙️</text></svg>`),
    ],
    tile: 80,
    opacity: 0.07,
  },
  {
    id: 'music',
    label: '🎵 Music',
    svgs: [
      encode(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40' width='40' height='40'><text y='30' font-size='28' fill='%23ffffff'>🎵</text></svg>`),
      encode(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40' width='40' height='40'><text y='30' font-size='28' fill='%23ffffff'>🎸</text></svg>`),
    ],
    tile: 80,
    opacity: 0.07,
  },
  {
    id: 'business',
    label: '💼 Business',
    svgs: [
      encode(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40' width='40' height='40'><text y='30' font-size='28' fill='%23ffffff'>💼</text></svg>`),
      encode(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40' width='40' height='40'><text y='30' font-size='28' fill='%23ffffff'>📈</text></svg>`),
    ],
    tile: 80,
    opacity: 0.07,
  },
  {
    id: 'travel',
    label: '✈️ Travel',
    svgs: [
      encode(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40' width='40' height='40'><text y='30' font-size='28' fill='%23ffffff'>✈️</text></svg>`),
      encode(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40' width='40' height='40'><text y='30' font-size='28' fill='%23ffffff'>🌍</text></svg>`),
    ],
    tile: 80,
    opacity: 0.07,
  },
  {
    id: 'fitness',
    label: '💪 Fitness',
    svgs: [
      encode(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40' width='40' height='40'><text y='30' font-size='28' fill='%23ffffff'>💪</text></svg>`),
      encode(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40' width='40' height='40'><text y='30' font-size='28' fill='%23ffffff'>🏋️</text></svg>`),
    ],
    tile: 80,
    opacity: 0.07,
  },
  {
    id: 'food',
    label: '🍕 Food & Chef',
    svgs: [
      encode(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40' width='40' height='40'><text y='30' font-size='28' fill='%23ffffff'>🍴</text></svg>`),
      encode(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40' width='40' height='40'><text y='30' font-size='28' fill='%23ffffff'>👨‍🍳</text></svg>`),
    ],
    tile: 80,
    opacity: 0.07,
  },
  {
    id: 'fashion',
    label: '👗 Fashion',
    svgs: [
      encode(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40' width='40' height='40'><text y='30' font-size='28' fill='%23ffffff'>👗</text></svg>`),
      encode(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40' width='40' height='40'><text y='30' font-size='28' fill='%23ffffff'>✨</text></svg>`),
    ],
    tile: 80,
    opacity: 0.07,
  },
  {
    id: 'photo',
    label: '📸 Photography',
    svgs: [
      encode(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40' width='40' height='40'><text y='30' font-size='28' fill='%23ffffff'>📸</text></svg>`),
      encode(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40' width='40' height='40'><text y='30' font-size='28' fill='%23ffffff'>🖼️</text></svg>`),
    ],
    tile: 80,
    opacity: 0.07,
  },
  {
    id: 'gaming',
    label: '🎮 Gaming',
    svgs: [
      encode(`<svg xmlns='http://image/svg+xml' viewBox='0 0 40 40' width='40' height='40'><text y='30' font-size='28' fill='%23ffffff'>🎮</text></svg>`),
      encode(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40' width='40' height='40'><text y='30' font-size='28' fill='%23ffffff'>⚡</text></svg>`),
    ],
    tile: 80,
    opacity: 0.07,
  },
  {
    id: 'education',
    label: '📚 Education',
    svgs: [
      encode(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40' width='40' height='40'><text y='30' font-size='28' fill='%23ffffff'>📚</text></svg>`),
      encode(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40' width='40' height='40'><text y='30' font-size='28' fill='%23ffffff'>✏️</text></svg>`),
    ],
    tile: 80,
    opacity: 0.07,
  },
  {
    id: 'stars',
    label: '⭐ Stars (Generic)',
    svgs: [
      encode(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40' width='40' height='40'><text y='30' font-size='28' fill='%23ffffff'>⭐</text></svg>`),
      encode(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40' width='40' height='40'><text y='30' font-size='28' fill='%23ffffff'>✨</text></svg>`),
    ],
    tile: 80,
    opacity: 0.07,
  },
]

// Build a CSS background-image string from an icon pack.
// Pass the pack object and optional size override.
export function buildIconPattern(pack, sizeOverride) {
  if (!pack || !pack.svgs || pack.svgs.length === 0) return null
  const size = sizeOverride || pack.tile || 80
  // Alternate two icons side by side in a grid pattern
  const [a, b] = pack.svgs
  return {
    backgroundImage: b ? `${a}, ${b}` : a,
    backgroundRepeat: 'repeat',
    backgroundSize: `${size}px ${size}px`,
    backgroundPosition: b ? `0 0, ${size / 2}px ${size / 2}px` : '0 0',
    opacity: pack.opacity || 0.07,
  }
}
