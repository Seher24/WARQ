"use client";

import type { NovelChapter } from "@/lib/types";
import LanguageProvider from "@/components/LanguageProvider";
import { MultilingualReader } from "@/components/ContentReader";
import { getText } from "@/lib/utils";

interface ChapterReaderProps {
  chapter: NovelChapter;
}

export default function ChapterReader({ chapter }: ChapterReaderProps) {
  return (
    <LanguageProvider>
      {(language) => (
        <article className="rounded-2xl border border-warq-border bg-warq-surface p-8 md:p-12">
          <h1
            className={`font-serif text-2xl font-bold text-warq-text md:text-3xl ${language === "urdu" ? "text-right font-urdu" : ""}`}
            dir={language === "urdu" ? "rtl" : "ltr"}
          >
            {getText(chapter.title, language)}
          </h1>
          <div className="my-8 bg-linear-to-r from-transparent via-warq-accent/30 to-transparent" />
          <MultilingualReader
            text={chapter.content}
            language={language}
            className="text-lg leading-loose"
          />
        </article>
      )}
    </LanguageProvider>
  );
}
