import { useAppDispatch, useAppSelector } from "../store/hooks";
import { toggleFavorite } from "../store/favoritesSlice";
import type { NewsItem } from "../types/news";

export function useFavorites() {
  const dispatch = useAppDispatch();

  // check dang nhap (tra ve null neu chua dang nhap)
  const user = useAppSelector((state) => state.auth.currentUser);
  // cai nay fake vi trong do an chia ra 1 ng dung và 1 admin
  const list = useAppSelector((state) => state.favorites.list);

 // danh sach bai da luu cua tat ca tai khoan (admin, demo, ...)
  const favorites: NewsItem[] = [];
  if (user !== null) {
    for (let i = 0; i < list.length; i++) {
      if (list[i].userId === user.id) {
        favorites.push(list[i].article);
      }
    }
  }

  // check bai nay da duoc luu hay chua
  function isFavorite(articleId: string): boolean {
    for (let i = 0; i < favorites.length; i++) {
      if (favorites[i].id === articleId) {
        return true;
      }
    }
    return false;
  }

  // luu va bo luu
  function toggle(article: NewsItem) {
    if (user) {
      dispatch(toggleFavorite({ userId: user.id, article: article }));
    }
  }

  return { user, favorites, isFavorite, toggle };
}