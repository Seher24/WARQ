import PageLayout from "@/components/PageLayout";
import SongList from "@/components/SongList";
import { getSongs } from "@/lib/data";

export const metadata = {
  title: "Songs — WARQ",
  description: "Listen to songs with YouTube videos",
};

export default async function SongsPage() {
  const songs = await getSongs();

  return (
    <PageLayout>
      <div className="mx-auto max-w-4xl px-6 py-12">
        <div className="mb-10 text-center">
          <h1 className="font-serif text-4xl font-bold text-warq-text">Songs</h1>
          <p className="mt-2 text-warq-muted">
            Lyrical compositions with YouTube videos
          </p>
        </div>
        <SongList songs={songs} />
      </div>
    </PageLayout>
  );
}
