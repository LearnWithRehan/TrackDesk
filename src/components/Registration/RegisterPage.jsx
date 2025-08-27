import React, { useEffect, useState } from "react";
import "./register.css";
import { Link } from "react-router-dom";

const RegisterPage = () => {
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://restcountries.com/v3.1/all?fields=name")
      .then((res) => res.json())
      .then((data) => {
        const countryList = data
          .map((country) => country.name.common)
          .sort();
        setCountries(countryList);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Failed to fetch countries:", error);
        setLoading(false);
      });
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Form submitted!");
  };

  return (
    <div className="register-container">
      <div className="register-box">
        <h2>
          Sign up for <span className="highlight">Free</span>
        </h2>
        <p className="subtitle">
          Start your 14-day free trial. No Credit Card Required
        </p>

        <form onSubmit={handleSubmit}>
          <label>Company Name</label>
          <input type="text" placeholder="Enter your company name" required />

          <div className="row">
            <div style={{ flex: 1 }}>
              <label>Company Website</label>
              <input type="text" placeholder="Enter your website" required />
            </div>
            <div style={{ flex: 1 }}>
              <label>Team size</label>
              <select required>
                <option value="">Select team size</option>
                <option>1-10</option>
                <option>11-50</option>
                <option>51-200</option>
                <option>201-500</option>
                <option>501-1000</option>
                <option>1001+</option>
              </select>
            </div>
          </div>

          <div className="row">
            <div style={{ flex: 1 }}>
              <label>Company phone number</label>
              <input type="text" placeholder="Phone number" required />
            </div>
            <div style={{ flex: 1 }}>
              <label>Country</label>
              <select required>
                <option value="">-- Select Country --</option>
                {loading ? (
                  <option>Loading...</option>
                ) : (
                  countries.map((country, index) => (
                    <option key={index} value={country}>
                      {country}
                    </option>
                  ))
                )}
              </select>
            </div>
          </div>

          <div className="row">
            <div style={{ flex: 1 }}>
              <label>First Name</label>
              <input
                type="text"
                placeholder="What is your first name?"
                required
              />
            </div>
            <div style={{ flex: 1 }}>
              <label>Last Name</label>
              <input
                type="text"
                placeholder="What is your last name?"
                required
              />
            </div>
          </div>

          <label>Email</label>
          <input type="email" placeholder="Enter your email" required />

          <label>Password</label>
          <input type="password" placeholder="Enter password here" required />

          <div className="checkbox-container">
            <input type="checkbox" id="agree" required />
            <label htmlFor="agree">
              I agree to <a href="#">Terms of Service</a> and{" "}
              <a href="#">Privacy Policy</a>
            </label>
          </div>

          <button type="submit">Sign up</button>
             <label htmlFor="agree" className="alreadyacc">
      Already have an account? <Link to="/login">Sign In</Link>
    </label>

        </form>
      </div>
    </div>
  );
};

export default RegisterPage;
