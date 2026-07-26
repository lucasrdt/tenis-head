import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { AdminSidebar } from "./admin-sidebar";

export default async function AdminProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  if (!session?.user) {
    redirect("/admin/login");
  }

  return (
    <div className="flex min-h-screen flex-col bg-black text-white lg:flex-row">
      <AdminSidebar email={session.user.email ?? ""} />
      <main className="flex-1 p-4 lg:p-8">{children}</main>
    </div>
  );
}
