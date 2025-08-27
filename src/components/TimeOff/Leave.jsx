import React, { useState, useEffect } from "react";
import "./Leave.css";
import AddLeaveModal from "./AddLeaveModal"; // ✅ Import modal
import { FaTrash, FaEdit } from "react-icons/fa";

const Leave = () => {
  const [leaves, setLeaves] = useState([
    {
      id: 1,
      name: "Rehan R.",
      title: "Educational Leaves",
      remarks: "[Exam]",
      addDate: "26/06/2025",
      leaveDate: "27/06/2025",
      leaveDays: "Full Day",
      status: "Approved",
    },
  ]);

  const [showModal, setShowModal] = useState(false); // ✅ Toggle for modal

  return (
    <div className="leave-container">
      <div className="leave-header">
        <div className="entries-dropdown">
          <select>
            <option>50</option>
            <option>100</option>
            <option>200</option>
          </select>
          <span>Entries Per Page</span>
        </div>
        <div className="search-box">
          <label>Search: </label>
          <input type="text" placeholder="search" />
        </div>
        <button className="add-leave-btn" onClick={() => setShowModal(true)}>
          + Add Leave
        </button>
      </div>

      {/* Table */}
      <div className="leave-table-wrapper">
        <table className="leave-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Title</th>
              <th>Remarks</th>
              <th>Add date</th>
              <th>Leave date</th>
              <th>Leave days</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {leaves.map((leave) => (
              <tr key={leave.id}>
                <td className="name-avatar">
                  <span className="avatar">
                    {leave.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </span>
                  {leave.name}
                </td>
                <td>{leave.title}</td>
                <td className="remarks">{leave.remarks}</td>
                <td>{leave.addDate}</td>
                <td>{leave.leaveDate}</td>
                <td>{leave.leaveDays}</td>
                <td>
                  <span
                    className={`status-badge ${
                      leave.status.toLowerCase() === "approved"
                        ? "approved"
                        : "pending"
                    }`}
                  >
                    {leave.status}
                  </span>
                </td>
                <td className="action-buttons">
                  <button className="edit-btn"><FaEdit /></button>
                  <button className="delete-btn"><FaTrash /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="entry-info">
        Showing 1 to {leaves.length} of {leaves.length} entries
      </div>

      <div className="pagination">
        <button>{'«'}</button>
        <button>{'‹'}</button>
        <button className="active">1</button>
        <button>{'›'}</button>
        <button>{'»'}</button>
      </div>

      {/* ✅ Modal render */}
      <AddLeaveModal show={showModal} onClose={() => setShowModal(false)} />
    </div>
  );
};

export default Leave;
