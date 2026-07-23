"use client";

import { useEffect, useRef } from "react";

type PointerState = {
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  active: number;
  targetActive: number;
};

const TAU = Math.PI * 2;
const AXIS_ANGLE = (70 * Math.PI) / 180;

function drawMark(
  context: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  alpha: number,
  kind: number,
  glow: number,
) {
  context.save();
  context.globalAlpha = Math.min(1, alpha);
  context.fillStyle = glow > 0.05 ? "#efffd9" : "#d1e2d2";
  context.strokeStyle = context.fillStyle;

  if (glow > 0.02) {
    context.shadowColor = `rgba(160, 255, 132, ${0.45 + glow * 0.45})`;
    context.shadowBlur = 8 + glow * 17;
  }

  if (kind === 0) {
    context.beginPath();
    context.arc(x, y, size * 0.5, 0, TAU);
    context.fill();
  } else if (kind === 1) {
    context.fillRect(x - size * 0.48, y - size * 0.48, size, size);
  } else {
    context.lineWidth = Math.max(0.65, size * 0.24);
    context.beginPath();
    context.moveTo(x - size * 0.58, y);
    context.lineTo(x + size * 0.58, y);
    context.moveTo(x, y - size * 0.58);
    context.lineTo(x, y + size * 0.58);
    context.stroke();
  }

  context.restore();
}

export function DnaHelix() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const pointer: PointerState = {
      x: 0,
      y: 0,
      targetX: 0,
      targetY: 0,
      active: 0,
      targetActive: 0,
    };

    let width = 0;
    let height = 0;
    let frame = 0;
    const start = performance.now();

    const resize = () => {
      const bounds = canvas.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = bounds.width;
      height = bounds.height;
      canvas.width = Math.max(1, Math.round(width * ratio));
      canvas.height = Math.max(1, Math.round(height * ratio));
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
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

    const hoverStrength = (x: number, y: number) => {
      if (pointer.active < 0.01) return 0;
      const distance = Math.hypot(x - pointer.x, y - pointer.y);
      const radius = Math.min(132, width * 0.25);
      const normalized = Math.min(1, distance / radius);
      const falloff = 1 - normalized;
      const smoothFalloff = falloff * falloff * (3 - 2 * falloff);
      return smoothFalloff * pointer.active;
    };

    const render = (now: number) => {
      const elapsed = reduceMotion ? 0 : (now - start) / 1000;
      pointer.x += (pointer.targetX - pointer.x) * 0.14;
      pointer.y += (pointer.targetY - pointer.y) * 0.14;
      pointer.active += (pointer.targetActive - pointer.active) * 0.12;

      context.clearRect(0, 0, width, height);

      const axisX = Math.cos(AXIS_ANGLE);
      const axisY = -Math.sin(AXIS_ANGLE);
      const normalX = -axisY;
      const normalY = axisX;
      const centerX = width * 0.53 + Math.sin(elapsed * 0.34) * 3;
      const centerY = height * 0.51 + Math.cos(elapsed * 0.29) * 4;
      const length = Math.min(height * 1.24, width * 1.55);
      const radius = Math.min(width, height) * 0.155;
      const turns = 3.05;

      // Faint drifting dust gives the helix depth without turning it into an image.
      for (let index = 0; index < 34; index += 1) {
        const seed = index * 12.9898;
        const x =
          ((Math.sin(seed) * 43758.5453 + elapsed * (1.2 + (index % 3))) %
            1 +
            1) %
          1;
        const y =
          ((Math.sin(seed * 1.7) * 24634.6345 - elapsed * 0.005) % 1 + 1) %
          1;
        const px = x * width;
        const py = y * height;
        drawMark(
          context,
          px,
          py,
          0.8 + (index % 4) * 0.28,
          0.05,
          0,
          0,
        );
      }

      const strandCount = Math.max(150, Math.round(length * 0.34));
      const flow = reduceMotion ? 0 : (elapsed * 0.027) % 1;
      const spin = reduceMotion ? 0.48 : elapsed * 0.66;

      for (let strand = 0; strand < 2; strand += 1) {
        for (let index = 0; index < strandCount; index += 1) {
          const identity = index / strandCount;
          const wrapped = (identity + flow) % 1;
          const progress = wrapped * 2 - 1;
          const phase =
            identity * turns * TAU + spin + strand * Math.PI;
          const depth = Math.sin(phase);
          const breadth =
            radius *
            (0.94 +
              0.055 * Math.sin(progress * Math.PI * 2.4 - elapsed * 0.8));
          const lateral = Math.cos(phase) * breadth;
          const perspective = 0.92 + depth * 0.08;
          const axial = progress * length * 0.5;
          const x =
            centerX +
            axisX * axial +
            normalX * lateral * perspective;
          const y =
            centerY +
            axisY * axial +
            normalY * lateral * perspective;

          const edgeDistance = Math.max(0, 1 - Math.abs(progress));
          const edgeProgress = Math.min(1, edgeDistance / 0.14);
          const edgeFade =
            edgeProgress * edgeProgress * (3 - 2 * edgeProgress);
          const travelingPulse =
            0.42 +
            0.58 *
              Math.max(
                0,
                Math.sin(identity * TAU * 7.5 - elapsed * 2.25 - strand),
              );
          const hover = hoverStrength(x, y);
          const front = 0.55 + (depth + 1) * 0.225;
          const size =
            (1.55 + ((index * 7 + strand * 3) % 5) * 0.27) *
            front *
            (1 + hover * 1.25);
          const alpha =
            edgeFade *
            (0.36 + front * 0.54) *
            (0.76 + travelingPulse * 0.24) +
            hover * 0.38;
          const kind = index % 29 === 0 ? 2 : index % 11 === 0 ? 1 : 0;

          drawMark(context, x, y, size, alpha, kind, hover);

          // Two smaller offset points turn each strand into a dotted ribbon.
          for (let satellite = 1; satellite <= 2; satellite += 1) {
            const offset =
              (satellite === 1 ? -1 : 1) *
              (2.6 + front * 1.4) *
              (0.8 + 0.2 * Math.sin(index));
            const satelliteX = x + normalX * offset;
            const satelliteY = y + normalY * offset;
            const satelliteHover = hoverStrength(satelliteX, satelliteY);
            drawMark(
              context,
              satelliteX,
              satelliteY,
              size * (0.51 + satellite * 0.055) +
                satelliteHover * 0.8,
              alpha * 0.48 + satelliteHover * 0.26,
              (index + satellite) % 17 === 0 ? 1 : 0,
              satelliteHover,
            );
          }
        }
      }

      // Sparse dotted base-pair bridges, drawn behind the brightest particles.
      const rungCount = 22;
      for (let rung = 1; rung < rungCount; rung += 1) {
        const identity = rung / rungCount;
        const progress = identity * 2 - 1;
        const edgeDistance = Math.max(0, 1 - Math.abs(progress));
        const edgeProgress = Math.min(1, edgeDistance / 0.16);
        const edgeFade =
          edgeProgress * edgeProgress * (3 - 2 * edgeProgress);
        const phase = identity * turns * TAU + spin;
        const lateral = Math.cos(phase) * radius;
        const axial = progress * length * 0.5;
        const midpointX = centerX + axisX * axial;
        const midpointY = centerY + axisY * axial;
        const steps = 8;

        for (let step = -steps; step <= steps; step += 1) {
          const fraction = step / steps;
          const x = midpointX + normalX * lateral * fraction;
          const y = midpointY + normalY * lateral * fraction;
          const hover = hoverStrength(x, y);
          const endFade = 0.45 + 0.55 * Math.abs(fraction);
          drawMark(
            context,
            x,
            y,
            0.9 + endFade * 0.7 + hover * 1.1,
            edgeFade * (0.14 + endFade * 0.22) + hover * 0.38,
            step % 5 === 0 ? 1 : 0,
            hover,
          );
        }
      }

      if (!reduceMotion) {
        frame = window.requestAnimationFrame(render);
      }
    };

    const observer = new ResizeObserver(() => {
      resize();
      if (reduceMotion) render(start);
    });
    observer.observe(canvas);
    canvas.addEventListener("pointermove", updatePointer);
    canvas.addEventListener("pointerenter", updatePointer);
    canvas.addEventListener("pointerleave", leavePointer);
    resize();
    render(start);

    return () => {
      observer.disconnect();
      canvas.removeEventListener("pointermove", updatePointer);
      canvas.removeEventListener("pointerenter", updatePointer);
      canvas.removeEventListener("pointerleave", leavePointer);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="dnaStage">
      <canvas
        ref={canvasRef}
        className="dnaCanvas"
        role="img"
        aria-label="Interactive dotted DNA double helix"
      />
      <span className="specimenLabel">MOLECULAR SIGNAL</span>
    </div>
  );
}
