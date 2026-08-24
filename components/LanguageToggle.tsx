"use client";

import type { Language } from "@/lib/types";
import { LANGUAGE_LABELS } from "@/lib/utils";

interface LanguageToggleProps {
  language: Language;
  onChange: (lang: Language) => void;
}

const languages: Language[] = ["urdu", "roman", "english"];

export default function LanguageToggle({
  language,
  onChange,
}: LanguageToggleProps) {
  return (
    <div className="inline-flex rounded-lg border border-warq-border bg-warq-surface p-1">
      {languages.map((lang) => (
        <button
          key={lang}
          type="button"
          onClick={() => onChange(lang)}
          className={`rounded-md px-4 py-2 text-sm font-medium transition-all ${
            language === lang
              ? "bg-warq-accent text-warq-bg shadow-sm"
              : "text-warq-muted hover:text-warq-text"
          }`}
        >
          {LANGUAGE_LABELS[lang]}
        </button>
      ))}
    </div>
  );
}
