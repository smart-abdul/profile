import { PageLayout } from "@/components/PageLayout";
import { PageHero } from "@/components/PageHero";
import { Fuel, Flame, Droplet, Container } from "lucide-react";

const products = [
  {
    icon: Fuel,
    title: "Petrol (PMS)",
    desc: "High-quality premium motor spirit for retail stations and commercial fleets across Niger.",
  },
  {
    icon: Droplet,
    title: "Diesel (AGO)",
    desc: "Reliable automotive gas oil supply for transport, agriculture, mining and industrial operations.",
  },
  {
    icon: Flame,
    title: "Kerosene (DPK)",
    desc: "Dual purpose kerosene for household and commercial use across the Sahel region.",
  },
  {
    icon: Container,
    title: "Lubricants & LPG",
    desc: "Engine oils, lubricants and liquefied petroleum gas distributed through our trusted network.",
  },
];

const Products = () => {
  return (
    <PageLayout>
      <PageHero
        eyebrow="PRODUCTS"
        title="Quality Petroleum Products"
        subtitle="A complete portfolio of refined petroleum products distributed reliably from Illela, Tahoua across Niger and beyond."
      />

      <section className="py-20 bg-background">
        <div className="container grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((p) => {
            const Icon = p.icon;
            return (
              <div
                key={p.title}
                className="bg-brand-black text-white p-8 group hover:bg-brand-red hover:text-brand-black transition-colors duration-500"
              >
                <Icon className="h-12 w-12 text-brand-red group-hover:text-brand-black mb-5 transition-colors" />
                <h3 className="font-display text-2xl font-bold mb-3">
                  {p.title}
                </h3>
                <p className="text-sm text-white/80 group-hover:text-brand-black/80 leading-relaxed transition-colors">
                  {p.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="py-20 bg-muted/40">
        <div className="container grid md:grid-cols-2 gap-10 items-center">
          <div className="border-l-4 border-brand-red pl-6">
            <h2 className="font-display text-4xl md:text-5xl font-bold text-brand-black">
              Quality You
              <br />
              Can Trust
            </h2>
          </div>
          <p className="text-foreground/80 text-lg leading-relaxed">
            Every litre we distribute is sourced from trusted refineries and
            handled to the highest international standards — ensuring
            performance and reliability for every customer we serve.
          </p>
        </div>
      </section>
    </PageLayout>
  );
};

export default Products;
