import Color from "../Color.js";
import Sphere from "../Sphere.js";
import Triangle from "../Triangle.js";
import { Diffuse } from "../Material.js";
import { Vec3 } from "../Vector.js";

export function triangle(name, [a, b, c], { color = Color.WHITE, material = Diffuse(), emissive = false } = {}) {
    return Triangle
        .builder()
        .name(name)
        .colors(color, color, color)
        .positions(a, b, c)
        .material(material)
        .emissive(emissive)
        .build();
}

/**
 * Two triangles for the quad a -> b -> c -> d.
 * The normal is (b - a) x (c - a): it must point to the side that receives light.
 */
export function quad(name, [a, b, c, d], options) {
    return [
        triangle(`${name}-1`, [a, b, c], options),
        triangle(`${name}-2`, [c, d, a], options),
    ];
}

export function sphere(name, position, radius, { color = Color.WHITE, material = Diffuse(), emissive = false } = {}) {
    return Sphere
        .builder()
        .name(name)
        .position(position)
        .radius(radius)
        .color(color)
        .material(material)
        .emissive(emissive)
        .build();
}

/**
 * Box [0, size]^3 with inward normals and open on the x = size side.
 * Each wall takes the options of `triangle`.
 */
export function room({ size = 3, left, right, floor, ceiling, back } = {}) {
    const s = size;
    return [
        ...quad("left", [Vec3(s, 0, s), Vec3(s, 0, 0), Vec3(), Vec3(0, 0, s)], left),
        ...quad("right", [Vec3(0, s, 0), Vec3(s, s, 0), Vec3(s, s, s), Vec3(0, s, s)], right),
        ...quad("floor", [Vec3(), Vec3(s, 0, 0), Vec3(s, s, 0), Vec3(0, s, 0)], floor),
        ...quad("ceiling", [Vec3(s, s, s), Vec3(s, 0, s), Vec3(0, 0, s), Vec3(0, s, s)], ceiling),
        ...quad("back", [Vec3(), Vec3(0, s, 0), Vec3(0, s, s), Vec3(0, 0, s)], back),
    ];
}

/**
 * Square light at height z, facing down.
 */
export function ceilingLight({ center = Vec3(1.5, 1.5, 2.9), side = 1, color = Color.WHITE } = {}) {
    const h = side / 2;
    const corner = (dx, dy) => center.add(Vec3(dx, dy, 0));
    return quad(
        "light",
        [corner(-h, -h), corner(h, -h), corner(h, h), corner(-h, h)],
        { color, emissive: true }
    );
}
