import React, { useEffect, useState } from "react";
import Table from "react-bootstrap/Table";
import Button from "react-bootstrap/Button";
import Alert from "react-bootstrap/Alert";
import Modal from "react-bootstrap/Modal";
import Form from "react-bootstrap/Form";
import API_BASE from "../services/api";

const PatientRecordsTable = ({ onEdit, onView }) => {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  const [showModal, setShowModal] = useState(false);
  const [findings, setFindings] = useState([]);
  const [selectedFindings, setSelectedFindings] = useState([]);

  useEffect(() => {
    fetchPatients();
  }, []);

  const fetchPatients = () => {
    setLoading(true);
    setError("");
    
    fetch(`${API_BASE}/getPatients.php`)
      .then((res) => {
        if (!res.ok) throw new Error("Network response was not ok");
        return res.json();
      })
      .then((data) => {
        if (data.error) {
          setError(data.message);
        } else {
          setPatients(Array.isArray(data) ? data : []);
        }
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching patients:", error);
        setError("Failed to connect to server.");
        setLoading(false);
      });
  };

  const fetchFindings = () => {
    fetch(`${API_BASE}/getPatientFindings.php`)
      .then((res) => {
        if (!res.ok) throw new Error("Network response was not ok");
        return res.json();
      })
      .then((data) => {
        if (data.success && Array.isArray(data.records)) {
          setFindings(data.records);
          setShowModal(true);
        } else {
          alert("No additional patient findings found.");
        }
      })
      .catch((error) => {
        console.error("Error fetching findings:", error);
        alert("Failed to fetch additional patients.");
      });
  };

  const handleSelectFinding = (finding, checked) => {
    if (checked) setSelectedFindings((prev) => [...prev, finding]);
    else setSelectedFindings((prev) => prev.filter((f) => f.a_id !== finding.a_id));
  };

  const addSelectedPatients = () => {
    if (selectedFindings.length === 0) return alert("Select at least 1 patient");

    fetch(`${API_BASE}/addFindingsToPatientRecord.php`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ patients: selectedFindings }),
    })
      .then((res) => {
        if (!res.ok) throw new Error("Network response was not ok");
        return res.json();
      })
      .then((data) => {
        if (data.success) {
          alert(data.message);
          fetchPatients();
          setSelectedFindings([]);
          setShowModal(false);
        } else {
          alert(data.message);
        }
      })
      .catch((error) => {
        console.error("Error adding patients:", error);
        alert("Failed to add patients");
      });
  };

  const filteredPatients = patients.filter((p) =>
    `${p.pr_lname || p.a_lname} ${p.pr_fname || p.a_fname} ${p.pr_mname || p.a_mname}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  if (loading) return <p className="text-center mt-4">Loading patient records...</p>;
  if (error)
    return (
      <Alert variant="danger" className="text-center mt-4">
        {error}
      </Alert>
    );

  return (
    <>
      <div className="card shadow-sm mb-4 border-0 rounded-3">
        <div className="card-header bg-primary text-white d-flex justify-content-between align-items-center py-3 rounded-top">
          <h6 className="m-0 fw-bold">Patient Records</h6>
          
        </div>

        <div className="card-body">
          <div className="d-flex justify-content-between mb-3 flex-wrap">
            <div className="mb-2">
              Show{" "}
              <select className="form-select d-inline-block w-auto mx-2 rounded-pill">
                <option>10</option>
                <option>25</option>
                <option>50</option>
              </select>{" "}
              entries
            </div>
            <input
              type="text"
              placeholder="Search patients..."
              className="form-control w-25 rounded-pill"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="table-responsive">
            <Table bordered hover size="sm" className="align-middle text-center">
              <thead className="table-primary">
                <tr>
                  <th>ID</th>
                  <th>Last Name</th>
                  <th>First Name</th>
                  <th>Middle Name</th>
                  <th>Gender</th>
                  <th>Age</th>
                  <th>Contact No.</th>
                  <th>Date Added</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredPatients.length > 0 ? (
                  filteredPatients.map((p, index) => (
                    <tr key={index} className="align-middle">
                      <td>{p.pr_id}</td>
                      <td>{p.pr_lname}</td>
                      <td>{p.pr_fname}</td>
                      <td>{p.pr_mname}</td>
                      <td>{p.pr_gen}</td>
                      <td>{p.pr_age}</td>
                      <td>{p.pr_number || "—"}</td>
                      <td>{p.pr_date}</td>
                      <td>
                        <Button
                          variant="outline-primary"
                          size="sm"
                          className="me-2 rounded-pill"
                          onClick={() => onEdit && onEdit(p.pr_id)}
                        >
                          Edit
                        </Button>
                        <Button
                          variant="outline-info"
                          size="sm"
                          className="rounded-pill"
                          onClick={() => onView(p.pr_id)}
                        >
                          View
                        </Button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="9" className="text-center text-muted">
                      No records found.
                    </td>
                  </tr>
                )}
              </tbody>
            </Table>
          </div>
        </div>
      </div>
 
    </>
  );
};

export default PatientRecordsTable;
