import Link from "next/link";
import type { Novel } from "@/lib/types";

interface NovelListProps {
  novels: Novel[];
}

export default function NovelList({ novels }: NovelListProps) {
  if (novels.length === 0) {
    return (
      <p className="text-center text-warq-muted py-12">
        No novels available yet.
      </p>
    );
  }

  return (
    <div className="space-y-4">
      {novels.map((novel) => (
        <Link
          key={novel.id}
          href={`/novels/${novel.id}`}
          className="block rounded-xl border border-warq-border bg-warq-surface p-6 transition-all hover:border-warq-accent/50 hover:shadow-md"
        >
          <h2 className="font-serif text-xl font-semibold text-warq-text">
            {novel.title.english || novel.title.roman || novel.title.urdu}
          </h2>
          <p className="mt-2 text-warq-muted">
            {novel.description.english || novel.description.roman || novel.description.urdu}
          </p>
          <p className="mt-3 text-sm text-warq-accent/80">
            {novel.chapters.length}{" "}
            {novel.chapters.length === 1 ? "chapter" : "chapters"}
          </p>
        </Link>
      ))}
    </div>
  );
}
