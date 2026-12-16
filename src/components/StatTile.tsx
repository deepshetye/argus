import { StyleSheet, View } from 'react-native';
import { colors } from '../theme';
import AppText from './AppText';

type Props = {
  label: string;
  value: string;
  valueColor?: string;
};

export default function StatTile({ label, value, valueColor = colors.textDark }: Props) {
  return (
    <View style={styles.tile}>
      <AppText size={11} color={colors.muted}>
        {label.toUpperCase()}
      </AppText>
      <AppText size={14} weight="600" color={valueColor}>
        {value}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  tile: { gap: 4, minWidth: '30%' },
});
