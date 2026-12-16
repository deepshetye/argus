import { memo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { router } from 'expo-router';
import type { TickerMessage } from '../services/types';
import { useFavoritesStore, useIsFavorite } from '../state/favoritesStore';
import { formatChange, formatPrice } from '../utils/formatters';
import { colors } from '../theme';
import AppText from './AppText';

type Props = {
  symbol: string;
  ticker?: TickerMessage;
};

function ProductListItem({ symbol, ticker }: Props) {
  const isFavorite = useIsFavorite(symbol);
  const toggleFavorite = useFavoritesStore((state) => state.toggleFavorite);
  const change = ticker ? parseFloat(ticker.ltp_change_24h) - 1 : 0;
  return (
    <Pressable style={styles.row} onPress={() => router.push(`/product/${symbol}`)}>
      <Pressable
        hitSlop={10}
        onPress={() => toggleFavorite(symbol)}
        accessibilityLabel={isFavorite ? `Unfavorite ${symbol}` : `Favorite ${symbol}`}
      >
        <AppText size={20} color={isFavorite ? '#f59e0b' : '#d1d5db'}>
          ★
        </AppText>
      </Pressable>
      <View style={[styles.cell, styles.grow]}>
        <AppText size={16} weight="600" color="#111">
          {symbol}
        </AppText>
        <AppText size={12} color={colors.muted}>
          {ticker?.description ?? ''}
        </AppText>
      </View>
      <View style={[styles.cell, styles.cellRight]}>
        <AppText size={16} weight="600" color="#111">
          {formatPrice(ticker?.close)}
        </AppText>
        <AppText size={12} weight="600" color={change >= 0 ? '#16a34a' : '#dc2626'}>
          {formatChange(ticker?.ltp_change_24h)}
        </AppText>
      </View>
    </Pressable>
  );
}

// memo: rows only re-render when their own ticker reference changes.
export default memo(ProductListItem);

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 16,
  },
  cell: { gap: 6 },
  grow: { flex: 1 },
  cellRight: { alignItems: 'flex-end', minWidth: 90 },
});
