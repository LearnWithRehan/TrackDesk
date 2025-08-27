import "./TaskProcess.css";
import { useState } from "react";
import AddTaskModal from "./projects/AddTaskModal";


const TaskProcess = () => {
  const [selectedProject, setSelectedProject] = useState("AMNS-PUNE-OUTWARD");
const [showModal, setShowModal] = useState(false);
  const projects = [
    "AMNS-PUNE-OUTWARD",
    "BALAJi Alloy Web Report",
    "Somany App Updation",
    "Baba Sugar Application Upgrade",
    "Oracle 21c",
    "AMNS SERVER",
    "Somany Meeting for integration",
  ];

  // Dummy task data by project
  const taskData = {
    "AMNS-PUNE-OUTWARD": [{ id: 1, task: "T1", description: "", status: "New" }],
    "BALAJi Alloy Web Report": [],
    "Somany App Updation": [
      { id: 1, task: "S1", description: "Fix UI", status: "In Progress" },
      { id: 2, task: "S2", description: "Backend API", status: "New" },
    ],
    "Baba Sugar Application Upgrade": [
      { id: 1, task: "B1", description: "Report Module", status: "Done" },
    ],
    "Oracle 21c": [],
    "AMNS SERVER": [
      { id: 1, task: "A1", description: "Security Patch", status: "New" },
      { id: 2, task: "A2", description: "Log Cleanup", status: "Done" },
      { id: 3, task: "A3", description: "Update Backup", status: "Completed" },
    ],
    "Somany Meeting for integration": [],
  };

  const currentTasks = taskData[selectedProject] || [];

  return (
    <div className="container">
      <h3>
        <i className="bi bi-backpack4-fill"></i> Projects
      </h3>

      <div className="mainContainer">
        <div className="leftContainer">
          <input
            type="search"
            className="form-control search-bar"
            placeholder="Search projects...."
          />

          <ul className="project-list">
            {projects.map((project, index) => (
              <li
                key={index}
                className={selectedProject === project ? "active" : ""}
                onClick={() => setSelectedProject(project)}
              >
                {project}
              </li>
            ))}
          </ul>
        </div>

        <div className="rightContainer">
         <div className="task-header-top">
  <button className="add-task-btn" onClick={() => setShowModal(true)}>
    + Add new task
  </button>
</div>
{showModal && (
  <AddTaskModal
    selectedProject={selectedProject}
    onClose={() => setShowModal(false)}
  />
)}

          <div className="task-header">
            <select className="entry-select">
              <option>50</option>
              <option>100</option>
            </select>
            <span>Entries Per Page</span>

            <div className="search-box">
              <select>
                <option>All</option>
                <option>In Progress</option>
                <option>Completed</option>
                <option>Rejected</option>
              </select>
              <input type="search" placeholder="Search..." />
            </div>
          </div>

          <table className="task-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Tasks</th>
                <th>Description</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {currentTasks.length > 0 ? (
                currentTasks.map((task) => (
                  <tr key={task.id}>
                    <td>{task.id}</td>
                    <td>{task.task}</td>
                    <td>{task.description}</td>
                    <td>
                      <select defaultValue={task.status}>
                        <option>New</option>
                        <option>In Progress</option>
                        <option>Completed</option>
                        <option>Rejected</option>
                      </select>
                    </td>
                    <td>
  <div className="action-buttons">
    <button className="edit-btn">✏️</button>
    <button className="delete-btn">🗑️</button>
  </div>
</td>

                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" style={{ textAlign: "center" }}>
                    No tasks available
                  </td>
                </tr>
              )}
            </tbody>
          </table>

          <div className="pagination">
            <button>{"<<"}</button>
            <button>{"<"}</button>
            <button className="active">1</button>
            <button>{">"}</button>
            <button>{">>"}</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskProcess;
