import Link from "next/link";
import type { Poetry } from "@/lib/types";

interface PoetryListProps {
  poetries: Poetry[];
}

export default function PoetryList({ poetries }: PoetryListProps) {
  if (poetries.length === 0) {
    return (
      <p className="text-center text-warq-muted py-12">
        No poetry available yet.
      </p>
    );
  }

  return (
    <div className="space-y-4">
      {poetries.map((poem) => (
        <Link
          key={poem.id}
          href={`/poetry/${poem.id}`}
          className="block rounded-xl border border-warq-border bg-warq-surface p-6 transition-all hover:border-warq-accent/50 hover:shadow-md"
        >
          <h2 className="font-serif text-xl font-semibold text-warq-text">
            {poem.title.english || poem.title.roman || poem.title.urdu}
          </h2>
          <p className="mt-2 line-clamp-2 text-warq-muted">
            {poem.content.english || poem.content.roman || poem.content.urdu}
          </p>
        </Link>
      ))}
    </div>
  );
}
