import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import AppText from '../../components/AppText';
import CandleChart from '../../components/CandleChart';
import ConnectionFooter from '../../components/ConnectionFooter';
import FavoriteStar from '../../components/FavoriteStar';
import Orderbook from '../../components/Orderbook';
import ScreenHeader from '../../components/ScreenHeader';
import TickerStats from '../../components/TickerStats';
import TradesList from '../../components/TradesList';
import useTickers from '../../hooks/useTickers';
import { colors } from '../../theme';

export default function DetailScreen() {
  const { symbol = '' } = useLocalSearchParams<{ symbol: string }>();
  const tickers = useTickers(symbol ? [symbol] : []);
  const ticker = tickers[symbol];

  return (
    <View style={styles.screen}>
      <ScreenHeader>
        <View style={styles.headerRow}>
          <Pressable hitSlop={10} onPress={() => router.back()} accessibilityLabel="Go back">
            <AppText size={22} weight="600">
              ←
            </AppText>
          </Pressable>
          <View style={styles.titleBlock}>
            <AppText size={18} weight="700">
              {symbol}
            </AppText>
            <AppText size={12} color={colors.muted}>
              {ticker?.description ?? ''}
            </AppText>
          </View>
          <FavoriteStar symbol={symbol} size={22} />
        </View>
      </ScreenHeader>
      <ScrollView style={styles.scroll}>
        <TickerStats ticker={ticker} />
        <CandleChart symbol={symbol} />
        <Orderbook symbol={symbol} />
        <TradesList symbol={symbol} />
      </ScrollView>
      <ConnectionFooter />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  scroll: { flex: 1 },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 10,
  },
  titleBlock: { flex: 1, gap: 2 },
});
