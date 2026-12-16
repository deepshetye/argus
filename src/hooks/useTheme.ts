import { useColorScheme } from 'react-native';
import { Palette, palettes } from '../theme';
import { useThemeStore } from '../state/themeStore';

/** Resolved palette: user preference, falling back to the OS scheme. */
export function useTheme(): Palette {
  const preference = useThemeStore((state) => state.preference);
  const systemScheme = useColorScheme();
  const scheme = preference === 'system' ? (systemScheme ?? 'light') : preference;
  return palettes[scheme];
}

export default useTheme;
