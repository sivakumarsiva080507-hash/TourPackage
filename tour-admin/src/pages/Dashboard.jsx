import { useEffect, useState } from "react";
import axios from "axios";
import { BACKEND_URL } from "../config";
import {
  MdPeople,
  MdBook,
  MdLibraryBooks,
  MdAttachMoney,
} from "react-icons/md";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts";

const StatCard = ({ icon, label, value, color, bg }) => (
  <div className="bg-white rounded-2xl shadow-sm p-6 flex items-center gap-5 border border-gray-100">
    <div className={`${bg} p-4 rounded-xl`}>
      <span className={color}>{icon}</span>
    </div>
    <div>
      <p className="text-sm text-gray-500 font-medium">{label}</p>
      <p className="text-2xl font-bold text-gray-800 mt-0.5">
        {value ?? <span className="text-gray-300 animate-pulse">...</span>}
      </p>
    </div>
  </div>
);

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const response= await axios.get(`${BACKEND_URL}/api/dashboard`);
        if(response.data.success)
        setStats(response.data.data);
      } catch (err) {
        setError("Failed to load dashboard data.");
      } finally {
        setLoading(false);
      }
    };
    fetchDashboard();
  }, []);

  // Build chart data from stats if available
  const chartData = stats
    ? [
        { name: "Users", value: stats.totalUsers || 0 },
        { name: "Packages", value: stats.totalPackages || 0 },
        { name: "Bookings", value: stats.totalBooking || 0 },
      ]
    : [];

  return (
    <div className="space-y-6">
      {error && (
        <div className="bg-red-50 text-red-600 border border-red-200 rounded-xl px-4 py-3 text-sm">
          {error}
        </div>
      )}

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard
          icon={<MdPeople size={26} />}
          label="Total Users"
          value={loading ? null : stats?.totalUsers}
          color="text-indigo-600"
          bg="bg-indigo-50"
        />
        <StatCard
          icon={<MdLibraryBooks size={26} />}
          label="Total Packages"
          value={loading ? null : stats?.totalPackages}
          color="text-emerald-600"
          bg="bg-emerald-50"
        />
        <StatCard
          icon={<MdBook size={26} />}
          label="Total Bookings"
          value={loading ? null : stats?.totalBooking}
          color="text-yellow-600"
          bg="bg-yellow-50"
        />
        <StatCard
          icon={<MdAttachMoney size={26} />}
          label="Total Revenue"
          value={
            loading
              ? null
              : stats?.totalRevenue
              ? `₹${stats.totalRevenue.toLocaleString("en-IN")}`
              : "N/A"
          }
          color="text-rose-600"
          bg="bg-rose-50"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Bar Chart */}
        <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100">
          <h2 className="text-base font-semibold text-gray-700 mb-4">
            Overview
          </h2>
          {loading ? (
            <div className="h-52 flex items-center justify-center text-gray-400 text-sm">
              Loading chart...
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={chartData} barSize={40}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="value" fill="#6366f1" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>

        {/* Line Chart */}
        <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100">
          <h2 className="text-base font-semibold text-gray-700 mb-4">
            Stats Trend
          </h2>
          {loading ? (
            <div className="h-52 flex items-center justify-center text-gray-400 text-sm">
              Loading chart...
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="#6366f1"
                  strokeWidth={2}
                  dot={{ r: 5 }}
                />
              </LineChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>

      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-indigo-600 to-indigo-500 rounded-2xl p-6 text-white flex items-center justify-between shadow-md">
        <div>
          <h2 className="text-lg font-bold">Welcome back, Admin 👋</h2>
          <p className="text-indigo-100 text-sm mt-1">
            Here's what's happening with your tour packages today.
          </p>
        </div>
        <div className="text-5xl opacity-20 select-none">✈️</div>
      </div>
    </div>
  );
};

export default Dashboard;
