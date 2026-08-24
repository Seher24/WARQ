import WarqLogo from "@/components/WarqLogo";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-warq-border py-10 text-center">
      <WarqLogo size="sm" linked className="mx-auto opacity-90" />
      <p className="mt-4 text-sm text-warq-muted">
        &copy; {new Date().getFullYear()} WARQ — Yousuf Ahmed Bukhari
      </p>
    </footer>
  );
}
