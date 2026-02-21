'use client';

import { signOut } from "next-auth/react";

export default function LogoutButton() {
  return (
    <button
      onClick={() => signOut({ callbackUrl: '/admin/login' })}
      className="w-fulltext-left px-4 py-2 rounded text-red-400 hover:bg-gray-800 hover:text-red-300 transition text-sm text-center"
    >
      Sign Out
    </button>
  );
}
