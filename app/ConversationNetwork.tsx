"use client";

import { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  baseX: number;
  baseY: number;
  radius: number;
  color: string;
  glowColor: string;
  tier: "small" | "medium" | "accent";
  phase: number;
  speed: number;
  range: number;
  group: "left" | "right";
};

type Signal = {
  particleId: number;
  targetId: number;
  progress: number;
  speed: number;
  color: string;
};

export function ConversationNetwork() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0, active: false, targetActive: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    let animationFrameId: number;
    let frame = 0;

    const particles: Particle[] = [];
    const signals: Signal[] = [];

    // Helper to generate seed-based random numbers (mulberry32)
    let seed = 49210;
    const random = () => {
      let value = (seed += 0x6d2b79f5);
      value = Math.imul(value ^ (value >>> 15), value | 1);
      value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
      return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
    };

    const resize = () => {
      const bounds = canvas.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = bounds.width;
      height = bounds.height;
      canvas.width = Math.max(1, Math.round(width * ratio));
      canvas.height = Math.max(1, Math.round(height * ratio));
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    // Initialize particles
    const initParticles = () => {
      particles.length = 0;

      // Group configuration
      const cx1 = width * 0.35;
      const cy1 = height * 0.5;
      const cx2 = width * 0.65;
      const cy2 = height * 0.5;
      const radius = Math.min(width * 0.28, 200);

      const numParticlesPerDisc = 75;

      // Helper to distribute points organically in a circle
      const generatePoints = (cx: number, cy: number, group: "left" | "right") => {
        const color = group === "left" ? "#8fcdb2" : "#b7c96d";
        const glowColor = group === "left" ? "#e6fff4" : "#ffffe0";

        for (let i = 0; i < numParticlesPerDisc; i++) {
          const angle = random() * Math.PI * 2;
          // Distribute denser towards the center and overlap
          const dist = radius * Math.pow(random(), 0.78);
          const bx = cx + Math.cos(angle) * dist;
          const by = cy + Math.sin(angle) * dist;

          const isAccent = i % 15 === 0;
          const isMedium = !isAccent && i % 6 === 0;
          const tier = isAccent ? "accent" : isMedium ? "medium" : "small";

          const r = isAccent
            ? 3.2 + random() * 1.2
            : isMedium
            ? 1.7 + random() * 0.7
            : 0.75 + random() * 0.45;

          particles.push({
            x: bx,
            y: by,
            baseX: bx,
            baseY: by,
            radius: r,
            color,
            glowColor,
            tier,
            phase: random() * Math.PI * 2,
            speed: 0.006 + random() * 0.012,
            range: 8 + random() * 14,
            group,
          });
        }
      };

      generatePoints(cx1, cy1, "left");
      generatePoints(cx2, cy2, "right");
    };

    initParticles();

    // Helper to find neighbors for signal path routing
    const findNextTarget = (currentId: number): number => {
      const p = particles[currentId];
      if (!p) return Math.floor(random() * particles.length);

      const neighbors: number[] = [];
      particles.forEach((other, index) => {
        if (index !== currentId) {
          const dist = Math.hypot(p.x - other.x, p.y - other.y);
          if (dist < 72) {
            neighbors.push(index);
          }
        }
      });

      if (neighbors.length > 0) {
        return neighbors[Math.floor(random() * neighbors.length)];
      }

      // Fallback: pick a random particle in the same group
      const candidates = particles
        .map((other, idx) => ({ other, idx }))
        .filter((x) => x.other.group === p.group);
      return candidates[Math.floor(random() * candidates.length)].idx;
    };

    // Initialize signal pulses
    const initSignals = () => {
      signals.length = 0;
      const numSignals = 12;
      for (let i = 0; i < numSignals; i++) {
        const startId = Math.floor(random() * particles.length);
        const targetId = findNextTarget(startId);
        signals.push({
          particleId: startId,
          targetId,
          progress: random(),
          speed: 0.008 + random() * 0.014,
          color: random() > 0.4 ? "#ffffff" : "#d7dfa5",
        });
      }
    };

    initSignals();

    const mouse = mouseRef.current;

    // Animation Loop
    const tick = () => {
      frame++;
      ctx.clearRect(0, 0, width, height);

      const cx1 = width * 0.35;
      const cy1 = height * 0.5;
      const cx2 = width * 0.65;
      const cy2 = height * 0.5;
      const r1 = Math.min(width * 0.28, 200);
      const r2 = Math.min(width * 0.28, 196);

      // 1. Draw boundary and orbit lines (Design Motif)
      ctx.save();
      ctx.lineWidth = 0.65;
      ctx.setLineDash([2, 5]);

      // Left boundary
      ctx.strokeStyle = "rgba(143, 205, 178, 0.2)";
      ctx.beginPath();
      ctx.arc(cx1, cy1, r1, 0, Math.PI * 2);
      ctx.stroke();

      // Right boundary
      ctx.strokeStyle = "rgba(183, 201, 109, 0.2)";
      ctx.beginPath();
      ctx.arc(cx2, cy2, r2, 0, Math.PI * 2);
      ctx.stroke();

      // Drifting Orbits
      ctx.setLineDash([]);
      const drawOrbit = (cx: number, cy: number, r: number, angle: number, isLeft: boolean) => {
        ctx.save();
        ctx.strokeStyle = isLeft ? "rgba(143, 205, 178, 0.07)" : "rgba(183, 201, 109, 0.07)";
        ctx.translate(cx, cy);
        ctx.rotate(angle);
        ctx.beginPath();
        ctx.ellipse(0, 0, r * 0.88, r * 0.55, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      };

      const orbitAngle = reduceMotion ? 0 : frame * 0.0018;
      drawOrbit(cx1, cy1, r1, orbitAngle - 0.3, true);
      drawOrbit(cx1, cy1, r1, -orbitAngle * 0.7 + 0.5, true);
      drawOrbit(cx2, cy2, r2, -orbitAngle + 0.3, false);
      drawOrbit(cx2, cy2, r2, orbitAngle * 0.8 - 0.5, false);

      ctx.restore();

      // 2. Update particle positions
      particles.forEach((p) => {
        // Natural smooth drift
        const phaseShift = reduceMotion ? 0 : Math.sin(frame * p.speed + p.phase) * p.range;
        const phaseShiftY = reduceMotion ? 0 : Math.cos(frame * p.speed * 0.88 + p.phase) * p.range;

        let tx = p.baseX + phaseShift;
        let ty = p.baseY + phaseShiftY;

        // Mouse attraction/repulsion
        if (mouse.active) {
          const dx = mouse.x - tx;
          const dy = mouse.y - ty;
          const dist = Math.hypot(dx, dy);
          if (dist < 110) {
            const pullForce = (110 - dist) / 110 * 16;
            tx += (dx / dist) * pullForce;
            ty += (dy / dist) * pullForce;
          }
        }

        // Smooth interpolation
        p.x += (tx - p.x) * 0.08;
        p.y += (ty - p.y) * 0.08;
      });

      // 3. Draw connection lines
      ctx.lineWidth = 0.5;

      // Group connections
      ctx.beginPath();
      for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          if (p1.group === p2.group) {
            const dist = Math.hypot(p1.x - p2.x, p1.y - p2.y);
            if (dist < 64) {
              const opacity = (1 - dist / 64) * 0.22;
              ctx.strokeStyle = p1.group === "left"
                ? `rgba(143, 205, 178, ${opacity})`
                : `rgba(183, 201, 109, ${opacity})`;
              ctx.beginPath();
              ctx.moveTo(p1.x, p1.y);
              ctx.lineTo(p2.x, p2.y);
              ctx.stroke();
            }
          }
        }
      }

      // Overlap Zone Inter-connections (glowing, bright white/yellow threads)
      const overlapConnThreshold = 80;
      for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i];
        if (p1.group !== "left") continue;
        for (let j = 0; j < particles.length; j++) {
          const p2 = particles[j];
          if (p2.group !== "right") continue;

          const dist = Math.hypot(p1.x - p2.x, p1.y - p2.y);
          if (dist < overlapConnThreshold) {
            // Confirm it lies in the center overlap region
            const isOverlap = p1.x > width * 0.42 && p1.x < width * 0.58;
            if (isOverlap) {
              const opacity = (1 - dist / overlapConnThreshold) * 0.55;

              ctx.save();
              ctx.lineWidth = 0.9;
              ctx.shadowColor = "rgba(215, 223, 165, 0.6)";
              ctx.shadowBlur = 6;
              ctx.strokeStyle = `rgba(255, 255, 255, ${opacity})`;
              ctx.beginPath();
              ctx.moveTo(p1.x, p1.y);
              ctx.lineTo(p2.x, p2.y);
              ctx.stroke();
              ctx.restore();
            }
          }
        }
      }

      // 4. Draw particles
      particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);

        if (p.tier === "accent") {
          ctx.save();
          ctx.shadowColor = p.glowColor;
          const groupCenterX = p.group === "left" ? cx1 : cx2;
          const groupRadius = p.group === "left" ? r1 : r2;
          const isOuterNode =
            Math.hypot(p.x - groupCenterX, p.y - cy1) > groupRadius * 0.55;
          const glowBoost = isOuterNode ? 1.1 : 1;
          ctx.shadowBlur = reduceMotion
            ? 4 * glowBoost
            : (8 + Math.sin(frame * 0.05 + p.phase) * 4) * glowBoost;
          ctx.fillStyle = p.glowColor;
          ctx.fill();
          ctx.restore();
        } else {
          ctx.fillStyle = p.color;
          ctx.globalAlpha = p.tier === "medium" ? 0.8 : 0.5;
          ctx.fill();
          ctx.globalAlpha = 1.0;
        }
      });

      // 5. Draw and update traveling signal pulses
      signals.forEach((s) => {
        if (!reduceMotion) {
          s.progress += s.speed;
        } else {
          s.progress = 0.5;
        }

        const pStart = particles[s.particleId];
        const pEnd = particles[s.targetId];

        if (pStart && pEnd) {
          // Lerp position
          const x = pStart.x + (pEnd.x - pStart.x) * s.progress;
          const y = pStart.y + (pEnd.y - pStart.y) * s.progress;

          ctx.save();
          ctx.beginPath();
          ctx.arc(x, y, 1.8, 0, Math.PI * 2);
          ctx.shadowColor = s.color;
          ctx.shadowBlur = 12;
          ctx.fillStyle = "#ffffff";
          ctx.fill();
          ctx.restore();
        }

        if (s.progress >= 1.0) {
          s.progress = 0;
          s.particleId = s.targetId;
          s.targetId = findNextTarget(s.particleId);
        }
      });

      // 6. Loop
      animationFrameId = requestAnimationFrame(tick);
    };

    tick();

    // Event Listeners for Interaction
    const handleMouseMove = (event: MouseEvent) => {
      const bounds = canvas.getBoundingClientRect();
      mouse.x = event.clientX - bounds.left;
      mouse.y = event.clientY - bounds.top;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    canvas.addEventListener("mousemove", handleMouseMove);
    canvas.addEventListener("mouseleave", handleMouseLeave);

    // Cleanup
    return () => {
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("mousemove", handleMouseMove);
      canvas.removeEventListener("mouseleave", handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, [canvasRef]);

  return (
    <div className="conversationNetwork" aria-hidden="true" style={{ cursor: "pointer" }}>
      <canvas
        ref={canvasRef}
        className="conversationNetworkCanvas"
        style={{
          width: "100%",
          height: "100%",
          display: "block",
          filter: "drop-shadow(0 0 15px rgba(143, 205, 178, 0.08))",
        }}
      />
    </div>
  );
}
