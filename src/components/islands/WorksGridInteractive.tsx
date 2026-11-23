import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { CharBlurReveal } from "./FramerTextReveal";

export interface WorksGridCardItem {
  slug: string;
  title: string;
  summary: string;
  thumbnailSrc: string;
  thumbnailSrcSet?: string;
  thumbnailAlt: string;
  liveUrl?: string;
  liveLabel?: string;
  ctaLabel: string;
}

interface WorksGridInteractiveProps {
  caseStudies: WorksGridCardItem[];
  showcaseItems: WorksGridCardItem[];
}

function DiagonalArrowIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M7 17L17 7M8 7h9v9"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function WorkShowcaseCard({
  item,
  index,
}: {
  item: WorksGridCardItem;
  index: number;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.article
      initial={prefersReduced ? false : { opacity: 0, y: 56 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        type: "spring",
        bounce: 0.2,
        duration: 0.65,
        delay: prefersReduced ? 0 : (index % 2) * 0.08,
      }}
      className="group relative flex min-w-0 flex-col border border-[#c6c6c6] bg-[#f4f3ee] p-[23px] transition-colors duration-300 hover:border-[#ea6c11] max-md:p-[16px]"
    >
      <a
        href={`/works/${item.slug}/`}
        className="block flex-1 text-inherit no-underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#c45600]"
      >
        {/* Outer thumbnail wrap allows the 4 corner square pins to expand -6px outward cleanly */}
        <div className="relative aspect-[1.63] w-full bg-[#efeee6]">
          <div className="relative h-full w-full overflow-hidden">
            <img
              src={item.thumbnailSrc}
              srcSet={item.thumbnailSrcSet}
              sizes="(max-width: 767px) calc(100vw - 64px), (max-width: 1199px) 45vw, 620px"
              alt={item.thumbnailAlt}
              width={760}
              height={466}
              loading={index < 2 ? "eager" : "lazy"}
              decoding="async"
              className="block h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] group-focus-within:scale-[1.04] motion-reduce:transform-none"
            />

            {/* Framer .framer-hai5t6 curtain sliding down on hover */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 -top-[4px] h-[1%] bg-black/45 opacity-0 transition-all duration-[480ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:top-0 group-hover:h-full group-hover:opacity-100 group-focus-within:top-0 group-focus-within:h-full group-focus-within:opacity-100 motion-reduce:transition-none"
            />

            {/* Centered hover CTA */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex items-center justify-center gap-2 font-serif text-[20px] font-medium leading-[1.4] text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100 max-lg:text-[18px] max-md:text-[16px]"
            >
              <span>{item.ctaLabel}</span>
              <DiagonalArrowIcon />
            </div>
          </div>

          {/* Exact Framer 4 corner orange squares expanding from inset 10px (opacity 0, scale 0.4) to -6px (opacity 1, scale 1) */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-[10px] top-[10px] z-10 h-[12px] w-[12px] scale-[0.4] border-2 border-[#f4f3ee] bg-[#c45600] opacity-0 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-left-[6px] group-hover:-top-[6px] group-hover:scale-100 group-hover:opacity-100 group-focus-within:-left-[6px] group-focus-within:-top-[6px] group-focus-within:scale-100 group-focus-within:opacity-100 motion-reduce:transition-none"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-[10px] top-[10px] z-10 h-[12px] w-[12px] scale-[0.4] border-2 border-[#f4f3ee] bg-[#c45600] opacity-0 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-right-[6px] group-hover:-top-[6px] group-hover:scale-100 group-hover:opacity-100 group-focus-within:-right-[6px] group-focus-within:-top-[6px] group-focus-within:scale-100 group-focus-within:opacity-100 motion-reduce:transition-none"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[10px] left-[10px] z-10 h-[12px] w-[12px] scale-[0.4] border-2 border-[#f4f3ee] bg-[#c45600] opacity-0 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-bottom-[6px] group-hover:-left-[6px] group-hover:scale-100 group-hover:opacity-100 group-focus-within:-bottom-[6px] group-focus-within:-left-[6px] group-focus-within:scale-100 group-focus-within:opacity-100 motion-reduce:transition-none"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[10px] right-[10px] z-10 h-[12px] w-[12px] scale-[0.4] border-2 border-[#f4f3ee] bg-[#c45600] opacity-0 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-bottom-[6px] group-hover:-right-[6px] group-hover:scale-100 group-hover:opacity-100 group-focus-within:-bottom-[6px] group-focus-within:-right-[6px] group-focus-within:scale-100 group-focus-within:opacity-100 motion-reduce:transition-none"
          />
        </div>

        <h2 className="mt-[22px] mb-[10px] font-serif text-[24px] font-medium leading-[1.3] tracking-[-0.02em] text-[#1a1c1c] max-lg:text-[20px] max-md:mt-[18px] max-md:text-[18px]">
          {item.title}
        </h2>
        <p className="line-clamp-2 text-[16px] leading-[1.5] text-[#454747] max-md:text-[14px]">
          {item.summary}
        </p>
      </a>

      {item.liveUrl && (
        <div className="mt-4 border-t border-[#e2e2e2] pt-3">
          <a
            href={item.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[14px] font-medium text-[#ab4700] no-underline hover:text-[#ea6c11] hover:underline underline-offset-4"
          >
            <span>{item.liveLabel || "Visit live site"}</span>
            <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" className="shrink-0" />
          </a>
        </div>
      )}
    </motion.article>
  );
}

export default function WorksGridInteractive({
  caseStudies,
  showcaseItems,
}: WorksGridInteractiveProps) {
  return (
    <>
      {/* All Case Studies 1440px Blueprint Frame */}
      <section aria-label="All Case Studies" className="w-full bg-[#faf9f5]">
        <div className="mx-auto max-w-[1440px] border-x border-[#c6c6c6] px-[68px] py-[100px] max-xl:px-[32px] max-xl:pt-[64px] max-xl:pb-[100px] max-md:px-[16px] max-md:pt-[32px] max-md:pb-[64px]">
          <div className="mx-auto grid max-w-[1200px] grid-cols-2 gap-[24px] max-xl:max-w-[700px] max-xl:grid-cols-1 max-xl:gap-[28px]">
            {caseStudies.map((study, idx) => (
              <WorkShowcaseCard key={study.slug} item={study} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* Multidisciplinary Showcase 1440px Blueprint Frame */}
      <section aria-labelledby="showcase-heading" className="w-full bg-[#faf9f5]">
        <div className="mx-auto max-w-[1440px] border-x border-t border-[#c6c6c6] px-[32px] py-[64px] max-md:px-[16px] max-md:py-[48px]">
          <div className="mx-auto flex max-w-[1200px] flex-col gap-[32px] max-md:gap-[24px]">
            <header className="flex flex-col gap-[12px]">
              <h2
                id="showcase-heading"
                className="font-serif text-[48px] font-medium leading-[1.2] tracking-[-0.04em] text-[#1a1c1c] max-lg:text-[38px] max-md:text-[32px]"
              >
                <CharBlurReveal
                  text="Multidisciplinary Showcase"
                  trigger="inView"
                  stagger={0.03}
                />
              </h2>
              <p className="font-serif text-[28px] font-medium leading-[1.2] tracking-[-0.02em] text-[#5d5f5f] max-lg:text-[24px] max-md:text-[20px]">
                Logo Designing | Video Editing | Package Designing
              </p>
            </header>

            <div className="grid grid-cols-2 gap-[32px] max-lg:gap-[20px] max-md:grid-cols-1 max-md:gap-[16px]">
              {showcaseItems.map((item, idx) => (
                <WorkShowcaseCard key={item.slug} item={item} index={idx} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
