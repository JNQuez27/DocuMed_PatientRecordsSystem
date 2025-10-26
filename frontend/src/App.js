import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./components/Login";
import StandardLogin from "./components/standardLogin";
import Dashboard from "./components/Dashboard";
import PatientsList from "./components/PatientsList";
import PatientTable from "./components/PatientTable";
import PatientForm from "./components/PatientForm";
import ForgotPassword from "./components/ForgotPassword";
import ForgotPasswordStandard from "./components/ForgotPasswordStandard";
import StandardDashboard from "./components/StandardDashboard";
import AdmissionForm from "./components/AdmissionForm";
import OPDForm from "./components/OPDForm"; 
import "./css/blue-theme.css";

function App() {
  return (
    <Router>
      <Routes>
        {/* Admin login */}
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />

        {/* Standard login and forget pass */}
        <Route path="/standard-login" element={<StandardLogin />} />
        <Route
          path="/standard-forgot-password"
          element={<ForgotPasswordStandard />}
        />
        <Route path="/standard-dashboard" element={<StandardDashboard />} />

        {/* Other routes */}
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/admission-form/:patientId" element={<AdmissionForm />} />
        <Route path="/opd-form/:patientId" element={<OPDForm />} /> {/* ✅ New route */}
        <Route path="/patients" element={<PatientsList />} />
        <Route path="/patient-table" element={<PatientTable />} />
        <Route path="/add-patient" element={<PatientForm />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </Router>
  );
}

export default App;
