import { useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { Stack } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppText from '../components/AppText';
import ConnectionDot from '../components/ConnectionDot';
import ProductListItem from '../components/ProductListItem';
import SearchInput from '../components/SearchInput';
import Toggle, { ToggleOption } from '../components/Toggle';
import useTickers from '../hooks/useTickers';
import { SYMBOLS, ProductSymbol } from '../services/config';
import { colors } from '../theme';

type Filter = 'all' | 'favorites';

const FILTER_OPTIONS: ToggleOption<Filter>[] = [
  { value: 'all', label: 'All' },
  { value: 'favorites', label: '★' },
];

export default function ListScreen() {
  const [filter, setFilter] = useState<Filter>('all');
  const [search, setSearch] = useState('');
  const tickers = useTickers(SYMBOLS);

  const query = search.trim().toLowerCase();
  const visibleSymbols = SYMBOLS.filter((symbol) => {
    if (!query) return true;
    const name = tickers[symbol]?.description ?? '';
    return symbol.toLowerCase().includes(query) || name.toLowerCase().includes(query);
  });

  return (
    <View style={styles.screen}>
      <Stack.Screen options={{ headerShown: false }} />
      <SafeAreaView edges={['top']} style={styles.header}>
        <View style={styles.headerRow}>
          <View style={styles.brand}>
            <AppText size={22} weight="700">
              Argus
            </AppText>
            <ConnectionDot />
          </View>
          <Toggle options={FILTER_OPTIONS} value={filter} onChange={setFilter} />
        </View>
        <SearchInput
          placeholder="Search by name or symbol..."
          value={search}
          onChangeText={setSearch}
        />
      </SafeAreaView>
      <FlatList
        data={visibleSymbols}
        keyExtractor={(symbol) => symbol}
        renderItem={({ item }: { item: ProductSymbol }) => (
          <ProductListItem symbol={item} ticker={tickers[item]} />
        )}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />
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
  brand: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
  },
  separator: { height: StyleSheet.hairlineWidth, backgroundColor: '#ddd' },
});
