import { create } from "zustand";

type User = {
  id: string;
  name: string;
  email: string;
  role: "ADMIN" | "AGENT";
};

type AuthState = {
  isAuthenticated: boolean;
  user: User | null;
  login: (userData: User) => void;
  logout: () => void;
};

export const useAuthStore = create<AuthState>((set) => ({
  isAuthenticated: false,
  user: null,

  login: (userData) =>
    set({ isAuthenticated: true, user: userData }),

  logout: () =>
    set({ isAuthenticated: false, user: null }),
}));
