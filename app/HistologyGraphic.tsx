"use client";

import { useEffect, useRef } from "react";

type HistologySegment = {
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  strength: number;
  width: number;
};

type PointerState = {
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  active: number;
  targetActive: number;
};

const BASE_COLOR = "#d1e2d2";
const GLOW_COLOR = "#efffd9";

function seeded(x: number, y: number) {
  const value = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
  return value - Math.floor(value);
}

function colorDistance(
  data: Uint8ClampedArray,
  first: number,
  second: number,
) {
  const red = data[first] - data[second];
  const green = data[first + 1] - data[second + 1];
  const blue = data[first + 2] - data[second + 2];
  return Math.hypot(red, green, blue);
}

export function HistologyGraphic() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    const image = new Image();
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
    let imageReady = false;
    let segments: HistologySegment[] = [];

    const buildPointField = () => {
      if (!imageReady || width < 1 || height < 1) return;

      const sampleWidth = Math.max(
        180,
        Math.min(420, Math.round(width * 0.78)),
      );
      const sampleHeight = Math.max(
        220,
        Math.min(520, Math.round(height * 0.78)),
      );
      const offscreen = document.createElement("canvas");
      offscreen.width = sampleWidth;
      offscreen.height = sampleHeight;
      const offscreenContext = offscreen.getContext("2d", {
        willReadFrequently: true,
      });
      if (!offscreenContext) return;

      // The lower part of the supplied screenshot contains interface controls.
      // Sampling only its tissue region keeps the visual biologically focused.
      const availableWidth = image.naturalWidth;
      const availableHeight = image.naturalHeight * 0.78;
      const sourceAspect = availableWidth / availableHeight;
      const targetAspect = sampleWidth / sampleHeight;
      let sourceX = 0;
      let sourceY = 0;
      let sourceWidth = availableWidth;
      let sourceHeight = availableHeight;

      if (sourceAspect > targetAspect) {
        sourceWidth = availableHeight * targetAspect;
        sourceX = (availableWidth - sourceWidth) * 0.5;
      } else {
        sourceHeight = availableWidth / targetAspect;
        sourceY = (availableHeight - sourceHeight) * 0.22;
      }

      offscreenContext.drawImage(
        image,
        sourceX,
        sourceY,
        sourceWidth,
        sourceHeight,
        0,
        0,
        sampleWidth,
        sampleHeight,
      );

      const pixels = offscreenContext.getImageData(
        0,
        0,
        sampleWidth,
        sampleHeight,
      ).data;
      const nextSegments: HistologySegment[] = [];
      const stride = 3;

      for (let y = stride; y < sampleHeight - stride; y += stride) {
        for (let x = stride; x < sampleWidth - stride; x += stride) {
          const left = (y * sampleWidth + x - stride) * 4;
          const right = (y * sampleWidth + x + stride) * 4;
          const above = ((y - stride) * sampleWidth + x) * 4;
          const below = ((y + stride) * sampleWidth + x) * 4;
          const horizontal = colorDistance(pixels, left, right);
          const vertical = colorDistance(pixels, above, below);
          const edge = Math.min(1, (horizontal + vertical) / 215);
          const random = seeded(x, y);
          const keep = edge > 0.12 || (edge > 0.045 && random > 0.68);

          if (!keep) continue;

          const horizontalChannels = [
            pixels[right] - pixels[left],
            pixels[right + 1] - pixels[left + 1],
            pixels[right + 2] - pixels[left + 2],
          ];
          const verticalChannels = [
            pixels[below] - pixels[above],
            pixels[below + 1] - pixels[above + 1],
            pixels[below + 2] - pixels[above + 2],
          ];
          let strongestChannel = 0;

          for (let channel = 1; channel < 3; channel += 1) {
            const currentStrength =
              Math.abs(horizontalChannels[channel]) +
              Math.abs(verticalChannels[channel]);
            const strongestStrength =
              Math.abs(horizontalChannels[strongestChannel]) +
              Math.abs(verticalChannels[strongestChannel]);
            if (currentStrength > strongestStrength) strongestChannel = channel;
          }

          const gradientX = horizontalChannels[strongestChannel];
          const gradientY = verticalChannels[strongestChannel];
          const gradientLength = Math.hypot(gradientX, gradientY);
          const fallbackAngle = random * Math.PI * 2;
          const tangentX =
            gradientLength > 0.5
              ? -gradientY / gradientLength
              : Math.cos(fallbackAngle);
          const tangentY =
            gradientLength > 0.5
              ? gradientX / gradientLength
              : Math.sin(fallbackAngle);
          const segmentLength = 4.2 + edge * 7.8 + random * 1.8;
          const halfLength = segmentLength * 0.5;

          nextSegments.push({
            startX: (x - tangentX * halfLength) / sampleWidth,
            startY: (y - tangentY * halfLength) / sampleHeight,
            endX: (x + tangentX * halfLength) / sampleWidth,
            endY: (y + tangentY * halfLength) / sampleHeight,
            strength: edge,
            width: 0.45 + edge * 0.78 + random * 0.16,
          });
        }
      }

      segments = nextSegments;
    };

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
      buildPointField();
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
      const radius = Math.min(76, width * 0.16);
      const distance = Math.hypot(x - pointer.x, y - pointer.y);
      const normalized = Math.min(1, distance / radius);
      const falloff = 1 - normalized;
      return falloff * falloff * (3 - 2 * falloff) * pointer.active;
    };

    const drawSegment = (segment: HistologySegment) => {
      const startX = segment.startX * width;
      const startY = segment.startY * height;
      const endX = segment.endX * width;
      const endY = segment.endY * height;
      const midpointX = (startX + endX) * 0.5;
      const midpointY = (startY + endY) * 0.5;
      const hover = hoverStrength(midpointX, midpointY);
      const alpha =
        Math.min(0.88, 0.13 + segment.strength * 0.68) +
        hover * 0.38;

      context.save();
      context.globalAlpha = Math.min(1, alpha);
      context.strokeStyle = hover > 0.04 ? GLOW_COLOR : BASE_COLOR;
      context.lineWidth =
        segment.width *
        Math.max(0.72, Math.min(width, height) * 0.0015) *
        (1 + hover * 0.52);
      context.lineCap = "round";

      if (hover > 0.02) {
        context.shadowColor = `rgba(160, 255, 132, ${
          0.35 + hover * 0.5
        })`;
        context.shadowBlur = 7 + hover * 18;
      }

      context.beginPath();
      context.moveTo(startX, startY);
      context.lineTo(endX, endY);
      context.stroke();

      context.restore();
    };

    const render = () => {
      pointer.x += (pointer.targetX - pointer.x) * 0.28;
      pointer.y += (pointer.targetY - pointer.y) * 0.28;
      pointer.active += (pointer.targetActive - pointer.active) * 0.24;

      context.clearRect(0, 0, width, height);
      segments.forEach(drawSegment);
      frame = window.requestAnimationFrame(render);
    };

    image.onload = () => {
      imageReady = true;
      buildPointField();
    };
    image.src = "/histology-reference.png";

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    canvas.addEventListener("pointermove", updatePointer);
    canvas.addEventListener("pointerenter", updatePointer);
    canvas.addEventListener("pointerleave", leavePointer);
    resize();
    frame = window.requestAnimationFrame(render);

    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(frame);
      canvas.removeEventListener("pointermove", updatePointer);
      canvas.removeEventListener("pointerenter", updatePointer);
      canvas.removeEventListener("pointerleave", leavePointer);
    };
  }, []);

  return (
    <div className="histologyStage">
      <canvas
        ref={canvasRef}
        className="histologyCanvas"
        role="img"
        aria-label="Interactive monochrome point study derived from a histology tissue image"
      />
    </div>
  );
}
