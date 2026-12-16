import { StyleSheet, View } from 'react-native';
import type { TickerMessage } from '../services/types';
import { formatChange, formatCompact, formatFundingRate, formatPrice } from '../utils/formatters';
import useTheme from '../hooks/useTheme';
import AppText from './AppText';
import StatTile from './StatTile';

export default function TickerStats({ ticker }: { ticker?: TickerMessage }) {
  const palette = useTheme();
  const change = ticker ? parseFloat(ticker.ltp_change_24h) - 1 : 0;
  return (
    <View style={[styles.container, { borderBottomColor: palette.border }]}>
      <View style={styles.priceRow}>
        <AppText size={28} weight="700" color={palette.text}>
          {formatPrice(ticker?.close)}
        </AppText>
        <AppText size={15} weight="600" color={change >= 0 ? palette.up : palette.down}>
          {formatChange(ticker?.ltp_change_24h)}
        </AppText>
      </View>
      <View style={styles.tiles}>
        <StatTile
          label="Mark Price"
          value={ticker ? formatPrice(parseFloat(ticker.mark_price)) : '—'}
        />
        <StatTile label="24h High" value={formatPrice(ticker?.high)} />
        <StatTile label="24h Low" value={formatPrice(ticker?.low)} />
        <StatTile
          label="24h Volume"
          value={ticker ? `$${formatCompact(ticker.turnover_usd)}` : '—'}
        />
        <StatTile label="Funding Rate" value={formatFundingRate(ticker?.funding_rate)} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    gap: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  priceRow: { flexDirection: 'row', alignItems: 'flex-end', gap: 10 },
  tiles: { flexDirection: 'row', flexWrap: 'wrap', gap: 14 },
});
