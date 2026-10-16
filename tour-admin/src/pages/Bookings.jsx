import { useEffect, useState } from "react";
import axios from "axios";
import { BACKEND_URL } from "../config";
import { MdSearch, MdCalendarToday } from "react-icons/md";

const statusColor = (status) => {
  switch (status?.toLowerCase()) {
    case "confirmed":
      return "bg-green-100 text-green-700";
    case "cancelled":
      return "bg-red-100 text-red-600";
    case "pending":
      return "bg-yellow-100 text-yellow-700";
    default:
      return "bg-gray-100 text-gray-600";
  }
};

const Bookings = () => {
  const [bookings, setBookings] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const response = await axios.get(
          `${BACKEND_URL}/api/booking/allbookings`
        );
        console.log("Full API response:", response.data);
        console.log("Bookings data:", response.data.data);

        if (response.data.success && Array.isArray(response.data.data)) {
          setBookings(response.data.data);
          setFiltered(response.data.data);
        } else {
          setError("Invalid booking response format.");
        }
      } catch {
        setError("Failed to fetch bookings.");
      } finally {
        setLoading(false);
      }
    };
    fetchBookings();
  }, []);

  useEffect(() => {
    const q = search.toLowerCase().trim();

    setFiltered(
      bookings.filter(
        (b) =>
          b.name?.toLowerCase().includes(q) ||
          b.email?.toLowerCase().includes(q) ||
          b.packageName?.toLowerCase().includes(q)
      )
    );
  }, [search, bookings]);
  console.log("Bookings count:", bookings.length);
  console.log("Filtered count:", filtered.length);
  console.log("First booking:", bookings[0]);

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-gray-800">All Bookings</h2>
          <p className="text-sm text-gray-400">
            Total:{" "}
            <span className="font-semibold text-indigo-600">
              {bookings.length}
            </span>{" "}
            bookings
          </p>
        </div>
        <div className="relative w-full sm:w-72">
          <MdSearch
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            size={20}
          />
          <input
            type="text"
            placeholder="Search by user or package..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 bg-white shadow-sm"
          />
        </div>
      </div>

      {/* Error */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-600 text-sm rounded-xl px-4 py-3">
          {error}
        </div>
      )}

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-indigo-50 text-indigo-700 text-left">
                <th className="px-5 py-4 font-semibold">#</th>
                <th className="px-5 py-4 font-semibold">User</th>
                <th className="px-5 py-4 font-semibold">Email</th>
                <th className="px-5 py-4 font-semibold">Package</th>
                <th className="px-5 py-4 font-semibold">Category</th>
                <th className="px-5 py-4 font-semibold">Price</th>
                <th className="px-5 py-4 font-semibold">Duration</th>
                <th className="px-5 py-4 font-semibold">Status</th>
                <th className="px-5 py-4 font-semibold">Date</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <tr key={i} className="border-t border-gray-100 animate-pulse">
                    {Array.from({ length: 9 }).map((_, j) => (
                      <td key={j} className="px-5 py-4">
                        <div className="h-4 bg-gray-100 rounded w-3/4" />
                      </td>
                    ))}
                  </tr>
                ))
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={9} className="text-center py-10 text-gray-400">
                    No bookings found.
                  </td>
                </tr>
              ) : (
                filtered.map((booking, index) => (
                  <tr
                    key={booking._id}
                    className="border-t border-gray-100 hover:bg-gray-50 transition-colors"
                  >
                    {/* Number */}
                    <td className="px-5 py-4 text-gray-500">
                      {index + 1}
                    </td>

                    {/* User Name */}
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-700 font-bold flex items-center justify-center uppercase text-xs shrink-0">
                          {booking.name?.[0] || "?"}
                        </div>
                        <span className="font-medium text-gray-800">
                          {booking.name || "—"}
                        </span>
                      </div>
                    </td>

                    {/* Email */}
                    <td className="px-5 py-4 text-gray-500">
                      {booking.email || "—"}
                    </td>

                    {/* Package Name */}
                    <td className="px-5 py-4 font-medium text-gray-800">
                      {booking.packageName || "—"}
                    </td>

                    {/* Category */}
                    <td className="px-5 py-4">
                      <span className="px-2.5 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-semibold">
                        {booking.category || "—"}
                      </span>
                    </td>

                    {/* Price */}
                    <td className="px-5 py-4 font-semibold text-gray-700">
                      {booking.price != null
                        ? `₹${Number(booking.price).toLocaleString("en-IN")}`
                        : "—"}
                    </td>

                    {/* Duration */}
                    <td className="px-5 py-4 text-gray-500">
                      {booking.duration || "—"}
                    </td>

                    {/* Status */}
                    <td className="px-5 py-4">
                      <span
                        className={`px-2.5 py-1 rounded-full text-xs font-semibold ${statusColor(
                          booking.status
                        )}`}
                      >
                        {booking.status || "Pending"}
                      </span>
                    </td>

                    {/* Booking Date */}
                    <td className="px-5 py-4 text-gray-400">
                      <div className="flex items-center gap-1.5">
                        <MdCalendarToday size={14} />
                        {booking.createdAt
                          ? new Date(booking.createdAt).toLocaleDateString("en-IN")
                          : "—"}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Bookings;
