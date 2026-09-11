import React from 'react'
import './Sidebar.css'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { NavLink } from "react-router-dom";
import {
    faHouse,
    faBoxOpen,
    faPlus,
    faList,
    faCalendarCheck,
    faUsers,
    faChartColumn,
    faGear,
    faRightFromBracket
} from "@fortawesome/free-solid-svg-icons";
const Sidebar = () => {
    return (
        <div className="sidebar">

      <div className="sidebar-logo">
        🌍 <span>Tour Admin</span>
      </div>

      <div className="sidebar-links">

        <NavLink to="/" className="sidebar-link">
          <FontAwesomeIcon icon={faHouse} />
          <span>Dashboard</span>
        </NavLink>

        <NavLink to="/add" className="sidebar-link">
          <FontAwesomeIcon icon={faPlus} />
          <span>Add Package</span>
        </NavLink>

        <NavLink to="/list" className="sidebar-link">
          <FontAwesomeIcon icon={faBoxOpen} />
          <span>Manage Packages</span>
        </NavLink>

        <NavLink to="/bookings" className="sidebar-link">
          <FontAwesomeIcon icon={faCalendarCheck} />
          <span>Bookings</span>
        </NavLink>

        <NavLink to="/users" className="sidebar-link">
          <FontAwesomeIcon icon={faUsers} />
          <span>Users</span>
        </NavLink>

        <NavLink to="/settings" className="sidebar-link">
          <FontAwesomeIcon icon={faGear} />
          <span>Settings</span>
        </NavLink>

      </div>

      <div className="sidebar-bottom">
        <NavLink to="/logout" className="sidebar-link logout">
          <FontAwesomeIcon icon={faRightFromBracket} />
          <span>Logout</span>
        </NavLink>
      </div>

    </div>
    )
}

export default Sidebar