import { promises as fs } from "fs";
import path from "path";
import type { Novel, Poetry, SiteData, Song, WriterProfile } from "./types";

const DATA_DIR = path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "site.json");

async function ensureDataFile(): Promise<void> {
  try {
    await fs.access(DATA_FILE);
  } catch {
    await fs.mkdir(DATA_DIR, { recursive: true });
    const { defaultData } = await import("./default-data");
    await fs.writeFile(DATA_FILE, JSON.stringify(defaultData, null, 2), "utf-8");
  }
}

export async function readSiteData(): Promise<SiteData> {
  await ensureDataFile();
  const raw = await fs.readFile(DATA_FILE, "utf-8");
  return JSON.parse(raw) as SiteData;
}

async function writeSiteData(data: SiteData): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify(data, null, 2), "utf-8");
}

export async function getWriter(): Promise<WriterProfile> {
  const data = await readSiteData();
  return data.writer;
}

export async function updateWriter(writer: WriterProfile): Promise<WriterProfile> {
  const data = await readSiteData();
  data.writer = writer;
  await writeSiteData(data);
  return writer;
}

export async function getPoetries(): Promise<Poetry[]> {
  const data = await readSiteData();
  return data.poetries.sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export async function getPoetry(id: string): Promise<Poetry | undefined> {
  const poetries = await getPoetries();
  return poetries.find((p) => p.id === id);
}

export async function savePoetry(poetry: Poetry): Promise<Poetry> {
  const data = await readSiteData();
  const index = data.poetries.findIndex((p) => p.id === poetry.id);
  if (index >= 0) {
    data.poetries[index] = poetry;
  } else {
    data.poetries.push(poetry);
  }
  await writeSiteData(data);
  return poetry;
}

export async function deletePoetry(id: string): Promise<boolean> {
  const data = await readSiteData();
  const before = data.poetries.length;
  data.poetries = data.poetries.filter((p) => p.id !== id);
  if (data.poetries.length === before) return false;
  await writeSiteData(data);
  return true;
}

export async function getNovels(): Promise<Novel[]> {
  const data = await readSiteData();
  return data.novels.sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export async function getNovel(id: string): Promise<Novel | undefined> {
  const novels = await getNovels();
  return novels.find((n) => n.id === id);
}

export async function saveNovel(novel: Novel): Promise<Novel> {
  const data = await readSiteData();
  const index = data.novels.findIndex((n) => n.id === novel.id);
  if (index >= 0) {
    data.novels[index] = novel;
  } else {
    data.novels.push(novel);
  }
  await writeSiteData(data);
  return novel;
}

export async function deleteNovel(id: string): Promise<boolean> {
  const data = await readSiteData();
  const before = data.novels.length;
  data.novels = data.novels.filter((n) => n.id !== id);
  if (data.novels.length === before) return false;
  await writeSiteData(data);
  return true;
}

export async function getSongs(): Promise<Song[]> {
  const data = await readSiteData();
  return data.songs.sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export async function getSong(id: string): Promise<Song | undefined> {
  const songs = await getSongs();
  return songs.find((s) => s.id === id);
}

export async function saveSong(song: Song): Promise<Song> {
  const data = await readSiteData();
  const index = data.songs.findIndex((s) => s.id === song.id);
  if (index >= 0) {
    data.songs[index] = song;
  } else {
    data.songs.push(song);
  }
  await writeSiteData(data);
  return song;
}

export async function deleteSong(id: string): Promise<boolean> {
  const data = await readSiteData();
  const before = data.songs.length;
  data.songs = data.songs.filter((s) => s.id !== id);
  if (data.songs.length === before) return false;
  await writeSiteData(data);
  return true;
}
