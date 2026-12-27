import Color from "../Color.js";
import { Vec2 } from "../Vector.js";
import { VIEW, disk, lamp, polar } from "./helpers.js";

export default {
    name: "Pillars",
    view: { ...VIEW, scale: 4 },
    build: () => [
        lamp("light", Vec2(), Color.ofRGB(1, 0.8, 0.5), 0.3),
        ...[...Array(8)].map((_, i) => disk(`pillar-${i}`, polar(1.5, i * Math.PI / 4), 0.25)),
    ]
};
