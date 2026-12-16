import type { ReactNode } from 'react';
import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../theme';

/** Dark status-bar-matching header container used at the top of every screen. */
export default function ScreenHeader({ children }: { children: ReactNode }) {
  return (
    <SafeAreaView edges={['top']} style={styles.header}>
      {children}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: colors.headerBg,
    paddingHorizontal: 16,
    paddingBottom: 12,
  },
});
