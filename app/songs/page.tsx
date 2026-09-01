import PageLayout from "@/components/PageLayout";
import PageHero from "@/components/PageHero";
import SongList from "@/components/SongList";
import { getSongs } from "@/lib/data";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Songs — WARQ",
  description: "Listen to songs with YouTube videos",
};

export default async function SongsPage() {
  const songs = await getSongs();

  return (
    <PageLayout>
      <PageHero
        title="Songs"
        subtitle="Lyrical compositions with video performances"
      />
      <div className="mx-auto max-w-4xl px-6 py-12">
        <SongList songs={songs} />
      </div>
    </PageLayout>
  );
}
