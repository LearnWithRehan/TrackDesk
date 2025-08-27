import React, { useState } from "react";
import "./AddHolidayModal.css";

const AddHolidayModal = ({ show, onClose, onSave }) => {
  const [holidayDate, setHolidayDate] = useState("");
  const [title, setTitle] = useState("");
  const [type, setType] = useState("");
  const [description, setDescription] = useState("");

  if (!show) return null;

  const handleSubmit = (e) => {
    e.preventDefault();

    const newHoliday = {
      title,
      date: holidayDate,
      type,
      description,
    };

    onSave(newHoliday);
  };

  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <div className="modal-header">
          <h2>Add Holiday</h2>
          <button className="close-btn" onClick={onClose}>
            &times;
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-group">
            <label>Holiday Date*</label>
            <input
              type="date"
              value={holidayDate}
              onChange={(e) => setHolidayDate(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Title Holiday*</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter name"
              required
            />
          </div>

          <div className="form-group">
            <label>Holiday Type*</label>
            <select value={type} onChange={(e) => setType(e.target.value)} required>
              <option value="">-- Select Type --</option>
              <option value="Public Holiday">Public Holiday</option>
              <option value="Optional Holiday">Optional Holiday</option>
              <option value="Company Holiday">Company Holiday</option>
            </select>
          </div>

          <div className="form-group">
            <label>Description*</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Enter description"
              rows="3"
              required
            />
          </div>

          <div className="modal-footer">
            <button type="submit" className="save-btn">
              Save
            </button>
            <button type="button" className="cancel-btn" onClick={onClose}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddHolidayModal;
