import PageLayout from "@/components/PageLayout";
import NovelList from "@/components/NovelList";
import { getNovels } from "@/lib/data";

export const metadata = {
  title: "Novels — WARQ",
  description: "Read novels in Urdu, Roman Urdu, and English",
};

export default async function NovelsPage() {
  const novels = await getNovels();

  return (
    <PageLayout>
      <div className="mx-auto max-w-4xl px-6 py-12">
        <div className="mb-10 text-center">
          <h1 className="font-serif text-4xl font-bold text-warq-text">Novels</h1>
          <p className="mt-2 text-warq-muted">
            Stories in Urdu, Roman Urdu, and English
          </p>
        </div>
        <NovelList novels={novels} />
      </div>
    </PageLayout>
  );
}
