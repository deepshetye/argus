import { StyleSheet, View } from 'react-native';
import useOrderbook, { OrderbookRow } from '../hooks/useOrderbook';
import { colors } from '../theme';
import AppText from './AppText';

const ASK = '#dc2626';
const BID = '#16a34a';
const ASK_BAR = 'rgba(220, 38, 38, 0.08)';
const BID_BAR = 'rgba(22, 163, 74, 0.10)';

const numeric = { fontVariant: ['tabular-nums'] as const };

function LevelRow({ row, side, maxTotal }: { row?: OrderbookRow; side: 'bid' | 'ask'; maxTotal: number }) {
  const widthPct = row && maxTotal > 0 ? (row.total / maxTotal) * 100 : 0;
  return (
    <View style={styles.row}>
      <View
        style={[
          styles.depthBar,
          { width: `${widthPct}%`, backgroundColor: side === 'ask' ? ASK_BAR : BID_BAR },
        ]}
      />
      <AppText size={13} weight="600" color={side === 'ask' ? ASK : BID} style={[styles.price, numeric]}>
        {row?.price ?? ''}
      </AppText>
      <AppText size={13} color="#111" style={[styles.size, numeric]}>
        {row?.size ?? ''}
      </AppText>
      <AppText size={13} color={colors.muted} style={[styles.total, numeric]}>
        {row ? row.total.toFixed(3) : ''}
      </AppText>
    </View>
  );
}

export default function Orderbook({ symbol, depth = 10 }: { symbol: string; depth?: number }) {
  const view = useOrderbook(symbol, depth);

  // Fixed row slots keyed by position: rows update in place, never remount,
  // so the book repaints text/bar widths without any layout shift.
  const slots = Array.from({ length: depth });

  return (
    <View style={styles.container}>
      <AppText size={16} weight="700" color="#111">
        Orderbook
      </AppText>
      <View style={styles.headerRow}>
        <AppText size={11} color={colors.muted} style={styles.price}>
          PRICE
        </AppText>
        <AppText size={11} color={colors.muted} style={styles.size}>
          SIZE
        </AppText>
        <AppText size={11} color={colors.muted} style={styles.total}>
          TOTAL
        </AppText>
      </View>
      {slots.map((_, i) => (
        // Worst ask on top, best ask adjacent to the spread row.
        <LevelRow key={`ask-${i}`} side="ask" row={view?.asks[depth - 1 - i]} maxTotal={view?.maxTotal ?? 0} />
      ))}
      <View style={styles.spreadRow}>
        <AppText size={12} weight="600" color={colors.muted} style={numeric}>
          {view
            ? `Spread: ${view.spread.toFixed(2)} (${view.spreadPct.toFixed(3)}%)`
            : 'Loading orderbook…'}
        </AppText>
      </View>
      {slots.map((_, i) => (
        <LevelRow key={`bid-${i}`} side="bid" row={view?.bids[i]} maxTotal={view?.maxTotal ?? 0} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    gap: 6,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#ddd',
  },
  headerRow: { flexDirection: 'row', paddingVertical: 4 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 24,
    overflow: 'hidden',
  },
  depthBar: {
    position: 'absolute',
    right: 0,
    top: 0,
    bottom: 0,
  },
  price: { flex: 1.2 },
  size: { flex: 1, textAlign: 'right' },
  total: { flex: 1, textAlign: 'right' },
  spreadRow: { alignItems: 'center', paddingVertical: 6 },
});
