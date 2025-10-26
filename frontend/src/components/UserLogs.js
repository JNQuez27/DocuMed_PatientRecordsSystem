import React, { useEffect, useState } from "react";
import API_BASE from "../services/api";

const UserLogs = () => {
  const [logs, setLogs] = useState([]);
  const [search, setSearch] = useState("");
  const [entriesToShow, setEntriesToShow] = useState(10);
  const [page, setPage] = useState(1);

  // Fetch data from PHP API
  useEffect(() => {
    fetch(`${API_BASE}/getPatientFindings.php`)
      .then((res) => {
        if (!res.ok) throw new Error("Network response was not ok");
        return res.json();
      })
      .then((data) => {
        if (data.success && Array.isArray(data.records)) {
          setLogs(data.records);
        } else {
          setLogs([]);
        }
      })
      .catch((err) => console.error("Error fetching logs:", err));
  }, []);

  // Filter search results
  const filteredLogs = logs.filter((log) => {
    const searchText = search.toLowerCase();
    return (
      log.su_user?.toLowerCase().includes(searchText) ||
      log.a_fname?.toLowerCase().includes(searchText) ||
      log.a_lname?.toLowerCase().includes(searchText) ||
      log.a_complaint?.toLowerCase().includes(searchText)
    );
  });

  // Pagination
  const startIndex = (page - 1) * entriesToShow;
  const currentLogs = filteredLogs.slice(startIndex, startIndex + entriesToShow);
  const totalPages = Math.ceil(filteredLogs.length / entriesToShow);

  return (
    <div className="card shadow mb-4">
      <div className="card-header py-3 d-flex justify-content-between align-items-center">
        <h5 className="mb-0 text-gray-800">Log Findings</h5>
        <div className="d-flex align-items-center gap-2">
          <span>Show</span>
          <select
            className="form-select form-select-sm"
            style={{ width: "70px" }}
            value={entriesToShow}
            onChange={(e) => setEntriesToShow(parseInt(e.target.value))}
          >
            {[5, 10, 25, 50].map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
          <span>entries</span>
        </div>
      </div>

      <div className="card-body">
        <div className="mb-3 d-flex justify-content-end">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="form-control"
            placeholder="Search..."
            style={{ width: "250px" }}
          />
        </div>

        <table className="table table-bordered table-hover">
          <thead>
            <tr>
              <th>First Name</th>
              <th>Patient</th>
              <th>Log Date/Time</th>
              <th>Details</th>
            </tr>
          </thead>
          <tbody>
            {currentLogs.length > 0 ? (
              currentLogs.map((log) => (
                <tr key={log.a_id}>
                  <td>{log.a_fname}</td>
                  <td>{`${log.a_fname} ${log.a_lname}`}</td>
                  <td>{`${log.a_date} | ${log.log_time}`}</td>
                  <td>
                    <strong>Complaint:</strong> {log.a_complaint}
                    <br />
                    <strong>Diagnosis:</strong> {log.a_diagnosis}
                    <br />
                    <strong>Physician:</strong> {log.physician_name || "N/A"}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="text-center">
                  No records available in table
                </td>
              </tr>
            )}
          </tbody>
        </table>

        {/* Pagination controls */}
        <div className="d-flex justify-content-between align-items-center mt-3">
          <span>
            Showing {startIndex + 1} to{" "}
            {Math.min(startIndex + entriesToShow, filteredLogs.length)} of{" "}
            {filteredLogs.length} entries
          </span>

          <div>
            <button
              className="btn btn-outline-primary btn-sm me-2"
              disabled={page === 1}
              onClick={() => setPage((p) => p - 1)}
            >
              Previous
            </button>
            <button
              className="btn btn-outline-primary btn-sm"
              disabled={page === totalPages || totalPages === 0}
              onClick={() => setPage((p) => p + 1)}
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserLogs;
