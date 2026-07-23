"use client";

import {
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
  useEffect,
  useRef,
} from "react";
import type { Publication } from "../sanity/lib/types";

export function PublicationCarousel({
  papers,
}: {
  papers: Publication[];
}) {
  const step = 360 / papers.length;
  const orbitRef = useRef<HTMLDivElement>(null);
  const rotationRef = useRef(-8);
  const pausedRef = useRef(false);
  const draggingRef = useRef(false);
  const lastPointerXRef = useRef(0);

  useEffect(() => {
    const orbit = orbitRef.current;

    if (!orbit) {
      return;
    }

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let frame = 0;
    let previousTime = performance.now();

    const render = (time: number) => {
      const elapsed = Math.min(40, time - previousTime);
      previousTime = time;

      if (!reducedMotion && !pausedRef.current && !draggingRef.current) {
        rotationRef.current += elapsed * 0.009;
      }

      orbit.style.setProperty("--carousel-rotation", `${rotationRef.current}deg`);

      Array.from(orbit.children).forEach((child, index) => {
        const angle = ((rotationRef.current + index * step) * Math.PI) / 180;
        const depth = (Math.cos(angle) + 1) / 2;
        const slot = child as HTMLElement;
        slot.style.setProperty(
          "--carousel-opacity",
          `${0.38 + Math.pow(depth, 1.35) * 0.62}`,
        );
        slot.style.setProperty("--carousel-brightness", `${0.68 + depth * 0.32}`);
        slot.style.zIndex = `${Math.round(depth * 100)}`;
      });

      frame = requestAnimationFrame(render);
    };

    frame = requestAnimationFrame(render);

    return () => cancelAnimationFrame(frame);
  }, [step]);

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    lastPointerXRef.current = event.clientX;
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) {
      return;
    }

    const movement = event.clientX - lastPointerXRef.current;
    lastPointerXRef.current = event.clientX;
    rotationRef.current += movement * 0.22;
  };

  const onPointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    draggingRef.current = false;
    event.currentTarget.releasePointerCapture(event.pointerId);
  };

  return (
    <section
      className="publicationCarouselStage"
      aria-label="Selected publication carousel"
      onMouseEnter={() => {
        pausedRef.current = true;
      }}
      onMouseLeave={() => {
        pausedRef.current = false;
        draggingRef.current = false;
      }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={() => {
        draggingRef.current = false;
      }}
    >
      <div className="publicationCarouselOrbit" ref={orbitRef}>
        {papers.map((paper, index) => (
          <div
            className="publicationCarouselSlot"
            key={paper.doi}
            style={{ "--carousel-index": index } as CSSProperties}
          >
            <a
              className="publicationCarouselCard"
              href={`https://doi.org/${paper.doi}`}
              target="_blank"
              rel="noreferrer"
              aria-label={`${paper.shortTitle}, ${paper.journal}, ${paper.year}`}
              draggable={false}
            >
              <span className="publicationCarouselFace publicationCarouselFront">
                {paper.image && (
                  <img
                    src={paper.image}
                    alt=""
                    draggable={false}
                    aria-hidden="true"
                  />
                )}
                <span className="publicationCarouselShade" aria-hidden="true" />
                <span className="publicationCarouselMeta">
                  <strong>{paper.shortTitle}</strong>
                  <small>
                    {paper.year} · {paper.journal}
                  </small>
                </span>
              </span>
              <span
                className="publicationCarouselFace publicationCarouselBack"
                aria-hidden="true"
              >
                <small>MIPL / Selected work</small>
                <strong>{paper.year}</strong>
                <span>{paper.journal}</span>
              </span>
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
