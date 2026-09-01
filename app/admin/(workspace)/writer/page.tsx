import { getWriter } from "@/lib/data";
import AdminWriterEditor from "@/components/admin/AdminWriterEditor";

export const metadata = {
  title: "Writer Profile — WARQ Admin",
};

export default async function AdminWriterPage() {
  const writer = await getWriter();
  return <AdminWriterEditor writer={writer} />;
}
