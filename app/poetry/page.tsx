import PageLayout from "@/components/PageLayout";
import PageHero from "@/components/PageHero";
import PoetryList from "@/components/PoetryList";
import { getPoetries } from "@/lib/data";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Poetry — WARQ",
  description: "Read poetry in Urdu, Roman Urdu, and English",
};

export default async function PoetryPage() {
  const poetries = await getPoetries();

  return (
    <PageLayout>
      <PageHero
        title="Poetry"
        subtitle="Read each poem in Urdu, Roman Urdu, or English"
      />
      <div className="mx-auto max-w-4xl px-6 py-12">
        <PoetryList poetries={poetries} />
      </div>
    </PageLayout>
  );
}
