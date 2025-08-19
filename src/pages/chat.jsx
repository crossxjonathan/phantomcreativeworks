import React, { useState } from "react";

const Chat = () => {
  const [isChatStarted, setIsChatStarted] = useState(false);

  const handleStartChat = () => {
    setIsChatStarted(true);
  };

  return (
    <div id="chat">
      <div className="chat-container">
        <div className="chat-title">
          <h1>Live Support Chat</h1>
        </div>

        {!isChatStarted ? (
          <div className="chat-welcome">
            <h2>Need help? Chat with us now!</h2>
            <div className="button-chat" onClick={handleStartChat}>
              <p>Start</p>
            </div>
          </div>
        ) : (
          <div className="chat-box">
            <div className="chat-message admin">
              <p>👋 Hello! How can I help you today?</p>
            </div>
            <div className="chat-input">
              <input type="text" placeholder="Type your message..." />
              <button>Send</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Chat;
