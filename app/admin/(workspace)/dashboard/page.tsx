import { getPoetries, getNovels, getSongs } from "@/lib/data";
import Link from "next/link";

export const metadata = {
  title: "Dashboard — WARQ Admin",
};

export default async function AdminDashboard() {
  const [poetries, novels, songs] = await Promise.all([
    getPoetries(),
    getNovels(),
    getSongs(),
  ]);

  const stats = [
    { label: "Poems", count: poetries.length, href: "/admin/poetry" },
    { label: "Novels", count: novels.length, href: "/admin/novels" },
    { label: "Songs", count: songs.length, href: "/admin/songs" },
  ];

  const sections = [
    {
      href: "/admin/poetry",
      title: "Manage Poetry",
      description: "Add, edit, or remove poems in Urdu, Roman, and English",
    },
    {
      href: "/admin/novels",
      title: "Manage Novels",
      description: "Create novels and organize chapters",
    },
    {
      href: "/admin/songs",
      title: "Manage Songs",
      description: "Link songs to YouTube videos",
    },
    {
      href: "/admin/writer",
      title: "Writer Profile",
      description: "Update the homepage introduction",
    },
  ];

  return (
    <div className="max-w-5xl">
      <div className="mb-10">
        <h1 className="font-serif text-3xl font-bold text-warq-text">Dashboard</h1>
        <p className="mt-1 text-warq-muted">Welcome to your WARQ content workspace</p>
      </div>

      <div className="mb-10 grid gap-4 sm:grid-cols-3">
        {stats.map((stat) => (
          <Link
            key={stat.label}
            href={stat.href}
            className="rounded-xl border border-warq-admin-border bg-warq-admin-card p-6 transition-colors hover:border-warq-accent/40"
          >
            <p className="text-sm text-warq-muted">{stat.label}</p>
            <p className="mt-1 font-serif text-3xl font-bold text-warq-accent">{stat.count}</p>
          </Link>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {sections.map((section) => (
          <Link
            key={section.href}
            href={section.href}
            className="rounded-xl border border-warq-admin-border bg-warq-admin-card p-6 transition-all hover:border-warq-accent/40 hover:shadow-lg hover:shadow-warq-accent/5"
          >
            <h2 className="font-serif text-xl font-semibold text-warq-text">{section.title}</h2>
            <p className="mt-2 text-sm text-warq-muted">{section.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
