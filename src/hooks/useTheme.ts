import { useColorScheme } from 'react-native';
import { Palette, palettes } from '../theme';
import { useThemeStore } from '../state/themeStore';

/** User preference resolved against the OS scheme. */
export function useResolvedScheme(): 'light' | 'dark' {
  const preference = useThemeStore((state) => state.preference);
  const systemScheme = useColorScheme();
  return preference === 'system' ? (systemScheme ?? 'light') : preference;
}

export function useTheme(): Palette {
  return palettes[useResolvedScheme()];
}

export default useTheme;
