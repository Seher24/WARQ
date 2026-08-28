import type { WriterProfile } from "@/lib/types";
import WarqLogo from "@/components/WarqLogo";

interface WriterIntroProps {
  writer: WriterProfile;
}

export default function WriterIntro({ writer }: WriterIntroProps) {
  return (
    <section className="relative overflow-hidden border-b border-warq-border">
      <div className="absolute inset-0 bg-linear-to-b from-warq-accent/5 to-transparent" />
      <div className="relative mx-auto max-w-4xl px-6 py-16 text-center md:py-20">
        <WarqLogo size="xl" linked priority className="mx-auto drop-shadow-lg drop-shadow-warq-accent/10" />
        <p className="mt-6 text-lg text-warq-accent">{writer.title}</p>

        <div className="mt-10 space-y-4">
          <p className="font-serif text-xl italic text-warq-accent/90">
            {writer.tagline.english}
          </p>
          <p className="mx-auto max-w-2xl text-base leading-relaxed text-warq-muted">
            {writer.bio.english}
          </p>
        </div>
      </div>
    </section>
  );
}
