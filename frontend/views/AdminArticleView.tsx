"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  adminArticleServices,
  type AdminArticle,
  type ArticlePayload,
} from "@/services/article.service";
import { authServices } from "@/services/auth.service";
import ArticleForm from "@/components/admin/ArticleForm";

export default function AdminArticlesView() {
  const router = useRouter();

  const [articles, setArticles] = useState<AdminArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [pageError, setPageError] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [formMode, setFormMode] = useState<"create" | "edit">("create");
  const [selectedArticle, setSelectedArticle] = useState<AdminArticle | null>(
    null,
  );
  const [deleteLoadingId, setDeleteLoadingId] = useState<number | null>(null);

  useEffect(() => {
    const init = async () => {
      try {
        await authServices.me();
        const data = await adminArticleServices.getAdminArticles();
        setArticles(data);
      } catch (error) {
        router.replace("/login");
      } finally {
        setLoading(false);
      }
    };

    init();
  }, [router]);

  const handleOpenCreate = () => {
    setFormMode("create");
    setSelectedArticle(null);
    setFormOpen(true);
  };

  const handleOpenEdit = (article: AdminArticle) => {
    setFormMode("edit");
    setSelectedArticle(article);
    setFormOpen(true);
  };

  const handleCreate = async (data: ArticlePayload) => {
    const newArticle = await adminArticleServices.createArticle(data);
    setArticles((prev) => [newArticle, ...prev]);
  };

  const handleUpdate = async (data: ArticlePayload) => {
    if (!selectedArticle) return;
    const updated = await adminArticleServices.updateArticle(
      selectedArticle.id,
      data,
    );

    setArticles((prev) =>
      prev.map((item) => (item.id === selectedArticle.id ? updated : item)),
    );
  };

  const handleDelete = async (id: number) => {
    const confirmed = window.confirm("Delete this article?");
    if (!confirmed) return;

    try {
      setDeleteLoadingId(id);
      await adminArticleServices.deleteArticle(id);
      setArticles((prev) => prev.filter((item) => item.id !== id));
    } catch (error: any) {
      setPageError(
        error?.response?.data?.detail ||
          error?.response?.data?.message ||
          "Delete failed",
      );
    } finally {
      setDeleteLoadingId(null);
    }
  };

  const handleLogout = async () => {
    try {
      await authServices.logout();
      router.replace("/login");
    } catch (error) {
      console.log("logout error:", error);
    } finally {
      router.replace("/login");
    }
  };

  if (loading) {
    return (
      <main className="min-h-screen bg-gray-50">
        <section className="mx-auto max-w-6xl px-6 py-10">
          <p className="text-gray-600">Loading admin page...</p>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 text-black">
      <section className="mx-auto max-w-6xl px-6 py-10">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-3xl font-bold">Manage Articles</h1>
            <p className="text-gray-600">Create, edit, and delete articles</p>
          </div>

          <div className="flex gap-2">
            <button
              onClick={handleOpenCreate}
              className="rounded-lg bg-black px-4 py-2 text-white shadow-xs hover:bg-gray-900 hover:shadow-md"
            >
              + New Article
            </button>
            <button
              onClick={handleLogout}
              className="rounded-lg border px-4 py-2 shadow-xs hover:bg-gray-100 hover:shadow:md"
            >
              Logout
            </button>
          </div>
        </div>

        {pageError && (
          <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
            {pageError}
          </div>
        )}

        <div className="overflow-x-auto rounded-xl border bg-white shadow-sm">
          <table className="min-w-full text-left">
            <thead className="border-b bg-gray-100">
              <tr>
                <th className="px-4 py-3 text-sm font-semibold">Title</th>
                <th className="px-4 py-3 text-sm font-semibold">Status</th>
                <th className="px-4 py-3 text-sm font-semibold">Views</th>
                <th className="px-4 py-3 text-sm font-semibold">Likes</th>
                <th className="px-4 py-3 text-sm font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {articles.length > 0 ? (
                articles.map((article) => (
                  <tr key={article.id} className="border-b last:border-b-0">
                    <td className="px-4 py-3">{article.title}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${
                          article.status === "published"
                            ? "bg-green-100 text-green-700"
                            : "bg-yellow-100 text-yellow-700"
                        }`}
                      >
                        {article.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">{article.view_count}</td>
                    <td className="px-4 py-3">{article.like_count}</td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleOpenEdit(article)}
                          className="rounded-lg border px-3 py-1 hover:shadow-md"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(article.id)}
                          disabled={deleteLoadingId === article.id}
                          className="rounded-lg border px-3 py-1 text-red-600 disabled:opacity-50 hover:shadow-md"
                        >
                          {deleteLoadingId === article.id
                            ? "Deleting..."
                            : "Delete"}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={5}
                    className="px-4 py-8 text-center text-sm text-gray-500"
                  >
                    No articles found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      <ArticleForm
        open={formOpen}
        mode={formMode}
        initialData={selectedArticle}
        onClose={() => setFormOpen(false)}
        onSubmit={formMode === "create" ? handleCreate : handleUpdate}
      />
    </main>
  );
}
