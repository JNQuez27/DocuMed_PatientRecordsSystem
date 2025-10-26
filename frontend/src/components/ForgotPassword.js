import React, { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import API_BASE from "../services/api";

function ForgotPassword() {
  const [username, setUsername] = useState("");
  const [message, setMessage] = useState("");

  const handleReset = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const res = await axios.post(`${API_BASE}/forgotPassword.php`, {
        username,
      });
      setMessage(res.data.message);
    } catch (err) {
      console.error("Error resetting password:", err);
      setMessage("Server error. Try again later.");
    }
  };

  return (
    <div className="d-flex align-items-center justify-content-center vh-100 bg-light">
      <div className="card shadow p-4" style={{ width: "380px" }}>
        <h3 className="text-center text-primary mb-4">Forgot Password</h3>
        <form onSubmit={handleReset}>
          <div className="form-group mb-3">
            <label>Username</label>
            <input
              type="text"
              className="form-control"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>
          <button type="submit" className="btn btn-primary w-100">
            Reset Password
          </button>
        </form>
        {message && (
          <div className="alert alert-info text-center mt-3 p-2">
            {message}
          </div>
        )}
        <div className="text-center mt-3">
          <Link to="/login" className="text-primary">
            Back to Login
          </Link>
        </div>
      </div>
    </div>
  );
}

export default ForgotPassword;
