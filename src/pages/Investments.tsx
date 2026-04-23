import { PageLayout } from "@/components/PageLayout";
import { PageHero } from "@/components/PageHero";
import { TrendingUp, Building2, Handshake, LineChart } from "lucide-react";

const opportunities = [
  {
    icon: Building2,
    title: "Infrastructure",
    desc: "Storage depots, retail stations and transport assets that strengthen Niger's energy backbone.",
  },
  {
    icon: Handshake,
    title: "Joint Ventures",
    desc: "Partnership opportunities with local and international operators across the petroleum value chain.",
  },
  {
    icon: TrendingUp,
    title: "Growth Capital",
    desc: "Channeling investment into scalable, high-impact energy projects in West Africa.",
  },
  {
    icon: LineChart,
    title: "Long-Term Returns",
    desc: "Stable, asset-backed opportunities aligned with the region's energy demand growth.",
  },
];

const Investments = () => {
  return (
    <PageLayout>
      <PageHero
        eyebrow="INVESTMENT"
        title="Building Niger's Energy Future"
        subtitle="We invest in the people, assets and partnerships that secure reliable energy for Niger Republic and the wider Sahel region."
      />

      <section className="py-20 bg-background">
        <div className="container grid md:grid-cols-2 gap-6">
          {opportunities.map((o) => {
            const Icon = o.icon;
            return (
              <div
                key={o.title}
                className="border border-border p-8 hover:border-brand-red transition-colors"
              >
                <div className="flex items-start gap-5">
                  <div className="h-14 w-14 bg-brand-red/10 grid place-items-center shrink-0">
                    <Icon className="h-7 w-7 text-brand-red" />
                  </div>
                  <div>
                    <h3 className="font-display text-2xl font-bold text-brand-black mb-2">
                      {o.title}
                    </h3>
                    <p className="text-foreground/80 leading-relaxed">
                      {o.desc}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="py-20 bg-muted/40">
        <div className="container max-w-3xl text-center">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-brand-black mb-6">
            Partner With Us
          </h2>
          <p className="text-foreground/80 text-lg mb-8 leading-relaxed">
            We welcome strategic partners who share our commitment to safety,
            reliability and the growth of Niger's energy sector.
          </p>
          <a
            href="mailto:IHPNIGLTD@GMAIL.COM"
            className="inline-block bg-brand-red text-brand-black font-display font-bold tracking-wider px-8 py-4 hover:bg-brand-red-dark transition-colors"
          >
            CONTACT INVESTOR RELATIONS
          </a>
        </div>
      </section>
    </PageLayout>
  );
};

export default Investments;
