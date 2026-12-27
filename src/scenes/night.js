import Color from "../Color.js";
import Scene from "../Scene.js";
import { Metallic } from "../Material.js";
import { Vec3 } from "../Vector.js";
import { quad, sphere } from "./helpers.js";

export default {
    name: "Night lights",
    camera: { lookAt: Vec3(0, 0, 0.4), orbit: [4, 0, 0.45] },
    build() {
        const lamp = (name, position, color) => sphere(name, position, 0.2, { color, emissive: true });
        return new Scene().add(
            // no walls: rays that escape see a black sky
            ...quad("ground", [Vec3(-3, -3, 0), Vec3(3, -3, 0), Vec3(3, 3, 0), Vec3(-3, 3, 0)]),
            lamp("red-lamp", Vec3(0.2, -1.3, 0.8), Color.RED),
            lamp("green-lamp", Vec3(-1.1, 0, 1.3), Color.GREEN),
            lamp("blue-lamp", Vec3(0.2, 1.3, 0.8), Color.BLUE),
            sphere("mirror-ball", Vec3(0, 0, 0.55), 0.55, { material: Metallic() }),
            sphere("white-ball-1", Vec3(1.0, -0.7, 0.25), 0.25),
            sphere("white-ball-2", Vec3(1.0, 0.7, 0.25), 0.25)
        );
    }
};
