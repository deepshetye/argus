import { useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import AppText from '../components/AppText';
import ConnectionFooter from '../components/ConnectionFooter';
import ProductListItem from '../components/ProductListItem';
import ScreenHeader from '../components/ScreenHeader';
import SearchInput from '../components/SearchInput';
import ThemeToggle from '../components/ThemeToggle';
import Toggle, { ToggleOption } from '../components/Toggle';
import useDebouncedValue from '../hooks/useDebouncedValue';
import useTickers from '../hooks/useTickers';
import { useFavoritesStore } from '../state/favoritesStore';
import useTheme from '../hooks/useTheme';
import { SYMBOLS, ProductSymbol } from '../services/config';

type Filter = 'all' | 'favorites';

const FILTER_OPTIONS: ToggleOption<Filter>[] = [
  { value: 'all', label: 'All' },
  { value: 'favorites', label: '★' },
];

export default function ListScreen() {
  const palette = useTheme();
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
    <View style={[styles.screen, { backgroundColor: palette.bg }]}>
      <ScreenHeader>
        <View style={styles.headerRow}>
          <AppText size={22} weight="700" color={palette.headerText}>
            Argus
          </AppText>
          <View style={styles.headerRight}>
            <ThemeToggle />
            <Toggle options={FILTER_OPTIONS} value={filter} onChange={setFilter} />
          </View>
        </View>
        <SearchInput
          placeholder="Search by name or symbol..."
          value={search}
          onChangeText={setSearch}
        />
      </ScreenHeader>
      <FlatList
        style={styles.list}
        data={visibleSymbols}
        keyExtractor={(symbol) => symbol}
        renderItem={({ item }: { item: ProductSymbol }) => (
          <ProductListItem symbol={item} ticker={tickers[item]} />
        )}
        ItemSeparatorComponent={() => <View style={[styles.separator, { backgroundColor: palette.border }]} />}
        ListEmptyComponent={
          <AppText size={14} color={palette.muted} style={styles.empty}>
            {filter === 'favorites' && !query
              ? 'No favorites yet — tap ★ on a product to add it.'
              : 'No products match your search.'}
          </AppText>
        }
      />
      <ConnectionFooter />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  list: { flex: 1 },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
  },
  separator: { height: StyleSheet.hairlineWidth },
  headerRight: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  empty: { textAlign: 'center', marginTop: 48, paddingHorizontal: 24 },
});
