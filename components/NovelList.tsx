import Link from "next/link";
import type { Novel } from "@/lib/types";

interface NovelListProps {
  novels: Novel[];
}

export default function NovelList({ novels }: NovelListProps) {
  if (novels.length === 0) {
    return (
      <p className="py-16 text-center text-warq-muted">
        No novels available yet. Check back soon.
      </p>
    );
  }

  return (
    <div className="space-y-4">
      {novels.map((novel) => (
        <Link
          key={novel.id}
          href={`/novels/${novel.id}`}
          className="group block rounded-2xl border border-warq-border bg-warq-surface p-7 transition-all hover:border-warq-accent/40 hover:shadow-lg hover:shadow-warq-accent/5"
        >
          <h2 className="font-serif text-xl font-semibold text-warq-text transition-colors group-hover:text-warq-accent md:text-2xl">
            {novel.title.english || novel.title.roman || novel.title.urdu}
          </h2>
          <p className="mt-3 leading-relaxed text-warq-muted">
            {novel.description.english || novel.description.roman || novel.description.urdu}
          </p>
          <p className="mt-4 text-sm text-warq-accent/80">
            {novel.chapters.length}{" "}
            {novel.chapters.length === 1 ? "chapter" : "chapters"}
          </p>
        </Link>
      ))}
    </div>
  );
}
