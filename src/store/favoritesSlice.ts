import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { NewsItem } from "../types/news";

const FAVORITES_STORAGE_KEY = "football_news_favorites";

// Helper lấy danh sách yêu thích từ localStorage
const getInitialFavorites = (): NewsItem[] => {
  try {
    const raw = localStorage.getItem(FAVORITES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

interface FavoritesState {
  items: NewsItem[];
}

const initialState: FavoritesState = {
  items: getInitialFavorites(),
};

const favoritesSlice = createSlice({
  name: "favorites",
  initialState,
  reducers: {
    addFavorite: (state, action: PayloadAction<NewsItem>) => {
      const exists = state.items.some((item) => item.id === action.payload.id);
      if (!exists) {
        state.items.unshift(action.payload);
        try {
          localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(state.items));
        } catch (e) {
          console.error("Lỗi khi lưu favorites:", e);
        }
      }
    },
    removeFavorite: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
      try {
        localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(state.items));
      } catch (e) {
        console.error("Lỗi khi cập nhật favorites:", e);
      }
    },
    toggleFavorite: (state, action: PayloadAction<NewsItem>) => {
      const index = state.items.findIndex((item) => item.id === action.payload.id);
      if (index >= 0) {
        // Đã có -> Xóa khỏi yêu thích
        state.items.splice(index, 1);
      } else {
        // Chưa có -> Thêm vào đầu danh sách
        state.items.unshift(action.payload);
      }
      try {
        localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(state.items));
      } catch (e) {
        console.error("Lỗi khi lưu favorites:", e);
      }
    },
    clearFavorites: (state) => {
      state.items = [];
      try {
        localStorage.removeItem(FAVORITES_STORAGE_KEY);
      } catch (e) {
        console.error("Lỗi khi xóa favorites:", e);
      }
    },
  },
});

export const { addFavorite, removeFavorite, toggleFavorite, clearFavorites } =
    favoritesSlice.actions;

export default favoritesSlice.reducer;

