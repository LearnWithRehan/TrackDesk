import React, { useState } from "react";
import ContentBodyHeader from "../contentBodyHeader";
import "./Timeline.css"; // Ensure this file exists

const Timeline = () => {
  const [selectedTab, setSelectedTab] = useState("TODAY");
  const [selectedUser, setSelectedUser] = useState("Alok Kumar");
  const [selectedDate, setSelectedDate] = useState("2025-06-07");

  const users = ["Ajay Singh","Alok Kumar", "Amit Kumar", "Ankit Mishra","Rehan","Gyanedra Tiwari","Om Babu Prashad","Sachin Tyagi","Nitin Khanna"];
  const timeWorked = "8h 29m";
  const progressPercent = 35; // Sample percentage for progress bar

  return (
    <>
      {/* <ContentBodyHeader /> */}

      <div className="timeline-container">
        <div className="timeline-header">
          <div className="tabs">
            {["TODAY", "YESTERDAY", "PAST 7 DAYS", "PAST 30 DAYS"].map((tab) => (
              <button
                key={tab}
                className={`tab-btn ${selectedTab === tab ? "active" : ""}`}
                onClick={() => setSelectedTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="filters">
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
            />
            <select
              value={selectedUser}
              onChange={(e) => setSelectedUser(e.target.value)}
            >
              {users.map((user, i) => (
                <option key={i}>{user}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="timeline-card">
          <div className="user-info">
            <div className="user-left">
              <div className="user-avatar">
                <i className="bi bi-person-circle"></i>
              </div>
              <span className="user-name">{selectedUser}</span>
            </div>
            <span className="user-time">{timeWorked}</span>
          </div>

          <div className="progress-track">
            <div
              className="progress-bar"
              style={{ width: `${progressPercent}%` }}
            ></div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Timeline;
