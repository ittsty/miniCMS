import api from "@/lib/axios";

type LoginPayload = {
  username: string;
  password: string;
};
export const authService = {
  login: async (data: LoginPayload) => {
    try {
      const res = await api.post("auth/login/",data);
      return res.data;
    } catch (error) {}
  },
  logout: async () => {
    try {
      const res = await api.post("auth/logout/");
      return res.data;
    } catch (error) {}
  },
  me: async () => {
    try {
      const res = await api.get("auth/me/");
      return res.data;
    } catch (error) {}
  },
};
