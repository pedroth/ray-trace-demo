import Color from "../Color.js";
import { Vec2 } from "../Vector.js";
import { VIEW, disk, polar, wall } from "./helpers.js";

export default {
    name: "Neon",
    view: { ...VIEW, scale: 4 },
    build: () => {
        const neon = { radius: 0.05, emissive: true };
        const corner = i => polar(2.4, Math.PI / 2 + i * 2 * Math.PI / 3);
        return [
            // triangle of tubes, open at the corners
            ...[Color.PURPLE, Color.CYAN, Color.YELLOW].map((color, i) => {
                const a = corner(i);
                const b = corner(i + 1);
                const along = t => a.add(b.sub(a).scale(t));
                return wall(`tube-${i}`, along(0.25), along(0.75), color.scale(0.3), neon);
            }),
            disk("center", Vec2(), 0.3),
        ];
    }
};
