"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import PageLayout from "@/components/PageLayout";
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
    <PageLayout>
      <div className="mx-auto flex w-full max-w-md flex-col items-center px-6 py-16">
        <WarqLogo size="md" className="mb-8" />
        <h1 className="font-serif text-3xl font-bold text-warq-text">
          Admin Login
        </h1>
        <p className="mt-2 text-center text-warq-muted">
          Enter the admin password to manage content
        </p>

        <form onSubmit={handleSubmit} className="mt-10 w-full space-y-4">
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Admin password"
            className="w-full rounded-lg border border-warq-border bg-warq-surface px-4 py-3 text-warq-text placeholder:text-warq-muted focus:border-warq-accent focus:outline-none"
            required
          />
          {error && <p className="text-sm text-red-400">{error}</p>}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-warq-accent px-4 py-3 font-medium text-warq-bg transition-opacity hover:opacity-90 disabled:opacity-50"
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>
      </div>
    </PageLayout>
  );
}
