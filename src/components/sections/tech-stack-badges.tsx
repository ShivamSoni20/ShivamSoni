import React from "react";
import {
  SiTypescript,
  SiPython,
  SiNextdotjs,
  SiOpenai,
  SiSolidity,
  SiSupabase,
  SiPostgresql,
  SiDocker,
} from "react-icons/si";

const techStack = [
  {
    name: "typescript",
    icon: SiTypescript,
    color: "text-[#3178C6]",
  },
  {
    name: "python",
    icon: SiPython,
    color: "text-[#3776AB]",
  },
  {
    name: "next.js",
    icon: SiNextdotjs,
    color: "text-black dark:text-white",
  },
  {
    name: "openai / mcp",
    icon: SiOpenai,
    color: "text-emerald-600 dark:text-emerald-400",
  },
  {
    name: "solidity / uhi",
    icon: SiSolidity,
    color: "text-zinc-700 dark:text-zinc-300",
  },
  {
    name: "supabase",
    icon: SiSupabase,
    color: "text-[#3ECF8E]",
  },
  {
    name: "postgresql",
    icon: SiPostgresql,
    color: "text-[#4169E1]",
  },
  {
    name: "docker",
    icon: SiDocker,
    color: "text-[#2496ED]",
  },
];

const TechStackBadges = () => {
  return (
    <section>
      <h2 className="mb-6 text-base font-medium text-foreground dark:text-white sm:text-lg">
        generally i be with:
      </h2>
      <div className="mb-6 flex flex-wrap gap-2.5">
        {techStack.map((tech) => {
          const Icon = tech.icon;
          return (
            <div
              key={tech.name}
              className="flex cursor-pointer items-center gap-2 rounded-lg border border-zinc-200 bg-white px-3 py-2 text-center text-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900 sm:px-4"
            >
              <Icon className={`h-4 w-4 ${tech.color}`} />
              <span className="text-xs font-medium text-zinc-900 dark:text-zinc-100 sm:text-sm">
                {tech.name}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default TechStackBadges;