export default function HomeViews() {
  return (
    <main className="min-h-screen bg-gray-50">
      <section className="mx-auto max-w-5xl px-6 py-10">
        <h1 className="mb-2 text-3xl font-bold">Published Articles</h1>
        <p className="mb-8 text-gray-600">
          Browse all published articles.
        </p>

        <div className="grid gap-6 md:grid-cols-2">
          <article className="rounded-xl border bg-white p-6 shadow-sm">
            <h2 className="mb-2 text-xl font-semibold">Article Title</h2>
            <p className="mb-4 text-sm text-gray-600">
              Article summary goes here...
            </p>

            <div className="mb-4 flex gap-4 text-sm text-gray-500">
              <span>👍 0</span>
              <span>👁 0</span>
            </div>

            <button className="rounded-lg bg-black px-4 py-2 text-white">
              Read More
            </button>
          </article>
        </div>
      </section>
    </main>
  );
}