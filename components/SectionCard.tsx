import Link from "next/link";

interface SectionCardProps {
  href: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  count?: number;
}

export default function SectionCard({
  href,
  title,
  description,
  icon,
  count,
}: SectionCardProps) {
  return (
    <Link
      href={href}
      className="group relative overflow-hidden rounded-2xl border border-warq-border bg-warq-surface p-8 transition-all hover:border-warq-accent/50 hover:shadow-lg hover:shadow-warq-accent/5"
    >
      <div className="mb-4 text-warq-accent">{icon}</div>
      <h3 className="font-serif text-2xl font-bold text-warq-text group-hover:text-warq-accent transition-colors">
        {title}
      </h3>
      <p className="mt-2 text-warq-muted leading-relaxed">{description}</p>
      {count !== undefined && (
        <p className="mt-4 text-sm text-warq-accent/80">
          {count} {count === 1 ? "item" : "items"}
        </p>
      )}
      <div className="absolute -right-4 -bottom-4 h-24 w-24 rounded-full bg-warq-accent/5 transition-transform group-hover:scale-150" />
    </Link>
  );
}
