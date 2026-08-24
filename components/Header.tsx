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
    <header className="sticky top-0 z-50 border-b border-warq-border bg-warq-bg/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
        <WarqLogo size="xs" linked priority />

        <nav className="flex items-center gap-1 sm:gap-2">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-md px-3 py-2 text-sm font-medium text-warq-muted transition-colors hover:bg-warq-surface hover:text-warq-accent"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/admin"
            className="ml-2 rounded-md border border-warq-border px-3 py-2 text-sm text-warq-muted transition-colors hover:border-warq-accent hover:text-warq-accent"
          >
            Admin
          </Link>
        </nav>
      </div>
    </header>
  );
}
