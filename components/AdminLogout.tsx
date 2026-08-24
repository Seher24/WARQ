"use client";

import { useRouter } from "next/navigation";

export default function AdminLogout() {
  const router = useRouter();

  async function handleLogout() {
    await fetch("/api/auth", { method: "DELETE" });
    router.push("/admin");
    router.refresh();
  }

  return (
    <button
      onClick={handleLogout}
      className="rounded-lg border border-warq-border px-4 py-2 text-sm text-warq-muted hover:border-red-400 hover:text-red-400 transition-colors"
    >
      Logout
    </button>
  );
}
