import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import ShowcaseFilm from "./ShowcaseFilm";
import type { ShowcaseItem } from "@src/data/case-study-types";

export interface WorksGridCardItem {
  slug: string;
  title: string;
  summary: string;
  thumbnailSrc: string;
  thumbnailSrcSet?: string;
  thumbnailAlt: string;
  liveUrl?: string;
  liveLabel?: string;
  role: string;
  year: string;
  tags: string[];
  categories: string[];
  featured: boolean;
  ctaLabel: string;
  showcase?: Pick<ShowcaseItem, "category" | "motion">;
}

interface WorksGridInteractiveProps {
  caseStudies: WorksGridCardItem[];
  showcaseItems: WorksGridCardItem[];
  conceptItems: WorksGridCardItem[];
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

function CreativeCard({ item }: { item: WorksGridCardItem }) {
  const film = item.showcase?.motion;
  const href = `/works/${item.slug}/`;
  return (
    <article className="min-w-0">
      {film ? (
        <ShowcaseFilm title={item.title} film={film} poster={item.thumbnailSrc} descriptionId={item.slug + "-description"} />
      ) : (
        <a href={href} className="block focus-visible:outline-brand-orange-dark">
          <img
            src={item.thumbnailSrc} srcSet={item.thumbnailSrcSet}
            sizes="(max-width: 767px) 100vw, (max-width: 1279px) 55vw, 600px"
            alt={item.thumbnailAlt} width={960} height={600} loading="lazy"
            className="aspect-[8/5] w-full object-cover"
          />
        </a>
      )}
      {film && <p className="sr-only" id={item.slug + "-description"}>{film.description}</p>}
      <a href={href} className="group block pt-4 text-ink no-underline focus-visible:outline-brand-orange-dark">
        <div className="flex flex-wrap items-baseline justify-between gap-2 text-[14px] text-ink-muted">
          <span>{item.showcase?.category}</span>
          <span className="font-mono">{item.year}</span>
        </div>
        <h3 className="mt-2 flex items-center justify-between gap-2 font-serif text-[28px] font-medium leading-tight tracking-[-0.025em] group-hover:text-brand-orange-deep max-md:text-[22px]">
          {item.title}<ArrowUpRight size={24} strokeWidth={1.6} aria-hidden="true" className="shrink-0 text-brand-orange-dark" />
        </h3>
        <p className="mt-2 text-[16px] leading-normal text-ink-secondary max-md:text-[15px]">{item.summary}</p>
      </a>
    </article>
  );
}

function WorkShowcaseCard({
  item,
  index,
  lead = false,
}: {
  item: WorksGridCardItem;
  index: number;
  lead?: boolean;
}) {
  const prefersReduced = useReducedMotion();
  if (item.showcase) return <CreativeCard item={item} />;

  return (
    <motion.article
      // Cards stay visible before the script loads: only the position animates.
      initial={prefersReduced ? false : { y: 40 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        type: "spring",
        bounce: 0.2,
        duration: 0.65,
        delay: prefersReduced ? 0 : (index % 2) * 0.08,
      }}
      className={`group relative flex min-w-0 flex-col border border-[#c6c6c6] bg-[#f4f3ee] p-[23px] transition-colors duration-300 hover:border-[#ea6c11] max-md:p-[16px] ${lead ? "xl:col-span-2" : ""}`}
    >
      <a
        href={`/works/${item.slug}/`}
        className="block flex-1 text-inherit no-underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#c45600]"
      >
        {/* Outer thumbnail wrap allows the 4 corner square pins to expand -6px outward cleanly */}
        <div className={`relative aspect-[1.63] w-full bg-[#efeee6] ${lead ? "xl:aspect-[2.2]" : ""}`}>
          <div className="relative h-full w-full overflow-hidden">
            <img
              src={item.thumbnailSrc}
              srcSet={item.thumbnailSrcSet}
              sizes={lead ? "(max-width: 767px) calc(100vw - 64px), (max-width: 1279px) 650px, 1150px" : "(max-width: 767px) calc(100vw - 64px), (max-width: 1279px) 650px, 560px"}
              alt={item.thumbnailAlt}
              width={760}
              height={466}
              loading={index < 2 ? "eager" : "lazy"}
              decoding="async"
              className="block h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04] group-focus-within:scale-[1.04] motion-reduce:transform-none"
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

        <h3 className="mt-[22px] mb-[10px] font-serif text-[24px] font-medium leading-[1.3] tracking-[-0.02em] text-[#1a1c1c] max-lg:text-[20px] max-md:mt-[18px] max-md:text-[18px]">
          {item.title}
        </h3>
        <p className="line-clamp-2 text-[16px] leading-[1.5] text-[#454747] max-md:text-[14px]">
          {item.summary}
        </p>
        <p className="mt-[14px] text-[14px] leading-[1.5] text-[#5d5f5f]">
          {item.role}, {item.year}
        </p>
        <ul aria-label="Technology and methods" className="mt-[12px] flex flex-wrap gap-[6px]">
          {item.tags.map((tag) => (
            <li key={tag} className="border border-[#c6c6c6] bg-[#faf9f5] px-[10px] py-[4px] text-[13px] leading-[1.4] text-[#454747]">
              {tag}
            </li>
          ))}
        </ul>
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

const ALL = "All work";
// Software, AI and product work comes before graphic work.
const CATEGORY_ORDER = [
  "Software Product",
  "AI & Automation",
  "E-commerce",
  "Design System",
  "UX/UI & Mobile",
  "Graphic & Creative",
];

function WorkGroup({ heading, items, className = "", lead = false }: { heading: string; items: WorksGridCardItem[]; className?: string; lead?: boolean }) {
  return (
    <div className={className}>
      <h2 className="mb-[28px] font-serif text-[36px] font-medium leading-[1.2] tracking-[-0.035em] text-[#1a1c1c] max-md:mb-[20px] max-md:text-[28px]">
        {heading}
      </h2>
      <div className="grid grid-cols-2 gap-[24px] max-xl:grid-cols-1 max-xl:gap-[28px]">
        {items.map((item, idx) => (
          <WorkShowcaseCard key={item.slug} item={item} index={idx} lead={lead && idx === 0} />
        ))}
      </div>
    </div>
  );
}

export default function WorksGridInteractive({
  caseStudies,
  showcaseItems,
  conceptItems,
}: WorksGridInteractiveProps) {
  const [category, setCategory] = useState(ALL);
  const everything = [...caseStudies, ...showcaseItems];
  const filters = [ALL, ...CATEGORY_ORDER.filter((name) => everything.some((item) => item.categories.includes(name)))];
  const isAll = category === ALL;
  const matches = everything.filter((item) => item.categories.includes(category));
  const featured = caseStudies.filter((item) => item.featured);
  const more = caseStudies.filter((item) => !item.featured);

  return (
    <>
      <section aria-label="Case studies" lang="en" className="w-full bg-[#faf9f5]">
        <div className="mx-auto max-w-[1440px] border-x border-[#c6c6c6] px-[68px] pt-[64px] pb-[100px] max-xl:px-[32px] max-md:px-[16px] max-md:pt-[32px] max-md:pb-[64px]">
          <div className="mx-auto max-w-[1200px] max-xl:max-w-[700px]">
            <div role="group" aria-label="Filter by category" className="mb-[48px] flex flex-wrap gap-[8px] max-md:mb-[32px]">
              {filters.map((name) => (
                <button
                  key={name}
                  type="button"
                  aria-pressed={category === name}
                  onClick={() => setCategory(name)}
                  className={`min-h-[44px] border px-[16px] text-[15px] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c45600] ${
                    category === name
                      ? "border-[#1a1c1c] bg-[#1a1c1c] text-white"
                      : "border-[#c6c6c6] bg-transparent text-[#454747] hover:border-[#ea6c11] hover:text-[#ab4700]"
                  }`}
                >
                  {name}
                </button>
              ))}
            </div>
            <p className="sr-only" aria-live="polite">
              {isAll ? `${everything.length} projects` : `${matches.length} projects in ${category}`}
            </p>
            {isAll ? (
              <>
                <WorkGroup heading="Featured projects" items={featured} lead />
                <WorkGroup heading="More case studies" items={more} className="mt-[96px] max-md:mt-[64px]" />
              </>
            ) : (
              <WorkGroup key={category} heading={category} items={matches} />
            )}
          </div>
        </div>
      </section>

      {/* Multidisciplinary Showcase 1440px Blueprint Frame */}
      {isAll && <section id="showcase" aria-labelledby="showcase-heading" lang="en" className="w-full scroll-mt-16 bg-[#faf9f5]">
        <div className="mx-auto max-w-[1440px] border-x border-t border-[#c6c6c6] px-[32px] py-[64px] max-md:px-[16px] max-md:py-[48px]">
          <div className="mx-auto flex max-w-[1200px] flex-col gap-[32px] max-md:gap-[24px]">
            <header className="flex flex-col gap-[12px]">
              <h2
                id="showcase-heading"
                className="font-serif text-[48px] font-medium leading-[1.2] tracking-[-0.04em] text-[#1a1c1c] max-lg:text-[38px] max-md:text-[32px]"
              >
                Multidisciplinary Showcase
              </h2>
              <p className="font-serif text-[28px] font-medium leading-[1.2] tracking-[-0.02em] text-[#5d5f5f] max-lg:text-[24px] max-md:text-[20px]">
                Graphic design &amp; motion graphics
              </p>
            </header>

            <div className="grid grid-cols-2 gap-x-8 gap-y-12 max-lg:gap-x-5 max-md:grid-cols-1 max-md:gap-y-9">
              {showcaseItems.map((item) => (
                <CreativeCard key={item.slug} item={item} />
              ))}
            </div>
          </div>
        </div>
      </section>}

      {isAll && <section id="concepts" aria-labelledby="concepts-heading" lang="en" className="w-full scroll-mt-16 bg-[#faf9f5]">
        <div className="mx-auto max-w-[1440px] border-x border-t border-[#c6c6c6] px-[32px] py-[64px] max-md:px-[16px] max-md:py-[48px]">
          <div className="mx-auto flex max-w-[1200px] flex-col gap-[32px] max-md:gap-[24px]">
            <header className="flex flex-col gap-[12px]">
              <h2
                id="concepts-heading"
                className="font-serif text-[48px] font-medium leading-[1.2] tracking-[-0.04em] text-[#1a1c1c] max-lg:text-[38px] max-md:text-[32px]"
              >
                Concept rebuilds
              </h2>
              <p className="max-w-[720px] text-[17px] leading-normal text-[#454747] max-md:text-[15px]">
                For work I cannot publish. Brands, screens and data here are new and fictional.
              </p>
            </header>

            <div className="grid grid-cols-3 gap-x-6 gap-y-12 max-lg:grid-cols-2 max-md:grid-cols-1 max-md:gap-y-9">
              {conceptItems.map((item) => (
                <CreativeCard key={item.slug} item={item} />
              ))}
            </div>
          </div>
        </div>
      </section>}
    </>
  );
}
