import { PageLayout } from "@/components/PageLayout";
import { PageHero } from "@/components/PageHero";
import { Leaf, HeartHandshake, GraduationCap, ShieldCheck } from "lucide-react";

const pillars = [
  {
    icon: ShieldCheck,
    title: "Safety First",
    desc: "Zero-harm culture across every depot, route and station we operate.",
  },
  {
    icon: Leaf,
    title: "Environment",
    desc: "Reducing emissions and protecting the environments we operate in across the Sahel.",
  },
  {
    icon: HeartHandshake,
    title: "Community Impact",
    desc: "Supporting communities in Tahoua, Illela and beyond through local hiring and outreach.",
  },
  {
    icon: GraduationCap,
    title: "Talent Development",
    desc: "Training and developing Nigerien talent to lead the energy industry of tomorrow.",
  },
];

const Sustainability = () => {
  return (
    <PageLayout>
      <PageHero
        eyebrow="SUSTAINABILITY"
        title="Energy With Responsibility"
        subtitle="We deliver energy responsibly — protecting people, communities and the environment that sustain us."
      />

      <section className="py-20 bg-background">
        <div className="container grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((p) => {
            const Icon = p.icon;
            return (
              <div
                key={p.title}
                className="text-center p-8 border border-border hover:shadow-card transition-shadow"
              >
                <div className="h-16 w-16 mx-auto mb-5 bg-brand-red/10 grid place-items-center rounded-full">
                  <Icon className="h-8 w-8 text-brand-red" />
                </div>
                <h3 className="font-display text-xl font-bold text-brand-black mb-3">
                  {p.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {p.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="py-20 bg-brand-black text-white">
        <div className="container max-w-3xl">
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
            Our Commitment
          </h2>
          <p className="text-white/80 text-lg leading-relaxed mb-4">
            At IHP Logistics, sustainability is not a side effort — it is built
            into how we move fuel, build infrastructure and grow our team.
          </p>
          <p className="text-white/80 text-lg leading-relaxed">
            From safe driving practices to responsible procurement, we hold
            ourselves to standards that match our ambitions for Niger's energy
            sector.
          </p>
        </div>
      </section>
    </PageLayout>
  );
};

export default Sustainability;
