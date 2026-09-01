import Link from "next/link";
import type { WriterProfile } from "@/lib/types";
import WarqLogo from "@/components/WarqLogo";

interface WriterIntroProps {
  writer: WriterProfile;
}

export default function WriterIntro({ writer }: WriterIntroProps) {
  return (
    <section className="relative overflow-hidden">
      <div className="warq-glow absolute inset-0" />
      <div className="relative mx-auto max-w-4xl px-6 py-20 text-center md:py-28">
        <WarqLogo
          size="xl"
          linked
          priority
          className="mx-auto drop-shadow-2xl drop-shadow-warq-accent/20"
        />

        <p className="mt-8 text-sm font-medium uppercase tracking-[0.2em] text-warq-accent">
          {writer.title}
        </p>

        <p className="mt-6 font-serif text-2xl italic leading-relaxed text-warq-text md:text-3xl">
          &ldquo;{writer.tagline.english}&rdquo;
        </p>

        <div className="warq-divider mx-auto my-10 max-w-xs" />

        <p className="mx-auto max-w-2xl text-base leading-relaxed text-warq-muted md:text-lg">
          {writer.bio.english}
        </p>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/poetry"
            className="rounded-full bg-warq-accent px-8 py-3 text-sm font-medium text-warq-bg transition-all hover:shadow-lg hover:shadow-warq-accent/20"
          >
            Read Poetry
          </Link>
          <Link
            href="/novels"
            className="rounded-full border border-warq-border px-8 py-3 text-sm font-medium text-warq-text transition-all hover:border-warq-accent hover:text-warq-accent"
          >
            Explore Novels
          </Link>
        </div>
      </div>
    </section>
  );
}
