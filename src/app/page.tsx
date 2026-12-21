import HeaderNavigation from '@/components/sections/header-navigation';
import HeroIntro from '@/components/sections/hero-intro';
import TechStackBadges from '@/components/sections/tech-stack-badges';
import ExperienceTimeline from '@/components/sections/experience-timeline';
import CertificationsSection from '@/components/sections/certifications';
import Projects from '@/components/sections/projects';
import Contributions from '@/components/sections/contributions';
import GithubContributions from '@/components/sections/github-contributions';
import ContactCta from '@/components/sections/contact-cta';
import Footer from '@/components/sections/footer';

export default function Page() {
  return (
    <div className="min-h-screen bg-white transition-colors dark:bg-zinc-950">
      <div className="mx-auto max-w-[680px] px-4 sm:px-6 md:px-12">
        <HeaderNavigation />
        
        <main className="mt-8 sm:mt-12">
          <HeroIntro />
          
          <div className="mt-8 sm:mt-12">
            <TechStackBadges />
          </div>
          
          <ExperienceTimeline />
          
          <CertificationsSection />
          <Projects />
          <Contributions />
          
          <div className="mt-12 sm:mt-16">
            <GithubContributions />
          </div>
          
          <div className="mt-6 h-px w-full bg-zinc-300 dark:bg-zinc-800" />
          
          <ContactCta />
          
          <div className="h-px w-full bg-zinc-300 dark:bg-zinc-800" />
        </main>
        
        <Footer />
      </div>
    </div>
  );
}