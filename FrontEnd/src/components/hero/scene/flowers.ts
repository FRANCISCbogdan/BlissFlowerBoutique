import {
  DynamicDrawUsage,
  Float32BufferAttribute,
  Group,
  InstancedBufferAttribute,
  InstancedBufferGeometry,
  Mesh,
  PlaneGeometry,
  ShaderMaterial,
  type Texture,
} from "three";
import type { PlacedFlower } from "./field";
import {
  backdropFragmentShader,
  backdropVertexShader,
  flowerFragmentShader,
  flowerVertexShader,
} from "./flowerShaders";
import type { Bend } from "./physics";

const HEAD_ROWS = 12;
const STEM_ROWS = 6;
/** Cât de jos ajunge tulpina prelungită: dincolo de marginea ecranului. */
const STEM_LENGTH = 9;
const STEM_END_V = 0.0225;

/**
 * Forma comună a tuturor florilor: partea de sus întreagă, apoi o fâșie îngustă care prelungește
 * tulpina în afara ecranului. Fâșia este îngustă ca să nu desenăm degeaba pixeli transparenți.
 */
function createFlowerShape() {
  const positions: number[] = [];
  const uvs: number[] = [];
  const addRow = (y: number, v: number, width: number) => {
    positions.push(-0.68625 * width, y, 0, 0.68625 * width, y, 0);
    uvs.push(0.5 - 0.5 * width, v, 0.5 + 0.5 * width, v);
  };
  const toY = (v: number) => 0.2306 + (v - 0.5) * 2.745;

  for (let i = 0; i <= HEAD_ROWS; i++) {
    const v = 1 - ((1 - 0.2) * i) / HEAD_ROWS;
    addRow(toY(v), v, 1);
  }
  addRow(toY(0.2), 0.2, 0.5);
  addRow(toY(0.1), 0.1, 0.5);
  for (let i = 1; i <= STEM_ROWS; i++) {
    const v = 0.1 - ((0.1 - STEM_END_V) * i) / STEM_ROWS;
    addRow(toY(0.1) - (STEM_LENGTH * i) / STEM_ROWS, v, 0.5);
  }

  const indices: number[] = [];
  for (let i = 0; i < positions.length / 6 - 1; i++) {
    if (i === HEAD_ROWS) continue; // aici se schimbă lățimea, rândurile nu se leagă
    indices.push(i * 2, i * 2 + 2, i * 2 + 1, i * 2 + 1, i * 2 + 2, i * 2 + 3);
  }
  return { positions, uvs, indices };
}

/** Toate florile într-un singur desen: aceeași formă, repetată cu altă poziție și altă imagine. */
function createFlowerGeometry(flowers: readonly PlacedFlower[]) {
  const { positions, uvs, indices } = createFlowerShape();
  const geometry = new InstancedBufferGeometry();
  geometry.setIndex(indices);
  geometry.setAttribute("position", new Float32BufferAttribute(positions, 3));
  geometry.setAttribute("uv", new Float32BufferAttribute(uvs, 2));
  geometry.instanceCount = flowers.length;

  const addInstanced = (name: string, size: number) => {
    const array = new Float32Array(flowers.length * size);
    const attribute = new InstancedBufferAttribute(array, size);
    geometry.setAttribute(name, attribute);
    return attribute;
  };
  const position = addInstanced("pos", 4);
  const cell = addInstanced("cell", 4);
  const stem = addInstanced("len", 1);
  const bend = addInstanced("bend", 3);
  bend.setUsage(DynamicDrawUsage); // singurul care se schimbă la fiecare cadru

  flowers.forEach((flower, i) => {
    const y = flower.top - (flower.isLeaf ? 0 : 0.42 * flower.scale);
    position.setXYZW(i, flower.x, y, flower.z, flower.scale);
    cell.setXYZW(i, flower.column, flower.row, flower.flip, flower.tilt);
    stem.setX(i, flower.stem);
  });
  return { geometry, bend };
}

function createBackdrop() {
  const geometry = new PlaneGeometry(14, 7).translate(0, -3.5, 0);
  const material = new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    vertexShader: backdropVertexShader,
    fragmentShader: backdropFragmentShader,
  });
  const mesh = new Mesh(geometry, material);
  mesh.position.z = -1.75;
  mesh.renderOrder = 1;
  return mesh;
}

/** Câmpul gata de pus în scenă. `sprites` este foaia cu imaginile florilor. */
export function createFlowers(flowers: readonly PlacedFlower[], sprites: Texture) {
  const { geometry, bend } = createFlowerGeometry(flowers);
  const material = new ShaderMaterial({
    transparent: true,
    premultipliedAlpha: true,
    depthWrite: false,
    uniforms: { m: { value: sprites } },
    vertexShader: flowerVertexShader,
    fragmentShader: flowerFragmentShader,
  });
  const field = new Mesh(geometry, material);
  field.frustumCulled = false; // florile sunt așezate în shader, Three.js nu știe unde sunt
  field.renderOrder = 2;

  const backdrop = createBackdrop();
  const group = new Group();
  group.add(backdrop, field);

  return {
    group,
    update(bends: readonly Bend[]) {
      bends.forEach(({ x, z, shade }, i) => bend.setXYZ(i, x, z, shade));
      bend.needsUpdate = true;
    },
    dispose() {
      geometry.dispose();
      material.dispose();
      backdrop.geometry.dispose();
      backdrop.material.dispose();
    },
  };
}
