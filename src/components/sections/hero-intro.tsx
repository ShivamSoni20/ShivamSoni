import Image from "next/image";

export default function HeroIntro() {
  return <header className="intro">
    <div className="identity">
      <div className="portrait">
        <Image unoptimized src="https://github.com/ShivamSoni20.png?size=192" width={88} height={88} alt="Shivam Soni" priority />
        <span aria-hidden="true">👋</span>
      </div>
      <div>
        <h1>Hello, I’m Shivam<span>.</span></h1>
        <p>AI Engineer &amp; Web3 Builder</p>
      </div>
    </div>
    <p>I’m Shivam Soni, an AI engineer based in Indore, India. I build autonomous AI agents, Model Context Protocol (MCP) tools, and production AI workflows with TypeScript, Python, LangGraph, and Next.js.</p>
    <p>I built Recover for payment recovery and Preflight for testing AI agent endpoints. My Web3 work includes Uniswap v4 hooks. I completed Atrium Academy’s Uniswap Hook Incubator (UHI9).</p>
  </header>;
}
