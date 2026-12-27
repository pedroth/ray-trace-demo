import Color from "../Color.js";
import { Vec2 } from "../Vector.js";
import { VIEW, lamp, wall } from "./helpers.js";

export default {
    name: "Zigzag corridor",
    view: { ...VIEW, scale: 3.5 },
    build: () => [
        lamp("light", Vec2(-2.4, -1.4), Color.WHITE.scale(0.4), 0.3),
        wall("top", Vec2(-3, 2), Vec2(3, 2)),
        wall("bottom", Vec2(-3, -2), Vec2(3, -2)),
        wall("left", Vec2(-3, -2), Vec2(-3, 2)),
        wall("right", Vec2(3, -2), Vec2(3, 2)),
        wall("baffle-1", Vec2(-1, -2), Vec2(-1, 0.8), Color.YELLOW),
        wall("baffle-2", Vec2(1, 2), Vec2(1, -0.8), Color.PURPLE),
    ]
};
