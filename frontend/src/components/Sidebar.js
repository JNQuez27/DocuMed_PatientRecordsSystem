import React from "react";

function Sidebar({ activePage, setActivePage }) {
  const menuItems = [
    { key: "dashboard", label: "Dashboard", icon: "fas fa-tachometer-alt" },
    { key: "patients", label: "Patient Records", icon: "fas fa-table" },
    { key: "add-record", label: "Add Records", icon: "fas fa-plus-circle" },
    { key: "add-user", label: "Add Users", icon: "fas fa-user-plus" },
    { key: "user-logs", label: "User Logs", icon: "fas fa-list" },
    { key: "findings", label: "Findings", icon: "fas fa-notes-medical" },
  ];

  return (
    <div
      className="d-flex flex-column"
      style={{ minHeight: "100vh", background: "linear-gradient(180deg, #2b6cb0, #2c5282)" }}
    >
      <ul className="navbar-nav sidebar sidebar-dark accordion flex-grow-1">
        {/* Brand */}
        <div className="sidebar-brand d-flex align-items-center justify-content-center text-white my-3">
          <div className="sidebar-brand-icon">
            <i className="fas fa-notes-medical"></i>
          </div>
          <div className="sidebar-brand-text mx-3">DOCUMED</div>
        </div>

        <hr className="sidebar-divider my-0" />

        {/* Menu Items */}
        {menuItems.map((item) => (
          <li key={item.key} className="nav-item">
            <button
              className={`nav-link btn btn-link text-start text-white ${
                activePage === item.key ? "fw-bold" : ""
              }`}
              style={{
                backgroundColor: activePage === item.key ? "rgba(255,255,255,0.1)" : "transparent",
                borderRadius: "5px",
              }}
              onClick={() => setActivePage(item.key)}
            >
              <i className={`${item.icon} me-2`}></i>
              {item.label}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Sidebar;