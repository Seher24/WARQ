import { redirect } from "next/navigation";
import Link from "next/link";
import { isAdminAuthenticated } from "@/lib/auth";
import PageLayout from "@/components/PageLayout";
import AdminLogout from "@/components/AdminLogout";
import { getNovels, getPoetries, getSongs } from "@/lib/data";

export const metadata = {
  title: "Admin Dashboard — WARQ",
};

export default async function AdminDashboard() {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) redirect("/admin");

  const [poetries, novels, songs] = await Promise.all([
    getPoetries(),
    getNovels(),
    getSongs(),
  ]);

  const sections = [
    {
      href: "/admin/poetry",
      title: "Manage Poetry",
      count: poetries.length,
      description: "Add, edit, or remove poems",
    },
    {
      href: "/admin/novels",
      title: "Manage Novels",
      count: novels.length,
      description: "Add, edit, or remove novels and chapters",
    },
    {
      href: "/admin/songs",
      title: "Manage Songs",
      count: songs.length,
      description: "Add, edit, or remove songs with YouTube links",
    },
    {
      href: "/admin/writer",
      title: "Edit Writer Profile",
      count: null,
      description: "Update the writer introduction section",
    },
  ];

  return (
    <PageLayout>
      <div className="mx-auto max-w-4xl px-6 py-12">
        <div className="mb-10 flex items-center justify-between">
          <div>
            <h1 className="font-serif text-3xl font-bold text-warq-text">
              Admin Dashboard
            </h1>
            <p className="mt-1 text-warq-muted">Manage WARQ content</p>
          </div>
          <AdminLogout />
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {sections.map((section) => (
            <Link
              key={section.href}
              href={section.href}
              className="rounded-xl border border-warq-border bg-warq-surface p-6 transition-all hover:border-warq-accent/50"
            >
              <h2 className="font-serif text-xl font-semibold text-warq-text">
                {section.title}
              </h2>
              <p className="mt-1 text-sm text-warq-muted">
                {section.description}
              </p>
              {section.count !== null && (
                <p className="mt-3 text-sm text-warq-accent">
                  {section.count} items
                </p>
              )}
            </Link>
          ))}
        </div>
      </div>
    </PageLayout>
  );
}
