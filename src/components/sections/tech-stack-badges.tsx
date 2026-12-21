import React from "react";

const skillCategories = [
  {
    category: "languages",
    skills: ["javascript", "typescript", "python", "rust", "solidity"],
  },
  {
    category: "frontend",
    skills: ["react.js", "next.js", "tailwind css"],
  },
  {
    category: "backend & ai",
    skills: [
      "node.js",
      "express.js",
      "flask",
      "fastapi",
      "openai",
      "langchain",
      "langgraph",
      "mcp (model context protocol)",
      "openai agents sdk",
      "evals",
      "razorpay webhooks",
      "hugging face",
    ],
  },
  {
    category: "web3",
    skills: [
      "ethereum",
      "base",
      "solana",
      "stellar",
      "somnia",
      "sui",
      "solidity",
      "the graph",
    ],
  },
  {
    category: "data",
    skills: ["postgresql", "supabase", "redis", "mongodb"],
  },
  {
    category: "devops & cloud",
    skills: ["git", "github", "docker", "vercel"],
  },
  {
    category: "tools & ai",
    skills: ["cursor", "claude", "chatgpt", "codex", "postman", "n8n"],
  },
];

const TechStackBadges = () => {
  return (
    <section className="space-y-6">
      <h2 className="text-xl font-bold lowercase text-zinc-900 dark:text-white sm:text-2xl">
        skills:
      </h2>

      <div className="space-y-4">
        {skillCategories.map((group) => (
          <div key={group.category} className="space-y-2">
            <h3 className="text-xs font-semibold lowercase tracking-wide text-zinc-500 dark:text-zinc-400">
              {group.category}
            </h3>
            <div className="flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-md border border-zinc-200 bg-white px-2.5 py-1 text-xs font-medium text-zinc-800 transition-all hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-zinc-700"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TechStackBadges;