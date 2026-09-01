import WarqLogo from "@/components/WarqLogo";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-warq-border bg-warq-surface/50">
      <div className="mx-auto max-w-6xl px-6 py-14 text-center">
        <WarqLogo size="sm" linked className="mx-auto opacity-90" />
        <p className="mt-5 font-serif text-sm italic text-warq-muted">
          A literary sanctuary by Yousuf Ahmed Bukhari
        </p>
        <p className="mt-3 text-xs text-warq-muted/70">
          &copy; {new Date().getFullYear()} WARQ. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
