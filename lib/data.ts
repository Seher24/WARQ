import type { Novel, NovelChapter, Poetry, Song, WriterProfile } from "./types";

import { ensureDatabase } from "./db";
import { defaultData } from "./default-data";

type JsonRecord = Record<string, unknown>;

function asMultilingual(value: unknown) {
  const record = (value ?? {}) as JsonRecord;

  return {
    urdu: String(record.urdu ?? ""),
    roman: String(record.roman ?? ""),
    english: String(record.english ?? ""),
  };
}

/**
 * Seed the database with default data if it is empty.
 */
async function seedIfEmpty(): Promise<void> {
  const sql = await ensureDatabase();

  const writerRows = await sql`
    SELECT id
    FROM writer
    LIMIT 1
  `;

  if (writerRows.length > 0) {
    return;
  }

  const { writer, poetries, novels, songs } = defaultData;

  // ─────────────────────────────────────────────
  // WRITER
  // ─────────────────────────────────────────────

  await sql`
    INSERT INTO writer (
      id,
      name,
      title,
      bio,
      tagline
    )
    VALUES (
      1,
      ${writer.name},
      ${writer.title},
      ${JSON.stringify(writer.bio)}::jsonb,
      ${JSON.stringify(writer.tagline)}::jsonb
    )
    ON CONFLICT (id) DO NOTHING
  `;

  // ─────────────────────────────────────────────
  // POETRIES
  // ─────────────────────────────────────────────

  for (const poem of poetries) {
    await sql`
      INSERT INTO poetries (
        id,
        title_urdu,
        title_roman,
        title_english,
        content_urdu,
        content_roman,
        content_english,
        created_at,
        updated_at
      )
      VALUES (
        ${poem.id},
        ${poem.title.urdu},
        ${poem.title.roman},
        ${poem.title.english},
        ${poem.content.urdu},
        ${poem.content.roman},
        ${poem.content.english},
        ${poem.createdAt},
        ${poem.updatedAt}
      )
      ON CONFLICT (id) DO NOTHING
    `;
  }

  // ─────────────────────────────────────────────
  // NOVELS
  // ─────────────────────────────────────────────

  for (const novel of novels) {
    await sql`
      INSERT INTO novels (
        id,
        title_urdu,
        title_roman,
        title_english,
        description_urdu,
        description_roman,
        description_english,
        created_at,
        updated_at
      )
      VALUES (
        ${novel.id},
        ${novel.title.urdu},
        ${novel.title.roman},
        ${novel.title.english},
        ${novel.description.urdu},
        ${novel.description.roman},
        ${novel.description.english},
        ${novel.createdAt},
        ${novel.updatedAt}
      )
      ON CONFLICT (id) DO NOTHING
    `;

    // Save novel chapters in the separate chapters table.
    for (let index = 0; index < novel.chapters.length; index++) {
      const chapter = novel.chapters[index];

      await sql`
        INSERT INTO novel_chapters (
          id,
          novel_id,
          chapter_order,
          title_urdu,
          title_roman,
          title_english,
          content_urdu,
          content_roman,
          content_english
        )
        VALUES (
          ${chapter.id},
          ${novel.id},
          ${index},
          ${chapter.title.urdu},
          ${chapter.title.roman},
          ${chapter.title.english},
          ${chapter.content.urdu},
          ${chapter.content.roman},
          ${chapter.content.english}
        )
        ON CONFLICT (id) DO NOTHING
      `;
    }
  }

  // ─────────────────────────────────────────────
  // SONGS
  // ─────────────────────────────────────────────

  for (const song of songs) {
    await sql`
      INSERT INTO songs (
        id,
        title_urdu,
        title_roman,
        title_english,
        youtube_url,
        description_urdu,
        description_roman,
        description_english,
        created_at,
        updated_at
      )
      VALUES (
        ${song.id},
        ${song.title.urdu},
        ${song.title.roman},
        ${song.title.english},
        ${song.youtubeUrl},
        ${song.description?.urdu ?? ""},
        ${song.description?.roman ?? ""},
        ${song.description?.english ?? ""},
        ${song.createdAt},
        ${song.updatedAt}
      )
      ON CONFLICT (id) DO NOTHING
    `;
  }
}

// ─────────────────────────────────────────────
// WRITER
// ─────────────────────────────────────────────

export async function getWriter(): Promise<WriterProfile> {
  await seedIfEmpty();

  const sql = await ensureDatabase();

  const rows = await sql`
    SELECT
      name,
      title,
      bio,
      tagline
    FROM writer
    WHERE id = 1
    LIMIT 1
  `;

  const row = rows[0];

  if (!row) {
    throw new Error("Writer profile is missing from the database.");
  }

  return {
    name: String(row.name),
    title: String(row.title),
    bio: asMultilingual(row.bio),
    tagline: asMultilingual(row.tagline),
  };
}

export async function updateWriter(
  writer: WriterProfile,
): Promise<WriterProfile> {
  const sql = await ensureDatabase();

  await sql`
    INSERT INTO writer (
      id,
      name,
      title,
      bio,
      tagline
    )
    VALUES (
      1,
      ${writer.name},
      ${writer.title},
      ${JSON.stringify(writer.bio)}::jsonb,
      ${JSON.stringify(writer.tagline)}::jsonb
    )
    ON CONFLICT (id) DO UPDATE SET
      name = EXCLUDED.name,
      title = EXCLUDED.title,
      bio = EXCLUDED.bio,
      tagline = EXCLUDED.tagline
  `;

  return writer;
}

// ─────────────────────────────────────────────
// POETRIES
// ─────────────────────────────────────────────

export async function getPoetries(): Promise<Poetry[]> {
  await seedIfEmpty();

  const sql = await ensureDatabase();

  const rows = await sql`
    SELECT
      id,
      title_urdu,
      title_roman,
      title_english,
      content_urdu,
      content_roman,
      content_english,
      created_at,
      updated_at
    FROM poetries
    ORDER BY created_at DESC
  `;

  return rows.map((row) => ({
    id: String(row.id),

    title: {
      urdu: String(row.title_urdu ?? ""),
      roman: String(row.title_roman ?? ""),
      english: String(row.title_english ?? ""),
    },

    content: {
      urdu: String(row.content_urdu ?? ""),
      roman: String(row.content_roman ?? ""),
      english: String(row.content_english ?? ""),
    },

    createdAt: new Date(String(row.created_at)).toISOString(),
    updatedAt: new Date(String(row.updated_at)).toISOString(),
  }));
}

export async function getPoetry(id: string): Promise<Poetry | undefined> {
  const sql = await ensureDatabase();

  const rows = await sql`
    SELECT
      id,
      title_urdu,
      title_roman,
      title_english,
      content_urdu,
      content_roman,
      content_english,
      created_at,
      updated_at
    FROM poetries
    WHERE id = ${id}
    LIMIT 1
  `;

  const row = rows[0];

  if (!row) {
    return undefined;
  }

  return {
    id: String(row.id),

    title: {
      urdu: String(row.title_urdu ?? ""),
      roman: String(row.title_roman ?? ""),
      english: String(row.title_english ?? ""),
    },

    content: {
      urdu: String(row.content_urdu ?? ""),
      roman: String(row.content_roman ?? ""),
      english: String(row.content_english ?? ""),
    },

    createdAt: new Date(String(row.created_at)).toISOString(),
    updatedAt: new Date(String(row.updated_at)).toISOString(),
  };
}

export async function savePoetry(poetry: Poetry): Promise<Poetry> {
  const sql = await ensureDatabase();

  await sql`
    INSERT INTO poetries (
      id,
      title_urdu,
      title_roman,
      title_english,
      content_urdu,
      content_roman,
      content_english,
      created_at,
      updated_at
    )
    VALUES (
      ${poetry.id},
      ${poetry.title.urdu},
      ${poetry.title.roman},
      ${poetry.title.english},
      ${poetry.content.urdu},
      ${poetry.content.roman},
      ${poetry.content.english},
      ${poetry.createdAt},
      ${poetry.updatedAt}
    )
    ON CONFLICT (id) DO UPDATE SET
      title_urdu = EXCLUDED.title_urdu,
      title_roman = EXCLUDED.title_roman,
      title_english = EXCLUDED.title_english,
      content_urdu = EXCLUDED.content_urdu,
      content_roman = EXCLUDED.content_roman,
      content_english = EXCLUDED.content_english,
      created_at = EXCLUDED.created_at,
      updated_at = EXCLUDED.updated_at
  `;

  return poetry;
}

export async function deletePoetry(id: string): Promise<boolean> {
  const sql = await ensureDatabase();

  const rows = await sql`
    DELETE FROM poetries
    WHERE id = ${id}
    RETURNING id
  `;

  return rows.length > 0;
}

// ─────────────────────────────────────────────
// NOVELS
// ─────────────────────────────────────────────

export async function getNovels(): Promise<Novel[]> {
  await seedIfEmpty();

  const sql = await ensureDatabase();

  const rows = await sql`
    SELECT
      id,
      title_urdu,
      title_roman,
      title_english,
      description_urdu,
      description_roman,
      description_english,
      created_at,
      updated_at
    FROM novels
    ORDER BY created_at DESC
  `;

  const novels: Novel[] = [];

  for (const row of rows) {
    const chapters = await getNovelChapters(String(row.id));

    novels.push({
      id: String(row.id),

      title: {
        urdu: String(row.title_urdu ?? ""),
        roman: String(row.title_roman ?? ""),
        english: String(row.title_english ?? ""),
      },

      description: {
        urdu: String(row.description_urdu ?? ""),
        roman: String(row.description_roman ?? ""),
        english: String(row.description_english ?? ""),
      },

      chapters,

      createdAt: new Date(String(row.created_at)).toISOString(),

      updatedAt: new Date(String(row.updated_at)).toISOString(),
    });
  }

  return novels;
}

export async function getNovel(id: string): Promise<Novel | undefined> {
  const sql = await ensureDatabase();

  const rows = await sql`
    SELECT
      id,
      title_urdu,
      title_roman,
      title_english,
      description_urdu,
      description_roman,
      description_english,
      created_at,
      updated_at
    FROM novels
    WHERE id = ${id}
    LIMIT 1
  `;

  const row = rows[0];

  if (!row) {
    return undefined;
  }

  const chapters = await getNovelChapters(id);

  return {
    id: String(row.id),

    title: {
      urdu: String(row.title_urdu ?? ""),
      roman: String(row.title_roman ?? ""),
      english: String(row.title_english ?? ""),
    },

    description: {
      urdu: String(row.description_urdu ?? ""),
      roman: String(row.description_roman ?? ""),
      english: String(row.description_english ?? ""),
    },

    chapters,

    createdAt: new Date(String(row.created_at)).toISOString(),

    updatedAt: new Date(String(row.updated_at)).toISOString(),
  };
}

export async function saveNovel(novel: Novel): Promise<Novel> {
  const sql = await ensureDatabase();

  await sql`
    INSERT INTO novels (
      id,
      title_urdu,
      title_roman,
      title_english,
      description_urdu,
      description_roman,
      description_english,
      created_at,
      updated_at
    )
    VALUES (
      ${novel.id},
      ${novel.title.urdu},
      ${novel.title.roman},
      ${novel.title.english},
      ${novel.description.urdu},
      ${novel.description.roman},
      ${novel.description.english},
      ${novel.createdAt},
      ${novel.updatedAt}
    )
    ON CONFLICT (id) DO UPDATE SET
      title_urdu = EXCLUDED.title_urdu,
      title_roman = EXCLUDED.title_roman,
      title_english = EXCLUDED.title_english,
      description_urdu = EXCLUDED.description_urdu,
      description_roman = EXCLUDED.description_roman,
      description_english = EXCLUDED.description_english,
      created_at = EXCLUDED.created_at,
      updated_at = EXCLUDED.updated_at
  `;

  // Replace the novel's chapters with the current chapters.
  await sql`
    DELETE FROM novel_chapters
    WHERE novel_id = ${novel.id}
  `;

  for (let index = 0; index < novel.chapters.length; index++) {
    const chapter = novel.chapters[index];

    await sql`
      INSERT INTO novel_chapters (
        id,
        novel_id,
        chapter_order,
        title_urdu,
        title_roman,
        title_english,
        content_urdu,
        content_roman,
        content_english
      )
      VALUES (
        ${chapter.id},
        ${novel.id},
        ${index},
        ${chapter.title.urdu},
        ${chapter.title.roman},
        ${chapter.title.english},
        ${chapter.content.urdu},
        ${chapter.content.roman},
        ${chapter.content.english}
      )
    `;
  }

  return novel;
}

export async function deleteNovel(id: string): Promise<boolean> {
  const sql = await ensureDatabase();

  const rows = await sql`
    DELETE FROM novels
    WHERE id = ${id}
    RETURNING id
  `;

  return rows.length > 0;
}

// ─────────────────────────────────────────────
// NOVEL CHAPTERS
// ─────────────────────────────────────────────

async function getNovelChapters(novelId: string): Promise<NovelChapter[]> {
  const sql = await ensureDatabase();

  const rows = await sql`
    SELECT
      id,
      title_urdu,
      title_roman,
      title_english,
      content_urdu,
      content_roman,
      content_english
    FROM novel_chapters
    WHERE novel_id = ${novelId}
    ORDER BY chapter_order ASC
  `;

  return rows.map((row) => ({
    id: String(row.id),

    title: {
      urdu: String(row.title_urdu ?? ""),
      roman: String(row.title_roman ?? ""),
      english: String(row.title_english ?? ""),
    },

    content: {
      urdu: String(row.content_urdu ?? ""),
      roman: String(row.content_roman ?? ""),
      english: String(row.content_english ?? ""),
    },
  }));
}

// ─────────────────────────────────────────────
// SONGS
// ─────────────────────────────────────────────

export async function getSongs(): Promise<Song[]> {
  await seedIfEmpty();

  const sql = await ensureDatabase();

  const rows = await sql`
    SELECT
      id,
      title_urdu,
      title_roman,
      title_english,
      youtube_url,
      description_urdu,
      description_roman,
      description_english,
      created_at,
      updated_at
    FROM songs
    ORDER BY created_at DESC
  `;

  return rows.map((row) => ({
    id: String(row.id),

    title: {
      urdu: String(row.title_urdu ?? ""),
      roman: String(row.title_roman ?? ""),
      english: String(row.title_english ?? ""),
    },

    youtubeUrl: String(row.youtube_url ?? ""),

    description: {
      urdu: String(row.description_urdu ?? ""),
      roman: String(row.description_roman ?? ""),
      english: String(row.description_english ?? ""),
    },

    createdAt: new Date(String(row.created_at)).toISOString(),

    updatedAt: new Date(String(row.updated_at)).toISOString(),
  }));
}

export async function getSong(id: string): Promise<Song | undefined> {
  const sql = await ensureDatabase();

  const rows = await sql`
    SELECT
      id,
      title_urdu,
      title_roman,
      title_english,
      youtube_url,
      description_urdu,
      description_roman,
      description_english,
      created_at,
      updated_at
    FROM songs
    WHERE id = ${id}
    LIMIT 1
  `;

  const row = rows[0];

  if (!row) {
    return undefined;
  }

  return {
    id: String(row.id),

    title: {
      urdu: String(row.title_urdu ?? ""),
      roman: String(row.title_roman ?? ""),
      english: String(row.title_english ?? ""),
    },

    youtubeUrl: String(row.youtube_url ?? ""),

    description: {
      urdu: String(row.description_urdu ?? ""),
      roman: String(row.description_roman ?? ""),
      english: String(row.description_english ?? ""),
    },

    createdAt: new Date(String(row.created_at)).toISOString(),

    updatedAt: new Date(String(row.updated_at)).toISOString(),
  };
}

export async function saveSong(song: Song): Promise<Song> {
  const sql = await ensureDatabase();

  await sql`
    INSERT INTO songs (
      id,
      title_urdu,
      title_roman,
      title_english,
      youtube_url,
      description_urdu,
      description_roman,
      description_english,
      created_at,
      updated_at
    )
    VALUES (
      ${song.id},
      ${song.title.urdu},
      ${song.title.roman},
      ${song.title.english},
      ${song.youtubeUrl},
      ${song.description?.urdu ?? ""},
      ${song.description?.roman ?? ""},
      ${song.description?.english ?? ""},
      ${song.createdAt},
      ${song.updatedAt}
    )
    ON CONFLICT (id) DO UPDATE SET
      title_urdu = EXCLUDED.title_urdu,
      title_roman = EXCLUDED.title_roman,
      title_english = EXCLUDED.title_english,
      youtube_url = EXCLUDED.youtube_url,
      description_urdu = EXCLUDED.description_urdu,
      description_roman = EXCLUDED.description_roman,
      description_english = EXCLUDED.description_english,
      created_at = EXCLUDED.created_at,
      updated_at = EXCLUDED.updated_at
  `;

  return song;
}

export async function deleteSong(id: string): Promise<boolean> {
  const sql = await ensureDatabase();

  const rows = await sql`
    DELETE FROM songs
    WHERE id = ${id}
    RETURNING id
  `;

  return rows.length > 0;
}
