"use client";

import { useState } from "react";
import AddSectionModal from "./AddSectionModal";
import EditSectionModal from "./EditSectionModal";

export interface PageData {
  id: number;
  slug: string;
}

export interface SectionData {
  id: number;
  type: string;
  title: string | null;
  subtitle: string | null;
  isEnabled: boolean;
  order: number;
  pageId: number;
  content: unknown;
  images: unknown;
  ctaButtons: unknown;
  page: PageData;
}

export default function ContentManager({
  initialSections,
  pages,
}: {
  initialSections: SectionData[];
  pages: PageData[];
}) {
  const [sections, setSections] = useState<SectionData[]>(initialSections);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPage, setSelectedPage] = useState<string>("ALL");
  const [selectedType, setSelectedType] = useState<string>("ALL");
  const [viewMode, setViewMode] = useState<"TABLE" | "CARDS">("TABLE");

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingSection, setEditingSection] = useState<SectionData | null>(null);
  const [deletingSection, setDeletingSection] = useState<SectionData | null>(null);
  const [deleting, setDeleting] = useState(false);

  const [toast, setToast] = useState<{ message: string; type: "success" | "error" } | null>(null);

  const showToast = (message: string, type: "success" | "error" = "success") => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  const handleAddSuccess = (newSection: SectionData) => {
    setSections((prev) => [...prev, newSection]);
    showToast(`Section "${newSection.title || newSection.type}" created successfully!`);
  };

  const handleEditSuccess = (updatedSection: SectionData) => {
    setSections((prev) =>
      prev.map((s) => (s.id === updatedSection.id ? updatedSection : s))
    );
    showToast(`Section #${updatedSection.id} updated successfully!`);
  };

  const handleDeleteSection = async () => {
    if (!deletingSection) return;
    setDeleting(true);

    try {
      const res = await fetch(`/api/admin/content/sections/${deletingSection.id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to delete section");

      setSections((prev) => prev.filter((s) => s.id !== deletingSection.id));
      showToast(`Section #${deletingSection.id} deleted successfully!`);
      setDeletingSection(null);
    } catch (err: unknown) {
      showToast(err instanceof Error ? err.message : "Failed to delete section", "error");
    } finally {
      setDeleting(false);
    }
  };

  const handleToggleStatus = async (section: SectionData) => {
    const updatedStatus = !section.isEnabled;
    // Optimistic update
    setSections((prev) =>
      prev.map((s) => (s.id === section.id ? { ...s, isEnabled: updatedStatus } : s))
    );

    try {
      const res = await fetch(`/api/admin/content/sections/${section.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isEnabled: updatedStatus }),
      });
      if (!res.ok) throw new Error("Failed to update status");

      showToast(
        `Section #${section.id} is now ${updatedStatus ? "Active" : "Disabled"}`
      );
    } catch {
      // Revert on error
      setSections((prev) =>
        prev.map((s) => (s.id === section.id ? { ...s, isEnabled: section.isEnabled } : s))
      );
      showToast("Failed to toggle section status", "error");
    }
  };

  // Filter sections
  const filteredSections = sections.filter((section) => {
    const matchesSearch =
      (section.title || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
      section.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
      section.page.slug.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesPage = selectedPage === "ALL" || section.page.slug === selectedPage;
    const matchesType = selectedType === "ALL" || section.type === selectedType;
    return matchesSearch && matchesPage && matchesType;
  });

  return (
    <div>
      {/* Toast */}
      {toast && (
        <div
          className={`fixed top-4 right-4 z-50 flex items-center px-4 py-3 rounded-xl shadow-xl text-white font-bold text-sm transition-all duration-300 ${
            toast.type === "success" ? "bg-emerald-600" : "bg-red-600"
          }`}
        >
          <span className="mr-2 text-base">{toast.type === "success" ? "✓" : "✕"}</span>
          <span>{toast.message}</span>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-3xl font-black text-gray-950 tracking-tight">Content Sections</h1>
            <span className="text-xs px-2.5 py-1 rounded-full bg-blue-100 text-blue-900 font-bold border border-blue-200">
              {sections.length} Total
            </span>
          </div>
          <p className="text-sm font-medium text-gray-600 mt-1">
            Build, edit, and reorder dynamic sections across your website.
          </p>
        </div>
        <button
          id="add-section-btn"
          onClick={() => setIsAddModalOpen(true)}
          className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-black shadow-md shadow-blue-600/30 hover:shadow-lg transition active:scale-98"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4" />
          </svg>
          Add Section
        </button>
      </div>

      {/* Search & Filters Bar */}
      <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-xs mb-6 flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:w-80">
          <svg
            className="w-5 h-5 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search sections by title, page..."
            className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-xl text-sm font-bold text-gray-950 placeholder:text-gray-400 bg-white focus:ring-4 focus:ring-blue-100 focus:border-blue-600 focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          {/* Page Filter */}
          <div className="flex items-center gap-1.5">
            <span className="text-xs font-black text-gray-700 uppercase">Page:</span>
            <select
              value={selectedPage}
              onChange={(e) => setSelectedPage(e.target.value)}
              className="px-3.5 py-2 border border-gray-300 rounded-xl text-xs font-bold text-gray-950 bg-white shadow-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
            >
              <option value="ALL">All Pages</option>
              {pages.map((p) => (
                <option key={p.id} value={p.slug} className="text-gray-950 bg-white">
                  /{p.slug}
                </option>
              ))}
            </select>
          </div>

          {/* Type Filter */}
          <div className="flex items-center gap-1.5">
            <span className="text-xs font-black text-gray-700 uppercase">Type:</span>
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="px-3.5 py-2 border border-gray-300 rounded-xl text-xs font-bold text-gray-950 bg-white shadow-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
            >
              <option value="ALL">All Types</option>
              <option value="HERO">HERO</option>
              <option value="FEATURES">FEATURES</option>
            </select>
          </div>

          {/* Table vs Cards View Toggle */}
          <div className="flex bg-gray-100 p-0.5 rounded-xl border border-gray-200">
            <button
              onClick={() => setViewMode("TABLE")}
              className={`p-1.5 rounded-lg transition ${
                viewMode === "TABLE"
                  ? "bg-white text-gray-950 shadow-xs"
                  : "text-gray-500 hover:text-gray-950"
              }`}
              title="Table view"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 10h16M4 14h16M4 18h16" />
              </svg>
            </button>
            <button
              onClick={() => setViewMode("CARDS")}
              className={`p-1.5 rounded-lg transition ${
                viewMode === "CARDS"
                  ? "bg-white text-gray-950 shadow-xs"
                  : "text-gray-500 hover:text-gray-950"
              }`}
              title="Cards view"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Area: Cards or Table */}
      {viewMode === "CARDS" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSections.length === 0 ? (
            <div className="col-span-full bg-white p-12 text-center rounded-2xl border border-gray-200 text-gray-600">
              No sections match the current filter.
            </div>
          ) : (
            filteredSections.map((section) => (
              <div
                key={section.id}
                className="bg-white rounded-2xl border border-gray-200/90 shadow-xs hover:shadow-md transition flex flex-col justify-between overflow-hidden group"
              >
                <div className="p-5">
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono text-xs px-2.5 py-1 rounded-lg bg-gray-100 text-gray-900 font-bold border border-gray-200">
                      /{section.page.slug} #{section.order}
                    </span>
                    <span
                      className={`px-2.5 py-1 rounded-lg text-xs font-black ${
                        section.type === "HERO"
                          ? "bg-blue-100 text-blue-900"
                          : section.type === "FEATURES"
                          ? "bg-emerald-100 text-emerald-900"
                          : "bg-purple-100 text-purple-900"
                      }`}
                    >
                      {section.type}
                    </span>
                  </div>

                  <h3 className="font-black text-gray-950 text-base leading-snug mb-1">
                    {section.title || "Untitled Section"}
                  </h3>
                  {section.subtitle && (
                    <p className="text-xs text-gray-600 line-clamp-2 mb-3">
                      {section.subtitle}
                    </p>
                  )}
                </div>

                <div className="px-5 py-3.5 bg-gray-50/80 border-t border-gray-100 flex items-center justify-between">
                  <button
                    onClick={() => handleToggleStatus(section)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black cursor-pointer transition ${
                      section.isEnabled
                        ? "bg-green-100 text-green-900 hover:bg-green-200"
                        : "bg-red-100 text-red-900 hover:bg-red-200"
                    }`}
                  >
                    <span className={`w-2 h-2 rounded-full ${section.isEnabled ? "bg-green-600" : "bg-red-600"}`} />
                    {section.isEnabled ? "Active" : "Disabled"}
                  </button>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setEditingSection(section)}
                      className="px-3 py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-800 border border-blue-200 rounded-lg text-xs font-bold transition"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => setDeletingSection(section)}
                      className="px-3 py-1.5 bg-red-50 hover:bg-red-100 text-red-800 border border-red-200 rounded-lg text-xs font-bold transition"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      ) : (
        /* TABLE VIEW */
        <div className="bg-white rounded-2xl shadow-xs border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-black text-gray-700 uppercase tracking-wider">
                    Page & Order
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-black text-gray-700 uppercase tracking-wider">
                    Type
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-black text-gray-700 uppercase tracking-wider">
                    Title / Content
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-black text-gray-700 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-4 text-right text-xs font-black text-gray-700 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredSections.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-6 py-12 text-center text-gray-500">
                      <p className="text-base font-bold text-gray-800">No content sections found</p>
                      <p className="text-xs text-gray-500 mt-1">
                        {searchQuery
                          ? "Try modifying your filter or search query."
                          : 'Click "Add Section" to create your first content section.'}
                      </p>
                    </td>
                  </tr>
                ) : (
                  filteredSections.map((section) => (
                    <tr key={section.id} className="hover:bg-gray-50/80 transition">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs px-2.5 py-1 rounded-lg bg-gray-100 text-gray-950 font-black border border-gray-200">
                            /{section.page.slug}
                          </span>
                          <span className="text-xs font-mono font-bold text-gray-500">
                            #{section.order}
                          </span>
                        </div>
                      </td>

                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`px-2.5 py-1 rounded-lg text-xs font-black ${
                            section.type === "HERO"
                              ? "bg-blue-100 text-blue-900 border border-blue-200"
                              : section.type === "FEATURES"
                              ? "bg-emerald-100 text-emerald-900 border border-emerald-200"
                              : "bg-purple-100 text-purple-900 border border-purple-200"
                          }`}
                        >
                          {section.type}
                        </span>
                      </td>

                      <td className="px-6 py-4">
                        <div className="text-sm font-black text-gray-950">
                          {section.title || "Untitled Section"}
                        </div>
                        {section.subtitle && (
                          <div className="text-xs font-medium text-gray-600 line-clamp-1 mt-0.5">
                            {section.subtitle}
                          </div>
                        )}
                      </td>

                      <td className="px-6 py-4 whitespace-nowrap">
                        <button
                          onClick={() => handleToggleStatus(section)}
                          title="Click to toggle status"
                          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black cursor-pointer transition ${
                            section.isEnabled
                              ? "bg-green-100 text-green-900 hover:bg-green-200"
                              : "bg-red-100 text-red-900 hover:bg-red-200"
                          }`}
                        >
                          <span
                            className={`w-2 h-2 rounded-full ${
                              section.isEnabled ? "bg-green-600" : "bg-red-600"
                            }`}
                          />
                          {section.isEnabled ? "Active" : "Disabled"}
                        </button>
                      </td>

                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <div className="inline-flex items-center gap-2">
                          <button
                            onClick={() => setEditingSection(section)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-blue-200 bg-blue-50 text-blue-800 hover:bg-blue-100 font-bold text-xs transition"
                          >
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                              />
                            </svg>
                            Edit
                          </button>
                          <button
                            onClick={() => setDeletingSection(section)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-red-200 bg-red-50 text-red-800 hover:bg-red-100 font-bold text-xs transition"
                          >
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                              />
                            </svg>
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Add Section Modal */}
      <AddSectionModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        pages={pages}
        onSuccess={handleAddSuccess}
      />

      {/* Edit Section Modal */}
      <EditSectionModal
        isOpen={Boolean(editingSection)}
        onClose={() => setEditingSection(null)}
        section={editingSection}
        onSuccess={handleEditSuccess}
      />

      {/* Delete Confirmation Modal */}
      {deletingSection && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 animate-in fade-in zoom-in-95 duration-150 border border-gray-100">
            <div className="w-12 h-12 rounded-xl bg-red-100 text-red-600 flex items-center justify-center mb-4">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                />
              </svg>
            </div>
            <h3 className="text-lg font-black text-gray-950 mb-1">Delete Content Section</h3>
            <p className="text-sm font-medium text-gray-700 mb-6">
              Are you sure you want to permanently delete section #{deletingSection.id} (
              <strong className="text-gray-950 font-black">
                {deletingSection.title || deletingSection.type}
              </strong>
              ) from page{" "}
              <strong className="text-gray-950 font-mono">/{deletingSection.page.slug}</strong>?
            </p>
            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setDeletingSection(null)}
                className="px-4 py-2 border border-gray-300 rounded-xl text-gray-800 text-sm font-bold hover:bg-gray-50 transition"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDeleteSection}
                disabled={deleting}
                className="px-5 py-2 bg-red-600 hover:bg-red-700 text-white rounded-xl text-sm font-black transition disabled:opacity-50 flex items-center gap-2"
              >
                {deleting && (
                  <svg className="animate-spin w-4 h-4 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                  </svg>
                )}
                {deleting ? "Deleting..." : "Yes, Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
