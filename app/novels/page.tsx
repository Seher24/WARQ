import PageLayout from "@/components/PageLayout";
import PageHero from "@/components/PageHero";
import NovelList from "@/components/NovelList";
import { getNovels } from "@/lib/data";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Novels — WARQ",
  description: "Read novels in Urdu, Roman Urdu, and English",
};

export default async function NovelsPage() {
  const novels = await getNovels();

  return (
    <PageLayout>
      <PageHero
        title="Novels"
        subtitle="Stories to explore chapter by chapter, in your chosen language"
      />
      <div className="mx-auto max-w-4xl px-6 py-12">
        <NovelList novels={novels} />
      </div>
    </PageLayout>
  );
}
