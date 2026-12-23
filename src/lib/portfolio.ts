import type { Metadata } from "next";
import type { Project } from "@/app/proof-of-work/projects";

export const home = "https://shivamsoni.me/";
export const archive = home + "proof-of-work/";
export const projectUrl = (project: Project) => archive + project.slug + "/";
export const name = "Shivam Soni";
export const bio = "Shivam Soni is an AI engineer in Indore, India. He builds autonomous agents, Model Context Protocol (MCP) tools, production AI workflows and Web3 applications.";
export const expertise = ["AI engineering", "AI agents", "Model Context Protocol", "LangGraph", "TypeScript", "Python", "Next.js", "Web3", "Solidity"];
export const archiveDescription = "Explore Shivam Soni’s AI agents, developer tools, Web3 projects and merged open-source pull requests, with GitHub repositories and live demos.";

export function pageMetadata(url: string, title: string, description: string, keywords: string[]): Metadata {
  const image = { url: home + "opengraph-image", width: 1200, height: 630, alt: "Shivam Soni — AI Engineer" };
  return {
    title, description,
    keywords: Array.from(new Set([name, "ShivamSoni20", ...keywords])),
    alternates: { canonical: url, types: { "text/plain": home + "llms.txt" } },
    openGraph: { type: "website", url, title, description, siteName: name, locale: "en_IN", images: [image] },
    twitter: { card: "summary_large_image", creator: "@shivam_soni18", title, description, images: [image] },
  };
}
