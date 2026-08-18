import React from 'react';
import HeaderNavigation from '@/components/sections/header-navigation';
import Footer from '@/components/sections/footer';
import { ExternalLink, Github, Trophy } from 'lucide-react';
import Link from 'next/link';
import { projects } from './projects';

export default function ProofOfWorkPage() {
  return (
    <>
      <div className="min-h-screen bg-white transition-colors dark:bg-zinc-950">
        <div className="mx-auto max-w-[680px] px-4 sm:px-6 md:px-12">
          <HeaderNavigation />
          
          <main className="mt-8 sm:mt-12">
            <div className="mb-12">
              <h1 className="mb-4 text-3xl font-bold lowercase text-zinc-900 dark:text-white sm:text-4xl">
                proof-of-work
              </h1>
              <p className="text-sm leading-7 text-zinc-600 dark:text-zinc-400 sm:text-base">
                a curated collection of top projects, developer tools, and smart contracts built across global hackathons and incubators.
              </p>
            </div>

            <div className="space-y-12">
              {projects.map((project, index) => (
                <article 
                  key={index}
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
                      <div className="mb-3 flex items-center gap-1.5 text-xs font-medium text-amber-700 dark:text-amber-400">
                        <Trophy className="h-3.5 w-3.5 shrink-0" />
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

            <div className="mt-12 rounded-lg border border-zinc-200 bg-zinc-50 p-6 dark:border-zinc-800 dark:bg-zinc-900">
              <p className="text-sm leading-7 text-zinc-600 dark:text-zinc-400 sm:text-base">
                want to see all 50+ repositories? check out my{' '}
                <a
                  href="https://github.com/ShivamSoni20"
                  className="font-medium text-black underline decoration-zinc-200 decoration-4 transition-colors hover:text-zinc-700 dark:text-white dark:decoration-zinc-700 dark:hover:text-zinc-300"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  github profile
                </a>
                {' '}for open source contributions and experiments.
              </p>
            </div>

            <div className="mt-12 h-px w-full bg-zinc-300 dark:bg-zinc-800" />
          </main>
          
          <Footer />
        </div>
      </div>
    </>
  );
}