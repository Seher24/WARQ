import { redirect } from "next/navigation";
import { isAdminAuthenticated } from "@/lib/auth";
import { getWriter } from "@/lib/data";
import AdminWriterEditor from "@/components/admin/AdminWriterEditor";

export default async function AdminWriterPage() {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) redirect("/admin");

  const writer = await getWriter();
  return <AdminWriterEditor writer={writer} />;
}
