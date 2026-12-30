import {
  ACESFilmicToneMapping,
  ImageLoader,
  NoColorSpace,
  PerspectiveCamera,
  Scene,
  TextureLoader,
  WebGLRenderer,
  type Texture,
} from "three";
import { buildField } from "./field";
import { createFlowers } from "./flowers";
import { createLogo } from "./logo";
import { createBends, createRotation, stepBends, stepRotation } from "./physics";
import { createReflections } from "./reflections";
import { FIELDS, METAL, QUALITY, type FieldKind } from "./settings";

export interface HeroAssets {
  logoSvg: string;
  reflections: HTMLImageElement;
  sprites: Texture;
}

interface HeroSceneOptions {
  /** Elementul în care intră canvasul. */
  host: HTMLElement;
  assets: HeroAssets;
  field: FieldKind;
  isMobile: boolean;
  /** O singură imagine, fără mișcare (prefers-reduced-motion). */
  isStatic: boolean;
  /** Placa video a renunțat la scenă; se întâmplă mai ales pe telefoane. */
  onLost: () => void;
}

export interface HeroScene {
  setPaused: (isPaused: boolean) => void;
  dispose: () => void;
}

/** Cel mai lung pas de timp, în secunde. După o întrerupere, logo-ul nu sare. */
const MAX_STEP = 0.05;
/** Tangenta unghiului pe care îl vede camera, de la mijloc în sus. */
const HALF_VIEW = Math.tan(0.2443);

export async function loadHeroAssets(isMobile: boolean): Promise<HeroAssets> {
  const [logoSvg, reflections, sprites] = await Promise.all([
    fetch("/hero/bliss-logo-alb.svg").then((response) => {
      if (!response.ok) throw new Error(`Logo-ul nu s-a încărcat (${response.status}).`);
      return response.text();
    }),
    new ImageLoader().loadAsync("/hero/reflexii.jpg"),
    new TextureLoader().loadAsync(isMobile ? "/hero/cale-mobil.webp" : "/hero/cale.webp"),
  ]);
  sprites.premultiplyAlpha = true;
  sprites.anisotropy = 4;
  sprites.colorSpace = NoColorSpace;
  return { logoSvg, reflections, sprites };
}

/** Așază camera ca logo-ul să încapă și pe un telefon îngust, și pe un monitor lat. */
function frameCamera(camera: PerspectiveCamera, width: number, height: number) {
  const aspect = width / height;
  const isPortrait = aspect < 0.9;
  const distance = isPortrait
    ? 1.22 / HALF_VIEW / aspect
    : Math.max(5.6, (1.9 / HALF_VIEW / aspect) * 1.25);
  camera.aspect = aspect;
  camera.position.set(0, distance * 0.15, distance);
  camera.lookAt(0, -0.12, 0);
  // Ridică imaginea, ca jos să rămână loc pentru buton.
  camera.setViewOffset(width, height, 0, height * (isPortrait ? 0.115 : 0.035), width, height);
  camera.updateProjectionMatrix();
}

/** Construiește scena, o pornește și întoarce comenzile pentru pauză și eliberare. */
export function createHeroScene(options: HeroSceneOptions): HeroScene {
  const { host, assets, isMobile, isStatic, onLost } = options;

  // Canvasul este nou la fiecare pornire: unul al cărui context a fost eliberat nu mai merge.
  const canvas = document.createElement("canvas");
  canvas.style.cssText = "display:block;width:100%;height:100%";
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = METAL.exposure;
  let pixelRatio = Math.min(
    window.devicePixelRatio,
    isMobile ? QUALITY.maxPixelRatio.mobile : QUALITY.maxPixelRatio.desktop,
  );
  renderer.setPixelRatio(pixelRatio);

  const placed = buildField(FIELDS[options.field]);
  const bends = createBends(placed);
  const rotation = createRotation(window.scrollY);
  const flowers = createFlowers(placed, assets.sprites);
  const logo = createLogo(assets.logoSvg);
  const reflections = createReflections(renderer, assets.reflections);

  const scene = new Scene();
  scene.environment = reflections.texture;
  scene.environmentIntensity = METAL.reflections;
  scene.add(logo.group, flowers.group);
  const camera = new PerspectiveCamera(28, 1, 1, 60);

  const step = (dt: number) => {
    const scroll = { top: window.scrollY, viewportHeight: window.innerHeight };
    stepRotation(rotation, scroll, dt, isStatic);
    stepBends(placed, bends, rotation, dt, isStatic);
  };
  const draw = () => {
    logo.group.rotation.y = rotation.angle;
    flowers.update(bends);
    renderer.render(scene, camera);
  };
  const resize = () => {
    renderer.setSize(host.clientWidth, host.clientHeight, false);
    frameCamera(camera, host.clientWidth, host.clientHeight);
  };

  // Dacă dispozitivul nu ține pasul, scade rezoluția, nu fluiditatea.
  let sampledTime = 0;
  let sampledFrames = 0;
  const adaptQuality = (dt: number) => {
    sampledTime += dt;
    sampledFrames++;
    if (sampledFrames < QUALITY.sampleFrames) return;
    if (sampledTime / sampledFrames > QUALITY.slowFrame && pixelRatio > 1) {
      pixelRatio = Math.max(1, pixelRatio * QUALITY.step);
      renderer.setPixelRatio(pixelRatio);
      resize();
    }
    sampledTime = sampledFrames = 0;
  };

  let previousTime: number | null = null;
  const frame = (time: number) => {
    const elapsed = previousTime === null ? MAX_STEP : (time - previousTime) / 1000;
    const dt = Math.min(MAX_STEP, elapsed || 0.016);
    previousTime = time;
    adaptQuality(dt);
    // Doi pași mici în loc de unul mare: arcurile florilor rămân stabile.
    step(dt / 2);
    step(dt / 2);
    draw();
  };

  let isPaused = false;
  let isRunning = false;
  const updateLoop = () => {
    const shouldRun = !isStatic && !isPaused && !document.hidden;
    if (shouldRun === isRunning) return;
    isRunning = shouldRun;
    // Ce s-a derulat în pauză nu trebuie să rotească logo-ul la revenire.
    previousTime = null;
    rotation.lastScroll = window.scrollY;
    renderer.setAnimationLoop(shouldRun ? frame : null);
  };

  // Observatorul anunță și mărimea de început. Desenăm imediat, altfel canvasul clipește.
  const resizeObserver = new ResizeObserver(() => {
    if (host.clientWidth === 0) return; // pagina este ascunsă
    resize();
    draw();
  });

  if (isStatic) {
    // Lasă logo-ul să se oprească și florile să se așeze, înainte de singura imagine.
    for (let i = 0; i < 360; i++) step(1 / 120);
  }
  resize();
  draw();
  host.append(canvas);
  resizeObserver.observe(host);
  document.addEventListener("visibilitychange", updateLoop);
  canvas.addEventListener("webglcontextlost", onLost);
  updateLoop();

  return {
    setPaused(paused) {
      isPaused = paused;
      updateLoop();
    },
    dispose() {
      renderer.setAnimationLoop(null);
      resizeObserver.disconnect();
      document.removeEventListener("visibilitychange", updateLoop);
      canvas.removeEventListener("webglcontextlost", onLost);
      flowers.dispose();
      logo.dispose();
      reflections.dispose();
      assets.sprites.dispose();
      renderer.dispose();
      renderer.forceContextLoss(); // browserul permite puține contexte WebGL deodată
      canvas.remove();
    },
  };
}
