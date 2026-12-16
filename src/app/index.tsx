import { Button, StyleSheet, Text, View } from 'react-native';
import { Stack, router } from 'expo-router';

export default function ListScreen() {
  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: 'Markets' }} />
      <Text style={styles.title}>Product List</Text>
      <Button
        title="Open BTCUSD"
        onPress={() => router.push('/product/BTCUSD')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 16 },
  title: { fontSize: 20, fontWeight: '600' },
});
