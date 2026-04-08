type Props = {
  id: string;
};

export default function ArticleDetailView({id}:Props) {
  return (
    <main className="min-h-screen bg-white">
      <article className="mx-auto max-w-3xl px-6 py-10">
        <p className="mb-2 text-sm text-gray-500">Article ID: [{id}]</p>

        <h1 className="mb-4 text-4xl font-bold">Article Title</h1>

        <div className="mb-6 flex gap-4 text-sm text-gray-500">
          <span>👍 0</span>
          <span>👁 0</span>
          <span>Status: published</span>
        </div>

        <p className="mb-8 text-lg text-gray-700">
          This is the article summary section.
        </p>

        <div className="prose max-w-none">
          <p>
            This is the full article content. You will replace this with data
            from the backend later.
          </p>
        </div>

        <div className="mt-8">
          <button className="rounded-lg bg-black px-4 py-2 text-white">
            Like Article
          </button>
        </div>
      </article>
    </main>
  );
}