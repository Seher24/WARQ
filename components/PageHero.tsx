interface PageHeroProps {
  title: string;
  subtitle: string;
}

export default function PageHero({ title, subtitle }: PageHeroProps) {
  return (
    <div className="relative border-b border-warq-border bg-warq-surface/30 py-16 text-center">
      <div className="warq-glow absolute inset-0" />
      <div className="relative mx-auto max-w-3xl px-6">
        <h1 className="font-serif text-4xl font-bold text-warq-text md:text-5xl">
          {title}
        </h1>
        <p className="mt-4 text-lg text-warq-muted">{subtitle}</p>
        <div className="warq-divider mx-auto mt-8 max-w-xs" />
      </div>
    </div>
  );
}
