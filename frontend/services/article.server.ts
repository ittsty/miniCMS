import type { PublicArticle, ArticleDetail } from "@/types/article";

const API_URL =
  process.env.INTERNAL_API_URL || process.env.NEXT_PUBLIC_API_URL;
export async function getPublishedArticlesServer(): Promise<PublicArticle[]> {
  try {
    const res = await fetch(`${API_URL}articles/`, {
      cache: "no-store",
    });

    if (!res.ok) return [];
    return res.json();
  } catch {
    return [];
  }
}

export async function getArticleDetailServer(id: string): Promise<ArticleDetail | null> {
  try {
    const res = await fetch(`${API_URL}articles/${id}/`, {
      cache: "no-store",
    });

    if (!res.ok) return null;
    return res.json();
  } catch {
    return null;
  }
}