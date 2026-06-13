import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { HeroSection } from "@/components/sections/hero-section";
import { StatsSection } from "@/components/sections/stats-section";
import { ComplexitySection } from "@/components/sections/complexity-section";
import { AgentCanvasSection } from "@/components/sections/agent-canvas-section";
import { ImproveSection } from "@/components/sections/improve-section";
import { InsightsSection } from "@/components/sections/insights-section";
import { EmpathySection } from "@/components/sections/empathy-section";
import { VoiceSection } from "@/components/sections/voice-section";
import { TestimonialSection, CtaSection } from "@/components/sections/cta-section";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection />
        <StatsSection />
        <ComplexitySection />
        <AgentCanvasSection />
        <ImproveSection />
        <InsightsSection />
        <EmpathySection />
        <VoiceSection />
        <TestimonialSection />
        <CtaSection />
      </main>
      <SiteFooter />
    </>
  );
}
