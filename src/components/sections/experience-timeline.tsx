import { ChevronDown, CodeXml, Layers, Workflow } from "lucide-react";
import { Tags } from "./tech-stack-badges";

const roles = [
  {
    org: "Independent & Open Source", title: "Full Stack & AI Engineer",
    dates: "2024 – Present", icon: CodeXml, color: "#3775dc",
    description: "Building developer tools, AI agents, and on-chain protocol integrations across global hackathons, including OpenAI, OKX, Mezo, Stellar, and Polkadot. I ship and maintain these projects on ",
    tech: ["TypeScript", "Python", "LangGraph", "Next.js", "Solidity"]
  },
  {
    org: "Atrium Academy & Uniswap Foundation", title: "Uniswap Hook Incubator (UHI9)",
    dates: "2026", icon: Layers, color: "#e34891",
    description: "Completed the intensive Uniswap v4 hook incubator. Built custom AMM hooks, tranche-based liquidity models for StructuredYield, and yield-protected pool primitives to mitigate impermanent loss.",
    tech: ["Solidity", "Uniswap v4", "Foundry"]
  },
  {
    org: "Fiveral Ventures LLP", title: "AI Automation Associate",
    dates: "Oct 2025 – Jan 2026", icon: Workflow, color: "#12956c",
    description: "Built production AI automation workflows integrating LLM APIs, Python, and third-party systems. Designed reliable event-driven workflows using APIs, webhooks, and automation platforms.",
    tech: ["Python", "LLM APIs", "Webhooks"]
  }
];

export default function ExperienceTimeline() {
  return <section>
    <h2>Experience</h2>
    {roles.map(({org,title,dates,description,tech,icon: Icon,color},index) =>
      <details key={org} open={index===0}>
        <summary>
          <Icon color={color} size={20}/>
          <div><strong>{org}</strong><small>{title}</small></div>
          <time>{dates}</time><ChevronDown size={16}/>
        </summary>
        <div className="role">
          <p>{description}{index===0 && <><a href="https://github.com/ShivamSoni20">GitHub</a>.</>}</p>
          <Tags items={tech}/>
        </div>
      </details>
    )}
  </section>;
}
