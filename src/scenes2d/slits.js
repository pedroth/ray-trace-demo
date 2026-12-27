import Color from "../Color.js";
import { Vec2 } from "../Vector.js";
import { VIEW, lamp, wall } from "./helpers.js";

export default {
    name: "Two slits",
    view: { ...VIEW, scale: 4 },
    build: () => [
        lamp("light", Vec2(-2.2, 0), Color.WHITE, 0.4),
        // screen with two openings
        wall("screen-bottom", Vec2(-0.8, -4), Vec2(-0.8, -1)),
        wall("screen-middle", Vec2(-0.8, -0.5), Vec2(-0.8, 0.5)),
        wall("screen-top", Vec2(-0.8, 1), Vec2(-0.8, 4)),
        wall("target", Vec2(2.5, -3), Vec2(2.5, 3), Color.CYAN),
    ]
};
