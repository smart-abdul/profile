import { PageLayout } from "@/components/PageLayout";
import { PageHero } from "@/components/PageHero";
import { Briefcase, MapPin } from "lucide-react";

const jobs = [
  { title: "Tanker Driver", location: "Illela, Tahoua", type: "Full-time" },
  { title: "Logistics Coordinator", location: "Tahoua", type: "Full-time" },
  { title: "Depot Operations Officer", location: "Illela", type: "Full-time" },
  { title: "HSE Officer", location: "Tahoua Region", type: "Full-time" },
];

const Careers = () => {
  return (
    <PageLayout>
      <PageHero
        eyebrow="CAREERS"
        title="Build Your Career With IHP"
        subtitle="Join a growing Nigerien company powering the energy future of West Africa."
      />

      <section className="py-20 bg-background">
        <div className="container">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-brand-black mb-10">
            Open Positions
          </h2>
          <div className="space-y-3">
            {jobs.map((j) => (
              <div
                key={j.title}
                className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 border border-border hover:border-brand-red hover:bg-muted/40 transition-colors"
              >
                <div className="flex items-start gap-4">
                  <Briefcase className="h-6 w-6 text-brand-red mt-1 shrink-0" />
                  <div>
                    <h3 className="font-display text-xl font-bold text-brand-black">
                      {j.title}
                    </h3>
                    <p className="text-sm text-muted-foreground flex items-center gap-2 mt-1">
                      <MapPin className="h-3.5 w-3.5" />
                      {j.location} · {j.type}
                    </p>
                  </div>
                </div>
                <a
                  href="mailto:IHPNIGLTD@GMAIL.COM?subject=Application"
                  className="inline-block bg-brand-red text-brand-black font-display tracking-wider px-6 py-3 hover:bg-brand-red-dark transition-colors text-center"
                >
                  APPLY NOW
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-brand-black text-white">
        <div className="container max-w-3xl text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
            Don't See Your Role?
          </h2>
          <p className="text-white/80 mb-6">
            Send your CV to our careers inbox — we are always looking for
            talented people who share our values.
          </p>
          <a
            href="mailto:IHPNIGLTD@GMAIL.COM?subject=CV Submission"
            className="inline-block bg-brand-red text-brand-black font-display tracking-wider px-8 py-4 hover:bg-brand-red-dark transition-colors"
          >
            SEND YOUR CV
          </a>
        </div>
      </section>
    </PageLayout>
  );
};

export default Careers;
