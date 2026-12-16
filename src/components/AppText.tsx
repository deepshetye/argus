import { Text, TextProps, TextStyle } from 'react-native';
import { colors } from '../theme';

type Props = TextProps & {
  size?: number;
  weight?: TextStyle['fontWeight'];
  color?: string;
};

export default function AppText({
  size = 14,
  weight = '400',
  color = colors.text,
  style,
  ...rest
}: Props) {
  return <Text {...rest} style={[{ fontSize: size, fontWeight: weight, color }, style]} />;
}
