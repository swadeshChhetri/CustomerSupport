import { create } from "zustand";
import { fetchMe } from "../api/authApi";

export type User = {
  id: string;
  name: string;
  email: string;
  role: "ADMIN" | "AGENT";
};

type AuthState = {
  isAuthenticated: boolean;
  user: User | null;
  token: string | null;

  setAuth: (user: User, token: string) => void;
  logout: () => void;
  loadFromStorage: () => Promise<void>;
};

export const useAuthStore = create<AuthState>((set) => ({
  isAuthenticated: false,
  user: null,
  token: null,

  // Called after successful login/register API
  setAuth: (user, token) => {
    localStorage.setItem("token", token);

    set({
      isAuthenticated: true,
      user,
      token,
    });
  },

  logout: () => {
    localStorage.removeItem("token");

    set({
      isAuthenticated: false,
      user: null,
      token: null,
    });
  },

  // Auto login after refresh
  loadFromStorage: async () => {
    const token = localStorage.getItem("token");

    if (!token) return;

    try {
      // Optimistically set token so interceptor works
      set({ token });

      const user = await fetchMe();

      set({
        isAuthenticated: true,
        user,
        token,
      });
    } catch (err) {
      // Token invalid or expired
      localStorage.removeItem("token");
      set({
        isAuthenticated: false,
        user: null,
        token: null,
      });
    }
  },
}));
