import { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  MdDashboard,
  MdPeople,
  MdAddBox,
  MdLibraryBooks,
  MdBook,
  MdMenu,
  MdClose,
} from "react-icons/md";
import { FaPlane } from "react-icons/fa";

const navItems = [
  { path: "/dashboard", label: "Dashboard", icon: <MdDashboard size={22} /> },
  { path: "/users", label: "Total Users", icon: <MdPeople size={22} /> },
  { path: "/add-package", label: "Add Package", icon: <MdAddBox size={22} /> },
  { path: "/all-packages", label: "All Packages", icon: <MdLibraryBooks size={22} /> },
  { path: "/bookings", label: "Bookings", icon: <MdBook size={22} /> },
];

const Sidebar = () => {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={`bg-gradient-to-b from-indigo-900 to-indigo-800 text-white flex flex-col transition-all duration-300 ease-in-out shadow-xl ${
        collapsed ? "w-16" : "w-64"
      }`}
    >
      {/* Logo Section */}
      <div className="flex items-center justify-between px-4 py-5 border-b border-indigo-700">
        {!collapsed && (
          <div className="flex items-center gap-2">
            <FaPlane size={22} className="text-yellow-400" />
            <span className="text-lg font-bold tracking-wide text-white">
              TourAdmin
            </span>
          </div>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-1.5 rounded-lg hover:bg-indigo-700 transition-colors"
        >
          {collapsed ? <MdMenu size={22} /> : <MdClose size={22} />}
        </button>
      </div>

      {/* Nav Links */}
      <nav className="flex flex-col gap-1 mt-4 px-2 flex-1">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 group ${
                isActive
                  ? "bg-indigo-600 text-white shadow-md"
                  : "text-indigo-200 hover:bg-indigo-700 hover:text-white"
              }`
            }
          >
            <span className="shrink-0">{item.icon}</span>
            {!collapsed && (
              <span className="text-sm font-medium whitespace-nowrap">
                {item.label}
              </span>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      {!collapsed && (
        <div className="px-4 py-4 border-t border-indigo-700">
          <p className="text-xs text-indigo-300 text-center">
            © 2026 TourAdmin Panel
          </p>
        </div>
      )}
    </aside>
  );
};

export default Sidebar;
