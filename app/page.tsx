import { AboutSection } from "@/components/sections/about";
import { ContactSection } from "@/components/sections/contact";
import { ExperienceSection } from "@/components/sections/experience";
import { HeroSection } from "@/components/sections/hero";
import { ProjectsShowcase } from "@/components/sections/projects-showcase";
import { TechnicalExpertiseSection } from "@/components/sections/technical-expertise";
import { WashQueueExplorer } from "@/components/sections/washqueue-explorer";
import { resolvePortraitSource } from "@/lib/utils/portrait";

export default function HomePage() {
  const portraitSrc = resolvePortraitSource();

  return (
    <>
      <HeroSection portraitSrc={portraitSrc} />
      <ProjectsShowcase />
      <ExperienceSection />
      <WashQueueExplorer />
      <TechnicalExpertiseSection />
      <AboutSection />
      <ContactSection />
    </>
  );
}
