import { Stack } from 'expo-router';

export default function RootLayout() {
  return <Stack screenOptions={{ statusBarStyle: 'light', headerShown: false }} />;
}
