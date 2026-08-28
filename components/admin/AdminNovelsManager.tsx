"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import PageLayout from "@/components/PageLayout";
import AdminLogout from "@/components/AdminLogout";
import MultilingualInput from "@/components/admin/MultilingualInput";
import type { Novel, NovelChapter } from "@/lib/types";
import { emptyMultilingualText, generateId } from "@/lib/utils";

interface AdminNovelsManagerProps {
  novels: Novel[];
}

export default function AdminNovelsManager({ novels }: AdminNovelsManagerProps) {
  const router = useRouter();
  const [items, setItems] = useState(novels);
  const [editing, setEditing] = useState<Novel | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    title: emptyMultilingualText(),
    description: emptyMultilingualText(),
    chapters: [] as NovelChapter[],
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setItems(novels);
  }, [novels]);

  function startNew() {
    setEditing(null);
    setShowForm(true);
    setError("");
    setForm({
      title: emptyMultilingualText(),
      description: emptyMultilingualText(),
      chapters: [],
    });
  }

  function startEdit(novel: Novel) {
    setEditing(novel);
    setShowForm(true);
    setError("");
    setForm({
      title: { ...novel.title },
      description: { ...novel.description },
      chapters: novel.chapters.map((c) => ({ ...c, title: { ...c.title }, content: { ...c.content } })),
    });
  }

  function addChapter() {
    setForm({
      ...form,
      chapters: [
        ...form.chapters,
        {
          id: generateId("ch"),
          title: emptyMultilingualText(),
          content: emptyMultilingualText(),
        },
      ],
    });
  }

  function updateChapter(index: number, chapter: NovelChapter) {
    const chapters = [...form.chapters];
    chapters[index] = chapter;
    setForm({ ...form, chapters });
  }

  function removeChapter(index: number) {
    setForm({ ...form, chapters: form.chapters.filter((_, i) => i !== index) });
  }

  async function handleSave() {
    setSaving(true);
    setError("");

    try {
      const res = await fetch("/api/novels", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: editing?.id,
          title: form.title,
          description: form.description,
          chapters: form.chapters,
          createdAt: editing?.createdAt,
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Failed to save novel");
      }

      const saved: Novel = await res.json();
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
      setForm({
        title: emptyMultilingualText(),
        description: emptyMultilingualText(),
        chapters: [],
      });
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save novel");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this novel?")) return;

    try {
      const res = await fetch(`/api/novels?id=${id}`, {
        method: "DELETE",
        credentials: "include",
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Failed to delete novel");
      }
      setItems((prev) => prev.filter((item) => item.id !== id));
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete novel");
    }
  }

  const showFormPanel = showForm;

  return (
    <PageLayout>
      <div className="mx-auto max-w-4xl px-6 py-12">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <Link href="/admin/dashboard" className="text-sm text-warq-muted hover:text-warq-accent">
              ← Dashboard
            </Link>
            <h1 className="mt-2 font-serif text-3xl font-bold text-warq-text">
              Manage Novels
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

        {showFormPanel && (
          <div className="mb-10 rounded-xl border border-warq-border bg-warq-surface p-6 space-y-6">
            <h2 className="font-serif text-xl font-semibold text-warq-text">
              {editing ? "Edit Novel" : "New Novel"}
            </h2>
            <MultilingualInput
              label="Title"
              value={form.title}
              onChange={(title) => setForm({ ...form, title })}
              rows={1}
            />
            <MultilingualInput
              label="Description"
              value={form.description}
              onChange={(description) => setForm({ ...form, description })}
              rows={3}
            />

            <div>
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-sm font-medium text-warq-text">Chapters</h3>
                <button
                  onClick={addChapter}
                  className="text-sm text-warq-accent hover:underline"
                >
                  + Add Chapter
                </button>
              </div>
              <div className="space-y-6">
                {form.chapters.map((chapter, index) => (
                  <div
                    key={chapter.id}
                    className="rounded-lg border border-warq-border bg-warq-bg p-4 space-y-4"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-warq-accent">
                        Chapter {index + 1}
                      </span>
                      <button
                        onClick={() => removeChapter(index)}
                        className="text-sm text-red-400 hover:underline"
                      >
                        Remove
                      </button>
                    </div>
                    <MultilingualInput
                      label="Chapter Title"
                      value={chapter.title}
                      onChange={(title) =>
                        updateChapter(index, { ...chapter, title })
                      }
                      rows={1}
                    />
                    <MultilingualInput
                      label="Chapter Content"
                      value={chapter.content}
                      onChange={(content) =>
                        updateChapter(index, { ...chapter, content })
                      }
                      rows={6}
                    />
                  </div>
                ))}
              </div>
            </div>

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
                  setForm({
                    title: emptyMultilingualText(),
                    description: emptyMultilingualText(),
                    chapters: [],
                  });
                }}
                className="rounded-lg border border-warq-border px-6 py-2 text-sm text-warq-muted"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        <div className="space-y-3">
          {items.map((novel) => (
            <div
              key={novel.id}
              className="flex items-center justify-between rounded-xl border border-warq-border bg-warq-surface p-5"
            >
              <div>
                <h3 className="font-medium text-warq-text">
                  {novel.title.english || novel.title.roman || novel.title.urdu}
                </h3>
                <p className="mt-1 text-sm text-warq-muted">
                  {novel.chapters.length} chapters
                </p>
              </div>
              <div className="flex gap-2 shrink-0 ml-4">
                <button
                  type="button"
                  onClick={() => startEdit(novel)}
                  className="rounded-lg border border-warq-border px-3 py-1.5 text-sm text-warq-muted hover:text-warq-accent"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(novel.id)}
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
