import React, { useState, useEffect } from "react";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import PatientRecordsTable from "./PatientTable";
import EditPatient from "./EditPatient";
import ViewPatient from "./ViewPatient";
import AddRecord from "./AddRecord";
import AddUser from "./AddUser";
import UserLogs from "./UserLogs";
import Table from "react-bootstrap/Table";
import Alert from "react-bootstrap/Alert";
import Button from "react-bootstrap/Button";
import { useNavigate } from "react-router-dom";
import API_BASE from "../services/api";
import "../css/dashboard.css";

function Dashboard() {
  const [activePage, setActivePage] = useState("dashboard");
  const [editPatientId, setEditPatientId] = useState(null);
  const [viewPatientId, setViewPatientId] = useState(null);

  const [findings, setFindings] = useState([]);
  const [loadingFindings, setLoadingFindings] = useState(false);
  const [findingsError, setFindingsError] = useState("");

  // Dashboard statistics state
  const [dashboardStats, setDashboardStats] = useState({
    totalPatients: 0,
    totalDoctors: 0,
    topDiagnoses: [],
    recentNotifications: []
  });
  const [loadingStats, setLoadingStats] = useState(false);

  const [currentTime, setCurrentTime] = useState(new Date());

  const navigate = useNavigate();

  // Update clock every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Fetch dashboard statistics
  useEffect(() => {
    if (activePage === "dashboard") {
      setLoadingStats(true);
      
      Promise.all([
        fetch(`${API_BASE}/getPatients.php`).then(res => res.json()),
        fetch(`${API_BASE}/getPhysician.php`).then(res => res.json()),
        fetch(`${API_BASE}/getAllFindings.php`).then(res => res.json())
      ])
        .then(([patientsData, physiciansData, findingsData]) => {
          // Count patients
          const patientCount = Array.isArray(patientsData) ? patientsData.length : 0;
          
          // Count doctors
          const doctorCount = Array.isArray(physiciansData) ? physiciansData.length : 0;
          
          // Get top diagnoses
          const findings = findingsData.records || [];
          const diagnosisCounts = {};
          
          findings.forEach(f => {
            const diagnosis = f.a_diagnosis?.trim();
            if (diagnosis && diagnosis !== "" && diagnosis.toLowerCase() !== "null") {
              diagnosisCounts[diagnosis] = (diagnosisCounts[diagnosis] || 0) + 1;
            }
          });
          
          const topDiagnoses = Object.entries(diagnosisCounts)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 5)
            .map(([diagnosis, count]) => ({ diagnosis, count }));
          
          // Create recent notifications
          const recentNotifications = findings
            .slice(0, 5)
            .map(f => ({
              id: f.a_id,
              message: `New finding recorded for ${f.a_fname} ${f.a_lname}`,
              date: f.a_date,
              type: "info"
            }));
          
          setDashboardStats({
            totalPatients: patientCount,
            totalDoctors: doctorCount,
            topDiagnoses,
            recentNotifications
          });
          setLoadingStats(false);
        })
        .catch(error => {
          console.error("Error fetching dashboard stats:", error);
          setLoadingStats(false);
        });
    }
  }, [activePage]);

  // Fetch all findings when the findings page is active
  useEffect(() => {
    if (activePage === "findings") {
      setLoadingFindings(true);
      setFindingsError("");
      
      fetch(`${API_BASE}/getAllFindings.php`)
        .then((res) => {
          if (!res.ok) throw new Error("Network response was not ok");
          return res.json();
        })
        .then((data) => {
          setFindings(data.records || []);
          setLoadingFindings(false);
        })
        .catch((error) => {
          console.error("Error fetching findings:", error);
          setFindingsError("Failed to load findings.");
          setLoadingFindings(false);
        });
    }
  }, [activePage]);

  const renderContent = () => {
    if (editPatientId) {
      return <EditPatient patientId={editPatientId} onCancel={() => setEditPatientId(null)} />;
    }

    if (viewPatientId) {
      return <ViewPatient patientId={viewPatientId} onBack={() => setViewPatientId(null)} />;
    }

    switch (activePage) {
      case "patients":
        return (
          <PatientRecordsTable
            onEdit={(id) => setEditPatientId(id)}
            onView={(id) => setViewPatientId(id)}
          />
        );

      case "add-record":
        return <AddRecord />;

      case "add-user":
        return <AddUser />;

      case "user-logs":
        return <UserLogs />;

      case "findings":
        if (loadingFindings)
          return <p className="text-center text-primary mt-3">Loading findings...</p>;
        if (findingsError) return <Alert variant="danger">{findingsError}</Alert>;

        return (
          <div className="card shadow-sm border-primary mb-4">
            <div className="card-header d-flex justify-content-between align-items-center bg-primary text-white py-3">
              <h6 className="m-0 fw-bold">All OPD Findings</h6>

            </div>

            <div className="card-body p-0">
              <div className="table-responsive">
                <Table bordered hover size="sm" className="mb-0 text-center align-middle">
                  <thead className="table-light">
                    <tr>
                      <th>Patient Name</th>
                      <th>History</th>
                      <th>Physician</th>
                      <th>Date</th>
                      <th>BP</th>
                      <th>RR</th>
                      <th>CR</th>
                      <th>TEMP</th>
                      <th>WT</th>
                      <th>PR</th>
                      <th>Diagnosis</th>
                      <th>Medication</th>
                    </tr>
                  </thead>
                    <tbody>
                      {findings.length > 0 ? (
                        findings.map((f) => (
                          <tr key={f.a_id}>
                            <td>{`${f.a_fname} ${f.a_lname}`}</td>
                            <td>{f.a_historypresentillness}</td>
                            <td>{f.physician_name}</td>
                            <td>{f.a_date}</td>
                            <td>{f.a_bp}</td>
                            <td>{f.a_rr}</td>
                            <td>{f.a_cr}</td>
                            <td>{f.a_temp}</td>
                            <td>{f.a_wt}</td>
                            <td>{f.a_pr}</td>
                            <td>{f.a_diagnosis}</td>
                            <td>{f.a_medication}</td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="12" className="text-center text-muted py-3">
                            No findings recorded
                          </td>
                        </tr>
                      )}
                    </tbody>

                </Table>

              </div>
            </div>
          </div>
        );

      case "dashboard":
      default:
        return (
          <>
            {/* Statistics Cards Row */}
            <div className="row mb-4">
              {/* Total Patients Card */}
              <div className="col-xl-3 col-md-6 mb-4">
                <div className="card border-left-primary shadow h-100 py-2">
                  <div className="card-body">
                    <div className="row no-gutters align-items-center">
                      <div className="col mr-2">
                        <div className="text-xs font-weight-bold text-primary text-uppercase mb-1">
                          Total Patients
                        </div>
                        <div className="h5 mb-0 font-weight-bold text-gray-800">
                          {loadingStats ? "..." : dashboardStats.totalPatients}
                        </div>
                      </div>
                      <div className="col-auto">
                        <i className="fas fa-users fa-2x text-gray-300"></i>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Doctors Available Card */}
              <div className="col-xl-3 col-md-6 mb-4">
                <div className="card border-left-success shadow h-100 py-2">
                  <div className="card-body">
                    <div className="row no-gutters align-items-center">
                      <div className="col mr-2">
                        <div className="text-xs font-weight-bold text-success text-uppercase mb-1">
                          Doctors Available
                        </div>
                        <div className="h5 mb-0 font-weight-bold text-gray-800">
                          {loadingStats ? "..." : dashboardStats.totalDoctors}
                        </div>
                      </div>
                      <div className="col-auto">
                        <i className="fas fa-user-md fa-2x text-gray-300"></i>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Total Findings Card */}
              <div className="col-xl-3 col-md-6 mb-4">
                <div className="card border-left-info shadow h-100 py-2">
                  <div className="card-body">
                    <div className="row no-gutters align-items-center">
                      <div className="col mr-2">
                        <div className="text-xs font-weight-bold text-info text-uppercase mb-1">
                          Total Findings
                        </div>
                        <div className="h5 mb-0 font-weight-bold text-gray-800">
                          {loadingStats ? "..." : findings.length}
                        </div>
                      </div>
                      <div className="col-auto">
                        <i className="fas fa-clipboard-list fa-2x text-gray-300"></i>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Active Status Card */}
              <div className="col-xl-3 col-md-6 mb-4">
                <div className="card border-left-warning shadow h-100 py-2">
                  <div className="card-body">
                    <div className="row no-gutters align-items-center">
                      <div className="col mr-2">
                        <div className="text-xs font-weight-bold text-warning text-uppercase mb-1">
                          System Status
                        </div>
                        <div className="h5 mb-0 font-weight-bold text-gray-800">
                          Active
                        </div>
                      </div>
                      <div className="col-auto">
                        <i className="fas fa-check-circle fa-2x text-gray-300"></i>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Top Diagnoses and Recent Activity Row */}
            <div className="row">
              {/* Top Diagnoses Card */}
              <div className="col-xl-6 col-lg-6 mb-4">
                <div className="card shadow h-100">
                  <div className="card-header py-3 d-flex flex-row align-items-center justify-content-between bg-primary text-white">
                    <h6 className="m-0 font-weight-bold">Top 5 Diagnoses</h6>
                  </div>
                  <div className="card-body">
                    {loadingStats ? (
                      <p className="text-center">Loading...</p>
                    ) : dashboardStats.topDiagnoses.length > 0 ? (
                      <div className="chart-area">
                        {dashboardStats.topDiagnoses.map((item, index) => (
                          <div key={index} className="mb-3">
                            <div className="d-flex justify-content-between mb-1">
                              <span className="text-dark font-weight-bold">{item.diagnosis}</span>
                              <span className="text-muted">{item.count} cases</span>
                            </div>
                            <div className="progress" style={{ height: "20px" }}>
                              <div
                                className={`progress-bar bg-${
                                  index === 0 ? "danger" : index === 1 ? "warning" : index === 2 ? "info" : "primary"
                                }`}
                                role="progressbar"
                                style={{
                                  width: `${(item.count / dashboardStats.topDiagnoses[0].count) * 100}%`
                                }}
                                aria-valuenow={item.count}
                                aria-valuemin="0"
                                aria-valuemax={dashboardStats.topDiagnoses[0].count}
                              >
                                {item.count}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-center text-muted">No diagnosis data available</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Recent Activity Card */}
              <div className="col-xl-6 col-lg-6 mb-4">
                <div className="card shadow h-100">
                  <div className="card-header py-3 d-flex flex-row align-items-center justify-content-between bg-success text-white">
                    <h6 className="m-0 font-weight-bold">Recent Activity</h6>
                  </div>
                  <div className="card-body" style={{ maxHeight: "400px", overflowY: "auto" }}>
                    {loadingStats ? (
                      <p className="text-center">Loading...</p>
                    ) : dashboardStats.recentNotifications.length > 0 ? (
                      <div className="list-group list-group-flush">
                        {dashboardStats.recentNotifications.map((notif) => (
                          <div key={notif.id} className="list-group-item border-0 px-0">
                            <div className="d-flex align-items-center">
                              <div className="mr-3">
                                <i className="fas fa-bell text-info"></i>
                              </div>
                              <div className="flex-grow-1">
                                <p className="mb-0 text-dark">{notif.message}</p>
                                <small className="text-muted">{notif.date}</small>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-center text-muted">No recent activity</p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </>
        );
    }
  };

  // Get page title based on active page
  const getPageTitle = () => {
    if (editPatientId) return "Edit Patient";
    if (viewPatientId) return "View Patient";
    
    switch (activePage) {
      case "dashboard": return "Dashboard";
      case "patients": return "Patient Records";
      case "add-record": return "Add Record";
      case "add-user": return "Add User";
      case "user-logs": return "User Logs";
      case "findings": return "All Findings";
      default: return "Dashboard";
    }
  };

  return (
    <div id="wrapper">
      <Sidebar activePage={activePage} setActivePage={setActivePage} />
      <div id="content-wrapper" className="d-flex flex-column">
        <div id="content">
          <Topbar notifications={dashboardStats.recentNotifications} />
          <div className="container-fluid" style={{ paddingTop: '1.5rem' }}>
            {/* Page Header with Title and Date */}
            <div className="d-flex justify-content-between align-items-center mb-4" style={{ marginTop: 0 }}>
              <h1 className="h3 mb-0 text-gray-800 font-weight-bold">{getPageTitle()}</h1>
              <div className="text-right">
                <div className="text-muted small">
                  <i className="far fa-calendar-alt mr-1"></i>
                  {currentTime.toLocaleDateString('en-US', { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </div>
                <div className="text-muted small mt-1">
                  <i className="far fa-clock mr-1"></i>
                  {currentTime.toLocaleTimeString('en-US', { 
                    hour: '2-digit', 
                    minute: '2-digit',
                    second: '2-digit'
                  })}
                </div>
              </div>
            </div>
            <div className="row">
              <div className="col-12">{renderContent()}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;