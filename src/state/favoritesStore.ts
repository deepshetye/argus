import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { mmkvStorage } from './mmkv';

type FavoritesState = {
  favorites: string[];
  toggleFavorite: (symbol: string) => void;
};

export const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set) => ({
      favorites: [],
      toggleFavorite: (symbol) =>
        set((state) => ({
          favorites: state.favorites.includes(symbol)
            ? state.favorites.filter((s) => s !== symbol)
            : [...state.favorites, symbol],
        })),
    }),
    { name: 'favorites', storage: createJSONStorage(() => mmkvStorage) }
  )
);

export const useIsFavorite = (symbol: string) =>
  useFavoritesStore((state) => state.favorites.includes(symbol));
