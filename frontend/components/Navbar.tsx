"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { authServices } from "@/services/auth.service";

type User = {
  id: number;
  email?: string;
  username?: string;
};

export default function Navbar() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [loggingOut, setLoggingOut] = useState(false);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const data = await authServices.me();
        setUser(data);
      } catch {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  const handleLogout = async () => {
    try {
      setLoggingOut(true);
      await authServices.logout();
    } catch (error) {
      console.log(error);
    } finally {
      setUser(null);
      router.push("/login");
    }
  };

  return (
    <nav className="border-b bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">

        <div
          onClick={() => router.push("/")}
          className="cursor-pointer text-xl font-bold text-black"
        >
          Mini CMS
        </div>

        <div className="flex items-center gap-3">
          {loading ? null : user ? (
            <>
              <button
                onClick={() => router.push("/admin/articles")}
                className="rounded-lg border px-4 py-2 text-sm bg-blue-600 hover:shadow-md"
              >
                Admin
              </button>

              <button
                onClick={handleLogout}
                disabled={loggingOut}
                className="rounded-lg px-4 py-2 text-sm text-white disabled:opacity-50 bg-red-600 hover:shadow-md"
              >
                {loggingOut ? "Logging out..." : "Logout"}
              </button>
            </>
          ) : (
            <button
              onClick={() => router.push("/login")}
              className="rounded-lg bg-black px-4 py-2 text-sm text-white"
            >
              Login
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}