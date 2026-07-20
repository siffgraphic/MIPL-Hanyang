"use client";

import type { PointerEvent } from "react";
import { useEffect, useRef } from "react";

export function ResearchCultivationGraphic() {
  const stageRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef({ x: 0, y: 0, active: false });

  useEffect(() => {
    const stage = stageRef.current;
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!stage || !video || !canvas) return;

    const context = canvas.getContext("2d");
    const buffer = document.createElement("canvas");
    const bufferContext = buffer.getContext("2d", {
      willReadFrequently: true,
    });
    if (!context || !bufferContext) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let width = 0;
    let height = 0;
    let processWidth = 0;
    let processHeight = 0;
    let frame = 0;
    let lastFrameTime = 0;
    let loopTimer = 0;
    let started = false;
    let luminance = new Float32Array();
    let lineFrame: ImageData | null = null;

    const resize = () => {
      const bounds = stage.getBoundingClientRect();
      width = Math.max(1, Math.round(bounds.width));
      height = Math.max(1, Math.round(bounds.height));
      canvas.width = width;
      canvas.height = height;

      const processingScale = Math.min(0.72, 620 / Math.max(width, height));
      processWidth = Math.max(1, Math.round(width * processingScale));
      processHeight = Math.max(1, Math.round(height * processingScale));
      buffer.width = processWidth;
      buffer.height = processHeight;
      luminance = new Float32Array(processWidth * processHeight);
      lineFrame = bufferContext.createImageData(processWidth, processHeight);
    };

    const render = (time = 0) => {
      if (!reduceMotion) {
        frame = window.requestAnimationFrame(render);
      }
      if (time - lastFrameTime < 32) return;
      lastFrameTime = time;

      context.clearRect(0, 0, width, height);

      if (
        video.readyState >= 2 &&
        video.videoWidth &&
        video.videoHeight &&
        lineFrame
      ) {
        const sourceRatio = video.videoWidth / video.videoHeight;
        const maxDrawWidth = processWidth * 0.86;
        const maxDrawHeight = processHeight * 0.84;
        let drawWidth = maxDrawHeight * sourceRatio;
        let drawHeight = maxDrawHeight;

        if (drawWidth > maxDrawWidth) {
          drawWidth = maxDrawWidth;
          drawHeight = drawWidth / sourceRatio;
        }

        const drawX = processWidth * 0.54 - drawWidth * 0.5;
        const drawY = processHeight * 0.5 - drawHeight * 0.5;

        bufferContext.clearRect(0, 0, processWidth, processHeight);
        bufferContext.filter =
          "grayscale(1) contrast(1.14) brightness(.96) blur(.65px)";
        bufferContext.drawImage(video, drawX, drawY, drawWidth, drawHeight);
        bufferContext.filter = "none";

        const frameData = bufferContext.getImageData(
          0,
          0,
          processWidth,
          processHeight,
        );
        const pixels = frameData.data;
        const output = lineFrame.data;

        for (let index = 0; index < pixels.length; index += 4) {
          luminance[index / 4] =
            (pixels[index] * 0.2126 +
              pixels[index + 1] * 0.7152 +
              pixels[index + 2] * 0.0722) /
            255;
        }

        output.fill(0);

        const pointerX =
          (pointerRef.current.x / Math.max(1, width)) * processWidth;
        const pointerY =
          (pointerRef.current.y / Math.max(1, height)) * processHeight;
        const glowRadius = Math.max(30, processWidth * 0.14);

        for (let y = 1; y < processHeight - 1; y += 1) {
          for (let x = 1; x < processWidth - 1; x += 1) {
            const pixelIndex = y * processWidth + x;
            const top = pixelIndex - processWidth;
            const bottom = pixelIndex + processWidth;

            const gradientX =
              -luminance[top - 1] -
              2 * luminance[pixelIndex - 1] -
              luminance[bottom - 1] +
              luminance[top + 1] +
              2 * luminance[pixelIndex + 1] +
              luminance[bottom + 1];
            const gradientY =
              -luminance[top - 1] -
              2 * luminance[top] -
              luminance[top + 1] +
              luminance[bottom - 1] +
              2 * luminance[bottom] +
              luminance[bottom + 1];
            const edge = Math.sqrt(
              gradientX * gradientX + gradientY * gradientY,
            );
            const line = Math.min(1, Math.max(0, (edge - 0.12) * 2.9));
            if (line <= 0.015) continue;

            let pointerLight = 0;
            if (pointerRef.current.active) {
              const dx = x - pointerX;
              const dy = y - pointerY;
              const distance = Math.sqrt(dx * dx + dy * dy);
              pointerLight = Math.max(0, 1 - distance / glowRadius);
              pointerLight *= pointerLight;
            }

            const outputIndex = pixelIndex * 4;
            const white = Math.round(235 + pointerLight * 20);
            const alpha = Math.min(
              0.92,
              Math.pow(line, 0.68) * (0.58 + pointerLight * 0.58),
            );

            output[outputIndex] = white;
            output[outputIndex + 1] = white;
            output[outputIndex + 2] = Math.max(232, white - 3);
            output[outputIndex + 3] = Math.round(alpha * 255);
          }
        }

        bufferContext.putImageData(lineFrame, 0, 0);

        const loopFade =
          video.duration > 0
            ? Math.min(
                1,
                video.currentTime / 0.48,
                (video.duration - video.currentTime) / 0.62,
              )
            : 1;

        context.save();
        context.globalAlpha = Math.max(0, loopFade);
        context.imageSmoothingEnabled = true;
        context.imageSmoothingQuality = "high";
        context.drawImage(
          buffer,
          0,
          0,
          processWidth,
          processHeight,
          0,
          0,
          width,
          height,
        );
        context.restore();
      }
    };

    const handleReady = () => {
      if (started) return;
      started = true;
      video.playbackRate = 0.68;

      if (reduceMotion) {
        video.pause();
        render(32);
      } else {
        void video.play().catch(() => undefined);
        frame = window.requestAnimationFrame(render);
      }
    };

    const handleEnded = () => {
      if (reduceMotion) return;
      window.clearTimeout(loopTimer);
      loopTimer = window.setTimeout(() => {
        video.currentTime = 0;
        void video.play().catch(() => undefined);
      }, 720);
    };

    const observer = new ResizeObserver(resize);
    observer.observe(stage);
    video.addEventListener("loadeddata", handleReady);
    video.addEventListener("ended", handleEnded);
    resize();

    if (video.readyState >= 2) {
      handleReady();
    }

    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(frame);
      window.clearTimeout(loopTimer);
      video.removeEventListener("loadeddata", handleReady);
      video.removeEventListener("ended", handleEnded);
    };
  }, []);

  const updateGlow = (event: PointerEvent<HTMLDivElement>) => {
    const stage = stageRef.current;
    if (!stage) return;

    const bounds = stage.getBoundingClientRect();
    pointerRef.current.x = event.clientX - bounds.left;
    pointerRef.current.y = event.clientY - bounds.top;
    pointerRef.current.active = true;
  };

  const hideGlow = () => {
    pointerRef.current.active = false;
  };

  return (
    <div
      className="researchCultivationStage"
      ref={stageRef}
      onPointerEnter={updateGlow}
      onPointerMove={updateGlow}
      onPointerLeave={hideGlow}
    >
      <video
        className="researchCultivationVideo"
        ref={videoRef}
        src="/research-cultivation.mp4"
        autoPlay
        muted
        playsInline
        preload="auto"
        aria-hidden="true"
      />
      <canvas
        ref={canvasRef}
        className="researchCultivationCanvas"
        role="img"
        aria-label="Minimal white linework animation of cultivation in a petri dish"
      />
    </div>
  );
}
