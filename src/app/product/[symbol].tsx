import { Button, StyleSheet, Text, View } from 'react-native';
import { Stack, router, useLocalSearchParams } from 'expo-router';

export default function DetailScreen() {
  const { symbol } = useLocalSearchParams<{ symbol: string }>();
  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: symbol }} />
      <Text style={styles.title}>Product Detail: {symbol}</Text>
      <Button title="Back to list" onPress={() => router.back()} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 16 },
  title: { fontSize: 20, fontWeight: '600' },
});
