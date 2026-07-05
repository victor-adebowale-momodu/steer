import {
    defineServer,
    defineRoom,
    monitor,
    playground,
    createRouter,
    createEndpoint,
} from "colyseus";

import { RaceRoom } from "./rooms/RaceRoom.js";

const server = defineServer({
    rooms: {
        race: defineRoom(RaceRoom),
    },
});

export default server;
