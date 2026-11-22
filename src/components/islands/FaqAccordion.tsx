import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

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
    <section aria-label="Frequently Asked Questions" className="w-full border-t border-[#c6c6c6] bg-[#faf9f5]">
      <div className="mx-auto max-w-[1440px] border-x border-[#c6c6c6] px-5 py-16 min-[810px]:px-8 min-[1200px]:px-16 min-[1200px]:py-24">
        <div className="mx-auto max-w-[1200px] grid grid-cols-1 gap-8 min-[810px]:grid-cols-12 min-[810px]:gap-8 lg:gap-14">
          {/* Left Sticky Header */}
          <div className="min-[810px]:col-span-4 lg:col-span-5">
            <div className="min-[810px]:sticky min-[810px]:top-24">
              <p className="framer-eyebrow">FAQ</p>
              <h2 className="framer-h2 mt-3 text-[#1a1c1c]">
                {headingLine1}
                <br />
                {headingLine2}
              </h2>
              <p className="mt-4 max-w-[380px] text-[15px] min-[1200px]:text-[16px] leading-[1.6] text-[#5d5f5f]">
                {subheading}
              </p>
            </div>
          </div>

          {/* Right Accordion List */}
          <div className="min-[810px]:col-span-8 lg:col-span-7">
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
                      <span className="font-serif text-[18px] min-[1200px]:text-[20px] font-medium leading-[1.4] tracking-[-0.01em] text-[#1a1c1c]">
                        {item.question}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#c6c6c6] text-[18px] leading-none text-[#1a1c1c] transition-all duration-200 ${
                          isOpen ? "rotate-45 border-[#ea6c11] bg-[#ea6c11] text-[#faf9f5]" : ""
                        }`}
                      >
                        +
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={panelId}
                          role="region"
                          aria-labelledby={buttonId}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="pb-5 pr-10 text-[15px] leading-[1.65] text-[#5d5f5f]">
                            {item.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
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
