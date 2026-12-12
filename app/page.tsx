import { RouteLine } from '@/components/RouteLine';
import { AboutSection } from '@/components/sections/AboutSection';
import { BeyondSection } from '@/components/sections/BeyondSection';
import { ContactSection } from '@/components/sections/ContactSection';
import { HeroSection } from '@/components/sections/HeroSection';
import { JourneySection } from '@/components/sections/JourneySection';
import { ProjectsSection } from '@/components/sections/ProjectsSection';
import { ResumeSection } from '@/components/sections/ResumeSection';
import { SkillsSection } from '@/components/sections/SkillsSection';
import { resumePdfExists } from '@/lib/resume.server';

export default function HomePage() {
  const resumeExists = resumePdfExists();

  return (
    <div className="relative">
      <RouteLine />
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <SkillsSection />
      <BeyondSection />
      <JourneySection />
      <ResumeSection resumeExists={resumeExists} />
      <ContactSection />
    </div>
  );
}
