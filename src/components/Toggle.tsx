import { Pressable, StyleSheet, View, ViewStyle } from 'react-native';
import { colors } from '../theme';
import AppText from './AppText';

export type ToggleOption<T extends string> = { value: T; label: string };

type Props<T extends string> = {
  options: ToggleOption<T>[];
  value: T;
  onChange: (value: T) => void;
  style?: ViewStyle;
};

export default function Toggle<T extends string>({ options, value, onChange, style }: Props<T>) {
  return (
    <View style={[styles.container, style]}>
      {options.map((option) => {
        const active = option.value === value;
        return (
          <Pressable
            key={option.value}
            onPress={() => onChange(option.value)}
            style={[styles.button, active && styles.buttonActive]}
          >
            <AppText size={14} weight="600" color={active ? colors.text : colors.muted}>
              {option.label}
            </AppText>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: colors.fieldBg,
    borderRadius: 8,
    padding: 2,
  },
  button: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 6,
  },
  buttonActive: { backgroundColor: colors.activeBg },
});
