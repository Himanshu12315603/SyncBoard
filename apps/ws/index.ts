import ws, { WebSocketServer } from "ws";
import { prisma } from "db/client";

const server = new WebSocketServer({ port: 3002 });


const ROOMS: Record<string, {id: string, socket: WebSocket} []> = {

    // room1: [{ id: "1", socket: ws }, { id: "2", socket: ws }],
};


server.on("connection", (socket) => {

    let joinedRoom = null;

    socket.on("message", (message) => {

        const parsedData = JSON.parse(message.toString());

        if(parsedData.type === "join") {

            joinedRoom = parsedData.boardId;

            const boardId = parsedData.boardId;

            if(!ROOMS[boardId]) {
                ROOMS[boardId] = [];
            }
            const newUserId = Math.random();

            for(let i = 0; i < ROOMS[boardId].length; i++) {
                const user = ROOMS[boardId][i];

                user?.socket.send(JSON.stringify({
                    type: "join",
                    userId: newUserId
                }));
            }

            // socket.join(boardId);
            ROOMS[boardId]?.push({userId: newUserId, socket: socket});

            socket.send(JSON.stringify({
                type: "initial_state",
                users: ROOMS[boardId].filter(x => x.id != newUserId).map(u => u.id)
            }))

        }
        
    })
    socket.on("close", () => {
        Object.keys(ROOMS).map(([roomId, users]) => {

            const userExists = users.find(u => u.socket == socket))

            if(userExists) {
                users = users.filter(x => x.socket == socket);

                users.forEach(({socket}) => socket.send(JSON.stringify({
                    type: "leave",
                    userId: userExists.id
                })))
            }

        })
    })

