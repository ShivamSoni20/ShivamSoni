"use client";

import React, { useState } from "react";
import GitHubCalendar from 'react-github-calendar';
import { cn } from "@/lib/utils";

const GithubContributions = () => {
  const [selectedYear, setSelectedYear] = useState<number | undefined>(undefined);
  const years = [2026, 2025, 2024, 2023];

  // Custom theme with bright green colors
  const customTheme = {
    light: ['#ebedf0', '#9be9a8', '#40c463', '#30a14e', '#216e39'],
    dark: ['#161b22', '#0e4429', '#006d32', '#26a641', '#39d353'],
  };

  return (
    <div className="lowercase">
      <div className="mb-6 overflow-x-auto">
        <GitHubCalendar 
          username="ShivamSoni20" 
          year={selectedYear}
          theme={customTheme}
          colorScheme="light"
        />
      </div>

      <div className="mt-6 flex flex-wrap justify-center gap-2">
        <button
          onClick={() => setSelectedYear(undefined)}
          className={cn(
            "rounded-md border px-3 py-1 text-sm transition-colors",
            selectedYear === undefined
              ? "border-black bg-black text-white dark:border-white dark:bg-white dark:text-black"
              : "border-zinc-300 bg-white text-black hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-white dark:hover:bg-zinc-800"
          )}
        >
          last year
        </button>
        {years.map((year) => (
          <button
            key={year}
            onClick={() => setSelectedYear(year)}
            className={cn(
              "rounded-md border px-3 py-1 text-sm transition-colors",
              selectedYear === year
                ? "border-black bg-black text-white dark:border-white dark:bg-white dark:text-black"
                : "border-zinc-300 bg-white text-black hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-white dark:hover:bg-zinc-800"
            )}
          >
            {year}
          </button>
        ))}
      </div>
    </div>
  );
};

export default GithubContributions;