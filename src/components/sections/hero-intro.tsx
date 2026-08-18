import React from 'react';

const HeroIntro = () => {
  return (
    <header className="mb-6">
      <p className="mb-6 text-base text-zinc-700 dark:text-zinc-300 sm:text-lg">
        i'm shivam soni, an ai-first and web3 software engineer based in sagar, india.
      </p>
      <p className="mb-4 text-sm leading-7 text-zinc-600 dark:text-zinc-400 sm:text-base">
        i build developer tools, autonomous ai agents, and workflow automation systems using typescript, python, next.js, openai/claude apis, and model context protocol (mcp). passionate about structured llm workflows, deterministic validation, backend engineering, and decentralized protocols.
      </p>
      <p className="mb-6 text-sm leading-7 text-zinc-600 dark:text-zinc-400 sm:text-base">
        recently part of the atrium academy uniswap hook incubator (uhi9) building uniswap v4 hooks, and actively participating in global hackathons across openai, okx, mezo, stellar, and polkadot ecosystems.
      </p>
    </header>
  );
};

export default HeroIntro;