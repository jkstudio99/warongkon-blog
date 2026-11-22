import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

interface TextCycleProps {
  words: string[];
  className?: string;
}

export default function TextCycle({ words, className = "" }: TextCycleProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (words.length <= 1) return;
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, 2200);
    return () => window.clearInterval(timer);
  }, [words.length]);

  return (
    <span className={`relative inline-flex min-w-[3.4em] overflow-hidden align-bottom text-[#ea6c11] ${className}`}>
      <AnimatePresence mode="wait">
        <motion.span
          key={words[index]}
          initial={{ y: "0.45em", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-0.45em", opacity: 0 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="inline-block"
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
