import Color from "../Color.js";
import Scene from "../Scene.js";
import { DiElectric } from "../Material.js";
import { Vec3 } from "../Vector.js";
import { ceilingLight, quad, room, sphere } from "./helpers.js";

export default {
    name: "Lenses",
    camera: { lookAt: Vec3(1.5, 1.5, 1.4), orbit: [2.8, 0, 0] },
    build() {
        const palette = [Color.RED, Color.WHITE, Color.BLUE, Color.WHITE, Color.YELLOW, Color.WHITE, Color.GREEN];
        const width = 3 / palette.length;
        // vertical stripes just in front of the back wall, to see the refraction
        const stripes = palette.flatMap((color, i) => {
            const y0 = i * width;
            const y1 = y0 + width;
            return quad(
                `stripe-${i}`,
                [Vec3(0.01, y0, 0), Vec3(0.01, y1, 0), Vec3(0.01, y1, 3), Vec3(0.01, y0, 3)],
                { color }
            );
        });
        return new Scene().add(
            ...room(),
            ...stripes,
            ...ceilingLight(),
            sphere("big-lens", Vec3(1.8, 1.5, 1.3), 0.6, { material: DiElectric(1.5) }),
            sphere("small-lens", Vec3(1.9, 0.7, 0.7), 0.35, { material: DiElectric(1.1) }),
            sphere("dense-lens", Vec3(1.9, 2.3, 0.7), 0.35, { material: DiElectric(2.4) })
        );
    }
};
