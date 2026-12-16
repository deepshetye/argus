// Tokens shared by both schemes (header is dark in both).
const shared = {
  headerBg: 'rgb(24, 25, 30)',
  headerText: '#fff',
  fieldBg: 'rgb(40, 42, 50)',
  activeBg: 'rgb(70, 74, 86)',
  muted: 'rgb(130, 134, 147)',
  /** Price up / buy side. */
  up: '#16a34a',
  /** Price down / sell side. */
  down: '#dc2626',
  star: '#f59e0b',
};

const light = {
  ...shared,
  bg: '#fff',
  text: '#111',
  border: '#ddd',
  upFaint: 'rgba(22, 163, 74, 0.10)',
  downFaint: 'rgba(220, 38, 38, 0.08)',
  starInactive: '#d1d5db',
};

const dark: typeof light = {
  ...shared,
  bg: 'rgb(16, 17, 20)',
  text: '#f3f4f6',
  border: 'rgb(50, 52, 60)',
  upFaint: 'rgba(22, 163, 74, 0.18)',
  downFaint: 'rgba(220, 38, 38, 0.16)',
  starInactive: 'rgb(70, 74, 86)',
};

export const palettes = { light, dark };
export type Palette = typeof light;

// TODO(theme-migration): legacy static alias; components move to useTheme().
export const colors = { ...light, textDark: light.text, text: shared.headerText };
