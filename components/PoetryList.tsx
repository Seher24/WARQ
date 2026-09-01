import Link from "next/link";
import type { Poetry } from "@/lib/types";

interface PoetryListProps {
  poetries: Poetry[];
}

export default function PoetryList({ poetries }: PoetryListProps) {
  if (poetries.length === 0) {
    return (
      <p className="py-16 text-center text-warq-muted">
        No poetry available yet. Check back soon.
      </p>
    );
  }

  return (
    <div className="space-y-4">
      {poetries.map((poem) => (
        <Link
          key={poem.id}
          href={`/poetry/${poem.id}`}
          className="group block rounded-2xl border border-warq-border bg-warq-surface p-7 transition-all hover:border-warq-accent/40 hover:shadow-lg hover:shadow-warq-accent/5"
        >
          <h2 className="font-serif text-xl font-semibold text-warq-text transition-colors group-hover:text-warq-accent md:text-2xl">
            {poem.title.english || poem.title.roman || poem.title.urdu}
          </h2>
          <p className="mt-3 line-clamp-2 leading-relaxed text-warq-muted">
            {poem.content.english || poem.content.roman || poem.content.urdu}
          </p>
          <p className="mt-4 text-sm font-medium text-warq-accent opacity-0 transition-opacity group-hover:opacity-100">
            Read in Urdu, Roman, or English &rarr;
          </p>
        </Link>
      ))}
    </div>
  );
}
