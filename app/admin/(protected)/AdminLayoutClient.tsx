"use client";

import React, { useState } from "react";
import LogoutButton from "./LogoutButton";
import AdminSidebarNav from "./AdminSidebarNav";

interface AdminLayoutClientProps {
  userEmail: string;
  userName: string;
  children: React.ReactNode;
}

export default function AdminLayoutClient({
  userEmail,
  userName,
  children,
}: AdminLayoutClientProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="admin-theme flex min-h-screen bg-slate-50 text-gray-900 font-sans relative">
      {/* Mobile Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-xs z-40 lg:hidden transition-opacity"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar: Drawer on mobile (< lg), standard static sidebar on desktop (lg:flex) */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-white text-gray-800 flex flex-col border-r border-gray-200 shadow-xl lg:shadow-xs transition-transform duration-300 ease-in-out lg:static lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="p-5 sm:p-6 border-b border-gray-200 flex items-center justify-between">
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

          {/* Close button for mobile drawer */}
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-1.5 text-gray-400 hover:text-gray-700 rounded-lg hover:bg-gray-100 min-w-[36px] min-h-[36px] flex items-center justify-center"
            aria-label="Close sidebar"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="px-5 py-2.5 bg-gray-50/70 border-b border-gray-100 flex items-center gap-1.5 text-xs text-gray-500">
          <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0 ring-4 ring-emerald-100" />
          <span className="truncate font-medium">{userEmail}</span>
        </div>

        <AdminSidebarNav onNavigate={() => setSidebarOpen(false)} />

        <div className="p-4 border-t border-gray-200 bg-gray-50/60 mt-auto">
          <LogoutButton />
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 bg-slate-50">
        <header className="h-16 border-b border-gray-200 flex items-center justify-between px-4 sm:px-6 lg:px-8 bg-white shadow-xs sticky top-0 z-30">
          <div className="flex items-center gap-3">
            {/* Hamburger Button for Mobile / Tablet */}
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden p-2 text-gray-600 hover:text-gray-900 rounded-lg hover:bg-gray-100 min-w-[40px] min-h-[40px] flex items-center justify-center"
              aria-label="Toggle navigation menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>

            <div className="flex items-center gap-2">
              <h1 className="text-sm sm:text-base font-bold text-gray-900 truncate">
                Virgin Destination
              </h1>
              <span className="hidden sm:inline-flex text-[11px] px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 font-semibold items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                Live DB
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-4 text-xs text-gray-500 font-medium">
            <span className="truncate">
              Hi, <strong className="text-gray-900 font-bold">{userName}</strong>
            </span>
          </div>
        </header>

        <div className="flex-1 overflow-auto p-4 sm:p-6 lg:p-8">
          {children}
        </div>
      </main>
    </div>
  );
}

