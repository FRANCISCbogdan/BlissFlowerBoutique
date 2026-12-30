import {
  Box3,
  DoubleSide,
  ExtrudeGeometry,
  Group,
  Mesh,
  MeshStandardMaterial,
  Vector3,
} from "three";
import { SVGLoader } from "three/addons/loaders/SVGLoader.js";
import { METAL } from "./settings";

/** Raza logo-ului în fișierul SVG. O aducem la 1, unitatea scenei. */
const SVG_RADIUS = 150;
/** Mijlocul desenului nu este mijlocul cercului; îl mutăm cu atât. */
const CENTER_SHIFT = 14;
/** Formele mai scunde de atât sunt textul mic, care primește mai puțină grosime. */
const SMALL_SHAPE_HEIGHT = 16;

/** Face din SVG un logo metalic cu grosime, centrat în origine, cu raza 1. */
export function createLogo(svg: string) {
  const material = new MeshStandardMaterial({
    color: METAL.color,
    metalness: 1,
    roughness: METAL.roughness,
    emissive: METAL.emissive,
    side: DoubleSide,
  });

  const letters = new Group();
  const geometries: ExtrudeGeometry[] = [];
  for (const path of new SVGLoader().parse(svg).paths) {
    for (const shape of path.toShapes()) {
      const heights = shape.getPoints(2).map((point) => point.y);
      const isSmall = Math.max(...heights) - Math.min(...heights) < SMALL_SHAPE_HEIGHT;
      const geometry = new ExtrudeGeometry(shape, {
        depth: isSmall ? 1.5 : 9,
        curveSegments: 3,
        bevelEnabled: true,
        bevelThickness: isSmall ? 0.4 : 1.1,
        bevelSize: isSmall ? 0.12 : 0.45,
        bevelSegments: 3,
      });
      const mesh = new Mesh(geometry, material);
      if (isSmall) mesh.position.z = 4;
      geometries.push(geometry);
      letters.add(mesh);
    }
  }

  const center = new Box3().setFromObject(letters).getCenter(new Vector3());
  center.x -= CENTER_SHIFT;
  letters.children.forEach((mesh) => mesh.position.sub(center));
  // În SVG, y crește în jos; în scenă, în sus. De aici minusul.
  letters.scale.set(1 / SVG_RADIUS, -1 / SVG_RADIUS, 1 / SVG_RADIUS);

  // Rotim grupul de afară, ca centrarea literelor să rămână neatinsă.
  const group = new Group();
  group.add(letters);

  return {
    group,
    dispose() {
      geometries.forEach((geometry) => geometry.dispose());
      material.dispose();
    },
  };
}
