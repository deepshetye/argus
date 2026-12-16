import { Stack } from 'expo-router';
import { useResolvedScheme } from '../hooks/useTheme';

export default function RootLayout() {
  const scheme = useResolvedScheme();
  return (
    <Stack
      screenOptions={{
        statusBarStyle: scheme === 'dark' ? 'light' : 'dark',
        headerShown: false,
      }}
    />
  );
}
