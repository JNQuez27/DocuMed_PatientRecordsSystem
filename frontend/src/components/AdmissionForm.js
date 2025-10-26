//

import React, { useState, useEffect } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import Button from "react-bootstrap/Button";
import Alert from "react-bootstrap/Alert";
import Card from "react-bootstrap/Card";
import API_BASE from "../services/api";

const AdmissionForm = () => {
  const { patientId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const onAdmissionAdded = location.state?.onAdmissionAdded;

  const [wards, setWards] = useState([]);
  const [physicians, setPhysicians] = useState([]);
  const [formData, setFormData] = useState({
    pr_admission_id: "",
    admittedBy: "",
    father: "",
    mother: "",
    ward: "",
    physician: "",
    chargeAccount: "",
    relation: "",
    address: "",
    number: "",
    totalPayment: "",
  });
  const [error, setError] = useState("");

  useEffect(() => {
    setFormData((prev) => ({ ...prev, pr_admission_id: patientId }));

    const fetchData = async () => {
      try {
        const [wardsRes, physiciansRes] = await Promise.all([
          fetch(`${API_BASE}/getWard.php`),
          fetch(`${API_BASE}/getPhysician.php`),
        ]);

        if (!wardsRes.ok || !physiciansRes.ok) {
          throw new Error("Failed to fetch data");
        }

        const wardsData = await wardsRes.json();
        setWards(wardsData.wards || []);

        const physiciansData = await physiciansRes.json();
        setPhysicians(physiciansData.physicians || []);
      } catch (err) {
        console.error("Error loading data:", err);
        setError("Failed to load wards or physicians.");
      }
    };

    fetchData();
  }, [patientId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await fetch(`${API_BASE}/saveAdmission.php`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const text = await res.text();
      let data;
      try {
        data = JSON.parse(text);
      } catch {
        throw new Error("Invalid JSON response:\n" + text);
      }

      if (data.success) {
        alert("Admission saved successfully!");
        if (onAdmissionAdded) onAdmissionAdded();
        navigate(-1);
      } else {
        setError(data.message || "Failed to save admission");
      }
    } catch (err) {
      console.error(err);
      setError("Error submitting the form. Check console for details.");
    }
  };

  return (
    <div className="container my-4">
      <Button variant="secondary" onClick={() => navigate(-1)}>Back</Button>
      <h3 className="mt-3 mb-4 text-primary">Admission Form</h3>
      {error && <Alert variant="danger">{error}</Alert>}
      <Card className="p-4 shadow-sm">
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Patient ID</label>
            <input
              type="text"
              name="pr_admission_id"
              className="form-control"
              value={formData.pr_admission_id}
              readOnly
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Admitted By</label>
            <input
              type="text"
              name="admittedBy"
              className="form-control"
              value={formData.admittedBy}
              onChange={handleChange}
              required
            />
          </div>

          <div className="row mb-3">
            <div className="col-md-6">
              <label className="form-label">Father</label>
              <input
                type="text"
                name="father"
                className="form-control"
                value={formData.father}
                onChange={handleChange}
              />
            </div>
            <div className="col-md-6">
              <label className="form-label">Mother</label>
              <input
                type="text"
                name="mother"
                className="form-control"
                value={formData.mother}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="row mb-3">
            <div className="col-md-6">
              <label className="form-label">Ward</label>
              <select
                name="ward"
                className="form-control text-gray-600"
                value={formData.ward}
                onChange={handleChange}
                required
              >
                <option value="">Select Ward</option>
                {wards.map((w) => (
                  <option key={w.id ?? w.name} value={w.name}>{w.name}</option>
                ))}
              </select>
            </div>
            <div className="col-md-6">
              <label className="form-label">Physician</label>
              <select
                name="physician"
                className="form-control text-gray-600"
                value={formData.physician}
                onChange={handleChange}
                required
              >
                <option value="">Select Physician</option>
                {physicians.map((p) => (
                  <option key={p.id} value={p.name}>{`Dr. ${p.name} / ${p.field}`}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="mb-3">
            <label className="form-label">Charge Account</label>
            <input
              type="text"
              name="chargeAccount"
              className="form-control"
              value={formData.chargeAccount}
              onChange={handleChange}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Relation to Patient</label>
            <input
              type="text"
              name="relation"
              className="form-control"
              value={formData.relation}
              onChange={handleChange}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Address</label>
            <input
              type="text"
              name="address"
              className="form-control"
              value={formData.address}
              onChange={handleChange}
            />
          </div>

          <div className="row mb-3">
            <div className="col-md-6">
              <label className="form-label">Contact Number</label>
              <input
                type="text"
                name="number"
                className="form-control"
                value={formData.number}
                onChange={handleChange}
              />
            </div>
            <div className="col-md-6">
              <label className="form-label">Total Payment</label>
              <input
                type="text"
                name="totalPayment"
                className="form-control"
                value={formData.totalPayment}
                onChange={handleChange}
              />
            </div>
          </div>

          <Button type="submit" variant="primary" className="w-100">
            Save Admission
          </Button>
        </form>
      </Card>
    </div>
  );
};

export default AdmissionForm;
