import React, { useState } from "react";
import { Dropdown } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

function Topbar({ notifications = [] }) {
  const [showNotifications, setShowNotifications] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    sessionStorage.clear();
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand navbar-light bg-white topbar mb-4 shadow sticky-top">
      <div className="container-fluid">
        <span className="navbar-brand text-primary fw-bold">
          <i className="fas fa-hospital-alt mr-2"></i>
          DocuMed - Patient Records System
        </span>
        
        {/* Topbar Navbar */}
        <ul className="navbar-nav ml-auto">
          {/* Notification Dropdown */}
          <li className="nav-item dropdown no-arrow mx-1">
            <Dropdown align="end">
              <Dropdown.Toggle 
                variant="link" 
                className="nav-link text-dark" 
                id="alertsDropdown"
                style={{ textDecoration: 'none', position: 'relative' }}
              >
                <i className="fas fa-bell fa-fw"></i>
                {notifications.length > 0 && (
                  <span className="badge badge-danger badge-counter" style={{
                    position: 'absolute',
                    top: '25px',
                    right: '0',
                    fontSize: '0.65rem',
                    padding: '0.25rem 0.4rem'
                  }}>
                    {notifications.length}
                  </span>
                )}
              </Dropdown.Toggle>

              <Dropdown.Menu className="shadow" style={{ width: '350px', maxHeight: '400px', overflowY: 'auto' }}>
                <Dropdown.Header className="bg-primary text-white">
                  <strong>Notifications Center</strong>
                </Dropdown.Header>
                <Dropdown.Divider className="m-0" />
                
                {notifications.length > 0 ? (
                  notifications.map((notif, index) => (
                    <React.Fragment key={notif.id || index}>
                      <Dropdown.Item className="d-flex align-items-center">
                        <div className="mr-3">
                          <div className="icon-circle bg-info">
                            <i className="fas fa-file-alt text-white" style={{ fontSize: '0.8rem' }}></i>
                          </div>
                        </div>
                        <div>
                          <div className="small text-dark">{notif.message}</div>
                          <span className="small text-muted">{notif.date}</span>
                        </div>
                      </Dropdown.Item>
                      {index < notifications.length - 1 && <Dropdown.Divider className="m-0" />}
                    </React.Fragment>
                  ))
                ) : (
                  <Dropdown.Item disabled className="text-center text-muted py-3">
                    No new notifications
                  </Dropdown.Item>
                )}
                
                {notifications.length > 0 && (
                  <>
                    <Dropdown.Divider className="m-0" />
                    <Dropdown.Item className="text-center small text-primary font-weight-bold">
                      View All Notifications
                    </Dropdown.Item>
                  </>
                )}
              </Dropdown.Menu>
            </Dropdown>
          </li>

          <div className="topbar-divider d-none d-sm-block"></div>

          {/* User Info */}
          <li className="nav-item dropdown no-arrow">
            <Dropdown align="end">
              <Dropdown.Toggle 
                variant="link" 
                className="nav-link text-dark" 
                style={{ textDecoration: 'none' }}
              >
                <span className="mr-2 d-none d-lg-inline text-gray-600 small">Admin User</span>
                <i className="fas fa-user-circle fa-lg"></i>
              </Dropdown.Toggle>

              <Dropdown.Menu className="shadow">
                <Dropdown.Item>
                  <i className="fas fa-user fa-sm fa-fw mr-2 text-gray-400"></i>
                  Profile
                </Dropdown.Item>
                <Dropdown.Item>
                  <i className="fas fa-cogs fa-sm fa-fw mr-2 text-gray-400"></i>
                  Settings
                </Dropdown.Item>
                <Dropdown.Item>
                  <i className="fas fa-list fa-sm fa-fw mr-2 text-gray-400"></i>
                  Activity Log
                </Dropdown.Item>
                <Dropdown.Divider />
                <Dropdown.Item onClick={handleLogout} className="text-danger">
                  <i className="fas fa-sign-out-alt fa-sm fa-fw mr-2"></i>
                  Logout
                </Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Topbar;
