// src/services/socketService.js
function setupSocketHandlers(io) {
  io.on("connection", (socket) => {
    console.log("A client connected:", socket.id);

    // Example event listener
    socket.on("message", (data) => {
      console.log("Message received:", data);
      // broadcast to everyone except sender
      socket.broadcast.emit("message", data);
    });

    socket.on("disconnect", () => {
      console.log("Client disconnected:", socket.id);
    });
  });
}

module.exports = { setupSocketHandlers };
