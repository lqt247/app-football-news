import { configureStore } from "@reduxjs/toolkit";
import newsReducer from "./newsSlice";
import authReducer from "./authSlice";
import favoritesReducer from "./favoritesSlice";
import themeReducer from "./themeSlice";

export const store = configureStore({
  reducer: {
    news: newsReducer,
    auth: authReducer,
    favorites: favoritesReducer,
    theme: themeReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;



