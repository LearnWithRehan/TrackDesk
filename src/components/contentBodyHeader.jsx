import { useState } from 'react';
import './ContentBodyHeader.css';

const ContentBodyHeader = () => {
  const [activeTab, setActiveTab] = useState('TODAY');
  const [showModal, setShowModal] = useState(false);
  const [email, setEmail] = useState('');
  const [payRate, setPayRate] = useState('');
  const [selectedTeam, setSelectedTeam] = useState('team1');

  const today = new Date();
  const [selectedDate, setSelectedDate] = useState(today.toISOString().split('T')[0]);

  const formatDate = (date) => date.toISOString().split('T')[0];

  const handleTabClick = (tab) => {
    let newDate = new Date();
    switch (tab) {
      case 'YESTERDAY':
        newDate.setDate(today.getDate() - 1);
        break;
      case 'PAST 7 DAYS':
        newDate.setDate(today.getDate() - 6);
        break;
      case 'PAST 30 DAYS':
        newDate.setDate(today.getDate() - 29);
        break;
      default:
        newDate = today;
    }

    if (tab !== 'CUSTOM') {
      setSelectedDate(formatDate(newDate));
    }

    setActiveTab(tab);
  };

  const handleDateChange = (e) => {
    setSelectedDate(e.target.value);
    setActiveTab('CUSTOM');
  };

  const handleSend = () => {
    if (!email) {
      alert('Please enter an email');
      return;
    }
    alert(`Member invited:\nEmail: ${email}\nPay Rate: ${payRate}\nTeam: ${selectedTeam}`);
    // Reset and close modal
    setEmail('');
    setPayRate('');
    setSelectedTeam('team1');
    setShowModal(false);
  };

  return (
    <div className="content-body-header">
      <div className="header-navigation">
        {['TODAY', 'YESTERDAY', 'PAST 7 DAYS', 'PAST 30 DAYS', 'CUSTOM'].map((tab) => (
          <div
            key={tab}
            className={`nav-item ${activeTab === tab ? 'active' : ''}`}
            onClick={() => handleTabClick(tab)}
          >
            {tab}
            {activeTab === tab && <span className="active-underline"></span>}
          </div>
        ))}
      </div>

      <div className="header-info">
        <div className="worked-time">
          <button className="add-members-btn" onClick={() => setShowModal(true)}>+ Add Members</button>
        </div>
      </div>

      {/* Modal Popup */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-box">
            <div className="modal-header">
              <h3>Add Members</h3>
            
            </div>

            <div className="modal-body">
              <p className="modal-subtitle">Invite via email</p>

              <div className="modal-input-row">
                <div className="modal-input-group">
                  <label>EMAIL *</label>
                  <input
                    type="email"
                    placeholder="Add an email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div className="modal-input-group">
                  <label>PAY RATE</label>
                  <input
                    type="text"
                    placeholder="Pay Rate"
                    value={payRate}
                    onChange={(e) => setPayRate(e.target.value)}
                  />
                </div>
              </div>

              <p className="invite-another">+ Invite another</p>

              <div className="modal-input-group full-width">
                <label>TEAMS</label>
                <select value={selectedTeam} onChange={(e) => setSelectedTeam(e.target.value)}>
                  <option value="team1">team1</option>
                  <option value="team2">team2</option>
                  <option value="team3">team3</option>
                </select>
              </div>
            </div>

            <div className="modal-footer">
              <button className="cancel-btn" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="save-btn" onClick={handleSend}>Send</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ContentBodyHeader;
