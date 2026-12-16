import { Pressable, StyleSheet } from 'react-native';
import useTheme from '../hooks/useTheme';
import { ThemePreference, useThemeStore } from '../state/themeStore';
import AppText from './AppText';

const LABEL: Record<ThemePreference, string> = { system: 'Auto', light: '☀', dark: '☾' };
const NEXT: Record<ThemePreference, ThemePreference> = {
  system: 'light',
  light: 'dark',
  dark: 'system',
};

/** Cycles theme preference: system → light → dark. */
export default function ThemeToggle() {
  const palette = useTheme();
  const preference = useThemeStore((state) => state.preference);
  const setPreference = useThemeStore((state) => state.setPreference);
  return (
    <Pressable
      hitSlop={8}
      onPress={() => setPreference(NEXT[preference])}
      accessibilityLabel={`Theme: ${preference}`}
      style={[styles.pill, { backgroundColor: palette.fieldBg }]}
    >
      <AppText size={12} weight="600" color={palette.headerText}>
        {LABEL[preference]}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pill: {
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 8,
    minWidth: 40,
    alignItems: 'center',
  },
});
