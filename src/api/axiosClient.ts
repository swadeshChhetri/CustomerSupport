import axios from "axios";
import { useAuthStore } from "../hooks/useAuthStore";

const api = axios.create({
  baseURL: "http://localhost:4000/api",
  withCredentials: false,
});

// Attach token automatically
api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token;

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default api;

