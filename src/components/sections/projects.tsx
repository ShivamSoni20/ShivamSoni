import Link from "next/link";
import { Globe, Github, ArrowUpRight } from "lucide-react";
import { projects as archive } from "@/app/proof-of-work/projects";
import { Tags } from "./tech-stack-badges";

const projects = [
  {
    name: "biz coach",
    live: "https://bizz-coach.vercel.app",
    code: "https://github.com/ShivamSoni20/Biz-Coach",
    description: "turns a founder's answers into a company brain — sop's, judgment rules, and a live api their team and ai agents can use. answer 5 questions, get knowledge.md, processes.md and judgment.md plus a read-only share link and a json endpoint."
  },
  {
    name: "preflight",
    live: "https://preflight-flax.vercel.app",
    code: "https://github.com/ShivamSoni20/PreFlight",
    description: "test your agent service before the marketplace does. paste an endpoint url and preflight probes its network, protocol, and x402 payment behavior, then hands you a readiness score with evidence for every check and a fix for every failure."
  },
  {
    name: "recover",
    code: "https://github.com/ShivamSoni20/Recover",
    description: "autonomous payment-recovery agent built on signed razorpay webhooks, postgresql state, and human approval. duplicate webhook events are handled with an atomic database claim so only one run can proceed, and payment authorisation stays separate from ai reasoning — the model never decides whether money moves."
  },
  {
    name: "ambiguity compiler",
    code: "https://github.com/ShivamSoni20/AmbiguityCompiler",
    description: "mcp server that turns vague requirements into validated behavioural contracts before implementation, with human approval."
  }
];

const groups = [
  { title: "Applied AI & developer tools", slugs: ["recover","biz-coach","ambiguity-compiler","preflight"] },
  { title: "AI × Web3", slugs: ["talk-to-defi","molswarm-hivemind","agent-trust"] },
  { title: "Web3 & protocols", slugs: ["structured-yield-hook","mezopay","invoice-veil","quorex","invisible-rail"] }
];

export default function Projects() {
  return <section>
    <h2>Projects</h2>
    {groups.map(({title,slugs})=><div key={title}>
      <h3 className="category">{title}</h3>
      {slugs.map(slug=>{
        const project = archive.find(p=>p.slug===slug)!;
        const featured = projects.find(p=>p.code===project.github);
        const live = featured ? featured.live : project.live;
        return <article key={slug}>
          <h4><Link href={"/proof-of-work/"+slug+"/"}>{project.title} <ArrowUpRight size={15}/></Link></h4>
          <p>{featured?.description ?? project.description}</p>
          <Tags items={project.tech}/>
          <div className="destinations">
            {live && live!=="#" && <a href={live} target="_blank" rel="noopener noreferrer"><Globe size={14}/>Live demo</a>}
            {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer"><Github size={14}/>Source code</a>}
          </div>
        </article>;
      })}
    </div>)}
    <Link href="/proof-of-work/">View all proof of work ↗</Link>
  </section>;
}
