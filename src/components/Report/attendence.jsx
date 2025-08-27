import React, { useState } from "react";
import "./Attendance.css"; // You'll create this CSS file separately

const Attendance = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTab, setSelectedTab] = useState("THIS MONTH");

  const data = [
    { initials: "AS", name: "Ajay Kumar Singh", hours: "0h 0m", present: 0, absent: 30, half: 0, color: "#9ccc65" },
    { initials: "AK", name: "Alok Kumar", hours: "43h 18m", present: 13, absent: 17, half: 13, color: "#f48fb1" },
    { initials: "AM", name: "AMIT KUMAR MISHRA", hours: "44h 23m", present: 10, absent: 20, half: 10, color: "#a5d6a7" },
    { initials: "AM", name: "Ankit Mishra", hours: "17h 36m", present: 4, absent: 26, half: 4, color: "#90caf9" },
    { initials: "GT", name: "GYANENDRA TIWARI", hours: "1h 12m", present: 2, absent: 28, half: 2, color: "#aed581" },
    { initials: "OP", name: "Om Babu Prasad", hours: "40h 36m", present: 11, absent: 19, half: 11, color: "#ef9a9a" },
    { initials: "RK", name: "Rehan Khan", hours: "0h 0m", present: 0, absent: 30, half: 0, color: "#ef5350" },
    { initials: "SS", name: "Shashank Shekhar Singh", hours: "4h 19m", present: 3, absent: 27, half: 3, color: "#a5d6a7" },
     { initials: "AS", name: "Ajay Kumar Singh", hours: "0h 0m", present: 0, absent: 30, half: 0, color: "#9ccc65" },
    { initials: "AK", name: "Alok Kumar", hours: "43h 18m", present: 13, absent: 17, half: 13, color: "#f48fb1" },
    { initials: "AM", name: "AMIT KUMAR MISHRA", hours: "44h 23m", present: 10, absent: 20, half: 10, color: "#a5d6a7" },
    { initials: "AM", name: "Ankit Mishra", hours: "17h 36m", present: 4, absent: 26, half: 4, color: "#90caf9" },
    { initials: "GT", name: "GYANENDRA TIWARI", hours: "1h 12m", present: 2, absent: 28, half: 2, color: "#aed581" },
    { initials: "OP", name: "Om Babu Prasad", hours: "40h 36m", present: 11, absent: 19, half: 11, color: "#ef9a9a" },
    { initials: "RK", name: "Rehan Khan", hours: "0h 0m", present: 0, absent: 30, half: 0, color: "#ef5350" },
    { initials: "SS", name: "Shashank Shekhar Singh", hours: "4h 19m", present: 3, absent: 27, half: 3, color: "#a5d6a7" },
  ];

  const filteredData = data.filter((row) =>
    row.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="attendance-container">
      <div className="tabs">
        {["THIS MONTH", "LAST MONTH", "PAST 30 DAYS", "CUSTOM"].map((tab) => (
          <button
            key={tab}
            className={`tab-button ${selectedTab === tab ? "active" : ""}`}
            onClick={() => setSelectedTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="attendance-header">
        <select className="entry-select">
          <option>50</option>
          <option>100</option>
           <option>500</option>
            <option>1000</option>
        </select>
        <span>Entries Per Page</span>

        <div className="search-box">
          <span>Search:</span>
          <input
            type="text"
            placeholder="search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <table className="attendance-table">
        <thead>
          <tr>
            <th>Member</th>
            <th>Hours</th>
            <th>Presents</th>
            <th>Absents</th>
            <th>Half Days</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {filteredData.map((row, i) => (
            <tr key={i}>
              <td>
                <div className="avatar-name">
                  <div
                    className="avatar"
                    style={{ backgroundColor: row.color }}
                  >
                    {row.initials}
                  </div>
                  <span>{row.name}</span>
                </div>
              </td>
              <td>{row.hours}</td>
              <td>{row.present}</td>
              <td>{row.absent}</td>
              <td>{row.half}</td>
              <td>
                <button className="view-btn">
                  <i className="bi bi-eye"></i>
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="footer">
        <span>Showing 1 to {filteredData.length} of {filteredData.length} entries</span>
        <div className="pagination">
          <button>{"<<"}</button>
          <button>{"<"}</button>
          <button className="active">1</button>
          <button>{">"}</button>
          <button>{">>"}</button>
        </div>
      </div>
    </div>
  );
};

export default Attendance;
