const express = require("express");
const app = express();
const http = require("http").createServer(app);
const io = require("socket.io")(http);

app.use(express.static("public"));

io.on("connection", (socket) => {

    socket.on("join-room", roomId => {
        socket.join(roomId);
        console.log("User joined room:", roomId);

        socket.to(roomId).emit("user-connected");

        socket.on("offer", data => {
            socket.to(roomId).emit("offer", data);
        });

        socket.on("answer", data => {
            socket.to(roomId).emit("answer", data);
        });

        socket.on("candidate", data => {
            socket.to(roomId).emit("candidate", data);
        });

        socket.on("location", data => {
            socket.to(roomId).emit("location", data);
        });

        socket.on("disconnect", () => {
            socket.to(roomId).emit("user-disconnected");
        });
    });

});

http.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
