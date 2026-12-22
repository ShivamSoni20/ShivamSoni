import { SiExpress, SiFlask, SiClaude, SiRazorpay, SiSolana, SiStellar, SiSui, SiTypescript, SiPython, SiReact, SiNextdotjs, SiJavascript, SiSolidity, SiLangchain, SiPostgresql, SiDocker, SiGithub, SiRust, SiTailwindcss, SiFastapi, SiNodedotjs, SiSupabase, SiRedis, SiMongodb, SiN8N, SiGit, SiVercel, SiEthereum, SiOpenai, SiPostman, SiHuggingface } from "react-icons/si";
import type { IconType } from "react-icons";
import { Code, ListChecks } from "lucide-react";

const marks: Record<string,[IconType,string]> = {
  "express.js":[SiExpress,"currentColor"], flask:[SiFlask,"currentColor"],
  claude:[SiClaude,"#d97757"], chatgpt:[SiOpenai,"#10a37f"],
  "openai agents sdk":[SiOpenai,"currentColor"], "razorpay webhooks":[SiRazorpay,"#4386ff"],
  solana:[SiSolana,"#9570fa"], stellar:[SiStellar,"currentColor"], sui:[SiSui,"#489dda"],
  evals:[ListChecks,"#16a085"],
  typescript:[SiTypescript,"#3178c6"], python:[SiPython,"#3882b5"], "react.js":[SiReact,"#00aacc"],
  "next.js":[SiNextdotjs,"currentColor"], javascript:[SiJavascript,"#deaa00"], solidity:[SiSolidity,"#888ca6"],
  langchain:[SiLangchain,"#24857e"], postgresql:[SiPostgresql,"#3874a4"],
  docker:[SiDocker,"#2496ed"], github:[SiGithub,"currentColor"], rust:[SiRust,"currentColor"],
  "tailwind css":[SiTailwindcss,"#06b6d4"], fastapi:[SiFastapi,"#009688"], "node.js":[SiNodedotjs,"#65a34b"],
  supabase:[SiSupabase,"#36b481"], redis:[SiRedis,"#db4239"], mongodb:[SiMongodb,"#58ae55"],
  n8n:[SiN8N,"#ef5270"], git:[SiGit,"#ee5335"], vercel:[SiVercel,"currentColor"], ethereum:[SiEthereum,"#7586ed"],
  openai:[SiOpenai,"currentColor"], postman:[SiPostman,"#f66d39"], "hugging face":[SiHuggingface,"#efa712"]
};

const assets: Record<string, string> = {
  cursor: "cursor", codex: "codex", langgraph: "langgraph",
  "mcp (model context protocol)": "mcp", "model context protocol (mcp)": "mcp", mcp: "mcp",
  somnia: "somnia", "the graph": "thegraph", base: "base",
};

function TechMark({ name }: { name: string }) {
  const key = name.toLowerCase();
  const asset = assets[key];
  if (asset) return <i aria-hidden className={"brand-mark " + asset} />;
  const [Icon, color] = marks[key] ?? [Code, "#718198"];
  return <Icon size={15} color={color} aria-hidden />;
}

export function Tags({items}: {items:string[]}) {
  return <div className="tags">{items.map(item =>
    <span key={item}><TechMark name={item}/>{item}</span>
  )}</div>;
}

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

export default function TechStackBadges() {
  return <section>
    <h2>Tech stack</h2>
    {skillCategories.map(group=><div className="skill" key={group.category}>
      <h3>{group.category}</h3><Tags items={group.skills}/>
    </div>)}
  </section>;
}
