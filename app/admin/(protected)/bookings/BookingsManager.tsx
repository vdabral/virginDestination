"use client";

import { useState } from "react";

export interface BookingData {
  id: number;
  customerName: string;
  phone: string;
  email: string;
  checkIn: string | null;
  checkOut: string | null;
  visitDate: string | null;
  guestsAdults: number;
  guestsKids: number;
  accommodationId: number | null;
  accommodation?: {
    id: number;
    name: string;
    slug: string;
    pricePerNight: number;
  } | null;
  promoCode: string | null;
  subtotal: number;
  discount: number;
  total: number;
  status: string;
  paymentStatus: string;
  createdAt: string;
}

export default function BookingsManager({
  initialBookings,
}: {
  initialBookings: BookingData[];
}) {
  const [bookings, setBookings] = useState<BookingData[]>(initialBookings);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState<string>("ALL");
  const [filterPayment, setFilterPayment] = useState<string>("ALL");

  // Selected for View / Edit Modal
  const [selectedBooking, setSelectedBooking] = useState<BookingData | null>(null);
  const [editStatus, setEditStatus] = useState<string>("");
  const [editPaymentStatus, setEditPaymentStatus] = useState<string>("");
  const [updating, setUpdating] = useState(false);

  // Deleting booking
  const [deletingBooking, setDeletingBooking] = useState<BookingData | null>(null);
  const [deleting, setDeleting] = useState(false);

  // Toast
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" } | null>(null);

  const showToast = (message: string, type: "success" | "error" = "success") => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  const openViewModal = (booking: BookingData) => {
    setSelectedBooking(booking);
    setEditStatus(booking.status);
    setEditPaymentStatus(booking.paymentStatus);
  };

  const handleUpdateStatus = async (bookingId: number, newStatus: string, newPaymentStatus?: string) => {
    setUpdating(true);
    try {
      const payload: { status: string; paymentStatus?: string } = { status: newStatus };
      if (newPaymentStatus) payload.paymentStatus = newPaymentStatus;

      const res = await fetch(`/api/admin/bookings/${bookingId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const updated = await res.json();
      if (!res.ok) throw new Error(updated.error || "Failed to update booking");

      setBookings((prev) =>
        prev.map((b) => (b.id === bookingId ? { ...b, ...updated } : b))
      );
      if (selectedBooking && selectedBooking.id === bookingId) {
        setSelectedBooking((prev) => (prev ? { ...prev, ...updated } : null));
      }
      showToast(`Booking #${bookingId} updated successfully!`);
    } catch (err: unknown) {
      showToast(err instanceof Error ? err.message : "Update failed", "error");
    } finally {
      setUpdating(false);
    }
  };

  const handleDeleteBooking = async () => {
    if (!deletingBooking) return;
    setDeleting(true);

    try {
      const res = await fetch(`/api/admin/bookings/${deletingBooking.id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to delete booking");

      setBookings((prev) => prev.filter((b) => b.id !== deletingBooking.id));
      if (selectedBooking && selectedBooking.id === deletingBooking.id) {
        setSelectedBooking(null);
      }
      showToast(`Booking #${deletingBooking.id} deleted successfully!`);
      setDeletingBooking(null);
    } catch (err: unknown) {
      showToast(err instanceof Error ? err.message : "Failed to delete booking", "error");
    } finally {
      setDeleting(false);
    }
  };

  // Filter logic
  const filteredBookings = bookings.filter((b) => {
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      b.customerName.toLowerCase().includes(q) ||
      b.email.toLowerCase().includes(q) ||
      b.phone.toLowerCase().includes(q) ||
      (b.accommodation?.name || "").toLowerCase().includes(q) ||
      b.id.toString().includes(q);

    const matchesStatus = filterStatus === "ALL" || b.status === filterStatus;
    const matchesPayment = filterPayment === "ALL" || b.paymentStatus === filterPayment;

    return matchesSearch && matchesStatus && matchesPayment;
  });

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
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Customer Bookings</h1>
          <p className="text-sm text-gray-500 mt-1">
            Review guest reservations, update booking confirmations, and manage payments.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-3 py-1.5 rounded-lg bg-blue-50 text-blue-700 text-xs font-bold">
            Total Bookings: {bookings.length}
          </span>
        </div>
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
            placeholder="Search by customer, email, phone, ID..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm font-bold text-gray-950 placeholder:text-gray-400 bg-white focus:ring-4 focus:ring-blue-100 focus:border-blue-600 focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          {/* Status filter */}
          <div className="flex items-center gap-1.5">
            <span className="text-xs font-black text-gray-700 uppercase">Status:</span>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-3 py-1.5 border border-gray-300 rounded-lg text-xs font-bold text-gray-950 bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
            >
              <option value="ALL" className="text-gray-950">All Statuses</option>
              <option value="PENDING" className="text-gray-950">PENDING</option>
              <option value="CONFIRMED" className="text-gray-950">CONFIRMED</option>
              <option value="CANCELLED" className="text-gray-950">CANCELLED</option>
            </select>
          </div>

          {/* Payment filter */}
          <div className="flex items-center gap-1.5">
            <span className="text-xs font-black text-gray-700 uppercase">Payment:</span>
            <select
              value={filterPayment}
              onChange={(e) => setFilterPayment(e.target.value)}
              className="px-3 py-1.5 border border-gray-300 rounded-lg text-xs font-bold text-gray-950 bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
            >
              <option value="ALL" className="text-gray-950">All Payments</option>
              <option value="PAID" className="text-gray-950">PAID</option>
              <option value="UNPAID" className="text-gray-950">UNPAID</option>
              <option value="REFUNDED" className="text-gray-950">REFUNDED</option>
            </select>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Booking ID
                </th>
                <th className="px-6 py-3.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Customer
                </th>
                <th className="px-6 py-3.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Stay & Dates
                </th>
                <th className="px-6 py-3.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Total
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
              {filteredBookings.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-gray-500">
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
                          d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                        />
                      </svg>
                      <p className="text-base font-medium text-gray-700">No bookings found</p>
                      <p className="text-sm text-gray-500 mt-1">
                        {searchQuery ? "Try refining your search filter." : "No customer bookings have been placed yet."}
                      </p>
                    </div>
                  </td>
                </tr>
              ) : (
                filteredBookings.map((b) => (
                  <tr key={b.id} className="hover:bg-gray-50/80 transition">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-mono font-bold text-gray-900">
                      #{b.id}
                    </td>

                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-bold text-gray-900">{b.customerName}</div>
                      <div className="text-xs text-gray-500">{b.email}</div>
                      <div className="text-xs text-gray-400 font-mono mt-0.5">{b.phone}</div>
                    </td>

                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-semibold text-gray-800">
                        {b.accommodation?.name || "General Booking"}
                      </div>
                      <div className="text-xs text-gray-500">
                        {b.checkIn ? new Date(b.checkIn).toLocaleDateString() : "N/A"}
                        {b.checkOut ? ` → ${new Date(b.checkOut).toLocaleDateString()}` : ""}
                      </div>
                      <div className="text-[11px] text-gray-400 mt-0.5">
                        {b.guestsAdults} Adults{b.guestsKids > 0 ? `, ${b.guestsKids} Kids` : ""}
                      </div>
                    </td>

                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-bold text-gray-900">₹{b.total}</div>
                      <span
                        className={`inline-block px-1.5 py-0.5 rounded text-[10px] font-bold ${
                          b.paymentStatus === "PAID"
                            ? "bg-green-100 text-green-800"
                            : b.paymentStatus === "REFUNDED"
                            ? "bg-purple-100 text-purple-800"
                            : "bg-amber-100 text-amber-800"
                        }`}
                      >
                        {b.paymentStatus}
                      </span>
                    </td>

                    <td className="px-6 py-4 whitespace-nowrap">
                      <select
                        value={b.status}
                        onChange={(e) => handleUpdateStatus(b.id, e.target.value)}
                        className={`text-xs font-semibold rounded-full px-3 py-1 border-0 cursor-pointer focus:ring-2 focus:ring-blue-500 outline-none ${
                          b.status === "CONFIRMED"
                            ? "bg-green-100 text-green-800"
                            : b.status === "PENDING"
                            ? "bg-yellow-100 text-yellow-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        <option value="PENDING">PENDING</option>
                        <option value="CONFIRMED">CONFIRMED</option>
                        <option value="CANCELLED">CANCELLED</option>
                      </select>
                    </td>

                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <div className="inline-flex items-center gap-2">
                        <button
                          onClick={() => openViewModal(b)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-blue-200 bg-blue-50 text-blue-700 hover:bg-blue-100 font-semibold text-xs transition"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                              d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                            />
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                              d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                            />
                          </svg>
                          View / Edit
                        </button>
                        <button
                          onClick={() => setDeletingBooking(b)}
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

      {/* View & Edit Details Modal */}
      {selectedBooking && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-xl w-full max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in-95 duration-150">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50 sticky top-0 z-10 backdrop-blur-sm">
              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  Booking #{selectedBooking.id} Details
                </h2>
                <p className="text-xs text-gray-500 mt-0.5">
                  Placed on {new Date(selectedBooking.createdAt).toLocaleString()}
                </p>
              </div>
              <button
                onClick={() => setSelectedBooking(null)}
                className="text-gray-400 hover:text-gray-600 rounded-lg p-1.5 hover:bg-gray-100 transition"
              >
                ✕
              </button>
            </div>

            <div className="p-6 space-y-6 text-sm">
              {/* Customer Information */}
              <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
                <h3 className="font-bold text-gray-900 text-xs uppercase tracking-wider mb-3">
                  Customer Details
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <span className="text-xs text-gray-500 block">Name</span>
                    <span className="font-semibold text-gray-900">{selectedBooking.customerName}</span>
                  </div>
                  <div>
                    <span className="text-xs text-gray-500 block">Phone</span>
                    <a
                      href={`tel:${selectedBooking.phone}`}
                      className="font-semibold text-blue-600 hover:underline"
                    >
                      {selectedBooking.phone}
                    </a>
                  </div>
                  <div className="col-span-2">
                    <span className="text-xs text-gray-500 block">Email Address</span>
                    <a
                      href={`mailto:${selectedBooking.email}`}
                      className="font-semibold text-blue-600 hover:underline"
                    >
                      {selectedBooking.email}
                    </a>
                  </div>
                </div>
              </div>

              {/* Stay & Guests */}
              <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
                <h3 className="font-bold text-gray-900 text-xs uppercase tracking-wider mb-3">
                  Stay & Reservation Details
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <span className="text-xs text-gray-500 block">Accommodation</span>
                    <span className="font-semibold text-gray-900">
                      {selectedBooking.accommodation?.name || "Standard Stay"}
                    </span>
                  </div>
                  <div>
                    <span className="text-xs text-gray-500 block">Guests</span>
                    <span className="font-semibold text-gray-900">
                      {selectedBooking.guestsAdults} Adults, {selectedBooking.guestsKids} Kids
                    </span>
                  </div>
                  <div>
                    <span className="text-xs text-gray-500 block">Check-in</span>
                    <span className="font-semibold text-gray-900">
                      {selectedBooking.checkIn
                        ? new Date(selectedBooking.checkIn).toLocaleDateString()
                        : "N/A"}
                    </span>
                  </div>
                  <div>
                    <span className="text-xs text-gray-500 block">Check-out</span>
                    <span className="font-semibold text-gray-900">
                      {selectedBooking.checkOut
                        ? new Date(selectedBooking.checkOut).toLocaleDateString()
                        : "N/A"}
                    </span>
                  </div>
                </div>
              </div>

              {/* Billing Summary */}
              <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
                <h3 className="font-bold text-gray-900 text-xs uppercase tracking-wider mb-3">
                  Financial Breakdown
                </h3>
                <div className="space-y-1.5 text-xs">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Subtotal:</span>
                    <span className="font-medium text-gray-900">₹{selectedBooking.subtotal}</span>
                  </div>
                  {selectedBooking.promoCode && (
                    <div className="flex justify-between text-emerald-600">
                      <span>Promo Applied ({selectedBooking.promoCode}):</span>
                      <span>-₹{selectedBooking.discount}</span>
                    </div>
                  )}
                  <div className="flex justify-between font-bold text-sm text-gray-900 pt-2 border-t border-gray-200">
                    <span>Total Amount:</span>
                    <span className="text-base text-blue-600">₹{selectedBooking.total}</span>
                  </div>
                </div>
              </div>

              {/* Manage Status Dropdowns */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-black text-gray-950 uppercase mb-1">
                    Booking Status
                  </label>
                  <select
                    value={editStatus}
                    onChange={(e) => setEditStatus(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm font-bold text-gray-950 bg-white focus:ring-4 focus:ring-blue-100 focus:border-blue-600 focus:outline-none"
                  >
                    <option value="PENDING" className="text-gray-950 bg-white">PENDING</option>
                    <option value="CONFIRMED" className="text-gray-950 bg-white">CONFIRMED</option>
                    <option value="CANCELLED" className="text-gray-950 bg-white">CANCELLED</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-black text-gray-950 uppercase mb-1">
                    Payment Status
                  </label>
                  <select
                    value={editPaymentStatus}
                    onChange={(e) => setEditPaymentStatus(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm font-bold text-gray-950 bg-white focus:ring-4 focus:ring-blue-100 focus:border-blue-600 focus:outline-none"
                  >
                    <option value="UNPAID" className="text-gray-950 bg-white">UNPAID</option>
                    <option value="PAID" className="text-gray-950 bg-white">PAID</option>
                    <option value="FAILED" className="text-gray-950 bg-white">FAILED</option>
                    <option value="REFUNDED" className="text-gray-950 bg-white">REFUNDED</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="p-6 border-t border-gray-100 flex justify-between items-center bg-gray-50/50">
              <button
                type="button"
                onClick={() => {
                  setDeletingBooking(selectedBooking);
                }}
                className="text-red-600 hover:text-red-700 text-xs font-semibold"
              >
                Delete Booking
              </button>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedBooking(null)}
                  className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 text-xs font-medium hover:bg-gray-50"
                >
                  Close
                </button>
                <button
                  type="button"
                  disabled={updating}
                  onClick={() => handleUpdateStatus(selectedBooking.id, editStatus, editPaymentStatus)}
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold shadow-sm transition disabled:opacity-50"
                >
                  {updating ? "Saving..." : "Save Status Changes"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deletingBooking && (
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
            <h3 className="text-lg font-bold text-gray-900 mb-1">Delete Booking</h3>
            <p className="text-sm text-gray-600 mb-6">
              Are you sure you want to delete booking{" "}
              <strong className="text-gray-900">#{deletingBooking.id}</strong> for{" "}
              <strong className="text-gray-900">{deletingBooking.customerName}</strong>?
            </p>
            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setDeletingBooking(null)}
                className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 text-sm font-medium hover:bg-gray-50 transition"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDeleteBooking}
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
