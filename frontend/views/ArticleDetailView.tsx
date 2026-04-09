"use client";

import { useEffect, useState } from "react";
import { articleServices } from "@/services/article.service";
import type { ArticleDetail } from "@/types/article";

type Props = {
  id: string;
  initialArticle: ArticleDetail;
};

export default function ArticleDetailView({ id, initialArticle }: Props) {
  const [article, setArticle] = useState<ArticleDetail>(initialArticle);
  const [likeLoading, setLikeLoading] = useState(false);

  useEffect(() => {
    const viewedKey = `viewed-${id}`;
    const alreadyViewed = sessionStorage.getItem(viewedKey);

    if (alreadyViewed) return;

    sessionStorage.setItem(viewedKey, "true");

    const increaseView = async () => {
      try {
        const viewResult = await articleServices.increaseView(id);
        setArticle((prev) => ({
          ...prev,
          view_count: viewResult?.view_count ?? prev.view_count + 1,
        }));
      } catch (error) {
        console.error("increase view failed:", error);
      }
    };

    increaseView();
  }, [id]);

  const handleLike = async () => {
    if (likeLoading) return;

    setArticle((prev) => ({
      ...prev,
      like_count: prev.like_count + 1,
    }));

    try {
      setLikeLoading(true);
      const updatedArticle = await articleServices.likeArticle(id);
      if (updatedArticle?.like_count !== undefined) {
        setArticle((prev) => ({
          ...prev,
          like_count: updatedArticle.like_count ?? prev.like_count,
          view_count: updatedArticle.view_count ?? prev.view_count,
        }));
      }
    } catch (error) {
      setArticle((prev) => ({
        ...prev,
        like_count: prev.like_count - 1,
      }));
      console.error(error);
    } finally {
      setLikeLoading(false);
    }
  };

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
            className="rounded-lg bg-pink-600 px-4 py-2 text-white shadow-md transition-all hover:bg-pink-400 hover:shadow-lg disabled:opacity-50"
          >
            {likeLoading ? "Liking..." : "Like Article"}
          </button>
        </div>
      </section>
    </main>
  );
}