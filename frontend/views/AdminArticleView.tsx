"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { authServices } from "@/services/auth.service";

export default function AdminArticlesView() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        await authServices.me();
      } catch (error) {
        router.replace("/login");
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, [router]);

  if (loading) {
    return (
      <main className="min-h-screen bg-white text-black">
        <section className="mx-auto max-w-3xl px-6 py-10">
          <p className="text-gray-500">Checking Auth...</p>
        </section>
      </main>
    );
  }
  return (
    <main className="min-h-screen bg-gray-50 text-black">
      <section className="mx-auto max-w-6xl px-6 py-10">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Manage Articles</h1>
            <p className="text-gray-600">Create, edit, and delete articles</p>
          </div>

          <button className="rounded-lg bg-black px-4 py-2 text-white">
            + New Article
          </button>
        </div>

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
              <tr className="border-b">
                <td className="px-4 py-3">Sample Article</td>
                <td className="px-4 py-3">published</td>
                <td className="px-4 py-3">0</td>
                <td className="px-4 py-3">0</td>
                <td className="px-4 py-3">
                  <div className="flex gap-2">
                    <button className="rounded-lg border px-3 py-1">
                      Edit
                    </button>
                    <button className="rounded-lg border px-3 py-1 text-red-600">
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
