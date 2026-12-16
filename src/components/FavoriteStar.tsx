import { Pressable } from 'react-native';
import useTheme from '../hooks/useTheme';
import { useFavoritesStore, useIsFavorite } from '../state/favoritesStore';
import AppText from './AppText';

type Props = {
  symbol: string;
  size?: number;
};

export default function FavoriteStar({ symbol, size = 20 }: Props) {
  const palette = useTheme();
  const isFavorite = useIsFavorite(symbol);
  const toggleFavorite = useFavoritesStore((state) => state.toggleFavorite);
  return (
    <Pressable
      hitSlop={10}
      onPress={() => toggleFavorite(symbol)}
      accessibilityLabel={isFavorite ? `Unfavorite ${symbol}` : `Favorite ${symbol}`}
    >
      <AppText size={size} color={isFavorite ? palette.star : palette.starInactive}>
        ★
      </AppText>
    </Pressable>
  );
}
