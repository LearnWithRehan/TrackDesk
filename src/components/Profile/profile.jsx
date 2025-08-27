import React, { useState } from "react";
import "./profile.css";
import { FaAt } from "react-icons/fa";

function Profile() {
  const [activeTab, setActiveTab] = useState("companyDetails");
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    companyName: "",
    mobileNumber: "",
    birthDate: "",
    website: "http://",
    email: "",
    address: "",
    country: "",
    state: "",
    city: "",
    postalCode: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Data Submitted:", formData);
  };

  return (
    <div className="profile-container">
      <div className="sidebar">
        <div className="avatar-section">
          <div className="avatar"></div>
          <button className="upload-btn">Upload Image</button>
        </div>
        <ul className="sidebar-menu">
          <li
            className={activeTab === "companyDetails" ? "active" : ""}
            onClick={() => setActiveTab("companyDetails")}
          >
            Company Details
          </li>
          <li
            className={activeTab === "changePassword" ? "active" : ""}
            onClick={() => setActiveTab("changePassword")}
          >
            Change Password
          </li>
          <li
            className={activeTab === "myPurchases" ? "active" : ""}
            onClick={() => setActiveTab("myPurchases")}
          >
            My Purchases
          </li>
        </ul>
      </div>
    

      <div className="profile-form">
        {activeTab === "companyDetails" && (
          <>
            <h2>Profile Settings</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label>First Name*</label>
                  <input
                    type="text"
                    name="firstName"
                    placeholder="Enter first name"
                    value={formData.firstName}
                    onChange={handleChange}
                  />
                </div>
                <div className="form-group">
                  <label>Last Name*</label>
                  <input
                    type="text"
                    name="lastName"
                    placeholder="Enter last name"
                    value={formData.lastName}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Company Name*</label>
                  <input
                    type="text"
                    name="companyName"
                    placeholder="Enter company name"
                    value={formData.companyName}
                    onChange={handleChange}
                  />
                </div>
                <div className="form-group">
                  <label>Mobile Number*</label>
                  <input
                    type="tel"
                    name="mobileNumber"
                    placeholder="Enter mobile number"
                    value={formData.mobileNumber}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Birth Date</label>
                  <input
                    type="date"
                    name="birthDate"
                    value={formData.birthDate}
                    onChange={handleChange}
                  />
                </div>
                <div className="form-group">
                  <label>Website</label>
                  <input
                    type="text"
                    name="website"
                    value={formData.website}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group full-width email-input">
                  <label>Email*</label>
                  <FaAt className="email-icon" />
                  <input
                    type="email"
                    name="email"
                    placeholder="Enter email"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group full-width">
                  <label>Address</label>
                  <input
                    type="text"
                    name="address"
                    placeholder="Enter address"
                    value={formData.address}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Country</label>
                  <input
                    type="text"
                    name="country"
                    placeholder="Enter country"
                    value={formData.country}
                    onChange={handleChange}
                  />
                </div>
                <div className="form-group">
                  <label>State/Province</label>
                  <input
                    type="text"
                    name="state"
                    placeholder="Enter state or province"
                    value={formData.state}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>City</label>
                  <input
                    type="text"
                    name="city"
                    placeholder="Enter city"
                    value={formData.city}
                    onChange={handleChange}
                  />
                </div>
                <div className="form-group">
                  <label>Postal Code</label>
                  <input
                    type="text"
                    name="postalCode"
                    placeholder="Enter postal code"
                    value={formData.postalCode}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <button type="submit" className="save-btn">
                Save
              </button>
            </form>
          </>
        )}

        {activeTab === "changePassword" && (
          <>
            <h2>Change Password</h2>
            <form onSubmit={(e) => e.preventDefault()}>
              <div className="form-group full-width">
                <label>Current Password</label>
                <input type="password" placeholder="Enter current password" />
              </div>
              <div className="form-group full-width">
                <label>New Password</label>
                <input type="password" placeholder="Enter new password" />
              </div>
              <div className="form-group full-width">
                <label>Confirm New Password</label>
                <input type="password" placeholder="Confirm new password" />
              </div>
              <button type="update" className="update-btn">
                Update Password
              </button>
            </form>
          </>
        )}

        {activeTab === "myPurchases" && (
          <>
            <h2>My Purchases</h2>
            <p>No purchases available.</p>
            {/* You can add more detailed order history here later */}
          </>
        )}
      </div>
    </div>
  );
}

export default Profile;
