import PageLayout from "@/components/PageLayout";
import PoetryList from "@/components/PoetryList";
import { getPoetries } from "@/lib/data";

export const metadata = {
  title: "Poetry — WARQ",
  description: "Read poetry in Urdu, Roman Urdu, and English",
};

export default async function PoetryPage() {
  const poetries = await getPoetries();

  return (
    <PageLayout>
      <div className="mx-auto max-w-4xl px-6 py-12">
        <div className="mb-10 text-center">
          <h1 className="font-serif text-4xl font-bold text-warq-text">Poetry</h1>
          <p className="mt-2 text-warq-muted">
            Verses in Urdu, Roman Urdu, and English
          </p>
        </div>
        <PoetryList poetries={poetries} />
      </div>
    </PageLayout>
  );
}
