
import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import "./Navbar.css";

function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();

  const [showDropdown, setShowDropdown] = useState(false);

  const pageDetails = {
    "/": {
      title: "Dashboard",
      subtitle: "Welcome back! Here's what's happening today."
    },
    "/employees": {
      title: "Employees",
      subtitle: "Manage all your company employees."
    },
    "/add-employee": {
      title: "Add Employee",
      subtitle: "Add a new employee to your team."
    },
    "/birthdays": {
      
      title: "Birthdays",
      subtitle: "Celebrate your team's special days."
    },
    "/calendar": {
      title: "Calendar",
      subtitle: "View and manage upcoming birthdays."
    },
    "/settings": {
      title: "Settings",
      subtitle: "Manage your BirthdayHub preferences."
    }
  };

  const currentPage =
    pageDetails[location.pathname] || pageDetails["/"];

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminUser");
    setShowDropdown(false);
    navigate("/login");
  };

  return (
    <div className="navbar">

      {/* Left Section */}
      <div className="navbar-left">
        <h2>{currentPage.title}</h2>
        <p>{currentPage.subtitle}</p>
      </div>

      {/* Admin Profile Section */}
      <div className="admin">

        <div
          className="admin-profile"
          onClick={() => setShowDropdown(!showDropdown)}
        >

          <div className="admin-avatar">
            👤
          </div>

          <div className="admin-info">
            <span className="welcome-text">
              Welcome back,
            </span>

            <h4>
              Admin <span>👋</span>
            </h4>
          </div>

          <span className="dropdown-icon">
            {showDropdown ? "⌃" : "⌄"}
          </span>

        </div>

        {/* Dropdown Menu */}
        {showDropdown && (
          <div className="admin-dropdown">

            <div
              onClick={() => {
                navigate("/settings");
                setShowDropdown(false);
              }}
            >
              👤 My Profile
            </div>

            <div
              onClick={() => {
                navigate("/settings");
                setShowDropdown(false);
              }}
            >
              ⚙️ Settings
            </div>

            <div
              className="logout-option"
              onClick={handleLogout}
            >
              🚪 Logout
            </div>

          </div>
        )}

      </div>

    </div>
  );
}

export default Navbar;
