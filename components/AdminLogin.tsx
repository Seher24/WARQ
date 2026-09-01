"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import WarqLogo from "@/components/WarqLogo";

export default function AdminLogin() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const res = await fetch("/api/auth", {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });

    if (res.ok) {
      router.push("/admin/dashboard");
      router.refresh();
    } else {
      setError("Invalid password. Please try again.");
    }
    setLoading(false);
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-6">
      <div className="w-full max-w-sm">
        <div className="mb-10 text-center">
          <WarqLogo size="md" className="mx-auto" />
          <p className="mt-4 text-xs font-medium uppercase tracking-widest text-warq-accent">
            Private workspace
          </p>
        </div>

        <div className="rounded-2xl border border-warq-admin-border bg-warq-admin-card p-8">
          <h1 className="font-serif text-2xl font-bold text-warq-text">Sign in</h1>
          <p className="mt-2 text-sm text-warq-muted">
            For admins and owners only
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="w-full rounded-lg border border-warq-admin-border bg-warq-admin-bg px-4 py-3 text-warq-text placeholder:text-warq-muted focus:border-warq-accent focus:outline-none"
              required
            />
            {error && <p className="text-sm text-red-400">{error}</p>}
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-warq-accent px-4 py-3 font-medium text-warq-bg transition-opacity hover:opacity-90 disabled:opacity-50"
            >
              {loading ? "Signing in..." : "Enter workspace"}
            </button>
          </form>
        </div>

        <p className="mt-6 text-center text-xs text-warq-muted">
          This area is not linked from the public site.
        </p>
      </div>
    </div>
  );
}
