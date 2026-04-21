import { useState } from "react";
import JoinRoom from "./components/JoinRoom";
import ChatRoom from "./components/ChatRoom";
import "./App.css";

function App() {
  const [user, setUser] = useState(null);

  return (
    <div className="app">
      {!user
        ? <JoinRoom onJoin={setUser} />
        : <ChatRoom user={user} onLeave={() => setUser(null)} />
      }
    </div>
  );
}

export default App;