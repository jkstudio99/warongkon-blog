import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface FooterTextCycleProps {
  words: string[];
  /** Time each word stays before the next one rolls in (ms). Measured on the reference: 1.5s. */
  interval?: number;
}

/**
 * Footer "Let's [design|shape|elevate]" word cycle.
 *
 * Measured on the reference footer:
 * - the incoming word rises 50px from below while the outgoing word leaves 50px upwards
 * - both blur 0 -> 5px and fade 1 -> 0 / 0 -> 1 on the same curve
 * - motion is a critically damped spring (~stiffness 100, damping 20): ~77% done after 0.25s, ~99% after 0.65s
 * - a new word starts every 1.5s
 */
const SPRING = { type: "spring", stiffness: 100, damping: 20, mass: 1 } as const;
const DISTANCE = 50;

export default function FooterTextCycle({ words, interval = 1500 }: FooterTextCycleProps) {
  const [index, setIndex] = useState(0);
  const count = words.length;

  useEffect(() => {
    if (count <= 1) return;
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const timer = window.setInterval(() => {
      if (document.hidden) return;
      setIndex((prev) => (prev + 1) % count);
    }, interval);
    return () => window.clearInterval(timer);
  }, [count, interval]);

  return (
    <span className="relative inline-grid whitespace-nowrap align-bottom" aria-hidden="true">
      <span className="sr-only">{words[0]}</span>
      {words.map((word, i) => {
        // 0 = visible, 1 = waiting below (next), count - 1 = just left upwards
        const rel = (i - index + count) % count;
        const active = rel === 0;
        const above = rel === count - 1 && count > 2;
        const y = active ? 0 : above ? -DISTANCE : DISTANCE;
        return (
          <motion.span
            key={word}
            aria-hidden="true"
            className="col-start-1 row-start-1 text-white"
            initial={{ y: i === 0 ? 0 : DISTANCE, opacity: i === 0 ? 1 : 0, filter: i === 0 ? "blur(0px)" : "blur(5px)" }}
            animate={{
              y,
              opacity: active ? 1 : 0,
              filter: active ? "blur(0px)" : "blur(5px)",
              // the word that finished leaving jumps back below while invisible
              transition: !active && !above ? { duration: 0 } : SPRING,
            }}
            style={{ willChange: "transform, opacity, filter", color: active || above ? "#ffffff" : "transparent" }}
          >
            {word}
          </motion.span>
        );
      })}
    </span>
  );
}
