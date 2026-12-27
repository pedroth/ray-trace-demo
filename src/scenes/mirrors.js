import Color from "../Color.js";
import Scene from "../Scene.js";
import { Metallic } from "../Material.js";
import { Vec3 } from "../Vector.js";
import { ceilingLight, room, sphere } from "./helpers.js";

export default {
    name: "Hall of mirrors",
    camera: { lookAt: Vec3(1.5, 1.5, 1.0), orbit: [3.3, 0.4, 0.22] },
    build() {
        const mirror = { color: Color.ofRGB(0.9, 0.9, 0.9), material: Metallic() };
        return new Scene().add(
            ...room({
                left: mirror,
                right: mirror,
                floor: { color: Color.GRAY },
                back: { color: Color.ofRGB(0.2, 0.3, 0.8) },
            }),
            ...ceilingLight(),
            sphere("red-ball", Vec3(1.2, 0.8, 0.4), 0.4, { color: Color.RED }),
            sphere("gold-ball", Vec3(1.6, 1.9, 0.55), 0.55, { color: Color.ofRGB(1, 0.75, 0.3), material: Metallic(0.1) }),
            sphere("cyan-ball", Vec3(2.3, 1.2, 0.25), 0.25, { color: Color.CYAN })
        );
    }
};
