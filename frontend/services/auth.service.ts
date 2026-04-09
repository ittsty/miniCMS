import api from "@/lib/axios";

type LoginPayload = {
  username: string;
  password: string;
};

export const authServices = {
  login: async (data: LoginPayload) => {
    const res = await api.post("auth/login/", data);
    return res.data;
  },
  logout: async () => {
    const res = await api.post("auth/logout/");
    return res.data;
  },
  me: async () => {
    const res = await api.get("auth/me/");
    return res.data;
  },
};
