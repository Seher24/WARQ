"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import PageLayout from "@/components/PageLayout";
import AdminLogout from "@/components/AdminLogout";
import MultilingualInput from "@/components/admin/MultilingualInput";
import type { Poetry } from "@/lib/types";
import { emptyMultilingualText } from "@/lib/utils";

interface AdminPoetryManagerProps {
  poetries: Poetry[];
}

export default function AdminPoetryManager({ poetries }: AdminPoetryManagerProps) {
  const router = useRouter();
  const [items, setItems] = useState(poetries);
  const [editing, setEditing] = useState<Poetry | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    title: emptyMultilingualText(),
    content: emptyMultilingualText(),
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setItems(poetries);
  }, [poetries]);

  function startNew() {
    setEditing(null);
    setShowForm(true);
    setError("");
    setForm({ title: emptyMultilingualText(), content: emptyMultilingualText() });
  }

  function startEdit(poetry: Poetry) {
    setEditing(poetry);
    setShowForm(true);
    setError("");
    setForm({ title: { ...poetry.title }, content: { ...poetry.content } });
  }

  async function handleSave() {
    setSaving(true);
    setError("");

    try {
      const res = await fetch("/api/poetry", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: editing?.id,
          title: form.title,
          content: form.content,
          createdAt: editing?.createdAt,
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Failed to save poetry");
      }

      const saved: Poetry = await res.json();
      setItems((prev) => {
        const index = prev.findIndex((item) => item.id === saved.id);
        if (index >= 0) {
          const next = [...prev];
          next[index] = saved;
          return next;
        }
        return [saved, ...prev];
      });
      setEditing(null);
      setShowForm(false);
      setForm({ title: emptyMultilingualText(), content: emptyMultilingualText() });
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save poetry");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this poem?")) return;

    try {
      const res = await fetch(`/api/poetry?id=${id}`, {
        method: "DELETE",
        credentials: "include",
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Failed to delete poetry");
      }
      setItems((prev) => prev.filter((item) => item.id !== id));
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete poetry");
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
              Manage Poetry
            </h1>
          </div>
          <div className="flex gap-2">
            <button
              onClick={startNew}
              className="rounded-lg bg-warq-accent px-4 py-2 text-sm font-medium text-warq-bg"
            >
              Add New
            </button>
            <AdminLogout />
          </div>
        </div>

        {error && (
          <p className="mb-6 rounded-lg border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm text-red-400">
            {error}
          </p>
        )}

        {showForm && (
          <div className="mb-10 rounded-xl border border-warq-border bg-warq-surface p-6 space-y-6">
            <h2 className="font-serif text-xl font-semibold text-warq-text">
              {editing ? "Edit Poem" : "New Poem"}
            </h2>
            <MultilingualInput
              label="Title"
              value={form.title}
              onChange={(title) => setForm({ ...form, title })}
              rows={1}
            />
            <MultilingualInput
              label="Content"
              value={form.content}
              onChange={(content) => setForm({ ...form, content })}
              rows={6}
            />
            <div className="flex gap-3">
              <button
                type="button"
                onClick={handleSave}
                disabled={saving}
                className="rounded-lg bg-warq-accent px-6 py-2 text-sm font-medium text-warq-bg disabled:opacity-50"
              >
                {saving ? "Saving..." : "Save"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setEditing(null);
                  setShowForm(false);
                  setError("");
                  setForm({ title: emptyMultilingualText(), content: emptyMultilingualText() });
                }}
                className="rounded-lg border border-warq-border px-6 py-2 text-sm text-warq-muted"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        <div className="space-y-3">
          {items.map((poem) => (
            <div
              key={poem.id}
              className="flex items-center justify-between rounded-xl border border-warq-border bg-warq-surface p-5"
            >
              <div>
                <h3 className="font-medium text-warq-text">{poem.title.english || poem.title.roman || poem.title.urdu}</h3>
                <p className="mt-1 text-sm text-warq-muted line-clamp-1">
                  {poem.content.english || poem.content.roman || poem.content.urdu}
                </p>
              </div>
              <div className="flex gap-2 shrink-0 ml-4">
                <button
                  type="button"
                  onClick={() => startEdit(poem)}
                  className="rounded-lg border border-warq-border px-3 py-1.5 text-sm text-warq-muted hover:text-warq-accent"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(poem.id)}
                  className="rounded-lg border border-warq-border px-3 py-1.5 text-sm text-warq-muted hover:text-red-400"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </PageLayout>
  );
}
