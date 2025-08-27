import React from "react";
import "./Teamdetails.css";
import { FaEye } from "react-icons/fa";

const members = [
  {
    id: 1,
    name: "Ajay Kumar Singh",
    email: "AjayKumarSingh@petalsinfotech.in",
    team: "Team1",
    hours: "00h 00m",
    status: "Approved",
  },
  {
    id: 2,
    name: "Alok Kumar",
    email: "alokkumar@petalsinfotech.in",
    team: "Team1",
    hours: "00h 00m",
    status: "Approved",
  },
  {
    id: 3,
    name: "AMIT KUMAR MISHRA",
    email: "amitmishra983952@gmail.com",
    team: "Team1",
    hours: "00h 00m",
    status: "Approved",
  },
  {
    id: 4,
    name: "GYANENDRA TIWARI",
    email: "tgyanendra9415@gmail.com",
    team: "Team1",
    hours: "00h 00m",
    status: "Approved",
  },
  {
    id: 5,
    name: "Om babu prasad",
    email: "ombabuprasad@petalsinfotech.in",
    team: "Team1",
    hours: "00h 00m",
    status: "Approved",
  },
  {
    id: 6,
    name: "Rehan Khan",
    email: "rehankhan7209658@gmail.com",
    team: "Team1",
    hours: "00h 00m",
    status: "Approved",
  },
  {
    id: 7,
    name: "Shashank Shekhar Singh",
    email: "sss12122002@gmail.com",
    team: "Team1",
    hours: "00h 00m",
    status: "Approved",
  },
  {
    id: 8,
    name: "Ankit Mishra",
    email: "ankitmishrabalrampur@gmail.com",
    team: "Team1",
    hours: "00h 00m",
    status: "Approved",
  }, 
];

const MemberList = () => {
  return (
    <div className="member-table-container">
      <table className="member-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Member details</th>
            <th>Team</th>
            <th>Hours</th>
            <th>Billing Status</th>
            <th>Billing</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {members.map((member) => (
            <tr key={member.id}>
              <td>{member.id}</td>
              <td>
                <div className="member-info">
                  <div className="member-icon">👤</div>
                  <div>
                    <div className="member-name">{member.name}</div>
                    <div className="member-email">{member.email}</div>
                  </div>
                </div>
              </td>
              <td>{member.team}</td>
              <td>{member.hours}</td>
              <td>
                <label className="switch">
                  <input type="checkbox" />
                  <span className="slider round"></span>
                </label>
              </td>
              <td></td>
              <td>
                <span className="status-badge">{member.status}</span>
              </td>
              <td>
                <FaEye className="action-icon" />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="pagination">
        <button>&laquo;</button>
        <button>&lsaquo;</button>
        <button className="active">1</button>
        <button>&rsaquo;</button>
        <button>&raquo;</button>
      </div>
      <div className="entry-count">Showing 1 to 8 of 8 entries</div>
    </div>
  );
};

export default MemberList;
