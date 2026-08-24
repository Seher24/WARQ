import { redirect } from "next/navigation";
import { isAdminAuthenticated } from "@/lib/auth";
import { getPoetries } from "@/lib/data";
import AdminPoetryManager from "@/components/admin/AdminPoetryManager";

export default async function AdminPoetryPage() {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) redirect("/admin");

  const poetries = await getPoetries();
  return <AdminPoetryManager poetries={poetries} />;
}
