import { X, Github, Linkedin, Mail, Lightbulb } from 'lucide-react';
import React from 'react';

const socialLinks = [
  { href: 'https://x.com/shivam_soni18', icon: X, label: 'Follow me on X/Twitter' },
  { href: 'https://github.com/ShivamSoni20', icon: Github, label: 'Follow me on GitHub' },
  { href: 'https://www.linkedin.com/in/shivamsoni28/', icon: Linkedin, label: 'Follow me on LinkedIn' },
  { href: 'mailto:shivamsoni01118@gmail.com', icon: Mail, label: 'Email me' },
];

const SocialIcon = ({ href, icon: Icon, label }: { href: string; icon: React.ElementType; label: string }) => {
  const isExternal = !href.startsWith('mailto:') && !href.startsWith('#');
  return (
    <a
      href={href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      aria-label={label}
      className="group -m-1 p-1 transition-transform duration-200 hover:scale-110"
    >
      <Icon className="h-5 w-5 text-zinc-600 transition-colors group-hover:text-black dark:text-zinc-400 dark:group-hover:text-white" />
    </a>
  );
};

export default function Footer() {
  return (
    <footer className="mt-12 lowercase sm:mt-20">
      {/* Row 1: "built and maintained by shivam" */}
      <div className="text-center text-xs text-zinc-600 dark:text-zinc-400 sm:text-sm">
        <p>
          built and maintained by{' '}
          <a
            href="https://x.com/shivam_soni18"
            target="_blank"
            rel="noopener noreferrer"
            className="underline transition-colors hover:text-black dark:hover:text-white"
          >
            shivam soni
          </a>
          .
        </p>
      </div>

      {/* Row 2: "built with next.js" followed by "last updated" */}
      <div className="mt-4 flex flex-col items-center justify-between gap-y-3 text-xs sm:mt-6 sm:flex-row sm:gap-y-4 sm:text-sm">
        <div className="flex items-center gap-2 text-zinc-600 dark:text-zinc-400">
          Built with{' '}
          <a
            href="https://nextjs.org/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-dotted underline-offset-4 transition-colors hover:text-black dark:hover:text-white"
          >
            next.js
          </a>
        </div>
        <p className="flex items-center gap-2 text-yellow-500 dark:text-yellow-400">
          <Lightbulb className="h-4 w-4" />
          last updated 2026
        </p>
      </div>
      
      {/* Divider and final footer row with copyright and social links */}
      <div className="mt-8 border-t border-zinc-300 pt-6 dark:border-zinc-800 sm:mt-12 sm:pt-8">
        <div className="flex flex-col items-center justify-between gap-y-4 text-xs text-zinc-600 dark:text-zinc-400 sm:flex-row sm:gap-y-6 sm:text-sm">
          <p>© 2026 <a href="https://x.com/shivam_soni18" target="_blank" rel="noopener noreferrer" className="underline transition-colors hover:text-black dark:hover:text-white">shivam soni</a></p>
          <div className="flex gap-x-4 sm:gap-x-6">
            {socialLinks.map((link) => (
              <SocialIcon key={link.href} {...link} />
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}