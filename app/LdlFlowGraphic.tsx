"use client";

import { useEffect, useRef } from "react";

type Point = {
  x: number;
  y: number;
};

type Rect = {
  x: number;
  y: number;
  width: number;
  height: number;
};

type PointerState = Point & {
  active: number;
  targetX: number;
  targetY: number;
  targetActive: number;
};

const TAU = Math.PI * 2;
const PARTICLE_COLOR = "#e5f2e2";
const REFERENCE_PATH = "/approach-vessel-reference.png";
const HOVER_GLOW_BOOST = 1.15;

const CENTERLINE: Point[] = [
  { x: 0.75, y: 0.165 },
  { x: 0.64, y: 0.15 },
  { x: 0.49, y: 0.175 },
  { x: 0.34, y: 0.23 },
  { x: 0.22, y: 0.32 },
  { x: 0.17, y: 0.445 },
  { x: 0.235, y: 0.55 },
  { x: 0.39, y: 0.59 },
  { x: 0.58, y: 0.59 },
  { x: 0.76, y: 0.675 },
];

function clamp(value: number, minimum = 0, maximum = 1) {
  return Math.min(maximum, Math.max(minimum, value));
}

function smoothstep(edgeA: number, edgeB: number, value: number) {
  const progress = clamp((value - edgeA) / (edgeB - edgeA));
  return progress * progress * (3 - 2 * progress);
}

function catmullRom(points: Point[], progress: number) {
  const last = points.length - 1;
  const scaled = clamp(progress) * last;
  const index = Math.min(last - 1, Math.floor(scaled));
  const local = scaled - index;
  const local2 = local * local;
  const local3 = local2 * local;
  const point0 = points[Math.max(0, index - 1)];
  const point1 = points[index];
  const point2 = points[index + 1];
  const point3 = points[Math.min(last, index + 2)];

  return {
    x:
      0.5 *
      (2 * point1.x +
        (-point0.x + point2.x) * local +
        (2 * point0.x -
          5 * point1.x +
          4 * point2.x -
          point3.x) *
          local2 +
        (-point0.x + 3 * point1.x - 3 * point2.x + point3.x) *
          local3),
    y:
      0.5 *
      (2 * point1.y +
        (-point0.y + point2.y) * local +
        (2 * point0.y -
          5 * point1.y +
          4 * point2.y -
          point3.y) *
          local2 +
        (-point0.y + 3 * point1.y - 3 * point2.y + point3.y) *
          local3),
  };
}

function cubic(
  start: Point,
  controlA: Point,
  controlB: Point,
  end: Point,
  progress: number,
) {
  const inverse = 1 - progress;
  return {
    x:
      inverse ** 3 * start.x +
      3 * inverse ** 2 * progress * controlA.x +
      3 * inverse * progress ** 2 * controlB.x +
      progress ** 3 * end.x,
    y:
      inverse ** 3 * start.y +
      3 * inverse ** 2 * progress * controlA.y +
      3 * inverse * progress ** 2 * controlB.y +
      progress ** 3 * end.y,
  };
}

function imageRect(
  width: number,
  height: number,
  imageWidth: number,
  imageHeight: number,
) {
  const scale = Math.min(width / imageWidth, height / imageHeight) * 1.18;
  const drawWidth = imageWidth * scale;
  const drawHeight = imageHeight * scale;

  return {
    x: (width - drawWidth) * 0.5 + width * 0.025,
    y: (height - drawHeight) * 0.5 + height * 0.018,
    width: drawWidth,
    height: drawHeight,
  };
}

function mapToRect(point: Point, rect: Rect) {
  return {
    x: rect.x + point.x * rect.width,
    y: rect.y + point.y * rect.height,
  };
}

function centerPoint(progress: number, rect: Rect) {
  return mapToRect(catmullRom(CENTERLINE, progress), rect);
}

function releasePoint(progress: number, rect: Rect) {
  return mapToRect(
    cubic(
      { x: 0.76, y: 0.675 },
      { x: 0.85, y: 0.71 },
      { x: 0.93, y: 0.78 },
      { x: 1.08, y: 0.88 },
      progress,
    ),
    rect,
  );
}

function tangent(
  path: (progress: number, rect: Rect) => Point,
  progress: number,
  rect: Rect,
) {
  const step = 0.002;
  const before = path(Math.max(0, progress - step), rect);
  const after = path(Math.min(1, progress + step), rect);
  const length = Math.hypot(after.x - before.x, after.y - before.y) || 1;
  return {
    x: (after.x - before.x) / length,
    y: (after.y - before.y) / length,
  };
}

function vesselRadius(progress: number, rect: Rect) {
  return rect.height * (0.016 + progress ** 2.05 * 0.092);
}

function seeded(seed: number) {
  const value = Math.sin(seed * 12.9898) * 43758.5453;
  return value - Math.floor(value);
}

function prepareReferenceLayer(image: HTMLImageElement) {
  const layer = document.createElement("canvas");
  const targetWidth = Math.min(1600, image.naturalWidth);
  const targetHeight = Math.round(
    (image.naturalHeight / image.naturalWidth) * targetWidth,
  );
  layer.width = targetWidth;
  layer.height = targetHeight;
  const context = layer.getContext("2d", { willReadFrequently: true });

  if (!context) return layer;

  context.drawImage(image, 0, 0, targetWidth, targetHeight);
  const pixels = context.getImageData(0, 0, targetWidth, targetHeight);
  const blurLayer = document.createElement("canvas");
  blurLayer.width = targetWidth;
  blurLayer.height = targetHeight;
  const blurContext = blurLayer.getContext("2d", {
    willReadFrequently: true,
  });
  let blurredPixels: ImageData | null = null;

  if (blurContext) {
    blurContext.filter = `blur(${Math.max(2, targetWidth / 520)}px)`;
    blurContext.drawImage(image, 0, 0, targetWidth, targetHeight);
    blurredPixels = blurContext.getImageData(
      0,
      0,
      targetWidth,
      targetHeight,
    );
  }

  for (let index = 0; index < pixels.data.length; index += 4) {
    const red = pixels.data[index];
    const green = pixels.data[index + 1];
    const blue = pixels.data[index + 2];
    const luminance = red * 0.2126 + green * 0.7152 + blue * 0.0722;
    const blurredLuminance = blurredPixels
      ? blurredPixels.data[index] * 0.2126 +
        blurredPixels.data[index + 1] * 0.7152 +
        blurredPixels.data[index + 2] * 0.0722
      : luminance;
    const localDetail = Math.max(0, luminance - blurredLuminance);
    const visibility = clamp(
      (luminance - 7) / 56 + clamp(localDetail / 24) * 0.65,
    );

    pixels.data[index] = Math.min(
      255,
      red * 1.12 + visibility * 20 + localDetail * 0.7,
    );
    pixels.data[index + 1] = Math.min(
      255,
      green * 1.1 + visibility * 20 + localDetail * 0.72,
    );
    pixels.data[index + 2] = Math.min(
      255,
      blue * 1.08 + visibility * 16 + localDetail * 0.6,
    );
    pixels.data[index + 3] = Math.round(visibility * 242);
  }

  context.putImageData(pixels, 0, 0);
  return layer;
}

function drawReference(
  context: CanvasRenderingContext2D,
  layer: HTMLCanvasElement,
  rect: Rect,
  elapsed: number,
) {
  context.save();
  context.globalAlpha = 0.92 + Math.sin(elapsed * 0.34) * 0.02;
  context.drawImage(layer, rect.x, rect.y, rect.width, rect.height);
  context.restore();
}

function drawReferenceGlow(
  context: CanvasRenderingContext2D,
  glowCanvas: HTMLCanvasElement,
  glowContext: CanvasRenderingContext2D,
  layer: HTMLCanvasElement,
  rect: Rect,
  pointer: PointerState,
  width: number,
  height: number,
) {
  if (pointer.active < 0.01) return;

  glowContext.clearRect(0, 0, width, height);
  glowContext.globalCompositeOperation = "source-over";
  glowContext.globalAlpha = 1;
  glowContext.drawImage(layer, rect.x, rect.y, rect.width, rect.height);
  glowContext.globalCompositeOperation = "destination-in";

  const radius = Math.min(92, width * 0.18);
  const gradient = glowContext.createRadialGradient(
    pointer.x,
    pointer.y,
    0,
    pointer.x,
    pointer.y,
    radius,
  );
  gradient.addColorStop(0, `rgba(255,255,255,${pointer.active * 0.9})`);
  gradient.addColorStop(
    0.42,
    `rgba(255,255,255,${pointer.active * 0.48})`,
  );
  gradient.addColorStop(1, "rgba(255,255,255,0)");
  glowContext.fillStyle = gradient;
  glowContext.fillRect(0, 0, width, height);

  context.save();
  context.globalCompositeOperation = "lighter";
  context.globalAlpha = 0.58 * HOVER_GLOW_BOOST;
  context.filter = "brightness(1.55)";
  context.drawImage(glowCanvas, 0, 0, width, height);
  context.restore();
}

function drawParticle(
  context: CanvasRenderingContext2D,
  point: Point,
  radius: number,
  alpha: number,
  glow: number,
) {
  context.save();
  context.globalAlpha = alpha;
  context.fillStyle = PARTICLE_COLOR;
  context.shadowColor = "#f4fff0";
  context.shadowBlur = glow * 11 * HOVER_GLOW_BOOST;
  context.beginPath();
  context.arc(point.x, point.y, radius, 0, TAU);
  context.fill();
  context.restore();
}

export function LdlFlowGraphic() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const source = new Image();
    const pointer: PointerState = {
      x: 0,
      y: 0,
      active: 0,
      targetX: 0,
      targetY: 0,
      targetActive: 0,
    };
    const glowCanvas = document.createElement("canvas");
    const glowContext = glowCanvas.getContext("2d");

    let referenceLayer: HTMLCanvasElement | null = null;
    let width = 0;
    let height = 0;
    let frame = 0;
    let start = performance.now();

    const resize = () => {
      const bounds = canvas.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = bounds.width;
      height = bounds.height;
      canvas.width = Math.max(1, Math.round(width * ratio));
      canvas.height = Math.max(1, Math.round(height * ratio));
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      glowCanvas.width = Math.max(1, Math.round(width));
      glowCanvas.height = Math.max(1, Math.round(height));
      pointer.x = pointer.targetX = width * 0.5;
      pointer.y = pointer.targetY = height * 0.5;
    };

    const updatePointer = (event: PointerEvent) => {
      const bounds = canvas.getBoundingClientRect();
      pointer.targetX = event.clientX - bounds.left;
      pointer.targetY = event.clientY - bounds.top;
      pointer.targetActive = 1;
    };

    const leavePointer = () => {
      pointer.targetActive = 0;
    };

    const hoverStrength = (point: Point) => {
      const radius = Math.min(92, width * 0.18);
      const distance = Math.hypot(point.x - pointer.x, point.y - pointer.y);
      return smoothstep(1, 0, distance / radius) * pointer.active;
    };

    const render = (now: number) => {
      const elapsed = reduceMotion ? 4.1 : (now - start) / 1000;
      pointer.x += (pointer.targetX - pointer.x) * 0.18;
      pointer.y += (pointer.targetY - pointer.y) * 0.18;
      pointer.active += (pointer.targetActive - pointer.active) * 0.15;
      context.clearRect(0, 0, width, height);

      if (referenceLayer) {
        const rect = imageRect(
          width,
          height,
          referenceLayer.width,
          referenceLayer.height,
        );
        drawReference(context, referenceLayer, rect, elapsed);

        const cycleDuration = 7.4;
        const particleCount = 132;
        const groupSize = 11;
        const groupCount = particleCount / groupSize;
        const slowStart = 0.7;
        const releaseStart = 0.745;

        for (let index = 0; index < particleCount; index += 1) {
          const group = Math.floor(index / groupSize);
          const member = index % groupSize;
          const seedX = seeded(index * 4.17 + 1.3);
          const seedY = seeded(index * 7.31 + 3.9);
          const seedZ = seeded(index * 9.73 + 5.1);
          const memberOffset =
            (member - (groupSize - 1) * 0.5) * 0.0028 +
            (seedX - 0.5) * 0.004;
          const cycle =
            ((elapsed / cycleDuration +
              group / groupCount +
              memberOffset) %
              1 +
              1) %
            1;

          let point: Point;
          let pathProgress = 0;
          let localTangent = { x: 1, y: 0 };
          let releaseProgress = 0;
          let insideVessel = true;

          if (cycle < slowStart) {
            const raw = cycle / slowStart;
            pathProgress =
              raw < 0.68
                ? (raw / 0.68) * 0.82
                : 0.82 + ((raw - 0.68) / 0.32) * 0.17;
            point = centerPoint(pathProgress, rect);
            localTangent = tangent(centerPoint, pathProgress, rect);
          } else if (cycle < releaseStart) {
            const raw = (cycle - slowStart) / (releaseStart - slowStart);
            const eased = smoothstep(0, 1, raw);
            pathProgress = 0.99 + eased * 0.01;
            point = centerPoint(pathProgress, rect);
            localTangent = tangent(centerPoint, pathProgress, rect);
          } else {
            insideVessel = false;
            const raw = (cycle - releaseStart) / (1 - releaseStart);
            releaseProgress = 0.1 * raw + 0.9 * raw ** 1.55;
            point = releasePoint(releaseProgress, rect);
            localTangent = tangent(releasePoint, releaseProgress, rect);
          }

          const normal = {
            x: -localTangent.y,
            y: localTangent.x,
          };
          const localRadius = insideVessel
            ? vesselRadius(pathProgress, rect)
            : vesselRadius(1, rect);
          const lane = (seedY - 0.5) * 1.3;
          const depthDrift = (seedZ - 0.5) * localRadius * 0.24;
          const pulse =
            Math.sin(elapsed * (1.25 + seedZ * 0.75) + index * 0.91) *
            localRadius *
            0.05;

          point.x += normal.x * (lane * localRadius * 0.58 + pulse);
          point.y += normal.y * (lane * localRadius * 0.58 + pulse);
          point.x += localTangent.x * depthDrift;
          point.y += localTangent.y * depthDrift;

          if (insideVessel) {
            const entryCorrection =
              1 - smoothstep(0.43, 0.62, pathProgress);
            point.y += entryCorrection * rect.height * 0.022;
          }

          if (!insideVessel) {
            const scatter = releaseProgress ** 1.3;
            point.x +=
              (seedX - 0.5) * localRadius * 1.55 * scatter +
              (seedZ - 0.5) * localRadius * 0.38;
            point.y +=
              (seedY - 0.5) * localRadius * 1.8 * scatter +
              Math.sin(index * 2.1) * localRadius * 0.13 * scatter;
          }

          const hover = hoverStrength(point);
          const radius =
            Math.max(0.58, Math.min(width, height) * 0.00172) *
            (0.5 + seedZ * 0.88) *
            (1 + hover * 0.42);
          drawParticle(
            context,
            point,
            radius,
            0.26 + seedZ * 0.48 + hover * 0.18 * HOVER_GLOW_BOOST,
            hover,
          );
        }

        if (glowContext) {
          drawReferenceGlow(
            context,
            glowCanvas,
            glowContext,
            referenceLayer,
            rect,
            pointer,
            width,
            height,
          );
        }
      }

      if (!reduceMotion) {
        frame = requestAnimationFrame(render);
      }
    };

    source.decoding = "async";
    source.onload = () => {
      referenceLayer = prepareReferenceLayer(source);
      start = performance.now();
      if (reduceMotion) render(performance.now());
    };
    source.src = REFERENCE_PATH;

    const observer = new ResizeObserver(() => {
      resize();
      if (reduceMotion) render(performance.now());
    });

    observer.observe(canvas);
    canvas.addEventListener("pointermove", updatePointer);
    canvas.addEventListener("pointerenter", updatePointer);
    canvas.addEventListener("pointerleave", leavePointer);
    resize();
    frame = requestAnimationFrame(render);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      canvas.removeEventListener("pointermove", updatePointer);
      canvas.removeEventListener("pointerenter", updatePointer);
      canvas.removeEventListener("pointerleave", leavePointer);
    };
  }, []);

  return (
    <div className="ldlFlowStage">
      <canvas
        ref={canvasRef}
        className="ldlFlowCanvas"
        role="img"
        aria-label="A sculptural three-dimensional vessel formed from fine luminous lines, with LDL particles flowing through its curved interior"
      />
    </div>
  );
}
