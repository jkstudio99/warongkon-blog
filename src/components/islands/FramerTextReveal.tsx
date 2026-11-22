import React from "react";
import { motion, useReducedMotion } from "framer-motion";

interface CharBlurRevealProps {
  text: string;
  className?: string;
  startDelay?: number;
  stagger?: number;
  trigger?: "appear" | "inView";
}

export function CharBlurReveal({
  text,
  className = "",
  startDelay = 0,
  stagger = 0.032,
  trigger = "appear",
}: CharBlurRevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <span className={className}>{text}</span>;
  }

  const words = text.split(" ");
  let charCursor = 0;

  return (
    <span className={className}>
      <span aria-hidden="true">
        {words.map((word, wIdx) => {
          const chars = Array.from(word);
          const startIdx = charCursor;
          charCursor += chars.length + 1;

          return (
            <React.Fragment key={`${word}-${wIdx}`}>
              <span className="inline-block whitespace-nowrap">
                {chars.map((ch, cIdx) => {
                  const delay = startDelay + Math.min((startIdx + cIdx) * stagger, 0.85);
                  if (trigger === "inView") {
                    return (
                      <motion.span
                        key={cIdx}
                        className="inline-block"
                        initial={{ opacity: 0, filter: "blur(10px)", y: 10 }}
                        whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                        viewport={{ once: true, amount: 0.45 }}
                        transition={{ type: "spring", duration: 0.4, bounce: 0.1, delay }}
                      >
                        {ch}
                      </motion.span>
                    );
                  }
                  return (
                    <motion.span
                      key={cIdx}
                      className="inline-block"
                      initial={{ opacity: 0, filter: "blur(10px)", y: 10 }}
                      animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                      transition={{ type: "spring", duration: 0.4, bounce: 0.1, delay }}
                    >
                      {ch}
                    </motion.span>
                  );
                })}
              </span>
              {wIdx < words.length - 1 ? " " : null}
            </React.Fragment>
          );
        })}
      </span>
      <span className="sr-only">{text}</span>
    </span>
  );
}
