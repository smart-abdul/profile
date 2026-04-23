import { SiteHeader } from "@/components/SiteHeader";
import { Hero } from "@/components/Hero";
import { Vision } from "@/components/Vision";
import { WhatWeDo } from "@/components/WhatWeDo";
import { InvestorBar } from "@/components/InvestorBar";
import { NewsGrid } from "@/components/NewsGrid";
import { SiteFooter } from "@/components/SiteFooter";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main>
        <Hero />
        <Vision />
        <WhatWeDo />
        <InvestorBar />
        <NewsGrid />
      </main>
      <SiteFooter />
    </div>
  );
};

export default Index;
