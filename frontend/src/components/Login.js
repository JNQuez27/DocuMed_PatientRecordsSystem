//Login.js
import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import "../css/blue-theme.css"; // make sure this sets your blue gradient
import API_BASE from "../services/api";

function Login() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

    const handleLogin = async (e) => {
      e.preventDefault();
      setError("");
      try {
        const res = await axios.post(`${API_BASE}/login.php`, { username, password });
        if (res.data.success) {
          localStorage.setItem("user", JSON.stringify(res.data.user));
          navigate("/dashboard"); // Admin dashboard
        } else {
          setError(res.data.message || "Invalid credentials");
        }
      } catch (err) {
        console.error(err);
        setError("Login failed. Check connection.");
      }
    };


  return (
    <div className="bg-gradient-blue d-flex justify-content-center align-items-center vh-100">
      <div className="card o-hidden border-0 shadow-lg my-5" style={{ maxWidth: "450px", width: "100%" }}>
        <div className="card-body p-4">
          <div className="text-center mb-4">
            <img
              src="/assets/logo.png"
              alt="Hospital Logo"
              width="70"
              height="70"
               className="mb-2 rounded-circle shadow-sm"
            />

            <h6 className="fw-bold">Basta Hospital</h6>
            <h1 className="h4 text-primary mb-3">Patient Record Management System</h1>
          </div>

          <form onSubmit={handleLogin}>
            <div className="form-group mb-3">
              <label className="fw-bold">Username</label>
              <input
                type="text"
                className="form-control"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>
            <div className="form-group mb-3">
              <label className="fw-bold">Password</label>
              <input
                type="password"
                className="form-control"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            {error && <div className="text-danger text-center mb-3">{error}</div>}

            <button type="submit" className="btn btn-primary w-100 mb-3">
              Login
            </button>
          </form>

          <div className="text-center">
            <Link to="/forgot-password" className="small text-primary">
              Forgot Password?
            </Link>
          </div>
          <div className="text-center mt-2">
            {/* Redirect to StandardLogin route */}
            <Link to="/standard-login" className="small text-primary">
              Login to Standard Account
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;