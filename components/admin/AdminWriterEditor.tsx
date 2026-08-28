"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import PageLayout from "@/components/PageLayout";
import AdminLogout from "@/components/AdminLogout";
import MultilingualInput from "@/components/admin/MultilingualInput";
import type { WriterProfile } from "@/lib/types";
import { emptyMultilingualText } from "@/lib/utils";

interface AdminWriterEditorProps {
  writer: WriterProfile;
}

export default function AdminWriterEditor({ writer }: AdminWriterEditorProps) {
  const router = useRouter();
  const [form, setForm] = useState({
    name: writer.name,
    title: writer.title,
    bio: { ...writer.bio },
    tagline: { ...writer.tagline },
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function handleSave() {
    setSaving(true);
    setError("");

    try {
      const res = await fetch("/api/writer", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Failed to save profile");
      }

      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save profile");
    } finally {
      setSaving(false);
    }
  }

  return (
    <PageLayout>
      <div className="mx-auto max-w-4xl px-6 py-12">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <Link href="/admin/dashboard" className="text-sm text-warq-muted hover:text-warq-accent">
              ← Dashboard
            </Link>
            <h1 className="mt-2 font-serif text-3xl font-bold text-warq-text">
              Edit Writer Profile
            </h1>
          </div>
          <AdminLogout />
        </div>

        {error && (
          <p className="mb-6 rounded-lg border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm text-red-400">
            {error}
          </p>
        )}

        <div className="rounded-xl border border-warq-border bg-warq-surface p-6 space-y-6">
          <div>
            <label className="block text-sm font-medium text-warq-text">Name</label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="mt-2 w-full rounded-lg border border-warq-border bg-warq-bg px-4 py-2 text-warq-text focus:border-warq-accent focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-warq-text">Title</label>
            <input
              type="text"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="mt-2 w-full rounded-lg border border-warq-border bg-warq-bg px-4 py-2 text-warq-text focus:border-warq-accent focus:outline-none"
            />
          </div>
          <MultilingualInput
            label="Tagline"
            value={form.tagline}
            onChange={(tagline) => setForm({ ...form, tagline })}
            rows={1}
          />
          <MultilingualInput
            label="Bio"
            value={form.bio}
            onChange={(bio) => setForm({ ...form, bio })}
            rows={5}
          />
          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
            className="rounded-lg bg-warq-accent px-6 py-2 text-sm font-medium text-warq-bg disabled:opacity-50"
          >
            {saving ? "Saving..." : "Save Profile"}
          </button>
        </div>
      </div>
    </PageLayout>
  );
}
