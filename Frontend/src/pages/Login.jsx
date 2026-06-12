import React, { useState } from "react";
import "../components/page.min.css";
import axios from 'axios';
import { useNavigate } from "react-router-dom";
function Login() {
  const nav = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  try {

    const response = await axios.post(
      `${import.meta.env.VITE_API_URL}/login`,
      formData
    );
    

    alert(response.data.message);

    console.log(response.data);
    if(response.data.message ==="Login Successful"){
    localStorage.setItem(
    "user",
    JSON.stringify(response.data.user)
    );
    nav("/");
    }
  } catch (error) {
    console.log(error);
  }
};


  return (
    <div className="auth-container">
      <div className="auth-card row">

        <div className="col-md-6 left-panel">
          <div>
            <h1>Welcome Back</h1>
            <p>Login to continue your journey.</p>
          </div>
        </div>

        <div className="col-md-6 form-panel">
          <h2 className="mb-4 text-center">Login</h2>

          <form onSubmit={handleSubmit}>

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
                placeholder="Enter password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            <button className="btn btn-primary w-100">
              Login
            </button>

            <p className="text-center mt-3">
              Don't have an account?{" "}
              <span className="switch-link" 
              onClick={() => nav("/signup")} >
                Signup
              </span>
            </p>

          </form>
        </div>

      </div>
    </div>
  );
}

export default Login;







