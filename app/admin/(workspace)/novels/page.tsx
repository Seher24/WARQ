import { getNovels } from "@/lib/data";
import AdminNovelsManager from "@/components/admin/AdminNovelsManager";

export const metadata = {
  title: "Novels — WARQ Admin",
};

export default async function AdminNovelsPage() {
  const novels = await getNovels();
  return <AdminNovelsManager novels={novels} />;
}
