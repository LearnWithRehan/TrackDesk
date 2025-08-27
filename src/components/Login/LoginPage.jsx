import React, { useState } from "react";
import "./login.css";
import { Link } from "react-router-dom";

const LoginPage = ({ onLoginSuccess }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    // ✅ Dummy login check
    if (email === "admin@example.com" && password === "admin123") {
      onLoginSuccess(); // 👈 login success callback
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <div className="logo">PetalsTrack</div>
        <h2>Sign in</h2>
        <form onSubmit={handleSubmit}>
          <label>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>
          <div className="password-container">
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <span
              onClick={() => setShowPassword(!showPassword)}
              className="eye-icon"
            >
              {showPassword ? "🙈" : "👁️"}
            </span>
          </div>

          <div className="forgot-password">
            <a href="#">Forgot Password?</a>
          </div>

          <button type="submit">Sign in</button>

          {/* ✅ Add signup message */}
         <div className="signup-text">
            Don’t have an account? <Link to="/register">Get Started for Free</Link>
           </div>
          
  
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
