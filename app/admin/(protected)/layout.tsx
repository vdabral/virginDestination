import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/authOptions";
import { redirect } from "next/navigation";
import AdminLayoutClient from "./AdminLayoutClient";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/admin/login");
  }

  return (
    <AdminLayoutClient
      userEmail={session.user?.email || "admin@theoffbeathimalayas.com"}
      userName={session.user?.name || "Admin"}
    >
      {children}
    </AdminLayoutClient>
  );
}
