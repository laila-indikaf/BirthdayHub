
import React from "react";
import { NavLink } from "react-router-dom";
import "./Sidebar.css";

function Sidebar() {
  const menuItems = [
    { name: "Dashboard", path: "/", icon: "📊" },
    { name: "Employees", path: "/employees", icon: "👥" },
    { name: "Add Employee", path: "/add-employee", icon: "➕" },
    { name: "Birthdays", path: "/birthdays", icon: "🎂" },
    { name: "Calendar", path: "/calendar", icon: "📅" },
    { name: "Settings", path: "/settings", icon: "⚙️" }
  ];

  return (
    <div className="sidebar">

      <div className="sidebar-logo">
        <div className="logo-icon">🎂</div>
        <h2>BirthdayHub</h2>
      </div>

      <p className="menu-heading">MAIN MENU</p>

      <ul className="sidebar-menu">
        {menuItems.map((item) => (
          <li key={item.path}>
            <NavLink
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                isActive ? "menu-link active" : "menu-link"
              }
            >
              <span className="menu-icon">{item.icon}</span>
              <span>{item.name}</span>
            </NavLink>
          </li>
        ))}
      </ul>

      <div className="sidebar-footer">
        <span>🎉</span>
        <p>Making every birthday special!</p>
      </div>

    </div>
  );
}

export default Sidebar;
