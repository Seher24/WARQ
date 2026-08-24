export type Language = "urdu" | "roman" | "english";

export type MultilingualText = Record<Language, string>;

export interface WriterProfile {
  name: string;
  title: string;
  bio: MultilingualText;
  tagline: MultilingualText;
}

export interface Poetry {
  id: string;
  title: MultilingualText;
  content: MultilingualText;
  createdAt: string;
  updatedAt: string;
}

export interface NovelChapter {
  id: string;
  title: MultilingualText;
  content: MultilingualText;
}

export interface Novel {
  id: string;
  title: MultilingualText;
  description: MultilingualText;
  chapters: NovelChapter[];
  createdAt: string;
  updatedAt: string;
}

export interface Song {
  id: string;
  title: MultilingualText;
  youtubeUrl: string;
  description?: MultilingualText;
  createdAt: string;
  updatedAt: string;
}

export interface SiteData {
  writer: WriterProfile;
  poetries: Poetry[];
  novels: Novel[];
  songs: Song[];
}
