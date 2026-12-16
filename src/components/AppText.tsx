import { Text, TextProps, TextStyle } from 'react-native';
import useTheme from '../hooks/useTheme';

type Props = TextProps & {
  size?: number;
  weight?: TextStyle['fontWeight'];
  color?: string;
};

export default function AppText({ size = 14, weight = '400', color, style, ...rest }: Props) {
  const palette = useTheme();
  return (
    <Text
      {...rest}
      style={[{ fontSize: size, fontWeight: weight, color: color ?? palette.text }, style]}
    />
  );
}
