"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Sparkles,
  Plus,
  Search,
  ExternalLink,
  Edit2,
  Trash2,
  CheckCircle2,
  X,
  Clock,
  Eye,
  Layers,
  Images,
} from "lucide-react";
import MultiImageUploader from "@/components/admin/MultiImageUploader";

export interface PackageOfferData {
  id: number;
  title: string;
  description: string;
  discountBadge: string;
  savingsText: string;
  priceFrom: string;
  priceTo: string;
  image: string;
  images?: any;
  backgroundColor: string | null;
  expiresIn: string | null;
  inclusions?: any;
  isFeatured: boolean;
  order: number;
}

export default function PackagesManager({
  initialPackages,
}: {
  initialPackages: PackageOfferData[];
}) {
  const [packages, setPackages] = useState<PackageOfferData[]>(initialPackages);
  const [searchQuery, setSearchQuery] = useState("");

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingPackage, setEditingPackage] = useState<PackageOfferData | null>(null);
  const [deletingPackage, setDeletingPackage] = useState<PackageOfferData | null>(null);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    discountBadge: "SPECIAL OFFER",
    savingsText: "Save ₹1,000",
    priceFrom: "₹3,999",
    priceTo: "₹2,999",
    backgroundColor: "bg-gradient-to-br from-green-500 to-emerald-600",
    expiresIn: "Limited Time",
    inclusionsText: "Adventure Activity Included\nComplimentary Meals\nResort Stay & Guide",
    isFeatured: true,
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
    setFormData({
      title: "",
      description: "",
      discountBadge: "SPECIAL OFFER",
      savingsText: "Save ₹1,000",
      priceFrom: "₹3,999",
      priceTo: "₹2,999",
      backgroundColor: "bg-gradient-to-br from-green-500 to-emerald-600",
      expiresIn: "Limited Time",
      inclusionsText: "Adventure Activity Included\nComplimentary Meals\nResort Stay & Guide",
      isFeatured: true,
      order: packages.length.toString(),
    });
    setImagesList([
      "/lovable-uploads/f97f4d91-56e4-4e2f-bb73-93760030da48.png",
    ]);
    setError("");
    setIsAddModalOpen(true);
  };

  const openEditModal = (pkg: PackageOfferData) => {
    setEditingPackage(pkg);
    const inc = Array.isArray(pkg.inclusions) ? pkg.inclusions.join("\n") : "";
    const existingImgs = Array.isArray(pkg.images) && pkg.images.length > 0
      ? pkg.images
      : pkg.image ? [pkg.image] : [];

    setFormData({
      title: pkg.title,
      description: pkg.description,
      discountBadge: pkg.discountBadge,
      savingsText: pkg.savingsText,
      priceFrom: pkg.priceFrom,
      priceTo: pkg.priceTo,
      backgroundColor: pkg.backgroundColor || "bg-gradient-to-br from-green-500 to-emerald-600",
      expiresIn: pkg.expiresIn || "Limited Time",
      inclusionsText: inc,
      isFeatured: pkg.isFeatured,
      order: pkg.order.toString(),
    });
    setImagesList(existingImgs);
    setError("");
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError("");

    try {
      if (!formData.title.trim() || !formData.description.trim() || !formData.priceTo.trim()) {
        throw new Error("Title, description, and offer price are required.");
      }

      const primaryImage = imagesList[0] || "/lovable-uploads/f97f4d91-56e4-4e2f-bb73-93760030da48.png";

      const inclusionsArray = formData.inclusionsText
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean);

      const payload = {
        title: formData.title.trim(),
        description: formData.description.trim(),
        discountBadge: formData.discountBadge.trim(),
        savingsText: formData.savingsText.trim(),
        priceFrom: formData.priceFrom.trim(),
        priceTo: formData.priceTo.trim(),
        image: primaryImage,
        images: imagesList.length > 0 ? imagesList : [primaryImage],
        backgroundColor: formData.backgroundColor.trim(),
        expiresIn: formData.expiresIn.trim(),
        inclusions: inclusionsArray,
        isFeatured: formData.isFeatured,
        order: parseInt(formData.order, 10) || 0,
      };

      const isEdit = Boolean(editingPackage);
      const url = isEdit
        ? `/api/admin/packages/${editingPackage!.id}`
        : "/api/admin/packages";
      const method = isEdit ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to save package");
      }

      const savedData = await res.json();

      if (isEdit) {
        setPackages((prev) =>
          prev.map((p) => (p.id === savedData.id ? savedData : p))
        );
        showToast("Discount package updated successfully!");
        setEditingPackage(null);
      } else {
        setPackages((prev) => [savedData, ...prev]);
        showToast("New package created successfully!");
        setIsAddModalOpen(false);
      }
    } catch (err: any) {
      setError(err.message || "An error occurred");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deletingPackage) return;
    setDeleting(true);

    try {
      const res = await fetch(`/api/admin/packages/${deletingPackage.id}`, {
        method: "DELETE",
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to delete package");
      }

      setPackages((prev) => prev.filter((p) => p.id !== deletingPackage.id));
      showToast("Package deleted successfully.");
      setDeletingPackage(null);
    } catch (err: any) {
      showToast(err.message || "Failed to delete", "error");
    } finally {
      setDeleting(false);
    }
  };

  const filteredPackages = packages.filter(
    (p) =>
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.discountBadge.toLowerCase().includes(searchQuery.toLowerCase())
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
            <Sparkles size={14} />
            <span>Promotion & Offer Management</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
            Featured Discount Packages
          </h1>
          <p className="text-sm text-gray-500">
            Manage promotional packages. Each card supports uploading multiple image files and pasting multiple URLs for rich modal preview.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/#discount-packages"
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
            <span>Create Package</span>
          </button>
        </div>
      </div>

      {/* Stats Counter */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white border border-gray-200/90 rounded-2xl p-4 shadow-xs">
          <div className="text-xs text-gray-500 font-semibold uppercase tracking-wider">Total Packages</div>
          <div className="text-2xl font-bold text-gray-900 mt-1">{packages.length}</div>
        </div>
        <div className="bg-white border border-gray-200/90 rounded-2xl p-4 shadow-xs">
          <div className="text-xs text-gray-500 font-semibold uppercase tracking-wider">Active on Homepage</div>
          <div className="text-2xl font-bold text-emerald-600 mt-1">
            {packages.filter((p) => p.isFeatured).length}
          </div>
        </div>
        <div className="bg-white border border-gray-200/90 rounded-2xl p-4 shadow-xs">
          <div className="text-xs text-gray-500 font-semibold uppercase tracking-wider">Click Interaction</div>
          <div className="text-sm font-semibold text-amber-700 mt-1.5 flex items-center gap-1.5">
            <span>Opens in Interactive Modal</span>
            <Layers size={14} />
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
          placeholder="Search packages by title, badge, or description..."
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

      {/* Packages Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredPackages.map((pkg) => {
          const allImgs = Array.isArray(pkg.images) && pkg.images.length > 0 ? pkg.images : [pkg.image];
          return (
            <div
              key={pkg.id}
              className="bg-white border border-gray-200/90 rounded-2xl overflow-hidden hover:border-gray-300 hover:shadow-md transition flex flex-col justify-between shadow-xs"
            >
              <div>
                <div className="relative h-48 w-full bg-gray-100 overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={pkg.image}
                    alt={pkg.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 left-3 flex items-center gap-1.5">
                    <span
                      className={`px-2.5 py-1 ${pkg.backgroundColor || "bg-gradient-to-br from-green-500 to-emerald-600"} text-white font-bold text-xs rounded-full shadow-md`}
                    >
                      {pkg.discountBadge}
                    </span>
                    {allImgs.length > 1 && (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-black/75 text-white backdrop-blur-xs flex items-center gap-1 shadow-xs">
                        <Images size={10} />
                        {allImgs.length}
                      </span>
                    )}
                  </div>
                  {pkg.expiresIn && (
                    <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-xs text-white px-2 py-0.5 rounded-full text-[11px] font-medium flex items-center gap-1">
                      <Clock size={11} className="text-yellow-400" />
                      <span>{pkg.expiresIn}</span>
                    </div>
                  )}
                  <div className="absolute bottom-3 left-3 bg-black/50 px-2 py-0.5 rounded text-green-300 font-semibold text-xs">
                    {pkg.savingsText}
                  </div>
                </div>

                <div className="p-5 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-bold text-gray-900 leading-snug">
                      {pkg.title}
                    </h3>
                    {pkg.isFeatured ? (
                      <span className="text-[10px] bg-emerald-50 text-emerald-800 border border-emerald-200 px-2 py-0.5 rounded-full font-bold">
                        Featured
                      </span>
                    ) : (
                      <span className="text-[10px] bg-gray-100 text-gray-600 border border-gray-200 px-2 py-0.5 rounded-full font-medium">
                        Draft
                      </span>
                    )}
                  </div>

                  <p className="text-gray-600 text-xs line-clamp-2 leading-relaxed">
                    {pkg.description}
                  </p>

                  <div className="pt-2 border-t border-gray-100 flex items-baseline justify-between">
                    <div>
                      {pkg.priceFrom && (
                        <span className="text-xs text-gray-400 line-through mr-1.5">
                          {pkg.priceFrom}
                        </span>
                      )}
                      <span className="text-base font-black text-green-700">
                        {pkg.priceTo}
                      </span>
                      <span className="text-[10px] text-gray-500 ml-1">/ person</span>
                    </div>
                    <span className="text-[11px] text-gray-400 flex items-center gap-1">
                      <Images size={11} />
                      {allImgs.length} {allImgs.length === 1 ? "img" : "imgs"}
                    </span>
                  </div>
                </div>
              </div>

              {/* Actions Footer */}
              <div className="px-5 py-3 bg-gray-50/80 border-t border-gray-100 flex items-center justify-between">
                <span className="text-[11px] text-gray-600 font-medium flex items-center gap-1">
                  <Layers size={12} className="text-amber-600" />
                  <span>Modal Booking</span>
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => openEditModal(pkg)}
                    className="p-1.5 text-gray-600 hover:text-gray-900 bg-white hover:bg-gray-100 border border-gray-200 rounded-lg transition cursor-pointer shadow-xs"
                    title="Edit Package"
                  >
                    <Edit2 size={14} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeletingPackage(pkg)}
                    className="p-1.5 text-red-600 hover:text-red-700 bg-red-50 hover:bg-red-100 rounded-lg transition border border-red-200 cursor-pointer"
                    title="Delete Package"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filteredPackages.length === 0 && (
        <div className="text-center py-16 bg-white border border-gray-200 rounded-2xl text-gray-500 shadow-xs">
          <p className="text-sm font-medium">No packages found matching your query.</p>
        </div>
      )}

      {/* Add / Edit Modal */}
      {(isAddModalOpen || editingPackage) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs overflow-y-auto">
          <div
            className="bg-white border border-gray-200 rounded-3xl max-w-xl w-full p-6 sm:p-8 space-y-5 my-8 text-gray-900 shadow-2xl max-h-[88vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-gray-100 pb-4">
              <h3 className="text-lg font-bold text-gray-900">
                {editingPackage ? "Edit Discount Package" : "Create Discount Package"}
              </h3>
              <button
                onClick={() => {
                  setIsAddModalOpen(false);
                  setEditingPackage(null);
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
                  Package Title *
                </label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="e.g. Day Package Special"
                  className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-xl text-sm text-gray-900 focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-hidden"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Discount Badge Tag *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.discountBadge}
                    onChange={(e) =>
                      setFormData({ ...formData, discountBadge: e.target.value })
                    }
                    placeholder="e.g. SPECIAL, 25% OFF, 30% OFF"
                    className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-xl text-sm text-gray-900 focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Savings Text *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.savingsText}
                    onChange={(e) =>
                      setFormData({ ...formData, savingsText: e.target.value })
                    }
                    placeholder="e.g. Save ₹700, Save ₹1,650"
                    className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-xl text-sm text-gray-900 focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-hidden"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Original Price (Strikethrough)
                  </label>
                  <input
                    type="text"
                    value={formData.priceFrom}
                    onChange={(e) =>
                      setFormData({ ...formData, priceFrom: e.target.value })
                    }
                    placeholder="e.g. ₹1,499"
                    className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-xl text-sm text-gray-900 focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Offer / Discounted Price * <span className="font-normal text-gray-500">(Per person package rate)</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.priceTo}
                    onChange={(e) =>
                      setFormData({ ...formData, priceTo: e.target.value })
                    }
                    placeholder="e.g. ₹799"
                    className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-xl text-sm text-gray-900 focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-hidden"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Description *
                </label>
                <textarea
                  required
                  rows={2}
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  placeholder="Detailed description of what is offered..."
                  className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-xl text-sm text-gray-900 focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Inclusions (1 item per line, shown in modal checklist)
                </label>
                <textarea
                  rows={3}
                  value={formData.inclusionsText}
                  onChange={(e) =>
                    setFormData({ ...formData, inclusionsText: e.target.value })
                  }
                  placeholder="River Rafting (9km Grade II+)&#10;Riverside Buffet Lunch&#10;Complimentary Photography"
                  className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-xl text-xs text-gray-900 focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-hidden font-mono"
                />
              </div>

              {/* MultiImageUploader Component */}
              <div className="pt-2 border-t border-gray-100">
                <MultiImageUploader
                  images={imagesList}
                  onChange={setImagesList}
                  label="Package Photos (Upload multiple or paste URLs)"
                  helperText="Upload package photos from your device or paste multiple URLs. All images will be viewable in the package booking modal."
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Badge Gradient CSS
                  </label>
                  <select
                    value={formData.backgroundColor}
                    onChange={(e) =>
                      setFormData({ ...formData, backgroundColor: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-xl text-sm text-gray-900 focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-hidden"
                  >
                    <option value="bg-gradient-to-br from-green-500 to-emerald-600">
                      Green (from-green-500 to-emerald-600)
                    </option>
                    <option value="bg-gradient-to-br from-blue-500 to-cyan-600">
                      Blue (from-blue-500 to-cyan-600)
                    </option>
                    <option value="bg-gradient-to-br from-emerald-500 to-teal-600">
                      Teal (from-emerald-500 to-teal-600)
                    </option>
                    <option value="bg-gradient-to-br from-purple-500 to-indigo-600">
                      Purple (from-purple-500 to-indigo-600)
                    </option>
                    <option value="bg-gradient-to-br from-amber-500 to-orange-600">
                      Orange (from-amber-500 to-orange-600)
                    </option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Expires In / Countdown Tag
                  </label>
                  <input
                    type="text"
                    value={formData.expiresIn}
                    onChange={(e) =>
                      setFormData({ ...formData, expiresIn: e.target.value })
                    }
                    placeholder="e.g. 3 days left, Limited Offer"
                    className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-xl text-sm text-gray-900 focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-hidden"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Sort Order
                  </label>
                  <input
                    type="number"
                    value={formData.order}
                    onChange={(e) => setFormData({ ...formData, order: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-xl text-sm text-gray-900 focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-hidden"
                  />
                </div>

                <div className="flex items-center pt-5">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      id="isFeatured"
                      checked={formData.isFeatured}
                      onChange={(e) =>
                        setFormData({ ...formData, isFeatured: e.target.checked })
                      }
                      className="w-4 h-4 rounded text-blue-600 border-gray-300 focus:ring-blue-500"
                    />
                    <span className="text-xs text-gray-700 font-semibold">
                      Active on Homepage
                    </span>
                  </label>
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => {
                    setIsAddModalOpen(false);
                    setEditingPackage(null);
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
                  {saving ? "Saving..." : editingPackage ? "Save Changes" : "Create Package"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deletingPackage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-white border border-gray-200 rounded-3xl max-w-sm w-full p-6 text-gray-900 space-y-4 shadow-2xl">
            <h3 className="text-base font-bold text-gray-900">Delete Package?</h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              Are you sure you want to remove{" "}
              <strong className="text-gray-900">{deletingPackage.title}</strong>? It will no longer be visible on the homepage offers section.
            </p>
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setDeletingPackage(null)}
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
