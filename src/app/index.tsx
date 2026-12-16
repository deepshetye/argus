import { useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { Stack } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppText from '../components/AppText';
import ConnectionDot from '../components/ConnectionDot';
import ProductListItem from '../components/ProductListItem';
import SearchInput from '../components/SearchInput';
import Toggle, { ToggleOption } from '../components/Toggle';
import useDebouncedValue from '../hooks/useDebouncedValue';
import useTickers from '../hooks/useTickers';
import { useFavoritesStore } from '../state/favoritesStore';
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
  const favorites = useFavoritesStore((state) => state.favorites);
  const debouncedSearch = useDebouncedValue(search);

  const query = debouncedSearch.trim().toLowerCase();
  const visibleSymbols = SYMBOLS.filter((symbol) => {
    if (filter === 'favorites' && !favorites.includes(symbol)) return false;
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
        ListEmptyComponent={
          <AppText size={14} color={colors.muted} style={styles.empty}>
            {filter === 'favorites' && !query
              ? 'No favorites yet — tap ★ on a product to add it.'
              : 'No products match your search.'}
          </AppText>
        }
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
  empty: { textAlign: 'center', marginTop: 48, paddingHorizontal: 24 },
});
