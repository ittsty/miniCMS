"use client";

import { useEffect, useState } from "react";
import type { ArticlePayload, AdminArticle } from "@/services/article.service";

type Props = {
  open: boolean;
  mode: "create" | "edit";
  initialData?: AdminArticle | null;
  onClose: () => void;
  onSubmit: (data: ArticlePayload) => Promise<void>;
};

export default function ArticleForm({
  open,
  mode,
  initialData,
  onClose,
  onSubmit,
}: Props) {
  const [form, setForm] = useState<ArticlePayload>({
    title: "",
    summary: "",
    content: "",
    status: "draft",
  });
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    setErrorMessage("");

    if (mode === "edit" && initialData) {
      setForm({
        title: initialData.title,
        summary: initialData.summary,
        content: initialData.content,
        status: initialData.status,
      });
    } else {
      setForm({
        title: "",
        summary: "",
        content: "",
        status: "draft",
      });
    }
  }, [mode, initialData, open]);

  if (!open) return null;

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage("");

    if (!form.title.trim()) {
      setErrorMessage("Title is required");
      return;
    }

    if (!form.content.trim()) {
      setErrorMessage("Content is required");
      return;
    }

    try {
      setLoading(true);
      await onSubmit(form);
      onClose();
    } catch (error: any) {
      setErrorMessage(
        error?.response?.data?.detail ||
          error?.response?.data?.message ||
          "Something went wrong",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
      <div className="w-full max-w-2xl rounded-2xl bg-white p-6 shadow-xl">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-2xl font-bold">
            {mode === "create" ? "New Article" : "Edit Article"}
          </h2>
          <button
            onClick={onClose}
            className="rounded-lg border px-3 py-1 text-sm bg-white text-red-500 hover:bg-gray-100 hover:shadow-md"
            type="button"
          >
            Close
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium">Title</label>
            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              className="w-full rounded-lg border border-gray-600 px-4 py-2  focus:border-black"
              placeholder="Article title"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">Summary</label>
            <textarea
              name="summary"
              value={form.summary}
              onChange={handleChange}
              className="min-h-25 w-full rounded-lg border border-gray-600 px-4 py-2 outline-none focus:border-black"
              placeholder="Short summary"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">Content</label>
            <textarea
              name="content"
              value={form.content}
              onChange={handleChange}
              className="min-h-45 w-full rounded-lg border border-gray-600 px-4 py-2 outline-none focus:border-black"
              placeholder="Article content"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">Status</label>
            <select
              name="status"
              value={form.status}
              onChange={handleChange}
              className="w-full rounded-lg border border-gray-600 px-4 py-2 outline-none focus:border-black"
            >
              <option value="draft">draft</option>
              <option value="published">published</option>
            </select>
          </div>

          {errorMessage && (
            <p className="text-sm text-red-500">{errorMessage}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="rounded-lg bg-blue-500 px-4 py-2 text-white disabled:opacity-50 hover:bg-blue-600 shadow-md hover:shadow-lg"
          >
            {loading
              ? mode === "create"
                ? "Creating..."
                : "Updating..."
              : mode === "create"
                ? "Create Article"
                : "Update Article"}
          </button>
        </form>
      </div>
    </div>
  );
}
