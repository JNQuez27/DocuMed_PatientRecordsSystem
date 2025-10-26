import React, { useState, useEffect } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import Button from "react-bootstrap/Button";
import Alert from "react-bootstrap/Alert";
import Card from "react-bootstrap/Card";
import API_BASE from "../services/api";

const OPDForm = () => {
  const { patientId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const onOPDAdded = location.state?.onOPDAdded;

  const [physicians, setPhysicians] = useState([]);
  const [formData, setFormData] = useState({
    f_pr: "", // Patient ID
    a_fname: "",
    a_mname: "",
    a_lname: "",
    a_gender: "",
    a_age: "",
    f_historypresentillness: "",
    a_physician_id_adm: "",
    f_bp: "",
    f_rr: "",
    f_cr: "",
    f_temp: "",
    f_wt: "",
    f_pr_val: "",
    a_complaint: "",   // NEW
    a_diagnosis: "",   // NEW
    a_medication: "",  // NEW
  });
  const [error, setError] = useState("");

  useEffect(() => {
    setFormData(prev => ({ ...prev, f_pr: patientId }));

    const fetchData = async () => {
      try {
        const patientRes = await fetch(`${API_BASE}/getPatients.php?pr_id=${patientId}`);
        if (!patientRes.ok) throw new Error("Failed to fetch patient");
        const patientData = await patientRes.json();
        if (!patientData.error) {
          setFormData(prev => ({
            ...prev,
            a_fname: patientData.pr_fname,
            a_mname: patientData.pr_mname,
            a_lname: patientData.pr_lname,
            a_gender: patientData.pr_gen,
            a_age: patientData.pr_age,
          }));
        }

        const physiciansRes = await fetch(`${API_BASE}/getPhysician.php`);
        if (!physiciansRes.ok) throw new Error("Failed to fetch physicians");
        const physiciansData = await physiciansRes.json();
        setPhysicians(physiciansData.physicians || []);
      } catch (err) {
        console.error("Error loading data:", err);
        setError("Failed to load patient or physicians.");
      }
    };

    fetchData();
  }, [patientId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await fetch(`${API_BASE}/saveOPD.php`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      
      if (!res.ok) throw new Error("Network response was not ok");

      const text = await res.text();
      let data;
      try {
        data = JSON.parse(text);
      } catch {
        throw new Error("Invalid JSON response:\n" + text);
      }

      if (data.success) {
        alert("OPD record saved successfully!");
        if (onOPDAdded) onOPDAdded();
        navigate(-1);
      } else {
        setError(data.message || "Failed to save OPD record");
      }
    } catch (err) {
      console.error(err);
      setError("Error submitting the form. Check console for details.");
    }
  };

  return (
    <div className="container my-4">
      <Button variant="secondary" onClick={() => navigate(-1)}>Back</Button>
      <h3 className="mt-3 mb-4 text-primary">OPD Findings</h3>
      {error && <Alert variant="danger">{error}</Alert>}
      <Card className="p-4 shadow-sm">
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Patient ID</label>
            <input type="text" name="f_pr" className="form-control" value={formData.f_pr} readOnly />
          </div>

          <div className="mb-3">
            <label className="form-label">History of Present Illness</label>
            <select
              name="f_historypresentillness"
              className="form-control text-gray-600"
              value={formData.f_historypresentillness}
              onChange={handleChange}
            >
              <option value="">Select</option>
              <option value="Acute">Acute</option>
              <option value="Chronic">Chronic</option>
              <option value="Recurrent">Recurrent</option>
              <option value="Under Observation">Under Observation</option>
            </select>
          </div>

          <div className="mb-3">
            <label className="form-label">Attending Physician</label>
            <select
              name="a_physician_id_adm"
              className="form-control text-gray-600"
              value={formData.a_physician_id_adm}
              onChange={handleChange}
            >
              <option value="">Select Physician</option>
              {physicians.map(p => (
                <option key={p.id} value={p.id}>{`Dr. ${p.name} / ${p.field}`}</option>
              ))}
            </select>
          </div>

          {/* NEW: Complaint, Diagnosis, Medication */}
          <h5 className="mt-4">OPD Details</h5>
          <div className="mb-3">
            <label className="form-label">Complaint</label>
            <input
              type="text"
              name="a_complaint"
              className="form-control"
              value={formData.a_complaint}
              onChange={handleChange}
              placeholder="Enter complaint"
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Diagnosis</label>
            <input
              type="text"
              name="a_diagnosis"
              className="form-control"
              value={formData.a_diagnosis}
              onChange={handleChange}
              placeholder="Enter diagnosis"
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Medication</label>
            <input
              type="text"
              name="a_medication"
              className="form-control"
              value={formData.a_medication}
              onChange={handleChange}
              placeholder="Enter medication"
              required
            />
          </div>

          <h5 className="mt-4">Vital Signs</h5>
          <div className="row mb-3">
            <div className="col-md-4">
              <label className="form-label">BP</label>
              <input type="text" name="f_bp" className="form-control" value={formData.f_bp} onChange={handleChange}/>
            </div>
            <div className="col-md-4">
              <label className="form-label">RR</label>
              <input type="text" name="f_rr" className="form-control" value={formData.f_rr} onChange={handleChange}/>
            </div>
            <div className="col-md-4">
              <label className="form-label">CR</label>
              <input type="text" name="f_cr" className="form-control" value={formData.f_cr} onChange={handleChange}/>
            </div>
          </div>

          <div className="row mb-3">
            <div className="col-md-4">
              <label className="form-label">TEMP</label>
              <input type="text" name="f_temp" className="form-control" value={formData.f_temp} onChange={handleChange}/>
            </div>
            <div className="col-md-4">
              <label className="form-label">WT</label>
              <input type="text" name="f_wt" className="form-control" value={formData.f_wt} onChange={handleChange}/>
            </div>
            <div className="col-md-4">
              <label className="form-label">PR</label>
              <input type="text" name="f_pr_val" className="form-control" value={formData.f_pr_val} onChange={handleChange}/>
            </div>
          </div>

          <Button type="submit" variant="primary" className="w-100">Save OPD Record</Button>
        </form>
      </Card>
    </div>
  );
};

export default OPDForm;
