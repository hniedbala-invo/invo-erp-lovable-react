import { useEffect } from "react";
import { PageEdgeRules } from "@/components/atoms";
import { AppHeader } from "@/components/AppHeader";
import { AppFooter } from "@/components/AppFooter";
import { DpHero, DpHowItWorks, DpDataWarehouse, DpDashboards, DpInsightToDecision, DpCta } from "@/sections/data-platform/sections";

const DataPlatformPage = () => {
  useEffect(() => {
    document.title = "Data Platform — INVO ERP";
  }, []);
  return (
    <div className="relative min-h-dvh overflow-x-hidden bg-background text-foreground">
      <PageEdgeRules />
      <AppHeader />
      <main>
        <DpHero />
        <DpHowItWorks />
        <DpDataWarehouse />
        <DpDashboards />
        <DpInsightToDecision />
        <DpCta />
      </main>
      <AppFooter />
    </div>
  );
};

export default DataPlatformPage;
