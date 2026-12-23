export type Project = {
  slug: string;
  title: string;
  year: string;
  hackathon?: string;
  hackathonTrack?: string;
  summary: string;
  description: string;
  tech: string[];
  github?: string;
  live?: string;
  image?: string;
  links?: { label: string; href: string }[];
  video?: string;
};

export const projects: Project[] = [
  {
    slug: "recover",
    summary: "Recover verifies Razorpay webhooks and prevents duplicate payment recovery runs with PostgreSQL. A human approves every payment action.",
    title: "Recover",
    year: "August 2026",
    description:
      "A payment recovery agent that verifies signed Razorpay webhooks and uses PostgreSQL to prevent duplicate runs. A human approves payment actions. The AI model never decides whether money moves.",
    tech: ["TypeScript", "Razorpay webhooks", "PostgreSQL"],
    github: "https://github.com/ShivamSoni20/Recover",
  },
  {
    slug: "biz-coach",
    summary: "Biz Coach turns five founder answers into operating procedures and decision rules that teams can read and AI agents can access through a JSON API.",
    title: "Biz Coach",
    year: "May 2026",
    description:
      "Five questions turn a founder's answers into operating procedures and judgment rules. Teams can read the resulting Markdown files through a read-only link, and AI agents can access them through a JSON API.",
    tech: ["TypeScript", "Markdown", "JSON API"],
    github: "https://github.com/ShivamSoni20/Biz-Coach",
    live: "https://bizz-coach.vercel.app",
  },
  {
    slug: "ambiguity-compiler",
    summary: "Ambiguity Compiler is an MCP server that finds competing interpretations of software requirements and generates tests before a developer approves one.",
    title: "Ambiguity Compiler",
    year: "July 2026",
    hackathon: "OpenAI Build Week",
    hackathonTrack: "Developer Tools Track",
    description:
      "An MCP-powered developer tool that converts vague, ambiguous software issue descriptions into competing behavioral contracts, generates test cases where they disagree, and locks the intended behavior with human approval before Codex writes code.",
    tech: [
      "TypeScript",
      "Model Context Protocol (MCP)",
      "OpenAI Responses API",
      "Codex",
      "OpenRouter",
      "Node.js",
      "Vite",
    ],
    github: "https://github.com/ShivamSoni20/AmbiguityCompiler",
    live: "https://ambiguity-compiler.vercel.app",
  },
  {
    slug: "preflight",
    summary: "Preflight uses LangGraph to check agent endpoints for network, MCP and x402 payment failures. Each check includes evidence and suggested fixes.",
    title: "Preflight",
    year: "July 2026",
    hackathon: "OKX.AI Genesis Hackathon",
    hackathonTrack: "Software Services & Utility Track",
    description:
      "A production-ready preflight scanner and validator for free and x402-powered Agent-to-MCP (A2MCP) endpoints. Catches protocol, networking, SSL, DNS, and payment-challenge failures before an Agent Service Provider reaches marketplace review, turning every failure into an actionable fix.",
    tech: [
      "TypeScript",
      "Next.js",
      "LangGraph",
      "x402 v2 Protocol",
      "Model Context Protocol (MCP)",
      "CAIP-2 / X Layer",
      "Tailwind CSS",
    ],
    github: "https://github.com/ShivamSoni20/PreFlight",
    live: "https://preflight-flax.vercel.app",
  },
  {
    slug: "structured-yield-hook",
    summary: "StructuredYield is a Uniswap v4 hook that separates principal and fee income for liquidity providers and reserves swap fees to cover impermanent loss.",
    title: "StructuredYield — Uniswap v4 Hook",
    year: "June 2026",
    hackathon: "Atrium Academy — Uniswap Hook Incubator (UHI9)",
    hackathonTrack: "Impermanent Loss & Yield Systems",
    description:
      "A Uniswap v4 Hook that splits standard LP liquidity positions into two tranches: Principal Tokens (PT-LP, protected against impermanent loss by a junior USDC reserve) and Yield Tokens (YT-LP, capturing 80% of pool swap fees). Routes 20% of swap fees to an insurance reserve to make LPing predictable for conservative capital.",
    tech: [
      "Solidity",
      "Uniswap v4 Hooks",
      "PoolManager",
      "Foundry",
      "TypeScript",
      "Next.js",
      "Ethers.js",
    ],
    github: "https://github.com/ShivamSoni20/StructuredYield-Hook",
    live: "https://structured-yield-hook.vercel.app",
  },
  {
    slug: "mezopay",
    summary: "MezoPay is a team project on Mezo Testnet for sending Bitcoin-backed MUSD, splitting bills and managing savings with usernames and XMTP messaging.",
    title: "MezoPay — Bitcoin-Backed MUSD Banking",
    year: "May 2026",
    hackathon: "Mezo × Supernormal Hackathon",
    hackathonTrack: "Supernormal dApps (MUSD) & Bank on Bitcoin",
    description:
      "Team project for self-service consumer Bitcoin banking on Mezo Testnet. Enables sending, requesting, bill-splitting, and savings pots in Bitcoin-backed MUSD using @username handles instead of raw hex addresses, eliminating gas confusion. Integrates XMTP for peer-to-peer transaction messaging.",
    tech: [
      "Next.js 14",
      "TypeScript",
      "Solidity",
      "Mezo Testnet",
      "MUSD",
      "XMTP",
      "Tailwind CSS",
    ],
    github: "https://github.com/ShivamSoni20/MezoPay",
    live: "https://mezopay.nikhilraikwar.me",
  },
  {
    slug: "talk-to-defi",
    summary: "Talk to DeFi turns natural language requests into transactions on Avalanche Fuji using Claude, an on-chain agent identity and x402 oracle payments.",
    title: "Talk to DeFi",
    year: "June 2026",
    hackathon: "Speedrun June 2026 Hackathon",
    hackathonTrack: "ERC-8004 Identity & x402 Agentic Payments Bounties",
    description:
      "An autonomous conversational DeFi agent on Avalanche Fuji. Converts plain-English financial intents into executed on-chain transactions using Claude 3.5 Sonnet, an ERC-8004 on-chain agent identity/reputation NFT, and x402 autonomous micropayments to purchase live oracle APY data.",
    tech: [
      "Next.js",
      "Claude 3.5 Sonnet",
      "Ethers.js",
      "Avalanche Fuji",
      "ERC-8004",
      "x402 Protocol",
      "Tailwind CSS",
    ],
    github: "https://github.com/ShivamSoni20/Talk-To-Defi",
    live: "https://talk-to-defi.vercel.app",
  },
  {
    slug: "invoice-veil",
    summary: "InvoiceVeil uses zero-knowledge proofs and Stellar Soroban contracts to verify an invoice falls within an agreed range without revealing its amount.",
    title: "InvoiceVeil — ZK Private Invoice Settlement",
    year: "July 2026",
    hackathon: "Stellar ZK / Soroban Challenge",
    hackathonTrack: "Stellar Testnet Privacy Track",
    description:
      "Proof-gated private invoice settlement on Stellar using Soroban smart contracts and BN254 host functions. A business registers public invoice range bounds, keeps the exact price private, and generates a client-side Circom Groth16 zero-knowledge proof that the hidden invoice is within range to unlock settlement.",
    tech: [
      "Rust",
      "Soroban SDK",
      "Circom",
      "SnarkJS (Groth16)",
      "BN254 Host Functions",
      "React",
      "Stellar Wallets Kit",
    ],
    github: "https://github.com/ShivamSoni20/InvoiceVeil",
    live: "https://invoice-veil.vercel.app",
  },
  {
    slug: "quorex",
    summary: "Quorex is a DeFi vault on Polkadot Hub Testnet that uses OpenZeppelin governance to control withdrawals, strategy changes and fund allocations.",
    title: "Quorex — Un-Ruggable DeFi Vault",
    year: "April 2026",
    hackathon: "Polkadot Solidity Hackathon 2026",
    hackathonTrack: "EVM Smart Contract & OpenZeppelin Track ($1,000)",
    description:
      "An un-ruggable DeFi yield vault deployed on Polkadot Hub Testnet (EVM) where all strategy changes, vault reallocations, and withdrawals are strictly enforced on-chain through OpenZeppelin governance contracts, eliminating unilateral private-key and compromised multisig attack vectors.",
    tech: [
      "Solidity",
      "OpenZeppelin Governance",
      "Hardhat",
      "TypeScript",
      "Polkadot Hub EVM",
      "React",
      "Tailwind CSS",
    ],
    github: "https://github.com/ShivamSoni20/Quorex",
    live: "https://quorex-one.vercel.app",
  },
  {
    slug: "molswarm-hivemind",
    summary: "MolSwarm Hivemind coordinates specialist AI agents on Stacks and uses Clarity smart contracts to release escrow when jobs are complete.",
    title: "MolSwarm Hivemind — Autonomous Agent Economy",
    year: "March 2026",
    hackathon: "BUIDL Battle #2",
    hackathonTrack: "Stacks / Bitcoin sBTC & USDCx Track",
    description:
      "An autonomous multi-agent economy on Bitcoin via Stacks. Pairs AI agents (Molbots) with Clarity smart contracts using sBTC and USDCx. An orchestrator agent parses on-chain job requests with GPT-4o, hires specialist sub-agents, and atomically releases escrowed funds upon task completion with zero human intervention.",
    tech: [
      "Clarity",
      "Stacks Blockchain",
      "sBTC",
      "USDCx",
      "Leather Wallet",
      "React",
      "OpenAI GPT-4o",
    ],
    github: "https://github.com/ShivamSoni20/MolSwarm_Hivemind",
    live: "https://moltbook-hivemind-two.vercel.app",
  },
  {
    slug: "agent-trust",
    summary: "AgentTrust uses transaction history on Base Sepolia to calculate reputation and credit scores for autonomous AI agents.",
    title: "AgentTrust — AI Agent Credit Bureau",
    year: "February 2026",
    hackathon: "USDC Hackathon on Moltbook",
    hackathonTrack: "#AgenticCommerce Track",
    description:
      "A decentralized credit bureau and reputation scoring system for autonomous AI agents on Base Sepolia. Tracks agent transaction histories and calculates dynamic credit scores to enable undercollateralized or risk-assessed agentic commerce.",
    tech: [
      "Solidity (0.8.20)",
      "Base Sepolia",
      "Next.js 14",
      "TypeScript",
      "USDC",
      "Tailwind CSS",
    ],
    github: "https://github.com/ShivamSoni20/AgentTrust",
    live: "https://agent-trust-mauve.vercel.app/",
  },
  {
    slug: "invisible-rail",
    summary: "InvisibleRail is a USDC checkout that records the refund policy for each purchase and applies those rules to later refund requests on Arc Testnet.",
    title: "InvisibleRail — Merchant USDC Checkout",
    year: "July 2026",
    hackathon: "Encode Club Programmable Money Hackathon",
    hackathonTrack: "Build on Arc Track",
    description:
      "A merchant USDC checkout engine with immutable refund-policy versioning and deterministic refund-policy evaluation. Binds each purchase to the exact refund policy active at checkout and executes autonomous, explainable refund decisions logged on-chain.",
    tech: [
      "Solidity",
      "TypeScript",
      "Circle Wallets",
      "Arc Testnet",
      "Next.js",
      "Tailwind CSS",
    ],
    github: "https://github.com/ShivamSoni20/Invisible-Rail",
    live: "https://invisible-rail.vercel.app",
  },
];

export const getProjectBySlug = (slug: string) =>
  projects.find((p) => p.slug === slug);
