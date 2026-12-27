import Color from "../Color.js";
import { Vec2 } from "../Vector.js";
import { VIEW, lamp, wall } from "./helpers.js";

export default {
    name: "Room",
    view: VIEW,
    build: () => [
        lamp("light", Vec2()),
        wall("left", Vec2(-1.5, -1.5), Vec2(-1.5, 1.5), Color.RED),
        wall("right", Vec2(1.5, 1.5), Vec2(1.5, -1.5), Color.GREEN),
        wall("top", Vec2(-1.5, 1.5), Vec2(1.5, 1.5)),
        wall("wall-1", Vec2(-0.5, -0.5), Vec2(0, -0.5), Color.BLUE),
        wall("wall-2", Vec2(0.5, -1), Vec2(1.0, -1), Color.BLUE),
    ]
};
