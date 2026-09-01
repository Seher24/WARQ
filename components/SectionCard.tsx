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
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-warq-border bg-warq-surface p-8 transition-all duration-300 hover:-translate-y-1 hover:border-warq-accent/40 hover:shadow-xl hover:shadow-warq-accent/5"
    >
      <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-warq-accent/10 text-warq-accent transition-colors group-hover:bg-warq-accent/20">
        {icon}
      </div>
      <h3 className="font-serif text-2xl font-bold text-warq-text transition-colors group-hover:text-warq-accent">
        {title}
      </h3>
      <p className="mt-3 flex-1 leading-relaxed text-warq-muted">{description}</p>
      {count !== undefined && (
        <p className="mt-6 text-sm font-medium text-warq-accent">
          {count} {count === 1 ? "piece" : "pieces"} &rarr;
        </p>
      )}
    </Link>
  );
}
