import type { ReactNode } from 'react';
import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import useTheme from '../hooks/useTheme';

/** Dark status-bar-matching header container used at the top of every screen. */
export default function ScreenHeader({ children }: { children: ReactNode }) {
  const palette = useTheme();
  return (
    <SafeAreaView
      edges={['top']}
      style={[styles.header, { backgroundColor: palette.headerBg, borderBottomColor: palette.border }]}
    >
      {children}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: 16,
    paddingBottom: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
});
