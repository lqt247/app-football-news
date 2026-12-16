import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { NewsItem } from "../types/news";
import type { User } from "../types/auth";
import { loginThunk, logout } from "./authSlice";

const CURRENT_USER_KEY = "football_news_current_user";
const FAVORITES_KEY_PREFIX = "football_news_favorites_";

const getStorageKeyForUser = (userId: string) => `${FAVORITES_KEY_PREFIX}${userId}`;

// Đọc danh sách yêu thích riêng của từng tài khoản từ localStorage
const loadUserFavorites = (userId: string | null): NewsItem[] => {
  if (!userId) return [];
  try {
    const raw = localStorage.getItem(getStorageKeyForUser(userId));
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

// Lưu danh sách yêu thích theo userId
const saveUserFavorites = (userId: string | null, items: NewsItem[]): void => {
  if (!userId) return;
  try {
    localStorage.setItem(getStorageKeyForUser(userId), JSON.stringify(items));
  } catch (e) {
    console.error("Lỗi khi lưu favorites:", e);
  }
};

// Lấy userId hiện đang đăng nhập khi khởi tạo store
const getInitialUserId = (): string | null => {
  try {
    const raw = localStorage.getItem(CURRENT_USER_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as User | null;
    return parsed?.id ?? null;
  } catch {
    return null;
  }
};

interface FavoritesState {
  activeUserId: string | null;
  items: NewsItem[];
}

const initialUserId = getInitialUserId();

const initialState: FavoritesState = {
  activeUserId: initialUserId,
  items: loadUserFavorites(initialUserId),
};

const favoritesSlice = createSlice({
  name: "favorites",
  initialState,
  reducers: {
    addFavorite: (state, action: PayloadAction<NewsItem>) => {
      if (!state.activeUserId) return;
      const exists = state.items.some((item) => item.id === action.payload.id);
      if (!exists) {
        state.items.unshift(action.payload);
        saveUserFavorites(state.activeUserId, state.items);
      }
    },
    removeFavorite: (state, action: PayloadAction<string>) => {
      if (!state.activeUserId) return;
      state.items = state.items.filter((item) => item.id !== action.payload);
      saveUserFavorites(state.activeUserId, state.items);
    },
    toggleFavorite: (state, action: PayloadAction<NewsItem>) => {
      if (!state.activeUserId) return;
      const index = state.items.findIndex((item) => item.id === action.payload.id);
      if (index >= 0) {
        // Đã có -> Xóa khỏi yêu thích
        state.items.splice(index, 1);
      } else {
        // Chưa có -> Thêm vào đầu danh sách
        state.items.unshift(action.payload);
      }
      saveUserFavorites(state.activeUserId, state.items);
    },
    clearFavorites: (state) => {
      if (!state.activeUserId) return;
      state.items = [];
      try {
        localStorage.removeItem(getStorageKeyForUser(state.activeUserId));
      } catch (e) {
        console.error("Lỗi khi xóa favorites:", e);
      }
    },
  },
  extraReducers: (builder) => {
    // Khi đăng nhập thành công -> nạp danh sách yêu thích của tài khoản đó
    builder.addCase(loginThunk.fulfilled, (state, action) => {
      state.activeUserId = action.payload.id;
      state.items = loadUserFavorites(action.payload.id);
    });

    // Khi đăng xuất -> xóa trắng state trên RAM (vẫn giữ nguyên dữ liệu trong localStorage của user)
    builder.addCase(logout, (state) => {
      state.activeUserId = null;
      state.items = [];
    });
  },
});

export const { addFavorite, removeFavorite, toggleFavorite, clearFavorites } =
  favoritesSlice.actions;

export default favoritesSlice.reducer;
