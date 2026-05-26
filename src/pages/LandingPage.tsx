import { useEffect } from "react";
import { PageEdgeRules } from "@/components/atoms";
import { AppHeader } from "@/components/AppHeader";
import { MobileStickyCta } from "@/components/AppFooter";
import { HeroSection } from "@/sections/HeroSection";
import { IndustryTabsSection, TrustBandSection, SolutionSection, CtaFooterSection } from "@/sections/simple-sections";
import { ProblemSection } from "@/sections/ProblemSection";
import { IndustriesSection } from "@/sections/IndustriesSection";
import { PlatformModulesSection } from "@/sections/PlatformModulesSection";
import { ConfigureExtendEvolveSection } from "@/sections/ConfigureExtendEvolveSection";
import { ReportingIntelligenceSection } from "@/sections/ReportingIntelligenceSection";
import { OperationalDataSection } from "@/sections/OperationalDataSection";
import { OutcomesSection, FinancialImpactSection } from "@/sections/OutcomesSection";
import { SsotSection } from "@/sections/SsotSection";

const LandingPage = () => {
  useEffect(() => {
    document.title = "INVO ERP — One system to run complex service operations";
  }, []);

  return (
    <div className="relative min-h-dvh bg-background text-foreground">
      <PageEdgeRules />
      <AppHeader />
      <main>
        <HeroSection />
        <IndustryTabsSection />
        <TrustBandSection />
        <ProblemSection />
        <div id="solution" className="scroll-mt-20"><SolutionSection /></div>
        <div id="industries" className="scroll-mt-20"><IndustriesSection /></div>
        <div id="platform" className="scroll-mt-20"><PlatformModulesSection /></div>
        <ConfigureExtendEvolveSection />
        <div id="intelligence" className="scroll-mt-20"><ReportingIntelligenceSection /></div>
        <OperationalDataSection />
        <OutcomesSection />
        <div id="impact" className="scroll-mt-20"><FinancialImpactSection /></div>
        <SsotSection />
        <CtaFooterSection />
      </main>
      <MobileStickyCta />
    </div>
  );
};

export default LandingPage;
