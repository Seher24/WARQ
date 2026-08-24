import type { Language, MultilingualText } from "./types";

export const LANGUAGE_LABELS: Record<Language, string> = {
  urdu: "اردو",
  roman: "Roman",
  english: "English",
};

export function getText(text: MultilingualText, lang: Language): string {
  return text[lang] || text.english || text.roman || text.urdu || "";
}

export function generateId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

export function getYouTubeEmbedUrl(url: string): string | null {
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([a-zA-Z0-9_-]{11})/,
  ];
  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match) return `https://www.youtube.com/embed/${match[1]}`;
  }
  return null;
}

export function emptyMultilingualText(): MultilingualText {
  return { urdu: "", roman: "", english: "" };
}
