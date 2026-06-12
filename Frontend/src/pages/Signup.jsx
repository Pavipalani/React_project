import React, { useState } from "react";
import "../components/page.min.css";
import axios from 'axios';
import {useNavigate} from "react-router-dom";
function Signup() {
  const nav= useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  if (formData.password !== formData.confirmPassword) {
    alert("Passwords do not match");
    return;
  }

  try {
    const response = await axios.post(
      `${import.meta.env.VITE_API_URL}/signup`,
      {
        name: formData.name,
        email: formData.email,
        password: formData.password,
      }
    );

    alert(response.data.message);
    console.log(response.message);

  } catch (error) {
    console.log(error);
  }
};

  return (
    <div className="auth-container">
      <div className="auth-card row">

        <div className="col-md-6 left-panel">
          <div>
            <h1>Create Account</h1>
            <p>Join us and start your experience.</p>
          </div>
        </div>

        <div className="col-md-6 form-panel">
          <h2 className="mb-4 text-center">Signup</h2>

          <form onSubmit={handleSubmit}>

            <div className="mb-3">
              <label>Full Name</label>
              <input
                type="text"
                className="form-control"
                name="name"
                placeholder="Enter full name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label>Email</label>
              <input
                type="email"
                className="form-control"
                name="email"
                placeholder="Enter email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label>Password</label>
              <input
                type="password"
                className="form-control"
                name="password"
                placeholder="Create password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label>Confirm Password</label>
              <input
                type="password"
                className="form-control"
                name="confirmPassword"
                placeholder="Confirm password"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className="btn btn-primary w-100">
              Signup
            </button>

            <p className="text-center mt-3">
              Already have an account?{" "}
              <span className="switch-link" onClick={()=> nav("/login")}>
                Login
              </span>
            </p>

          </form>
        </div>

      </div>
    </div>
  );
}

export default Signup;