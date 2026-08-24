"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import PageLayout from "@/components/PageLayout";
import AdminLogout from "@/components/AdminLogout";
import MultilingualInput from "@/components/admin/MultilingualInput";
import type { Song } from "@/lib/types";
import { emptyMultilingualText } from "@/lib/utils";

interface AdminSongsManagerProps {
  songs: Song[];
}

export default function AdminSongsManager({ songs }: AdminSongsManagerProps) {
  const router = useRouter();
  const [editing, setEditing] = useState<Song | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    title: emptyMultilingualText(),
    description: emptyMultilingualText(),
    youtubeUrl: "",
  });
  const [saving, setSaving] = useState(false);

  function startNew() {
    setEditing(null);
    setShowForm(true);
    setForm({
      title: emptyMultilingualText(),
      description: emptyMultilingualText(),
      youtubeUrl: "",
    });
  }

  function startEdit(song: Song) {
    setEditing(song);
    setShowForm(true);
    setForm({
      title: { ...song.title },
      description: song.description
        ? { ...song.description }
        : emptyMultilingualText(),
      youtubeUrl: song.youtubeUrl,
    });
  }

  async function handleSave() {
    setSaving(true);
    await fetch("/api/songs", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: editing?.id,
        title: form.title,
        description: form.description,
        youtubeUrl: form.youtubeUrl,
        createdAt: editing?.createdAt,
      }),
    });
    setSaving(false);
    setEditing(null);
    setShowForm(false);
    router.refresh();
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this song?")) return;
    await fetch(`/api/songs?id=${id}`, { method: "DELETE" });
    router.refresh();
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
              Manage Songs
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

        {showForm && (
          <div className="mb-10 rounded-xl border border-warq-border bg-warq-surface p-6 space-y-6">
            <h2 className="font-serif text-xl font-semibold text-warq-text">
              {editing ? "Edit Song" : "New Song"}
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
              rows={2}
            />
            <div>
              <label className="block text-sm font-medium text-warq-text">
                YouTube URL
              </label>
              <input
                type="url"
                value={form.youtubeUrl}
                onChange={(e) =>
                  setForm({ ...form, youtubeUrl: e.target.value })
                }
                placeholder="https://www.youtube.com/watch?v=..."
                className="mt-2 w-full rounded-lg border border-warq-border bg-warq-bg px-4 py-2 text-warq-text focus:border-warq-accent focus:outline-none"
              />
            </div>
            <div className="flex gap-3">
              <button
                onClick={handleSave}
                disabled={saving}
                className="rounded-lg bg-warq-accent px-6 py-2 text-sm font-medium text-warq-bg disabled:opacity-50"
              >
                {saving ? "Saving..." : "Save"}
              </button>
              <button
                onClick={() => {
                  setEditing(null);
                  setShowForm(false);
                  setForm({
                    title: emptyMultilingualText(),
                    description: emptyMultilingualText(),
                    youtubeUrl: "",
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
          {songs.map((song) => (
            <div
              key={song.id}
              className="flex items-center justify-between rounded-xl border border-warq-border bg-warq-surface p-5"
            >
              <div>
                <h3 className="font-medium text-warq-text">{song.title.english}</h3>
                <p className="mt-1 text-sm text-warq-muted truncate max-w-md">
                  {song.youtubeUrl}
                </p>
              </div>
              <div className="flex gap-2 shrink-0 ml-4">
                <button
                  onClick={() => startEdit(song)}
                  className="rounded-lg border border-warq-border px-3 py-1.5 text-sm text-warq-muted hover:text-warq-accent"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(song.id)}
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
