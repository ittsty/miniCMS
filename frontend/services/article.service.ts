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

export const articleServices = {
  getArticle: async () => {
    try {
      const res = await api.get("articles/");
      return res.data;
    } catch (error: any) {
      throw error;
    }
  },
  getArticleDetail: async (id: string) => {
    try {
      const res = await api.get(`articles/${id}/`);
      return res.data;
    } catch (error: any) {
      throw error;
    }
  },
  likeArticle: async (id: string) => {
    try {
      const res = await api.post(`articles/${id}/like/`);
      return res.data;
    } catch (error: any) {
      throw error;
    }
  },
};

export const adminArticleServices = {
  getAdminArticle: async () => {
    try {
      const res = await api.get("admin/articles/");
      return res.data;
    } catch (error: any) {
      throw error;
    }
  },
  createArticle: async (data: ArticlePayload) => {
    try {
      const res = await api.post("admin/articles/", data);
      return res.data;
    } catch (error: any) {
      throw error;
    }
  },
  updateArticle: async (id: number, data: ArticlePayload) => {
    try {
      const res = await api.put(`admin/articles/${id}/`, data);
      return res.data;
    } catch (error: any) {
      throw error;
    }
  },
  deleteArticle: async (id: number) => {
    try {
      const res = await api.delete(`admin/articles/${id}/`);
      return res.data;
    } catch (error: any) {
      throw error;
    }
  },
};
