import React, { useState } from "react";

export interface FaqItem {
  question: string;
  answer: string;
}

interface FaqAccordionProps {
  headingLine1: string;
  headingLine2: string;
  subheading: string;
  items: FaqItem[];
}

export default function FaqAccordion({
  headingLine1,
  headingLine2,
  subheading,
  items,
}: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section aria-label="Frequently Asked Questions" className="w-full bg-[#faf9f5] py-16 lg:py-24">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-6 md:px-10 xl:px-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Sticky Header */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              <p className="framer-eyebrow">FAQ</p>
              <h2 className="framer-h2 mt-3 text-[#1a1c1c]">
                {headingLine1}
                <br />
                {headingLine2}
              </h2>
              <p className="mt-4 max-w-[380px] text-[16px] leading-[1.6] text-[#5d5f5f]">
                {subheading}
              </p>
            </div>
          </div>

          {/* Right Accordion List */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-[#c6c6c6] border-y border-[#c6c6c6]">
              {items.map((item, idx) => {
                const isOpen = openIndex === idx;
                const panelId = `faq-panel-${idx}`;
                const buttonId = `faq-trigger-${idx}`;

                return (
                  <div key={item.question} className="py-1">
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-6 py-5 text-left transition-colors hover:text-[#ea6c11]"
                    >
                      <span className="font-serif text-[18px] sm:text-[20px] font-medium leading-[1.4] tracking-[-0.01em] text-[#1a1c1c]">
                        {item.question}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#c6c6c6] text-[18px] leading-none text-[#1a1c1c] transition-transform duration-200 ${
                          isOpen ? "rotate-45 border-[#ea6c11] bg-[#ea6c11] text-[#faf9f5]" : ""
                        }`}
                      >
                        +
                      </span>
                    </button>

                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      hidden={!isOpen}
                      className="pb-5 pr-10 text-[15px] leading-[1.65] text-[#5d5f5f]"
                    >
                      {item.answer}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
