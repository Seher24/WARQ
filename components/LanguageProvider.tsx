"use client";

import { useState } from "react";
import type { Language } from "@/lib/types";
import LanguageToggle from "./LanguageToggle";

interface LanguageProviderProps {
  children: (language: Language) => React.ReactNode;
  defaultLanguage?: Language;
}

export default function LanguageProvider({
  children,
  defaultLanguage = "english",
}: LanguageProviderProps) {
  const [language, setLanguage] = useState<Language>(defaultLanguage);

  return (
    <div>
      <div className="mb-8 flex justify-center">
        <LanguageToggle language={language} onChange={setLanguage} />
      </div>
      {children(language)}
    </div>
  );
}
