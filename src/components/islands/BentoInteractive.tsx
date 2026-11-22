import React, { useRef, useState } from "react";
import { motion } from "framer-motion";

export interface BentoFlagItem {
  name: string;
  src: string;
}

export interface BentoStepItem {
  step: string;
  summary: string;
}

interface BentoInteractiveProps {
  countryFlags: BentoFlagItem[];
  designProcessSteps: BentoStepItem[];
}

const CRAFT_PILLS = [
  {
    id: "alignment",
    label: "ALIGNMENT",
    bg: "#eef0ff",
    color: "#4a4dcf",
    desc: "Visual order that anchors every grid column and text baseline.",
  },
  {
    id: "colors",
    label: "COLORS",
    bg: "#ffedea",
    color: "#e32e25",
    desc: "Semantic contrast tokens balanced for warmth and WCAG legibility.",
  },
  {
    id: "consistency",
    label: "CONSISTENCY",
    bg: "#eeffeb",
    color: "#00a825",
    desc: "Predictable component patterns scaled across web & mobile apps.",
  },
  {
    id: "typography",
    label: "TYPOGRAPHY",
    bg: "#ffedea",
    color: "#ff5545",
    desc: "Editorial serif voice paired with crisp technical sans & Thai legibility.",
  },
  {
    id: "visual-cues",
    label: "VISUAL CUES",
    bg: "#ffecf5",
    color: "#ca36b2",
    desc: "Micro-affordances guiding users cleanly without cognitive clutter.",
  },
  {
    id: "hierarchy",
    label: "HIERARCHY",
    bg: "#eef0ff",
    color: "#1c6ffa",
    desc: "Intentional scale, weight, and whitespace directing immediate focus.",
  },
  {
    id: "proximity",
    label: "PROXIMITY",
    bg: "#ffefd0",
    color: "#c98100",
    desc: "Related controls grouped harmoniously for zero-friction workflows.",
  },
];

function CraftSvg({ id }: { id: string }) {
  switch (id) {
    case "alignment":
      return (
        <svg width="26" height="26" viewBox="0 0 150 150" aria-hidden="true">
          <path d="M 3.57 32.13 C 1.598 32.13 0 30.532 0 28.56 L 0 3.57 C 0 1.598 1.598 0 3.57 0 L 74.36 0 C 76.332 0 77.93 1.598 77.93 3.57 L 77.93 28.56 C 77.93 30.532 76.332 32.13 74.36 32.13 Z" fill="#c0c1ff" transform="translate(45.11 34.89)" />
          <path d="M 3.57 32.13 C 1.598 32.13 0 30.532 0 28.56 L 0 3.57 C 0 1.598 1.598 0 3.57 0 L 39.91 0 C 41.882 0 43.48 1.598 43.48 3.57 L 43.48 28.56 C 43.48 30.532 41.882 32.13 39.91 32.13 Z" fill="#7f83ff" transform="translate(45.11 81.05)" />
          <path d="M 0 105.43 L 0 0" fill="transparent" stroke="#8f92ff" strokeLinecap="round" strokeWidth="9" transform="translate(33.63 23.31)" />
        </svg>
      );
    case "colors":
      return (
        <svg width="26" height="26" viewBox="0 0 150 150" aria-hidden="true">
          <circle cx="47" cy="52" r="36" fill="#53e255" fillOpacity="0.85" />
          <circle cx="102" cy="52" r="36" fill="#87a9ff" fillOpacity="0.85" />
          <circle cx="74" cy="98" r="36" fill="#ff5545" fillOpacity="0.85" />
        </svg>
      );
    case "consistency":
      return (
        <svg width="26" height="26" viewBox="0 0 150 150" aria-hidden="true">
          <path d="M 0 0 L 99.3 0" stroke="#7de87f" strokeLinecap="round" strokeWidth="10" transform="translate(25.35 34.22)" />
          <path d="M 0 0 L 99.3 0" stroke="#00a825" strokeLinecap="round" strokeWidth="10" transform="translate(25.35 61.41)" />
          <path d="M 0 0 L 99.3 0" stroke="#7de87f" strokeLinecap="round" strokeWidth="10" transform="translate(25.35 88.59)" />
          <path d="M 0 0 L 99.3 0" stroke="#00a825" strokeLinecap="round" strokeWidth="10" transform="translate(25.35 115.78)" />
        </svg>
      );
    case "typography":
      return (
        <svg width="26" height="26" viewBox="0 0 150 150" aria-hidden="true">
          <rect x="24" y="24" width="102" height="102" fill="none" stroke="#ffdad5" strokeWidth="5" />
          <circle cx="24" cy="24" r="8" fill="#ff8a7b" />
          <circle cx="126" cy="24" r="8" fill="#ff8a7b" />
          <circle cx="24" cy="126" r="8" fill="#ff8a7b" />
          <circle cx="126" cy="126" r="8" fill="#ff8a7b" />
          <text x="75" y="96" textAnchor="middle" fill="#ff5545" fontSize="64" fontFamily="Merriweather, serif" fontWeight="700">T</text>
        </svg>
      );
    case "visual-cues":
      return (
        <svg width="26" height="26" viewBox="0 0 150 150" aria-hidden="true">
          <rect x="91" y="91" width="40" height="40" rx="7" fill="#ff7ae3" />
          <circle cx="41" cy="41" r="22" fill="#ff7ae3" />
          <path d="M 41 78 L 41 96 C 41 102 46 106 51 106 L 76 106" fill="none" stroke="#f3a8dc" strokeLinecap="round" strokeWidth="10" />
        </svg>
      );
    case "hierarchy":
      return (
        <svg width="26" height="26" viewBox="0 0 150 150" aria-hidden="true">
          <rect x="15" y="16" width="112" height="54" rx="10" fill="#b1c5ff" />
          <path d="M 20 89 L 103 89" stroke="#598cff" strokeLinecap="round" strokeWidth="10" />
          <path d="M 20 106 L 67 106" stroke="#b1c5ff" strokeLinecap="round" strokeWidth="10" />
          <path d="M 20 123 L 67 123" stroke="#b1c5ff" strokeLinecap="round" strokeWidth="10" />
        </svg>
      );
    default:
      return (
        <svg width="26" height="26" viewBox="0 0 150 150" aria-hidden="true">
          <circle cx="34" cy="40" r="14" fill="#ffdf92" />
          <circle cx="34" cy="75" r="14" fill="#ffdf92" />
          <circle cx="34" cy="110" r="14" fill="#ffdf92" />
          <circle cx="67" cy="40" r="14" fill="#ffdf92" />
          <circle cx="67" cy="75" r="14" fill="#ffdf92" />
          <circle cx="67" cy="110" r="14" fill="#ffdf92" />
          <circle cx="115" cy="40" r="14" fill="#d3a500" />
          <circle cx="115" cy="75" r="14" fill="#d3a500" />
          <circle cx="115" cy="110" r="14" fill="#d3a500" />
        </svg>
      );
  }
}

export default function BentoInteractive({
  countryFlags,
  designProcessSteps,
}: BentoInteractiveProps) {
  const craftBoxRef = useRef<HTMLDivElement>(null);
  const [activePrinciple, setActivePrinciple] = useState(CRAFT_PILLS[0]);
  const [activeStepIdx, setActiveStepIdx] = useState(0);

  return (
    <section
      aria-label="Design craft, experience, and workflow"
      className="w-full bg-[#faf9f5] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-6 md:px-10 xl:px-16">
        <h2 className="sr-only">Design Principles, Experience and Process</h2>

        {/* Architectural 6-column border-collapsed Bento Grid */}
        <div className="grid grid-cols-1 border-l border-t border-[#c6c6c6] md:grid-cols-2 lg:grid-cols-6">
          {/* 1. Design Thinking & Craft (2 cols x 3 rows on lg) */}
          <div className="flex flex-col justify-between border-b border-r border-[#c6c6c6] bg-[#faf9f5] p-6 lg:col-span-2 lg:row-span-3">
            <div>
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-serif text-[20px] font-medium text-[#1a1c1c]">
                  Design Thinking &amp; Craft
                </h3>
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#909191]">
                  Drag / Click
                </span>
              </div>
              <p className="mt-2 min-h-[40px] text-[13px] leading-[1.5] text-[#5d5f5f]">
                <strong className="font-semibold text-[#1a1c1c]">
                  {activePrinciple.label}:
                </strong>{" "}
                {activePrinciple.desc}
              </p>
            </div>

            <div
              ref={craftBoxRef}
              className="relative mt-5 flex flex-wrap gap-2.5 overflow-hidden rounded-xl border border-[#e2e2e2] bg-[#f4f3ee]/70 p-4"
            >
              {CRAFT_PILLS.map((pill) => {
                const isActive = activePrinciple.id === pill.id;
                return (
                  <motion.button
                    key={pill.id}
                    type="button"
                    drag
                    dragConstraints={craftBoxRef}
                    dragElastic={0.15}
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setActivePrinciple(pill)}
                    className={`flex cursor-grab active:cursor-grabbing items-center gap-2 rounded-lg border px-3 py-2 text-left transition-shadow ${
                      isActive
                        ? "border-[#1a1c1c] bg-[#faf9f5] shadow-sm"
                        : "border-[#e2e2e2] bg-[#faf9f5]/95 hover:border-[#c6c6c6]"
                    }`}
                  >
                    <CraftSvg id={pill.id} />
                    <span
                      className="rounded px-1.5 py-0.5 font-mono text-[10px] font-semibold tracking-wide"
                      style={{ backgroundColor: pill.bg, color: pill.color }}
                    >
                      {pill.label}
                    </span>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* 2. Craftmanship (2 cols) */}
          <div className="flex flex-col justify-between border-b border-r border-[#c6c6c6] bg-[#faf9f5] p-6 lg:col-span-2">
            <h3 className="font-serif text-[18px] font-medium text-[#1a1c1c]">
              Craftmanship
            </h3>
            <blockquote className="mt-4 font-serif text-[18px] leading-[1.45] text-[#1a1c1c]">
              &ldquo;I don&rsquo;t design to impress. I design to express, solve,
              and simplify.&rdquo;
            </blockquote>
            <p className="mt-3 font-mono text-[11px] uppercase tracking-[1.5px] text-[#909191]">
              — Warongkon
            </p>
          </div>

          {/* 3. Experience 5+ Years (2 cols x 2 rows on lg) */}
          <div className="flex flex-col justify-between border-b border-r border-[#c6c6c6] bg-[#faf9f5] p-6 lg:col-span-2 lg:row-span-2">
            <div className="flex items-start justify-between">
              <p className="framer-eyebrow">EXPERIENCE</p>
              <span className="rounded-full bg-[#efeee6] px-2.5 py-1 font-mono text-[11px] font-medium text-[#454747]">
                2020 — Present
              </span>
            </div>

            <div className="my-6">
              <div className="font-serif text-[64px] font-medium leading-none tracking-[-0.04em] text-[#1a1c1c]">
                5<span className="text-[#ea6c11]">+</span>{" "}
                <span className="text-[22px] font-normal tracking-normal text-[#5d5f5f]">
                  Years
                </span>
              </div>
              <h3 className="mt-4 font-serif text-[20px] font-medium text-[#1a1c1c]">
                Crafting Digital Products
              </h3>
              <p className="mt-2 text-[14px] leading-[1.6] text-[#5d5f5f]">
                Designing user-centered web and mobile experiences across SaaS
                and consumer platforms.
              </p>
            </div>
          </div>

          {/* 4. Collaboration (2 cols) */}
          <div className="relative flex flex-col justify-between overflow-hidden border-b border-r border-[#c6c6c6] bg-[#faf9f5] p-6 lg:col-span-2">
            <div>
              <p className="framer-eyebrow">COLLABORATION</p>
              <h3 className="mt-2 font-serif text-[19px] font-medium text-[#1a1c1c]">
                Cross-functional Workflow
              </h3>
              <p className="mt-1.5 text-[14px] leading-[1.55] text-[#5d5f5f]">
                Working closely with product and engineering teams.
              </p>
            </div>

            <div className="mt-6 flex items-center gap-4">
              <motion.div
                animate={{ x: [0, 8, 0], y: [0, -3, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#4a4dcf] px-3 py-1 text-[11px] font-medium text-white shadow-sm"
              >
                <span aria-hidden="true">↖</span>
                <span>John</span>
              </motion.div>

              <motion.div
                animate={{ x: [0, -7, 0], y: [0, 4, 0] }}
                transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#00a825] px-3 py-1 text-[11px] font-medium text-white shadow-sm"
              >
                <span aria-hidden="true">↖</span>
                <span>Olivia</span>
              </motion.div>
            </div>
          </div>

          {/* 5. Projects Shipped 20+ (2 cols) */}
          <div className="flex flex-col justify-between border-b border-r border-[#c6c6c6] bg-[#faf9f5] p-6 lg:col-span-2">
            <div className="font-serif text-[52px] font-medium leading-none tracking-[-0.04em] text-[#1a1c1c]">
              20<span className="text-[#ea6c11]">+</span>
            </div>
            <div className="mt-4">
              <h3 className="font-serif text-[19px] font-medium text-[#1a1c1c]">
                Projects Shipped
              </h3>
              <p className="mt-1 text-[14px] text-[#5d5f5f]">
                Delivered across startups &amp; growing teams.
              </p>
            </div>
          </div>

          {/* 6. Languages & Global Reach (2 cols) */}
          <div className="flex flex-col justify-between border-b border-r border-[#c6c6c6] bg-[#faf9f5] p-6 lg:col-span-2">
            <div>
              <p className="framer-eyebrow">LANGUAGES</p>
              <h3 className="sr-only">Languages &amp; Global Collaboration</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                <span className="rounded-md bg-[#efeee6] px-2.5 py-1 font-mono text-[11px] font-semibold tracking-wider text-[#1a1c1c]">
                  THAILAND
                </span>
                <span className="rounded-md bg-[#efeee6] px-2.5 py-1 font-mono text-[11px] font-semibold tracking-wider text-[#1a1c1c]">
                  ENGLISH
                </span>
              </div>
            </div>

            <div className="mt-5 flex items-center -space-x-2">
              {countryFlags.map((flag) => (
                <img
                  key={flag.name}
                  src={flag.src}
                  alt={flag.name}
                  title={flag.name}
                  width={34}
                  height={34}
                  loading="eager"
                  className="h-8 w-8 rounded-full border-2 border-[#faf9f5] object-cover shadow-xs"
                />
              ))}
            </div>
          </div>

          {/* 7. MY DESIGN PROCESS (4 cols) */}
          <div className="flex flex-col justify-between border-b border-r border-[#c6c6c6] bg-[#faf9f5] p-6 lg:col-span-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="framer-eyebrow">MY DESIGN PROCESS</p>
              <span className="font-mono text-[11px] text-[#5d5f5f]">
                Step {activeStepIdx + 1} of {designProcessSteps.length}
              </span>
            </div>

            <h3 className="sr-only">My Design Process</h3>

            <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-5">
              {designProcessSteps.map((item, idx) => {
                const isActive = idx === activeStepIdx;
                return (
                  <button
                    key={item.step}
                    type="button"
                    onClick={() => setActiveStepIdx(idx)}
                    aria-pressed={isActive}
                    className={`flex items-center justify-center gap-1.5 rounded-lg border px-3 py-3 text-center font-sans text-[13px] font-semibold transition-all ${
                      isActive
                        ? "border-[#ea6c11] bg-[#ea6c11] text-[#faf9f5] shadow-sm"
                        : "border-[#c6c6c6] bg-[#f4f3ee] text-[#1a1c1c] hover:border-[#1a1c1c]"
                    }`}
                  >
                    <span className={`font-mono text-[10px] ${isActive ? "text-[#faf9f5]/80" : "text-[#909191]"}`}>
                      0{idx + 1}
                    </span>
                    <span>{item.step}</span>
                  </button>
                );
              })}
            </div>

            <p className="mt-4 rounded-lg border border-[#e2e2e2] bg-[#f4f3ee] px-4 py-3 text-[14px] leading-[1.55] text-[#454747]">
              <strong className="font-semibold text-[#1a1c1c]">
                {designProcessSteps[activeStepIdx]?.step}:
              </strong>{" "}
              {designProcessSteps[activeStepIdx]?.summary}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
