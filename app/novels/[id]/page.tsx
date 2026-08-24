import Link from "next/link";
import { notFound } from "next/navigation";
import PageLayout from "@/components/PageLayout";
import NovelDetail from "@/components/NovelDetail";
import { getNovel } from "@/lib/data";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const novel = await getNovel(id);
  if (!novel) return { title: "Not Found — WARQ" };
  return { title: `${novel.title.english} — WARQ` };
}

export default async function NovelDetailPage({ params }: Props) {
  const { id } = await params;
  const novel = await getNovel(id);
  if (!novel) notFound();

  return (
    <PageLayout>
      <div className="mx-auto max-w-3xl px-6 py-12">
        <Link
          href="/novels"
          className="mb-8 inline-flex items-center text-sm text-warq-muted hover:text-warq-accent transition-colors"
        >
          ← Back to Novels
        </Link>
        <NovelDetail novel={novel} />
      </div>
    </PageLayout>
  );
}
