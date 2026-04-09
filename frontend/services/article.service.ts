import api from "@/lib/axios";

export type ArticlePayload = {
  title: string;
  summary: string;
  content: string;
  status: "draft" | "published";
};

export type AdminArticle = {
  id: number;
  title: string;
  summary: string;
  content: string;
  status: "draft" | "published";
  like_count: number;
  view_count: number;
};

export type PublicArticle = {
  id: number;
  title: string;
  summary: string;
  like_count: number;
  view_count: number;
};

export const articleServices = {
  getArticles: async () => {
    const res = await api.get("articles/");
    return res.data;
  },
  getArticleDetail: async (id: string) => {
    const res = await api.get(`articles/${id}/`);
    return res.data;
  },
  increaseView: async (id: string) => {
    const res = await api.post(`articles/${id}/view/`);
    return res.data;
  },
  likeArticle: async (id: string) => {
    const res = await api.post(`articles/${id}/like/`);
    return res.data;
  },
};

export const adminArticleServices = {
  getAdminArticles: async () => {
    const res = await api.get("admin/articles/");
    return res.data;
  },
  createArticle: async (data: ArticlePayload) => {
    const res = await api.post("admin/articles/", data);
    return res.data;
  },
  updateArticle: async (id: number, data: ArticlePayload) => {
    const res = await api.put(`admin/articles/${id}/`, data);
    return res.data;
  },
  deleteArticle: async (id: number) => {
    const res = await api.delete(`admin/articles/${id}/`);
    return res.data;
  },
};
