import { PageLayout } from "@/components/PageLayout";
import { PageHero } from "@/components/PageHero";
import { Target, Eye, Award, Users } from "lucide-react";

const values = [
  {
    icon: Target,
    title: "Mission",
    desc: "Deliver reliable petroleum logistics and energy investment that powers Niger Republic's growth.",
  },
  {
    icon: Eye,
    title: "Vision",
    desc: "To be West Africa's most trusted oil & gas logistics and distribution partner.",
  },
  {
    icon: Award,
    title: "Integrity",
    desc: "We operate with transparency, safety and accountability at every step of the supply chain.",
  },
  {
    icon: Users,
    title: "Community",
    desc: "We invest in local talent in Tahoua and beyond — creating jobs and lasting opportunity.",
  },
];

const Company = () => {
  return (
    <PageLayout>
      <PageHero
        eyebrow="ABOUT IHP"
        title="Our Company"
        subtitle="IHP Logistics Oil & Gas Investment Limited is a Nigerien company headquartered in Illela, Tahoua — committed to fueling growth across the Sahel."
      />

      <section className="py-20 bg-background">
        <div className="container grid md:grid-cols-2 gap-12 items-start">
          <div className="border-l-4 border-brand-red pl-6">
            <h2 className="font-display text-4xl md:text-5xl font-bold text-brand-black mb-6">
              Who We Are
            </h2>
          </div>
          <div className="space-y-5 text-foreground/80 text-base md:text-lg leading-relaxed">
            <p>
              Founded with a clear purpose, IHP Logistics is a Nigerien-owned
              enterprise dedicated to the safe, efficient transport and
              distribution of petroleum products across Niger Republic and
              neighboring markets.
            </p>
            <p>
              From our base in Illela, Tahoua, we operate a growing fleet and
              partner network that connects refineries, depots and end users
              with reliability and care.
            </p>
            <p>
              Beyond logistics, we invest in the infrastructure and people that
              power Niger's energy future.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-muted/40">
        <div className="container">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-brand-black mb-12 text-center">
            Our Core Values
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v) => {
              const Icon = v.icon;
              return (
                <div
                  key={v.title}
                  className="bg-background p-8 border-t-4 border-brand-red shadow-card hover:-translate-y-1 transition-transform"
                >
                  <Icon className="h-10 w-10 text-brand-red mb-4" />
                  <h3 className="font-display text-2xl font-bold text-brand-black mb-3">
                    {v.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {v.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default Company;
