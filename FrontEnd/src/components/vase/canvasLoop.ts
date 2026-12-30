/** Mai mult de atât nu se vede, dar costă. */
const MAX_PIXEL_RATIO = 2;
/** Cel mai lung pas, în secunde. După o întrerupere, florile nu sar. */
const MAX_STEP = 0.04;
const FIRST_STEP = 1 / 60;

interface CanvasLoopOptions {
  canvas: HTMLCanvasElement;
  /** O singură imagine, fără buclă (prefers-reduced-motion). */
  isStatic: boolean;
  /** Ce parte din canvas trebuie să se vadă ca mișcarea să pornească prima dată. */
  startRatio?: number;
  /** Canvasul are altă mărime; urmează imediat un draw(). */
  onResize?: () => void;
  /** Un pas de mișcare, în secunde. Întoarce false când animația s-a terminat. */
  step: (dt: number, time: number) => boolean;
  draw: () => void;
}

/**
 * Partea comună a desenelor 2D: ține canvasul la mărimea lui de pe ecran și rulează bucla doar
 * cât se vede. În afara ecranului sau cu tabul ascuns nu se calculează nimic.
 * Întoarce funcția care oprește tot.
 */
export function startCanvasLoop(options: CanvasLoopOptions): () => void {
  const { canvas, isStatic, startRatio = 0, onResize, step, draw } = options;
  let isVisible = false;
  let hasStarted = startRatio === 0;
  let isFinished = isStatic;
  let frameId = 0;
  let previousTime: number | null = null;

  const frame = (time: number) => {
    const elapsed = previousTime === null ? FIRST_STEP : (time - previousTime) / 1000;
    previousTime = time;
    isFinished = !step(Math.min(MAX_STEP, elapsed), time / 1000);
    draw();
    frameId = isFinished ? 0 : requestAnimationFrame(frame);
  };

  const update = () => {
    const shouldRun = isVisible && hasStarted && !isFinished && !document.hidden;
    if (shouldRun === (frameId !== 0)) return;
    cancelAnimationFrame(frameId);
    previousTime = null;
    frameId = shouldRun ? requestAnimationFrame(frame) : 0;
  };

  const resizeObserver = new ResizeObserver(() => {
    const ratio = Math.min(window.devicePixelRatio, MAX_PIXEL_RATIO);
    const width = Math.round(canvas.clientWidth * ratio);
    const height = Math.round(canvas.clientHeight * ratio);
    if (width === 0 || height === 0) return; // pagina este ascunsă
    // Schimbarea mărimii golește canvasul, deci desenăm imediat, altfel clipește.
    canvas.width = width;
    canvas.height = height;
    onResize?.();
    draw();
  });

  const visibilityObserver = new IntersectionObserver(
    (entries) => {
      for (const { isIntersecting, intersectionRatio } of entries) {
        isVisible = isIntersecting;
        hasStarted ||= isIntersecting && intersectionRatio >= startRatio;
      }
      update();
    },
    { threshold: [0, startRatio] },
  );

  resizeObserver.observe(canvas);
  visibilityObserver.observe(canvas);
  document.addEventListener("visibilitychange", update);

  return () => {
    cancelAnimationFrame(frameId);
    resizeObserver.disconnect();
    visibilityObserver.disconnect();
    document.removeEventListener("visibilitychange", update);
  };
}
