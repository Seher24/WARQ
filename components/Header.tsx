import Link from "next/link";
import WarqLogo from "@/components/WarqLogo";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/poetry", label: "Poetry" },
  { href: "/novels", label: "Novels" },
  { href: "/songs", label: "Songs" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-warq-border/80 bg-warq-bg/90 backdrop-blur-lg">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <WarqLogo size="xs" linked priority />

        <nav className="flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full px-4 py-2 text-sm font-medium text-warq-muted transition-all hover:bg-warq-surface hover:text-warq-accent"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
