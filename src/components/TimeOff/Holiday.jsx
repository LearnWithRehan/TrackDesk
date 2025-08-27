import React, { useState } from "react";
import "./Holiday.css";
import { FaTrash, FaEdit } from "react-icons/fa";
import AddHolidayModal from "./AddHolidayModal"; // Modal import

const Holiday = () => {
  const [holidays, setHolidays] = useState([
    {
      id: 1,
      title: "Raksha Bandhan",
      date: "09-08-2025",
      description: "Raksha Bandhan",
      type: "Public Holiday",
    },
  ]);

  const [showModal, setShowModal] = useState(false);

  const handleAddHoliday = (newHoliday) => {
    setHolidays([...holidays, { id: holidays.length + 1, ...newHoliday }]);
    setShowModal(false);
  };

  return (
    <div className="holiday-container">
      <div className="holiday-header">
        <div className="entries-dropdown">
          <select>
            <option>50</option>
            <option>100</option>
            <option>200</option>
          </select>
        </div>

        <span>Entries Per Page</span>

        <div className="search-box">
          <label>Search:</label>
          <input type="text" placeholder="search" />
        </div>

        <button className="add-holiday-btn" onClick={() => setShowModal(true)}>
          + Add Holiday
        </button>
      </div>

      <div className="holiday-table-wrapper">
        <table className="holiday-table">
          <thead>
            <tr>
              <th>TITLE</th>
              <th>DATE</th>
              <th>DESCRIPTION</th>
              <th>HOLIDAY TYPE</th>
              <th>ACTION</th>
            </tr>
          </thead>
          <tbody>
            {holidays.map((holiday) => (
              <tr key={holiday.id}>
                <td>{holiday.title}</td>
                <td>{holiday.date}</td>
                <td>{holiday.description}</td>
                <td>{holiday.type}</td>
                <td className="action-buttons">
                  <button className="edit-btn">
                    <FaEdit />
                  </button>
                  <button className="delete-btn">
                    <FaTrash />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="entry-info">
        Showing 1 to {holidays.length} of {holidays.length} entry
      </div>

      <div className="pagination">
        <button>{'«'}</button>
        <button>{'‹'}</button>
        <button className="active">1</button>
        <button>{'›'}</button>
        <button>{'»'}</button>
      </div>

      {/* Modal Component */}
      <AddHolidayModal show={showModal} onClose={() => setShowModal(false)} onSave={handleAddHoliday} />
    </div>
  );
};

export default Holiday;
