import Color from "../Color.js";
import Scene from "../Scene.js";
import { DiElectric, Metallic } from "../Material.js";
import { Vec3 } from "../Vector.js";
import { ceilingLight, room, sphere } from "./helpers.js";

export default {
    name: "Material study",
    camera: { lookAt: Vec3(1.5, 1.5, 0.8), orbit: [3.3, 0, 0.35] },
    build() {
        const orange = Color.ofRGB(1, 0.6, 0.2);
        // back row: from polished to rough metal
        const metals = [0, 0.2, 0.5, 1].map((fuzz, i) =>
            sphere(`metal-${i}`, Vec3(0.9, 0.45 + 0.7 * i, 1.0), 0.32, { color: orange, material: Metallic(fuzz) })
        );
        return new Scene().add(
            ...room({ left: { color: Color.ofRGB(0.3, 0.5, 1) }, right: { color: Color.ofRGB(1, 0.4, 0.4) }, back: { color: Color.ofRGB(0.25, 0.25, 0.3) } }),
            ...ceilingLight({ side: 1.4 }),
            ...metals,
            // front row: matte and glass
            sphere("matte", Vec3(2.0, 0.6, 0.35), 0.35, { color: Color.GREEN }),
            sphere("water", Vec3(2.0, 1.5, 0.35), 0.35, { material: DiElectric(1.33) }),
            sphere("diamond", Vec3(2.0, 2.4, 0.35), 0.35, { material: DiElectric(2.42) })
        );
    }
};
