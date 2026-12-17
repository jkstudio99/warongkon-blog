import React, { useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";
import type { ShowcaseItem } from "@src/data/case-study-types";

interface Props {
  title: string;
  film: NonNullable<ShowcaseItem["motion"]>;
  poster: string;
  descriptionId: string;
}

const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

export default function ShowcaseFilm({ title, film, poster, descriptionId }: Props) {
  const video = useRef<HTMLVideoElement>(null);
  // Keep native playback available before hydration and without JavaScript.
  const [showPoster, setShowPoster] = useState(false);
  useEffect(() => {
    if (video.current?.paused && !video.current.currentTime) setShowPoster(true);
  }, []);

  function start() {
    const player = video.current;
    if (!player) return;
    setShowPoster(false);
    player.controls = true;
    player.focus({ preventScroll: true });
    player.play().catch(() => setShowPoster(true));
  }

  return (
    <div className="relative" data-showcase-film="">
      <video
        ref={video}
        className="block aspect-video w-full bg-black"
        controls={!showPoster} playsInline muted preload="none"
        poster={poster} src={film.src}
        aria-label={`${title}, silent motion graphic, ${film.seconds} seconds`}
        aria-describedby={descriptionId}
        onEnded={() => { video.current?.load(); setShowPoster(true); }}
      >
        <a href={film.src}>Watch {title}</a>
      </video>
      <button
        type="button"
        hidden={!showPoster}
        aria-label={`Play ${title}, ${film.seconds} seconds`}
        onClick={start}
        className="w-full bg-ink text-white hover:bg-brand-orange-deep focus-visible:outline-brand-orange-dark after:absolute after:inset-0"
      >
        <span className="flex min-h-[44px] items-center justify-between px-4 text-[14px]">
          <span className="flex items-center gap-2"><Play size={14} fill="currentColor" aria-hidden="true" />Play film</span>
          <span className="font-mono">{clock(film.seconds)}</span>
        </span>
      </button>
      {!showPoster && <div aria-hidden="true" className="h-[44px] bg-ink text-center text-sm leading-[44px]">Silent film · {film.seconds}s</div>}
    </div>
  );
}
