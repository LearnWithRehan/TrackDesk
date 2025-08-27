import "./AddTaskModal.css";

const AddTaskModal = ({ selectedProject, onClose }) => {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h4>Add task to <span style={{ color: "purple" }}>{selectedProject}</span></h4>
        
        <label>Task name*</label>
        <input type="text" placeholder="Enter task name" />

        <label>Status</label>
        <select>
          <option>New</option>
          <option>In Progress</option>
          <option>Completed</option>
          <option>Rejected</option>
        </select>

        <label>Description</label>
        <textarea placeholder="Write task description" rows="4"></textarea>

        <div className="modal-buttons">
          <button onClick={onClose}>Cancel</button>
          <button>Save</button>
        </div>
      </div>
    </div>
  );
};

export default AddTaskModal;
