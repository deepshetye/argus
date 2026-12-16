import { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import useCandles, { Candle } from '../hooks/useCandles';
import type { Resolution } from '../services/types';
import { colors } from '../theme';
import AppText from './AppText';

const CHART_HEIGHT = 120;
const CANDLE_WIDTH = 6;
const CANDLE_GAP = 3;

type CandleColumnProps = {
  candle: Candle;
  min: number;
  max: number;
};

const CandleColumn = memo(function CandleColumn({ candle, min, max }: CandleColumnProps) {
  const range = max - min || 1;
  const y = (value: number) => ((max - value) / range) * CHART_HEIGHT;
  const up = candle.close >= candle.open;
  const color = up ? colors.up : colors.down;
  const bodyTop = y(Math.max(candle.open, candle.close));
  const bodyHeight = Math.max(Math.abs(y(candle.open) - y(candle.close)), 2);
  const wickTop = y(candle.high);
  const wickHeight = Math.max(y(candle.low) - wickTop, 1);
  return (
    <View style={styles.column}>
      <View style={[styles.wick, { top: wickTop, height: wickHeight, backgroundColor: color }]} />
      <View style={[styles.body, { top: bodyTop, height: bodyHeight, backgroundColor: color }]} />
    </View>
  );
});

type Props = {
  symbol: string;
  resolution?: Resolution;
};

export default function CandleChart({ symbol, resolution = '1m' }: Props) {
  const candles = useCandles(symbol, resolution);
  const min = Math.min(...candles.map((c) => c.low));
  const max = Math.max(...candles.map((c) => c.high));

  return (
    <View style={styles.container}>
      <View style={styles.titleRow}>
        <AppText size={16} weight="700" color={colors.textDark}>
          Price Chart
        </AppText>
        <AppText size={11} color={colors.muted}>
          {resolution} · builds from live data
        </AppText>
      </View>
      {candles.length === 0 ? (
        <View style={[styles.chart, styles.center]}>
          <AppText size={13} color={colors.muted}>
            Waiting for candles…
          </AppText>
        </View>
      ) : (
        <View style={styles.chart}>
          {candles.map((candle) => (
            <CandleColumn key={candle.startTime} candle={candle} min={min} max={max} />
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    gap: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#ddd',
  },
  titleRow: { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between' },
  chart: { height: CHART_HEIGHT, flexDirection: 'row', gap: CANDLE_GAP },
  center: { alignItems: 'center', justifyContent: 'center' },
  column: { width: CANDLE_WIDTH, height: CHART_HEIGHT },
  wick: { position: 'absolute', left: CANDLE_WIDTH / 2 - 0.5, width: 1 },
  body: { position: 'absolute', left: 0, right: 0, borderRadius: 1 },
});
