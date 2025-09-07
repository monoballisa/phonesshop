import React from "react";
import { NavLink } from "react-router-dom";
import {
  FaHome,
  FaUsers,
  FaUserShield,
  FaCog,
  FaUser,
  FaSignInAlt,
} from "react-icons/fa";

export default function Sidebar() {
  const links = [
    { to: "/", label: "Home", icon: <FaHome /> },
    { to: "/login", label: "Login", icon: <FaSignInAlt /> },
    { to: "/admin/dashboard", label: "Admin Dashboard", icon: <FaHome /> },
    { to: "/admin/profile", label: "Admin Profile", icon: <FaUser /> },
    { to: "/admin/users", label: "Admin Users", icon: <FaUsers /> },
    { to: "/superadmin/dashboard", label: "SuperAdmin Dashboard", icon: <FaUserShield /> },
    { to: "/superadmin/settings", label: "SuperAdmin Settings", icon: <FaCog /> },
  ];
  

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">Dashboard</div>
      <nav className="sidebar-nav">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            <span className="icon">{link.icon}</span>
            <span className="label">{link.label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
