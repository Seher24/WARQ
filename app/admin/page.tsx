import { redirect } from "next/navigation";
import { isAdminAuthenticated } from "@/lib/auth";
import AdminLogin from "@/components/AdminLogin";

export const metadata = {
  title: "Admin — WARQ",
};

export default async function AdminPage() {
  const authenticated = await isAdminAuthenticated();
  if (authenticated) {
    redirect("/admin/dashboard");
  }
  return <AdminLogin />;
}
