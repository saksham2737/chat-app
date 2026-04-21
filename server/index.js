const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");

const app = express();
app.use(cors());

const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: "http://localhost:5173", methods: ["GET", "POST"] }
});

const users = {}; // { socketId: { username, room } }

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  // User joins a room
  socket.on("join_room", ({ username, room }) => {
    socket.join(room);
    users[socket.id] = { username, room };

    // Notify room someone joined
    socket.to(room).emit("receive_message", {
      username: "System",
      message: `${username} joined the room!`,
      time: new Date().toLocaleTimeString(),
    });

    // Send updated online users list
    const roomUsers = Object.values(users).filter(u => u.room === room).map(u => u.username);
    io.to(room).emit("room_users", roomUsers);
  });

  // User sends a message
  socket.on("send_message", ({ username, room, message }) => {
    io.to(room).emit("receive_message", {
      username,
      message,
      time: new Date().toLocaleTimeString(),
    });
  });

  // User disconnects
  socket.on("disconnect", () => {
    const user = users[socket.id];
    if (user) {
      socket.to(user.room).emit("receive_message", {
        username: "System",
        message: `${user.username} left the room.`,
        time: new Date().toLocaleTimeString(),
      });
      delete users[socket.id];
      const roomUsers = Object.values(users).filter(u => u.room === user.room).map(u => u.username);
      io.to(user.room).emit("room_users", roomUsers);
    }
    console.log("User disconnected:", socket.id);
  });
});

server.listen(3001, () => console.log("Server running on port 3001"));