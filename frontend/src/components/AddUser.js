// AddUser.js
import React, { useState, useEffect } from "react";
import API_BASE from "../services/api";

const AddUser = () => {
  const [activeTab, setActiveTab] = useState("user"); // "user", "standard", "doctor"

  // Forms
  const [adminForm, setAdminForm] = useState({ u_user: "", u_pass: "", u_fname: "" });
  const [standardForm, setStandardForm] = useState({ su_user: "", su_pass: "", su_fname: "", su_position: "" });
  const [doctorForm, setDoctorForm] = useState({ ph_name: "", ph_fieldofphysician: "" });

  // Data
  const [adminUsers, setAdminUsers] = useState([]);
  const [standardUsers, setStandardUsers] = useState([]);
  const [doctors, setDoctors] = useState([]);

  const physicianFields = [
    "Gynecologist",
    "Ophthalmologist",
    "Surgeon",
    "Pediatrician",
    "Orthopedic Surgeon",
    "Emergency Medicine Specialist",
    "Psychiatrist",
    "Dermatologist",
  ];

  // Handle form changes
  const handleChange = (setter) => (e) => {
    const { name, value } = e.target;
    setter((prev) => ({ ...prev, [name]: value }));
  };

  // Fetch data from APIs
  const fetchData = async () => {
    try {
      const [adminRes, stdRes, docRes] = await Promise.all([
        fetch(`${API_BASE}/getUsers.php`),
        fetch(`${API_BASE}/getStandardUsers.php`),
        fetch(`${API_BASE}/getPhysician.php`),
      ]);

      if (!adminRes.ok || !stdRes.ok || !docRes.ok) {
        throw new Error("Failed to fetch data");
      }

      const adminData = await adminRes.json();
      if (adminData.success) setAdminUsers(adminData.users);

      const stdData = await stdRes.json();
      if (stdData.success) setStandardUsers(stdData.users);

      const docData = await docRes.json();
      if (docData.success) setDoctors(docData.physicians);
    } catch (err) {
      console.error("Error fetching data:", err);
      alert("Failed to fetch data from server.");
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Generic submit handler
  const handleSubmit = async (e) => {
    e.preventDefault();

    let url = "";
    let formData = {};
    let resetForm = () => {};

    if (activeTab === "user") {
      url = `${API_BASE}/addAdminUser.php`;
      formData = adminForm;
      resetForm = () => setAdminForm({ u_user: "", u_pass: "", u_fname: "" });
    } else if (activeTab === "standard") {
      url = `${API_BASE}/addUser.php`;
      formData = standardForm;
      resetForm = () => setStandardForm({ su_user: "", su_pass: "", su_fname: "", su_position: "" });
    } else if (activeTab === "doctor") {
      url = `${API_BASE}/addPhysician.php`;
      formData = doctorForm;
      resetForm = () => setDoctorForm({ ph_name: "", ph_fieldofphysician: "" });
    }

    // Validate required fields for active tab
    for (const key in formData) {
      if (!formData[key] || formData[key].trim() === "") {
        alert("All fields are required!");
        return;
      }
    }

    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (data.success) {
        alert("Added successfully!");
        resetForm();
        fetchData();
      } else {
        alert(data.message || "Failed to add.");
      }
    } catch (err) {
      console.error(err);
      alert("Server error while submitting.");
    }
  };

  return (
    <div className="card shadow mb-4">
      <div className="card-header py-3">
        <h5 className="mb-2 text-gray-800">Add Users / Doctors</h5>
        <div className="mt-2">
          {["user", "standard", "doctor"].map((tab) => (
            <button
              key={tab}
              className={`btn me-2 ${activeTab === tab ? "btn-primary" : "btn-outline-primary"}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab === "user" ? "Admin User" : tab === "standard" ? "Standard User" : "Doctor"}
            </button>
          ))}
        </div>
      </div>

      <div className="card-body">
        {/* Forms */}
        {activeTab === "user" && (
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label>Username</label>
              <input type="text" name="u_user" value={adminForm.u_user} onChange={handleChange(setAdminForm)} className="form-control" />
            </div>
            <div className="mb-3">
              <label>Password</label>
              <input type="password" name="u_pass" value={adminForm.u_pass} onChange={handleChange(setAdminForm)} className="form-control" />
            </div>
            <div className="mb-3">
              <label>First Name</label>
              <input type="text" name="u_fname" value={adminForm.u_fname} onChange={handleChange(setAdminForm)} className="form-control" />
            </div>
            <button type="submit" className="btn btn-primary mt-3">Save Admin User</button>
          </form>
        )}

        {activeTab === "standard" && (
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label>Username</label>
              <input type="text" name="su_user" value={standardForm.su_user} onChange={handleChange(setStandardForm)} className="form-control" />
            </div>
            <div className="mb-3">
              <label>Password</label>
              <input type="password" name="su_pass" value={standardForm.su_pass} onChange={handleChange(setStandardForm)} className="form-control" />
            </div>
            <div className="mb-3">
              <label>First Name</label>
              <input type="text" name="su_fname" value={standardForm.su_fname} onChange={handleChange(setStandardForm)} className="form-control" />
            </div>
            <div className="mb-3">
              <label>Position</label>
              <select name="su_position" value={standardForm.su_position} onChange={handleChange(setStandardForm)} className="form-control">
                <option value="">Select Position</option>
                <option value="Doctor">Doctor</option>
                <option value="Staff">Staff</option>
              </select>
            </div>
            <button type="submit" className="btn btn-primary mt-3">Save Standard User</button>
          </form>
        )}

        {activeTab === "doctor" && (
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label>Doctor Name</label>
              <input type="text" name="ph_name" value={doctorForm.ph_name} onChange={handleChange(setDoctorForm)} className="form-control" />
            </div>
            <div className="mb-3">
              <label>Field of Physician</label>
              <select name="ph_fieldofphysician" value={doctorForm.ph_fieldofphysician} onChange={handleChange(setDoctorForm)} className="form-control">
                <option value="">Select Field</option>
                {physicianFields.map((field, idx) => (
                  <option key={idx} value={field}>{field}</option>
                ))}
              </select>
            </div>
            <button type="submit" className="btn btn-primary mt-3">Save Doctor</button>
          </form>
        )}

        <hr className="my-4" />

        {/* Data Tables */}
        <h5 className="mb-2 text-gray-800">Admin Users</h5>
        <table className="table table-bordered mb-4">
          <thead>
            <tr>
              <th className="text-center">Username</th>
              <th className="text-center">First Name</th>
              <th className="text-center">Date Registered</th>
            </tr>
          </thead>
          <tbody>
            {adminUsers.map((u) => (
              <tr key={u.u_id}>
                <td className="text-center">{u.u_user}</td>
                <td className="text-center">{u.u_fname}</td>
                <td className="text-center">{u.date_registered}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <h5 className="mb-2 text-gray-800">Standard Users</h5>
        <table className="table table-bordered mb-4">
          <thead>
            <tr>
              <th className="text-center">Username</th>
              <th className="text-center">First Name</th>
              <th className="text-center">Position</th>
              <th className="text-center">Date Added</th>
            </tr>
          </thead>
          <tbody>
            {standardUsers.map((u) => (
              <tr key={u.su_id}>
                <td className="text-center">{u.su_user}</td>
                <td className="text-center">{u.su_fname}</td>
                <td className="text-center">{u.su_position}</td>
                <td className="text-center">{u.date_created}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <h5 className="mb-2 text-gray-800">Doctors</h5>
        <table className="table table-bordered">
          <thead>
            <tr>
              <th className="text-center">Doctor Name</th>
              <th className="text-center">Field</th>
              <th className="text-center">Date Added</th>
            </tr>
          </thead>
          <tbody>
            {doctors.map((d) => (
              <tr key={d.id}>
                <td className="text-center">{d.name}</td>
                <td className="text-center">{d.field}</td>
                <td className="text-center">{d.date_added}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AddUser;
