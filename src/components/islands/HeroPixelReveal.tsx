import React, { useEffect, useMemo, useState } from "react";

interface HeroPixelRevealProps {
  src: string;
  srcSet?: string;
  sizes?: string;
  alt: string;
  width: number;
  height: number;
  gridBg?: string;
  tileDuration?: number;
  staggerSpread?: number;
}

function seededShuffle(count: number, seedBase: number): number[] {
  const arr = Array.from({ length: count }, (_, i) => i);
  let r = seedBase;
  for (let i = arr.length - 1; i > 0; i--) {
    r = (r * 1664525 + 1013904223) | 0;
    const j = Math.abs(r) % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export default function HeroPixelReveal({
  src,
  srcSet,
  sizes,
  alt,
  width,
  height,
  gridBg = "#faf9f5",
  tileDuration = 0.35,
  staggerSpread = 0.55,
}: HeroPixelRevealProps) {
  const [gridSize, setGridSize] = useState(10);
  const [revealed, setRevealed] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const isMobile = typeof window !== "undefined" && window.innerWidth < 810;
    setGridSize(isMobile ? 4 : 10);

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;

    if (prefersReducedMotion) {
      setRevealed(true);
      setDone(true);
      return;
    }

    const raf = window.requestAnimationFrame(() => {
      setRevealed(true);
    });
    const finishMs = Math.ceil((tileDuration + staggerSpread + 0.12) * 1000);
    const doneTimer = window.setTimeout(() => setDone(true), finishMs);
    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(doneTimer);
    };
  }, [tileDuration, staggerSpread]);

  const totalTiles = gridSize * gridSize;
  const order = useMemo(() => seededShuffle(totalTiles, gridSize * 31 + 7), [totalTiles, gridSize]);

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#231f1d]">
      <img
        src={src}
        srcSet={srcSet}
        sizes={sizes}
        alt={alt}
        width={width}
        height={height}
        loading="eager"
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 block h-full w-full object-cover object-top"
      />
      {!done && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 grid"
          style={{
            gridTemplateColumns: `repeat(${gridSize}, 1fr)`,
            gridTemplateRows: `repeat(${gridSize}, 1fr)`,
          }}
        >
          {Array.from({ length: totalTiles }).map((_, idx) => {
            const delay = totalTiles > 1 ? (order[idx] / (totalTiles - 1)) * staggerSpread : 0;
            return (
              <div
                key={`${gridSize}-${idx}`}
                style={{
                  backgroundColor: gridBg,
                  opacity: revealed ? 0 : 1,
                  transition: `opacity ${tileDuration}s ease`,
                  transitionDelay: revealed ? `${delay.toFixed(3)}s` : "0s",
                }}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
