import React from "react";

export interface SelectedWorkCard {
  slug: string;
  shortTitle: string;
  title: string;
  summary: string;
  category: string;
  year: string;
  cardBg: string;
  thumbnailSrc: string;
  thumbnailAlt: string;
}

interface SelectedWorksShowcaseProps {
  items: SelectedWorkCard[];
}

function ArrowIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 18 18 6M6 6h12v12" />
    </svg>
  );
}

export default function SelectedWorksShowcase({ items }: SelectedWorksShowcaseProps) {
  if (!items.length) return null;

  return (
    <div className="border-t border-[#c6c6c6] pb-16 pt-12 min-[1200px]:pb-16">
      <div className="text-center">
        <h2 className="framer-h2 text-[#1a1c1c]">Selected Works</h2>
      </div>

      {/* Every project stays in the document. Sticky positioning supplies the
          original scroll stack without replacing content during hydration. */}
      <div className="mx-auto mt-12 flex w-[calc(100%-40px)] max-w-[800px] flex-col gap-12 min-[810px]:w-4/5 min-[1200px]:mt-16 min-[1200px]:gap-20">
        {items.map((item, index) => (
          <article
            key={item.slug}
            id={`selected-work-${item.slug}`}
            aria-labelledby={`selected-work-title-${item.slug}`}
            className="group scroll-mt-24 border border-[#c6c6c6] bg-[#faf9f5] p-4 min-[1200px]:sticky min-[1200px]:top-24 motion-reduce:static"
            style={{ zIndex: index + 1 }}
          >
            <a
              href={`/works/${item.slug}/`}
              className="grid grid-cols-1 gap-8 text-inherit no-underline outline-offset-8 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#c45600] min-[810px]:grid-cols-2"
              aria-labelledby={`selected-work-title-${item.slug}`}
            >
              <div className="overflow-hidden border border-[#c6c6c6]" style={{ backgroundColor: item.cardBg }}>
                <img
                  src={item.thumbnailSrc}
                  alt={item.thumbnailAlt}
                  width={400}
                  height={400}
                  loading="eager"
                  decoding="async"
                  className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transform-none min-[1200px]:h-[398px] min-[1200px]:aspect-auto"
                />
              </div>

              <div className="flex min-w-0 flex-col items-start justify-center gap-4 pb-4 min-[810px]:py-4">
                <h3
                  id={`selected-work-title-${item.slug}`}
                  className="font-serif text-[20px] font-medium leading-[1.2] tracking-[-0.04em] text-[#1a1c1c] min-[810px]:text-[24px]"
                >
                  {item.title}
                </h3>
                <p className="line-clamp-3 text-[14px] leading-[1.5] text-[#454747] min-[810px]:text-[14px]">
                  {item.summary}
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-[#c6c6c6] bg-[#efeee6] px-2 py-1 text-[11px] font-medium leading-none text-[#454747]">
                    {item.category}
                  </span>
                  <span className="rounded-full border border-[#c6c6c6] bg-[#efeee6] px-2 py-1 text-[11px] font-medium leading-none text-[#454747]">
                    {item.year}
                  </span>
                </div>
                <span className="mt-1 inline-flex h-11 w-14 items-center justify-center rounded-full border border-[#c6c6c6] bg-[#efeee6] text-[#1a1c1c] transition-colors group-hover:border-[#1a1c1c] group-hover:bg-[#1a1c1c] group-hover:text-[#faf9f5]">
                  <ArrowIcon />
                </span>
              </div>
            </a>
          </article>
        ))}
      </div>

      <div className="mt-12 flex justify-center min-[1200px]:mt-16">
        <a href="/works/" className="framer-btn bg-[#1a1c1c] h-12 px-6 text-[15px] font-semibold text-[#faf9f5] no-underline hover:bg-[#262626]">
          <span className="corner-tl" aria-hidden="true" />
          <span className="corner-tr" aria-hidden="true" />
          <span className="corner-bl" aria-hidden="true" />
          <span className="corner-br" aria-hidden="true" />
          <span>More Case Studies</span>
          <span className="arrow-wrap" aria-hidden="true">
            <svg className="arrow-default" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7 17 17 7M7 7h10v10" />
            </svg>
            <svg className="arrow-hover text-[#ea6c11]" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7 17 17 7M7 7h10v10" />
            </svg>
          </span>
        </a>
      </div>
    </div>
  );
}
