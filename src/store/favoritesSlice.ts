import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { NewsItem } from "../types/news";

const STORAGE_KEY = "football_news_favorites";

//  nguoi nao luu bai nao
interface FavoriteRow {
  userId: string;
  article: NewsItem;
}

interface FavoritesState {
  list: FavoriteRow[];
}

// cai nay doc danh sach tu localStorage (fake, khong co server)
function loadList(): FavoriteRow[] {
  const text = localStorage.getItem(STORAGE_KEY);

  if (text === null) {
    return [];
  }

  try {
    return JSON.parse(text);
  } catch (error) {
    return [];
  }
}

const initialState: FavoritesState = {
  list: loadList(),
};

const favoritesSlice = createSlice({
  name: "favorites",
  initialState: initialState,
  reducers: {
    // chua luu thi luu, luu roi thi thoi
    toggleFavorite: (state, action: PayloadAction<FavoriteRow>) => {
      const userId = action.payload.userId;
      const article = action.payload.article;

      // tim vi tri bai da luu (-1 la chua co)
      let foundIndex = -1;
      for (let i = 0; i < state.list.length; i++) {
        const row = state.list[i];
        if (row.userId == userId && row.article.id === article.id) {
          foundIndex = i;
        }
      }

      if (foundIndex === -1) {
        state.list.unshift({ userId: userId, article: article });
      } else {
        state.list.splice(foundIndex, 1);
      }

      // ghi lai de F5 khong mat
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.list));
    },
  },
});

export const { toggleFavorite } = favoritesSlice.actions;
export default favoritesSlice.reducer;