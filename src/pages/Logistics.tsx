import { PageLayout } from "@/components/PageLayout";
import { PageHero } from "@/components/PageHero";
import { Truck, Warehouse, Route, ShieldCheck } from "lucide-react";

const services = [
  {
    icon: Truck,
    title: "Fleet Operations",
    desc: "Modern, well-maintained tankers transporting petroleum products safely across Niger and the Sahel.",
  },
  {
    icon: Warehouse,
    title: "Depot & Storage",
    desc: "Strategic storage capacity ensuring continuous supply to stations and bulk customers.",
  },
  {
    icon: Route,
    title: "Cross-Border Distribution",
    desc: "Seamless logistics linking Niger to Nigeria, Mali, Burkina Faso and beyond via Illela.",
  },
  {
    icon: ShieldCheck,
    title: "HSE Standards",
    desc: "Industry-leading health, safety and environmental practices on every route.",
  },
];

const Logistics = () => {
  return (
    <PageLayout>
      <PageHero
        eyebrow="OUR OPERATIONS"
        title="Logistics & Distribution"
        subtitle="End-to-end fuel logistics built around reliability, safety and on-time delivery — from depot to destination."
      />

      <section className="py-20 bg-background">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-6">
            {services.map((s) => {
              const Icon = s.icon;
              return (
                <div
                  key={s.title}
                  className="group p-8 bg-muted/40 hover:bg-brand-black transition-colors duration-500"
                >
                  <Icon className="h-12 w-12 text-brand-red mb-5" />
                  <h3 className="font-display text-2xl font-bold text-brand-black group-hover:text-white mb-3 transition-colors">
                    {s.title}
                  </h3>
                  <p className="text-foreground/80 group-hover:text-white/80 leading-relaxed transition-colors">
                    {s.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 bg-brand-black text-white">
        <div className="container grid md:grid-cols-3 gap-10 text-center">
          {[
            { n: "24/7", l: "Operations" },
            { n: "100%", l: "HSE Commitment" },
            { n: "1", l: "Trusted Partner Across the Sahel" },
          ].map((s) => (
            <div key={s.l}>
              <div className="font-display text-6xl md:text-7xl font-bold text-brand-red mb-3">
                {s.n}
              </div>
              <p className="text-white/80 tracking-wide uppercase text-sm">
                {s.l}
              </p>
            </div>
          ))}
        </div>
      </section>
    </PageLayout>
  );
};

export default Logistics;
