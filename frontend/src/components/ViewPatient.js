import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import Button from "react-bootstrap/Button";
import Alert from "react-bootstrap/Alert";
import API_BASE from "../services/api";

const ViewPatient = ({ patientId, onBack }) => {
  const [patient, setPatient] = useState(null);
  const [findings, setFindings] = useState([]);
  const [admissions, setAdmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const location = useLocation();

  const fetchData = async () => {
    setLoading(true);
    setError("");
    
    try {
      const [patientRes, findingsRes, admissionRes] = await Promise.all([
        fetch(`${API_BASE}/getPatients.php?pr_id=${patientId}`),
        fetch(`${API_BASE}/getPatientFindings.php?pr_id=${patientId}`),
        fetch(`${API_BASE}/getAdmissionRecord.php?pr_id=${patientId}`),
      ]);

      if (!patientRes.ok || !findingsRes.ok || !admissionRes.ok) {
        throw new Error("Network response was not ok");
      }

      const patientData = await patientRes.json();
      const findingsData = await findingsRes.json();
      const admissionData = await admissionRes.json();

      setPatient(patientData);
      setFindings(findingsData.records || []);
      setAdmissions(Array.isArray(admissionData) ? admissionData : []);
    } catch (err) {
      console.error("Error fetching patient data:", err);
      setError("Failed to fetch patient data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [patientId, location.key]);

  if (loading) return <p className="text-center mt-3">Loading patient data...</p>;
  if (error) return <Alert variant="danger">{error}</Alert>;
  if (!patient) return <Alert variant="warning">Patient not found</Alert>;

  return (
    <div className="container">
      <Button variant="secondary" className="mb-3" onClick={onBack}>
        &larr; Back
      </Button>

      <div className="text-center mb-4">
        <h1 className="h3 text-primary">Patient Records</h1>
      </div>

      {/* Patient Info Cards */}
      <div className="row mb-4">
        <div className="col-xl-8 mb-3">
          <div className="card shadow-sm border-start border-primary h-100 py-3 px-3">
            <div className="text-xs font-weight-bold text-primary text-uppercase mb-1">Patient Name</div>
            <div className="h5 font-weight-bold text-gray-800">{patient.pr_lname} {patient.pr_fname} {patient.pr_mname}</div>
          </div>
        </div>
        <div className="col-xl-4 mb-3">
          <div className="card shadow-sm border-start border-primary h-100 py-3 px-3">
            <div className="text-xs font-weight-bold text-primary text-uppercase mb-1">Hospital Case No.</div>
            <div className="h5 font-weight-bold text-gray-800">P-0{patient.pr_id}</div>
          </div>
        </div>
      </div>

      <div className="row">
        {/* Left Column: Patient Details */}
        <div className="col-lg-4 mb-4">
          <div className="card shadow-sm">
            <div className="card-header bg-primary text-white py-3">
              <h6 className="m-0 font-weight-bold">Details</h6>
            </div>
            <div className="card-body">
              <div><strong>Address:</strong> {patient.pr_addrs}</div>
              <div><strong>Age:</strong> {patient.pr_age}</div>
              <div><strong>Birthday:</strong> {patient.pr_bdate}</div>
              <div><strong>Birthplace:</strong> {patient.pr_bplace}</div>
              <div><strong>Civil Status:</strong> {patient.pr_civilstat}</div>
              <div><strong>Gender:</strong> {patient.pr_gen}</div>
              <div><strong>Contact No.:</strong> {patient.pr_number}</div>
              <div><strong>Religion:</strong> {patient.pr_religion}</div>
              <div><strong>Occupation:</strong> {patient.pr_occup}</div>
              <div><strong>Date Added:</strong> {patient.pr_date}</div>
            </div>
          </div>
        </div>

        {/* Right Column: OPD Findings & Admissions */}
        <div className="col-xl-8">
          {/* OPD Findings */}
          <div className="card shadow-sm mb-4">
            <div className="card-header d-flex justify-content-between align-items-center bg-primary text-white py-3">
              <h6 className="m-0 font-weight-bold">OPD Findings</h6>
              <Button variant="light" size="sm" className="text-primary" onClick={() => navigate(`/opd-form/${patient.pr_id}`)}>
                <i className="fas fa-plus"></i> Add
              </Button>
            </div>
            <div className="card-body p-0">
              <div className="table-responsive">
                <table className="table table-bordered mb-0">
                  <thead className="table-light text-center">
                    <tr>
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
                  <tbody className="text-center">
                    {findings.length > 0 ? (
                      findings.map(f => (
                        <tr key={f.a_id}>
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
                        <td colSpan="11" className="text-center text-muted">No findings recorded</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Admissions */}
          <div className="card shadow-sm">
            <div className="card-header d-flex justify-content-between align-items-center bg-primary text-white py-3">
              <h6 className="m-0 font-weight-bold">Admissions</h6>
              <Button variant="light" size="sm" className="text-primary" onClick={() => navigate(`/admission-form/${patient.pr_id}`)}>
                <i className="fas fa-plus"></i> Add/Edit
              </Button>
            </div>
            <div className="card-body p-0">
              <div className="table-responsive">
                <table className="table table-bordered mb-0 text-center">
                  <thead className="table-light">
                    <tr>
                      <th>Ward Admitted</th>
                      <th>Admission Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {admissions.length > 0 ? (
                      admissions.map(a => (
                        <tr key={a.ad_id}>
                          <td><b>{a.ad_wardname}</b></td>
                          <td>{a.ad_date}</td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="2" className="text-center text-muted">No admissions recorded</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewPatient;
