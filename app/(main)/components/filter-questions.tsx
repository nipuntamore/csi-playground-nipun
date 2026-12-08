
"use client";

import { useState } from "react";
import FilterCheckboxGroup from "./checkbox";

type FilterValues = {
  difficulty: "All" | "Easy" | "Medium" | "Hard";
  year: string;
  topics: string[];
};

type FiltersProps = {
  onApply?: (filters: FilterValues) => void;
};

export function Filters({ onApply }: FiltersProps) {
  const [isOpen, setIsOpen] = useState(false);

  // Temporary selections
  const [selected, setSelected] = useState("Select year");
  const [difficulty, setDifficulty] =
    useState<"All" | "Easy" | "Medium" | "Hard">("All");
  const [selectedTopics, setSelectedTopics] = useState<string[]>([]);

  // Applied filters
  const [appliedFilters, setAppliedFilters] = useState<FilterValues>({
    difficulty: "All",
    year: "Select year",
    topics: [],
  });

  const options = ["All years", "FY", "SY", "TY", "LY"];

  const difficulties: Array<"All" | "Easy" | "Medium" | "Hard"> = [
    "All",
    "Easy",
    "Medium",
    "Hard",
  ];

  // Toggle topic selection
  const handleTopicToggle = (topic: string) => {
    setSelectedTopics((prev) =>
      prev.includes(topic)
        ? prev.filter((item) => item !== topic)
        : [...prev, topic]
    );
  };

  // Apply filters
  const handleApply = () => {
    const filters: FilterValues = {
      difficulty,
      year: selected,
      topics: selectedTopics,
    };

    setAppliedFilters(filters);
    onApply?.(filters);
  };

  // Reset filters
  const handleReset = () => {
    const defaultFilters: FilterValues = {
      difficulty: "All",
      year: "Select year",
      topics: [],
    };

    setDifficulty("All");
    setSelected("Select year");
    setSelectedTopics([]);
    setIsOpen(false);

    setAppliedFilters(defaultFilters);
    onApply?.(defaultFilters);
  };

  return (
    <section className="mt-[60px] rounded-xl border-2 border-[#48BAA7] bg-card p-10 text-foreground">

      <h2 className="flex items-center gap-3 font-bold">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="36"
          height="36"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#64E9C9"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
        </svg>
        Filter
      </h2>

      <h3 className="mt-5 text-foreground">Difficulty</h3>

      <div className="mt-2 mb-5 grid grid-cols-2 gap-2">
        {difficulties.map((level) => (
          <button
            key={level}
            type="button"
            onClick={() => setDifficulty(level)}
            className={`rounded-3xl border-2 p-1.5 text-foreground transition-colors ${
              difficulty === level
                ? "border-[#48BAA7] font-semibold"
                : "border-border hover:border-[#48BAA7]"
            }`}
          >
            {level}
          </button>
        ))}
      </div>

      <h3 className="text-foreground">Year</h3>

      <div className="relative inline-block w-56 text-left">
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="flex w-full items-center justify-between rounded-lg border border-border bg-card px-4 py-2.5 text-sm font-medium text-foreground shadow-sm hover:bg-background focus:outline-none"
        >
          <span>{selected}</span>

          <svg
            className={`h-4 w-4 transition-transform duration-200 ${
              isOpen ? "rotate-180" : ""
            }`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </button>

        {isOpen && (
          <div className="absolute right-0 z-10 mt-2 w-full origin-top-right rounded-lg border border-border bg-card shadow-lg">
            <ul className="py-1 text-sm text-foreground">
              {options.map((option) => (
                <li key={option}>
                  <button
                    type="button"
                    onClick={() => {
                      setSelected(option);
                      setIsOpen(false);
                    }}
                    className="block w-full px-4 py-2 text-left text-foreground hover:bg-background"
                  >
                    {option}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div>
        <FilterCheckboxGroup
          title={"Topics"}
          options={[
            "Arrays",
            "Strings",
            "Linked Lists",
            "Stacks",
            "Queues",
            "Trees",
            "Graphs",
            "Sorting",
            "Searching",
            "Dynamic Programming",
            "Greedy Algorithms",
            "Recursion",
          ]}
          selectedValues={selectedTopics}
          onToggle={handleTopicToggle}
        />
      </div>

      {/* Apply and Reset Buttons */}
      <div className="mt-8 flex flex-col gap-3">

        <button
          type="button"
          onClick={handleApply}
          className="w-full rounded-full bg-[#48BAA7] px-5 py-3 font-semibold text-[#0A192F] transition hover:bg-[#64E9C9]"
        >
          Apply Filters
        </button>

        <button
          type="button"
          onClick={handleReset}
          className="w-full rounded-full border-2 border-[#48BAA7] px-5 py-3 font-semibold text-foreground transition hover:bg-[#48BAA7] hover:text-[#0A192F]"
        >
          Reset Filters
        </button>

      </div>

    </section>
  );
}
