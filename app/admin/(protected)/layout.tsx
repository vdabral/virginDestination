import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/authOptions";
import { redirect } from "next/navigation";
import Link from "next/link";
import LogoutButton from "./LogoutButton"; // We'll create a client component for logout due to onClick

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
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-900 text-white flex flex-col">
        <div className="p-6">
          <h2 className="text-xl font-bold tracking-tight">VD Admin</h2>
          <div className="text-xs text-gray-400 mt-1">{session.user?.email}</div>
        </div>
        
        <nav className="flex-1 px-4 space-y-2 mt-4">
          <Link href="/admin/dashboard" className="block px-4 py-2 rounded text-gray-300 hover:bg-gray-800 hover:text-white transition">Dashboard</Link>
          <Link href="/admin/content" className="block px-4 py-2 rounded text-gray-300 hover:bg-gray-800 hover:text-white transition">Home Sections</Link>
          <Link href="/admin/accommodations" className="block px-4 py-2 rounded text-gray-300 hover:bg-gray-800 hover:text-white transition">Accommodations</Link>
          <Link href="/admin/bookings" className="block px-4 py-2 rounded text-gray-300 hover:bg-gray-800 hover:text-white transition">Bookings</Link>
          <div className="pt-4 mt-4 border-t border-gray-800">
             <Link href="/" className="block px-4 py-2 rounded text-gray-400 hover:bg-gray-800 hover:text-white transition truncate">↗ View Live Site</Link>
          </div>
        </nav>
        
        <div className="p-4 border-t border-gray-800">
          <LogoutButton />
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 bg-white">
        <header className="h-16 border-b border-gray-200 flex items-center px-8 bg-white shadow-sm">
          <h1 className="text-xl font-semibold text-gray-800">Management Console</h1>
        </header>
        <div className="flex-1 overflow-auto p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
