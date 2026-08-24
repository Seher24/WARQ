"use client";

import Link from "next/link";
import type { Novel } from "@/lib/types";
import LanguageProvider from "@/components/LanguageProvider";
import { MultilingualReader } from "@/components/ContentReader";
import { getText } from "@/lib/utils";

interface NovelDetailProps {
  novel: Novel;
}

export default function NovelDetail({ novel }: NovelDetailProps) {
  return (
    <LanguageProvider>
      {(language) => (
        <div>
          <div className="mb-10 rounded-2xl border border-warq-border bg-warq-surface p-8">
            <h1
              className={`font-serif text-3xl font-bold text-warq-text ${language === "urdu" ? "text-right font-urdu" : ""}`}
              dir={language === "urdu" ? "rtl" : "ltr"}
            >
              {getText(novel.title, language)}
            </h1>
            <MultilingualReader
              text={novel.description}
              language={language}
              className="mt-4 text-warq-muted"
            />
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
                <span
                  className={`font-medium text-warq-text ${language === "urdu" ? "font-urdu text-right flex-1" : ""}`}
                  dir={language === "urdu" ? "rtl" : "ltr"}
                >
                  {getText(chapter.title, language)}
                </span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </LanguageProvider>
  );
}
