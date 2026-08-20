"use client";

import React, { useState } from "react";
import GitHubCalendar from 'react-github-calendar';
import { cn } from "@/lib/utils";

const GithubContributions = () => {
  const [selectedYear, setSelectedYear] = useState<number | undefined>(undefined);
  const years = [2026, 2025, 2024];

  // Custom theme with bright green colors
  const customTheme = {
    light: ['#ebedf0', '#9be9a8', '#40c463', '#30a14e', '#216e39'],
    dark: ['#161b22', '#0e4429', '#006d32', '#26a641', '#39d353'],
  };

  return (
    <div className="lowercase w-full">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-bold lowercase text-zinc-900 dark:text-white sm:text-2xl">
          github contributions:
        </h2>
      </div>

      <div className="rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900 sm:p-5">
        <div className="w-full overflow-x-auto overflow-y-hidden">
          <div className="flex justify-center min-w-max py-2">
            <GitHubCalendar 
              username="ShivamSoni20" 
              year={selectedYear}
              theme={customTheme}
              colorScheme="light"
              blockSize={10.5}
              blockMargin={2.5}
              fontSize={12}
              throwOnError={false}
              errorMessage="unable to load github contributions for the selected period."
              labels={{
                totalCount: '{{count}} contributions in {{year}}',
              }}
            />
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-center gap-2 pt-3 border-t border-zinc-100 dark:border-zinc-800">
          <button
            onClick={() => setSelectedYear(undefined)}
            className={cn(
              "rounded-md border px-3 py-1 text-xs font-medium transition-colors",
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
                "rounded-md border px-3 py-1 text-xs font-medium transition-colors",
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
    </div>
  );
};

export default GithubContributions;