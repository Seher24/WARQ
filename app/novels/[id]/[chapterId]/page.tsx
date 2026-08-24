import Link from "next/link";
import { notFound } from "next/navigation";
import PageLayout from "@/components/PageLayout";
import ChapterReader from "@/components/ChapterReader";
import { getNovel } from "@/lib/data";

interface Props {
  params: Promise<{ id: string; chapterId: string }>;
}

export default async function ChapterPage({ params }: Props) {
  const { id, chapterId } = await params;
  const novel = await getNovel(id);
  if (!novel) notFound();

  const chapter = novel.chapters.find((c) => c.id === chapterId);
  if (!chapter) notFound();

  const chapterIndex = novel.chapters.findIndex((c) => c.id === chapterId);
  const prevChapter = novel.chapters[chapterIndex - 1];
  const nextChapter = novel.chapters[chapterIndex + 1];

  return (
    <PageLayout>
      <div className="mx-auto max-w-3xl px-6 py-12">
        <Link
          href={`/novels/${id}`}
          className="mb-8 inline-flex items-center text-sm text-warq-muted hover:text-warq-accent transition-colors"
        >
          ← Back to {novel.title.english}
        </Link>
        <ChapterReader chapter={chapter} />
        <div className="mt-10 flex justify-between gap-4">
          {prevChapter ? (
            <Link
              href={`/novels/${id}/${prevChapter.id}`}
              className="rounded-lg border border-warq-border px-4 py-2 text-sm text-warq-muted hover:border-warq-accent hover:text-warq-accent transition-colors"
            >
              ← Previous
            </Link>
          ) : (
            <div />
          )}
          {nextChapter && (
            <Link
              href={`/novels/${id}/${nextChapter.id}`}
              className="rounded-lg border border-warq-border px-4 py-2 text-sm text-warq-muted hover:border-warq-accent hover:text-warq-accent transition-colors"
            >
              Next →
            </Link>
          )}
        </div>
      </div>
    </PageLayout>
  );
}
