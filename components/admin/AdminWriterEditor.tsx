"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import MultilingualInput from "@/components/admin/MultilingualInput";
import type { WriterProfile } from "@/lib/types";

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
  const [saved, setSaved] = useState(false);

  async function handleSave() {
    setSaving(true);
    setError("");
    setSaved(false);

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

      setSaved(true);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save profile");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="max-w-4xl">
      <div className="mb-8">
        <h1 className="font-serif text-3xl font-bold text-warq-text">
          Writer Profile
        </h1>
        <p className="mt-1 text-sm text-warq-muted">
          Update the introduction shown on the homepage
        </p>
      </div>

      {error && (
        <p className="mb-6 rounded-lg border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm text-red-400">
          {error}
        </p>
      )}

      {saved && (
        <p className="mb-6 rounded-lg border border-green-400/30 bg-green-400/10 px-4 py-3 text-sm text-green-400">
          Profile saved successfully.
        </p>
      )}

      <div className="rounded-xl border border-warq-admin-border bg-warq-admin-card p-6 space-y-6">
        <div>
          <label className="block text-sm font-medium text-warq-text">Name</label>
          <input
            type="text"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="mt-2 w-full rounded-lg border border-warq-admin-border bg-warq-admin-bg px-4 py-2 text-warq-text focus:border-warq-accent focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-warq-text">Title</label>
          <input
            type="text"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="mt-2 w-full rounded-lg border border-warq-admin-border bg-warq-admin-bg px-4 py-2 text-warq-text focus:border-warq-accent focus:outline-none"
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
  );
}
