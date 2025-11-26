import api from "./axiosClient";

export const registerUser = async (data: any) => {
  const res = await api.post("/auth/register", data);
  return res.data.data;
};

export const loginUser = async (data: any) => {
  const res = await api.post("/auth/login", data);
  return res.data.data;
};

export const fetchMe = async () => {
  const res = await api.get("/auth/me");
  return res.data.user;
};
