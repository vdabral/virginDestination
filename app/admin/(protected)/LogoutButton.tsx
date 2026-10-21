'use client';

import { signOut } from "next-auth/react";
import { LogOut } from "lucide-react";

export default function LogoutButton() {
  return (
    <button
      onClick={() => signOut({ callbackUrl: '/admin/login' })}
      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-red-600 hover:bg-red-50 hover:text-red-700 transition text-xs font-semibold border border-transparent hover:border-red-200 cursor-pointer"
    >
      <LogOut size={15} />
      <span>Sign Out</span>
    </button>
  );
}
