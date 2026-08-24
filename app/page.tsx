import PageLayout from "@/components/PageLayout";
import SectionCard from "@/components/SectionCard";
import WriterIntro from "@/components/WriterIntro";
import { getNovels, getPoetries, getSongs, getWriter } from "@/lib/data";

export default async function Home() {
  const [writer, poetries, novels, songs] = await Promise.all([
    getWriter(),
    getPoetries(),
    getNovels(),
    getSongs(),
  ]);

  return (
    <PageLayout>
      <WriterIntro writer={writer} />

      <section className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="mb-10 text-center font-serif text-3xl font-bold text-warq-text">
          Explore the Collection
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          <SectionCard
            href="/poetry"
            title="Poetry"
            description="Read soulful verses in Urdu, Roman Urdu, and English."
            count={poetries.length}
            icon={
              <svg
                className="h-10 w-10"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                />
              </svg>
            }
          />
          <SectionCard
            href="/novels"
            title="Novels"
            description="Immerse yourself in stories told across three languages."
            count={novels.length}
            icon={
              <svg
                className="h-10 w-10"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"
                />
              </svg>
            }
          />
          <SectionCard
            href="/songs"
            title="Songs"
            description="Listen to lyrical compositions linked to YouTube videos."
            count={songs.length}
            icon={
              <svg
                className="h-10 w-10"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 9l10.5-3m0 6.553v3.75a2.25 2.25 0 01-1.632 2.163l-1.32.377a1.803 1.803 0 11-.99-3.467l2.31-.66a2.25 2.25 0 001.632-2.163zm0 0V9.75A2.25 2.25 0 0018.75 7.5h-1.5m-6 4.125v3.75A2.25 2.25 0 0110.5 18h-1.5m6-4.125V9.75A2.25 2.25 0 0015 7.5h-1.5"
                />
              </svg>
            }
          />
        </div>
      </section>
    </PageLayout>
  );
}
