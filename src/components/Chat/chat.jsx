import React, { useState } from 'react';
import './ChatApp.css';

const usersData = [
    { name: 'Rehan', lastMsg: 'Call me later' },
  { name: 'Alok Kumar', lastMsg: 'I am busy right now' },
  { name: 'Ajay Kumar Singh', lastMsg: 'Hello there!' },
  { name: 'AMIT KUMAR MISHRA', lastMsg: 'Meeting at 4' },
  { name: 'GYANENDRA TIWARI', lastMsg: 'Call me later' },
  { name: 'Om babu prasad', lastMsg: 'Lunch done?' },
  { name: 'Nitin', lastMsg: 'Call me later?' },
];

const Chat = () => {
  const [selectedUser, setSelectedUser] = useState(usersData[0]);
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');

  const handleSend = () => {
    if (inputValue.trim() === '') return;

    setMessages([...messages, { text: inputValue, sender: 'me', time: new Date().toLocaleTimeString() }]);
    setInputValue('');
  };

  return (
    <div className="chat-app">
      {/* Left Sidebar */}
      <div className="sidebar">
        <input className="search-input" type="text" placeholder="Search User..." />
        <button className="group-btn">+ Group</button>

        <div className="chat-list">
          {usersData.map((user, index) => (
            <div
              key={index}
              className={`chat-item ${selectedUser.name === user.name ? 'active' : ''}`}
              onClick={() => {
                setSelectedUser(user);
                setMessages([]); 
              }} 
            >
              <div className="avatar">{user.name.charAt(0)}</div>
              <div className="chat-info">
                <div className="chat-name">{user.name}</div>
                <div className="chat-lastmsg">{user.lastMsg}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right Chat Window */}
      <div className="chat-window">
        <div className="chat-header">
          <h3>{selectedUser.name}</h3>
        </div>

        <div className="chat-messages">
          {messages.map((msg, index) => (
            <div key={index} className="chat-message outgoing">
              <div className="msg-text">{msg.text}</div>
              <div className="msg-time">{msg.time}</div>
            </div>
          ))}
        </div>

        <div className="chat-input">
          <input
            type="text"
            placeholder="Write Here"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          />
          <div className="input-buttons">
            <button className="attach-btn">📎</button>
            <button className="send-btn" onClick={handleSend}>▶️</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chat;
