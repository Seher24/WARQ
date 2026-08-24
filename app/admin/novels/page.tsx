import { redirect } from "next/navigation";
import { isAdminAuthenticated } from "@/lib/auth";
import { getNovels } from "@/lib/data";
import AdminNovelsManager from "@/components/admin/AdminNovelsManager";

export default async function AdminNovelsPage() {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) redirect("/admin");

  const novels = await getNovels();
  return <AdminNovelsManager novels={novels} />;
}
