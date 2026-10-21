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
  Image as ImageIcon,
  Images,
  Eye,
} from "lucide-react";
import MultiImageUploader from "@/components/admin/MultiImageUploader";

export interface GalleryImageData {
  id: number;
  title: string;
  imageUrl: string;
  images?: any;
  category: string;
  sortOrder: number;
}

const CATEGORIES = [
  "All",
  "Landscapes",
  "Wildlife",
  "Adventure",
  "Night Sky",
  "Water Bodies",
  "Stays",
  "Wilderness",
];

export default function GalleryManager({
  initialImages,
}: {
  initialImages: GalleryImageData[];
}) {
  const [images, setImages] = useState<GalleryImageData[]>(initialImages);
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingImage, setEditingImage] = useState<GalleryImageData | null>(null);
  const [deletingImage, setDeletingImage] = useState<GalleryImageData | null>(null);

  const [formData, setFormData] = useState({
    title: "",
    category: "Landscapes",
    sortOrder: "1",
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
      category: categoryFilter !== "All" ? categoryFilter : "Landscapes",
      sortOrder: (images.length + 1).toString(),
    });
    setImagesList([]);
    setError("");
    setIsAddModalOpen(true);
  };

  const openEditModal = (img: GalleryImageData) => {
    setEditingImage(img);
    const existingList = Array.isArray(img.images) && img.images.length > 0
      ? img.images
      : img.imageUrl ? [img.imageUrl] : [];

    setFormData({
      title: img.title,
      category: img.category,
      sortOrder: img.sortOrder.toString(),
    });
    setImagesList(existingList);
    setError("");
  };

  const handleSaveImage = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError("");

    try {
      if (!formData.title.trim()) {
        throw new Error("Photo Title is required.");
      }
      if (imagesList.length === 0) {
        throw new Error("Please upload or paste at least one image for this gallery card.");
      }

      const payload = {
        title: formData.title.trim(),
        imageUrl: imagesList[0],
        images: imagesList,
        category: formData.category,
        sortOrder: parseInt(formData.sortOrder, 10) || 0,
      };

      if (editingImage) {
        // Edit mode
        const res = await fetch(`/api/admin/gallery/${editingImage.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Failed to update image");

        setImages((prev) =>
          prev.map((item) => (item.id === editingImage.id ? { ...item, ...data } : item))
        );
        showToast("Gallery photo updated successfully!");
        setEditingImage(null);
      } else {
        // Create mode
        const res = await fetch("/api/admin/gallery", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Failed to add image");

        setImages((prev) => [data, ...prev]);
        showToast("New gallery photo created!");
        setIsAddModalOpen(false);
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteImage = async () => {
    if (!deletingImage) return;
    setDeleting(true);

    try {
      const res = await fetch(`/api/admin/gallery/${deletingImage.id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to delete photo");

      setImages((prev) => prev.filter((item) => item.id !== deletingImage.id));
      showToast("Photo deleted successfully!");
      setDeletingImage(null);
    } catch (err: unknown) {
      showToast(err instanceof Error ? err.message : "Failed to delete photo", "error");
    } finally {
      setDeleting(false);
    }
  };

  const filteredImages = images.filter((img) => {
    const matchesSearch =
      img.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      img.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      categoryFilter === "All" ||
      img.category.toLowerCase() === categoryFilter.toLowerCase();
    return matchesSearch && matchesCategory;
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
            <ImageIcon size={14} />
            <span>Photography Showcase</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Gallery Management</h1>
          <p className="text-sm text-gray-500 mt-1">
            Curate photography showcases. Each card supports uploading multiple image files and pasting multiple URLs.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/gallery"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold bg-white hover:bg-gray-50 text-gray-700 transition border border-gray-200 shadow-xs"
          >
            <Eye size={14} />
            <span>View Live Gallery</span>
            <ExternalLink size={12} />
          </Link>

          <button
            onClick={openAddModal}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 py-2 rounded-xl transition shadow-sm flex items-center gap-2 self-start sm:self-auto text-xs cursor-pointer"
          >
            <Plus size={16} />
            <span>Add New Photo Card</span>
          </button>
        </div>
      </div>

      {/* Category Pills & Search */}
      <div className="space-y-3">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer ${
                categoryFilter === cat
                  ? "bg-blue-600 text-white shadow-xs"
                  : "bg-white text-gray-700 hover:bg-gray-50 border border-gray-200 shadow-xs"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative">
          <input
            type="text"
            placeholder="Search photos by title or category..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white border border-gray-200 rounded-xl px-4 py-2.5 pl-10 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500 shadow-xs font-medium"
          />
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5" />
        </div>
      </div>

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filteredImages.map((img) => {
          const allImgs = Array.isArray(img.images) && img.images.length > 0 ? img.images : [img.imageUrl];
          return (
            <div
              key={img.id}
              className="bg-white border border-gray-200/90 rounded-2xl overflow-hidden hover:border-gray-300 hover:shadow-md transition flex flex-col justify-between group shadow-xs"
            >
              <div>
                {/* Image Preview */}
                <div className="relative aspect-[4/3] bg-gray-100 overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={img.imageUrl}
                    alt={img.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />

                  <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-white/95 text-blue-700 border border-gray-200 uppercase tracking-wide backdrop-blur-xs shadow-xs">
                      {img.category}
                    </span>
                    {allImgs.length > 1 && (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-black/75 text-white backdrop-blur-xs flex items-center gap-1">
                        <Images size={10} />
                        {allImgs.length}
                      </span>
                    )}
                  </div>

                  <div className="absolute top-2.5 right-2.5 bg-white/95 text-gray-700 px-2 py-0.5 rounded text-[10px] font-mono border border-gray-200 shadow-xs">
                    #{img.sortOrder}
                  </div>
                </div>

                {/* Title Info */}
                <div className="p-3.5">
                  <h3 className="font-bold text-gray-900 text-sm truncate" title={img.title}>
                    {img.title}
                  </h3>
                  <div className="text-[11px] text-gray-500 mt-1 flex items-center gap-1">
                    <ImageIcon size={12} className="text-gray-400" />
                    <span>{allImgs.length} {allImgs.length === 1 ? "image" : "images"} attached</span>
                  </div>
                </div>
              </div>

              {/* Actions footer */}
              <div className="px-3.5 py-2.5 bg-gray-50/80 border-t border-gray-100 flex items-center justify-between">
                <span className="text-[11px] text-gray-500 font-medium">ID #{img.id}</span>
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => openEditModal(img)}
                    className="p-1.5 text-gray-600 hover:text-gray-900 bg-white hover:bg-gray-100 border border-gray-200 rounded-lg transition cursor-pointer shadow-xs"
                    title="Edit Photo"
                  >
                    <Edit2 size={13} />
                  </button>
                  <button
                    onClick={() => setDeletingImage(img)}
                    className="p-1.5 text-red-600 hover:text-red-700 bg-red-50 hover:bg-red-100 rounded-lg transition border border-red-200 cursor-pointer"
                    title="Delete Photo"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filteredImages.length === 0 && (
        <div className="text-center py-16 bg-white border border-gray-200 rounded-2xl text-gray-500 shadow-xs">
          <p className="text-sm font-medium">No photos found in this category or search.</p>
        </div>
      )}

      {/* Add / Edit Modal */}
      {(isAddModalOpen || editingImage) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs overflow-y-auto">
          <div
            className="bg-white border border-gray-200 rounded-3xl max-w-xl w-full p-6 sm:p-8 space-y-6 text-gray-900 shadow-2xl my-8 max-h-[88vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-gray-100 pb-4">
              <h2 className="text-lg font-bold text-gray-900">
                {editingImage ? "Edit Gallery Photo Card" : "Add New Gallery Photo Card"}
              </h2>
              <button
                onClick={() => {
                  setIsAddModalOpen(false);
                  setEditingImage(null);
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

            <form onSubmit={handleSaveImage} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Photo Title / Caption *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Morning Mist over Pine Valley"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full bg-white border border-gray-300 rounded-xl px-3.5 py-2.5 text-sm text-gray-900 focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-hidden font-medium"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Category *
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full bg-white border border-gray-300 rounded-xl px-3 py-2 text-sm text-gray-900 focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-hidden font-medium"
                  >
                    <option value="Landscapes">Landscapes</option>
                    <option value="Wildlife">Wildlife</option>
                    <option value="Adventure">Adventure</option>
                    <option value="Night Sky">Night Sky</option>
                    <option value="Water Bodies">Water Bodies</option>
                    <option value="Stays">Stays</option>
                    <option value="Wilderness">Wilderness</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Sort Order
                  </label>
                  <input
                    type="number"
                    placeholder="e.g. 1"
                    value={formData.sortOrder}
                    onChange={(e) => setFormData({ ...formData, sortOrder: e.target.value })}
                    className="w-full bg-white border border-gray-300 rounded-xl px-3.5 py-2 text-sm text-gray-900 focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-hidden font-medium"
                  />
                </div>
              </div>

              {/* MultiImageUploader Component */}
              <div className="pt-2 border-t border-gray-100">
                <MultiImageUploader
                  images={imagesList}
                  onChange={setImagesList}
                  label="Gallery Photos (Upload multiple or paste URLs)"
                  helperText="Upload files from your device or paste multiple URLs. You can set any image as the primary cover."
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => {
                    setIsAddModalOpen(false);
                    setEditingImage(null);
                  }}
                  className="px-4 py-2 text-xs font-semibold text-gray-600 hover:text-gray-900 transition cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-semibold transition disabled:opacity-50 cursor-pointer shadow-sm"
                >
                  {saving ? "Saving..." : editingImage ? "Update Photo Card" : "Save to Gallery"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deletingImage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-white border border-gray-200 rounded-3xl max-w-sm w-full p-6 space-y-4 shadow-2xl text-gray-900">
            <h3 className="text-base font-bold text-gray-900">Delete Photo?</h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              Are you sure you want to remove{" "}
              <strong className="text-gray-900">"{deletingImage.title}"</strong> from the gallery?
            </p>
            <div className="flex justify-end gap-3 pt-2">
              <button
                onClick={() => setDeletingImage(null)}
                className="px-3 py-1.5 text-xs font-semibold text-gray-600 hover:text-gray-900 cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleDeleteImage}
                disabled={deleting}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-xl text-xs font-semibold transition disabled:opacity-50 cursor-pointer shadow-sm"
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
