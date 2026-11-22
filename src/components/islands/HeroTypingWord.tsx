import React, { useEffect, useState } from "react";

export interface TypingWordItem {
  text: string;
  wordColor: string;
  cursorColor: string;
}

interface HeroTypingWordProps {
  words: TypingWordItem[];
  typeSpeed?: number;
  deleteSpeed?: number;
  pauseBeforeNext?: number;
}

export default function HeroTypingWord({
  words,
  typeSpeed = 80,
  deleteSpeed = 50,
  pauseBeforeNext = 1000,
}: HeroTypingWordProps) {
  const safeWords = words?.length
    ? words
    : [{ text: "Convert", wordColor: "#ea6c11", cursorColor: "#ff8d4a" }];

  const [wordIndex, setWordIndex] = useState(0);
  const [displayed, setDisplayed] = useState(safeWords[0].text);
  const [phase, setPhase] = useState<"pause" | "deleting" | "typing">("pause");

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const currentWord = safeWords[wordIndex].text;
    let timer: ReturnType<typeof setTimeout>;

    if (phase === "pause") {
      timer = setTimeout(() => setPhase("deleting"), pauseBeforeNext);
    } else if (phase === "deleting") {
      if (displayed.length > 0) {
        timer = setTimeout(
          () => setDisplayed(currentWord.slice(0, displayed.length - 1)),
          deleteSpeed
        );
      } else {
        setWordIndex((prev) => (prev + 1) % safeWords.length);
        setPhase("typing");
      }
    } else {
      if (displayed.length < currentWord.length) {
        timer = setTimeout(
          () => setDisplayed(currentWord.slice(0, displayed.length + 1)),
          typeSpeed
        );
      } else {
        setPhase("pause");
      }
    }

    return () => clearTimeout(timer);
  }, [displayed, phase, wordIndex, safeWords, typeSpeed, deleteSpeed, pauseBeforeNext]);

  const active = safeWords[wordIndex];

  return (
    <span className="inline-flex min-h-[1.2em] items-baseline whitespace-nowrap">
      <span style={{ color: active.wordColor }}>{displayed}</span>
      <span
        aria-hidden="true"
        className="ml-1 inline-block h-[0.9em] w-[3px] translate-y-[0.06em] animate-pulse rounded-full"
        style={{ backgroundColor: active.cursorColor }}
      />
    </span>
  );
}
