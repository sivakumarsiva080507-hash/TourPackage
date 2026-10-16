import { MdNotifications, MdSettings, MdAdminPanelSettings } from "react-icons/md";
import { useLocation } from "react-router-dom";

const pageTitles = {
  "/dashboard": "Dashboard",
  "/": "Dashboard",
  "/users": "Total Users",
  "/add-package": "Add Package",
  "/all-packages": "All Packages",
  "/bookings": "Bookings",
};

const Navbar = () => {
  const location = useLocation();
  const title = pageTitles[location.pathname] || "Admin Panel";

  return (
    <header className="bg-white shadow-sm px-6 py-4 flex items-center justify-between z-10">
      {/* Page Title */}
      <div>
        <h1 className="text-xl font-bold text-gray-800">{title}</h1>
        <p className="text-xs text-gray-400 mt-0.5">
          {new Date().toLocaleDateString("en-IN", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </p>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-4">
        {/* Notification Bell */}
        <button className="relative p-2 rounded-full hover:bg-gray-100 transition-colors text-gray-600">
          <MdNotifications size={22} />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>

        {/* Settings */}
        <button className="p-2 rounded-full hover:bg-gray-100 transition-colors text-gray-600">
          <MdSettings size={22} />
        </button>

        {/* Admin Avatar */}
        <div className="flex items-center gap-2 pl-3 border-l border-gray-200">
          <div className="w-9 h-9 rounded-full bg-indigo-600 flex items-center justify-center text-white">
            <MdAdminPanelSettings size={20} />
          </div>
          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-gray-800 leading-tight">
              Admin
            </p>
            <p className="text-xs text-gray-400 leading-tight">
              admin@tourpackage.com
            </p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
