"use client";

import Link from "next/link";
import type { Novel } from "@/lib/types";
import LanguageProvider from "@/components/LanguageProvider";
import { getText } from "@/lib/utils";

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
    <LanguageProvider>
      {(language) => (
        <div className="space-y-4">
          {novels.map((novel) => (
            <Link
              key={novel.id}
              href={`/novels/${novel.id}`}
              className="block rounded-xl border border-warq-border bg-warq-surface p-6 transition-all hover:border-warq-accent/50 hover:shadow-md"
            >
              <h2
                className={`font-serif text-xl font-semibold text-warq-text ${language === "urdu" ? "text-right font-urdu" : ""}`}
                dir={language === "urdu" ? "rtl" : "ltr"}
              >
                {getText(novel.title, language)}
              </h2>
              <p
                className={`mt-2 text-warq-muted ${language === "urdu" ? "text-right font-urdu" : ""}`}
                dir={language === "urdu" ? "rtl" : "ltr"}
              >
                {getText(novel.description, language)}
              </p>
              <p className="mt-3 text-sm text-warq-accent/80">
                {novel.chapters.length}{" "}
                {novel.chapters.length === 1 ? "chapter" : "chapters"}
              </p>
            </Link>
          ))}
        </div>
      )}
    </LanguageProvider>
  );
}
