export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  createdAt?: string;
  role?: string;
}

export interface StoredUser extends User {
  password: string;
}

export interface AuthPromptState {
  isOpen: boolean;
  message: string;
  redirectFrom?: string;
}

export interface AuthState {
  currentUser: User | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
  successMessage: string | null;
  authPrompt: AuthPromptState;
}
