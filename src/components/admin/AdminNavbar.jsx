
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function AdminNavbar() {
  const router = useRouter();
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = async () => {
    try {
      setLoggingOut(true);

      const response = await fetch("/api/auth/logout", {
        method: "POST",
        credentials: "include",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Logout failed");
      }

      // Redirect to homepage after successful logout
      router.replace("/");
      router.refresh();

    } catch (error) {
      console.error("Logout Error:", error);
      alert(error.message || "Unable to logout");

    } finally {
      setLoggingOut(false);
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-neutral-200 bg-white/95 backdrop-blur-xl">
      <div className="mx-auto flex h-16 items-center justify-between px-5 sm:px-8">

        {/* BRAND */}
        <Link href="/" className="flex flex-col">
          <span className="font-serif text-xl font-bold tracking-[0.16em] text-neutral-950">
            KHAAS
          </span>

          <span className="text-[8px] tracking-[0.35em] text-neutral-500">
            FRAGRANCE
          </span>
        </Link>

        {/* NAVIGATION LINKS */}
        <nav className="flex items-center gap-3 sm:gap-6">

          <Link
            href="/"
            className="text-sm font-medium text-neutral-600 transition hover:text-black"
          >
            Home
          </Link>

          <span className="text-sm font-semibold text-neutral-950">
            Products
          </span>

          <button
            type="button"
            onClick={handleLogout}
            disabled={loggingOut}
            className="rounded-lg bg-neutral-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-neutral-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loggingOut ? "Logging out..." : "Logout"}
          </button>

        </nav>
      </div>
    </header>
  );
}
