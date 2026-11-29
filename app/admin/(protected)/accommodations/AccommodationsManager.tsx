"use client";

import { useState } from "react";
import Image from "next/image";
import MultiImageUploader from "@/components/admin/MultiImageUploader";

export interface AccommodationData {
  id: number;
  name: string;
  slug: string;
  shortDescription: string;
  images: string[] | unknown;
  pricePerNight: number;
  amenities: string[] | unknown;
  maxGuests: number;
  isAvailable: boolean;
}

const COMMON_AMENITIES = [
  "King Bed",
  "Queen Bed",
  "Attached Washroom",
  "River View",
  "Mountain View",
  "Hot Water",
  "Bonfire",
  "Campfire",
  "Breakfast Included",
  "Private Balcony",
  "Room Service",
  "Heater",
  "WiFi",
];

export default function AccommodationsManager({
  initialAccommodations,
}: {
  initialAccommodations: AccommodationData[];
}) {
  const [accommodations, setAccommodations] = useState<AccommodationData[]>(initialAccommodations);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState<"ALL" | "AVAILABLE" | "UNAVAILABLE">("ALL");

  // Modals state
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<AccommodationData | null>(null);
  const [deletingItem, setDeletingItem] = useState<AccommodationData | null>(null);

  // Form states for Add / Edit
  const [formData, setFormData] = useState({
    name: "",
    slug: "",
    shortDescription: "",
    pricePerNight: "1499",
    maxGuests: "2",
    isAvailable: true,
  });
  const [imageUrls, setImageUrls] = useState<string[]>([]);
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
  const [customAmenity, setCustomAmenity] = useState("");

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

  const getCleanImages = (images: unknown): string[] => {
    if (!images) return [];
    if (Array.isArray(images)) {
      return images.map((img) => (typeof img === "string" ? img : img?.url || "")).filter(Boolean);
    }
    return [];
  };

  const getCleanAmenities = (amenities: unknown): string[] => {
    if (!amenities) return [];
    if (Array.isArray(amenities)) {
      return amenities.map((a) => (typeof a === "string" ? a : String(a))).filter(Boolean);
    }
    return [];
  };

  const openAddModal = () => {
    setFormData({
      name: "",
      slug: "",
      shortDescription: "",
      pricePerNight: "1499",
      maxGuests: "2",
      isAvailable: true,
    });
    setImageUrls(["https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?auto=format&fit=crop&q=80"]);
    setSelectedAmenities(["Queen Bed", "Attached Washroom", "River View", "Breakfast Included"]);
    setCustomAmenity("");
    setError("");
    setIsAddModalOpen(true);
  };

  const openEditModal = (item: AccommodationData) => {
    const images = getCleanImages(item.images);
    const amenities = getCleanAmenities(item.amenities);

    setEditingItem(item);
    setFormData({
      name: item.name,
      slug: item.slug,
      shortDescription: item.shortDescription || "",
      pricePerNight: item.pricePerNight.toString(),
      maxGuests: item.maxGuests.toString(),
      isAvailable: item.isAvailable,
    });
    setImageUrls(images.length > 0 ? images : ["https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?auto=format&fit=crop&q=80"]);
    setSelectedAmenities(amenities);
    setCustomAmenity("");
    setError("");
  };

  const handleNameChange = (name: string, isNew: boolean) => {
    if (isNew) {
      const generatedSlug = name
        .toLowerCase()
        .trim()
        .replace(/[^\w\s-]/g, "")
        .replace(/[\s_-]+/g, "-")
        .replace(/^-+|-+$/g, "");
      setFormData((prev) => ({ ...prev, name, slug: generatedSlug }));
    } else {
      setFormData((prev) => ({ ...prev, name }));
    }
  };

  const handleAddCustomAmenity = () => {
    const trimmed = customAmenity.trim();
    if (trimmed && !selectedAmenities.includes(trimmed)) {
      setSelectedAmenities((prev) => [...prev, trimmed]);
      setCustomAmenity("");
    }
  };

  const toggleAmenity = (amenity: string) => {
    if (selectedAmenities.includes(amenity)) {
      setSelectedAmenities((prev) => prev.filter((a) => a !== amenity));
    } else {
      setSelectedAmenities((prev) => [...prev, amenity]);
    }
  };

  const handleSaveAccommodation = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError("");

    try {
      const cleanedImages = imageUrls.map((u) => u.trim()).filter(Boolean);

      const payload = {
        name: formData.name.trim(),
        slug: formData.slug.trim(),
        shortDescription: formData.shortDescription.trim(),
        pricePerNight: parseFloat(formData.pricePerNight),
        maxGuests: parseInt(formData.maxGuests, 10),
        images: cleanedImages,
        amenities: selectedAmenities,
        isAvailable: formData.isAvailable,
      };

      if (!payload.name || isNaN(payload.pricePerNight)) {
        throw new Error("Please fill in valid name and price.");
      }

      if (editingItem) {
        // Edit mode
        const res = await fetch(`/api/admin/accommodations/${editingItem.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Failed to update accommodation");

        setAccommodations((prev) =>
          prev.map((acc) => (acc.id === editingItem.id ? { ...acc, ...data } : acc))
        );
        showToast(`"${payload.name}" updated successfully!`);
        setEditingItem(null);
      } else {
        // Create mode
        const res = await fetch("/api/admin/accommodations", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Failed to create accommodation");

        setAccommodations((prev) => [data, ...prev]);
        showToast(`"${payload.name}" created successfully!`);
        setIsAddModalOpen(false);
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteAccommodation = async () => {
    if (!deletingItem) return;
    setDeleting(true);

    try {
      const res = await fetch(`/api/admin/accommodations/${deletingItem.id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to delete accommodation");

      setAccommodations((prev) => prev.filter((acc) => acc.id !== deletingItem.id));
      showToast(`"${deletingItem.name}" deleted successfully!`);
      setDeletingItem(null);
    } catch (err: unknown) {
      showToast(err instanceof Error ? err.message : "Failed to delete accommodation", "error");
    } finally {
      setDeleting(false);
    }
  };

  const handleToggleStatus = async (item: AccommodationData) => {
    const updatedStatus = !item.isAvailable;
    // Optimistic update
    setAccommodations((prev) =>
      prev.map((acc) => (acc.id === item.id ? { ...acc, isAvailable: updatedStatus } : acc))
    );

    try {
      const res = await fetch(`/api/admin/accommodations/${item.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isAvailable: updatedStatus }),
      });
      if (!res.ok) {
        throw new Error("Failed to update status");
      }
      showToast(
        `"${item.name}" marked as ${updatedStatus ? "Available" : "Unavailable"}`
      );
    } catch {
      // Revert on error
      setAccommodations((prev) =>
        prev.map((acc) => (acc.id === item.id ? { ...acc, isAvailable: item.isAvailable } : acc))
      );
      showToast("Failed to toggle status", "error");
    }
  };

  // Filter accommodations
  const filteredAccommodations = accommodations.filter((acc) => {
    const matchesSearch =
      acc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      acc.slug.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus =
      filterStatus === "ALL" ||
      (filterStatus === "AVAILABLE" && acc.isAvailable) ||
      (filterStatus === "UNAVAILABLE" && !acc.isAvailable);
    return matchesSearch && matchesStatus;
  });

  return (
    <div>
      {/* Toast Notification */}
      {toast && (
        <div
          className={`fixed top-4 right-4 z-50 flex items-center px-4 py-3 rounded-lg shadow-lg text-white font-medium transition-all duration-300 ${
            toast.type === "success" ? "bg-emerald-600" : "bg-red-600"
          }`}
        >
          <span className="mr-2">{toast.type === "success" ? "✓" : "✕"}</span>
          <span>{toast.message}</span>
        </div>
      )}

      {/* Header with Title and Add Button */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Accommodations</h1>
          <p className="text-sm text-gray-500 mt-1">
            Manage your campsite tents, wooden cottages, and luxury stays.
          </p>
        </div>
        <button
          id="add-accommodation-btn"
          onClick={openAddModal}
          className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-semibold shadow-sm hover:shadow transition"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
          </svg>
          Add Accommodation
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm mb-6 flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:w-80">
          <svg
            className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2"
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
            placeholder="Search accommodations..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm font-bold text-gray-950 placeholder:text-gray-400 bg-white focus:ring-4 focus:ring-blue-100 focus:border-blue-600 focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto">
          <span className="text-xs font-semibold text-gray-500 uppercase">Status:</span>
          {(["ALL", "AVAILABLE", "UNAVAILABLE"] as const).map((status) => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition ${
                filterStatus === status
                  ? "bg-gray-900 text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {status === "ALL" ? "All" : status === "AVAILABLE" ? "Available" : "Unavailable"}
            </button>
          ))}
        </div>
      </div>

      {/* Table Container */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Accommodation
                </th>
                <th className="px-6 py-3.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Capacity
                </th>
                <th className="px-6 py-3.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Rate / Person / Night
                </th>
                <th className="px-6 py-3.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3.5 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredAccommodations.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-gray-500">
                    <div className="flex flex-col items-center justify-center">
                      <svg
                        className="w-12 h-12 text-gray-300 mb-3"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="1.5"
                          d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                        />
                      </svg>
                      <p className="text-base font-medium text-gray-700">No accommodations found</p>
                      <p className="text-sm text-gray-500 mt-1">
                        {searchQuery ? "Try refining your search filter." : "Click Add Accommodation to create your first stay."}
                      </p>
                    </div>
                  </td>
                </tr>
              ) : (
                filteredAccommodations.map((acc) => {
                  const images = getCleanImages(acc.images);
                  const firstImage = images[0];
                  const amenities = getCleanAmenities(acc.amenities);

                  return (
                    <tr key={acc.id} className="hover:bg-gray-50/80 transition">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-4">
                          <div className="w-16 h-12 rounded-lg bg-gray-100 border border-gray-200 overflow-hidden flex-shrink-0 relative">
                            {firstImage ? (
                              <Image
                                src={firstImage}
                                alt={acc.name}
                                fill
                                sizes="64px"
                                className="object-cover"
                                unoptimized
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-gray-400 text-xs">
                                No img
                              </div>
                            )}
                          </div>
                          <div>
                            <div className="text-sm font-bold text-gray-900">{acc.name}</div>
                            <div className="text-xs text-gray-500 font-mono">/{acc.slug}</div>
                            <div className="flex flex-wrap gap-1 mt-1">
                              {amenities.slice(0, 3).map((amenity, i) => (
                                <span
                                  key={i}
                                  className="inline-block px-1.5 py-0.5 text-[10px] font-medium bg-gray-100 text-gray-600 rounded"
                                >
                                  {amenity}
                                </span>
                              ))}
                              {amenities.length > 3 && (
                                <span className="inline-block px-1.5 py-0.5 text-[10px] font-medium text-gray-400">
                                  +{amenities.length - 3} more
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      </td>

                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-blue-50 text-blue-700 font-medium text-xs">
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                              d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                            />
                          </svg>
                          Max {acc.maxGuests} Guests
                        </span>
                      </td>

                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-bold text-gray-900">₹{acc.pricePerNight}</div>
                        <div className="text-xs text-gray-400">per person / night</div>
                      </td>

                      <td className="px-6 py-4 whitespace-nowrap">
                        <button
                          onClick={() => handleToggleStatus(acc)}
                          title="Click to toggle availability"
                          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold cursor-pointer transition ${
                            acc.isAvailable
                              ? "bg-green-100 text-green-800 hover:bg-green-200"
                              : "bg-red-100 text-red-800 hover:bg-red-200"
                          }`}
                        >
                          <span
                            className={`w-2 h-2 rounded-full ${
                              acc.isAvailable ? "bg-green-500" : "bg-red-500"
                            }`}
                          />
                          {acc.isAvailable ? "Available" : "Unavailable"}
                        </button>
                      </td>

                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <div className="inline-flex items-center gap-2">
                          <button
                            onClick={() => openEditModal(acc)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-blue-200 bg-blue-50 text-blue-700 hover:bg-blue-100 font-semibold text-xs transition"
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
                            onClick={() => setDeletingItem(acc)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-red-200 bg-red-50 text-red-700 hover:bg-red-100 font-semibold text-xs transition"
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
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Accommodation Modal */}
      {(isAddModalOpen || editingItem) && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in-95 duration-150">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50 sticky top-0 z-10 backdrop-blur-sm">
              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  {editingItem ? `Edit: ${editingItem.name}` : "Add New Accommodation"}
                </h2>
                <p className="text-xs text-gray-500 mt-0.5">
                  {editingItem ? "Update room details, pricing, and images" : "Create a new stay type for your guests"}
                </p>
              </div>
              <button
                onClick={() => {
                  setIsAddModalOpen(false);
                  setEditingItem(null);
                }}
                className="text-gray-400 hover:text-gray-600 rounded-lg p-1.5 hover:bg-gray-100 transition"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveAccommodation} className="p-6 space-y-5">
              {error && (
                <div className="p-3 bg-red-50 border border-red-200 text-red-600 rounded-lg text-sm flex items-center gap-2">
                  <span>⚠</span>
                  <span>{error}</span>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-black text-gray-950 uppercase mb-1">
                    Stay Name *
                  </label>
                  <input
                    id="acc-name-input"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => handleNameChange(e.target.value, !editingItem)}
                    placeholder="e.g. Riverside Luxury Tent"
                    className="w-full px-3.5 py-2 border border-gray-300 rounded-lg text-sm font-bold text-gray-950 placeholder:text-gray-400 bg-white focus:ring-4 focus:ring-blue-100 focus:border-blue-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-black text-gray-950 uppercase mb-1">
                    URL Slug *
                  </label>
                  <input
                    id="acc-slug-input"
                    type="text"
                    required
                    value={formData.slug}
                    onChange={(e) => setFormData((prev) => ({ ...prev, slug: e.target.value }))}
                    placeholder="e.g. riverside-luxury-tent"
                    className="w-full px-3.5 py-2 border border-gray-300 rounded-lg text-sm font-mono font-bold text-gray-950 placeholder:text-gray-400 bg-white focus:ring-4 focus:ring-blue-100 focus:border-blue-600 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-black text-gray-950 uppercase mb-1">
                    Package Rate per Person / Night (₹) *
                  </label>
                  <input
                    id="acc-price-input"
                    type="number"
                    required
                    min="0"
                    step="1"
                    value={formData.pricePerNight}
                    onChange={(e) => setFormData((prev) => ({ ...prev, pricePerNight: e.target.value }))}
                    placeholder="1499"
                    className="w-full px-3.5 py-2 border border-gray-300 rounded-lg text-sm font-bold text-gray-950 placeholder:text-gray-400 bg-white focus:ring-4 focus:ring-blue-100 focus:border-blue-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-black text-gray-950 uppercase mb-1">
                    Max Guests Capacity *
                  </label>
                  <input
                    id="acc-guests-input"
                    type="number"
                    required
                    min="1"
                    max="50"
                    value={formData.maxGuests}
                    onChange={(e) => setFormData((prev) => ({ ...prev, maxGuests: e.target.value }))}
                    className="w-full px-3.5 py-2 border border-gray-300 rounded-lg text-sm font-bold text-gray-950 placeholder:text-gray-400 bg-white focus:ring-4 focus:ring-blue-100 focus:border-blue-600 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-black text-gray-950 uppercase mb-1">
                  Short Description
                </label>
                <textarea
                  id="acc-desc-input"
                  rows={3}
                  value={formData.shortDescription}
                  onChange={(e) => setFormData((prev) => ({ ...prev, shortDescription: e.target.value }))}
                  placeholder="Spacious canvas tent nestled right by the stream with private deck..."
                  className="w-full px-3.5 py-2 border border-gray-300 rounded-lg text-sm font-semibold text-gray-950 placeholder:text-gray-400 bg-white focus:ring-4 focus:ring-blue-100 focus:border-blue-600 focus:outline-none"
                />
              </div>

              {/* Amenities Selector */}
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1.5">
                  Amenities & Features
                </label>
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {COMMON_AMENITIES.map((amenity) => {
                    const isSelected = selectedAmenities.includes(amenity);
                    return (
                      <button
                        type="button"
                        key={amenity}
                        onClick={() => toggleAmenity(amenity)}
                        className={`px-2.5 py-1 rounded-md text-xs font-medium border transition ${
                          isSelected
                            ? "bg-blue-600 border-blue-600 text-white shadow-xs"
                            : "bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100"
                        }`}
                      >
                        {isSelected ? "✓ " : "+ "}
                        {amenity}
                      </button>
                    );
                  })}
                </div>

                <div className="flex gap-2">
                  <input
                    type="text"
                    value={customAmenity}
                    onChange={(e) => setCustomAmenity(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        handleAddCustomAmenity();
                      }
                    }}
                    placeholder="Add custom amenity (e.g. Star Gazing Telescope)"
                    className="flex-1 px-3 py-1.5 border border-gray-300 rounded-lg text-xs font-bold text-gray-950 placeholder:text-gray-400 bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleAddCustomAmenity}
                    className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-950 text-xs font-bold rounded-lg transition"
                  >
                    Add
                  </button>
                </div>
              </div>

              {/* Image URLs & Uploads */}
              <div>
                <MultiImageUploader
                  images={imageUrls}
                  onChange={setImageUrls}
                  label="Accommodation Photos (Multiple Files or URLs)"
                  helperText="Upload files from your device or paste multiple URLs (separated by newlines, commas, or spaces). The first image will be used as the primary card cover."
                />
              </div>

              {/* Availability Toggle */}
              <div className="flex items-center gap-3 pt-2">
                <input
                  type="checkbox"
                  id="modalIsAvailable"
                  checked={formData.isAvailable}
                  onChange={(e) => setFormData((prev) => ({ ...prev, isAvailable: e.target.checked }))}
                  className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500 cursor-pointer"
                />
                <label htmlFor="modalIsAvailable" className="text-sm font-semibold text-gray-800 cursor-pointer">
                  Available for Online Bookings
                </label>
              </div>

              {/* Actions */}
              <div className="pt-4 flex justify-end gap-3 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => {
                    setIsAddModalOpen(false);
                    setEditingItem(null);
                  }}
                  className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 text-sm font-medium hover:bg-gray-50 transition"
                >
                  Cancel
                </button>
                <button
                  id="acc-submit-btn"
                  type="submit"
                  disabled={saving}
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-semibold shadow-sm transition disabled:opacity-50 flex items-center gap-2"
                >
                  {saving && (
                    <svg className="animate-spin w-4 h-4 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                    </svg>
                  )}
                  {saving ? "Saving..." : editingItem ? "Update Accommodation" : "Create Accommodation"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deletingItem && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 animate-in fade-in zoom-in-95 duration-150">
            <div className="w-12 h-12 rounded-full bg-red-100 text-red-600 flex items-center justify-center mb-4">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                />
              </svg>
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-1">Delete Accommodation</h3>
            <p className="text-sm text-gray-600 mb-6">
              Are you sure you want to permanently delete{" "}
              <strong className="text-gray-900">{deletingItem.name}</strong>? This action cannot be
              undone.
            </p>
            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setDeletingItem(null)}
                className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 text-sm font-medium hover:bg-gray-50 transition"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDeleteAccommodation}
                disabled={deleting}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm font-semibold transition disabled:opacity-50 flex items-center gap-2"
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
