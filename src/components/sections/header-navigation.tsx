"use client";

import Link from "next/link";
import React from "react";
import { 
  ThemeToggleButton1, 
  ThemeToggleButton2, 
  ThemeToggleButton3, 
  ThemeToggleButton4, 
  ThemeToggleButton5 
} from "@/components/ui/theme-toggles";

const HeaderNavigation = () => {
  return (
    <nav className="mb-4 py-5 border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950 transition-colors md:mb-12 lg:mb-12">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center sm:gap-0">
        <div className="flex items-center">
          <Link
            href="/"
            className="flex items-center justify-center gap-2 text-2xl font-semibold lowercase tracking-tight text-black transition-colors hover:text-zinc-700 dark:text-white dark:hover:text-zinc-300 sm:text-3xl"
          >
            shivam soni
          </Link>
        </div>
        <div className="flex flex-row items-center gap-4">
          <Link
            href="https://github.com/ShivamSoni20"
            target="_blank"
            rel="noopener noreferrer"
            className="relative flex items-center text-sm lowercase text-black transition-all hover:text-zinc-700 dark:text-white dark:hover:text-zinc-300 sm:text-base"
          >
            github
          </Link>
          <Link
            href="/proof-of-work"
            className="relative flex items-center text-sm lowercase text-black transition-all hover:text-zinc-700 dark:text-white dark:hover:text-zinc-300 sm:text-base"
          >
            proof-of-work
          </Link>
                    <div className="flex items-center gap-2">
            <ThemeToggleButton1 className="size-8 sm:size-5" />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default HeaderNavigation;