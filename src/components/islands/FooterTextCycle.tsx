import React, { useEffect, useState } from "react";

interface FooterTextCycleProps {
  words: string[];
  /** Time each word stays before the next one rolls in (ms). */
  interval?: number;
}

/**
 * Footer "Let's [design|shape|elevate]" word cycle.
 * Only the current word is rendered, and it slides in with transform only.
 * Text is never faded, so it stays readable for contrast checks and LCP.
 */
export default function FooterTextCycle({ words, interval = 1500 }: FooterTextCycleProps) {
  const count = words.length;
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (count <= 1) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      if (document.hidden) return;
      setIndex((prev) => (prev + 1) % count);
    }, interval);
    return () => window.clearInterval(timer);
  }, [count, interval]);

  return (
    <span className="relative inline-grid whitespace-nowrap align-bottom">
      <span className="col-start-1 row-start-1 text-white footer-word-in" key={words[index]}>
        {words[index]}
      </span>
    </span>
  );
}
