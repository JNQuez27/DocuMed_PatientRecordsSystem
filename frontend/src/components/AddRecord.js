import React, { useState, useEffect } from "react";
import API_BASE from "../services/api";

const AddRecord = () => {
  const [activeTab, setActiveTab] = useState("outpatient");
  const [physicians, setPhysicians] = useState([]);
  const [wards, setWards] = useState([]);
  const [patients, setPatients] = useState([]);

  const [formData, setFormData] = useState({
    // Out Patient -> now patient_record
    pr_user_id: "",
    pr_fname: "",
    pr_mname: "",
    pr_lname: "",
    pr_gen: "",
    pr_age: "",
    pr_addrs: "",
    pr_bdate: "",
    pr_bplace: "",
    pr_civilstat: "",
    pr_number: "",
    pr_religion: "",
    pr_occup: "",
    month: "",
    year: "",
    pr_date: "",

    // Admission Record
    pr_id: "",
    a_date_adm: "",
    a_admittedby: "",
    a_dischargedate: "",
    a_father: "",
    a_mother: "",
    a_wardname: "",
    a_physician_id_adm: "",
    a_chargetoaccount: "",
    a_relationtopatient: "",
    a_address: "",
    a_number: "",
    a_totalpayment: "",
    a_complaint_adm: "",
    a_completediagnosis: "",
    a_medication_adm: "",
    a_conditiontodischarge: "",
    a_remarks: "",
  });

  useEffect(() => {
    fetch(`${API_BASE}/getPhysician.php`)
      .then((res) => {
        if (!res.ok) throw new Error("Network response was not ok");
        return res.json();
      })
      .then((data) => {
        if (data.success) setPhysicians(data.physicians);
      })
      .catch((err) => console.error("Error fetching physicians:", err));
  }, []);

  useEffect(() => {
    fetch(`${API_BASE}/getWard.php`)
      .then((res) => {
        if (!res.ok) throw new Error("Network response was not ok");
        return res.json();
      })
      .then((data) => {
        if (data.success) setWards(data.wards);
      })
      .catch((err) => console.error("Error fetching wards:", err));
  }, []);

  useEffect(() => {
    fetch(`${API_BASE}/getPatients.php`)
      .then((res) => {
        if (!res.ok) throw new Error("Network response was not ok");
        return res.json();
      })
      .then((data) => {
        if (Array.isArray(data)) {
          setPatients(data);
        } else if (data.success && data.patients) {
          setPatients(data.patients);
        }
      })
      .catch((err) => console.error("Error fetching patients:", err));
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const url =
      activeTab === "outpatient"
        ? `${API_BASE}/addOutPatient.php` // now adds to patient_record
        : `${API_BASE}/addPatientAdmission.php`;

    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) throw new Error("Network response was not ok");

      const data = await res.json();
      if (data.success) {
        alert(
          `${
            activeTab === "outpatient"
              ? "Patient Record"
              : "Admission Record"
          } added successfully!`
        );
        setFormData({});
      } else {
        alert(data.message || "Failed to add record");
      }
    } catch (err) {
      console.error(err);
      alert("Server error while adding record.");
    }
  };

  return (
    <div className="card shadow mb-4">
      <div className="card-header py-3">
        <h5 className="text-blue-700 font-bold">
          Add{" "}
          {activeTab === "outpatient"
            ? "Patient Record"
            : "Admission Record"}
        </h5>
        <div className="mt-2">
          <button
            className={`btn me-2 ${
              activeTab === "outpatient"
                ? "btn-primary"
                : "btn-outline-primary"
            }`}
            onClick={() => setActiveTab("outpatient")}
          >
            Patient Record
          </button>
          <button
            className={`btn ${
              activeTab === "admission"
                ? "btn-primary"
                : "btn-outline-primary"
            }`}
            onClick={() => setActiveTab("admission")}
          >
            Admission Record
          </button>
        </div>
      </div>

      <div className="card-body">
        <form onSubmit={handleSubmit}>
          {activeTab === "outpatient" && (
            <div>
              <div className="mb-3">
                <label>First Name</label>
                <input
                  type="text"
                  name="pr_fname"
                  value={formData.pr_fname || ""}
                  onChange={handleChange}
                  className="form-control"
                  required
                />
              </div>

              <div className="mb-3">
                <label>Middle Name</label>
                <input
                  type="text"
                  name="pr_mname"
                  value={formData.pr_mname || ""}
                  onChange={handleChange}
                  className="form-control"
                />
              </div>

              <div className="mb-3">
                <label>Last Name</label>
                <input
                  type="text"
                  name="pr_lname"
                  value={formData.pr_lname || ""}
                  onChange={handleChange}
                  className="form-control"
                  required
                />
              </div>

              <div className="mb-3">
                <label>Gender</label>
                <select
                  name="pr_gen"
                  value={formData.pr_gen || ""}
                  onChange={handleChange}
                  className="form-control"
                  required
                >
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </select>
              </div>

              <div className="mb-3">
                <label>Age</label>
                <input
                  type="number"
                  name="pr_age"
                  value={formData.pr_age || ""}
                  onChange={handleChange}
                  className="form-control"
                  required
                />
              </div>

              <div className="mb-3">
                <label>Address</label>
                <input
                  type="text"
                  name="pr_addrs"
                  value={formData.pr_addrs || ""}
                  onChange={handleChange}
                  className="form-control"
                />
              </div>

              <div className="row">
                <div className="col-md-4 mb-3">
                  <label>Birthday</label>
                  <input
                    type="date"
                    name="pr_bdate"
                    value={formData.pr_bdate || ""}
                    onChange={handleChange}
                    className="form-control"
                  />
                </div>

                <div className="col-md-4 mb-3">
                  <label>Birthplace</label>
                  <input
                    type="text"
                    name="pr_bplace"
                    value={formData.pr_bplace || ""}
                    onChange={handleChange}
                    className="form-control"
                  />
                </div>

                <div className="col-md-4 mb-3">
                  <label>Civil Status</label>
                  <select
                    name="pr_civilstat"
                    value={formData.pr_civilstat || ""}
                    onChange={handleChange}
                    className="form-control"
                  >
                    <option value="">Select Status</option>
                    <option value="Single">Single</option>
                    <option value="Married">Married</option>
                    <option value="Widowed">Widowed</option>
                    <option value="Divorced">Divorced</option>
                  </select>
                </div>
              </div>

              <div className="mb-3">
                <label>Number</label>
                <input
                  type="text"
                  name="pr_number"
                  value={formData.pr_number || ""}
                  onChange={handleChange}
                  className="form-control"
                />
              </div>

              <div className="row">
                <div className="col-md-6 mb-3">
                  <label>Religion</label>
                  <input
                    type="text"
                    name="pr_religion"
                    value={formData.pr_religion || ""}
                    onChange={handleChange}
                    className="form-control"
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label>Occupation</label>
                  <input
                    type="text"
                    name="pr_occup"
                    value={formData.pr_occup || ""}
                    onChange={handleChange}
                    className="form-control"
                  />
                </div>
              </div>

              <div className="row">
                <div className="col-md-4 mb-3">
                  <label>Month</label>
                  <input
                    type="text"
                    name="month"
                    value={formData.month || ""}
                    onChange={handleChange}
                    className="form-control"
                  />
                </div>

                <div className="col-md-4 mb-3">
                  <label>Year</label>
                  <input
                    type="text"
                    name="year"
                    value={formData.year || ""}
                    onChange={handleChange}
                    className="form-control"
                  />
                </div>

                <div className="col-md-4 mb-3">
                  <label>Date</label>
                  <input
                    type="date"
                    name="pr_date"
                    value={formData.pr_date || ""}
                    onChange={handleChange}
                    className="form-control"
                  />
                </div>
              </div>
            </div>
          )}

            {activeTab === "admission" && (
              <div>
                <div className="mb-3">
                  <label>Patient Case Number</label>
                  <input
                    type="text"
                    name="pr_id"
                    placeholder="Enter Case Number"
                    value={formData.pr_id || ""}
                    onChange={handleChange}
                    className="form-control text-gray-600"
                    required
                  />
                </div>

                <div className="mb-3">
                  <label>Admit Date</label>
                  <input
                    type="date"
                    name="a_date_adm"
                    value={formData.a_date_adm || ""}
                    onChange={handleChange}
                    className="form-control text-gray-600"
                    required
                  />
                </div>

                <div className="mb-3">
                  <label>Discharge Date</label>
                  <input
                    type="date"
                    name="a_dischargedate"
                    value={formData.a_dischargedate || ""}
                    onChange={handleChange}
                    className="form-control text-gray-600"
                  />
                </div>

                <div className="mb-3">
                  <label>Complaint</label>
                  <textarea
                    name="a_complaint_adm"
                    placeholder="Enter Complaint"
                    value={formData.a_complaint_adm || ""}
                    onChange={handleChange}
                    className="form-control text-gray-600"
                  />
                </div>

                <div className="mb-3">
                  <label>Complete Diagnosis</label>
                  <textarea
                    name="a_completediagnosis"
                    placeholder="Enter Complete Diagnosis"
                    value={formData.a_completediagnosis || ""}
                    onChange={handleChange}
                    className="form-control text-gray-600"
                  />
                </div>

                <div className="mb-3">
                  <label>Medication/Treatment</label>
                  <input
                    type="text"
                    name="a_medication_adm"
                    placeholder="Enter Medication or Treatment"
                    value={formData.a_medication_adm || ""}
                    onChange={handleChange}
                    className="form-control text-gray-600"
                  />
                </div>

                <div className="mb-3">
                  <label>Condition on Discharge</label>
                  <input
                    type="text"
                    name="a_conditiontodischarge"
                    placeholder="Enter Discharge Condition"
                    value={formData.a_conditiontodischarge || ""}
                    onChange={handleChange}
                    className="form-control text-gray-600"
                  />
                </div>

                <div className="mb-3">
                  <label>Remarks</label>
                  <input
                    type="text"
                    name="a_remarks"
                    placeholder="Enter Remarks"
                    value={formData.a_remarks || ""}
                    onChange={handleChange}
                    className="form-control text-gray-600"
                  />
                </div>
              </div>
            )}


          <button type="submit" className="btn btn-primary mt-3">
            Save Record
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddRecord;
