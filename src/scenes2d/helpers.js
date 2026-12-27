import Color from "../Color.js";
import { Vec2 } from "../Vector.js";
import { Line, Point } from "./elements.js";

const THICKNESS = 0.1;

export function wall(name, from, to, color = Color.WHITE, { radius = THICKNESS, emissive = false } = {}) {
    return Line({ name, positions: [from, to], radius, color, emissive });
}

export function disk(name, position, radius, color = Color.WHITE, { emissive = false } = {}) {
    return Point({ name, position, radius, color, emissive });
}

export const lamp = (name, position, color = Color.WHITE, radius = THICKNESS) =>
    disk(name, position, radius, color, { emissive: true });

export const polar = (radius, angle) => Vec2(radius * Math.cos(angle), radius * Math.sin(angle));

export const VIEW = { center: Vec2(), scale: 5 };
