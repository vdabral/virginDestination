"use client";

import { useState } from "react";
import Link from "next/link";
import {
  MapPin,
  Plus,
  Search,
  ExternalLink,
  Edit2,
  Trash2,
  CheckCircle2,
  X,
  Compass,
  Eye,
  Calendar,
} from "lucide-react";
import MultiImageUploader from "@/components/admin/MultiImageUploader";

export interface AttractionData {
  id: number;
  title: string;
  description: string;
  distanceKmText: string;
  imageId: string | null;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  images?: any;
  fullDetails?: string | null;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  highlights?: any;
  bestTimeToVisit?: string | null;
  dayTourAvailable?: boolean;
  order?: number;
}

export default function AttractionsManager({
  initialAttractions,
}: {
  initialAttractions: AttractionData[];
}) {
  const [attractions, setAttractions] = useState<AttractionData[]>(initialAttractions);
  const [searchQuery, setSearchQuery] = useState("");

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingAttraction, setEditingAttraction] = useState<AttractionData | null>(null);
  const [deletingAttraction, setDeletingAttraction] = useState<AttractionData | null>(null);

  const [formData, setFormData] = useState({
    title: "",
    distanceKmText: "10-25 km",
    description: "",
    fullDetails: "",
    highlightsText: "Scenic Mountain Views\nGuided Day Tour\nPhotography Spot",
    bestTimeToVisit: "Sunrise to Sunset (Year-round)",
    imageId: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80",
    dayTourAvailable: true,
    order: "0",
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
    const defaultImg = "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80";
    setFormData({
      title: "",
      distanceKmText: "10-25 km",
      description: "",
      fullDetails: "",
      highlightsText: "Scenic Mountain Views\nGuided Day Tour\nPhotography Spot",
      bestTimeToVisit: "Sunrise to Sunset (Year-round)",
      imageId: defaultImg,
      dayTourAvailable: true,
      order: attractions.length.toString(),
    });
    setImagesList([defaultImg]);
    setError("");
    setIsAddModalOpen(true);
  };

  const openEditModal = (item: AttractionData) => {
    setEditingAttraction(item);
    const hl = Array.isArray(item.highlights)
      ? item.highlights.join("\n")
      : "Scenic Mountain Views\nGuided Day Tour\nPhotography Spot";

    const imgs = Array.isArray(item.images) && item.images.length > 0
      ? (item.images as string[])
      : item.imageId ? [item.imageId] : [];

    setFormData({
      title: item.title,
      distanceKmText: item.distanceKmText,
      description: item.description,
      fullDetails: item.fullDetails || "",
      highlightsText: hl,
      bestTimeToVisit: item.bestTimeToVisit || "Sunrise to Sunset (Year-round)",
      imageId: item.imageId || imgs[0] || "",
      dayTourAvailable: item.dayTourAvailable !== false,
      order: (item.order || 0).toString(),
    });
    setImagesList(imgs);
    setError("");
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError("");

    try {
      const highlightsArray = formData.highlightsText
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean);

      const primaryImage = imagesList[0] || formData.imageId.trim() || null;

      const payload = {
        title: formData.title.trim(),
        distanceKmText: formData.distanceKmText.trim(),
        description: formData.description.trim(),
        fullDetails: formData.fullDetails.trim(),
        highlights: highlightsArray,
        bestTimeToVisit: formData.bestTimeToVisit.trim(),
        imageId: primaryImage,
        images: imagesList,
        dayTourAvailable: formData.dayTourAvailable,
        order: parseInt(formData.order, 10) || 0,
      };

      const isEdit = Boolean(editingAttraction);
      const url = isEdit
        ? `/api/admin/attractions/${editingAttraction!.id}`
        : "/api/admin/attractions";
      const method = isEdit ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to save attraction");
      }

      const savedData = await res.json();

      if (isEdit) {
        setAttractions((prev) =>
          prev.map((a) => (a.id === savedData.id ? savedData : a))
        );
        showToast("Nearby attraction updated successfully!");
        setEditingAttraction(null);
      } else {
        setAttractions((prev) => [savedData, ...prev]);
        showToast("New attraction added successfully!");
        setIsAddModalOpen(false);
      }
    } catch (err: any) {
      setError(err.message || "An error occurred");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deletingAttraction) return;
    setDeleting(true);

    try {
      const res = await fetch(`/api/admin/attractions/${deletingAttraction.id}`, {
        method: "DELETE",
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to delete attraction");
      }

      setAttractions((prev) => prev.filter((a) => a.id !== deletingAttraction.id));
      showToast("Attraction deleted successfully.");
      setDeletingAttraction(null);
    } catch (err: any) {
      showToast(err.message || "Failed to delete", "error");
    } finally {
      setDeleting(false);
    }
  };

  const filteredAttractions = attractions.filter(
    (a) =>
      a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.distanceKmText.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Toast Notification */}
      {toast && (
        <div
          className={`fixed bottom-6 right-6 z-50 px-4 py-3 rounded-xl shadow-xl border text-sm font-semibold flex items-center gap-2 transition-all duration-300 ${
            toast.type === "success"
              ? "bg-emerald-50 text-emerald-800 border-emerald-200"
              : "bg-red-50 text-red-800 border-red-200"
          }`}
        >
          <CheckCircle2 size={16} className={toast.type === "success" ? "text-emerald-600" : "text-red-600"} />
          <span>{toast.message}</span>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-green-700 mb-1">
            <Compass size={14} />
            <span>Regional Tourism Management</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
            Nearby Attractions
          </h1>
          <p className="text-sm text-gray-500">
            Manage nearby sights around The Offbeat Himalayas. On the site, clicking an attraction opens in a new tab with its full details.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/#nearby-attractions"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold bg-white hover:bg-gray-50 text-gray-700 transition border border-gray-200 shadow-xs"
          >
            <Eye size={14} />
            <span>View Live Site</span>
            <ExternalLink size={12} />
          </Link>

          <button
            type="button"
            onClick={openAddModal}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white shadow-sm transition hover:scale-[1.01] cursor-pointer"
          >
            <Plus size={16} />
            <span>Add Attraction</span>
          </button>
        </div>
      </div>

      {/* Stats Counter */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white border border-gray-200/90 rounded-2xl p-4 shadow-xs">
          <div className="text-xs text-gray-500 font-semibold uppercase tracking-wider">Total Attractions</div>
          <div className="text-2xl font-bold text-gray-900 mt-1">
            {attractions.length}
          </div>
        </div>
        <div className="bg-white border border-gray-200/90 rounded-2xl p-4 shadow-xs">
          <div className="text-xs text-gray-500 font-semibold uppercase tracking-wider">Day Tours Available</div>
          <div className="text-2xl font-bold text-emerald-600 mt-1">
            {attractions.filter((a) => a.dayTourAvailable !== false).length}
          </div>
        </div>
        <div className="bg-white border border-gray-200/90 rounded-2xl p-4 shadow-xs">
          <div className="text-xs text-gray-500 font-semibold uppercase tracking-wider">Click Behavior</div>
          <div className="text-sm font-semibold text-blue-600 mt-1.5 flex items-center gap-1.5">
            <span>Opens in new tab (/attractions/[id])</span>
            <ExternalLink size={14} />
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white border border-gray-200 rounded-xl p-3 flex items-center gap-3 shadow-xs">
        <Search size={16} className="text-gray-400 ml-2" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search attractions by title, distance, or keywords..."
          className="bg-transparent text-sm text-gray-900 placeholder-gray-400 focus:outline-hidden w-full font-medium"
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery("")}
            className="text-gray-400 hover:text-gray-700 text-xs px-2 cursor-pointer"
          >
            Clear
          </button>
        )}
      </div>

      {/* Attractions Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filteredAttractions.map((attraction) => (
          <div
            key={attraction.id}
            className="bg-white border border-gray-200/90 rounded-2xl overflow-hidden hover:border-gray-300 hover:shadow-md transition flex flex-col justify-between shadow-xs"
          >
            <div>
              <div className="relative h-48 w-full bg-gray-100 overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={
                    attraction.imageId ||
                    "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80"
                  }
                  alt={attraction.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-xs px-2.5 py-1 rounded-full text-gray-900 text-xs font-semibold flex items-center gap-1 border border-gray-200 shadow-xs">
                  <MapPin size={12} className="text-green-600" />
                  <span>{attraction.distanceKmText}</span>
                </div>
                <div className="absolute top-3 right-3">
                  <span className="bg-emerald-50 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-full border border-emerald-200 shadow-xs">
                    Day Tour Ready
                  </span>
                </div>
                {attraction.images && Array.isArray(attraction.images) && attraction.images.length > 1 && (
                  <div className="absolute bottom-2.5 right-2.5 bg-black/75 backdrop-blur-xs text-white text-[11px] font-bold px-2 py-0.5 rounded-lg flex items-center gap-1 shadow-xs">
                    <span>📷</span>
                    <span>{attraction.images.length} photos</span>
                  </div>
                )}
              </div>

              <div className="p-5 space-y-2.5">
                <h3 className="text-lg font-bold text-gray-900 leading-snug">
                  {attraction.title}
                </h3>
                <p className="text-gray-600 text-xs line-clamp-2 leading-relaxed">
                  {attraction.description}
                </p>

                {attraction.bestTimeToVisit && (
                  <div className="text-[11px] text-gray-500 flex items-center gap-1 pt-1">
                    <Calendar size={12} className="text-gray-400" />
                    <span>Best Time: {attraction.bestTimeToVisit}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Actions footer */}
            <div className="px-5 py-3 bg-gray-50/80 border-t border-gray-100 flex items-center justify-between">
              <Link
                href={`/attractions/${attraction.id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs text-blue-600 hover:text-blue-800 font-semibold transition"
              >
                <span>Preview Details</span>
                <ExternalLink size={12} />
              </Link>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => openEditModal(attraction)}
                  className="p-1.5 text-gray-600 hover:text-gray-900 bg-white hover:bg-gray-100 border border-gray-200 rounded-lg transition cursor-pointer shadow-xs"
                  title="Edit Attraction"
                >
                  <Edit2 size={14} />
                </button>
                <button
                  type="button"
                  onClick={() => setDeletingAttraction(attraction)}
                  className="p-1.5 text-red-600 hover:text-red-700 bg-red-50 hover:bg-red-100 rounded-lg transition border border-red-200 cursor-pointer"
                  title="Delete Attraction"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredAttractions.length === 0 && (
        <div className="text-center py-16 bg-white border border-gray-200 rounded-2xl text-gray-500 shadow-xs">
          <p className="text-sm font-medium">No attractions found matching your search.</p>
        </div>
      )}

      {/* Add / Edit Modal */}
      {(isAddModalOpen || editingAttraction) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs overflow-y-auto">
          <div
            className="bg-white border border-gray-200 rounded-3xl max-w-xl w-full p-6 sm:p-8 space-y-6 my-8 text-gray-900 shadow-2xl max-h-[85vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-gray-100 pb-4">
              <h3 className="text-lg font-bold text-gray-900">
                {editingAttraction ? "Edit Nearby Attraction" : "Add Nearby Attraction"}
              </h3>
              <button
                onClick={() => {
                  setIsAddModalOpen(false);
                  setEditingAttraction(null);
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

            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Attraction Title / Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="e.g. Sacred Glacial Lakes"
                  className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-xl text-sm text-gray-900 focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-hidden"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Distance from Resort *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.distanceKmText}
                    onChange={(e) =>
                      setFormData({ ...formData, distanceKmText: e.target.value })
                    }
                    placeholder="e.g. 15-40 km"
                    className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-xl text-sm text-gray-900 focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Best Time to Visit
                  </label>
                  <input
                    type="text"
                    value={formData.bestTimeToVisit}
                    onChange={(e) =>
                      setFormData({ ...formData, bestTimeToVisit: e.target.value })
                    }
                    placeholder="e.g. Sunrise to Sunset"
                    className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-xl text-sm text-gray-900 focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-hidden"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Short Description (Shown on Home Card) *
                </label>
                <textarea
                  required
                  rows={2}
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  placeholder="Summary for homepage preview..."
                  className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-xl text-sm text-gray-900 focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Full Details & Guide (All text shown on dedicated new tab page)
                </label>
                <textarea
                  rows={4}
                  value={formData.fullDetails}
                  onChange={(e) =>
                    setFormData({ ...formData, fullDetails: e.target.value })
                  }
                  placeholder="Write comprehensive story, history, nature guide, route advice..."
                  className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-xl text-sm text-gray-900 focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Key Highlights (1 per line)
                </label>
                <textarea
                  rows={3}
                  value={formData.highlightsText}
                  onChange={(e) =>
                    setFormData({ ...formData, highlightsText: e.target.value })
                  }
                  placeholder="Himalayan Views&#10;Prayer Hall&#10;Guided Trek"
                  className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-xl text-xs text-gray-900 focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-hidden font-mono"
                />
              </div>

              <div>
                <MultiImageUploader
                  images={imagesList}
                  onChange={setImagesList}
                  label="Attraction Photos (Multiple Files or URLs)"
                  helperText="Upload files from your device or paste multiple URLs (separated by newlines, commas, or spaces). The first image will be used as the primary card cover."
                />
              </div>

              <div className="flex items-center gap-3 pt-2">
                <input
                  type="checkbox"
                  id="dayTourAvailable"
                  checked={formData.dayTourAvailable}
                  onChange={(e) =>
                    setFormData({ ...formData, dayTourAvailable: e.target.checked })
                  }
                  className="w-4 h-4 rounded text-blue-600 border-gray-300 focus:ring-blue-500"
                />
                <label htmlFor="dayTourAvailable" className="text-xs text-gray-700 font-medium">
                  Day Tour Available from The Offbeat Himalayas
                </label>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => {
                    setIsAddModalOpen(false);
                    setEditingAttraction(null);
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
                  {saving ? "Saving..." : editingAttraction ? "Save Changes" : "Create Attraction"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deletingAttraction && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-white border border-gray-200 rounded-3xl max-w-sm w-full p-6 text-gray-900 space-y-4 shadow-2xl">
            <h3 className="text-base font-bold text-gray-900">Delete Attraction?</h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              Are you sure you want to remove{" "}
              <strong className="text-gray-900">{deletingAttraction.title}</strong>? This will remove it from the website and its dedicated details page.
            </p>
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setDeletingAttraction(null)}
                className="px-3 py-1.5 text-xs font-semibold text-gray-600 hover:text-gray-900 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDelete}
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
