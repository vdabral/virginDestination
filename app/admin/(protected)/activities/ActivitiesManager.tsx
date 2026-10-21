"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Plus,
  Search,
  ExternalLink,
  Edit2,
  Trash2,
  CheckCircle2,
  X,
  Compass,
  Clock,
  Tag,
  Eye,
  Images,
} from "lucide-react";
import MultiImageUploader from "@/components/admin/MultiImageUploader";

export interface ActivityData {
  id: number;
  title: string;
  description: string;
  imageId: string | null;
  images?: any;
  slug: string;
  difficulty: string | null;
  duration: string | null;
  priceFrom: number | null;
  isFeatured?: boolean;
}

export default function ActivitiesManager({
  initialActivities,
}: {
  initialActivities: ActivityData[];
}) {
  const [activities, setActivities] = useState<ActivityData[]>(initialActivities);
  const [searchQuery, setSearchQuery] = useState("");
  const [difficultyFilter, setDifficultyFilter] = useState("ALL");

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingActivity, setEditingActivity] = useState<ActivityData | null>(null);
  const [deletingActivity, setDeletingActivity] = useState<ActivityData | null>(null);

  const [formData, setFormData] = useState({
    title: "",
    slug: "",
    description: "",
    difficulty: "Moderate",
    duration: "2-3 Hours",
    priceFrom: "899",
    isFeatured: true,
  });
  const [imagesList, setImagesList] = useState<string[]>([]);

  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" } | null>(null);

  const showToast = (message: string, type: "success" | "error" = "success") => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  const openAddModal = () => {
    setFormData({
      title: "",
      slug: "",
      description: "",
      difficulty: "Moderate",
      duration: "2-3 Hours",
      priceFrom: "899",
      isFeatured: true,
    });
    setImagesList([
      "https://images.unsplash.com/photo-1534067140417-21fb90f3be8d?auto=format&fit=crop&w=1200&q=80",
    ]);
    setError("");
    setIsAddModalOpen(true);
  };

  const openEditModal = (activity: ActivityData) => {
    setEditingActivity(activity);
    const existingImgs = Array.isArray(activity.images) && activity.images.length > 0
      ? activity.images
      : activity.imageId ? [activity.imageId] : [];

    setFormData({
      title: activity.title,
      slug: activity.slug,
      description: activity.description || "",
      difficulty: activity.difficulty || "Moderate",
      duration: activity.duration || "2-3 Hours",
      priceFrom: activity.priceFrom ? activity.priceFrom.toString() : "",
      isFeatured: activity.isFeatured !== false,
    });
    setImagesList(existingImgs);
    setError("");
  };

  const handleSaveActivity = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError("");

    try {
      if (!formData.title.trim() || !formData.description.trim()) {
        throw new Error("Title and description are required.");
      }

      const primaryImage = imagesList[0] || null;

      const payload = {
        title: formData.title.trim(),
        slug: formData.slug.trim(),
        description: formData.description.trim(),
        imageId: primaryImage,
        images: imagesList,
        difficulty: formData.difficulty,
        duration: formData.duration.trim() || null,
        priceFrom: formData.priceFrom ? parseFloat(formData.priceFrom) : null,
        isFeatured: formData.isFeatured,
      };

      if (editingActivity) {
        // Edit mode
        const res = await fetch(`/api/admin/activities/${editingActivity.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Failed to update activity");

        setActivities((prev) =>
          prev.map((act) => (act.id === editingActivity.id ? { ...act, ...data } : act))
        );
        showToast(`"${payload.title}" updated successfully!`);
        setEditingActivity(null);
      } else {
        // Create mode
        const res = await fetch("/api/admin/activities", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Failed to create activity");

        setActivities((prev) => [data, ...prev]);
        showToast(`"${payload.title}" created successfully!`);
        setIsAddModalOpen(false);
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteActivity = async () => {
    if (!deletingActivity) return;
    setDeleting(true);

    try {
      const res = await fetch(`/api/admin/activities/${deletingActivity.id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to delete activity");

      setActivities((prev) => prev.filter((act) => act.id !== deletingActivity.id));
      showToast(`"${deletingActivity.title}" deleted successfully!`);
      setDeletingActivity(null);
    } catch (err: unknown) {
      showToast(err instanceof Error ? err.message : "Failed to delete activity", "error");
    } finally {
      setDeleting(false);
    }
  };

  const filteredActivities = activities.filter((act) => {
    const matchesSearch =
      act.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      act.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      act.slug.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesDiff =
      difficultyFilter === "ALL" || act.difficulty === difficultyFilter;
    return matchesSearch && matchesDiff;
  });

  return (
    <div className="space-y-6">
      {/* Toast Notification */}
      {toast && (
        <div
          className={`fixed bottom-6 right-6 z-50 px-4 py-3 rounded-xl shadow-xl flex items-center gap-2 text-sm font-semibold border transition-all duration-300 ${
            toast.type === "success"
              ? "bg-emerald-50 text-emerald-800 border-emerald-200"
              : "bg-red-50 text-red-800 border-red-200"
          }`}
        >
          <CheckCircle2 size={16} className={toast.type === "success" ? "text-emerald-600" : "text-red-600"} />
          <span>{toast.message}</span>
        </div>
      )}

      {/* Header bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-green-700 mb-1">
            <Compass size={14} />
            <span>Activities & Adventures</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
            Featured Experiences & Activities
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Create, edit, and organize outdoor experiences. Each card supports uploading multiple image files and pasting multiple URLs.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/#featured-experiences"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold bg-white hover:bg-gray-50 text-gray-700 transition border border-gray-200 shadow-xs"
          >
            <Eye size={14} />
            <span>View Live Site</span>
            <ExternalLink size={12} />
          </Link>

          <button
            onClick={openAddModal}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 py-2 rounded-xl transition shadow-sm flex items-center gap-2 self-start sm:self-auto text-xs cursor-pointer"
          >
            <Plus size={16} />
            <span>Add Experience</span>
          </button>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <input
            type="text"
            placeholder="Search activities by title, description, or slug..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white border border-gray-200 rounded-xl px-4 py-2.5 pl-10 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500 shadow-xs font-medium"
          />
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5" />
        </div>

        <select
          value={difficultyFilter}
          onChange={(e) => setDifficultyFilter(e.target.value)}
          className="bg-white border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500 shadow-xs font-medium cursor-pointer"
        >
          <option value="ALL">All Difficulties</option>
          <option value="Easy">Easy</option>
          <option value="Moderate">Moderate</option>
          <option value="Challenging">Challenging</option>
        </select>
      </div>

      {/* Activities Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {filteredActivities.map((act) => {
          const allImgs = Array.isArray(act.images) && act.images.length > 0 ? act.images : act.imageId ? [act.imageId] : [];
          return (
            <div
              key={act.id}
              className="bg-white border border-gray-200/90 rounded-2xl overflow-hidden hover:border-gray-300 hover:shadow-md transition flex flex-col justify-between group shadow-xs"
            >
              <div>
                {/* Image Preview */}
                <div className="relative h-48 bg-gray-100 overflow-hidden">
                  {act.imageId ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={act.imageId}
                      alt={act.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-400 text-xs">
                      No image set
                    </div>
                  )}

                  {/* Difficulty & Price Pills */}
                  <div className="absolute top-3 left-3 flex items-center gap-1.5">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-xs font-bold shadow-xs ${
                        act.difficulty === "Easy"
                          ? "bg-emerald-500 text-white"
                          : act.difficulty === "Challenging"
                          ? "bg-red-500 text-white"
                          : "bg-amber-500 text-white"
                      }`}
                    >
                      {act.difficulty || "Moderate"}
                    </span>
                    {allImgs.length > 1 && (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-black/75 text-white backdrop-blur-xs flex items-center gap-1 shadow-xs">
                        <Images size={10} />
                        {allImgs.length}
                      </span>
                    )}
                  </div>

                  {act.priceFrom && (
                    <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-xs text-gray-900 px-2.5 py-0.5 rounded-full text-xs font-bold shadow-xs border border-gray-200">
                      From ₹{act.priceFrom}
                    </div>
                  )}
                </div>

                {/* Info Body */}
                <div className="p-5 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-gray-900 text-base leading-snug">
                      {act.title}
                    </h3>
                    {act.isFeatured !== false ? (
                      <span className="text-[10px] bg-emerald-50 text-emerald-800 border border-emerald-200 px-2 py-0.5 rounded-full font-bold">
                        Featured
                      </span>
                    ) : (
                      <span className="text-[10px] bg-gray-100 text-gray-600 border border-gray-200 px-2 py-0.5 rounded-full font-medium">
                        Standard
                      </span>
                    )}
                  </div>

                  <p className="text-gray-600 text-xs line-clamp-2 leading-relaxed">
                    {act.description}
                  </p>

                  <div className="flex flex-wrap gap-2 pt-2 text-xs text-gray-500 font-medium">
                    {act.duration && (
                      <span className="flex items-center gap-1 bg-gray-50 px-2.5 py-1 rounded-lg border border-gray-100">
                        <Clock size={12} className="text-gray-400" />
                        {act.duration}
                      </span>
                    )}
                    <span className="flex items-center gap-1 bg-gray-50 px-2.5 py-1 rounded-lg border border-gray-100">
                      <Tag size={12} className="text-gray-400" />
                      /{act.slug}
                    </span>
                    <span className="flex items-center gap-1 bg-gray-50 px-2.5 py-1 rounded-lg border border-gray-100">
                      <Images size={12} className="text-gray-400" />
                      {allImgs.length} {allImgs.length === 1 ? "photo" : "photos"}
                    </span>
                  </div>
                </div>
              </div>

              {/* Actions Footer */}
              <div className="px-5 py-3 bg-gray-50/80 border-t border-gray-100 flex items-center justify-between">
                <Link
                  href={`/activities#${act.slug}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-blue-600 hover:text-blue-800 font-semibold transition"
                >
                  <span>Live View</span>
                  <ExternalLink size={12} />
                </Link>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => openEditModal(act)}
                    className="p-1.5 text-gray-600 hover:text-gray-900 bg-white hover:bg-gray-100 border border-gray-200 rounded-lg transition cursor-pointer shadow-xs"
                    title="Edit Activity"
                  >
                    <Edit2 size={14} />
                  </button>
                  <button
                    onClick={() => setDeletingActivity(act)}
                    className="p-1.5 text-red-600 hover:text-red-700 bg-red-50 hover:bg-red-100 rounded-lg transition border border-red-200 cursor-pointer"
                    title="Delete Activity"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filteredActivities.length === 0 && (
        <div className="text-center py-16 bg-white border border-gray-200 rounded-2xl text-gray-500 shadow-xs">
          <p className="text-sm font-medium">No experiences found matching your query.</p>
        </div>
      )}

      {/* Add / Edit Modal */}
      {(isAddModalOpen || editingActivity) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs overflow-y-auto">
          <div
            className="bg-white border border-gray-200 rounded-3xl max-w-xl w-full p-6 sm:p-8 space-y-6 my-8 text-gray-900 shadow-2xl max-h-[88vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-gray-100 pb-4">
              <h3 className="text-lg font-bold text-gray-900">
                {editingActivity ? "Edit Experience" : "Add Experience"}
              </h3>
              <button
                onClick={() => {
                  setIsAddModalOpen(false);
                  setEditingActivity(null);
                }}
                className="text-gray-400 hover:text-gray-700 cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            {error && (
              <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl font-medium">
                {error}
              </div>
            )}

            <form onSubmit={handleSaveActivity} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Activity Title *
                </label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="e.g. Mountain Biking Safari"
                  className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-xl text-sm text-gray-900 focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-hidden font-medium"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Slug / URL identifier
                  </label>
                  <input
                    type="text"
                    value={formData.slug}
                    onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                    placeholder="e.g. mountain-biking"
                    className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-xl text-sm text-gray-900 focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Difficulty Level
                  </label>
                  <select
                    value={formData.difficulty}
                    onChange={(e) =>
                      setFormData({ ...formData, difficulty: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-xl text-sm text-gray-900 focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-hidden"
                  >
                    <option value="Easy">Easy</option>
                    <option value="Moderate">Moderate</option>
                    <option value="Challenging">Challenging</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Description *
                </label>
                <textarea
                  required
                  rows={3}
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  placeholder="Describe the adventure, terrain, gear provided, and scenic highlights..."
                  className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-xl text-sm text-gray-900 focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-hidden"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Duration
                  </label>
                  <input
                    type="text"
                    value={formData.duration}
                    onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                    placeholder="e.g. 3-4 Hours"
                    className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-xl text-sm text-gray-900 focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Starting Price (INR)
                  </label>
                  <input
                    type="number"
                    value={formData.priceFrom}
                    onChange={(e) =>
                      setFormData({ ...formData, priceFrom: e.target.value })
                    }
                    placeholder="e.g. 1200"
                    className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-xl text-sm text-gray-900 focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-hidden"
                  />
                </div>
              </div>

              {/* MultiImageUploader Component */}
              <div className="pt-2 border-t border-gray-100">
                <MultiImageUploader
                  images={imagesList}
                  onChange={setImagesList}
                  label="Experience Photos (Upload multiple or paste URLs)"
                  helperText="Upload activity photos from your device or paste multiple URLs. The first image will be the primary card photo."
                />
              </div>

              <div className="flex items-center gap-3 pt-2">
                <input
                  type="checkbox"
                  id="actFeatured"
                  checked={formData.isFeatured}
                  onChange={(e) =>
                    setFormData({ ...formData, isFeatured: e.target.checked })
                  }
                  className="w-4 h-4 rounded text-blue-600 border-gray-300 focus:ring-blue-500"
                />
                <label htmlFor="actFeatured" className="text-xs text-gray-700 font-semibold">
                  Featured on Homepage "Featured Experiences"
                </label>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => {
                    setIsAddModalOpen(false);
                    setEditingActivity(null);
                  }}
                  className="px-4 py-2 text-xs font-semibold text-gray-600 hover:text-gray-900 transition cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-5 py-2.5 text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white rounded-xl shadow-sm transition disabled:opacity-50 cursor-pointer"
                >
                  {saving ? "Saving..." : editingActivity ? "Save Changes" : "Create Experience"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deletingActivity && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-white border border-gray-200 rounded-3xl max-w-sm w-full p-6 text-gray-900 space-y-4 shadow-2xl">
            <h3 className="text-base font-bold text-gray-900">Delete Activity?</h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              Are you sure you want to remove{" "}
              <strong className="text-gray-900">{deletingActivity.title}</strong>? This action cannot be undone.
            </p>
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setDeletingActivity(null)}
                className="px-3 py-1.5 text-xs font-semibold text-gray-600 hover:text-gray-900 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDeleteActivity}
                disabled={deleting}
                className="px-4 py-2 text-xs font-semibold bg-red-600 hover:bg-red-700 text-white rounded-xl shadow-sm disabled:opacity-50 cursor-pointer"
              >
                {deleting ? "Deleting..." : "Confirm Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
