import { useEffect, useState } from "react";
import axios from "axios";
import { BACKEND_URL } from "../config";
import { toast } from "react-toastify";
import {
  MdSearch,
  MdPerson,
  MdChildCare,
  MdCalendarToday,
  MdPhone,
  MdEmail,
  MdFlightTakeoff,
  MdCurrencyRupee,
  MdFilterList,
} from "react-icons/md";

// ── Status config ─────────────────────────────────────────────────────────────
const STATUS_OPTIONS = ["Pending", "Confirmed", "Cancelled"];

const STATUS_BADGE = {
  Pending:   "bg-amber-100   text-amber-700   border border-amber-300",
  Confirmed: "bg-emerald-100 text-emerald-700  border border-emerald-300",
  Cancelled: "bg-red-100     text-red-600      border border-red-300",
};

const STATUS_SELECT = {
  Pending:   "bg-amber-50   text-amber-700   border-amber-300   focus:ring-amber-400",
  Confirmed: "bg-emerald-50 text-emerald-700  border-emerald-300 focus:ring-emerald-400",
  Cancelled: "bg-red-50     text-red-600      border-red-300     focus:ring-red-400",
};

const STATUS_DOT = {
  Pending:   "bg-amber-400",
  Confirmed: "bg-emerald-500",
  Cancelled: "bg-red-500",
};

// ── Summary card ─────────────────────────────────────────────────────────────
const SummaryCard = ({ label, value, dotClass }) => (
  <div className="bg-white border border-gray-100 rounded-2xl px-5 py-4 flex items-center gap-3 shadow-sm">
    <span className={`w-3 h-3 rounded-full shrink-0 ${dotClass}`} />
    <div>
      <p className="text-xs text-gray-400 font-medium">{label}</p>
      <p className="text-xl font-bold text-gray-800">{value}</p>
    </div>
  </div>
);

// ── Helpers ───────────────────────────────────────────────────────────────────
const fmt = (n) =>
  n !== undefined && n !== null
    ? `₹${Number(n).toLocaleString("en-IN")}`
    : "—";

const fmtDate = (d) =>
  d ? new Date(d).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }) : "—";

// ── Component ─────────────────────────────────────────────────────────────────
const Bookings = () => {
  const [bookings,  setBookings]  = useState([]);
  const [filtered,  setFiltered]  = useState([]);
  const [search,    setSearch]    = useState("");
  const [filterSt,  setFilterSt]  = useState("All");   // status filter
  const [loading,   setLoading]   = useState(true);
  const [error,     setError]     = useState("");
  const [saving,    setSaving]    = useState({});       // { id: bool }
  // local status map so badge updates instantly
  const [statuses,  setStatuses]  = useState({});

  // ── Fetch ─────────────────────────────────────────────────────────────────
  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await axios.get("http://localhost:5000/api/booking/allbookings");
        const list = Array.isArray(data)
          ? data
          : Array.isArray(data.data)
          ? data.data
          : data.bookings || [];
        setBookings(list);
        setFiltered(list);
        // seed status map from backend value
        const map = {};
        list.forEach((b) => { map[b._id] = b.status || "Pending"; });
        setStatuses(map);
      } catch {
        setError("Failed to load bookings. Check your network or backend.");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  // ── Filter + search ───────────────────────────────────────────────────────
  useEffect(() => {
    const q = search.toLowerCase();
    setFiltered(
      bookings.filter((b) => {
        const matchStatus =
          filterSt === "All" || (statuses[b._id] || b.status) === filterSt;
        const matchSearch =
          !q ||
          b.name?.toLowerCase().includes(q) ||
          b.email?.toLowerCase().includes(q) ||
          b.packageName?.toLowerCase().includes(q) ||
          b.packageId?.name?.toLowerCase().includes(q) ||
          b.phone_number?.toString().includes(q);
        return matchStatus && matchSearch;
      })
    );
  }, [search, filterSt, bookings, statuses]);

  // ── Update status ─────────────────────────────────────────────────────────
  const handleStatusChange = async (bookingId, status) => {
  setSaving((s) => ({ ...s, [bookingId]: true }));
  setStatuses((s) => ({ ...s, [bookingId]: status }));
  try {
    const response = await axios.post(`${BACKEND_URL}/api/booking/status`, {
      bookingId,
      status,
    });

    console.log("Response:", response.data); // 👈 check this in browser console

    if (response.data.success) {
      fetchBookings();
      alert("Status Updated Successfully");
    } else {
      console.log("Success false, message:", response.data.message);
      
    }
  } catch (err) {
    console.log("Error status:", err.response?.status);
    console.log("Error message:", err.response?.data);  // 👈 this shows the real error
    
  } finally {
    setSaving((s) => ({ ...s, [bookingId]: false }));
  }
};

  // ── Summary counts ────────────────────────────────────────────────────────
  const count = (st) =>
    bookings.filter((b) => (statuses[b._id] || b.status) === st).length;

  const totalRevenue = bookings
    .filter((b) => (statuses[b._id] || b.status) === "Confirmed")
    .reduce((sum, b) => sum + (b.totalAmount || 0), 0);

  // ── Render ────────────────────────────────────────────────────────────────
  return (
    <div className="space-y-5">

      {/* ── Page heading ── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-gray-800">All Bookings</h2>
          <p className="text-sm text-gray-400 mt-0.5">
            {bookings.length} total booking{bookings.length !== 1 ? "s" : ""}
          </p>
        </div>

        {/* Search */}
        <div className="relative w-full sm:w-80">
          <MdSearch
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            size={20}
          />
          <input
            type="text"
            placeholder="Search name, email, package, phone…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 text-sm
                       focus:outline-none focus:ring-2 focus:ring-indigo-400 bg-white shadow-sm"
          />
        </div>
      </div>

      {/* ── Summary cards ── */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <SummaryCard label="Total Bookings" value={bookings.length}  dotClass="bg-indigo-500" />
        <SummaryCard label="Pending"         value={count("Pending")}   dotClass="bg-amber-400" />
        <SummaryCard label="Confirmed"       value={count("Confirmed")} dotClass="bg-emerald-500" />
        <SummaryCard label="Confirmed Revenue" value={fmt(totalRevenue)} dotClass="bg-blue-500" />
      </div>

      {/* ── Status filter pills ── */}
      <div className="flex items-center gap-2 flex-wrap">
        <MdFilterList className="text-gray-400" size={18} />
        {["All", ...STATUS_OPTIONS].map((st) => (
          <button
            key={st}
            onClick={() => setFilterSt(st)}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold border transition-all ${
              filterSt === st
                ? "bg-indigo-600 text-white border-indigo-600 shadow"
                : "bg-white text-gray-500 border-gray-200 hover:border-indigo-300 hover:text-indigo-600"
            }`}
          >
            {st}
            {st !== "All" && (
              <span className="ml-1.5 opacity-70">({count(st)})</span>
            )}
          </button>
        ))}
      </div>

      {/* ── Error ── */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-600 text-sm rounded-xl px-4 py-3">
          {error}
        </div>
      )}

      {/* ── Table ── */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-indigo-50 text-indigo-700 text-left text-xs uppercase tracking-wide">
                <th className="px-5 py-4 font-semibold">#</th>
                <th className="px-5 py-4 font-semibold">Traveller</th>
                <th className="px-5 py-4 font-semibold">Package</th>
                <th className="px-5 py-4 font-semibold">Travel Date</th>
                <th className="px-5 py-4 font-semibold">Members</th>
                <th className="px-5 py-4 font-semibold">Total Amount</th>
                <th className="px-5 py-4 font-semibold">Booked On</th>
                <th className="px-5 py-4 font-semibold">Status</th>
              </tr>
            </thead>

            <tbody>
              {/* ── Skeleton ── */}
              {loading &&
                Array.from({ length: 6 }).map((_, i) => (
                  <tr key={i} className="border-t border-gray-100 animate-pulse">
                    {Array.from({ length: 8 }).map((_, j) => (
                      <td key={j} className="px-5 py-4">
                        <div className="h-4 bg-gray-100 rounded w-4/5" />
                      </td>
                    ))}
                  </tr>
                ))}

              {/* ── Empty ── */}
              {!loading && filtered.length === 0 && (
                <tr>
                  <td colSpan={8} className="text-center py-14 text-gray-400">
                    <MdFlightTakeoff size={36} className="mx-auto mb-2 opacity-30" />
                    No bookings match your search.
                  </td>
                </tr>
              )}

              {/* ── Rows ── */}
              {!loading &&
                filtered.map((b, idx) => {
                  const st      = statuses[b._id] || b.status || "Pending";
                  const isBusy  = !!saving[b._id];

                  return (
                    <tr
                      key={b._id}
                      className="border-t border-gray-100 hover:bg-gray-50 transition-colors"
                    >
                      {/* # */}
                      <td className="px-5 py-4 text-gray-400 font-medium">{idx + 1}</td>

                      {/* Traveller */}
                      <td className="px-5 py-4">
                        <div className="flex items-start gap-2.5">
                          {/* avatar */}
                          <div className="w-9 h-9 rounded-full bg-indigo-100 text-indigo-700 font-bold
                                          flex items-center justify-center uppercase text-sm shrink-0 mt-0.5">
                            {b.name?.[0] || "?"}
                          </div>
                          <div className="space-y-0.5">
                            <p className="font-semibold text-gray-800 leading-tight">{b.name || "—"}</p>
                            <p className="flex items-center gap-1 text-xs text-gray-400">
                              <MdEmail size={12} /> {b.email || "—"}
                            </p>
                            <p className="flex items-center gap-1 text-xs text-gray-400">
                              <MdPhone size={12} /> {b.phone_number || "—"}
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* Package */}
                      <td className="px-5 py-4">
                        <p className="font-medium text-gray-800 leading-tight">
                          {b.packageName || b.packageId?.name || "—"}
                        </p>
                        <p className="text-xs text-gray-400 mt-0.5">
                          {b.packageId?.duration || "—"}
                        </p>
                        <span className="inline-block mt-1 px-2 py-0.5 bg-blue-50 text-blue-600
                                         rounded-full text-xs font-semibold">
                          {b.packageId?.category || "—"}
                        </span>
                      </td>

                      {/* Travel date */}
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-1.5 text-gray-700">
                          <MdFlightTakeoff size={15} className="text-indigo-400 shrink-0" />
                          <span className="font-medium">{fmtDate(b.travelDate)}</span>
                        </div>
                      </td>

                      {/* Members */}
                      <td className="px-5 py-4">
                        <div className="space-y-1">
                          <div className="flex items-center gap-1.5 text-xs text-gray-600">
                            <MdPerson size={14} className="text-indigo-400" />
                            <span>Adults: <span className="font-semibold text-gray-800">{b.adults ?? 0}</span></span>
                          </div>
                          <div className="flex items-center gap-1.5 text-xs text-gray-600">
                            <MdChildCare size={14} className="text-pink-400" />
                            <span>Children: <span className="font-semibold text-gray-800">{b.children ?? 0}</span></span>
                          </div>
                        </div>
                      </td>

                      {/* Total amount */}
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-0.5 font-bold text-gray-800">
                          <MdCurrencyRupee size={15} className="text-gray-500" />
                          {b.totalAmount
                            ? Number(b.totalAmount).toLocaleString("en-IN")
                            : "—"}
                        </div>
                        <p className="text-xs text-gray-400 mt-0.5">
                          ₹{Number(b.packageId?.price || 0).toLocaleString("en-IN")} / person
                        </p>
                      </td>

                      {/* Booked on */}
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-1.5 text-gray-500 text-xs">
                          <MdCalendarToday size={13} />
                          {fmtDate(b.createdAt)}
                        </div>
                      </td>

                      {/* Status — select dropdown */}
                      <td className="px-5 py-4">
                        <div className="relative inline-flex items-center">
                          {/* coloured dot */}
                          <span
                            className={`absolute -top-1 -right-1 w-2 h-2 rounded-full border border-white z-10
                              ${STATUS_DOT[st] || "bg-gray-400"}`}
                          />

                          <select
                            value={st}
                            disabled={isBusy}
                            onChange={(e) => handleStatusChange(b._id, e.target.value)}
                            className={`
                              cursor-pointer appearance-none pl-3 pr-7 py-1.5 rounded-full
                              text-xs font-semibold border focus:outline-none focus:ring-2
                              transition-all duration-200 disabled:opacity-60 disabled:cursor-wait
                              ${STATUS_SELECT[st] || STATUS_SELECT.Pending}
                            `}
                          >
                            {STATUS_OPTIONS.map((opt) => (
                              <option key={opt} value={opt}>{opt}</option>
                            ))}
                          </select>

                          {/* chevron icon */}
                          <span className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[10px] opacity-60">
                            ▾
                          </span>
                        </div>

                        {/* Saving spinner text */}
                        {isBusy && (
                          <p className="text-xs text-gray-400 mt-1 animate-pulse">Saving…</p>
                        )}
                      </td>
                    </tr>
                  );
                })}
            </tbody>
          </table>
        </div>

        {/* Footer row count */}
        {!loading && filtered.length > 0 && (
          <div className="px-5 py-3 border-t border-gray-100 text-xs text-gray-400">
            Showing <span className="font-semibold text-gray-600">{filtered.length}</span> of{" "}
            <span className="font-semibold text-gray-600">{bookings.length}</span> bookings
          </div>
        )}
      </div>
    </div>
  );
};

export default Bookings;
