import PortfolioSchema from "@/components/portfolio-schema";
import { pageMetadata, archive, archiveDescription, expertise } from "@/lib/portfolio";
import React from 'react';
import Contributions from '@/components/sections/contributions';
import { ExternalLink, Github } from 'lucide-react';
import Link from 'next/link';
import { projects } from './projects';

export const metadata = pageMetadata(archive, "AI & Web3 Projects and Open Source | Shivam Soni", archiveDescription, expertise);

export const revalidate = 300;

export default function ProofOfWorkPage() {
  return (
    <>
      <div className="archive">
        <div className="archive-inner">
          
          <main className="archive-main">
            <PortfolioSchema collection />
            <div className="mb-12">
              <h1 className="mb-4 text-3xl font-bold lowercase text-zinc-900 dark:text-white sm:text-4xl">
                proof-of-work
              </h1>
              <p className="text-sm leading-7 text-zinc-600 dark:text-zinc-400 sm:text-base">
                Explore my AI agents, developer tools, Web3 projects and merged open-source contributions. Each project links to its source code and, where available, a live demo.
              </p>
            </div>

            <Contributions />

            <div className="mt-12 space-y-12">
              {projects.map((project) => (
                <article 
                  key={project.slug}
                  className="group rounded-lg border border-zinc-200 bg-white p-6 transition-all hover:border-zinc-300 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-700"
                >
                  <Link href={`/proof-of-work/${project.slug}`} className="block">
                    <div className="mb-2 flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-center">
                      <h2 className="text-xl font-semibold lowercase text-zinc-900 transition-colors group-hover:text-zinc-700 dark:text-white dark:group-hover:text-zinc-300">
                        {project.title}
                      </h2>
                      <span className="text-xs text-zinc-500 dark:text-zinc-400">
                        {project.year}
                      </span>
                    </div>

                    {project.hackathon && (
                      <div className="mb-3 text-xs font-medium text-amber-700 dark:text-amber-400">
                        <span>
                          {project.hackathon}
                          {project.hackathonTrack ? ` — ${project.hackathonTrack}` : ''}
                        </span>
                      </div>
                    )}
                    
                    <p className="mb-4 text-sm leading-7 text-zinc-600 dark:text-zinc-400 sm:text-base">
                      {project.description}
                    </p>
                  </Link>

                  <div className="mb-4 flex flex-wrap gap-2">
                    {project.tech.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="rounded-md border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs font-medium text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-4">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-sm font-medium text-zinc-900 transition-colors hover:text-zinc-600 dark:text-white dark:hover:text-zinc-300"
                      >
                        <Github className="h-4 w-4" />
                        <span>view code</span>
                      </a>
                    )}
                    {project.live && project.live !== "#" && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-sm font-medium text-zinc-900 transition-colors hover:text-zinc-600 dark:text-white dark:hover:text-zinc-300"
                      >
                        <ExternalLink className="h-4 w-4" />
                        <span>live demo</span>
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-12 h-px w-full bg-zinc-300 dark:bg-zinc-800" />
          </main>
          
        </div>
      </div>
    </>
  );
}