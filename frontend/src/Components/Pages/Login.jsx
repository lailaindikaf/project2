import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";
import axios from "axios";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const clickHandler = async (e) => {     
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:5007/login",
        formData
      );

      console.log("Response:", response.data);

      if (response.data.success) {
        alert("Login Successful");
        navigate("/home");
      } else {
        alert(response.data.message || "Invalid Email or Password");
      }
    } catch (error) {
      console.error("Login Error:", error);

    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h1>Login</h1>

        <form onSubmit={clickHandler}>
          <div className="input-group">
            <input
              type="email"
              placeholder="Enter Email"
              value={formData.email}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  email: e.target.value,
                })
              }
              required
            />
          </div>

          <div className="input-group">
            <input
              type="password"
              placeholder="Enter Password"
              value={formData.password}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  password: e.target.value,
                })
              }
              required
            />
          </div>

          <button type="submit">Login</button>

          <p>
            Don't have an account?
            <Link to="/"> Sign Up</Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Login;