import { createSlice, createAsyncThunk, type PayloadAction } from "@reduxjs/toolkit";
import type { AuthState, StoredUser, User } from "../types/auth";

const USERS_STORAGE_KEY = "football_news_users";
const CURRENT_USER_KEY = "football_news_current_user";

// Dữ liệu tài khoản mẫu mặc định
const DEFAULT_USERS: StoredUser[] = [
    {
        id: "usr_1",
        name: "Admin Quản Trị",
        email: "admin@example.com",
        password: "password123",
        createdAt: "2026-01-01T00:00:00.000Z",
    },
    {
        id: "usr_2",
        name: "Người Hâm Mộ Bóng Đá",
        email: "demo@gmail.com",
        password: "123456",
        createdAt: "2026-02-01T00:00:00.000Z",
    },
];

// Helper lay danh sach users tu localStorage
export const getStoredUsers = (): StoredUser[] => {
    try {
        const raw = localStorage.getItem(USERS_STORAGE_KEY);
        if (!raw) {
            localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(DEFAULT_USERS));
            return DEFAULT_USERS;
        }
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : DEFAULT_USERS;
    } catch {
        return DEFAULT_USERS;
    }
};

// Helper lay currentUser tu localStorage
const getInitialCurrentUser = (): User | null => {
    try {
        const raw = localStorage.getItem(CURRENT_USER_KEY);
        if (!raw) return null;
        return JSON.parse(raw) as User;
    } catch {
        return null;
    }
};

const initialUser = getInitialCurrentUser();

const initialState: AuthState = {
    currentUser: initialUser,
    isAuthenticated: !!initialUser,
    loading: false,
    error: null,
    successMessage: null,
};

// Async thunk: Dang nhap
export const loginThunk = createAsyncThunk<
    User,
    { identifier: string; password: string },
    { rejectValue: string }
>("auth/login", async ({ identifier, password }, { rejectWithValue }) => {
    // Giả lập network delay 400ms cho UX chân thực
    await new Promise((resolve) => setTimeout(resolve, 400));

    const trimmedId = identifier.trim().toLowerCase();
    const trimmedPassword = password.trim();

    const users = getStoredUsers();
    const found = users.find(
        (u) =>
            (u.email.toLowerCase() === trimmedId || u.name.toLowerCase() === trimmedId) &&
            u.password === trimmedPassword
    );

    if (!found) {
        return rejectWithValue("Tài khoản hoặc mật khẩu không chính xác.");
    }

    const safeUser: User = {
        id: found.id,
        name: found.name,
        email: found.email,
        avatar: found.avatar,
        createdAt: found.createdAt,
    };

    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(safeUser));
    return safeUser;
});

// Async thunk: Dang ky
export const registerThunk = createAsyncThunk<
    User,
    { name: string; email: string; password: string },
    { rejectValue: string }
>("auth/register", async ({ name, email, password }, { rejectWithValue }) => {
    await new Promise((resolve) => setTimeout(resolve, 400));

    const trimmedName = name.trim();
    const trimmedEmail = email.trim().toLowerCase();
    const trimmedPassword = password.trim();

    const users = getStoredUsers();

    const isDuplicate = users.some(
        (u) =>
            u.email.toLowerCase() === trimmedEmail ||
            u.name.toLowerCase() === trimmedName.toLowerCase()
    );

    if (isDuplicate) {
        return rejectWithValue("Email hoặc tên tài khoản này đã được sử dụng.");
    }

    const newUser: StoredUser = {
        id: `usr_${Date.now()}`,
        name: trimmedName,
        email: trimmedEmail,
        password: trimmedPassword,
        createdAt: new Date().toISOString(),
    };

    const updatedUsers = [...users, newUser];
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(updatedUsers));

    const safeUser: User = {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        createdAt: newUser.createdAt,
    };

    return safeUser;
});

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        logout: (state) => {
            state.currentUser = null;
            state.isAuthenticated = false;
            state.error = null;
            state.successMessage = null;
            localStorage.removeItem(CURRENT_USER_KEY);
        },
        clearAuthStatus: (state) => {
            state.error = null;
            state.successMessage = null;
        },
        setAuthError: (state, action: PayloadAction<string | null>) => {
            state.error = action.payload;
        },
        setAuthSuccess: (state, action: PayloadAction<string | null>) => {
            state.successMessage = action.payload;
        },
    },
    extraReducers: (builder) => {
        // Login
        builder.addCase(loginThunk.pending, (state) => {
            state.loading = true;
            state.error = null;
            state.successMessage = null;
        });
        builder.addCase(loginThunk.fulfilled, (state, action) => {
            state.loading = false;
            state.currentUser = action.payload;
            state.isAuthenticated = true;
            state.error = null;
            state.successMessage = `Xin chào ${action.payload.name}, bạn đã đăng nhập thành công!`;
        });
        builder.addCase(loginThunk.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload || "Đăng nhập thất bại. Vui lòng thử lại.";
        });

        // Register
        builder.addCase(registerThunk.pending, (state) => {
            state.loading = true;
            state.error = null;
            state.successMessage = null;
        });
        builder.addCase(registerThunk.fulfilled, (state, action) => {
            state.loading = false;
            state.error = null;
            state.successMessage = `Đăng ký tài khoản "${action.payload.name}" thành công! Vui lòng đăng nhập.`;
        });
        builder.addCase(registerThunk.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload || "Đăng ký thất bại. Vui lòng thử lại.";
        });
    },
});

export const { logout, clearAuthStatus, setAuthError, setAuthSuccess } = authSlice.actions;
export default authSlice.reducer;

