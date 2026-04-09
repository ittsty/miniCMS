"use client";

import { articleServices } from "@/services/article.service";
import { useEffect, useRef, useState } from "react";

type Props = {
  id: string;
};

type Article = {
  id: number;
  title: string;
  summary: string;
  content: string;
  like_count: number;
  view_count: number;
};

export default function ArticleDetailView({ id }: Props) {
  const [article, setArticle] = useState<Article | null>(null);
  const [loading, setLoading] = useState(true);
  const [likeLoading, setLikeLoading] = useState(false);

  useEffect(() => {
    const fetchArticleAndIncreaseView = async () => {
      try {
        setLoading(true);

        const data = await articleServices.getArticleDetail(id);
        setArticle(data);

        const viewResult = await articleServices.increaseView(id);
        setArticle((prev) => {
          if (!prev) return prev;
          return {
            ...prev,
            view_count: viewResult?.view_count ?? prev.view_count + 1,
          };
        });
      } catch (error) {
        setArticle(null);
      } finally {
        setLoading(false);
      }
    };

    fetchArticleAndIncreaseView();
  }, [id]);

  const handleLike = async () => {
    if (!article || likeLoading) return;
    try {
      setLikeLoading(true);
      const updatedArticle = await articleServices.likeArticle(id);

      setArticle((prev) => {
        if (!prev) return prev;
        return {
          ...prev,
          like_count: updatedArticle?.like_count ?? prev.like_count + 1,
          view_count: updatedArticle?.view_count ?? prev.view_count,
        };
      });
    } catch (error) {
      console.error(error);
    } finally {
      setLikeLoading(false);
    }
  };

  if (loading) {
    return (
      <main className="min-h-screen bg-white text-black">
        <section className="mx-auto max-w-3xl px-6 py-10">
          <p className="text-gray-500">Loading article...</p>
        </section>
      </main>
    );
  }

  if (!article) {
    return (
      <main className="min-h-screen bg-white text-black">
        <section className="mx-auto max-w-3xl px-6 py-10">
          <p className="text-red-500">Article not found.</p>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-white text-black">
      <section className="mx-auto max-w-3xl px-6 py-10">
        <h1 className="mb-4 text-4xl font-bold">{article.title}</h1>
        <div className="mb-6 flex gap-4 text-sm text-gray-500">
          <span>like: {article.like_count}</span>
          <span>view: {article.view_count}</span>
        </div>
        <p className="mb-8 text-lg text-gray-700">{article.summary}</p>
        <div className="prose max-w-none">
          <p>{article.content}</p>
        </div>
        <div className="mt-8">
          <button
            onClick={handleLike}
            disabled={likeLoading}
            className="rounded-lg bg-pink-600 px-4 py-2 text-white disabled:opacity-50 shadow-md hover:bg-pink-400 hover:shadow-lg transition-all"
          >
            {likeLoading ? "Liking..." : "Like Article"}
          </button>
        </div>
      </section>
    </main>
  );
}
