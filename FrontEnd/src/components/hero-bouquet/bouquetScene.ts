import {
  Mesh,
  OrthographicCamera,
  PlaneGeometry,
  Scene,
  ShaderMaterial,
  TextureLoader,
  Vector2,
  WebGLRenderer,
} from "three";

interface BouquetSceneOptions {
  canvas: HTMLCanvasElement;
  photoUrl: string;
  depthUrl: string;
  getProgress: () => number;
}

const MAX_PIXEL_RATIO = 2;

// 1.08 = canvasul e cu 8% mai mare decât poza (vezi HeroBouquet).
const vertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = (uv - 0.5) * 1.08 + 0.5;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

// Harta de adâncime: alb = aproape, negru = departe. Ce e aproape se mută mai mult.
const fragmentShader = /* glsl */ `
  varying vec2 vUv;
  uniform sampler2D photo;
  uniform sampler2D depth;
  uniform vec2 shift;
  void main() {
    vec2 p = vUv;
    for (int i = 0; i < 4; i++) {
      p = vUv - shift * (texture2D(depth, clamp(p, 0.0, 1.0)).r - 0.45);
    }
    if (p.x < 0.0 || p.y < 0.0 || p.x > 1.0 || p.y > 1.0) discard;
    vec4 color = texture2D(photo, p);
    if (color.a < 0.01) discard;
    gl_FragColor = color;
  }
`;

/** Pornește scena și întoarce funcția care o oprește și eliberează memoria. */
export async function createBouquetScene({
  canvas,
  photoUrl,
  depthUrl,
  getProgress,
}: BouquetSceneOptions): Promise<() => void> {
  const loader = new TextureLoader();
  const [photo, depth] = await Promise.all([
    loader.loadAsync(photoUrl),
    loader.loadAsync(depthUrl),
  ]);

  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: false });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, MAX_PIXEL_RATIO));

  const shift = new Vector2();
  const geometry = new PlaneGeometry(1, 1);
  const material = new ShaderMaterial({
    uniforms: { photo: { value: photo }, depth: { value: depth }, shift: { value: shift } },
    transparent: true,
    vertexShader,
    fragmentShader,
  });
  const scene = new Scene();
  scene.add(new Mesh(geometry, material));
  const camera = new OrthographicCamera(-0.5, 0.5, 0.5, -0.5, 0, 2);
  camera.position.z = 1;

  const pointer = new Vector2();
  const smoothed = new Vector2();
  const onPointerMove = (event: PointerEvent) => {
    pointer.set(
      (event.clientX / window.innerWidth) * 2 - 1,
      (event.clientY / window.innerHeight) * 2 - 1,
    );
  };

  const render = (time: number) => {
    smoothed.lerp(pointer, 0.06);
    shift.set(
      smoothed.x * 0.035 + Math.sin(time / 1500) * 0.018,
      -smoothed.y * 0.025 + (getProgress() - 0.3) * 0.06,
    );
    renderer.render(scene, camera);
  };

  // clientWidth ignoră transformările din scroll, deci canvasul nu se realocă la zoom.
  const resize = new ResizeObserver(() => {
    renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
    render(performance.now());
  });
  // Nu desenăm cât timp buchetul nu se vede.
  const visibility = new IntersectionObserver(([entry]) => {
    renderer.setAnimationLoop(entry.isIntersecting ? render : null);
  });

  renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
  render(performance.now());
  resize.observe(canvas);
  visibility.observe(canvas);
  window.addEventListener("pointermove", onPointerMove, { passive: true });

  return () => {
    window.removeEventListener("pointermove", onPointerMove);
    resize.disconnect();
    visibility.disconnect();
    renderer.setAnimationLoop(null);
    geometry.dispose();
    material.dispose();
    photo.dispose();
    depth.dispose();
    renderer.dispose();
  };
}
