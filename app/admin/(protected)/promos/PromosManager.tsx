"use client";

import { useState } from "react";

export interface PromoData {
  id: number;
  code: string;
  title: string;
  description: string;
  discountType: string;
  discountValue: number;
  minBookingAmount: number | null;
  validFrom: string;
  validTo: string;
  isActive: boolean;
}

export default function PromosManager({
  initialPromos,
}: {
  initialPromos: PromoData[];
}) {
  const [promos, setPromos] = useState<PromoData[]>(initialPromos);
  const [searchQuery, setSearchQuery] = useState("");

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingPromo, setEditingPromo] = useState<PromoData | null>(null);
  const [deletingPromo, setDeletingPromo] = useState<PromoData | null>(null);

  const [formData, setFormData] = useState({
    code: "",
    title: "",
    description: "",
    discountType: "PERCENT",
    discountValue: "10",
    minBookingAmount: "1000",
    validFrom: new Date().toISOString().split("T")[0],
    validTo: "2030-12-31",
    isActive: true,
  });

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
      code: "",
      title: "",
      description: "",
      discountType: "PERCENT",
      discountValue: "10",
      minBookingAmount: "1000",
      validFrom: new Date().toISOString().split("T")[0],
      validTo: "2030-12-31",
      isActive: true,
    });
    setError("");
    setIsAddModalOpen(true);
  };

  const openEditModal = (promo: PromoData) => {
    setEditingPromo(promo);
    setFormData({
      code: promo.code,
      title: promo.title,
      description: promo.description || "",
      discountType: promo.discountType,
      discountValue: promo.discountValue.toString(),
      minBookingAmount: promo.minBookingAmount ? promo.minBookingAmount.toString() : "",
      validFrom: promo.validFrom.split("T")[0],
      validTo: promo.validTo.split("T")[0],
      isActive: promo.isActive,
    });
    setError("");
  };

  const handleSavePromo = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError("");

    try {
      const payload = {
        code: formData.code.trim().toUpperCase(),
        title: formData.title.trim(),
        description: formData.description.trim(),
        discountType: formData.discountType,
        discountValue: parseFloat(formData.discountValue),
        minBookingAmount: formData.minBookingAmount ? parseFloat(formData.minBookingAmount) : null,
        validFrom: formData.validFrom,
        validTo: formData.validTo,
        isActive: formData.isActive,
      };

      if (!payload.code || !payload.title || isNaN(payload.discountValue)) {
        throw new Error("Please fill in valid code, title, and discount value.");
      }

      if (editingPromo) {
        const res = await fetch(`/api/admin/promos/${editingPromo.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Failed to update promo");

        setPromos((prev) =>
          prev.map((p) =>
            p.id === editingPromo.id
              ? {
                  ...p,
                  ...data,
                  validFrom: new Date(data.validFrom).toISOString(),
                  validTo: new Date(data.validTo).toISOString(),
                }
              : p
          )
        );
        showToast(`Promo "${payload.code}" updated successfully!`);
        setEditingPromo(null);
      } else {
        const res = await fetch("/api/admin/promos", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Failed to create promo");

        setPromos((prev) => [
          {
            ...data,
            validFrom: new Date(data.validFrom).toISOString(),
            validTo: new Date(data.validTo).toISOString(),
          },
          ...prev,
        ]);
        showToast(`Promo "${payload.code}" created successfully!`);
        setIsAddModalOpen(false);
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setSaving(false);
    }
  };

  const handleDeletePromo = async () => {
    if (!deletingPromo) return;
    setDeleting(true);

    try {
      const res = await fetch(`/api/admin/promos/${deletingPromo.id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to delete promo");

      setPromos((prev) => prev.filter((p) => p.id !== deletingPromo.id));
      showToast(`Promo "${deletingPromo.code}" deleted successfully!`);
      setDeletingPromo(null);
    } catch (err: unknown) {
      showToast(err instanceof Error ? err.message : "Failed to delete promo", "error");
    } finally {
      setDeleting(false);
    }
  };

  const handleToggleActive = async (promo: PromoData) => {
    const updatedStatus = !promo.isActive;
    setPromos((prev) =>
      prev.map((p) => (p.id === promo.id ? { ...p, isActive: updatedStatus } : p))
    );

    try {
      const res = await fetch(`/api/admin/promos/${promo.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isActive: updatedStatus }),
      });
      if (!res.ok) throw new Error("Failed to update status");

      showToast(`Promo "${promo.code}" is now ${updatedStatus ? "Active" : "Disabled"}`);
    } catch {
      setPromos((prev) =>
        prev.map((p) => (p.id === promo.id ? { ...p, isActive: promo.isActive } : p))
      );
      showToast("Failed to toggle promo status", "error");
    }
  };

  const filteredPromos = promos.filter(
    (p) =>
      p.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div>
      {/* Toast */}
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

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Promo Codes & Discounts</h1>
          <p className="text-sm text-gray-500 mt-1">
            Create coupon codes, flat discounts, or percentage offers for your guests.
          </p>
        </div>
        <button
          id="add-promo-btn"
          onClick={openAddModal}
          className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-semibold shadow-sm hover:shadow transition"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
          </svg>
          Add Promo Code
        </button>
      </div>

      {/* Search */}
      <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm mb-6 flex items-center justify-between">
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
            placeholder="Search promo codes..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm font-bold text-gray-950 placeholder:text-gray-400 bg-white focus:ring-4 focus:ring-blue-100 focus:border-blue-600 focus:outline-none"
          />
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Promo Code
                </th>
                <th className="px-6 py-3.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Discount
                </th>
                <th className="px-6 py-3.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Min Amount
                </th>
                <th className="px-6 py-3.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Validity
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
              {filteredPromos.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-gray-500">
                    <p className="text-base font-medium text-gray-700">No promo codes found</p>
                  </td>
                </tr>
              ) : (
                filteredPromos.map((promo) => (
                  <tr key={promo.id} className="hover:bg-gray-50/80 transition">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-sm font-bold bg-amber-50 text-amber-800 border border-amber-200 px-2.5 py-1 rounded-md">
                          {promo.code}
                        </span>
                      </div>
                      <div className="text-xs font-medium text-gray-700 mt-1">{promo.title}</div>
                    </td>

                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="font-bold text-gray-900 text-sm">
                        {promo.discountType === "PERCENT"
                          ? `${promo.discountValue}% OFF`
                          : `₹${promo.discountValue} FLAT`}
                      </span>
                    </td>

                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                      {promo.minBookingAmount ? `₹${promo.minBookingAmount}` : "No min"}
                    </td>

                    <td className="px-6 py-4 whitespace-nowrap text-xs text-gray-500">
                      {new Date(promo.validFrom).toLocaleDateString()} →{" "}
                      {new Date(promo.validTo).toLocaleDateString()}
                    </td>

                    <td className="px-6 py-4 whitespace-nowrap">
                      <button
                        onClick={() => handleToggleActive(promo)}
                        title="Click to toggle active state"
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold cursor-pointer transition ${
                          promo.isActive
                            ? "bg-green-100 text-green-800 hover:bg-green-200"
                            : "bg-red-100 text-red-800 hover:bg-red-200"
                        }`}
                      >
                        <span
                          className={`w-2 h-2 rounded-full ${
                            promo.isActive ? "bg-green-500" : "bg-red-500"
                          }`}
                        />
                        {promo.isActive ? "Active" : "Disabled"}
                      </button>
                    </td>

                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <div className="inline-flex items-center gap-2">
                        <button
                          onClick={() => openEditModal(promo)}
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
                          onClick={() => setDeletingPromo(promo)}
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
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Promo Modal */}
      {(isAddModalOpen || editingPromo) && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in-95 duration-150">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50 sticky top-0 z-10 backdrop-blur-sm">
              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  {editingPromo ? `Edit Promo: ${editingPromo.code}` : "Add New Promo Code"}
                </h2>
                <p className="text-xs text-gray-500 mt-0.5">
                  Configure discount rule and promo parameters
                </p>
              </div>
              <button
                onClick={() => {
                  setIsAddModalOpen(false);
                  setEditingPromo(null);
                }}
                className="text-gray-400 hover:text-gray-600 rounded-lg p-1.5 hover:bg-gray-100 transition"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSavePromo} className="p-6 space-y-4">
              {error && (
                <div className="p-3 bg-red-50 border border-red-200 text-red-600 rounded-lg text-sm flex items-center gap-2">
                  <span>⚠</span>
                  <span>{error}</span>
                </div>
              )}

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-black text-gray-950 uppercase mb-1">
                    Coupon Code *
                  </label>
                  <input
                    id="promo-code-input"
                    type="text"
                    required
                    value={formData.code}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, code: e.target.value.toUpperCase() }))
                    }
                    placeholder="e.g. SUMMER25"
                    className="w-full px-3.5 py-2 border border-gray-300 rounded-lg text-sm font-mono font-bold uppercase text-gray-950 placeholder:text-gray-400 bg-white focus:ring-4 focus:ring-blue-100 focus:border-blue-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-black text-gray-950 uppercase mb-1">
                    Promo Title *
                  </label>
                  <input
                    id="promo-title-input"
                    type="text"
                    required
                    value={formData.title}
                    onChange={(e) => setFormData((prev) => ({ ...prev, title: e.target.value }))}
                    placeholder="e.g. 25% Summer Special"
                    className="w-full px-3.5 py-2 border border-gray-300 rounded-lg text-sm font-bold text-gray-950 placeholder:text-gray-400 bg-white focus:ring-4 focus:ring-blue-100 focus:border-blue-600 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-black text-gray-950 uppercase mb-1">
                  Description
                </label>
                <textarea
                  id="promo-desc-input"
                  rows={2}
                  value={formData.description}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, description: e.target.value }))
                  }
                  placeholder="Get 25% off on your luxury riverside camping booking."
                  className="w-full px-3.5 py-2 border border-gray-300 rounded-lg text-sm font-semibold text-gray-950 placeholder:text-gray-400 bg-white focus:ring-4 focus:ring-blue-100 focus:border-blue-600 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-black text-gray-950 uppercase mb-1">
                    Discount Type *
                  </label>
                  <select
                    id="promo-type-select"
                    value={formData.discountType}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, discountType: e.target.value }))
                    }
                    className="w-full px-3.5 py-2 border border-gray-300 rounded-lg text-sm font-bold text-gray-950 bg-white focus:ring-4 focus:ring-blue-100 focus:border-blue-600 focus:outline-none"
                  >
                    <option value="PERCENT" className="text-gray-950 bg-white">PERCENTAGE (%)</option>
                    <option value="FLAT" className="text-gray-950 bg-white">FLAT AMOUNT (₹)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-black text-gray-950 uppercase mb-1">
                    Discount Value *
                  </label>
                  <input
                    id="promo-val-input"
                    type="number"
                    required
                    min="1"
                    step="0.01"
                    value={formData.discountValue}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, discountValue: e.target.value }))
                    }
                    placeholder="10"
                    className="w-full px-3.5 py-2 border border-gray-300 rounded-lg text-sm font-bold text-gray-950 placeholder:text-gray-400 bg-white focus:ring-4 focus:ring-blue-100 focus:border-blue-600 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-black text-gray-950 uppercase mb-1">
                  Min Booking Amount (₹) (Optional)
                </label>
                <input
                  id="promo-min-input"
                  type="number"
                  min="0"
                  value={formData.minBookingAmount}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, minBookingAmount: e.target.value }))
                  }
                  placeholder="e.g. 1500"
                  className="w-full px-3.5 py-2 border border-gray-300 rounded-lg text-sm font-bold text-gray-950 placeholder:text-gray-400 bg-white focus:ring-4 focus:ring-blue-100 focus:border-blue-600 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-black text-gray-950 uppercase mb-1">
                    Valid From *
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.validFrom}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, validFrom: e.target.value }))
                    }
                    className="w-full px-3.5 py-2 border border-gray-300 rounded-lg text-sm font-bold text-gray-950 bg-white focus:ring-4 focus:ring-blue-100 focus:border-blue-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-black text-gray-950 uppercase mb-1">
                    Valid To *
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.validTo}
                    onChange={(e) => setFormData((prev) => ({ ...prev, validTo: e.target.value }))}
                    className="w-full px-3.5 py-2 border border-gray-300 rounded-lg text-sm font-bold text-gray-950 bg-white focus:ring-4 focus:ring-blue-100 focus:border-blue-600 focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <input
                  type="checkbox"
                  id="promoIsActive"
                  checked={formData.isActive}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, isActive: e.target.checked }))
                  }
                  className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500 cursor-pointer"
                />
                <label htmlFor="promoIsActive" className="text-sm font-semibold text-gray-800 cursor-pointer">
                  Active (Ready for checkout use)
                </label>
              </div>

              <div className="pt-4 flex justify-end gap-3 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => {
                    setIsAddModalOpen(false);
                    setEditingPromo(null);
                  }}
                  className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 text-sm font-medium hover:bg-gray-50 transition"
                >
                  Cancel
                </button>
                <button
                  id="promo-submit-btn"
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
                  {saving ? "Saving..." : editingPromo ? "Update Promo" : "Create Promo"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deletingPromo && (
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
            <h3 className="text-lg font-bold text-gray-900 mb-1">Delete Promo Code</h3>
            <p className="text-sm text-gray-600 mb-6">
              Are you sure you want to delete promo code{" "}
              <strong className="text-gray-900 font-mono">{deletingPromo.code}</strong>?
            </p>
            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setDeletingPromo(null)}
                className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 text-sm font-medium hover:bg-gray-50 transition"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDeletePromo}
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
