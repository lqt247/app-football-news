import { useAppDispatch, useAppSelector } from "../store/hooks";
import { toggleFavorite } from "../store/favoritesSlice";
import type { NewsItem } from "../types/news";

export function useFavorites() {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.currentUser);
  const favorites = useAppSelector((state) => state.favorites.items);

  function isFavorite(articleId: string): boolean {
    return favorites.some((item) => item.id === articleId);
  }

  function toggle(article: NewsItem) {
    dispatch(toggleFavorite(article));
  }

  return { user, favorites, isFavorite, toggle };
}
