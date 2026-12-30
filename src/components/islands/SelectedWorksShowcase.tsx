import React from "react";

export interface SelectedWorkCard {
  slug: string;
  shortTitle: string;
  title: string;
  summary: string;
  category: string;
  year: string;
  liveUrl?: string;
  liveLabel?: string;
  cardBg: string;
  thumbnailSrc: string;
  thumbnailSrcSet?: string;
  thumbnailAlt: string;
  thumbnailWidth: number;
  thumbnailHeight: number;
}

interface SelectedWorksShowcaseProps {
  items: SelectedWorkCard[];
}

function FramerArrowUpRight({
  className = "",
  size = 20,
  strokeWidth = 2,
}: {
  className?: string;
  size?: number;
  strokeWidth?: number;
}) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M 8.5 8.5 L 8.5 0 L 0 0"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        transform="translate(8.75 6.75)"
      />
      <path
        d="M 10.25 0 L 0 10.25"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        transform="translate(6.75 7)"
      />
    </svg>
  );
}

export default function SelectedWorksShowcase({ items }: SelectedWorksShowcaseProps) {
  if (!items.length) return null;

  return (
    <div
      className="relative w-full border-t border-[#c6c6c6] bg-[#faf9f5]"
      style={{ overflowX: "clip" }}
    >
      {/* Architectural vertical 1440px framing lines */}
      <div className="pointer-events-none absolute inset-0 mx-auto max-w-[1440px] border-x border-[#c6c6c6]" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-[1440px] pt-14 pb-16 min-[1200px]:pt-20 min-[1200px]:pb-24">
        <div className="px-6 text-center">
          <p className="framer-eyebrow mb-2">Portfolio Highlights</p>
          <h2 className="framer-h2 text-[#1a1c1c]">Selected Works</h2>
        </div>

        {/* Stage holding Sticky Crossing Ribbon Stripes + ScrollTrigger Stacked Cards */}
        <div data-works-stage className="relative mt-10 min-[1200px]:mt-12">
          {/* Sticky Diagonal Crossing Stripes Backdrop (behind stacked cards) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0"
          >
            <div className="sticky top-[14vh] flex h-[72vh] w-full items-center justify-center overflow-hidden">
              {/* Stripe 1 (+8deg) */}
              <div
                data-works-stripe
                className="absolute left-[-6%] right-[-6%] flex h-[50px] min-[1200px]:h-[80px] items-center overflow-hidden border-y border-[#c6c6c6] shadow-[0_10px_24px_-6px_rgba(0,0,0,0.14)] transition-colors duration-500"
                style={{
                  transform: "rotate(8deg)",
                  backgroundColor: "#dae2ff",
                  color: "#00419f",
                }}
              >
                <div className="animate-marquee flex items-center gap-12 whitespace-nowrap font-serif text-[20px] min-[1200px]:text-[28px] font-medium tracking-[-0.03em]">
                  {Array.from({ length: 10 }).map((_, idx) => (
                    <span key={idx} className="inline-flex items-center gap-12">
                      <span data-stripe-text>{items[0].category}</span>
                      <span className="h-2.5 w-2.5 rounded-full bg-current opacity-50" />
                    </span>
                  ))}
                </div>
              </div>

              {/* Stripe 2 (-8deg) */}
              <div
                data-works-stripe
                className="absolute left-[-6%] right-[-6%] flex h-[50px] min-[1200px]:h-[80px] items-center overflow-hidden border-y border-[#c6c6c6] shadow-[0_10px_24px_-6px_rgba(0,0,0,0.14)] transition-colors duration-500"
                style={{
                  transform: "rotate(-8deg)",
                  backgroundColor: "#dae2ff",
                  color: "#00419f",
                }}
              >
                <div className="animate-marquee-reverse flex items-center gap-12 whitespace-nowrap font-serif text-[20px] min-[1200px]:text-[28px] font-medium tracking-[-0.03em]">
                  {Array.from({ length: 10 }).map((_, idx) => (
                    <span key={idx} className="inline-flex items-center gap-12">
                      <span data-stripe-text>{items[0].shortTitle}</span>
                      <span className="h-2.5 w-2.5 rounded-full bg-current opacity-50" />
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Stacked Cards */}
          <div className="relative z-10 mx-auto flex w-[calc(100%-32px)] max-w-[720px] flex-col gap-10 min-[810px]:w-[82%] min-[1200px]:w-[76%] min-[1200px]:max-w-[1080px] min-[1200px]:gap-0">
            {items.map((item, index) => (
              <div
                key={item.slug}
                data-work-slot
                data-work-index={index}
                data-category={item.category}
                data-title={item.shortTitle}
                className="min-[1200px]:sticky min-[1200px]:top-20 min-[1200px]:flex min-[1200px]:min-h-[82vh] min-[1200px]:items-center min-[1200px]:justify-center"
                style={{ zIndex: index + 1 }}
              >
                <article
                  id={`selected-work-${item.slug}`}
                  data-work-card
                  aria-labelledby={`selected-work-title-${item.slug}`}
                  className="group relative w-full scroll-mt-24 overflow-hidden border border-[#c6c6c6] bg-[#faf9f5] p-4 shadow-[0_16px_40px_-14px_rgba(26,28,28,0.14)] transition-colors duration-300 hover:bg-[#f4f3ee]"
                  style={{ transformOrigin: "center center" }}
                >
                  <a
                    href={`/works/${item.slug}/`}
                    className="relative z-10 grid grid-cols-1 gap-6 text-inherit no-underline outline-offset-8 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#c45600] min-[1200px]:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] min-[1200px]:gap-8"
                  >
                    <div
                      className="self-center overflow-hidden border border-[#c6c6c6]"
                      style={{ backgroundColor: item.cardBg }}
                    >
                      <img
                        src={item.thumbnailSrc}
                        srcSet={item.thumbnailSrcSet}
                        sizes="(max-width: 809px) calc(100vw - 66px), (max-width: 1199px) 688px, 800px"
                        alt={item.thumbnailAlt}
                        width={item.thumbnailWidth}
                        height={item.thumbnailHeight}
                        loading="lazy"
                        decoding="async"
                        className="block h-auto w-full transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transform-none"
                      />
                    </div>

                    <div className="flex min-w-0 flex-col items-start justify-center gap-3.5 pb-3 min-[810px]:gap-4 min-[1200px]:py-4 min-[1200px]:pr-4">
                      <h3
                        id={`selected-work-title-${item.slug}`}
                        className="font-serif text-[20px] font-medium leading-[1.25] tracking-[-0.03em] text-[#1a1c1c] min-[810px]:text-[24px]"
                      >
                        {item.title}
                      </h3>
                      <p className="line-clamp-3 text-[14px] leading-[1.55] text-[#454747]">
                        {item.summary}
                      </p>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full border border-[#c6c6c6] bg-[#efeee6] px-2.5 py-1 text-[11px] font-medium leading-none text-[#454747]">
                          {item.category}
                        </span>
                        <span className="rounded-full border border-[#c6c6c6] bg-[#efeee6] px-2.5 py-1 text-[11px] font-medium leading-none text-[#454747]">
                          {item.year}
                        </span>
                      </div>
                      <span className="mt-1 inline-flex h-[35px] w-[42px] items-center justify-center rounded-[22px] bg-[#efeee6] text-[#1a1c1c] transition-all duration-300 group-hover:bg-[#1a1c1c] group-hover:text-[#faf9f5]">
                        <FramerArrowUpRight size={24} strokeWidth={1.6} />
                      </span>
                    </div>
                  </a>
                  {item.liveUrl && (
                    <div className="relative z-20 mt-3 flex justify-end border-t border-[#e2e2e2] pt-2.5">
                      <a
                        href={item.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#9d4400] no-underline hover:text-[#ea6c11] hover:underline underline-offset-4"
                      >
                        <span>{item.liveLabel ?? "Visit live site"}</span>
                        <FramerArrowUpRight size={15} strokeWidth={1.8} />
                      </a>
                    </div>
                  )}
                </article>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 mt-12 flex justify-center min-[1200px]:mt-14">
          <a
            href="/works/"
            className="framer-btn h-12 bg-[#1a1c1c] px-6 text-[15px] font-semibold text-[#faf9f5] no-underline hover:bg-[#262626]"
          >
            <span className="corner-tl" aria-hidden="true" />
            <span className="corner-tr" aria-hidden="true" />
            <span className="corner-bl" aria-hidden="true" />
            <span className="corner-br" aria-hidden="true" />
            <span>More Case Studies</span>
            <span className="arrow-wrap" aria-hidden="true">
              <FramerArrowUpRight className="arrow-default" size={20} strokeWidth={2} />
              <FramerArrowUpRight className="arrow-hover text-[#ea6c11]" size={20} strokeWidth={2} />
            </span>
          </a>
        </div>
      </div>
    </div>
  );
}
