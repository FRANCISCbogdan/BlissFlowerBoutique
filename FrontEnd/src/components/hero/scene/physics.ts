import type { PlacedFlower } from "./field";
import { ROTATION, SPRING } from "./settings";

/*
 * Mișcarea: rotirea logo-ului și florile care se dau la o parte. Fără Three.js și fără DOM:
 * funcțiile primesc tot ce le trebuie și schimbă doar starea primită. O schimbă pe loc, nu
 * întorc una nouă, ca să nu creeze sute de obiecte la fiecare cadru.
 */

export interface Rotation {
  angle: number;
  speed: number;
  /** Impulsul rămas din scroll. */
  boost: number;
  /** Poziția scroll-ului la pasul anterior. */
  lastScroll: number;
}

export interface ScrollState {
  top: number;
  viewportHeight: number;
}

/** Cât s-a îndoit floarea, cu ce viteză se mișcă și câtă umbră îi face logo-ul. */
export interface Bend {
  x: number;
  z: number;
  speedX: number;
  speedZ: number;
  shade: number;
  phase: number;
}

const clamp = (value: number, limit: number) => Math.max(-limit, Math.min(limit, value));

export function createRotation(lastScroll: number): Rotation {
  return { angle: ROTATION.startAngle, speed: ROTATION.idleSpeed, boost: 0, lastScroll };
}

export function createBends(flowers: readonly PlacedFlower[]): Bend[] {
  return flowers.map(({ phase }) => ({ x: 0, z: 0, speedX: 0, speedZ: 0, shade: 0, phase }));
}

/** Un pas de rotire. isCalm = omul preferă mai puțină mișcare: logo-ul se oprește. */
export function stepRotation(rotation: Rotation, scroll: ScrollState, dt: number, isCalm: boolean) {
  const screensPerSecond =
    (scroll.top - rotation.lastScroll) / Math.max(dt, 0.008) / scroll.viewportHeight;
  rotation.lastScroll = scroll.top;
  rotation.boost +=
    (clamp(screensPerSecond * ROTATION.scrollBoost, ROTATION.maxSpeed) - rotation.boost) *
    Math.min(1, dt * ROTATION.boostResponse);
  // La scroll în sus, logo-ul se rotește invers.
  const direction = rotation.boost < -0.3 ? -1 : 1;
  const target = isCalm ? 0 : ROTATION.idleSpeed * direction + rotation.boost;
  rotation.speed += (target - rotation.speed) * Math.min(1, dt * ROTATION.response);
  rotation.angle += rotation.speed * dt;
}

/** Un pas pentru toate florile: logo-ul le împinge, tulpina le trage înapoi. */
export function stepBends(
  flowers: readonly PlacedFlower[],
  bends: readonly Bend[],
  { angle, speed }: Rotation,
  dt: number,
  isCalm: boolean,
) {
  // Logo-ul este un disc subțire, văzut de sus ca o linie: direcția (cos, -sin), normala (sin, cos).
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);

  flowers.forEach((flower, index) => {
    const bend = bends[index];
    const headX = flower.x + bend.x;
    const headZ = flower.z + bend.z;
    const along = headX * cos - headZ * sin;
    const distance = headX * sin + headZ * cos;
    const headY = flower.isLeaf ? -0.8 : flower.top + 0.12;
    // Cât de lat este discul la înălțimea acestei flori.
    const reach = Math.sqrt(Math.max(0, 1.06 - headY * headY));
    const thickness = 0.3 * flower.scale;

    let forceX = -bend.x * SPRING.stiffness - bend.speedX * SPRING.damping;
    let forceZ = -bend.z * SPRING.stiffness - bend.speedZ * SPRING.damping;

    if (Math.abs(along) < reach + 0.06 && Math.abs(distance) < thickness) {
      const depth = thickness - Math.abs(distance);
      const bladeSpeed = -speed * along;
      const isSwept = Math.abs(speed) > 0.05 && Math.abs(along) > 0.08;
      const side = isSwept ? Math.sign(bladeSpeed) : Math.sign(distance) || 1;
      const force = depth * SPRING.push * (0.75 + Math.min(1.2, Math.abs(speed) * 0.25));
      forceX += sin * side * force;
      forceZ += cos * side * force;
    }

    bend.phase += dt;
    if (!isCalm) {
      forceX += Math.sin(bend.phase * 1.1 + flower.x * 2) * SPRING.swayX;
      forceZ += Math.cos(bend.phase * 0.9 + flower.z * 2) * SPRING.swayZ;
    }

    bend.speedX += forceX * dt;
    bend.speedZ += forceZ * dt;
    bend.x += bend.speedX * dt;
    bend.z += bend.speedZ * dt;

    const length = Math.hypot(bend.x, bend.z);
    const maxLength = 0.12 + 0.12 * Math.min(1, flower.radius);
    if (length > maxLength) {
      bend.x *= maxLength / length;
      bend.z *= maxLength / length;
    }
    bend.shade = Math.abs(along) < reach + 0.05 ? Math.exp(-(distance * distance) / 0.018) : 0;
  });
}
