import { getSongs } from "@/lib/data";
import AdminSongsManager from "@/components/admin/AdminSongsManager";

export const metadata = {
  title: "Songs — WARQ Admin",
};

export default async function AdminSongsPage() {
  const songs = await getSongs();
  return <AdminSongsManager songs={songs} />;
}
