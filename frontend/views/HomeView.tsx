import { PublicArticle } from "@/types/article";
import Link from "next/link";
type Props = {
  initialArticles: PublicArticle[];
};

export default function HomeViews({ initialArticles }: Props) {

return (
    <main className="min-h-screen bg-gray-50">
      <section className="mx-auto max-w-5xl px-6 py-10">
        <h1 className="mb-2 text-3xl font-bold text-black">Published Articles</h1>
        <p className="mb-8 text-gray-600">Browse all published articles.</p>

        <div className="grid gap-6 md:grid-cols-2">
          {initialArticles.map((item) => (
            <article key={item.id} className="rounded-xl border bg-white p-6 shadow-sm">
              <h2 className="mb-2 text-xl font-semibold text-black">{item.title}</h2>
              <p className="mb-4 text-sm text-gray-600">{item.summary}</p>

              <div className="mb-4 flex gap-4 text-sm text-gray-500">
                <span>like : {item.like_count}</span>
                <span>view : {item.view_count}</span>
              </div>

              <Link
                href={`/articles/${item.id}`}
                className="inline-block rounded-lg bg-black px-4 py-2 text-white shadow-sm hover:bg-gray-900"
              >
                Read More
              </Link>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
