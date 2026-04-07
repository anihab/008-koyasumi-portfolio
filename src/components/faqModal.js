import React, { useState } from "react";

const FAQModal = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState([
    { id: 1, time: "1:57 PM", user: "Hey are you home?", isUser: true },
    { id: 2, time: "1:58 PM", user: "yeah", isUser: false },
  ]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (input.trim()) {
      setMessages([
        ...messages,
        { id: messages.length + 1, time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }), user: input, isUser: true },
      ]);
      setInput("");
    }
  };

  if (!isOpen) return null;

  return (
    <div className="faq-modal-overlay" onClick={onClose}>
      <div className="faq-modal" onClick={(e) => e.stopPropagation()}>
        <button className="faq-modal-close" onClick={onClose}>✕</button>

        <div className="faq-header">
          <div className="faq-title">
            <span className="faq-number">8/3</span>
            <span className="faq-label">W</span>
          </div>
        </div>

        <div className="faq-messages">
          {messages.map((msg) => (
            <div key={msg.id} className={`message ${msg.isUser ? "user" : "other"}`}>
              <span className="time">{msg.time}</span>
              <div className="bubble">{msg.user}</div>
            </div>
          ))}
        </div>

        <div className="faq-input-container">
          <input
            type="text"
            placeholder="Enter message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleSend()}
            className="faq-input"
          />
          <button className="faq-send" onClick={handleSend}>
            <span style={{ fontSize: "24px" }}>💬</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default FAQModal;