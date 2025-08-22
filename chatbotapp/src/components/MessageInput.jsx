import React, { useState } from "react";
// Add logic to send message mutation

const MessageInput = () => {
  const [message, setMessage] = useState("");

  const handleSend = (e) => {
    e.preventDefault();
    // Call mutation to send message
    setMessage("");
  };

  return (
    <form onSubmit={handleSend}>
      <input
        type="text"
        value={message}
        onChange={e => setMessage(e.target.value)}
        placeholder="Type your message..."
      />
      <button type="submit">Send</button>
    </form>
  );
};

export default MessageInput;