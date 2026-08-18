import React from 'react';

const ExperienceTimeline = () => {
  return (
    <section className="mt-12 sm:mt-16">
      <div className="mb-8 h-px w-full bg-zinc-300 dark:bg-zinc-800" />
      <h2 className="mb-8 text-xl font-bold lowercase text-zinc-900 dark:text-white sm:text-2xl">
        experiences:
      </h2>

      <div className="space-y-10 sm:space-y-12">
        {/* Experience 1 */}
        <div className="group">
          <div className="mb-2 flex flex-col items-start justify-between gap-1 sm:flex-row sm:items-center sm:gap-0">
            <h3 className="flex items-center text-base font-semibold lowercase text-zinc-900 dark:text-white sm:text-lg">
              uniswap hook incubator (uhi9)
              <span className="ml-2 inline-block h-2 w-2 rounded-full bg-emerald-500" />
            </h3>
            <span className="text-xs text-zinc-500 dark:text-zinc-400 sm:text-sm">
              2026
            </span>
          </div>
          <p className="mb-1 text-sm italic text-zinc-600 dark:text-zinc-400 sm:text-base">
            atrium academy & uniswap foundation
          </p>
          <p className="text-sm leading-7 text-zinc-600 dark:text-zinc-400 sm:text-base">
            selected for the intensive uniswap v4 hook incubator. built custom amm hooks, tranche-based liquidity models (structuredyield), and yield-protected pool primitives mitigating impermanent loss.
          </p>
        </div>

        {/* Experience 2 */}
        <div className="group">
          <div className="mb-2 flex flex-col items-start justify-between gap-1 sm:flex-row sm:items-center sm:gap-0">
            <h3 className="flex items-center text-base font-semibold lowercase text-zinc-900 dark:text-white sm:text-lg">
              ai automation associate
              <span className="ml-2 inline-block h-2 w-2 rounded-full bg-emerald-500" />
            </h3>
            <span className="text-xs text-zinc-500 dark:text-zinc-400 sm:text-sm">
              oct 2025 – jan 2026
            </span>
          </div>
          <p className="mb-1 text-sm italic text-zinc-600 dark:text-zinc-400 sm:text-base">
            fiveral ventures llp
          </p>
          <p className="text-sm leading-7 text-zinc-600 dark:text-zinc-400 sm:text-base">
            built ai-powered automation workflows integrating llm apis, python, and third-party systems. designed event-driven workflows using apis, webhooks, and automation platforms with high operational reliability.
          </p>
        </div>

        {/* Experience 3 */}
        <div className="group">
          <div className="mb-2 flex flex-col items-start justify-between gap-1 sm:flex-row sm:items-center sm:gap-0">
            <h3 className="flex items-center text-base font-semibold lowercase text-zinc-900 dark:text-white sm:text-lg">
              independent full stack & ai engineer
            </h3>
            <span className="text-xs text-zinc-500 dark:text-zinc-400 sm:text-sm">
              2024 – present
            </span>
          </div>
          <p className="mb-1 text-sm italic text-zinc-600 dark:text-zinc-400 sm:text-base">
            open source developer & hackathon builder
          </p>
          <p className="text-sm leading-7 text-zinc-600 dark:text-zinc-400 sm:text-base">
            building developer tools, ai agents, and on-chain protocol integrations across global hackathons (openai, okx, mezo, stellar, polkadot). actively shipping and maintaining projects on{' '}
            <a
              href="https://github.com/ShivamSoni20"
              className="font-medium text-black underline decoration-zinc-200 decoration-4 transition-colors hover:text-zinc-700 dark:text-white dark:decoration-zinc-700 dark:hover:text-zinc-300"
              target="_blank"
              rel="noopener noreferrer"
            >
              github
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
};

export default ExperienceTimeline;