import { useState } from "react";
import "./ProjectListHeader.css";

const projectData = [
  { name: "AMNS-PUNE-OUTWARD", member: "AK", activeTask: 1, lastActivity: "21/06/2025", color: "#bfc4f6" },
  { name: "BALAJi Alloy Web Report", member: "SS", activeTask: 2, lastActivity: "19/06/2025", color: "#c4dedd" },
  { name: "Somany App Updation", member: "OP", activeTask: 9, lastActivity: "18/06/2025", color: "#d2d7fb" },
  { name: "Baba Sugar Application Upgrade", member: "AM", activeTask: 1, lastActivity: "13/06/2025", color: "#d2d7fb" },
  { name: "Oracle 21c", member: "AM", activeTask: 1, lastActivity: "13/06/2025", color: "#d2d7fb" },
  { name: "AMNS SERVER", member: "GT", activeTask: 1, lastActivity: "03/06/2025", color: "#ec6c6c" },
  { name: "Somany Meeting for integration", member: "AS", activeTask: 1, lastActivity: "27/05/2025", color: "#d2d7fb" },
];

const membersList = [
  { name: "Ajay Kumar Singh", initials: "AS" },
  { name: "Alok Kumar", initials: "AK" },
  { name: "AMIT KUMAR MISHRA", initials: "AM" },
  { name: "Ankit Mishra", initials: "AM" },
  { name: "Om bahu prasad", initials: "OP" },
];

const ProjectList = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [memberSearch, setMemberSearch] = useState("");
  

  const filteredProjects = projectData.filter((project) =>
    project.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredMembers = membersList.filter((member) =>
    member.name.toLowerCase().includes(memberSearch.toLowerCase())
  );

  return (
    <div className="project-list-container">
      <div className="top-controls">
        <select className="entries-dropdown">
          <option>50</option>
          <option>25</option>
          <option>10</option>
        </select>
        <span>Entries Per Page</span>

        <input
          type="text"
          className="search-input"
          placeholder="search"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <button className="create-project-btn" onClick={() => setShowModal(true)}>
          + Create Project
        </button>
      </div>

      <table className="project-table">
        <thead>
          <tr>
            <th>Project</th>
            <th>Members</th>
            <th>Active tasks</th>
            <th>Last activity</th>
            <th>Action</th>
            
          </tr>
        </thead>
        <tbody>
          {filteredProjects.map((project, index) => (
            <tr key={index}>
              <td>
                <span className="drag-icon">⣿</span> {project.name}
              </td>
              <td>
                <span
                  className="member-badge"
                  style={{ backgroundColor: project.color }}
                >
                  {project.member}
                </span>
              </td>
              <td>{project.activeTask}</td>
              <td>{project.lastActivity}</td>
              <td>
                <button className="edit-btn">✎</button>
                <button className="delete-btn">🗑</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="footer-info">
        <span>
          Showing 1 to {filteredProjects.length} of {projectData.length} entries
        </span>
        <div className="pagination-controls">
          <button>&laquo;</button>
          <button>&lsaquo;</button>
          <button className="active">1</button>
          <button>&rsaquo;</button>
          <button>&raquo;</button>
        </div>
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal-box">
            <div className="modal-header">
              <h3>Create Project</h3>
              <button className="close-btn" onClick={() => setShowModal(false)}>×</button>
            </div>

            <div className="modal-body">
              <label>Project name*</label>
              <input type="text" placeholder="Enter project name" />

              <div className="date-fields">
                <div>
                  <label>Project start date</label>
                  <input type="date" />
                </div>
                <div>
                  <label>Project end date</label>
                  <input type="date" />
                </div>
              </div>

              <label>Members or team for Project</label>
              <input
                type="text"
                placeholder="Searching members"
                value={memberSearch}
                onChange={(e) => setMemberSearch(e.target.value)}
              />

              <div className="members-section">
                <div className="members-header">
                  <strong>Members</strong>
                  <span className="select-links">
                    <a href="#">Select all</a> | <a href="#">Clear</a>
                  </span>
                </div>

                <div className="member-list">
                  {filteredMembers.map((member, i) => (
                    <label key={i} className="member-item">
                      <input type="checkbox" />
                      <span className="badge" style={{ background: "#7c3aed" }}>{member.initials}</span>
                      {member.name}
                    </label>
                  ))}
                </div>
              </div>
            </div>

            <div className="modal-footer">
              <button className="cancel-btn" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="save-btn">Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectList;
