import Link from "next/link";
import type { Novel } from "@/lib/types";

interface NovelDetailProps {
  novel: Novel;
}

export default function NovelDetail({ novel }: NovelDetailProps) {
  return (
    <div>
      <div className="mb-10 rounded-2xl border border-warq-border bg-warq-surface p-8">
        <h1 className="font-serif text-3xl font-bold text-warq-text">
          {novel.title.english || novel.title.roman || novel.title.urdu}
        </h1>
        <p className="mt-4 text-warq-muted">
          {novel.description.english || novel.description.roman || novel.description.urdu}
        </p>
      </div>

      <h2 className="mb-4 font-serif text-xl font-semibold text-warq-text">
        Chapters
      </h2>
      <div className="space-y-3">
        {novel.chapters.map((chapter, index) => (
          <Link
            key={chapter.id}
            href={`/novels/${novel.id}/${chapter.id}`}
            className="flex items-center gap-4 rounded-xl border border-warq-border bg-warq-surface p-5 transition-all hover:border-warq-accent/50"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-warq-accent/10 font-serif text-warq-accent">
              {index + 1}
            </span>
            <span className="font-medium text-warq-text">
              {chapter.title.english || chapter.title.roman || chapter.title.urdu}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
