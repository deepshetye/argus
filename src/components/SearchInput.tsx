import { StyleSheet, TextInput, TextInputProps } from 'react-native';
import { colors } from '../theme';

export default function SearchInput({ style, ...rest }: TextInputProps) {
  return (
    <TextInput
      placeholderTextColor={colors.muted}
      autoCorrect={false}
      autoCapitalize="none"
      {...rest}
      style={[styles.input, style]}
    />
  );
}

const styles = StyleSheet.create({
  input: {
    backgroundColor: colors.fieldBg,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: colors.text,
    fontSize: 15,
  },
});
