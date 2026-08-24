import Link from "next/link";
import { notFound } from "next/navigation";
import PageLayout from "@/components/PageLayout";
import PoetryReader from "@/components/PoetryReader";
import { getPoetry } from "@/lib/data";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const poetry = await getPoetry(id);
  if (!poetry) return { title: "Not Found — WARQ" };
  return { title: `${poetry.title.english} — WARQ` };
}

export default async function PoetryDetailPage({ params }: Props) {
  const { id } = await params;
  const poetry = await getPoetry(id);
  if (!poetry) notFound();

  return (
    <PageLayout>
      <div className="mx-auto max-w-3xl px-6 py-12">
        <Link
          href="/poetry"
          className="mb-8 inline-flex items-center text-sm text-warq-muted hover:text-warq-accent transition-colors"
        >
          ← Back to Poetry
        </Link>
        <PoetryReader poetry={poetry} />
      </div>
    </PageLayout>
  );
}
