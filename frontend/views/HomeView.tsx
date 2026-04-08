"use client";
import { articleServices } from "@/services/article.service";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type Article = {
  id: number;
  title: string;
  summary: string;
  like_count: number;
  view_count: number;
};

export default function HomeViews() {
  const [article, setArticle] = useState<Article[]>([]);
  const router = useRouter();

  useEffect(() => {
    const fetchData = async () => {
      const data = await articleServices.getArticle();
      setArticle(data);
    };

    fetchData();
  }, []);

  return (
    <main className="min-h-screen bg-gray-50 text-black">
      <section className="mx-auto max-w-5xl px-6 py-10">
        <h1 className="mb-2 text-3xl font-bold">Published Articles</h1>
        <p className="mb-8 text-gray-600">Browse all published articles.</p>

        <div className="grid gap-6 md:grid-cols-2">
          {article.map((item) => (
            <article
              className="rounded-xl border bg-white p-6 shadow-sm"
              key={item.id}
            >
              <h2 className="mb-2 text-xl font-semibold">{item.title}</h2>
              <p className="mb-4 text-sm text-gray-600">{item.summary}</p>

              <div className="mb-4 flex gap-4 text-sm text-gray-500">
                <span>Like {item.like_count}</span>
                <span>View Count {item.view_count} </span>
              </div>

              <button
                className="rounded-lg bg-black px-4 py-2 text-white"
                onClick={() => router.push(`/articles/${item.id}`)}
              >
                Read More
              </button>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
