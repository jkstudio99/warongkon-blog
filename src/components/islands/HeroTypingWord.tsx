import React, { useEffect, useState } from "react";

export interface TypingWordItem {
  text: string;
  wordColor: string;
  cursorColor: string;
}

interface HeroTypingWordProps {
  words: TypingWordItem[];
  typeSpeedMs?: number;
  deleteSpeedMs?: number;
  pauseMs?: number;
}

export default function HeroTypingWord({
  words,
  typeSpeedMs = 85,
  deleteSpeedMs = 50,
  pauseMs = 1500,
}: HeroTypingWordProps) {
  const safeWords = words.length
    ? words
    : [{ text: "Convert", wordColor: "#FF6B00", cursorColor: "#FFB37A" }];

  const [wordIndex, setWordIndex] = useState(0);
  const [displayed, setDisplayed] = useState(safeWords[0].text);
  const [phase, setPhase] = useState<"pause" | "deleting" | "typing">("pause");

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches
    ) {
      return;
    }

    const current = safeWords[wordIndex].text;
    let timer: ReturnType<typeof setTimeout>;

    if (phase === "pause") {
      timer = setTimeout(() => setPhase("deleting"), pauseMs);
    } else if (phase === "deleting") {
      if (displayed.length > 0) {
        timer = setTimeout(() => {
          setDisplayed(current.slice(0, displayed.length - 1));
        }, deleteSpeedMs);
      } else {
        setWordIndex((prev) => (prev + 1) % safeWords.length);
        setPhase("typing");
      }
    } else {
      if (displayed.length < current.length) {
        timer = setTimeout(() => {
          setDisplayed(current.slice(0, displayed.length + 1));
        }, typeSpeedMs);
      } else {
        setPhase("pause");
      }
    }

    return () => clearTimeout(timer);
  }, [displayed, phase, wordIndex, safeWords, typeSpeedMs, deleteSpeedMs, pauseMs]);

  const current = safeWords[wordIndex];

  return (
    <span
      className="inline-flex h-[1.2em] items-baseline leading-[1.2] align-top whitespace-nowrap"
      style={{ color: current.wordColor }}
      aria-live="off"
    >
      <span>{displayed || "\u200B"}</span>
      <span
        aria-hidden="true"
        style={{
          color: current.cursorColor,
          marginLeft: "2px",
          fontWeight: 400,
          animation: "twBlink 1s step-end infinite",
        }}
      >
        |
      </span>
    </span>
  );
}
