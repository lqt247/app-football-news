import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { fetchFootballNews } from "../services/rssAPI";
import type { NewsItem } from "../types/news";

interface NewsState {
  items: NewsItem[];
  status: "waiting" | "loading" | "succeeded" | "failed";
}

// lay tin tuc tu api, neu kho co tin tuc thi moi lay, neu da lay roi thi bo qua
export const fetchNews = createAsyncThunk(
  "news/fetchNews",
  async () => {
    const items = await fetchFootballNews();
    if (items.length === 0) throw new Error("Không tải được tin tức");
    return items;
  },
  {
    // chi lay tin tuc khi kho chua co tin tuc, neu da co roi thi bo qua
    condition: (_, { getState }) => {
      const state = getState() as { news: NewsState };
      return state.news.status === "waiting";
    },
  }
);

const initialState: NewsState = {
  items: [],
  status: "waiting",
};

const newsSlice = createSlice({
  name: "news",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchNews.pending, (state) => {
      state.status = "loading";
    });
    builder.addCase(fetchNews.fulfilled, (state, action) => {
      state.status = "succeeded";
      state.items = action.payload;
    });
    builder.addCase(fetchNews.rejected, (state) => {
      state.status = "failed";
    });
  },
});

export default newsSlice.reducer;