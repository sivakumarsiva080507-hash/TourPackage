import { useState } from "react";
import { NavLink } from "react-router-dom";
import "./Sidebar.css";

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const closeMobile = () => setMobileOpen(false);

  return (
    <>
      {/* Mobile Overlay */}
      <div
        className={`sidebar-overlay ${mobileOpen ? "active" : ""}`}
        onClick={closeMobile}
      />

      {/* Mobile Toggle Button */}
      <button
        className="mobile-toggle"
        onClick={() => setMobileOpen((prev) => !prev)}
        aria-label="Toggle sidebar"
      >
        <i className={`fa-solid ${mobileOpen ? "fa-xmark" : "fa-bars"}`}></i>
      </button>

      {/* Sidebar */}
      <aside className={`sidebar ${collapsed ? "collapsed" : ""} ${mobileOpen ? "mobile-open" : ""}`}>

        {/* Header */}
        <div className="sidebar-header">
          <div className="sidebar-logo">
            <div className="logo-icon">
              <i className="fa-solid fa-bolt"></i>
            </div>
            <span className="logo-text">NexPanel</span>
          </div>
          <button
            className="collapse-btn"
            onClick={() => setCollapsed((prev) => !prev)}
            aria-label="Collapse sidebar"
          >
            <i className={`fa-solid fa-chevron-${collapsed ? "right" : "left"}`}></i>
          </button>
        </div>

        {/* User Card */}
        <div className="user-card">
          <div className="user-avatar">
            <img
              src="https://api.dicebear.com/9.x/avataaars/svg?seed=Felix&backgroundColor=b6e3f4"
              alt="User Avatar"
            />
            <span className="user-status"></span>
          </div>
          <div className="user-info">
            <p className="user-name">Alex Johnson</p>
            <p className="user-role">Admin</p>
          </div>
        </div>

        {/* ── Main Menu ── */}
        <p className="section-label">Main Menu</p>
        <nav className="sidebar-nav">

          <NavLink to="/" className={({ isActive }) => `nav-link${isActive ? " active" : ""}`} onClick={closeMobile} title={collapsed ? "Home" : ""}>
            <span className="nav-icon"><i className="fa-solid fa-house"></i></span>
            <span className="nav-label">Home</span>
            <span className="active-pill" />
          </NavLink>

          <NavLink to="/list" className={({ isActive }) => `nav-link${isActive ? " active" : ""}`} onClick={closeMobile} title={collapsed ? "Products" : ""}>
            <span className="nav-icon"><i className="fa-solid fa-cube"></i></span>
            <span className="nav-label">Packages</span>
            <span className="active-pill" />
          </NavLink>

          <NavLink to="/bookings" className={({ isActive }) => `nav-link${isActive ? " active" : ""}`} onClick={closeMobile} title={collapsed ? "Orders" : ""}>
            <span className="nav-icon"><i className="fa-solid fa-clipboard-list"></i></span>
            <span className="nav-label">Bookings</span>
            <span className="active-pill" />
          </NavLink>

          <NavLink to="/analytics" className={({ isActive }) => `nav-link${isActive ? " active" : ""}`} onClick={closeMobile} title={collapsed ? "Analytics" : ""}>
            <span className="nav-icon"><i className="fa-solid fa-chart-line"></i></span>
            <span className="nav-label">Analytics</span>
            <span className="active-pill" />
          </NavLink>

          <NavLink to="/notifications" className={({ isActive }) => `nav-link${isActive ? " active" : ""}`} onClick={closeMobile} title={collapsed ? "Notifications" : ""}>
            <span className="nav-icon"><i className="fa-solid fa-bell"></i></span>
            <span className="nav-label">Notifications</span>
            <span className="nav-badge">4</span>
            <span className="active-pill" />
          </NavLink>

          <NavLink to="/users" className={({ isActive }) => `nav-link${isActive ? " active" : ""}`} onClick={closeMobile} title={collapsed ? "Profile" : ""}>
            <span className="nav-icon"><i className="fa-solid fa-user"></i></span>
            <span className="nav-label">Users</span>
            <span className="active-pill" />
          </NavLink>

        </nav>

        <div className="sidebar-divider" />

        {/* ── Account ── */}
        <p className="section-label">Account</p>
        <nav className="sidebar-nav bottom-nav">

          <NavLink to="/settings" className={({ isActive }) => `nav-link${isActive ? " active" : ""}`} onClick={closeMobile} title={collapsed ? "Settings" : ""}>
            <span className="nav-icon"><i className="fa-solid fa-gear"></i></span>
            <span className="nav-label">Settings</span>
            <span className="active-pill" />
          </NavLink>

          

        </nav>

        {/* Footer */}
        <div className="sidebar-footer">
          <p className="footer-text">v2.4.1 · NexPanel Pro</p>
        </div>

      </aside>
    </>
  );
}