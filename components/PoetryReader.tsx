"use client";

import type { Poetry } from "@/lib/types";
import LanguageProvider from "@/components/LanguageProvider";
import { MultilingualReader } from "@/components/ContentReader";
import { getText } from "@/lib/utils";

interface PoetryReaderProps {
  poetry: Poetry;
}

export default function PoetryReader({ poetry }: PoetryReaderProps) {
  return (
    <LanguageProvider>
      {(language) => (
        <article className="rounded-2xl border border-warq-border bg-warq-surface p-8 md:p-12">
          <h1
            className={`font-serif text-3xl font-bold text-warq-text md:text-4xl ${language === "urdu" ? "text-right font-urdu" : ""}`}
            dir={language === "urdu" ? "rtl" : "ltr"}
          >
            {getText(poetry.title, language)}
          </h1>
          <div className="my-8 h-px bg-linear-to-r from-transparent via-warq-accent/30 to-transparent" />
          <MultilingualReader
            text={poetry.content}
            language={language}
            className="text-xl leading-loose"
          />
        </article>
      )}
    </LanguageProvider>
  );
}
