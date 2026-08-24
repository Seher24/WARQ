import { redirect } from "next/navigation";
import { isAdminAuthenticated } from "@/lib/auth";
import { getSongs } from "@/lib/data";
import AdminSongsManager from "@/components/admin/AdminSongsManager";

export default async function AdminSongsPage() {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) redirect("/admin");

  const songs = await getSongs();
  return <AdminSongsManager songs={songs} />;
}
