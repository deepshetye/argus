import { StyleSheet, TextInput, TextInputProps } from 'react-native';
import useTheme from '../hooks/useTheme';

export default function SearchInput({ style, ...rest }: TextInputProps) {
  const palette = useTheme();
  return (
    <TextInput
      placeholderTextColor={palette.muted}
      autoCorrect={false}
      autoCapitalize="none"
      {...rest}
      style={[
        styles.input,
        { backgroundColor: palette.fieldBg, color: palette.headerText },
        style,
      ]}
    />
  );
}

const styles = StyleSheet.create({
  input: {
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
  },
});
