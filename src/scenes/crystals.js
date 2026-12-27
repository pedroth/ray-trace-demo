import Color from "../Color.js";
import Scene from "../Scene.js";
import { DiElectric, Diffuse, Metallic } from "../Material.js";
import { Vec3 } from "../Vector.js";
import { ceilingLight, room, triangle } from "./helpers.js";

// square bipyramid standing on its tip
function crystal(name, center, radius, height, options) {
    const ring = [[1, 0], [0, 1], [-1, 0], [0, -1]]
        .map(([x, y]) => center.add(Vec3(radius * x, radius * y, 0)));
    const top = center.add(Vec3(0, 0, height));
    const bottom = center.add(Vec3(0, 0, -height));
    return ring.flatMap((a, i) => {
        const b = ring[(i + 1) % ring.length];
        // counter-clockwise seen from outside: normals point outwards
        return [
            triangle(`${name}-top-${i}`, [a, b, top], options),
            triangle(`${name}-bottom-${i}`, [b, a, bottom], options),
        ];
    });
}

export default {
    name: "Crystals",
    camera: { lookAt: Vec3(1.5, 1.5, 1.2), orbit: [3, 0, 0.15] },
    build() {
        return new Scene().add(
            ...room({ left: { color: Color.ofRGB(0.2, 0.8, 0.8) }, right: { color: Color.ofRGB(0.8, 0.3, 0.8) } }),
            ...ceilingLight(),
            ...crystal("gold", Vec3(1.2, 0.75, 1.0), 0.45, 0.9, { color: Color.ofRGB(1, 0.75, 0.3), material: Metallic(0.05) }),
            ...crystal("glass", Vec3(2.0, 1.5, 0.9), 0.55, 0.85, { material: DiElectric(1.5) }),
            ...crystal("ruby", Vec3(1.2, 2.25, 1.2), 0.45, 0.9, { color: Color.ofRGB(1, 0.15, 0.2), material: Diffuse() })
        );
    }
};
