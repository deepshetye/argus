import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import useTheme from '../hooks/useTheme';
import type { StressLevel } from '../services/intervalsService';
import { useStressStore } from '../state/stressStore';
import AppText from './AppText';
import Toggle, { ToggleOption } from './Toggle';

const OPTIONS: ToggleOption<StressLevel>[] = [
  { value: '1x', label: '1x' },
  { value: '2x', label: '2x' },
  { value: '4x', label: '4x' },
];

/** Bonus: drives the mock server's update frequency (global, all channels). */
export default function StressModeBar() {
  const palette = useTheme();
  const level = useStressStore((state) => state.level);
  const setLevel = useStressStore((state) => state.setLevel);
  const [failed, setFailed] = useState(false);

  const onChange = (next: StressLevel) => {
    setFailed(false);
    setLevel(next).catch(() => setFailed(true));
  };

  return (
    <View style={[styles.container, { borderBottomColor: palette.border }]}>
      <View style={styles.labels}>
        <AppText size={13} weight="600">
          Stress test
        </AppText>
        <AppText size={11} color={failed ? palette.down : palette.muted}>
          {failed ? 'Config API unreachable' : 'Server update frequency'}
        </AppText>
      </View>
      <Toggle options={OPTIONS} value={level} onChange={onChange} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  labels: { gap: 2 },
});
