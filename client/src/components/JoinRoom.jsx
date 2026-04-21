import { useState } from "react";

const ROOMS = ["General", "Tech", "Random"];

function JoinRoom({ onJoin }) {
  const [username, setUsername] = useState("");
  const [room, setRoom] = useState("General");

  const handleJoin = () => {
    if (username.trim()) onJoin({ username: username.trim(), room });
  };

  return (
    <div className="join-container">
      <h1>💬 ChatApp</h1>
      <p>Join a room and start chatting!</p>
      <input
        type="text"
        placeholder="Enter your username..."
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleJoin()}
      />
      <div className="rooms">
        {ROOMS.map(r => (
          <button key={r} className={`room-btn ${room === r ? "active" : ""}`} onClick={() => setRoom(r)}>
            #{r}
          </button>
        ))}
      </div>
      <button className="join-btn" onClick={handleJoin}>Join Room →</button>
    </div>
  );
}

export default JoinRoom;