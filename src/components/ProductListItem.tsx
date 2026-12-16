import { memo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { router } from 'expo-router';
import type { TickerMessage } from '../services/types';
import { formatChange, formatPrice } from '../utils/formatters';
import { colors } from '../theme';
import AppText from './AppText';
import FavoriteStar from './FavoriteStar';

type Props = {
  symbol: string;
  ticker?: TickerMessage;
};

function ProductListItem({ symbol, ticker }: Props) {
  const change = ticker ? parseFloat(ticker.ltp_change_24h) - 1 : 0;
  return (
    <Pressable style={styles.row} onPress={() => router.push(`/product/${symbol}`)}>
      <FavoriteStar symbol={symbol} />
      <View style={[styles.cell, styles.grow]}>
        <AppText size={16} weight="600" color={colors.textDark}>
          {symbol}
        </AppText>
        <AppText size={12} color={colors.muted}>
          {ticker?.description ?? ''}
        </AppText>
      </View>
      <View style={[styles.cell, styles.cellRight]}>
        <AppText size={16} weight="600" color={colors.textDark}>
          {formatPrice(ticker?.close)}
        </AppText>
        <AppText size={12} weight="600" color={change >= 0 ? colors.up : colors.down}>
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
