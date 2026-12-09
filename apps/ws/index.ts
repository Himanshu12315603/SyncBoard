
import { WebSocketServer, WebSocket } from "ws";
import { prisma } from "db/client";

const server = new WebSocketServer({ port: 3002 });

const ROOMS: Record<string, { id: number; socket: WebSocket }[]> = {};

server.on("connection", (socket) => {

    let joinedRoom: string | null = null;

    socket.on("message", (message) => {

        const parsedData = JSON.parse(message.toString());

        if (parsedData.type === "join") {

            joinedRoom = parsedData.boardId;

            const boardId = parsedData.boardId;

            if (!ROOMS[boardId]) {
                ROOMS[boardId] = [];
            }

            const newUserId = Math.random();

            for (const user of ROOMS[boardId]) {
                user.socket.send(JSON.stringify({
                    type: "join",
                    userId: newUserId
                }));
            }

            ROOMS[boardId].push({
                id: newUserId,
                socket
            });

            socket.send(JSON.stringify({
                type: "initial_state",
                users: ROOMS[boardId]
                    .filter(x => x.id !== newUserId)
                    .map(u => u.id)
            }));
        }
    });

    socket.on("close", () => {

        Object.entries(ROOMS).forEach(([roomId, users]) => {

            const userExists = users.find(u => u.socket === socket);

            if (userExists) {

                ROOMS[roomId] = users.filter(
                    x => x.socket !== socket
                );

                ROOMS[roomId].forEach(({ socket }) => {
                    socket.send(JSON.stringify({
                        type: "leave",
                        userId: userExists.id
                    }));
                });
            }
        });
    });
});
