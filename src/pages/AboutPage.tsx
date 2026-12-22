import { HeroSection } from '../components/HeroSection';
import { CompanyStoryPanel } from '../components/CompanyStoryPanel';
import { StatementPills } from '../components/StatementPills';
import { MissionVision } from '../components/MissionVision';
import { CapabilityCards } from '../components/CapabilityCards';
import { FounderProfiles } from '../components/FounderProfiles';
import { PrincipleCards } from '../components/PrincipleCards';
import { FinalCTA } from '../components/FinalCTA';

export function AboutPage() {
  return (
    <>
      <HeroSection />
      <CompanyStoryPanel />
      <StatementPills />
      <MissionVision />
      <CapabilityCards />
      <FounderProfiles />
      <PrincipleCards />
      <FinalCTA />
    </>
  );
}
