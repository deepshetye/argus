import { StyleSheet, View } from 'react-native';
import useTheme from '../hooks/useTheme';
import AppText from './AppText';

type Props = {
  label: string;
  value: string;
  valueColor?: string;
};

export default function StatTile({ label, value, valueColor }: Props) {
  const palette = useTheme();
  return (
    <View style={styles.tile}>
      <AppText size={11} color={palette.muted}>
        {label.toUpperCase()}
      </AppText>
      <AppText size={14} weight="600" color={valueColor ?? palette.text}>
        {value}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  tile: { gap: 4, minWidth: '30%' },
});
