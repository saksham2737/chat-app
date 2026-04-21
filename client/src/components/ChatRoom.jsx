import { useEffect, useRef, useState } from "react";
import { io } from "socket.io-client";

const socket = io("http://localhost:3001");

function ChatRoom({ user, onLeave }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [onlineUsers, setOnlineUsers] = useState([]);
  const bottomRef = useRef(null);

  useEffect(() => {
    socket.emit("join_room", { username: user.username, room: user.room });

    socket.on("receive_message", (msg) => {
      setMessages(prev => [...prev, msg]);
    });

    socket.on("room_users", (users) => {
      setOnlineUsers(users);
    });

    return () => {
      socket.off("receive_message");
      socket.off("room_users");
    };
  }, [user]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = () => {
    if (input.trim()) {
      socket.emit("send_message", { username: user.username, room: user.room, message: input });
      setInput("");
    }
  };

  return (
    <div className="chat-container">
      <div className="sidebar">
        <h3>Online ({onlineUsers.length})</h3>
        <ul>{onlineUsers.map((u, i) => <li key={i}>{u}</li>)}</ul>
        <button className="leave-btn" onClick={onLeave}>Leave Room</button>
      </div>
      <div className="chat-main">
        <div className="chat-header">
          <h2>#{user.room}</h2>
          <p>Welcome, {user.username}!</p>
        </div>
        <div className="messages">
          {messages.map((msg, i) => (
            <div key={i} className={`message ${msg.username === user.username ? "own" : msg.username === "System" ? "system" : ""}`}>
              <div className="message-bubble">{msg.message}</div>
              {msg.username !== "System" && (
                <div className="message-meta">{msg.username} · {msg.time}</div>
              )}
            </div>
          ))}
          <div ref={bottomRef} />
        </div>
        <div className="chat-input">
          <input
            type="text"
            placeholder="Type a message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          />
          <button onClick={sendMessage}>Send</button>
        </div>
      </div>
    </div>
  );
}

export default ChatRoom;