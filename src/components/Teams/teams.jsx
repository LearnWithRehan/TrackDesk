import React, { useState } from "react";
import "./Teams.css";
import { useNavigate } from "react-router-dom";


const members = [
  { initials: "AS", name: "Ajay Kumar", designation: "Designation" },
  { initials: "AK", name: "Alok Kumar", designation: "Designation" },
  { initials: "AM", name: "AMIT KUMAR", designation: "Designation" },
  { initials: "GT", name: "GYANENDRA", designation: "Designation" },
  { initials: "OP", name: "Om babu prasad", designation: "Designation" },
  { initials: "RK", name: "Rehan Khan", designation: "Designation" },
  { initials: "SS", name: "Shashank S", designation: "Designation" },
  { initials: "AM", name: "Ankit Mishra", designation: "Designation" },
];

const Teams = () => {
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);
  const [teamName, setTeamName] = useState("");

  const handleSaveTeam = () => {
    if (teamName.trim()) {
      alert(`New team created: ${teamName}`);
      setTeamName("");
      setShowModal(false);
    }
  };

  return (
    <div className="teams-wrapper">
      <div className="team-header">
        <input type="text" placeholder="Title of teams names" className="team-title-input" />
        <button className="add-teams-btn" onClick={() => setShowModal(true)}>+ Add Teams</button>
      </div>

      {/* Modal Popup */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-box">
            <div className="modal-header">
              <h3>New Team</h3>
             
            </div>
            <div className="modal-body">
              <label className="modal-label">Team name *</label>
              <input
                type="text"
                className="modal-input"
                placeholder="Enter team name"
                value={teamName}
                onChange={(e) => setTeamName(e.target.value)}
              />
            </div>
            <div className="modal-footer">
              <button className="cancel-btn" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="save-btn" onClick={handleSaveTeam}>Save</button>
            </div>
          </div>
        </div>
      )}

      <div className="teams-body">
        <div className="left-section-wrapper">
          <div className="team-name-row">
            <h3>Team1</h3>
            <span className="member-count">👥 8</span>
          </div>

          <div className="left-section">
            <div className="team-members-box">
              {members.map((m, i) => (
                <div className="member-card" key={i}>
                  <div className="initials">{m.initials}</div>
                  <div className="name">{m.name}</div>
                  <div className="designation">{m.designation}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="right-section">
          <div className="members-header">
            <h3>All Members</h3>
             <button className="add-members-btn" onClick={() => navigate("/members")}>
  + Add Members
</button>

          </div>
          <input type="text" placeholder="Search Members..." className="search-input" />
          <div className="members-list">
            {members.map((m, i) => (
              <div className="member-card" key={i}>
                <div className="initials">{m.initials}</div>
                <div className="name">{m.name}</div>
                <div className="designation">{m.designation}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Teams;
