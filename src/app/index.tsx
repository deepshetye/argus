import { useState } from 'react';
import { Button, StyleSheet, View } from 'react-native';
import { Stack, router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppText from '../components/AppText';
import SearchInput from '../components/SearchInput';
import Toggle, { ToggleOption } from '../components/Toggle';
import { colors } from '../theme';

type Filter = 'all' | 'favorites';

const FILTER_OPTIONS: ToggleOption<Filter>[] = [
  { value: 'all', label: 'All' },
  { value: 'favorites', label: '★' },
];

export default function ListScreen() {
  const [filter, setFilter] = useState<Filter>('all');
  const [search, setSearch] = useState('');

  return (
    <View style={styles.screen}>
      <Stack.Screen options={{ headerShown: false }} />
      <SafeAreaView edges={['top']} style={styles.header}>
        <View style={styles.headerRow}>
          <AppText size={22} weight="700">
            Argus
          </AppText>
          <Toggle options={FILTER_OPTIONS} value={filter} onChange={setFilter} />
        </View>
        <SearchInput
          placeholder="Search by name or symbol..."
          value={search}
          onChangeText={setSearch}
        />
      </SafeAreaView>
      <View style={styles.body}>
        <AppText size={20} weight="600" color="#111">
          Product List
        </AppText>
        <Button title="Open BTCUSD" onPress={() => router.push('/product/BTCUSD')} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  header: {
    backgroundColor: colors.headerBg,
    paddingHorizontal: 16,
    paddingBottom: 12,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
  },
  body: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 16 },
});
