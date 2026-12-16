import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import useConnectionStatus from '../hooks/useConnectionStatus';
import { colors } from '../theme';
import AppText from './AppText';
import ConnectionDot from './ConnectionDot';

const LABELS = {
  connected: 'WebSocket connected · Live updates active',
  connecting: 'Connecting to WebSocket…',
  disconnected: 'WebSocket disconnected · Retrying…',
} as const;

/** Static bottom bar showing the live connection state. */
export default function ConnectionFooter() {
  const status = useConnectionStatus();
  return (
    <SafeAreaView edges={['bottom']} style={styles.footer}>
      <View style={styles.row}>
        <ConnectionDot size={8} />
        <AppText size={12} color={colors.muted}>
          {LABELS[status]}
        </AppText>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  footer: { backgroundColor: colors.headerBg },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 8,
  },
});
