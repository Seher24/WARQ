"use client";

import type { Song } from "@/lib/types";
import LanguageProvider from "@/components/LanguageProvider";
import { getText, getYouTubeEmbedUrl } from "@/lib/utils";

interface SongListProps {
  songs: Song[];
}

export default function SongList({ songs }: SongListProps) {
  if (songs.length === 0) {
    return (
      <p className="text-center text-warq-muted py-12">
        No songs available yet.
      </p>
    );
  }

  return (
    <LanguageProvider>
      {(language) => (
        <div className="space-y-8">
          {songs.map((song) => {
            const embedUrl = getYouTubeEmbedUrl(song.youtubeUrl);
            return (
              <div
                key={song.id}
                className="overflow-hidden rounded-2xl border border-warq-border bg-warq-surface"
              >
                <div className="p-6">
                  <h2
                    className={`font-serif text-xl font-semibold text-warq-text ${language === "urdu" ? "text-right font-urdu" : ""}`}
                    dir={language === "urdu" ? "rtl" : "ltr"}
                  >
                    {getText(song.title, language)}
                  </h2>
                  {song.description && (
                    <p
                      className={`mt-2 text-warq-muted ${language === "urdu" ? "text-right font-urdu" : ""}`}
                      dir={language === "urdu" ? "rtl" : "ltr"}
                    >
                      {getText(song.description, language)}
                    </p>
                  )}
                </div>
                {embedUrl && (
                  <div className="aspect-video w-full">
                    <iframe
                      src={embedUrl}
                      title={getText(song.title, language)}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="h-full w-full"
                    />
                  </div>
                )}
                <div className="border-t border-warq-border p-4">
                  <a
                    href={song.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-warq-accent hover:underline"
                  >
                    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                    </svg>
                    Watch on YouTube
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </LanguageProvider>
  );
}
