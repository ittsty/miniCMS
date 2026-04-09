export type ArticleStatus = "draft" | "published";

export type ArticlePayload = {
  title: string;
  summary: string;
  content: string;
  status: ArticleStatus;
};

export type PublicArticle = {
  id: number;
  title: string;
  summary: string;
  like_count: number;
  view_count: number;
};

export type ArticleDetail = {
  id: number;
  title: string;
  summary: string;
  content: string;
  like_count: number;
  view_count: number;
};

export type AdminArticle = {
  id: number;
  title: string;
  summary: string;
  content: string;
  status: ArticleStatus;
  like_count: number;
  view_count: number;
};