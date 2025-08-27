import React, { useState } from "react";
import "./AddLeaveModal.css";

const AddLeaveModal = ({ show, onClose }) => {
  const [leaveDate, setLeaveDate] = useState("");

  if (!show) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <div className="modal-header">
          <h2>Add Leave</h2>
          <button className="close-btn" onClick={onClose}>
            &times;
          </button>
        </div>

        <form className="modal-form">
          {/* Leave Date Picker */}
          <div className="form-group">
            <label>📅 Select a Leave Date *</label>
            <input
              type="date"
              value={leaveDate}
              onChange={(e) => setLeaveDate(e.target.value)}
              className="date-input"
              required
            />
            {!leaveDate && <div className="error-msg">Leave date is required</div>}
          </div>

          {/* Select User */}
          <div className="form-group">
            <label>Select user</label>
            <select>
              <option>Me</option>
              <option>Ajay Singh</option>
              <option>Alok Kumar</option>
              <option>Amit Mishra</option>
              <option>Ankit Mishra</option>
              <option>Gyanendra Tiwari</option>
              <option>Om Babu Prshad</option>
              <option>Rehan Khan</option>
              <option>Nitin Khanna</option>
              <option>Sachin Tyagi</option>
            </select>
          </div>

          {/* Leave Type */}
          <div className="form-group">
            <label>Leave Type*</label>
            <select>
              <option>Medical Emergency</option>
              <option>Planned Leave</option>
              <option>Personal Leave</option>
              <option>Educationl Leave</option>
              <option>Vacation Leave</option>
              <option>Other</option>
            </select>
          </div>

          {/* Valid Reason */}
          <div className="form-group">
            <label>Valid Reason*</label>
            <textarea placeholder="Write here..." rows="3" />
          </div>

          {/* Footer Buttons */}
          <div className="modal-footer">
            <button type="button" className="cancel-btn" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="save-btn">
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddLeaveModal;
