import { getPoetries } from "@/lib/data";
import AdminPoetryManager from "@/components/admin/AdminPoetryManager";

export const metadata = {
  title: "Poetry — WARQ Admin",
};

export default async function AdminPoetryPage() {
  const poetries = await getPoetries();
  return <AdminPoetryManager poetries={poetries} />;
}
