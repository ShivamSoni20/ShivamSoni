import React from 'react';
import HeaderNavigation from '@/components/sections/header-navigation';
import Footer from '@/components/sections/footer';
import Link from 'next/link';
import { ExternalLink, Github, ArrowLeft, Trophy } from 'lucide-react';
import { getProjectBySlug, projects } from '../projects';
import { HeroVideoDialog } from '@/components/ui/hero-video-dialog';

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return (
      <div className="min-h-screen bg-white transition-colors dark:bg-zinc-950">
        <div className="mx-auto max-w-[680px] px-4 sm:px-6 md:px-12">
          <HeaderNavigation />
          <main className="mt-8 sm:mt-12">
            <p className="text-sm text-zinc-600 dark:text-zinc-400">project not found.</p>
            <Link href="/proof-of-work" className="mt-6 inline-flex items-center gap-2 text-sm text-zinc-900 underline dark:text-white">
              <ArrowLeft className="h-4 w-4" /> back to proof-of-work
            </Link>
          </main>
          <Footer />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white transition-colors dark:bg-zinc-950">
      <div className="mx-auto max-w-[680px] px-4 sm:px-6 md:px-12">
        <HeaderNavigation />
        <main className="mt-8 sm:mt-12">
          <Link href="/proof-of-work" className="mb-6 inline-flex items-center gap-2 text-sm text-zinc-900 underline decoration-zinc-200 decoration-4 hover:text-zinc-700 dark:text-white dark:decoration-zinc-700 dark:hover:text-zinc-300">
            <ArrowLeft className="h-4 w-4" /> back to proof-of-work
          </Link>

          <h1 className="mb-2 text-3xl font-bold lowercase text-zinc-900 dark:text-white sm:text-4xl">
            {project.title}
          </h1>
          <p className="mb-2 text-sm text-zinc-500 dark:text-zinc-400">{project.year}</p>

          {project.hackathon && (
            <div className="mb-6 inline-flex items-center gap-1.5 rounded-md border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-medium text-amber-800 dark:border-amber-800/40 dark:bg-amber-950/30 dark:text-amber-300">
              <Trophy className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
              <span>
                {project.hackathon}
                {project.hackathonTrack ? ` • ${project.hackathonTrack}` : ''}
              </span>
            </div>
          )}

          {/* Hero Video Dialog if video exists */}
          {project.video && (
            <div className="mb-6">
              <HeroVideoDialog
                videoSrc={project.video.replace('watch?v=', 'embed/')}
                thumbnailSrc={`https://img.youtube.com/vi/${project.video.split('v=')[1]}/maxresdefault.jpg`}
                thumbnailAlt={project.title + ' video thumbnail'}
              />
            </div>
          )}

          {project.image && (
            <div className="mb-6 overflow-hidden rounded-lg border border-zinc-200 dark:border-zinc-800">
              <img src={project.image} alt={project.title} className="w-full" />
            </div>
          )}

          <p className="mb-6 text-sm leading-7 text-zinc-700 dark:text-zinc-300">
            {project.description}
          </p>

          {project.links && project.links.length > 0 && (
            <div className="mb-8">
              <p className="mb-3 text-sm font-semibold lowercase text-zinc-900 dark:text-white">resources</p>
              <ul className="list-disc space-y-1 pl-5 text-sm leading-7 text-zinc-700 dark:text-zinc-300">
                {project.links.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} target="_blank" rel="noopener noreferrer" className="underline decoration-zinc-200 decoration-4 hover:text-zinc-900 dark:decoration-zinc-700">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div>
            <p className="mb-3 text-sm font-semibold lowercase text-zinc-900 dark:text-white">skills & technologies used</p>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="rounded-md border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs font-medium text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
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
            {project.live && project.live !== '#' && (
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
        </main>

        <Footer />
      </div>
    </div>
  );
}
