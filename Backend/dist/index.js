import { WebSocketServer, WebSocket } from "ws";
const wss = new WebSocketServer({ port: 8080 });
let allSockets = [];
wss.on("connection", (socket) => {
    console.log("user connected");
    socket.on("message", (message) => {
        // @ts-ignore
        const parsedMsg = JSON.parse(message); // converts message(type : string) into object
        if (parsedMsg.type == "join") {
            console.log("user joined room : " + parsedMsg.payload.roomId);
            allSockets.push({
                socket,
                room: parsedMsg.payload.roomId,
            });
        }
        if (parsedMsg.type == "chat") {
            console.log("user wants to chat");
            const currentUserRoom = allSockets.find((x) => x.socket == socket)?.room;
            allSockets.forEach((x) => {
                if (x.room == currentUserRoom) {
                    x.socket.send(parsedMsg.payload.message);
                }
            });
        }
    });
});
//# sourceMappingURL=index.js.map