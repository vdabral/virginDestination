import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/authOptions";
import { redirect } from "next/navigation";
import LogoutButton from "./LogoutButton";
import AdminSidebarNav from "./AdminSidebarNav";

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
    <div className="admin-theme flex min-h-screen bg-slate-50 text-gray-900 font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-white text-gray-800 flex flex-col border-r border-gray-200 shadow-xs z-30">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center font-bold text-white shadow-md shadow-blue-600/30">
              VD
            </div>
            <div>
              <h2 className="text-base font-bold tracking-tight text-gray-900 leading-none">
                Virgin Destination
              </h2>
              <span className="text-[10px] font-bold text-blue-600 uppercase tracking-wider">
                Admin Console
              </span>
            </div>
          </div>
          <div className="text-xs text-gray-500 mt-3 flex items-center gap-1.5 truncate">
            <span className="w-2 h-2 rounded-full bg-emerald-500 flex-shrink-0 ring-4 ring-emerald-100" />
            <span className="truncate font-medium">{session.user?.email}</span>
          </div>
        </div>

        <AdminSidebarNav />

        <div className="p-4 border-t border-gray-200 bg-gray-50/60">
          <LogoutButton />
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 bg-slate-50">
        <header className="h-16 border-b border-gray-200 flex items-center justify-between px-8 bg-white shadow-xs sticky top-0 z-20">
          <div className="flex items-center gap-2.5">
            <h1 className="text-base font-bold text-gray-900">Virgin Destination Admin</h1>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 font-semibold flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              Live DB
            </span>
          </div>
          <div className="flex items-center gap-4 text-xs text-gray-500 font-medium">
            <span>Signed in as <strong className="text-gray-900 font-bold">{session.user?.name || "Admin"}</strong></span>
          </div>
        </header>
        <div className="flex-1 overflow-auto p-6 md:p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
