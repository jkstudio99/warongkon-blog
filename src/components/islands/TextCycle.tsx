import React, { useEffect, useState } from 'react';

interface TextCycleProps {
  words: string[];
  className?: string;
}

export default function TextCycle({ words, className = '' }: TextCycleProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (words.length <= 1) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, 2200);
    return () => window.clearInterval(timer);
  }, [words.length]);

  return (
    <span className={`inline-block transition-all duration-300 text-[#ea6c11] ${className}`}>
      {words[index]}
    </span>
  );
}
