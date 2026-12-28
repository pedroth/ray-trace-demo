// Note: these functions are also sent to the web workers as source code (see CanvasWorker.js),
// so they can only use Vec2, Color and each other.
import Color from "../Color.js";
import { Vec2 } from "../Vector.js";

export function sdfIntercept(init, dir, element) {
    const maxIte = 50;
    const epsilon = 1e-3;
    let p = init;
    let t = element.distanceTo(p);
    let minT = t;
    for (let i = 0; i < maxIte; i++) {
        p = init.add(dir.scale(t * 0.999));
        const d = element.distanceTo(p);
        t += d;
        if (d < epsilon) {
            return [t, p.add(dir.scale(-epsilon))];
        }
        if (d > minT) return;
        minT = d;
    }
    return;
}

export function Line(args = {}) {
    const { name, positions, color, radius, emissive } = args;
    let v, n;
    if (positions) {
        v = positions[1].sub(positions[0]);
        n = Vec2(-v.y, v.x).normalize();
    }
    const line = { name, positions, color, radius, emissive };
    line.distanceTo = (p) => {
        const x = p.sub(line.positions[0]);
        const h = Math.min(1, Math.max(0, x.dot(v) / v.dot(v)));
        return x.sub(v.scale(h)).length() - line.radius;
    };
    line.normal = (p) => {
        const epsilon = 1e-3;
        const f = line.distanceTo(p);
        const fx = line.distanceTo(p.add(Vec2(epsilon, 0)));
        const fy = line.distanceTo(p.add(Vec2(0, epsilon)));
        return Vec2((fx - f) / epsilon, (fy - f) / epsilon).normalize();
    };
    line.area = () => 2 * v.length() + 2 * Math.PI * line.radius;
    line.sample = () => {
        const r = Math.random();
        return positions[0].scale(1 - r).add(positions[1].scale(r));
    };
    line.interceptWith = (init, dir) => {
        const hit = sdfIntercept(init, dir, line);
        if (hit) return [...hit, line.normal(hit[1])];
    };
    line.serialize = () => ({
        type: "line",
        name,
        positions: positions.map(p => p.toArray()),
        color: color.toArray(),
        radius,
        emissive
    });
    line.deserialize = (json) => Line({
        name: json.name,
        radius: json.radius,
        emissive: json.emissive,
        positions: json.positions.map(p => Vec2(p[0], p[1])),
        color: Color.ofRGB(...json.color)
    });
    return line;
}

export function Point(args = {}) {
    const { name, position, color, radius, emissive } = args;
    const point = { name, position, color, radius, emissive };
    point.distanceTo = (p) => p.sub(point.position).length() - point.radius;
    point.normal = (p) => p.sub(point.position).normalize();
    point.area = () => 2 * Math.PI * point.radius;
    point.sample = () => {
        const theta = 2 * Math.PI * Math.random();
        return Vec2(
            point.radius * Math.cos(theta) + point.position.x,
            point.radius * Math.sin(theta) + point.position.y
        );
    };
    point.interceptWith = (init, dir) => {
        const hit = sdfIntercept(init, dir, point);
        if (hit) return [...hit, point.normal(hit[1])];
    };
    point.serialize = () => ({
        type: "point",
        name,
        position: position.toArray(),
        color: color.toArray(),
        radius,
        emissive
    });
    point.deserialize = (json) => Point({
        name: json.name,
        position: Vec2(json.position[0], json.position[1]),
        color: Color.ofRGB(...json.color),
        radius: json.radius,
        emissive: json.emissive
    });
    return point;
}
