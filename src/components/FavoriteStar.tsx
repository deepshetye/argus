import { Pressable } from 'react-native';
import { useFavoritesStore, useIsFavorite } from '../state/favoritesStore';
import AppText from './AppText';

type Props = {
  symbol: string;
  size?: number;
};

export default function FavoriteStar({ symbol, size = 20 }: Props) {
  const isFavorite = useIsFavorite(symbol);
  const toggleFavorite = useFavoritesStore((state) => state.toggleFavorite);
  return (
    <Pressable
      hitSlop={10}
      onPress={() => toggleFavorite(symbol)}
      accessibilityLabel={isFavorite ? `Unfavorite ${symbol}` : `Favorite ${symbol}`}
    >
      <AppText size={size} color={isFavorite ? '#f59e0b' : '#d1d5db'}>
        ★
      </AppText>
    </Pressable>
  );
}
