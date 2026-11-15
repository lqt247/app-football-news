import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type ThemeMode = "light" | "dark";

const THEME_STORAGE_KEY = "football_news_theme";

const getInitialTheme = (): ThemeMode => {
    try {
        const saved = localStorage.getItem(THEME_STORAGE_KEY);
        if (saved === "light" || saved === "dark") return saved;
        if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
            return "dark";
        }
        return "light";
    } catch {
        return "light";
    }
};

const initialTheme = getInitialTheme();
if (typeof document !== "undefined") {
    document.documentElement.setAttribute("data-bs-theme", initialTheme);
}

interface ThemeState {
    mode: ThemeMode;
}

const initialState: ThemeState = {
    mode: initialTheme,
};

const themeSlice = createSlice({
    name: "theme",
    initialState,
    reducers: {
        toggleTheme: (state) => {
            state.mode = state.mode === "light" ? "dark" : "light";
            try {
                localStorage.setItem(THEME_STORAGE_KEY, state.mode);
                document.documentElement.setAttribute("data-bs-theme", state.mode);
            } catch (e) {
                console.error("Lỗi khi lưu theme:", e);
            }
        },
        setTheme: (state, action: PayloadAction<ThemeMode>) => {
            state.mode = action.payload;
            try {
                localStorage.setItem(THEME_STORAGE_KEY, state.mode);
                document.documentElement.setAttribute("data-bs-theme", state.mode);
            } catch (e) {
                console.error("Lỗi khi lưu theme:", e);
            }
        },
    },
});

export const { toggleTheme, setTheme } = themeSlice.actions;
export default themeSlice.reducer;

