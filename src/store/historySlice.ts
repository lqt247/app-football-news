import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { NewsItem } from "../types/news";

const STORAGE_KEY = "football_news_history";

// doc lich su da luu
function loadHistory(): NewsItem[] {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved === null) {
    return [];
  }
  return JSON.parse(saved);
}

interface HistoryState {
  items: NewsItem[];
}

const initialState: HistoryState = {
  items: loadHistory(),
};

const historySlice = createSlice({
  name: "history",
  initialState,
  reducers: {
    // them bai vua xem
    addHistory: (state, action: PayloadAction<NewsItem>) => {
      const article = action.payload;

      // bo bai nay ra neu da xem truoc do
      const list: NewsItem[] = [];
      for (let i = 0; i < state.items.length; i++) {
        if (state.items[i].id !== article.id) {
          list.push(state.items[i]);
        }
      }

      // dua bai vua xem len dau, chi giu 20 bai
      list.unshift(article);
      state.items = list.slice(0, 20);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items));
    },

    // xoa het lich su
    clearHistory: (state) => {
      state.items = [];
      localStorage.removeItem(STORAGE_KEY);
    },
  },
});

export const { addHistory, clearHistory } = historySlice.actions;
export default historySlice.reducer;