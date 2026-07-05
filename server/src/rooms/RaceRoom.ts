import { Client, Room } from "colyseus";
import Matter from "matter-js";

const REFRESH_RATE = 120;

export class RaceRoom extends Room {
    engine: Matter.Engine;
    tick = 0;

    onCreate() {
        this.engine = Matter.Engine.create();
        this.engine.gravity.y = 0;

        this.setSimulationInterval(() => this.update());
    }

    update() {
        Matter.Engine.update(this.engine, 1000 / REFRESH_RATE);
        this.tick++;

        if (this.tick % REFRESH_RATE === 0) {
            console.log(`Engine ticking. Tick: ${this.tick}`);
        }
    }

    onJoin(client: Client) {
        console.log(client.sessionId, "joined!");
    }
}
