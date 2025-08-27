import React, { useState } from "react";
import "./tasklog.css";

const Tasklog = () => {
  const [selectedUser, setSelectedUser] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [search, setSearch] = useState("");

  const taskData = [
    {
      name: "Ajay Kumar Singh",
      initials: "AS",
      project: "Somany Meeting for integration",
      task: "presentation",
      date: "27/05/2025",
      start: "02:26 PM",
      end: "03:09 PM",
      duration: "0h 43m",
    },
    {
      name: "Alok Kumar",
      initials: "AK",
      project: "AMNS-PUNE-OUTWARD",
      task: "t1",
      date: "21/06/2025",
      start: "03:42 PM",
      end: "03:54 PM",
      duration: "0h 12m",
    },
    {
      name: "Rehan Khan",
      initials: "RK",
      project: "GreenPly",
      task: "t1",
      date: "21/06/2025",
      start: "03:26 PM",
      end: "03:33 PM",
      duration: "0h 7m",
    },
    {
      name: "Gyanendra Tiwari",
      initials: "GT",
      project: "AMNS-PUNE-OUTWARD",
      task: "t1",
      date: "18/06/2025",
      start: "03:25 PM",
      end: "03:32 PM",
      duration: "0h 7m",
    },
    // Add more entries as needed...
  ];

  return (
    <div className="tasklog-container">
      <div className="tasklog-header-row">
        <div className="tasklog-header-inputs">
          <select value={selectedUser} onChange={(e) => setSelectedUser(e.target.value)}>
            <option value="">Select user</option>
            <option>Ajay Kumar Singh</option>
             <option>Alok Kumar</option>
             <option>Rehan</option>
            <option>Gyanendra</option>
             <option>Om Babu Prashad</option>
            <option>Ankit Mishra</option>
          </select>

          <select>
            <option>Custom</option>
            <option>Day</option>
            <option>Week</option>
            <option>Month</option>
            <option>Year</option>
          </select>

          <input
            type="date"
            value={fromDate}
            onChange={(e) => setFromDate(e.target.value)}
          />
          <input
            type="date"
            value={toDate}
            onChange={(e) => setToDate(e.target.value)}
          />
        </div>
        <div className="tasklog-header-button">
          <button className="submit-btn">Submit</button>
        </div>
      </div>

      <div className="tasklog-table-container">
        <div className="table-header">
          <div>
            <select>
              <option>50</option>
              <option>100</option>
            </select>
            <span> Entries Per Page</span>
          </div>
          <div>
            <label>Search: </label>
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="search"
            />
          </div>
        </div>

        <table className="tasklog-table">
          <thead>
            <tr>
              <th>MEMBER NAME</th>
              <th>PROJECT</th>
              <th>TASK</th>
              <th>DATE</th>
              <th>START</th>
              <th>END</th>
              <th>TOTAL TIME</th>
            </tr>
          </thead>
          <tbody>
            {taskData
              .filter((item) =>
                item.name.toLowerCase().includes(search.toLowerCase())
              )
              .map((item, index) => (
                <tr key={index}>
                  <td><span className="avatar">{item.initials}</span> {item.name}</td>
                  <td>{item.project}</td>
                  <td>{item.task}</td>
                  <td>{item.date}</td>
                  <td>{item.start}</td>
                  <td>{item.end}</td>
                  <td>{item.duration}</td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Tasklog;
