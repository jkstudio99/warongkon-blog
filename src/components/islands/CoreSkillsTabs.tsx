import React, { useState } from "react";

export interface SkillCategory {
  id: string;
  label: string;
  skills: string[];
}

interface CoreSkillsTabsProps {
  categories: SkillCategory[];
}

export default function CoreSkillsTabs({ categories }: CoreSkillsTabsProps) {
  const [activeId, setActiveId] = useState(categories[0]?.id || "ui");
  const active = categories.find((c) => c.id === activeId) || categories[0];

  return (
    <div className="mt-6">
      <div
        role="tablist"
        aria-label="Core skill categories"
        className="flex flex-wrap gap-2.5"
      >
        {categories.map((cat) => {
          const isSelected = cat.id === active?.id;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveId(cat.id)}
              className={`rounded-full border px-4 py-2 text-[13px] font-semibold transition-all ${
                isSelected
                  ? "border-[#1a1c1c] bg-[#1a1c1c] text-[#faf9f5]"
                  : "border-[#c6c6c6] bg-[#faf9f5] text-[#454747] hover:border-[#1a1c1c] hover:text-[#1a1c1c]"
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {active && (
        <div
          role="tabpanel"
          className="mt-6 rounded-2xl border border-[#e2e2e2] bg-[#f4f3ee] p-6"
        >
          <h3 className="font-serif text-[20px] font-medium text-[#1a1c1c]">
            {active.label}
          </h3>
          <div className="mt-4 flex flex-wrap gap-2.5">
            {active.skills.map((skill) => (
              <span
                key={skill}
                className="rounded-lg border border-[#c6c6c6] bg-[#faf9f5] px-3.5 py-2 text-[14px] font-medium text-[#1a1c1c]"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
