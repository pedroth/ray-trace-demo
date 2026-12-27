import Color from "../Color.js";
import Scene from "../Scene.js";
import { Alpha, DiElectric, Metallic } from "../Material.js";
import { Vec3 } from "../Vector.js";
import { ceilingLight, room, sphere, triangle } from "./helpers.js";

export default {
    name: "Cornell box",
    camera: { lookAt: Vec3(1.5, 1.5, 1.5), orbit: [3, 0, 0] },
    build() {
        return new Scene().add(
            ...room({ left: { color: Color.RED }, right: { color: Color.GREEN } }),
            ...ceilingLight(),
            sphere("sphere-1", Vec3(1.5, 0.5, 1.5), 0.25, { color: Color.PURPLE, material: Metallic(0.7) }),
            sphere("metal-sphere", Vec3(1.5, 2.5, 1.5), 0.25, { material: Metallic() }),
            sphere("glass-sphere", Vec3(1.0, 1.5, 1.0), 0.5, { material: DiElectric(3) }),
            triangle("alpha-tri", [Vec3(1, 0, 0), Vec3(0, 1, 0), Vec3(0, 0, 1)], { color: Color.YELLOW, material: Metallic() }),
            triangle("alpha-tri-2", [Vec3(3, 1, 1), Vec3(3, 2, 1), Vec3(3, 1.5, 2)], { material: DiElectric(2) }),
            sphere("alpha-sphere", Vec3(3, 1.5, 2), 0.25, { color: Color.CYAN, material: Alpha(0.25) })
        );
    }
};
