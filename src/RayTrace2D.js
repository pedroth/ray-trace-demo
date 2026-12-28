// 2D version of the recursive ray tracer in RayTrace.js
// Note: these functions are also sent to the web workers as source code (see CanvasWorker.js),
// so they can only use Vec2, Color, the elements of scenes2d and each other.
import Color from "./Color.js";
import { Vec2 } from "./Vector.js";
import { Line, Point, sdfIntercept } from "./scenes2d/elements.js";

/**
 * Ray with a random direction, in the half plane of the normal if one is given.
 */
export function randomRay(init, normal) {
    const theta = 2 * Math.PI * Math.random();
    let dir = Vec2(Math.cos(theta), Math.sin(theta));
    if (normal && dir.dot(normal) < 0) dir = dir.scale(-1);
    return { init, dir };
}

export function intersectScene(init, dir, scene) {
    let closest = undefined;
    let minDist = Number.MAX_VALUE;
    for (let i = 0; i < scene.length; i++) {
        const e = scene[i];
        const hit = e.interceptWith(init, dir);
        if (hit) {
            const [t, p, n] = hit;
            if (t < minDist) {
                minDist = t;
                closest = [p, n, e];
            }
        }
    }
    return closest;
}

export function rayTrace(ray, scene, options, cache) {
    const { bounces, importanceSampling, useCache } = options;
    const hit = intersectScene(ray.init, ray.dir, scene);
    if (!hit) return Color.BLACK;

    const [p, n, e] = hit;

    if (useCache) {
        const cachedColor = cache.get(p);
        if (cachedColor) return cachedColor;
    }

    const albedo = e.color;

    if (e.emissive) {
        if (useCache) cache.set(p, albedo);
        return albedo;
    }

    const directColor = importanceSampling
        ? albedo.mul(colorFromLight(p, n, scene))
        : Color.BLACK;

    if (bounces === 0) return directColor;

    const scatterRay = randomRay(p, n);
    const scatterColor = rayTrace(scatterRay, scene, { ...options, bounces: bounces - 1 }, cache);

    const cosTheta = Math.abs(n.dot(scatterRay.dir));
    const finalColor = directColor.add(albedo.mul(scatterColor).scale(cosTheta));

    if (useCache) cache.set(p, finalColor);
    return finalColor;
}

/**
 * Samples lights directly to reduce noise.
 * In 2D the area of a light is its perimeter, the falloff is 1 / distance
 * and the half circle of directions measures PI.
 */
export function colorFromLight(p, normal, scene) {
    let accColor = Color.BLACK;
    for (let i = 0; i < scene.length; i++) {
        const light = scene[i];
        if (!light.emissive) continue;

        const toLight = light.sample().sub(p);
        const dist = toLight.length();
        const dir = toLight.scale(1 / dist);

        const hit = intersectScene(p, dir, scene);
        if (!hit || !hit[2].emissive) continue;

        const cosLight = Math.abs(dir.dot(normal));
        const contribution = (light.area() * cosLight) / (dist * Math.PI);
        accColor = accColor.add(hit[2].color.scale(contribution)).clamp(0, 1);
    }
    return accColor;
}

/**
 * Simple Spatial Hash Cache
 */
export function lightColorCache(gridSpace) {
    const point2ColorMap = {};
    const point2Ite = {};
    const ans = {};

    ans.hash = (p) => {
        const x = Math.floor(p.x / gridSpace);
        const y = Math.floor(p.y / gridSpace);
        return Math.abs((x * 92837111) ^ (y * 689287499));
    };

    ans.set = (p, c) => {
        c = c.clamp(0, Color.MAX_COLOR_CLAMP);
        const h = ans.hash(p);
        point2Ite[h] = (point2Ite[h] ?? 0) + 1;
        const prevColor = point2ColorMap[h] ?? Color.BLACK;
        point2ColorMap[h] = prevColor.add(c.sub(prevColor).scale(1 / point2Ite[h]));
    };

    ans.get = (p) => {
        if (Math.random() > 0.25) return undefined;
        return point2ColorMap[ans.hash(p)];
    };

    return ans;
}

export const WORKER_DEPENDENCIES = [
    rayTrace, randomRay, intersectScene, colorFromLight, lightColorCache, Line, Point, sdfIntercept
];
