import React, { useState, useEffect } from "react";
import Button from "react-bootstrap/Button";
import Alert from "react-bootstrap/Alert";
import API_BASE from "../services/api";

const EditPatient = ({ patientId, onCancel }) => {
  const [patient, setPatient] = useState(null);
  const [civilStatusOptions] = useState(["Single", "Married", "Widowed", "Divorced"]);
  const [genderOptions] = useState(["Male", "Female"]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPatient = async () => {
      setLoading(true);
      setError("");
      try {
        const res = await fetch(`${API_BASE}/getPatients.php?pr_id=${patientId}`);
        if (!res.ok) throw new Error("Network response was not ok");
        const data = await res.json();

        if (data.error) {
          setError(data.message || "Patient not found");
          setPatient(null);
        } else {
          setPatient(data);
        }
      } catch (err) {
        console.error(err);
        setError("Failed to connect to server");
        setPatient(null);
      } finally {
        setLoading(false);
      }
    };

    fetchPatient();
  }, [patientId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    try {
      const res = await fetch(`${API_BASE}/updatePatient.php?pr_id=${patientId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(patient),
      });
      
      if (!res.ok) throw new Error("Network response was not ok");
      
      const data = await res.json();

      if (data.success) {
        setMessage("Patient Data Updated Successfully!");
      } else {
        setError(data.message || "Failed to update patient");
      }
    } catch (err) {
      console.error(err);
      setError("Server error while updating patient");
    }
  };

  if (loading) return <p className="text-center mt-3">Loading patient data...</p>;
  if (error) return <Alert variant="danger" className="mt-3">{error}</Alert>;
  if (!patient) return null;

  return (
    <div className="card shadow mb-4">
      <div className="card-header bg-primary text-white">
        <h6 className="m-0 fw-bold">Edit Patient</h6>
      </div>
      <div className="card-body">
        {message && <Alert variant="success">{message}</Alert>}
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label>Last Name</label>
            <input
              type="text"
              className="form-control"
              value={patient.pr_lname}
              onChange={(e) => setPatient({ ...patient, pr_lname: e.target.value })}
              required
            />
          </div>
          <div className="mb-3">
            <label>First Name</label>
            <input
              type="text"
              className="form-control"
              value={patient.pr_fname}
              onChange={(e) => setPatient({ ...patient, pr_fname: e.target.value })}
              required
            />
          </div>
          <div className="mb-3">
            <label>Middle Name</label>
            <input
              type="text"
              className="form-control"
              value={patient.pr_mname || ""}
              onChange={(e) => setPatient({ ...patient, pr_mname: e.target.value })}
            />
          </div>
          <div className="mb-3">
            <label>Gender</label>
            <select
              className="form-select"
              value={patient.pr_gen || ""}
              onChange={(e) => setPatient({ ...patient, pr_gen: e.target.value })}
              required
            >
              <option value="">Select Gender</option>
              {genderOptions.map((g) => (
                <option key={g} value={g}>{g}</option>
              ))}
            </select>
          </div>
          <div className="mb-3">
            <label>Civil Status</label>
            <select
              className="form-select"
              value={patient.pr_civilstat || ""}
              onChange={(e) => setPatient({ ...patient, pr_civilstat: e.target.value })}
            >
              <option value="">Select Civil Status</option>
              {civilStatusOptions.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
          <div className="mb-3">
            <label>Address</label>
            <input
              type="text"
              className="form-control"
              value={patient.pr_addrs || ""}
              onChange={(e) => setPatient({ ...patient, pr_addrs: e.target.value })}
              required
            />
          </div>
          <div className="mb-3">
            <label>Contact Number</label>
            <input
              type="text"
              className="form-control"
              value={patient.pr_number || ""}
              onChange={(e) => setPatient({ ...patient, pr_number: e.target.value })}
              required
            />
          </div>

          <Button type="submit" variant="primary" className="me-2">Update</Button>
          <Button variant="secondary" onClick={onCancel}>Cancel</Button>
        </form>
      </div>
    </div>
  );
};

export default EditPatient;
