import Color from "../Color.js";
import { Vec2 } from "../Vector.js";
import { VIEW, disk, lamp, polar } from "./helpers.js";

export default {
    name: "RGB lamps",
    view: { ...VIEW, scale: 3.5 },
    build: () => {
        const angle = i => Math.PI / 2 + i * 2 * Math.PI / 3;
        return [
            ...[Color.RED, Color.GREEN, Color.BLUE].map((color, i) => lamp(`lamp-${i}`, polar(2, angle(i)), color, 0.15)),
            disk("center", Vec2(), 0.4),
        ];
    }
};
