import HeroIntro from '@/components/sections/hero-intro';
import TechStackBadges from '@/components/sections/tech-stack-badges';
import ExperienceTimeline from '@/components/sections/experience-timeline';
import CertificationsSection from '@/components/sections/certifications';
import GithubContributions from '@/components/sections/github-contributions';
import ContactCta from '@/components/sections/contact-cta';
import Projects from '@/components/sections/projects';
import Contributions from '@/components/sections/contributions';

export const revalidate = 300;

export default function Page() {
  return (
    <main className="journal">
      <HeroIntro />
      <div id="experience"><ExperienceTimeline /></div>
      <div id="certifications"><CertificationsSection /></div>
      <div id="projects"><Projects /></div>
      <div id="open-source"><Contributions /></div>
      <div id="skills"><TechStackBadges /></div>
      <div id="calendar"><GithubContributions /></div>
      <div id="contact">
        <h2>Get in touch</h2>
        <ContactCta />
        <div className="signature">Shivam Soni</div>
      </div>
    </main>
  );
}
