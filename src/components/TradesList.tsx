import { memo, useEffect, useRef } from 'react';
import { Animated, StyleSheet, View } from 'react-native';
import useTrades, { Trade } from '../hooks/useTrades';
import useTheme from '../hooks/useTheme';
import AppText from './AppText';

const numeric = { fontVariant: ['tabular-nums'] as const };

const TradeRow = memo(function TradeRow({ trade }: { trade: Trade }) {
  const palette = useTheme();
  const flash = useRef(new Animated.Value(0.15)).current;
  useEffect(() => {
    Animated.timing(flash, { toValue: 0, duration: 700, useNativeDriver: true }).start();
  }, [flash]);
  const color = trade.side === 'buy' ? palette.up : palette.down;
  return (
    <View style={styles.row}>
      <Animated.View
        style={[styles.flash, { opacity: flash, backgroundColor: color }]}
        pointerEvents="none"
      />
      <AppText size={13} weight="600" color={color} style={[styles.price, numeric]}>
        {trade.price}
      </AppText>
      <AppText size={13} color={palette.text} style={[styles.size, numeric]}>
        {trade.size}
      </AppText>
      <AppText size={12} weight="700" color={color} style={styles.side}>
        {trade.side.toUpperCase()}
      </AppText>
      <AppText size={12} color={palette.muted} style={[styles.time, numeric]}>
        {trade.time}
      </AppText>
    </View>
  );
});

export default function TradesList({ symbol }: { symbol: string }) {
  const palette = useTheme();
  const trades = useTrades(symbol);

  return (
    <View style={styles.container}>
      <AppText size={16} weight="700" color={palette.text}>
        Recent Trades
      </AppText>
      <View style={styles.headerRow}>
        <AppText size={11} color={palette.muted} style={styles.price}>
          PRICE
        </AppText>
        <AppText size={11} color={palette.muted} style={styles.size}>
          SIZE
        </AppText>
        <AppText size={11} color={palette.muted} style={styles.side}>
          SIDE
        </AppText>
        <AppText size={11} color={palette.muted} style={styles.time}>
          TIME
        </AppText>
      </View>
      {trades.length === 0 ? (
        <AppText size={13} color={palette.muted} style={styles.empty}>
          Waiting for trades…
        </AppText>
      ) : (
        trades.map((trade) => <TradeRow key={trade.id} trade={trade} />)
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { paddingHorizontal: 16, paddingVertical: 16, gap: 6 },
  headerRow: { flexDirection: 'row', paddingVertical: 4 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 26,
    overflow: 'hidden',
  },
  flash: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 },
  price: { flex: 1.2 },
  size: { flex: 0.8, textAlign: 'right' },
  side: { flex: 0.8, textAlign: 'right' },
  time: { flex: 1.2, textAlign: 'right' },
  empty: { paddingVertical: 16, textAlign: 'center' },
});
