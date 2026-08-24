"use client";

import type { Language } from "@/lib/types";
import { getText } from "@/lib/utils";

interface ContentReaderProps {
  content: string;
  language: Language;
  className?: string;
}

export default function ContentReader({
  content,
  language,
  className = "",
}: ContentReaderProps) {
  const isUrdu = language === "urdu";

  return (
    <div
      className={`whitespace-pre-wrap leading-relaxed text-lg text-warq-text ${isUrdu ? "font-urdu text-right" : ""} ${className}`}
      dir={isUrdu ? "rtl" : "ltr"}
    >
      {content}
    </div>
  );
}

interface MultilingualReaderProps {
  text: { urdu: string; roman: string; english: string };
  language: Language;
  className?: string;
}

export function MultilingualReader({
  text,
  language,
  className,
}: MultilingualReaderProps) {
  return (
    <ContentReader
      content={getText(text, language)}
      language={language}
      className={className}
    />
  );
}
